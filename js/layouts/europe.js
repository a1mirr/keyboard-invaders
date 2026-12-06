/* European layouts on ISO geometry. Dead keys: press the accent, then the letter. */
(function (KI) {
  const L = (s) => s.split(' ');

  KI.registerLayout({
    id: 'de',
    name: 'Deutsch (QWERTZ)',
    shortName: 'Deutsch',
    osName: { ru: 'Немецкая (Германия)', en: 'German', de: 'Deutsch' },
    rows: KI.isoRows(
      ['^ °', '1 !', '2 "', '3 §', '4 $', '5 %', '6 &', '7 /', '8 (', '9 )', '0 =', 'ß ?', '´ `'],
      L('q w e r t z u i o p ü').concat(['+ *']),
      L('a s d f g h j k l ö ä').concat(["# '"]),
      ['< >'].concat(L('y x c v b n m'), [', ;', '. :', '- _'])
    ),
    dead: { '´': 'aá eé oó', '`': 'aà eè', '^': 'aâ eê oô' },
  });

  KI.registerLayout({
    id: 'fr',
    name: 'Français (AZERTY)',
    shortName: 'Français',
    osName: { ru: 'Французская', en: 'French', fr: 'Français' },
    rows: KI.isoRows(
      ['²', '& 1', 'é 2', '" 3', "' 4", '( 5', '- 6', 'è 7', '_ 8', 'ç 9', 'à 0', ') °', '= +'],
      L('a z e r t y u i o p').concat(['^ ¨', '$ £']),
      L('q s d f g h j k l m').concat(['ù %', '* µ']),
      ['< >'].concat(L('w x c v b n'), [', ?', '; .', ': /', '! §'])
    ),
    dead: { '^': 'aâ eê iî oô uû', '¨': 'aä eë iï oö uü yÿ' },
  });

  KI.registerLayout({
    id: 'es',
    name: 'Español (España)',
    shortName: 'Español',
    osName: { ru: 'Испанская', en: 'Spanish', es: 'Español' },
    rows: KI.isoRows(
      ['º ª', '1 !', '2 "', '3 ·', '4 $', '5 %', '6 &', '7 /', '8 (', '9 )', '0 =', "' ?", '¡ ¿'],
      L('q w e r t y u i o p').concat(['` ^', '+ *']),
      L('a s d f g h j k l ñ').concat(['´ ¨', 'ç']),
      ['< >'].concat(L('z x c v b n m'), [', ;', '. :', '- _'])
    ),
    dead: {
      '´': 'aá eé ií oó uú AÁ EÉ IÍ OÓ UÚ',
      '¨': 'uü UÜ',
      '`': 'aà eè iì oò uù',
      '^': 'aâ eê iî oô uû',
    },
  });

  KI.registerLayout({
    id: 'it',
    name: 'Italiano',
    shortName: 'Italiano',
    osName: { ru: 'Итальянская', en: 'Italian', it: 'Italiano' },
    rows: KI.isoRows(
      ['\\ |', '1 !', '2 "', '3 £', '4 $', '5 %', '6 &', '7 /', '8 (', '9 )', '0 =', "' ?", 'ì ^'],
      L('q w e r t y u i o p').concat(['è é', '+ *']),
      L('a s d f g h j k l').concat(['ò ç', 'à °', 'ù §']),
      ['< >'].concat(L('z x c v b n m'), [', ;', '. :', '- _'])
    ),
  });

  KI.registerLayout({
    id: 'pt-br',
    name: 'Português (Brasil ABNT2)',
    shortName: 'Português',
    osName: { ru: 'Португальская (Бразилия ABNT2)', en: 'Portuguese (Brazil ABNT2)', pt: 'Português (Brasil ABNT2)' },
    rows: KI.isoRows(
      ["' \"", '1 !', '2 @', '3 #', '4 $', '5 %', '6 ¨', '7 &', '8 *', '9 (', '0 )', '- _', '= +'],
      L('q w e r t y u i o p').concat(['´ `', '[ {']),
      L('a s d f g h j k l ç').concat(['~ ^', '] }']),
      ['\\ |'].concat(L('z x c v b n m'), [', <', '. >', '; :']),
      { intlRo: '/ ?' }
    ),
    dead: {
      '´': 'aá eé ií oó uú AÁ EÉ IÍ OÓ UÚ',
      '`': 'aà AÀ',
      '~': 'aã oõ AÃ OÕ',
      '^': 'aâ eê oô AÂ EÊ OÔ',
      '¨': 'uü',
    },
  });

  KI.registerLayout({
    id: 'tr',
    name: 'Türkçe Q',
    shortName: 'Türkçe Q',
    osName: { ru: 'Турецкая Q', en: 'Turkish Q', tr: 'Türkçe Q' },
    rows: KI.isoRows(
      ['" é', '1 !', "2 '", '3 ^', '4 +', '5 %', '6 &', '7 /', '8 (', '9 )', '0 =', '* ?', '- _'],
      L('q w e r t y u').concat(['ı I'], L('o p ğ ü')),
      L('a s d f g h j k l ş').concat(['i İ', ', ;']),
      ['< >'].concat(L('z x c v b n m ö ç'), ['. :'])
    ),
  });

  // Ukrainian (Enhanced): like Russian, with і, ї, є, ґ and the apostrophe.
  KI.registerLayout({
    id: 'uk',
    name: 'Українська (розширена)',
    shortName: 'Українська',
    osName: { ru: 'Украинская (расширенная)', en: 'Ukrainian (Enhanced)', uk: 'Українська (розширена)' },
    rows: KI.usAnsiRows({
      Backquote: ["'", '₴'], Digit2: ['2', '"'], Digit3: ['3', '№'], Digit4: ['4', ';'], Digit6: ['6', ':'], Digit7: ['7', '?'],
      KeyQ: ['й'], KeyW: ['ц'], KeyE: ['у'], KeyR: ['к'], KeyT: ['е'], KeyY: ['н'], KeyU: ['г'], KeyI: ['ш'], KeyO: ['щ'], KeyP: ['з'],
      BracketLeft: ['х'], BracketRight: ['ї'], Backslash: ['ґ'],
      KeyA: ['ф'], KeyS: ['і'], KeyD: ['в'], KeyF: ['а'], KeyG: ['п'], KeyH: ['р'], KeyJ: ['о'], KeyK: ['л'], KeyL: ['д'],
      Semicolon: ['ж'], Quote: ['є'],
      KeyZ: ['я'], KeyX: ['ч'], KeyC: ['с'], KeyV: ['м'], KeyB: ['и'], KeyN: ['т'], KeyM: ['ь'], Comma: ['б'], Period: ['ю'], Slash: ['.', ','],
    }),
  });
})(window.KI);
