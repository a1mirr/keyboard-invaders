/* Russian ЙЦУКЕН (Windows "Russian"), ANSI 104-key geometry. */
(function (KI) {
  const k = KI.key;
  const m = KI.mod;
  KI.registerLayout({
    id: 'ru',
    name: 'Русская (ЙЦУКЕН)',
    shortName: 'Русская',
    osName: { ru: 'Русская', en: 'Russian', hu: 'Orosz' },
    rows: [
      [
        k('Backquote', 'ё'), k('Digit1', '1', '!'), k('Digit2', '2', '"'), k('Digit3', '3', '№'), k('Digit4', '4', ';'),
        k('Digit5', '5', '%'), k('Digit6', '6', ':'), k('Digit7', '7', '?'), k('Digit8', '8', '*'), k('Digit9', '9', '('),
        k('Digit0', '0', ')'), k('Minus', '-', '_'), k('Equal', '=', '+'), m('Backspace', '⌫', 2),
      ],
      [
        m('Tab', 'Tab', 1.5), k('KeyQ', 'й'), k('KeyW', 'ц'), k('KeyE', 'у'), k('KeyR', 'к'), k('KeyT', 'е'),
        k('KeyY', 'н'), k('KeyU', 'г'), k('KeyI', 'ш'), k('KeyO', 'щ'), k('KeyP', 'з'), k('BracketLeft', 'х'), k('BracketRight', 'ъ'),
        k('Backslash', '\\', '/', 1.5),
      ],
      [
        m('CapsLock', 'Caps', 1.75), k('KeyA', 'ф'), k('KeyS', 'ы'), k('KeyD', 'в'), k('KeyF', 'а'), k('KeyG', 'п'),
        k('KeyH', 'р'), k('KeyJ', 'о'), k('KeyK', 'л'), k('KeyL', 'д'), k('Semicolon', 'ж'), k('Quote', 'э'),
        m('Enter', '↵', 2.25),
      ],
      [
        m('ShiftLeft', 'Shift', 2.25), k('KeyZ', 'я'), k('KeyX', 'ч'), k('KeyC', 'с'), k('KeyV', 'м'), k('KeyB', 'и'),
        k('KeyN', 'т'), k('KeyM', 'ь'), k('Comma', 'б'), k('Period', 'ю'), k('Slash', '.', ','),
        m('ShiftRight', 'Shift', 2.75),
      ],
      [
        m('ControlLeft', 'Ctrl', 1.25), m('MetaLeft', 'Win', 1.25), m('AltLeft', 'Alt', 1.25), m('Space', '', 6.25),
        m('AltRight', 'Alt', 1.25), m('MetaRight', 'Win', 1.25), m('ContextMenu', '☰', 1.25), m('ControlRight', 'Ctrl', 1.25),
      ],
    ],
  });
})(window.KI);
