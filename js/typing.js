/* Typing session: picks words, checks keystrokes, keeps statistics. No DOM here.
 *
 * A word is a list of units (see KI.prepareItem). Each unit has one or more spellings —
 * strings of layout characters. For alphabetic languages a unit is one character; for
 * Japanese it is a kana with its romaji spellings (し = shi / si), for Chinese a hanzi with
 * its pinyin, for Korean a Hangul syllable split into jamo keystrokes.
 *
 * input(match) receives a function telling whether the pressed key produces a given layout
 * character, so the same logic works for character-based and physical-key-based input.
 */
(function (KI) {
  'use strict';

  // Probability of each tier (easy → hard) per level; the last row repeats for higher levels.
  const TIER_WEIGHTS = [
    [1, 0, 0, 0, 0], // level 1
    [0.65, 0.35, 0, 0, 0],
    [0.3, 0.6, 0.1, 0, 0],
    [0.15, 0.5, 0.25, 0.1, 0],
    [0.1, 0.35, 0.3, 0.25, 0],
    [0.05, 0.25, 0.3, 0.3, 0.1],
    [0.05, 0.2, 0.25, 0.3, 0.2],
    [0, 0.15, 0.25, 0.3, 0.3], // level 8+
  ];
  const RECENT_SIZE = 14;

  class TypingSession {
    constructor(pack) {
      this.pack = pack;
      this.codeMode = pack.match === 'code';
      this.level = 1;
      this.decks = []; // per tier: words not yet shown in this round
      this.recent = [];
      this.streak = 0;
      this.keyTimes = [];
      this.graceUntil = 0; // repeated typos before this time (or a correct key) are not counted
      this.stats = { correct: 0, wrong: 0, words: 0, perfect: 0, bestStreak: 0, errorsByChar: Object.create(null) };
      this._setWord(this._pick());
      this.next = this._pick();
    }

    _setWord(item) {
      this.current = item;
      this.ui = 0; // current unit
      this.buf = ''; // what has been typed of the current unit
      this.typed = []; // spelling actually used for finished units
      this.wordErrors = 0;
    }

    /** The layout character expected next (for hints and error stats). */
    get expected() {
      const units = this.current.units;
      const u = units[this.ui];
      if (!u) return undefined;
      const cands = u.keys.filter((k) => k.startsWith(this.buf));
      // Unit already complete but could still be extended (Japanese ん = n / nn):
      // the likelier next key is the start of the next unit.
      if (cands.includes(this.buf) && units[this.ui + 1]) return units[this.ui + 1].keys[0][0];
      const longer = cands.find((k) => k.length > this.buf.length);
      return longer ? longer[this.buf.length] : undefined;
    }

    /** Perfect words in a row → multiplier 1/2/3 (fuel bonus, weapon level). */
    get comboMult() {
      return this.streak >= 6 ? 3 : this.streak >= 3 ? 2 : 1;
    }

    setLevel(level) {
      this.level = level;
    }

    accuracy() {
      const total = this.stats.correct + this.stats.wrong;
      return total ? this.stats.correct / total : 1;
    }

    /** Keystrokes per minute over the last `win` seconds of game time. */
    cpm(now, win) {
      win = win || 12;
      const from = now - win;
      let n = 0;
      for (let i = this.keyTimes.length - 1; i >= 0 && this.keyTimes[i] >= from; i--) n++;
      const span = Math.min(win, Math.max(now, 1));
      return (n / span) * 60;
    }

    /**
     * Feed one keystroke. `match(ch)` → does this keystroke type layout character ch?
     * Returns { ok:true } | { ok:true, completed, perfect, length, mult } | { ok:false, expected, repeat? }
     * One slip often produces several wrong keys in a row: after a typo, further typos are
     * `repeat` and not counted until a correct key or `typoGrace` seconds of game time.
     */
    input(match, now) {
      const exp = this.expected;
      if (exp === undefined) return { ok: false, expected: exp };

      if (this._step(match)) {
        this.graceUntil = 0;
        this.stats.correct++;
        this.keyTimes.push(now);
        if (this.keyTimes.length > 600) this.keyTimes.splice(0, 300);

        if (this.ui >= this.current.units.length) {
          const done = this.current;
          const perfect = this.wordErrors === 0;
          this.stats.words++;
          if (perfect) {
            this.stats.perfect++;
            this.streak++;
            this.stats.bestStreak = Math.max(this.stats.bestStreak, this.streak);
          }
          this._setWord(this.next);
          this.next = this._pick();
          return { ok: true, completed: done, perfect, length: done.keyCount, mult: this.comboMult };
        }
        return { ok: true };
      }

      if (now < this.graceUntil) return { ok: false, expected: exp, repeat: true };
      this.graceUntil = now + ((KI.BALANCE && KI.BALANCE.typoGrace) || 2);
      this.stats.wrong++;
      this.wordErrors++;
      this.streak = 0;
      this.stats.errorsByChar[exp] = (this.stats.errorsByChar[exp] || 0) + 1;
      return { ok: false, expected: exp };
    }

    _step(match) {
      const units = this.current.units;
      const u = units[this.ui];
      const cands = u.keys.filter((k) => k.startsWith(this.buf));
      for (const k of cands) {
        if (k.length > this.buf.length && match(k[this.buf.length])) {
          this.buf += k[this.buf.length];
          this._maybeFinishUnit();
          return true;
        }
      }
      // The current unit is complete as typed (ambiguous case): the key may start the next unit.
      if (cands.includes(this.buf) && units[this.ui + 1]) {
        this._finishUnit();
        for (const k of units[this.ui].keys) {
          if (match(k[0])) {
            this.buf = k[0];
            this._maybeFinishUnit();
            return true;
          }
        }
      }
      return false;
    }

    _maybeFinishUnit() {
      const units = this.current.units;
      const u = units[this.ui];
      if (!u.keys.includes(this.buf)) return;
      const longer = u.keys.some((k) => k.length > this.buf.length && k.startsWith(this.buf));
      if (!longer || this.ui === units.length - 1) this._finishUnit();
    }

    _finishUnit() {
      this.typed[this.ui] = this.buf;
      this.ui++;
      this.buf = '';
    }

    /** Characters of the keystroke line (romaji / pinyin / jamo) with their state, for display. */
    reading() {
      const out = [];
      this.current.units.forEach((u, i) => {
        let s;
        let done;
        if (i < this.ui) {
          s = this.typed[i];
          done = s.length;
        } else if (i === this.ui) {
          s = u.keys.find((k) => k.startsWith(this.buf)) || u.keys[0];
          done = this.buf.length;
        } else {
          s = u.keys[0];
          done = 0;
        }
        const label = u.label && s === u.keys[0] && u.label.length === s.length ? u.label : s;
        for (let j = 0; j < s.length; j++) {
          out.push({ c: label[j], st: j < done ? 'done' : i === this.ui && j === done ? 'cur' : 'todo' });
        }
        if (u.gap && i < this.current.units.length - 1) out.push({ c: ' ', st: 'gap' });
      });
      return out;
    }

    _tierWeights() {
      const n = this.pack.tiers.length;
      const row = TIER_WEIGHTS[Math.min(this.level, TIER_WEIGHTS.length) - 1];
      const w = row.slice(0, n);
      while (w.length < n) w.push(0);
      // Packs with fewer tiers: give the missing (harder) share to the hardest available tier.
      const lost = row.slice(n).reduce((a, b) => a + b, 0);
      if (lost > 0) w[n - 1] += lost;
      return w;
    }

    /** Words with characters the player often gets wrong are picked more often. */
    _wordWeight(item) {
      let w = 1;
      for (const c of item.tokens) {
        const e = this.stats.errorsByChar[c];
        if (e) w += Math.min(e, 6) * 0.35;
      }
      return w;
    }

    /*
     * Each tier is a shuffled deck: every word of the tier comes once, in random order, before
     * any word repeats; then the deck is reshuffled. The draw is weighted, so words with the
     * player's weak characters tend to come earlier in the round.
     */
    _pick() {
      const tiers = this.pack.tiers;
      let ti = KI.util.weightedIndex(this._tierWeights());
      if (ti < 0) ti = tiers.length - 1;
      let deck = this.decks[ti];
      if (!deck || !deck.length) deck = this.decks[ti] = this._newDeck(tiers[ti]);
      if (!deck.length) deck = this._newDeck(tiers.flat()); // tier unusable: any word will do
      for (const it of deck) KI.prepareItem(this.pack, it);
      const idx = Math.max(0, KI.util.weightedIndex(deck.map((it) => this._wordWeight(it))));
      const item = deck.splice(idx, 1)[0];
      this.recent.push(item.text);
      if (this.recent.length > RECENT_SIZE) this.recent.shift();
      return item;
    }

    /** A fresh deck for a tier, leaving out words just seen so a reshuffle doesn't repeat them. */
    _newDeck(pool) {
      const usable = pool.filter((it) => !it.broken);
      const fresh = usable.filter((it) => !this.recent.includes(it.text) && it !== this.current && it !== this.next);
      return fresh.length ? fresh : usable.filter((it) => it !== this.current);
    }
  }

  KI.TypingSession = TypingSession;
})(window.KI);
