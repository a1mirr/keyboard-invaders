/* Chinese: pinyin input (as with Microsoft Pinyin / Sogou), tones are not typed, ü is typed as v.
 * Entries carry pinyin with tone marks in the 'reading' field, one syllable per character:
 *   你好 | nǐ hǎo | ...
 */
(function (KI) {
  'use strict';

  const toKeys = (syl) =>
    syl
      .replace(/[üǖǘǚǜ]/g, 'v')
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '');

  KI.registerSegmenter('zh', (item) => {
    const chars = [...item.text].filter((c) => c !== ' ');
    const syllables = (item.reading || '').trim().split(/\s+/).filter(Boolean);
    if (chars.length !== syllables.length) {
      throw new Error(`${chars.length} characters but ${syllables.length} pinyin syllables`);
    }
    const units = [];
    const groups = [];
    chars.forEach((c, i) => {
      const label = syllables[i].normalize('NFC').toLowerCase();
      units.push({ keys: [toKeys(label)], label, gap: true });
      groups.push({ text: c, from: i, to: i + 1 });
    });
    return { units, groups };
  });
})(window.KI);
