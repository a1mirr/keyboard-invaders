/* Keyboard Invaders — namespace, registries, utilities, i18n.
 *
 * Everything that is language-specific is registered through three registries:
 *   KI.registerLocale(id, def)   — interface language (js/i18n/*.js)
 *   KI.registerLayout(def)       — physical keyboard layout (js/layouts/*.js)
 *   KI.registerWordPack(def)     — words/phrases for a typing language (js/words/*.js)
 * Adding a language means adding files and <script> tags — no engine changes.
 */
(function () {
  'use strict';
  const KI = (window.KI = window.KI || {});

  KI.locales = {};
  KI.layouts = {};
  KI.wordPacks = {};

  // ---------------------------------------------------------------- utils
  KI.util = {
    clamp: (v, a, b) => (v < a ? a : v > b ? b : v),
    lerp: (a, b, k) => a + (b - a) * k,
    rand: (a, b) => a + Math.random() * (b - a),
    weightedIndex(weights) {
      let total = 0;
      for (const w of weights) total += Math.max(0, w);
      if (total <= 0) return -1;
      let r = Math.random() * total;
      for (let i = 0; i < weights.length; i++) {
        r -= Math.max(0, weights[i]);
        if (r < 0) return i;
      }
      return weights.length - 1;
    },
    escapeHtml(s) {
      return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    },
    capitalize: (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s),
  };

  // ---------------------------------------------------------------- fingers
  // Physical key (KeyboardEvent.code) → finger. Same for every layout, because it is
  // about where the key physically is, not what it types.
  KI.FINGERS = ['L5', 'L4', 'L3', 'L2', 'T', 'R2', 'R3', 'R4', 'R5'];
  KI.FINGER_BY_CODE = {
    Backquote: 'L5', Digit1: 'L5', Digit2: 'L4', Digit3: 'L3', Digit4: 'L2', Digit5: 'L2',
    Digit6: 'R2', Digit7: 'R2', Digit8: 'R3', Digit9: 'R4', Digit0: 'R5', Minus: 'R5', Equal: 'R5', Backspace: 'R5',
    Tab: 'L5', KeyQ: 'L5', KeyW: 'L4', KeyE: 'L3', KeyR: 'L2', KeyT: 'L2',
    KeyY: 'R2', KeyU: 'R2', KeyI: 'R3', KeyO: 'R4', KeyP: 'R5', BracketLeft: 'R5', BracketRight: 'R5', Backslash: 'R5', Enter: 'R5', Enter2: 'R5',
    CapsLock: 'L5', KeyA: 'L5', KeyS: 'L4', KeyD: 'L3', KeyF: 'L2', KeyG: 'L2',
    KeyH: 'R2', KeyJ: 'R2', KeyK: 'R3', KeyL: 'R4', Semicolon: 'R5', Quote: 'R5',
    ShiftLeft: 'L5', IntlBackslash: 'L5', KeyZ: 'L5', KeyX: 'L4', KeyC: 'L3', KeyV: 'L2', KeyB: 'L2',
    KeyN: 'R2', KeyM: 'R2', Comma: 'R3', Period: 'R4', Slash: 'R5', IntlRo: 'R5', ShiftRight: 'R5',
    Space: 'T',
  };
  KI.HOME_KEYS = ['KeyF', 'KeyJ'];
  // Modifier keys that still get a finger colour on the on-screen keyboard.
  KI.COLORED_MODS = ['Space', 'ShiftLeft', 'ShiftRight', 'Tab', 'CapsLock', 'Enter', 'Enter2', 'Backspace'];

  // ---------------------------------------------------------------- layouts
  /**
   * A character key: physical code, unshifted char, shifted char (defaults to upper case).
   * The 4th argument is either the width in key units or { w, alt, altShift } —
   * alt/altShift are the characters typed with AltGr (e.g. Polish ą).
   */
  KI.key = (code, base, shift, opts) => {
    const o = typeof opts === 'number' ? { w: opts } : opts || {};
    const k = { code, base, shift: shift != null ? shift : base.toUpperCase(), w: o.w || 1 };
    if (o.alt) {
      k.alt = o.alt;
      k.altShift = o.altShift != null ? o.altShift : o.alt.toUpperCase();
    }
    return k;
  };
  /** A modifier / non-character key. */
  KI.mod = (code, label, w) => ({ code, label: label || '', w: w || 1, mod: true });

  /*
   * def.dead (optional) describes dead keys: { '´': 'aá eé …' } — press the dead key, then
   * the base letter, to get the composed one. Each pair is "<base><composed>".
   */
  KI.registerLayout = function (def) {
    const charMap = new Map(); // char → { code, shift, finger, altgr?, dead? }
    const keys = new Map(); // code → key
    const put = (ch, info) => {
      if (ch && !charMap.has(ch)) charMap.set(ch, info);
    };
    for (const row of def.rows) {
      for (const k of row) {
        k.finger = (def.fingers && def.fingers[k.code]) || KI.FINGER_BY_CODE[k.code] || 'T';
        keys.set(k.code, k);
        if (k.mod) continue;
        k.isLetter = k.base.toUpperCase() !== k.base && k.shift === k.base.toUpperCase();
        put(k.base, { code: k.code, shift: false, finger: k.finger });
        put(k.shift, { code: k.code, shift: true, finger: k.finger });
      }
    }
    // AltGr layer after the plain one, so plain keys win when a char exists on both.
    for (const k of keys.values()) {
      if (!k.alt) continue;
      put(k.alt, { code: k.code, shift: false, altgr: true, finger: k.finger });
      put(k.altShift, { code: k.code, shift: true, altgr: true, finger: k.finger });
    }
    charMap.set(' ', { code: 'Space', shift: false, finger: 'T' });
    if (def.dead) {
      for (const [d, pairs] of Object.entries(def.dead)) {
        const dInfo = charMap.get(d);
        if (!dInfo) {
          console.warn(`[KI] layout "${def.id}": dead key "${d}" is not on the layout`);
          continue;
        }
        for (const pair of pairs.split(/\s+/)) {
          const [base, composed] = [...pair];
          const bInfo = base && charMap.get(base);
          if (bInfo && composed) put(composed, Object.assign({}, bInfo, { dead: Object.assign({ char: d }, dInfo) }));
        }
      }
    }
    def.charMap = charMap;
    def.keys = keys;
    KI.layouts[def.id] = def;
  };

  // ---------------------------------------------------------------- segmenters (input methods)
  /*
   * A segmenter turns a word into keystroke units and display groups:
   *   units:  [{ keys: ['spelling', 'alternative', …], label? }]  — what has to be typed
   *   groups: [{ text, from, to }]                                — what is shown, mapped to unit ranges
   * Each spelling is a string of layout characters (one character = one keystroke).
   * 'chars' (default) is one unit per character; CJK languages register their own (js/input/*.js).
   */
  KI.segmenters = {};
  KI.registerSegmenter = function (id, fn) {
    KI.segmenters[id] = fn;
  };
  KI.registerSegmenter('chars', (item) => {
    const chars = [...item.text];
    return {
      units: chars.map((c) => ({ keys: [c] })),
      groups: chars.map((c, i) => ({ text: c, from: i, to: i + 1 })),
    };
  });

  /** Lazily split a word item into units/groups (cached on the item). */
  KI.prepareItem = function (pack, item) {
    if (item.units) return item;
    const seg = KI.segmenters[pack.segmenter || 'chars'](item, pack);
    item.units = seg.units;
    item.groups = seg.groups;
    item.display = seg.groups.map((g) => g.text).join('');
    item.keyCount = seg.units.reduce((n, u) => n + u.keys[0].length, 0);
    item.tokens = new Set();
    for (const u of seg.units) for (const c of u.keys[0]) item.tokens.add(c);
    return item;
  };

  /** Localised name of the OS layout the player has to switch to. */
  KI.layoutOsName = function (layout, lang) {
    const n = layout.osName;
    if (!n) return layout.name;
    if (typeof n === 'string') return n;
    return n[lang] || n.en || layout.name;
  };

  // ---------------------------------------------------------------- word packs
  /*
   * def.tiers: array of text blocks, easiest first. One entry per line, fields separated by |.
   * The fields are given by def.fields, by default ['text', ...def.trLangs]:
   *   text | translation-1 | translation-2 ...
   * A pack may add a 'reading' field (e.g. pinyin) for its segmenter. Lines starting with # are comments.
   */
  KI.registerWordPack = function (def) {
    const trLangs = def.trLangs || [];
    const fields = def.fields || ['text'].concat(trLangs);
    const seen = new Set();
    const dupes = [];
    def.tiers = def.tiers
      .map((block) =>
        block
          .split('\n')
          .map((l) => l.trim())
          .filter((l) => l && !l.startsWith('#'))
          .map((line) => {
            const parts = line.split('|').map((s) => s.trim());
            const item = { text: '', tr: {} };
            fields.forEach((f, i) => {
              const v = (parts[i] || '').normalize('NFC');
              if (f === 'text') item.text = v;
              else if (f === 'reading') item.reading = v;
              else if (v) item.tr[f] = v;
            });
            return item;
          })
          // A text appears once per pack, in the first (easiest) tier that lists it.
          .filter((item) => {
            if (!item.text) return false;
            if (seen.has(item.text)) {
              dupes.push(item.text);
              return false;
            }
            seen.add(item.text);
            return true;
          })
      )
      .filter((tier) => tier.length > 0);
    if (dupes.length) console.warn(`[KI] word pack "${def.id}": duplicates skipped:`, dupes.join(', '));
    KI.wordPacks[def.id] = def;
  };

  /** Warn in the console about entries a pack's layout cannot type. */
  KI.validatePack = function (pack) {
    const layout = KI.layouts[pack.layout];
    if (!layout) {
      console.warn(`[KI] word pack "${pack.id}" refers to unknown layout "${pack.layout}"`);
      return;
    }
    const missing = new Set();
    for (const tier of pack.tiers) {
      for (const item of tier) {
        try {
          KI.prepareItem(pack, item);
        } catch (e) {
          item.broken = true; // never offered to the player
          console.warn(`[KI] word pack "${pack.id}": cannot segment "${item.text}": ${e.message}`);
          continue;
        }
        for (const u of item.units) for (const k of u.keys) for (const ch of k) if (!layout.charMap.has(ch)) missing.add(ch);
      }
    }
    if (missing.size) console.warn(`[KI] word pack "${pack.id}" uses characters missing from layout "${layout.id}":`, [...missing].join(' '));
  };

  // ---------------------------------------------------------------- i18n
  KI.registerLocale = function (id, def) {
    KI.locales[id] = Object.assign({ id }, def);
  };

  KI.i18n = {
    lang: 'en',
    globals: {},
    t(key, params) {
      const loc = KI.locales[this.lang];
      const en = KI.locales.en;
      let s = (loc && loc.strings[key]) ?? (en && en.strings[key]) ?? key;
      const p = Object.assign({}, this.globals, params);
      return s.replace(/\{(\w+)\}/g, (m, k) => (p[k] != null ? p[k] : m));
    },
    apply(root) {
      root = root || document;
      root.querySelectorAll('[data-i18n]').forEach((el) => {
        el.textContent = this.t(el.dataset.i18n);
      });
      root.querySelectorAll('[data-i18n-title]').forEach((el) => {
        el.title = this.t(el.dataset.i18nTitle);
      });
      document.documentElement.lang = this.lang;
    },
    detect() {
      const list = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'en'];
      for (const l of list) {
        const code = String(l).slice(0, 2).toLowerCase();
        if (KI.locales[code]) return code;
      }
      return 'en';
    },
  };
})();
