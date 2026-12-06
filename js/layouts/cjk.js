/* Layouts for CJK input. Japanese and Chinese are typed in romanisation (romaji / pinyin) on
 * QWERTY keys; Korean uses the standard 2-set (Dubeolsik) jamo layout. In these languages the
 * game reads physical keys, so the IME may stay on.
 */
(function (KI) {
  KI.registerLayout({
    id: 'ja-romaji',
    name: 'ローマ字入力 (QWERTY)',
    shortName: 'ローマ字',
    osName: { ru: 'Японская (ввод ромадзи)', en: 'Japanese (romaji input)', ja: '日本語 (ローマ字入力)' },
    rows: KI.usAnsiRows(),
  });

  KI.registerLayout({
    id: 'zh-pinyin',
    name: '拼音输入 (QWERTY)',
    shortName: '拼音',
    osName: { ru: 'Китайская (пиньинь)', en: 'Chinese (Pinyin)', zh: '中文 (拼音)' },
    rows: KI.usAnsiRows(),
  });

  const j = (base, shift) => [base, shift || base];
  KI.registerLayout({
    id: 'ko',
    name: '한국어 두벌식',
    shortName: '한국어',
    osName: { ru: 'Корейская (Dubeolsik)', en: 'Korean (Dubeolsik)', ko: '한국어 (두벌식)' },
    rows: KI.usAnsiRows({
      KeyQ: j('ㅂ', 'ㅃ'), KeyW: j('ㅈ', 'ㅉ'), KeyE: j('ㄷ', 'ㄸ'), KeyR: j('ㄱ', 'ㄲ'), KeyT: j('ㅅ', 'ㅆ'),
      KeyY: j('ㅛ'), KeyU: j('ㅕ'), KeyI: j('ㅑ'), KeyO: j('ㅐ', 'ㅒ'), KeyP: j('ㅔ', 'ㅖ'),
      KeyA: j('ㅁ'), KeyS: j('ㄴ'), KeyD: j('ㅇ'), KeyF: j('ㄹ'), KeyG: j('ㅎ'),
      KeyH: j('ㅗ'), KeyJ: j('ㅓ'), KeyK: j('ㅏ'), KeyL: j('ㅣ'),
      KeyZ: j('ㅋ'), KeyX: j('ㅌ'), KeyC: j('ㅊ'), KeyV: j('ㅍ'), KeyB: j('ㅠ'), KeyN: j('ㅜ'), KeyM: j('ㅡ'),
    }),
  });
})(window.KI);
