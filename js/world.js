/* Game world: ship, enemies, projectiles, particles, levels and rendering.
 * World units: the height is ~600, the width follows the screen aspect ratio.
 */
(function (KI) {
  'use strict';
  const { clamp, rand } = KI.util;
  const TAU = Math.PI * 2;

  // ------------------------------------------------------------ balance
  const BAL = (KI.BALANCE = {
    levelDuration: 40, // seconds per level
    mistakeDamageLevel: 3, // typos start hurting from this level
    bossEvery: 5, // a flagship arrives every N levels
    fuelMax: 100,
    fuelStart: 70,
    fuelPerChar: 1.6, // every correct keystroke
    fuelPerWordChar: 1.2, // bonus per character when a word is finished
    drainBase: 1.4, // fuel per second at level 1
    drainGrowth: 1.16, // ×drain per level
    drainMove: 0.6, // extra drain at full speed
    shotCost: 0.18,
    lowFuel: 25, // below this the engines lose power (ship moves slower)
    hullMax: 100,
    repairOnLevel: 15,
    mistakeDamage: (level) => Math.min(7, 2 + (level - BAL.mistakeDamageLevel) * 0.6),
    typoGrace: 2, // after a damaging typo, more typos are free for this long or until a correct key
    repairPerChar: 0.1, // % of the hull repaired per character of a finished word
    repairPerfectMult: 2, // ×repair when the word had no mistakes
    shipSpeed: 340,
    shipAccel: 2600,
    fireCooldown: 0.2,
    bulletSpeed: 660,
  });

  const ENEMY = (KI.ENEMY_TYPES = {
    drone: { hp: 1, r: 13, score: 10, color: '#ff4f7b', fire: [2.6, 4.2], bulletSpeed: 190, dmg: 7 },
    fighter: { hp: 2, r: 15, score: 25, color: '#ffa63d', fire: [1.8, 3.0], bulletSpeed: 230, dmg: 8 },
    bomber: { hp: 5, r: 22, score: 50, color: '#b07bff', fire: [2.2, 3.2], bulletSpeed: 175, dmg: 8 },
    diver: { hp: 1, r: 12, score: 30, color: '#3ff0e0', fire: null, dmg: 15 },
    boss: { hp: 40, r: 50, score: 600, color: '#ff3fd2', fire: null, bulletSpeed: 200, dmg: 9 },
  });

  // ------------------------------------------------------------ sprites
  const spriteCache = new Map();
  function glowSprite(color, r) {
    const key = color + '|' + r;
    let c = spriteCache.get(key);
    if (c) return c;
    const R = Math.ceil(r * 3);
    c = document.createElement('canvas');
    c.width = c.height = R * 2;
    const g = c.getContext('2d');
    const grad = g.createRadialGradient(R, R, 0, R, R, R);
    grad.addColorStop(0, 'rgba(255,255,255,1)');
    grad.addColorStop(0.16, 'rgba(255,255,255,0.95)');
    grad.addColorStop(0.32, color);
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, R * 2, R * 2);
    spriteCache.set(key, c);
    return c;
  }

  function makeBackground(w, h) {
    const c = document.createElement('canvas');
    c.width = Math.max(1, w);
    c.height = Math.max(1, h);
    const g = c.getContext('2d');
    const lg = g.createLinearGradient(0, 0, 0, h);
    lg.addColorStop(0, '#04050f');
    lg.addColorStop(1, '#0a0b22');
    g.fillStyle = lg;
    g.fillRect(0, 0, w, h);
    const blobs = [
      [0.18, 0.25, 0.55, 'rgba(90,40,160,0.20)'],
      [0.82, 0.35, 0.5, 'rgba(20,110,170,0.16)'],
      [0.55, 0.9, 0.6, 'rgba(160,30,110,0.12)'],
    ];
    for (const [fx, fy, fr, col] of blobs) {
      const r = fr * Math.max(w, h);
      const rg = g.createRadialGradient(fx * w, fy * h, 0, fx * w, fy * h, r);
      rg.addColorStop(0, col);
      rg.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = rg;
      g.fillRect(0, 0, w, h);
    }
    return c;
  }

  function poly(ctx, r, n, rot) {
    ctx.beginPath();
    for (let i = 0; i < n; i++) {
      const a = rot + (i / n) * TAU;
      const x = Math.cos(a) * r;
      const y = Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
  }

  // ------------------------------------------------------------ world
  class World {
    constructor(opts) {
      opts = opts || {};
      this.demo = !!opts.demo; // menu background: infinite fuel, invulnerable
      this.W = 1000;
      this.H = 600;
      this.scale = 1;
      this.sized = false;
      this.events = [];
      this.time = 0;
      this.level = opts.level || 1;
      this.levelTime = 0;
      this.score = 0;
      this.kills = 0;
      this.weaponLevel = 1;
      this.ship = {
        x: 500, y: 544, vx: 0, r: 22, hitR: 11,
        hp: BAL.hullMax, fuel: BAL.fuelStart,
        fireCd: 0, invuln: 0, hitFlash: 0, muzzle: 0,
        alive: true, powered: true, targetX: 500, thinkTimer: 0, tilt: 0, engineAcc: 0, speedK: 1,
      };
      this.enemies = [];
      this.bullets = [];
      this.enemyBullets = [];
      this.missiles = [];
      this.particles = [];
      this.texts = [];
      this.stars = [];
      this.cruise = 1;
      this.spawnTimer = 1.2;
      this.bossPending = 0;
      this.shake = 0;
      this.dmgFlash = 0;
      this.bg = null;
    }

    emit(type, data) {
      this.events.push(Object.assign({ type }, data));
    }

    drainEvents() {
      const e = this.events;
      this.events = [];
      return e;
    }

    resize(cssW, cssH) {
      let scale = cssH / 600;
      if (cssW / scale < 640) scale = cssW / 640;
      this.scale = scale;
      const W = cssW / scale;
      const H = cssH / scale;
      const changed = Math.abs(W - this.W) > 1 || Math.abs(H - this.H) > 1;
      this.W = W;
      this.H = H;
      const s = this.ship;
      s.y = H - 56;
      if (!this.sized) {
        s.x = s.targetX = W / 2;
        this.sized = true;
      }
      s.x = clamp(s.x, 30, W - 30);
      if (changed || !this.stars.length) this.makeStars();
    }

    makeStars() {
      const n = Math.round((this.W * this.H) / 3000);
      this.stars = [];
      for (let i = 0; i < n; i++) {
        const r = Math.random();
        this.stars.push({ x: rand(0, this.W), y: rand(0, this.H), layer: r < 0.6 ? 0 : r < 0.88 ? 1 : 2 });
      }
    }

    // ---------------------------------------------------------- fuel & hull
    fuelDrain() {
      return BAL.drainBase * Math.pow(BAL.drainGrowth, this.level - 1);
    }

    addFuel(n) {
      const s = this.ship;
      const was = s.fuel;
      s.fuel = Math.min(BAL.fuelMax, s.fuel + n);
      if (was <= 0 && s.fuel > 0) this.emit('refuel');
    }

    damageShip(n, kind) {
      const s = this.ship;
      if (!s.alive || this.demo) return false;
      const typo = kind === 'typo';
      if (!typo) {
        if (s.invuln > 0) return false;
        s.invuln = 0.45;
      }
      s.hp = Math.max(0, s.hp - n);
      s.hitFlash = 1;
      this.shake = Math.min(1, this.shake + (typo ? 0.25 : 0.6));
      this.dmgFlash = Math.min(1, this.dmgFlash + (typo ? 0.35 : 0.7));
      this.addText(s.x + rand(-12, 12), s.y - 36, '−' + Math.round(n), '#ff5470', typo ? 14 : 17);
      this.sparks(s.x, s.y, '#ff8a8a', typo ? 5 : 12);
      this.emit('damage', { kind, amount: n });
      if (s.hp <= 0) this.killShip();
      return true;
    }

    /** Repairs the hull by n points; returns how much was actually repaired. */
    repairShip(n) {
      const s = this.ship;
      if (!s.alive || n <= 0) return 0;
      const was = s.hp;
      s.hp = Math.min(BAL.hullMax, s.hp + n);
      return s.hp - was;
    }

    killShip() {
      const s = this.ship;
      s.alive = false;
      s.vx = 0;
      this.explode(s.x, s.y, '#45e3ff', 2.4);
      this.explode(s.x, s.y, '#ffd34d', 1.6);
      this.shake = 1;
      this.emit('dead');
    }

    levelUp() {
      this.level++;
      const s = this.ship;
      s.hp = Math.min(BAL.hullMax, s.hp + BAL.repairOnLevel);
      this.emit('levelup', { level: this.level });
      if (this.level % BAL.bossEvery === 0) this.bossPending = 3;
    }

    // ---------------------------------------------------------- update
    update(dt) {
      this.time += dt;
      const s = this.ship;
      if (!this.demo && s.alive) {
        this.levelTime += dt;
        if (this.levelTime >= BAL.levelDuration) {
          this.levelTime -= BAL.levelDuration;
          this.levelUp();
        }
      }
      if (this.bossPending > 0) {
        this.bossPending -= dt;
        if (this.bossPending <= 0) {
          this.spawnEnemy('boss');
          this.emit('boss');
        }
      }
      this.updateShip(dt);
      this.updateSpawner(dt);
      this.updateEnemies(dt);
      this.updateProjectiles(dt);
      this.updateMissiles(dt);
      this.updateParticles(dt);
      this.updateStars(dt);
      this.enemies = this.enemies.filter((e) => !e.dead);
      this.shake = Math.max(0, this.shake - dt * 2.2);
      this.dmgFlash = Math.max(0, this.dmgFlash - dt * 2.5);
    }

    updateShip(dt) {
      const s = this.ship;
      if (!s.alive) return;
      s.invuln = Math.max(0, s.invuln - dt);
      s.hitFlash = Math.max(0, s.hitFlash - dt * 5);
      s.muzzle = Math.max(0, s.muzzle - dt * 12);
      const powered = this.demo || s.fuel > 0;
      if (s.powered && !powered) this.emit('nofuel');
      s.powered = powered;

      // Low fuel → weaker engines: the ship gets sluggish below lowFuel.
      s.speedK = this.demo ? 1 : 0.5 + 0.5 * Math.min(1, s.fuel / BAL.lowFuel);
      if (powered) {
        s.thinkTimer -= dt;
        if (s.thinkTimer <= 0) {
          s.thinkTimer = 0.05;
          s.targetX = KI.Autopilot.decide(this);
        }
        const vmax = BAL.shipSpeed * s.speedK;
        const desired = clamp((s.targetX - s.x) * 9, -vmax, vmax);
        s.vx += clamp(desired - s.vx, -BAL.shipAccel * dt, BAL.shipAccel * dt);
      } else {
        s.vx *= Math.max(0, 1 - 1.8 * dt); // engines off: drift to a stop
      }
      s.x += s.vx * dt;
      const minX = s.r + 4;
      const maxX = this.W - s.r - 4;
      if (s.x < minX) { s.x = minX; s.vx = 0; }
      if (s.x > maxX) { s.x = maxX; s.vx = 0; }
      s.tilt = s.vx / BAL.shipSpeed;

      if (!this.demo) {
        s.fuel -= (this.fuelDrain() + (BAL.drainMove * Math.abs(s.vx)) / BAL.shipSpeed) * dt;
        if (s.fuel < 0) s.fuel = 0;
      }

      s.fireCd -= dt;
      if (powered && s.fireCd <= 0 && this.findFiringTarget()) {
        this.fire();
        s.fireCd = BAL.fireCooldown;
      }

      // engine exhaust / sputtering sparks
      if (powered) {
        s.engineAcc += dt * 60;
        while (s.engineAcc >= 1) {
          s.engineAcc -= 1;
          this.particles.push({
            x: s.x + rand(-4, 4), y: s.y + 16, vx: rand(-20, 20) - s.vx * 0.2, vy: rand(140, 220),
            life: 0.22, max: 0.22, size: 2.2, color: '#45c8ff', drag: 1,
          });
        }
      } else if (Math.random() < dt * 6) {
        this.particles.push({
          x: s.x + rand(-5, 5), y: s.y + 14, vx: rand(-40, 40), vy: rand(20, 80),
          life: 0.4, max: 0.4, size: 2, color: '#ff9a3c', drag: 2,
        });
      }
    }

    findFiringTarget() {
      const s = this.ship;
      for (const e of this.enemies) {
        if (e.dead || e.y < -10 || e.y > s.y - 30) continue;
        const t = (s.y - e.y) / BAL.bulletSpeed;
        const ex = e.x + e.vx * t;
        if (Math.abs(ex - s.x) < e.r + 6 + (this.weaponLevel - 1) * 8) return e;
      }
      return null;
    }

    fire() {
      const s = this.ship;
      const sp = BAL.bulletSpeed;
      const y = s.y - 22;
      const wl = this.weaponLevel;
      if (wl <= 1) {
        this.bullets.push({ x: s.x, y, vx: 0, vy: -sp, dmg: 1 });
      } else if (wl === 2) {
        this.bullets.push({ x: s.x - 7, y, vx: 0, vy: -sp, dmg: 1 }, { x: s.x + 7, y, vx: 0, vy: -sp, dmg: 1 });
      } else {
        this.bullets.push(
          { x: s.x, y, vx: 0, vy: -sp, dmg: 1 },
          { x: s.x - 9, y: y + 5, vx: -90, vy: -sp, dmg: 1 },
          { x: s.x + 9, y: y + 5, vx: 90, vy: -sp, dmg: 1 }
        );
      }
      if (!this.demo) s.fuel = Math.max(0, s.fuel - BAL.shotCost);
      s.muzzle = 1;
      this.emit('shoot');
    }

    launchMissiles(n) {
      const s = this.ship;
      for (let i = 0; i < n; i++) {
        const a = -Math.PI / 2 + (i - (n - 1) / 2) * 0.4;
        this.missiles.push({ x: s.x, y: s.y - 12, vx: Math.cos(a) * 240, vy: Math.sin(a) * 240, target: null, life: 3.2, dmg: 2, trail: 0 });
      }
      this.emit('missiles');
    }

    // ---------------------------------------------------------- enemies
    fireScale() {
      return 1 + (this.level - 1) * 0.08;
    }

    bulletScale() {
      return 1 + (this.level - 1) * 0.045;
    }

    updateSpawner(dt) {
      if (!this.demo && !this.ship.alive) return;
      this.spawnTimer -= dt;
      if (this.spawnTimer > 0) return;
      const L = this.level;
      this.spawnTimer = Math.max(0.5, 2.3 - L * 0.14) * rand(0.75, 1.25);
      const boss = this.enemies.some((e) => e.type === 'boss');
      const active = this.enemies.filter((e) => e.type !== 'boss').length;
      const cap = boss ? Math.min(2 + Math.floor(L / 5), 5) : Math.min(3 + L, 12);
      if (active >= cap) return;
      this.spawnEnemy(this.pickEnemyType());
    }

    pickEnemyType() {
      const L = this.level;
      const types = ['drone', 'fighter', 'bomber', 'diver'];
      const w = [5, L >= 2 ? 1.5 + L * 0.4 : 0, L >= 3 ? 0.6 + L * 0.2 : 0, L >= 4 ? 0.8 + L * 0.25 : 0];
      return types[Math.max(0, KI.util.weightedIndex(w))];
    }

    spawnEnemy(type) {
      const d = ENEMY[type];
      const L = this.level;
      const W = this.W;
      const H = this.H;
      const extraHp = type === 'fighter' ? Math.floor((L - 1) / 4) : type === 'bomber' ? Math.floor((L - 1) / 3) : 0;
      const e = {
        type, d,
        x: rand(50, W - 50), y: -30, vx: 0, vy: 0,
        hp: d.hp + extraHp, r: d.r, t: 0, t0: 0, hit: 0,
        phase: rand(0, TAU), state: 'enter', homeY: rand(H * 0.08, H * 0.4), life: rand(14, 22),
        dead: false, fireCd: 0,
      };
      if (d.fire) e.fireCd = rand(0.8, d.fire[1]) / this.fireScale();
      if (type === 'boss') {
        e.hp = 25 + L * 3;
        e.x = W / 2;
        e.y = -80;
        e.homeY = H * 0.2;
        e.pattern = 0;
        e.patternT = 1.5;
        e.burst = 0;
        e.spiral = 0;
      } else if (type === 'bomber') {
        const left = Math.random() < 0.5;
        e.x = left ? -40 : W + 40;
        e.y = e.homeY = rand(H * 0.08, H * 0.3);
        e.dir = left ? 1 : -1;
        e.state = 'pass';
      } else if (type === 'diver') {
        e.homeY = rand(H * 0.1, H * 0.3);
      } else if (type === 'fighter') {
        e.wx = rand(60, W - 60);
        e.wy = e.homeY;
      }
      e.maxHp = e.hp;
      this.enemies.push(e);
      return e;
    }

    updateEnemies(dt) {
      const s = this.ship;
      const W = this.W;
      const H = this.H;
      for (const e of this.enemies) {
        if (e.dead) continue;
        e.t += dt;
        e.hit = Math.max(0, e.hit - dt * 6);
        const ox = e.x;
        const oy = e.y;
        switch (e.type) {
          case 'drone': this.aiDrone(e, dt); break;
          case 'fighter': this.aiFighter(e, dt); break;
          case 'bomber': this.aiBomber(e, dt); break;
          case 'diver': this.aiDiver(e, dt); break;
          case 'boss': this.aiBoss(e, dt); break;
        }
        // velocity estimate, used by the autopilot to predict motion
        e.vx = (e.x - ox) / dt;
        e.vy = (e.y - oy) / dt;

        const canFire = e.d.fire && e.state !== 'enter' && e.state !== 'leave' && e.y > 0 && e.y < H * 0.75 && e.x > 0 && e.x < W;
        if (canFire && (this.demo || s.alive)) {
          e.fireCd -= dt;
          if (e.fireCd <= 0) {
            this.enemyFire(e);
            e.fireCd = rand(e.d.fire[0], e.d.fire[1]) / this.fireScale();
          }
        }

        if (s.alive && !this.demo && Math.hypot(e.x - s.x, e.y - s.y) < s.hitR + e.r * 0.8) {
          if (e.type === 'boss') this.damageShip(20, 'ram');
          else if (this.damageShip(e.d.dmg || 12, 'ram')) this.killEnemy(e, false);
        }

        if (e.y > H + 60 || e.y < -140 || e.x < -120 || e.x > W + 120) e.dead = true;
      }
    }

    aiDrone(e, dt) {
      if (e.state === 'enter') {
        e.y += 150 * dt;
        if (e.y >= e.homeY) {
          e.state = 'patrol';
          e.baseX = e.x;
          e.t0 = e.t;
        }
      } else if (e.state === 'patrol') {
        const k = e.t - e.t0;
        e.baseX = clamp(e.baseX + Math.sin(e.t * 0.37 + e.phase) * 30 * dt, 70, this.W - 70);
        e.x = clamp(e.baseX + Math.sin(k * 1.7) * 70, 20, this.W - 20);
        e.y = e.homeY + Math.sin(k * 2.3) * 8;
        if (e.t > e.life) e.state = 'leave';
      } else {
        e.y -= 160 * dt;
      }
    }

    aiFighter(e, dt) {
      if (e.state === 'enter') {
        e.y += 170 * dt;
        if (e.y >= e.homeY) e.state = 'patrol';
      } else if (e.state === 'patrol') {
        const dx = e.wx - e.x;
        const dy = e.wy - e.y;
        const d = Math.hypot(dx, dy);
        const sp = 120 + this.level * 6;
        if (d < 8) {
          e.wx = rand(60, this.W - 60);
          e.wy = rand(this.H * 0.06, this.H * 0.45);
        } else {
          const step = Math.min(d, sp * dt);
          e.x += (dx / d) * step;
          e.y += (dy / d) * step;
        }
        if (e.t > e.life) e.state = 'leave';
      } else {
        e.y -= 180 * dt;
      }
    }

    aiBomber(e, dt) {
      e.x += e.dir * (55 + this.level * 2) * dt;
      e.y = e.homeY + Math.sin(e.t * 1.2) * 14;
      if ((e.dir > 0 && e.x > this.W + 60) || (e.dir < 0 && e.x < -60)) e.dead = true;
    }

    aiDiver(e, dt) {
      const s = this.ship;
      if (e.state === 'enter') {
        e.y += 220 * dt;
        if (e.y >= e.homeY) {
          e.state = 'aim';
          e.aimT = 0;
        }
      } else if (e.state === 'aim') {
        e.aimT += dt;
        e.x += clamp(s.x - e.x, -1, 1) * 60 * dt;
        if (e.aimT > Math.max(0.5, 1.1 - this.level * 0.03)) {
          e.state = 'dive';
          const T = Math.max(0.4, (s.y - e.y) / 420);
          e.dvx = clamp((s.x - e.x) / T, -220, 220);
          e.dvy = 120;
        }
      } else if (e.state === 'dive') {
        e.dvy = Math.min(e.dvy + 900 * dt, 520 + this.level * 10);
        e.x += e.dvx * dt;
        e.y += e.dvy * dt;
      }
    }

    aiBoss(e, dt) {
      if (e.state === 'enter') {
        e.y += 60 * dt;
        if (e.y >= e.homeY) {
          e.state = 'fight';
          e.t0 = e.t;
        }
        return;
      }
      const k = e.t - e.t0;
      e.x = this.W / 2 + Math.sin(k * 0.45) * (this.W / 2 - 110);
      e.y = e.homeY + Math.sin(k * 0.9) * 18;
      if (!this.demo && !this.ship.alive) return;

      const sp = e.d.bulletSpeed * this.bulletScale();
      const dmg = e.d.dmg;
      e.patternT -= dt;
      if (e.patternT <= 0) {
        const p = e.pattern++ % 3;
        if (p === 0) {
          for (let i = -3; i <= 3; i++) {
            const a = Math.PI / 2 + i * 0.2;
            this.shootEnemy(e.x, e.y + 30, Math.cos(a) * sp, Math.sin(a) * sp, dmg, '#ff3fd2', 6);
          }
        } else if (p === 1) {
          e.burst = 3;
          e.burstT = 0;
        } else {
          e.spiral = 14;
          e.spiralT = 0;
          e.spiralA = 0;
        }
        e.patternT = Math.max(1.3, 2.3 - this.level * 0.03);
      }
      if (e.burst > 0) {
        e.burstT -= dt;
        if (e.burstT <= 0) {
          const s = this.ship;
          const a = Math.atan2(s.y - e.y, s.x - e.x);
          this.shootEnemy(e.x, e.y + 30, Math.cos(a) * sp * 1.25, Math.sin(a) * sp * 1.25, dmg, '#ffd34d', 5);
          e.burst--;
          e.burstT = 0.16;
        }
      }
      if (e.spiral > 0) {
        e.spiralT -= dt;
        if (e.spiralT <= 0) {
          const off = Math.sin(e.spiralA) * 1.0;
          for (const a of [Math.PI / 2 + off, Math.PI / 2 - off]) {
            this.shootEnemy(e.x, e.y + 20, Math.cos(a) * sp, Math.sin(a) * sp, dmg, '#c08bff', 5);
          }
          e.spiralA += 0.45;
          e.spiral--;
          e.spiralT = 0.09;
        }
      }
    }

    enemyFire(e) {
      const s = this.ship;
      const sp = e.d.bulletSpeed * this.bulletScale();
      if (e.type === 'drone') {
        this.shootEnemy(e.x, e.y + e.r, 0, sp, e.d.dmg, '#ff4f7b', 5);
      } else if (e.type === 'fighter') {
        const a = Math.atan2(s.y - e.y, s.x - e.x) + rand(-0.1, 0.1);
        this.shootEnemy(e.x, e.y + 10, Math.cos(a) * sp, Math.sin(a) * sp, e.d.dmg, '#ffa63d', 5);
      } else if (e.type === 'bomber') {
        for (const off of [-0.32, 0, 0.32]) {
          const a = Math.PI / 2 + off;
          this.shootEnemy(e.x, e.y + 14, Math.cos(a) * sp, Math.sin(a) * sp, e.d.dmg, '#c08bff', 6);
        }
      }
    }

    shootEnemy(x, y, vx, vy, dmg, color, r) {
      this.enemyBullets.push({ x, y, vx, vy, dmg, color, r: r || 5 });
    }

    hitEnemy(e, dmg, x, y) {
      if (e.dead) return;
      e.hp -= dmg;
      e.hit = 1;
      this.sparks(x, y, e.d.color, 4);
      if (e.hp <= 0) this.killEnemy(e, true);
    }

    killEnemy(e, byPlayer) {
      if (e.dead) return;
      e.dead = true;
      const big = e.type === 'boss' ? 3 : e.type === 'bomber' ? 1.4 : 1;
      this.explode(e.x, e.y, e.d.color, big);
      if (byPlayer) {
        const pts = Math.round(e.d.score * (1 + (this.level - 1) * 0.15));
        this.score += pts;
        this.kills++;
        this.addText(e.x, e.y - 12, '+' + pts, '#ffe680', 13);
      }
      if (e.type === 'boss') {
        this.ship.hp = Math.min(BAL.hullMax, this.ship.hp + 25);
        this.addFuel(30);
        this.shake = 1;
        this.emit('bossDown');
      }
      this.emit('kill', { enemy: e.type, big });
    }

    // ---------------------------------------------------------- projectiles
    updateProjectiles(dt) {
      const W = this.W;
      const H = this.H;
      const s = this.ship;
      for (const b of this.bullets) {
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        if (b.y < -20 || b.x < -20 || b.x > W + 20) {
          b.dead = true;
          continue;
        }
        for (const e of this.enemies) {
          if (e.dead || e.y < -20) continue;
          if (Math.abs(b.x - e.x) < e.r + 4 && Math.abs(b.y - e.y) < e.r + 10) {
            this.hitEnemy(e, b.dmg, b.x, b.y);
            b.dead = true;
            break;
          }
        }
      }
      for (const b of this.enemyBullets) {
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        if (b.y > H + 20 || b.y < -40 || b.x < -30 || b.x > W + 30) {
          b.dead = true;
          continue;
        }
        if (s.alive && !this.demo && Math.hypot(b.x - s.x, b.y - s.y) < s.hitR + b.r) {
          if (this.damageShip(b.dmg, 'bullet')) b.dead = true;
        }
      }
      this.bullets = this.bullets.filter((b) => !b.dead);
      this.enemyBullets = this.enemyBullets.filter((b) => !b.dead);
    }

    acquireTarget(m) {
      let best = null;
      let bestScore = Infinity;
      for (const e of this.enemies) {
        if (e.dead || e.y < -20) continue;
        let taken = 0;
        for (const o of this.missiles) if (o !== m && o.target === e) taken++;
        const score = Math.hypot(e.x - m.x, e.y - m.y) + Math.max(0, taken - Math.floor(e.hp / 2)) * 220;
        if (score < bestScore) {
          bestScore = score;
          best = e;
        }
      }
      return best;
    }

    updateMissiles(dt) {
      for (const m of this.missiles) {
        m.life -= dt;
        if (m.life <= 0) {
          m.dead = true;
          this.sparks(m.x, m.y, '#ffd34d', 6);
          continue;
        }
        if (!m.target || m.target.dead) m.target = this.acquireTarget(m);
        const sp = Math.min(620, Math.hypot(m.vx, m.vy) + 700 * dt);
        let ang = Math.atan2(m.vy, m.vx);
        if (m.target) {
          let diff = Math.atan2(m.target.y - m.y, m.target.x - m.x) - ang;
          while (diff > Math.PI) diff -= TAU;
          while (diff < -Math.PI) diff += TAU;
          ang += clamp(diff, -6 * dt, 6 * dt);
        }
        m.vx = Math.cos(ang) * sp;
        m.vy = Math.sin(ang) * sp;
        m.x += m.vx * dt;
        m.y += m.vy * dt;
        m.trail += dt;
        if (m.trail > 0.016) {
          m.trail = 0;
          this.particles.push({ x: m.x, y: m.y, vx: rand(-15, 15), vy: rand(-15, 15), life: 0.35, max: 0.35, size: 2.2, color: '#ffb347', drag: 3 });
        }
        for (const e of this.enemies) {
          if (!e.dead && Math.hypot(e.x - m.x, e.y - m.y) < e.r + 6) {
            this.hitEnemy(e, m.dmg, m.x, m.y);
            this.sparks(m.x, m.y, '#ffd34d', 8);
            m.dead = true;
            break;
          }
        }
        if (m.y < -60 || m.y > this.H + 60 || m.x < -60 || m.x > this.W + 60) m.dead = true;
      }
      this.missiles = this.missiles.filter((m) => !m.dead);
    }

    // ---------------------------------------------------------- particles & text
    explode(x, y, color, size) {
      size = size || 1;
      const n = Math.round(22 * size);
      for (let i = 0; i < n; i++) {
        const a = rand(0, TAU);
        const sp = rand(40, 260) * Math.sqrt(size);
        const life = rand(0.4, 0.9) * (0.8 + size * 0.2);
        this.particles.push({
          x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life, max: life,
          size: rand(1.5, 3.5) * Math.sqrt(size), color: Math.random() < 0.3 ? '#ffffff' : color, drag: 2.2,
        });
      }
      this.particles.push({ ring: true, x, y, r: 4, vr: 170 * size, life: 0.45, max: 0.45, color });
    }

    sparks(x, y, color, n) {
      for (let i = 0; i < n; i++) {
        const a = rand(0, TAU);
        const sp = rand(60, 200);
        const life = rand(0.15, 0.35);
        this.particles.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life, max: life, size: rand(1.2, 2.4), color, drag: 3 });
      }
    }

    addText(x, y, text, color, size) {
      this.texts.push({ x: clamp(x, 40, this.W - 40), y, text, color, size: size || 14, life: 1.1, max: 1.1 });
    }

    updateParticles(dt) {
      for (const p of this.particles) {
        p.life -= dt;
        if (p.ring) {
          p.r += p.vr * dt;
          continue;
        }
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        const k = Math.max(0, 1 - p.drag * dt);
        p.vx *= k;
        p.vy *= k;
      }
      this.particles = this.particles.filter((p) => p.life > 0);
      if (this.particles.length > 1400) this.particles.splice(0, this.particles.length - 1400);
      for (const tx of this.texts) {
        tx.life -= dt;
        tx.y -= 34 * dt;
      }
      this.texts = this.texts.filter((tx) => tx.life > 0);
    }

    updateStars(dt) {
      const want = this.demo || this.ship.powered ? 1 : 0.15;
      this.cruise += (want - this.cruise) * Math.min(1, dt * 1.5);
      const speeds = [16, 42, 100];
      for (const st of this.stars) {
        st.y += speeds[st.layer] * this.cruise * dt;
        if (st.y > this.H) {
          st.y -= this.H;
          st.x = rand(0, this.W);
        }
      }
    }

    // ---------------------------------------------------------- render
    render(ctx) {
      const cv = ctx.canvas;
      const sc = cv.height / this.H; // device pixels per world unit
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      if (!this.bg || this.bg.width !== cv.width || this.bg.height !== cv.height) this.bg = makeBackground(cv.width, cv.height);
      ctx.drawImage(this.bg, 0, 0);

      let sx = 0;
      let sy = 0;
      if (this.shake > 0) {
        const m = this.shake * this.shake * 9 * sc;
        sx = rand(-m, m);
        sy = rand(-m, m);
      }
      ctx.setTransform(sc, 0, 0, sc, sx, sy);

      this.drawStars(ctx);
      ctx.globalCompositeOperation = 'lighter';
      this.drawParticles(ctx);
      this.drawPlayerShots(ctx);
      for (const b of this.enemyBullets) {
        const spr = glowSprite(b.color, b.r);
        ctx.drawImage(spr, b.x - spr.width / 2, b.y - spr.height / 2);
      }
      ctx.globalCompositeOperation = 'source-over';
      for (const e of this.enemies) this.drawEnemy(ctx, e);
      this.drawShip(ctx);
      this.drawTexts(ctx);

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      const boss = this.enemies.find((e) => e.type === 'boss' && !e.dead);
      if (boss) this.drawBossBar(ctx, boss, sc);
      if (this.dmgFlash > 0.01) {
        const w = cv.width;
        const h = cv.height;
        const g = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.3, w / 2, h / 2, Math.max(w, h) * 0.7);
        g.addColorStop(0, 'rgba(255,0,40,0)');
        g.addColorStop(1, `rgba(255,0,40,${0.45 * this.dmgFlash})`);
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      }
    }

    drawStars(ctx) {
      const cols = ['rgba(150,170,255,0.45)', 'rgba(200,215,255,0.7)', 'rgba(255,255,255,0.95)'];
      const sizes = [1, 1.5, 2.2];
      for (let L = 0; L < 3; L++) {
        ctx.fillStyle = cols[L];
        const sz = sizes[L];
        const len = sz * (1 + this.cruise * L * 1.2);
        for (const st of this.stars) if (st.layer === L) ctx.fillRect(st.x, st.y, sz, len);
      }
    }

    drawParticles(ctx) {
      for (const p of this.particles) {
        const a = Math.max(0, p.life / p.max);
        if (p.ring) {
          ctx.globalAlpha = a * 0.8;
          ctx.strokeStyle = p.color;
          ctx.lineWidth = 1 + 3 * a;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, TAU);
          ctx.stroke();
          continue;
        }
        ctx.globalAlpha = a;
        ctx.fillStyle = p.color;
        const sz = p.size * (0.5 + a * 0.5);
        ctx.fillRect(p.x - sz / 2, p.y - sz / 2, sz, sz);
      }
      ctx.globalAlpha = 1;
    }

    drawPlayerShots(ctx) {
      if (this.bullets.length) {
        ctx.lineCap = 'round';
        for (const [style, width] of [['rgba(69,227,255,0.35)', 6], ['#e8fdff', 2]]) {
          ctx.strokeStyle = style;
          ctx.lineWidth = width;
          ctx.beginPath();
          for (const b of this.bullets) {
            ctx.moveTo(b.x, b.y);
            ctx.lineTo(b.x - b.vx * 0.022, b.y - b.vy * 0.022);
          }
          ctx.stroke();
        }
      }
      for (const m of this.missiles) {
        const spr = glowSprite('#ffb347', 4);
        ctx.drawImage(spr, m.x - spr.width / 2, m.y - spr.height / 2);
      }
    }

    drawEnemy(ctx, e) {
      const color = e.d.color;
      const stroke = e.hit > 0.3 ? '#ffffff' : color;
      ctx.save();
      ctx.translate(e.x, e.y);
      ctx.lineWidth = 2;
      ctx.lineJoin = 'round';
      ctx.strokeStyle = stroke;
      ctx.fillStyle = 'rgba(12,8,28,0.92)';
      ctx.shadowColor = color;
      ctx.shadowBlur = 12;
      switch (e.type) {
        case 'drone': {
          ctx.rotate(e.t * 2);
          ctx.beginPath();
          ctx.moveTo(0, -13); ctx.lineTo(13, 0); ctx.lineTo(0, 13); ctx.lineTo(-13, 0);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.rotate(-e.t * 2);
          ctx.fillStyle = stroke;
          ctx.beginPath();
          ctx.arc(0, 0, 4, 0, TAU);
          ctx.fill();
          break;
        }
        case 'fighter': {
          ctx.beginPath();
          ctx.moveTo(0, 16); ctx.lineTo(15, -4); ctx.lineTo(9, -12); ctx.lineTo(3, -6);
          ctx.lineTo(0, -10); ctx.lineTo(-3, -6); ctx.lineTo(-9, -12); ctx.lineTo(-15, -4);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = stroke;
          ctx.beginPath();
          ctx.arc(0, 2, 3, 0, TAU);
          ctx.fill();
          break;
        }
        case 'bomber': {
          poly(ctx, 22, 6, e.t * 0.6);
          ctx.fill();
          ctx.stroke();
          poly(ctx, 11, 6, -e.t * 0.9);
          ctx.stroke();
          ctx.fillStyle = stroke;
          ctx.fillRect(-26, -3, 6, 10);
          ctx.fillRect(20, -3, 6, 10);
          break;
        }
        case 'diver': {
          const blink = e.state === 'aim' && Math.floor(e.t * 14) % 2 === 0;
          ctx.strokeStyle = blink ? '#ffffff' : stroke;
          ctx.beginPath();
          ctx.moveTo(0, 17); ctx.lineTo(9, -10); ctx.lineTo(0, -4); ctx.lineTo(-9, -10);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
          break;
        }
        case 'boss': {
          const pulse = 0.5 + 0.5 * Math.sin(this.time * 6);
          ctx.beginPath();
          ctx.moveTo(-30, -14); ctx.lineTo(-68, -4); ctx.lineTo(-60, 18); ctx.lineTo(-26, 12); ctx.closePath();
          ctx.moveTo(30, -14); ctx.lineTo(68, -4); ctx.lineTo(60, 18); ctx.lineTo(26, 12); ctx.closePath();
          ctx.fill();
          ctx.stroke();
          poly(ctx, 34, 8, Math.PI / 8);
          ctx.fill();
          ctx.stroke();
          poly(ctx, 18, 8, this.time * 0.8);
          ctx.stroke();
          ctx.fillStyle = `rgba(255,63,210,${0.5 + pulse * 0.5})`;
          ctx.beginPath();
          ctx.arc(0, 0, 8, 0, TAU);
          ctx.fill();
          ctx.fillStyle = stroke;
          ctx.fillRect(-23, 28, 6, 10);
          ctx.fillRect(17, 28, 6, 10);
          ctx.fillRect(-3, 32, 6, 10);
          break;
        }
      }
      ctx.restore();
      if (e.type !== 'boss' && e.maxHp > 1 && e.hp < e.maxHp) {
        const w = e.r * 2;
        ctx.fillStyle = 'rgba(255,255,255,0.15)';
        ctx.fillRect(e.x - w / 2, e.y - e.r - 9, w, 3);
        ctx.fillStyle = color;
        ctx.fillRect(e.x - w / 2, e.y - e.r - 9, (w * Math.max(0, e.hp)) / e.maxHp, 3);
      }
    }

    drawShip(ctx) {
      const s = this.ship;
      if (!s.alive) return;
      const powered = s.powered;
      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.rotate(s.tilt * 0.22);

      if (powered) {
        const len = 16 + (Math.abs(s.vx) / BAL.shipSpeed) * 8 + Math.random() * 7;
        ctx.globalCompositeOperation = 'lighter';
        const g = ctx.createLinearGradient(0, 12, 0, 12 + len);
        g.addColorStop(0, 'rgba(255,255,255,0.95)');
        g.addColorStop(0.3, 'rgba(90,220,255,0.8)');
        g.addColorStop(1, 'rgba(40,80,255,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(-6, 13);
        ctx.quadraticCurveTo(0, 13 + len * 1.15, 6, 13);
        ctx.closePath();
        ctx.fill();
        ctx.globalCompositeOperation = 'source-over';
      }

      const blink = s.invuln > 0 && Math.floor(this.time * 20) % 2 === 0;
      ctx.globalAlpha = blink ? 0.45 : 1;
      ctx.shadowColor = powered ? '#45e3ff' : '#555a66';
      ctx.shadowBlur = powered ? 14 : 4;
      ctx.fillStyle = s.hitFlash > 0.15 ? '#ffffff' : powered ? '#16234a' : '#191b24';
      ctx.strokeStyle = powered ? '#45e3ff' : '#5b6378';
      ctx.lineWidth = 2;
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(0, -24); ctx.lineTo(5, -10); ctx.lineTo(8, -2); ctx.lineTo(22, 8); ctx.lineTo(22, 14);
      ctx.lineTo(8, 11); ctx.lineTo(5, 15); ctx.lineTo(-5, 15); ctx.lineTo(-8, 11); ctx.lineTo(-22, 14);
      ctx.lineTo(-22, 8); ctx.lineTo(-8, -2); ctx.lineTo(-5, -10);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.shadowBlur = 0;

      ctx.strokeStyle = powered ? 'rgba(255,79,163,0.9)' : '#3a3f50';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(-20, 10); ctx.lineTo(-10, 6);
      ctx.moveTo(20, 10); ctx.lineTo(10, 6);
      ctx.stroke();

      const cg = ctx.createLinearGradient(0, -14, 0, 2);
      cg.addColorStop(0, powered ? '#bff6ff' : '#6b7390');
      cg.addColorStop(1, powered ? '#1aa6d6' : '#2a2f40');
      ctx.fillStyle = cg;
      ctx.beginPath();
      ctx.ellipse(0, -5, 3.6, 8, 0, 0, TAU);
      ctx.fill();

      if (s.muzzle > 0) {
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = s.muzzle;
        const spr = glowSprite('#45e3ff', 4);
        ctx.drawImage(spr, -spr.width / 2, -26 - spr.height / 2);
        ctx.globalCompositeOperation = 'source-over';
      }
      ctx.restore();
      ctx.globalAlpha = 1;

      if (!this.demo) {
        const f = s.fuel / BAL.fuelMax;
        ctx.fillStyle = 'rgba(255,255,255,0.12)';
        ctx.fillRect(s.x - 18, s.y + 25, 36, 3);
        ctx.fillStyle = f < 0.22 ? '#ff4d6d' : '#ffc233';
        ctx.fillRect(s.x - 18, s.y + 25, 36 * f, 3);
      }
    }

    drawTexts(ctx) {
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (const tx of this.texts) {
        ctx.globalAlpha = Math.min(1, (tx.life / tx.max) * 2);
        ctx.font = `700 ${tx.size}px "Segoe UI", system-ui, sans-serif`;
        ctx.fillStyle = tx.color;
        ctx.fillText(tx.text, tx.x, tx.y);
      }
      ctx.globalAlpha = 1;
    }

    drawBossBar(ctx, boss, sc) {
      const cv = ctx.canvas;
      const w = Math.min(420 * sc, cv.width * 0.5);
      const h = 6 * sc;
      const x = (cv.width - w) / 2;
      const y = 22 * sc;
      ctx.fillStyle = 'rgba(255,255,255,0.12)';
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = '#ff3fd2';
      ctx.shadowColor = '#ff3fd2';
      ctx.shadowBlur = 10 * sc;
      ctx.fillRect(x, y, (w * Math.max(0, boss.hp)) / boss.maxHp, h);
      ctx.shadowBlur = 0;
    }
  }

  KI.World = World;
})(window.KI);
