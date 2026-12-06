/* Persistent settings (localStorage). */
(function (KI) {
  'use strict';
  const STORAGE_KEY = 'keyboard-invaders.settings.v1';
  const DEFAULTS = {
    uiLang: null, // null → detect from the browser
    inputLang: 'hu',
    showTranslation: true,
    showKeyboard: true,
    fingerColors: true,
    lenient: false,
    sound: true,
    best: {}, // best score per word pack
  };

  KI.settings = {
    data: JSON.parse(JSON.stringify(DEFAULTS)),
    load() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) Object.assign(this.data, JSON.parse(raw));
      } catch (e) {
        /* storage unavailable — keep defaults */
      }
      if (!this.data.best || typeof this.data.best !== 'object') this.data.best = {};
    },
    save() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
      } catch (e) {
        /* ignore */
      }
    },
    set(key, value) {
      this.data[key] = value;
      this.save();
    },
  };
})(window.KI);
