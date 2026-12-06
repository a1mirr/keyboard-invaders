/* US QWERTY, ANSI 104-key geometry.
 * KI.usAnsiRows(over, opts) builds these rows with some keys replaced, so layouts that sit on the
 * US geometry (Polish programmers, Korean 2-set, Japanese/Chinese romanised input) can reuse it:
 *   over: { KeyA: ['a', 'A', { alt: 'ą' }] }   opts: { altGr: true } labels the right Alt as AltGr
 */
(function (KI) {
  const k = KI.key;
  const m = KI.mod;

  KI.usAnsiRows = function (over, opts) {
    over = over || {};
    opts = opts || {};
    const K = (code, base, shift, w) => {
      const o = over[code];
      if (!o) return k(code, base, shift, w);
      return k(code, o[0], o[1], Object.assign({ w: w || 1 }, o[2]));
    };
    return [
      [
        K('Backquote', '`', '~'), K('Digit1', '1', '!'), K('Digit2', '2', '@'), K('Digit3', '3', '#'), K('Digit4', '4', '$'),
        K('Digit5', '5', '%'), K('Digit6', '6', '^'), K('Digit7', '7', '&'), K('Digit8', '8', '*'), K('Digit9', '9', '('),
        K('Digit0', '0', ')'), K('Minus', '-', '_'), K('Equal', '=', '+'), m('Backspace', '⌫', 2),
      ],
      [
        m('Tab', 'Tab', 1.5), K('KeyQ', 'q'), K('KeyW', 'w'), K('KeyE', 'e'), K('KeyR', 'r'), K('KeyT', 't'),
        K('KeyY', 'y'), K('KeyU', 'u'), K('KeyI', 'i'), K('KeyO', 'o'), K('KeyP', 'p'), K('BracketLeft', '[', '{'), K('BracketRight', ']', '}'),
        K('Backslash', '\\', '|', 1.5),
      ],
      [
        m('CapsLock', 'Caps', 1.75), K('KeyA', 'a'), K('KeyS', 's'), K('KeyD', 'd'), K('KeyF', 'f'), K('KeyG', 'g'),
        K('KeyH', 'h'), K('KeyJ', 'j'), K('KeyK', 'k'), K('KeyL', 'l'), K('Semicolon', ';', ':'), K('Quote', "'", '"'),
        m('Enter', '↵', 2.25),
      ],
      [
        m('ShiftLeft', 'Shift', 2.25), K('KeyZ', 'z'), K('KeyX', 'x'), K('KeyC', 'c'), K('KeyV', 'v'), K('KeyB', 'b'),
        K('KeyN', 'n'), K('KeyM', 'm'), K('Comma', ',', '<'), K('Period', '.', '>'), K('Slash', '/', '?'),
        m('ShiftRight', 'Shift', 2.75),
      ],
      KI.bottomRow(opts.altGr),
    ];
  };

  KI.bottomRow = (altGr) => [
    m('ControlLeft', 'Ctrl', 1.25), m('MetaLeft', 'Win', 1.25), m('AltLeft', 'Alt', 1.25), m('Space', '', 6.25),
    m('AltRight', altGr ? 'AltGr' : 'Alt', 1.25), m('MetaRight', 'Win', 1.25), m('ContextMenu', '☰', 1.25), m('ControlRight', 'Ctrl', 1.25),
  ];

  /*
   * ISO 105-key rows (two-row Enter, extra key left of Z) for European layouts.
   * Each row lists the character keys left to right as "base shift" strings
   * ("q" alone means q / Q). opts.intlRo adds the extra Brazilian ABNT2 key.
   */
  const ISO = [
    ['Backquote', 'Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5', 'Digit6', 'Digit7', 'Digit8', 'Digit9', 'Digit0', 'Minus', 'Equal'],
    ['KeyQ', 'KeyW', 'KeyE', 'KeyR', 'KeyT', 'KeyY', 'KeyU', 'KeyI', 'KeyO', 'KeyP', 'BracketLeft', 'BracketRight'],
    ['KeyA', 'KeyS', 'KeyD', 'KeyF', 'KeyG', 'KeyH', 'KeyJ', 'KeyK', 'KeyL', 'Semicolon', 'Quote', 'Backslash'],
    ['IntlBackslash', 'KeyZ', 'KeyX', 'KeyC', 'KeyV', 'KeyB', 'KeyN', 'KeyM', 'Comma', 'Period', 'Slash'],
  ];
  const spec = (code, s) => {
    const [base, shift] = s.split(' ');
    return k(code, base, shift);
  };
  KI.isoRows = function (r0, r1, r2, r3, opts) {
    opts = opts || {};
    const mk = (i, specs) => {
      if (specs.length !== ISO[i].length) throw new Error(`ISO row ${i}: expected ${ISO[i].length} keys, got ${specs.length}`);
      return specs.map((s, j) => spec(ISO[i][j], s));
    };
    const row3 = mk(3, r3);
    if (opts.intlRo) row3.push(spec('IntlRo', opts.intlRo));
    return [
      [...mk(0, r0), m('Backspace', '⌫', 2)],
      [m('Tab', 'Tab', 1.5), ...mk(1, r1), m('Enter', '↵', 1.5)],
      [m('CapsLock', 'Caps', 1.75), ...mk(2, r2), m('Enter2', '', 1.25)],
      [m('ShiftLeft', 'Shift', 1.25), ...row3, m('ShiftRight', 'Shift', opts.intlRo ? 1.75 : 2.75)],
      KI.bottomRow(true),
    ];
  };

  KI.registerLayout({
    id: 'en-us',
    name: 'English (US, QWERTY)',
    shortName: 'English',
    osName: { ru: 'США (US)', en: 'US', hu: 'Amerikai angol (US)' },
    rows: KI.usAnsiRows(),
  });
})(window.KI);
