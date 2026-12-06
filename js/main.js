/* UI controller: screens, input, HUD, game loop. */
(function (KI) {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const S = KI.settings;
  const BAL = KI.BALANCE;
  const esc = KI.util.escapeHtml;
  const t = (k, p) => KI.i18n.t(k, p);

  const canvas = $('canvas');
  const ctx = canvas.getContext('2d');
  const kb = new KI.KeyboardView($('keyboard'));

  const app = {
    state: 'menu', // menu | playing | paused | over
    world: null,
    typing: null,
    pack: null,
    layout: null,
    cssW: 800,
    cssH: 600,
    deadTimer: 0,
    mismatch: 0,
    overAt: 0,
    hudTimer: 0,
  };

  // Cache of last written text per element, to avoid touching the DOM every frame.
  function setText(el, v) {
    v = String(v);
    if (el._v !== v) {
      el._v = v;
      el.textContent = v;
    }
  }

  // ------------------------------------------------------------------ setup
  function init() {
    S.load();
    if (!S.data.uiLang || !KI.locales[S.data.uiLang]) S.data.uiLang = KI.i18n.detect();
    if (!KI.wordPacks[S.data.inputLang]) S.data.inputLang = Object.keys(KI.wordPacks)[0];
    KI.i18n.lang = S.data.uiLang;
    KI.i18n.globals = { level: BAL.mistakeDamageLevel };
    Object.values(KI.wordPacks).forEach(KI.validatePack);

    app.world = new KI.World({ demo: true, level: 4 });
    bindMenu();
    bindButtons();
    setInputLang(S.data.inputLang);
    applyLanguage();
    applyOptions();
    resize();

    window.addEventListener('resize', resize);
    window.addEventListener('keydown', onKeyDown);
    // Auto-pause when the window loses focus (?nopause in the URL turns this off, e.g. for testing).
    if (!/[?&]nopause\b/.test(location.search)) {
      window.addEventListener('blur', () => app.state === 'playing' && pause());
      document.addEventListener('visibilitychange', () => document.hidden && app.state === 'playing' && pause());
    }

    showScreen('menu');
    requestAnimationFrame(loop);
  }

  function bindMenu() {
    const selUi = $('sel-ui');
    const selIn = $('sel-input');
    for (const loc of Object.values(KI.locales)) selUi.add(new Option(loc.name, loc.id));
    for (const p of Object.values(KI.wordPacks)) {
      const lay = KI.layouts[p.layout];
      selIn.add(new Option(`${p.name} — ${lay ? lay.name : p.layout}`, p.id));
    }
    selUi.value = S.data.uiLang;
    selIn.value = S.data.inputLang;
    selUi.addEventListener('change', () => {
      S.set('uiLang', selUi.value);
      KI.i18n.lang = selUi.value;
      applyLanguage();
    });
    selIn.addEventListener('change', () => {
      S.set('inputLang', selIn.value);
      setInputLang(selIn.value);
    });
    for (const key of ['showTranslation', 'showKeyboard', 'fingerColors', 'lenient', 'sound']) {
      const el = $('opt-' + key);
      el.checked = !!S.data[key];
      el.addEventListener('change', () => {
        S.set(key, el.checked);
        applyOptions();
      });
    }
  }

  function bindButtons() {
    const click = (id, fn) =>
      $(id).addEventListener('click', (e) => {
        e.currentTarget.blur();
        KI.audio.unlock();
        fn();
      });
    click('btn-start', startGame);
    click('btn-resume', resume);
    click('btn-quit', toMenu);
    click('btn-again', startGame);
    click('btn-tomenu', toMenu);
    click('btn-pause', pause);
    click('btn-sound', () => {
      S.set('sound', !S.data.sound);
      $('opt-sound').checked = S.data.sound;
      applyOptions();
    });
  }

  function setInputLang(id) {
    app.pack = KI.wordPacks[id];
    app.layout = KI.layouts[app.pack.layout];
    kb.render(app.layout);
    fitKeyboard();
    updateMenuInfo();
  }

  function applyLanguage() {
    KI.i18n.apply();
    updateMenuInfo();
    if (app.typing) renderWord();
  }

  function applyOptions() {
    KI.audio.enabled = S.data.sound;
    $('btn-sound').classList.toggle('off', !S.data.sound);
    $('kb-wrap').classList.toggle('hidden', !S.data.showKeyboard);
    $('keyboard').classList.toggle('fingers', S.data.fingerColors);
    if (app.typing) renderWord();
    fitKeyboard();
  }

  function updateMenuInfo() {
    if (!app.layout) return;
    $('layout-note').textContent =
      app.pack.match === 'code' ? t('menu.codeNote') : t('menu.layoutNote', { layout: KI.layoutOsName(app.layout, KI.i18n.lang) });
    const best = KI.records.best(app.pack.id);
    $('menu-best').textContent = best ? t('menu.best', { score: best }) : '';
  }

  function showScreen(name) {
    for (const id of ['menu', 'pause', 'over']) $('screen-' + id).classList.toggle('hidden', id !== name);
  }

  // ------------------------------------------------------------------ flow
  function newWorld(demo) {
    const w = new KI.World(demo ? { demo: true, level: 4 } : {});
    w.resize(app.cssW, app.cssH);
    return w;
  }

  function startGame() {
    if (app.state === 'playing') return;
    KI.audio.unlock();
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    app.world = newWorld(false);
    app.typing = new KI.TypingSession(app.pack);
    $('reading').classList.toggle('hidden', !app.pack.reading);
    app.mismatch = 0;
    app.deadTimer = 0;
    app.state = 'playing';
    document.body.classList.add('in-game');
    showScreen(null);
    renderWord();
    banner(t('banner.level', { n: 1 }), t('banner.go'));
  }

  function pause() {
    if (app.state !== 'playing') return;
    app.state = 'paused';
    showScreen('pause');
  }

  function resume() {
    if (app.state !== 'paused') return;
    app.state = 'playing';
    showScreen(null);
  }

  function toMenu() {
    app.state = 'menu';
    app.typing = null;
    document.body.classList.remove('in-game');
    $('stage').classList.remove('nofuel');
    app.world = newWorld(true);
    updateMenuInfo();
    showScreen('menu');
  }

  function gameOver() {
    app.state = 'over';
    app.overAt = performance.now();
    $('stage').classList.remove('nofuel');
    const w = app.world;
    const ty = app.typing;
    const st = ty.stats;
    const minutes = Math.max(w.time / 60, 1 / 60);
    const cpm = Math.round(st.correct / minutes);
    const wpm = Math.round(cpm / 5);
    const acc = Math.round(ty.accuracy() * 1000) / 10;
    const run = { score: w.score, level: w.level, cpm, acc, time: Math.round(w.time), date: Date.now() };
    const otherLangs = KI.records.all().some((r) => r.pack !== app.pack.id);
    const ranks = run.score > 0 ? KI.records.add(app.pack.id, run) : null;
    const isBest = !!ranks && ranks.rank === 1;
    const bestKey = isBest && otherLangs && ranks.rankAll === 1 ? 'over.newBestAll' : 'over.newBest';
    const newBest = $('over-newbest');
    newBest.dataset.i18n = bestKey;
    newBest.textContent = t(bestKey);
    newBest.classList.toggle('hidden', !isBest);
    renderRecords(ranks ? run : null, ranks);
    const cards = [
      ['over.score', w.score],
      ['over.level', w.level],
      ['over.time', fmtTime(w.time)],
      ['over.words', st.words],
      ['over.speed', `${cpm} <small>${esc(t('unit.cpm'))} · ${wpm} ${esc(t('unit.wpm'))}</small>`],
      ['over.accuracy', acc + '%'],
      ['over.bestCombo', st.bestStreak],
      ['over.kills', w.kills],
    ];
    $('over-stats').innerHTML = cards
      .map(([k, v]) => `<div class="stat-card"><div class="k">${esc(t(k))}</div><div class="v">${v}</div></div>`)
      .join('');
    const weak = Object.entries(st.errorsByChar)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8);
    $('over-weak').innerHTML = weak.length
      ? weak.map(([c, n]) => `<span class="chip">${c === ' ' ? '␣' : esc(c)}<small>×${n}</small></span>`).join('')
      : `<span class="muted">${esc(t('over.none'))}</span>`;
    showScreen('over');
  }

  /** Two tables on the game-over screen: this language and all languages, current run highlighted. */
  const REC_ROWS = 5;
  function renderRecords(run, ranks) {
    const pack = app.pack.id;
    const isRun = (r) => !!run && r.score === run.score && r.date === run.date && (r.pack || pack) === pack;
    const dash = '—';
    const table = (entries, runRank, withLang) => {
      const row = (r, rank) => {
        const p = KI.wordPacks[r.pack || pack];
        const when = r.date ? new Date(r.date).toLocaleDateString(KI.i18n.lang) + (r.time ? ' · ' + fmtTime(r.time) : '') : '';
        return (
          `<tr class="${isRun(r) ? 'me' : ''}" title="${esc(when)}"><td>${rank}</td>` +
          (withLang ? `<td class="lang" title="${esc(p.name)}">${esc(p.lang.toUpperCase())}</td>` : '') +
          `<td>${r.score}</td><td>${r.level || dash}</td><td>${r.cpm != null ? r.cpm : dash}</td>` +
          `<td>${r.acc != null ? r.acc + '%' : dash}</td></tr>`
        );
      };
      const rows = entries.slice(0, REC_ROWS).map((r, i) => row(r, i + 1));
      if (run && runRank > REC_ROWS) {
        rows.push(`<tr class="gap"><td colspan="${withLang ? 6 : 5}">⋯</td></tr>`);
        rows.push(row(Object.assign({ pack }, run), runRank));
      }
      const head =
        `<tr><th>#</th>${withLang ? `<th class="lang">${esc(t('rec.lang'))}</th>` : ''}` +
        `<th>${esc(t('over.score'))}</th><th>${esc(t('rec.level'))}</th><th>${esc(t('unit.cpm'))}</th><th>%</th></tr>`;
      return `<table class="rec-table"><thead>${head}</thead><tbody>${rows.join('')}</tbody></table>`;
    };
    const mine = KI.records.list(pack);
    const all = KI.records.all();
    $('over-records').innerHTML =
      `<div><div class="rec-title">${esc(t('rec.title', { lang: app.pack.name }))}</div>` +
      (mine.length || run ? table(mine, ranks && ranks.rank, false) : '<span class="muted">—</span>') +
      `</div><div><div class="rec-title">${esc(t('rec.all'))}</div>` +
      (all.length || run ? table(all, ranks && ranks.rankAll, true) : '<span class="muted">—</span>') +
      `</div>`;
  }

  function fmtTime(sec) {
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, '0')}`;
  }

  // ------------------------------------------------------------------ input
  function onKeyDown(e) {
    KI.audio.unlock();
    const st = app.state;

    if (st === 'menu') {
      if (e.key === 'Enter' && !(e.target && e.target.tagName === 'SELECT')) {
        e.preventDefault();
        startGame();
      }
      return;
    }
    if (st === 'paused') {
      if (e.key === 'Escape' || e.key === 'Enter') {
        e.preventDefault();
        resume();
      }
      return;
    }
    if (st === 'over') {
      if (performance.now() - app.overAt < 800) return; // don't restart by a stray keystroke
      if (e.key === 'Enter') {
        e.preventDefault();
        startGame();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        toMenu();
      }
      return;
    }

    // playing
    if (e.key === 'Escape') {
      e.preventDefault();
      pause();
      return;
    }
    if (e.key === 'Tab' || e.key === 'Backspace') e.preventDefault();

    if (app.typing.codeMode) {
      // CJK: the IME may be on (key = "Process"), so we read the physical key instead.
      const k = app.layout.keys.get(e.code);
      if (!k || (k.mod && e.code !== 'Space') || e.ctrlKey || e.altKey || e.metaKey) return;
    } else {
      if ((e.ctrlKey && !e.altKey) || e.metaKey) return; // browser shortcuts (AltGr = Ctrl+Alt passes)
      if ([...e.key].length !== 1 || e.isComposing) return; // Shift, dead keys, F-keys…
    }
    e.preventDefault();
    if (e.repeat || !app.world.ship.alive) return;
    typeChar(e);
  }

  /** Character input: the OS layout produced e.key. */
  function charMatcher(ch) {
    const fold = app.pack.fold || {};
    const lenient = S.data.lenient;
    return (tok) => tok === ch || (lenient && fold[tok] === ch);
  }

  /** Physical input: the key position (and Shift) must match the layout character. */
  function codeMatcher(e) {
    return (tok) => {
      const info = app.layout.charMap.get(tok);
      if (!info || info.code !== e.code || info.altgr || info.dead) return false;
      const k = app.layout.keys.get(info.code);
      return e.shiftKey === info.shift || (k && k.shift === k.base);
    };
  }

  function typeChar(e) {
    const ty = app.typing;
    const w = app.world;
    const ch = e.key;
    const exp = ty.expected;
    const expInfo = app.layout.charMap.get(exp);
    const res = ty.input(ty.codeMode ? codeMatcher(e) : charMatcher(ch), w.time);
    kb.flash(e.code, res.ok);

    if (res.ok) {
      app.mismatch = 0;
      w.addFuel(BAL.fuelPerChar);
      if (res.completed) onWordCompleted(res);
      else KI.audio.play('key');
    } else {
      KI.audio.play('wrong');
      w.weaponLevel = 1;
      flagError();
      let layoutIssue = false;
      const caps = e.getModifierState && e.getModifierState('CapsLock');
      if (!ty.codeMode && caps && exp && ch.toLowerCase() === exp.toLowerCase()) {
        toast(t('warn.caps'), 'caps');
      } else if (
        !ty.codeMode && expInfo && !expInfo.altgr && !expInfo.dead &&
        e.code === expInfo.code && ch.toLowerCase() !== exp.toLowerCase()
      ) {
        // Right physical key, wrong character → the OS layout is probably not the one we need.
        layoutIssue = true;
        app.mismatch++;
        if (app.mismatch >= 2) toast(t('warn.layout', { layout: KI.layoutOsName(app.layout, KI.i18n.lang) }), 'layout', 5000);
      }
      // A repeated typo (same slip, see TypingSession.input) neither counts nor hurts.
      if (w.level >= BAL.mistakeDamageLevel && !layoutIssue && !res.repeat) w.damageShip(BAL.mistakeDamage(w.level), 'typo');
    }
    renderWord();
  }

  function onWordCompleted(res) {
    const w = app.world;
    const s = w.ship;
    const mult = res.mult;
    const bonus = res.length * BAL.fuelPerWordChar * (1 + 0.25 * (mult - 1));
    w.addFuel(bonus);
    w.score += Math.round(res.length * 3 * mult);
    w.weaponLevel = mult;
    w.addText(s.x, s.y - 46, '+' + Math.round(bonus + res.length * BAL.fuelPerChar), '#ffc233', 15);
    const repairPct = res.length * BAL.repairPerChar * (res.perfect ? BAL.repairPerfectMult : 1);
    const repaired = w.repairShip((repairPct / 100) * BAL.hullMax);
    if (repaired > 0) w.addText(s.x + 34, s.y - 30, '+' + repaired.toFixed(1), '#6fe3a0', 12);
    if (res.perfect) {
      w.launchMissiles(Math.min(6, 1 + Math.floor(res.length / 4)));
      w.addText(s.x, s.y - 66, t('float.perfect'), '#5dff9d', 14);
      KI.audio.play('perfect');
    } else {
      KI.audio.play('word');
    }
  }

  let errTimer = 0;
  function flagError() {
    const el = $('word');
    el.classList.remove('shake');
    void el.offsetWidth;
    el.classList.add('shake', 'err');
    clearTimeout(errTimer);
    errTimer = setTimeout(() => el.classList.remove('shake', 'err'), 300);
  }

  // ------------------------------------------------------------------ word panel
  function translationFor(item) {
    if (!S.data.showTranslation) return '';
    const ui = KI.i18n.lang;
    if (ui === app.pack.lang) return '';
    return item.tr[ui] || item.tr.en || '';
  }

  function renderWord() {
    const ty = app.typing;
    if (!ty) return;
    const item = ty.current;
    let html = '';
    for (const g of item.groups) {
      const cls = g.to <= ty.ui ? 'done' : g.from <= ty.ui ? 'cur' : 'todo';
      const sp = g.text === ' ';
      html += `<span class="ch ${cls}${sp ? ' sp' : ''}">${sp ? '&nbsp;' : esc(g.text)}</span>`;
    }
    $('word').innerHTML = html;
    fitWord(item.display);
    if (app.pack.reading) {
      $('reading').innerHTML = ty
        .reading()
        .map((r) => `<span class="${r.st}">${r.c === ' ' ? '&nbsp;' : esc(r.c)}</span>`)
        .join('');
    }
    setText($('translation'), translationFor(item));
    setText($('next-word'), ty.next.display);
    const exp = ty.expected;
    updateFingerHint(exp, kb.mark(exp));
  }

  const WIDE = /[ᄀ-ᇿ⺀-鿿가-힯豈-﫿＀-￯]/;
  function fitWord(text) {
    const box = $('word-box');
    const avail = box.clientWidth - 28;
    let ems = 0;
    for (const c of text) ems += WIDE.test(c) ? 1.05 : 0.64;
    const size = Math.max(18, Math.min(46, avail / Math.max(ems, 2.6)));
    $('word').style.fontSize = size.toFixed(1) + 'px';
  }

  function updateFingerHint(ch, info) {
    const el = $('finger-hint');
    if (!info) {
      el.innerHTML = '';
      return;
    }
    if (info.missing) {
      el.textContent = t('hint.missing');
      return;
    }
    const dot = (f) => `<span class="fdot f-${f}"></span>`;
    const part = (f, text) => `<span>${dot(f)}${esc(text)}</span>`;
    if (ch === ' ') {
      el.innerHTML = part('T', KI.util.capitalize(t('hint.space')));
      return;
    }
    const parts = [];
    if (info.dead) parts.push(part(info.dead.finger, KI.util.capitalize(t('hint.dead', { key: info.dead.char })) + (info.dead.shift ? ' + Shift' : '')));
    parts.push(part(info.finger, KI.util.capitalize(t('finger.' + info.finger))));
    if (info.shiftFinger) parts.push(part(info.shiftFinger, t('hint.shift', { finger: t('finger.' + info.shiftFinger) })));
    if (info.altgr) parts.push(part('T', t('hint.altgr')));
    el.innerHTML = parts.join('<span class="sep">·</span>');
  }

  // ------------------------------------------------------------------ HUD
  function updateHud(dt) {
    const w = app.world;
    const s = w.ship;
    const ty = app.typing;
    const fuelPct = s.fuel / BAL.fuelMax;
    $('fuel-fill').style.width = (fuelPct * 100).toFixed(1) + '%';
    setText($('fuel-val'), Math.ceil(s.fuel) + '%');
    setText($('fuel-rate'), t('unit.perSec', { n: w.fuelDrain().toFixed(1) }));
    $('bar-fuel').classList.toggle('low', fuelPct < 0.22);
    $('hull-fill').style.width = ((Math.max(0, s.hp) / BAL.hullMax) * 100).toFixed(1) + '%';
    setText($('hull-val'), Math.ceil(s.hp));
    $('bar-hull').classList.toggle('low', s.hp / BAL.hullMax < 0.3);
    setText($('hud-level'), w.level);
    setText($('hud-score'), w.score);
    $('level-progress-fill').style.width = ((w.levelTime / BAL.levelDuration) * 100).toFixed(1) + '%';
    $('stage').classList.toggle('nofuel', s.alive && s.fuel <= 0);

    app.hudTimer -= dt;
    if (app.hudTimer <= 0) {
      app.hudTimer = 0.25;
      setText($('stat-speed'), `${Math.round(ty.cpm(w.time))} ${t('unit.cpm')}`);
      setText($('stat-acc'), Math.round(ty.accuracy() * 100) + '%');
    }
    const m = ty.comboMult;
    const ce = $('stat-combo');
    setText(ce, '×' + m);
    ce.className = 'c' + m;
  }

  function banner(title, sub, warn) {
    const b = $('banner');
    $('banner-title').textContent = title;
    $('banner-sub').textContent = sub || '';
    b.classList.toggle('warn', !!warn);
    b.classList.remove('show');
    void b.offsetWidth;
    b.classList.add('show');
  }

  const toastTimers = {};
  function toast(text, id, ms) {
    let el = document.querySelector(`.toast[data-id="${id}"]`);
    if (!el) {
      el = document.createElement('div');
      el.className = 'toast';
      el.dataset.id = id;
      $('toasts').appendChild(el);
    }
    el.textContent = text;
    clearTimeout(toastTimers[id]);
    toastTimers[id] = setTimeout(() => el.remove(), ms || 2500);
  }

  function handleEvents(events) {
    if (app.state === 'menu') return; // demo world is silent
    for (const ev of events) {
      switch (ev.type) {
        case 'levelup': {
          app.typing.setLevel(ev.level);
          KI.audio.play('levelup');
          const isMistakeLevel = ev.level === BAL.mistakeDamageLevel;
          banner(t('banner.level', { n: ev.level }), isMistakeLevel ? t('banner.mistakes') : t('banner.faster'), isMistakeLevel);
          break;
        }
        case 'boss':
          KI.audio.play('alarm');
          banner(t('banner.boss'), '', true);
          break;
        case 'bossDown':
          banner(t('banner.bossDown'), '');
          break;
        case 'kill':
          KI.audio.play(ev.big > 1.5 ? 'bigExplode' : 'explode');
          break;
        case 'damage':
          if (ev.kind !== 'typo') KI.audio.play('hit');
          break;
        case 'nofuel':
          KI.audio.play('nofuel');
          break;
        case 'refuel':
          KI.audio.play('refuel');
          break;
        case 'shoot':
          KI.audio.play('shoot');
          break;
        case 'missiles':
          KI.audio.play('missile');
          break;
        case 'dead':
          KI.audio.play('bigExplode');
          break;
      }
    }
  }

  // ------------------------------------------------------------------ layout
  function resize() {
    const r = $('stage').getBoundingClientRect();
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    app.cssW = Math.max(1, r.width);
    app.cssH = Math.max(1, r.height);
    canvas.width = Math.round(app.cssW * dpr);
    canvas.height = Math.round(app.cssH * dpr);
    app.world.resize(app.cssW, app.cssH);
    fitKeyboard();
    if (app.typing) renderWord();
  }

  function fitKeyboard() {
    const panelW = $('panel').clientWidth || window.innerWidth;
    const narrow = window.innerWidth < 820;
    const maxW = narrow ? panelW - 20 : Math.min(600, panelW * 0.46);
    const maxH = Math.max(110, window.innerHeight * 0.3);
    kb.fit(maxW, maxH);
  }

  // ------------------------------------------------------------------ loop
  let last = performance.now();
  function loop(now) {
    const dt = Math.min(0.033, Math.max(0, (now - last) / 1000));
    last = now;
    const w = app.world;
    if (app.state !== 'paused') w.update(dt);
    handleEvents(w.drainEvents());
    if (app.state === 'playing') {
      updateHud(dt);
      if (!w.ship.alive) {
        app.deadTimer += dt;
        if (app.deadTimer > 1.6) gameOver();
      }
    }
    w.render(ctx);
    requestAnimationFrame(loop);
  }

  // Exposed for debugging in the console.
  KI.app = app;

  init();
})(window.KI);
