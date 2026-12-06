/* Japanese: romaji input, as with Microsoft IME / Google IME in romaji mode.
 * Words are written in kana; kanji carry their reading in brackets: 日本[にほん].
 * Every kana becomes a unit with its romaji spellings; alternatives are accepted (し = shi / si).
 */
(function (KI) {
  'use strict';

  const TABLE = `
    あ a|い i|う u|え e|お o|か ka|き ki|く ku|け ke|こ ko|さ sa|し shi si|す su|せ se|そ so
    た ta|ち chi ti|つ tsu tu|て te|と to|な na|に ni|ぬ nu|ね ne|の no|は ha|ひ hi|ふ fu hu|へ he|ほ ho
    ま ma|み mi|む mu|め me|も mo|や ya|ゆ yu|よ yo|ら ra|り ri|る ru|れ re|ろ ro|わ wa|を wo
    が ga|ぎ gi|ぐ gu|げ ge|ご go|ざ za|じ ji zi|ず zu|ぜ ze|ぞ zo|だ da|ぢ di|づ du|で de|ど do
    ば ba|び bi|ぶ bu|べ be|ぼ bo|ぱ pa|ぴ pi|ぷ pu|ぺ pe|ぽ po
    ぁ xa la|ぃ xi li|ぅ xu lu|ぇ xe le|ぉ xo lo|ゃ xya lya|ゅ xyu lyu|ょ xyo lyo|ー -
    きゃ kya|きゅ kyu|きょ kyo|しゃ sha sya|しゅ shu syu|しぇ she sye|しょ sho syo
    ちゃ cha tya cya|ちゅ chu tyu cyu|ちぇ che tye|ちょ cho tyo cyo|にゃ nya|にゅ nyu|にょ nyo
    ひゃ hya|ひゅ hyu|ひょ hyo|みゃ mya|みゅ myu|みょ myo|りゃ rya|りゅ ryu|りょ ryo
    ぎゃ gya|ぎゅ gyu|ぎょ gyo|じゃ ja zya jya|じゅ ju zyu jyu|じぇ je zye|じょ jo zyo jyo
    びゃ bya|びゅ byu|びょ byo|ぴゃ pya|ぴゅ pyu|ぴょ pyo
    ふぁ fa|ふぃ fi|ふぇ fe|ふぉ fo|てぃ thi|でぃ dhi|うぃ wi|うぇ we
  `;
  const ROMAJI = {};
  for (const entry of TABLE.split(/[|\n]/)) {
    const parts = entry.trim().split(/\s+/);
    if (parts.length > 1) ROMAJI[parts[0]] = parts.slice(1);
  }

  // Katakana → hiragana for lookup (ー stays).
  const toHira = (c) => {
    const code = c.charCodeAt(0);
    return code >= 0x30a1 && code <= 0x30f6 ? String.fromCharCode(code - 0x60) : c;
  };

  function kanaUnits(kana) {
    const out = [];
    const chars = [...kana];
    for (let i = 0; i < chars.length; i++) {
      const c = chars[i];
      const h = toHira(c);
      const next = chars[i + 1];
      if (h === 'っ') out.push({ text: c, kind: 'tsu' });
      else if (h === 'ん') out.push({ text: c, kind: 'n' });
      else if (next && ROMAJI[h + toHira(next)]) {
        out.push({ text: c + next, keys: ROMAJI[h + toHira(next)].slice() });
        i++;
      } else if (ROMAJI[h]) out.push({ text: c, keys: ROMAJI[h].slice() });
      else if (c === ' ') out.push({ text: c, keys: [' '] });
      else throw new Error(`no romaji for "${c}"`);
    }
    return out;
  }

  const KANJI = '[\\u3005\\u4e00-\\u9fff]';
  const SEG = new RegExp(`(${KANJI}+)\\[([^\\]]+)\\]|([^\\[\\]\\u3005\\u4e00-\\u9fff]+)|(.)`, 'gu');

  KI.registerSegmenter('ja', (item) => {
    const segs = [];
    let m;
    SEG.lastIndex = 0;
    while ((m = SEG.exec(item.text))) {
      if (m[1]) segs.push({ display: m[1], kana: m[2], ruby: true });
      else if (m[3]) segs.push({ display: m[3], kana: m[3], ruby: false });
      else throw new Error(`kanji "${m[4]}" needs a reading in [brackets]`);
    }

    const flat = [];
    segs.forEach((s, si) => {
      for (const u of kanaUnits(s.kana)) {
        u.seg = si;
        flat.push(u);
      }
    });

    // っ doubles the next consonant (きっぷ = kippu), or is typed on its own (xtu).
    flat.forEach((u, j) => {
      if (u.kind !== 'tsu') return;
      const nx = flat[j + 1];
      const firsts = nx && nx.keys ? [...new Set(nx.keys.map((k) => k[0]).filter((c) => /[bcdfghjklmpqrstvwxyz]/.test(c)))] : [];
      u.keys = firsts.concat(['xtu', 'ltu', 'xtsu', 'ltsu']);
    });
    // ん is "n" before a consonant, but must be "nn" before a vowel, y, n or at the end.
    flat.forEach((u, j) => {
      if (u.kind !== 'n') return;
      const nx = flat[j + 1];
      const single = nx && nx.keys && /^[bcdfghjklmpqrstvwxz]/.test(nx.keys[0]);
      u.keys = single ? ['n', 'nn'] : ['nn'];
    });

    const units = flat.map((u) => ({ keys: u.keys }));
    const groups = [];
    segs.forEach((s, si) => {
      const idx = [];
      flat.forEach((u, j) => u.seg === si && idx.push(j));
      if (!idx.length) return;
      if (s.ruby) groups.push({ text: s.display, from: idx[0], to: idx[idx.length - 1] + 1 });
      else for (const j of idx) groups.push({ text: flat[j].text, from: j, to: j + 1 });
    });
    return { units, groups };
  });
})(window.KI);
