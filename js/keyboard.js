/* On-screen keyboard: renders a layout, highlights the key (and Shift) for the next character. */
(function (KI) {
  'use strict';

  class KeyboardView {
    constructor(root) {
      this.root = root;
      this.layout = null;
      this.keyEls = new Map();
      this.marked = [];
    }

    render(layout) {
      this.layout = layout;
      this.keyEls.clear();
      this.marked = [];
      this.root.innerHTML = '';
      for (const row of layout.rows) {
        const rowEl = document.createElement('div');
        rowEl.className = 'kb-row';
        for (const k of row) {
          const el = document.createElement('div');
          el.className = 'key';
          if (!k.mod || KI.COLORED_MODS.includes(k.code)) el.classList.add('f-' + k.finger);
          if (k.mod) el.classList.add('mod');
          if (KI.HOME_KEYS.includes(k.code)) el.classList.add('home');
          if (k.code === 'Space') el.classList.add('space');
          el.style.setProperty('--w', k.w);

          if (k.mod) {
            el.textContent = k.code === 'Space' ? layout.shortName || '' : k.label;
          } else if (k.isLetter || k.shift === k.base) {
            const s = document.createElement('span');
            s.className = 'lm';
            s.textContent = k.isLetter ? k.shift : k.base;
            el.appendChild(s);
          } else {
            const top = document.createElement('span');
            top.className = 'lt';
            top.textContent = k.shift !== k.base ? k.shift : '';
            const bot = document.createElement('span');
            bot.className = 'lb';
            bot.textContent = k.base;
            el.append(top, bot);
          }
          if (k.alt) {
            const a = document.createElement('span');
            a.className = 'la';
            a.textContent = k.alt;
            el.appendChild(a);
          }
          rowEl.appendChild(el);
          this.keyEls.set(k.code, el);
        }
        this.root.appendChild(rowEl);
      }
    }

    _add(code, cls) {
      const el = this.keyEls.get(code);
      if (!el) return;
      el.classList.add(cls);
      this.marked.push(el);
    }

    /** Touch typing: Shift is pressed by the hand opposite to the key. Returns the Shift finger. */
    _shiftFor(finger) {
      const code = finger[0] === 'L' ? 'ShiftRight' : 'ShiftLeft';
      this._add(code, 'target-shift');
      return code === 'ShiftRight' ? 'R5' : 'L5';
    }

    /**
     * Highlight the key(s) for `ch`.
     * Returns { finger, code, shiftFinger?, altgr?, dead? } or { missing:true } or null.
     */
    mark(ch) {
      for (const el of this.marked) el.classList.remove('target', 'target-shift', 'target-dead');
      this.marked = [];
      if (ch == null || !this.layout) return null;
      const info = this.layout.charMap.get(ch);
      if (!info) return { missing: true };
      this._add(info.code, 'target');
      const res = { finger: info.finger, code: info.code };
      if (info.shift) res.shiftFinger = this._shiftFor(info.finger);
      if (info.altgr) {
        this._add('AltRight', 'target-shift');
        res.altgr = true;
      }
      if (info.dead) {
        this._add(info.dead.code, 'target-dead');
        res.dead = { char: info.dead.char, finger: info.dead.finger, shift: !!info.dead.shift };
        if (info.dead.shift && !info.shift) this._shiftFor(info.dead.finger);
      }
      return res;
    }

    /** Briefly flash the physical key that was pressed. */
    flash(code, ok) {
      const el = this.keyEls.get(code);
      if (!el) return;
      el.classList.remove('press-ok', 'press-bad');
      void el.offsetWidth; // restart the transition
      el.classList.add(ok ? 'press-ok' : 'press-bad');
      clearTimeout(el._flashTimer);
      el._flashTimer = setTimeout(() => el.classList.remove('press-ok', 'press-bad'), 180);
    }

    /** Size keys so the keyboard fits into maxW × maxH pixels. */
    fit(maxW, maxH) {
      let ku = Math.floor((maxW - 18) / 15);
      if (maxH) ku = Math.min(ku, Math.floor((maxH - 18) / 5));
      ku = Math.max(18, Math.min(38, ku));
      this.root.style.setProperty('--ku', ku + 'px');
    }
  }

  KI.KeyboardView = KeyboardView;
})(window.KI);
