/* Ship autopilot: picks a horizontal position that avoids incoming fire and lines up a shot.
 * Every candidate x is scored by simulating where the ship would be (moving at full speed)
 * at the moment each threat crosses the ship's row.
 */
(function (KI) {
  'use strict';
  const { clamp } = KI.util;

  function reachAt(x0, cx, speed, t) {
    const d = cx - x0;
    const m = speed * t;
    return Math.abs(d) <= m ? cx : x0 + (d > 0 ? m : -m);
  }

  function chooseTarget(world) {
    const s = world.ship;
    const BAL = KI.BALANCE;
    let best = null;
    let bestScore = Infinity;
    for (const e of world.enemies) {
      if (e.dead || e.y < 0 || e.y > s.y - 50) continue;
      if (e.x < 0 || e.x > world.W) continue;
      const tt = (s.y - e.y) / BAL.bulletSpeed;
      const ax = clamp(e.x + e.vx * tt, 24, world.W - 24);
      let score = Math.abs(ax - s.x) - e.y * 0.6;
      if (e.type === 'diver' && e.state !== 'enter') score -= 250; // shoot divers first
      if (e.type === 'boss') score -= 120;
      if (score < bestScore) {
        bestScore = score;
        best = ax;
      }
    }
    return best;
  }

  KI.Autopilot = {
    decide(world) {
      const s = world.ship;
      const W = world.W;
      const BAL = KI.BALANCE;
      const speed = BAL.shipSpeed * 0.9 * (s.speedK || 1);
      const horizon = 1.15;
      const top = s.y - s.hitR - 3;
      const bot = s.y + s.hitR + 3;

      const threats = [];
      const add = (x, y, vx, vy, r, w) => {
        if (vy < 5) {
          if (y + r >= top && y - r <= bot) threats.push({ x, vx, t0: 0, t1: 0.3, r, w });
          return;
        }
        const t0 = (top - r - y) / vy;
        const t1 = (bot + r - y) / vy;
        if (t1 < 0 || t0 > horizon) return;
        threats.push({ x, vx, t0: Math.max(0, t0), t1: Math.min(horizon, t1), r, w });
      };
      for (const b of world.enemyBullets) add(b.x, b.y, b.vx, b.vy, b.r, 1);
      for (const e of world.enemies) {
        if (e.dead) continue;
        if (e.y > s.y - 300 || e.vy > 80) add(e.x, e.y, e.vx, e.vy, e.r * 0.9, 1.6);
      }

      const target = chooseTarget(world);
      const margin = s.r + 6;
      let bestX = s.x;
      let bestCost = Infinity;
      for (let cx = margin; cx <= W - margin; cx += 6) {
        let cost = 0;
        for (const th of threats) {
          for (let i = 0; i <= 4; i++) {
            const tt = th.t0 + ((th.t1 - th.t0) * i) / 4;
            const px = reachAt(s.x, cx, speed, tt);
            const d = Math.abs(px - (th.x + th.vx * tt));
            const lim = s.hitR + th.r + 6;
            if (d < lim) {
              cost += 1000 * th.w * (1.5 - tt / horizon);
              break;
            }
            if (d < lim + 16) cost += 10 * th.w * (1 - (d - lim) / 16);
          }
        }
        cost += target != null ? Math.abs(cx - target) * 0.45 : Math.abs(cx - W / 2) * 0.05;
        cost += Math.abs(cx - s.x) * 0.05 + Math.abs(cx - s.targetX) * 0.05;
        if (cost < bestCost) {
          bestCost = cost;
          bestX = cx;
        }
      }
      return bestX;
    },
  };
})(window.KI);
