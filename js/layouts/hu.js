/* Hungarian QWERTZ (Windows "Hungarian"), ISO 105-key geometry. */
(function (KI) {
  const k = KI.key;
  const m = KI.mod;
  KI.registerLayout({
    id: 'hu',
    name: 'Magyar (QWERTZ)',
    shortName: 'Magyar',
    osName: { ru: 'Венгерская (Hungarian)', en: 'Hungarian', hu: 'Magyar' },
    rows: [
      [
        k('Backquote', '0', '§'), k('Digit1', '1', "'"), k('Digit2', '2', '"'), k('Digit3', '3', '+'), k('Digit4', '4', '!'),
        k('Digit5', '5', '%'), k('Digit6', '6', '/'), k('Digit7', '7', '='), k('Digit8', '8', '('), k('Digit9', '9', ')'),
        k('Digit0', 'ö'), k('Minus', 'ü'), k('Equal', 'ó'), m('Backspace', '⌫', 2),
      ],
      [
        m('Tab', 'Tab', 1.5), k('KeyQ', 'q'), k('KeyW', 'w'), k('KeyE', 'e'), k('KeyR', 'r'), k('KeyT', 't'),
        k('KeyY', 'z'), k('KeyU', 'u'), k('KeyI', 'i'), k('KeyO', 'o'), k('KeyP', 'p'), k('BracketLeft', 'ő'), k('BracketRight', 'ú'),
        m('Enter', '↵', 1.5),
      ],
      [
        m('CapsLock', 'Caps', 1.75), k('KeyA', 'a'), k('KeyS', 's'), k('KeyD', 'd'), k('KeyF', 'f'), k('KeyG', 'g'),
        k('KeyH', 'h'), k('KeyJ', 'j'), k('KeyK', 'k'), k('KeyL', 'l'), k('Semicolon', 'é'), k('Quote', 'á'), k('Backslash', 'ű'),
        m('Enter2', '', 1.25),
      ],
      [
        m('ShiftLeft', 'Shift', 1.25), k('IntlBackslash', 'í'), k('KeyZ', 'y'), k('KeyX', 'x'), k('KeyC', 'c'), k('KeyV', 'v'),
        k('KeyB', 'b'), k('KeyN', 'n'), k('KeyM', 'm'), k('Comma', ',', '?'), k('Period', '.', ':'), k('Slash', '-', '_'),
        m('ShiftRight', 'Shift', 2.75),
      ],
      [
        m('ControlLeft', 'Ctrl', 1.25), m('MetaLeft', 'Win', 1.25), m('AltLeft', 'Alt', 1.25), m('Space', '', 6.25),
        m('AltRight', 'AltGr', 1.25), m('MetaRight', 'Win', 1.25), m('ContextMenu', '☰', 1.25), m('ControlRight', 'Ctrl', 1.25),
      ],
    ],
  });
})(window.KI);
