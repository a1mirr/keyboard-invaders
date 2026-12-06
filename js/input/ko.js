/* Korean: 2-set (Dubeolsik) keyboard. Each Hangul syllable is split into the jamo keys that type it;
 * compound vowels and final clusters are typed as two keys (ㅘ = ㅗ + ㅏ, ㄳ = ㄱ + ㅅ).
 */
(function (KI) {
  'use strict';

  const CHO = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
  const JUNG = 'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ';
  const JONG = ['', ...'ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ'];
  const SPLIT = {
    ㅘ: 'ㅗㅏ', ㅙ: 'ㅗㅐ', ㅚ: 'ㅗㅣ', ㅝ: 'ㅜㅓ', ㅞ: 'ㅜㅔ', ㅟ: 'ㅜㅣ', ㅢ: 'ㅡㅣ',
    ㄳ: 'ㄱㅅ', ㄵ: 'ㄴㅈ', ㄶ: 'ㄴㅎ', ㄺ: 'ㄹㄱ', ㄻ: 'ㄹㅁ', ㄼ: 'ㄹㅂ', ㄽ: 'ㄹㅅ',
    ㄾ: 'ㄹㅌ', ㄿ: 'ㄹㅍ', ㅀ: 'ㄹㅎ', ㅄ: 'ㅂㅅ',
  };
  const split = (j) => SPLIT[j] || j;

  /** Jamo keystrokes for one Hangul syllable, or null for anything else. */
  KI.hangulKeys = function (ch) {
    const c = ch.charCodeAt(0) - 0xac00;
    if (c < 0 || c > 11171) return null;
    const cho = Math.floor(c / 588);
    const jung = Math.floor((c % 588) / 28);
    const jong = c % 28;
    return CHO[cho] + split(JUNG[jung]) + split(JONG[jong]);
  };

  KI.registerSegmenter('ko', (item) => {
    const units = [];
    const groups = [];
    for (const c of item.text) {
      units.push({ keys: [KI.hangulKeys(c) || c] });
      groups.push({ text: c, from: units.length - 1, to: units.length });
    }
    return { units, groups };
  });
})(window.KI);
