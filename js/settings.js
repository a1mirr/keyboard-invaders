/* Persistent settings and records (localStorage). */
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
    records: {}, // per word pack: [{ score, level, cpm, acc, time, date }], best first
  };

  const S = (KI.settings = {
    data: JSON.parse(JSON.stringify(DEFAULTS)),
    load() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) Object.assign(this.data, JSON.parse(raw));
      } catch (e) {
        /* storage unavailable — keep defaults */
      }
      if (!this.data.records || typeof this.data.records !== 'object') this.data.records = {};
      // Older versions kept only the best score per pack.
      if (this.data.best && typeof this.data.best === 'object') {
        for (const [pack, score] of Object.entries(this.data.best)) {
          if (score > 0 && !(this.data.records[pack] || []).length) this.data.records[pack] = [{ score, date: 0 }];
        }
      }
      delete this.data.best;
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
  });

  /** Records: the best runs per input language, plus a list across all languages. */
  const MAX = 20;
  const byScore = (a, b) => b.score - a.score || a.date - b.date; // ties: the earlier run ranks higher
  KI.records = {
    list(pack) {
      return S.data.records[pack] || [];
    },
    /** All stored runs of every language, each with its `pack`, best first. */
    all() {
      const out = [];
      for (const [pack, list] of Object.entries(S.data.records)) {
        if (!KI.wordPacks[pack]) continue;
        for (const r of list) out.push(Object.assign({ pack }, r));
      }
      return out.sort(byScore);
    },
    best(pack) {
      const l = this.list(pack);
      return l.length ? l[0].score : 0;
    },
    /** Stores a run; returns its rank in this language and across all languages (1 = best). */
    add(pack, run) {
      const rankIn = (list) => 1 + list.filter((r) => r !== run && (r.score > run.score || (r.score === run.score && r.date <= run.date))).length;
      const rankAll = rankIn(this.all());
      const list = this.list(pack).concat(run).sort(byScore);
      const rank = rankIn(list);
      S.data.records[pack] = list.slice(0, MAX);
      S.save();
      return { rank, rankAll };
    },
  };
})(window.KI);
