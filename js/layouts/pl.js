/* Polish (Programmers) — the standard layout in Poland: US QWERTY + AltGr for Polish letters. */
(function (KI) {
  const a = (base, alt) => [base, null, { alt }];
  KI.registerLayout({
    id: 'pl',
    name: 'Polski (programisty)',
    shortName: 'Polski',
    osName: { ru: 'Польская (программистская)', en: 'Polish (Programmers)', hu: 'Lengyel (programozói)', pl: 'Polski (programisty)' },
    rows: KI.usAnsiRows(
      {
        KeyA: a('a', 'ą'), KeyC: a('c', 'ć'), KeyE: a('e', 'ę'), KeyL: a('l', 'ł'), KeyN: a('n', 'ń'),
        KeyO: a('o', 'ó'), KeyS: a('s', 'ś'), KeyX: a('x', 'ź'), KeyZ: a('z', 'ż'),
      },
      { altGr: true }
    ),
  });
})(window.KI);
