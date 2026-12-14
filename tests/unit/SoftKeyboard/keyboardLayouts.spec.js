import layoutValues from '@/components/SoftKeyboard/keyboardLayouts';

describe('keyboardLayouts.js - Japanese layout', () => {
  it('registers a Japanese row shape and display object', () => {
    expect(layoutValues.scanCodeLayoutObjJapanese).toBeDefined();
    expect(layoutValues.displayObjJapanese).toBeDefined();
  });

  it('includes the 4 JIS IME keys in every shift state of the bottom row', () => {
    const imeKeys = [
      '{XK_Muhenkan}',
      '{XK_Henkan}',
      '{XK_Hiragana_Katakana}',
      '{XK_Zenkaku_Hankaku}',
    ];
    const { default: defaultRows, shift: shiftRows, caps: capsRows } =
      layoutValues.scanCodeLayoutObjJapanese.layout;
    [defaultRows, shiftRows, capsRows].forEach((rows) => {
      const bottomRow = rows[rows.length - 1];
      imeKeys.forEach((key) => expect(bottomRow).toContain(key));
    });
  });

  it('has a display label for each of the 4 JIS IME keys', () => {
    const display = layoutValues.displayObjJapanese.display;
    expect(display['{XK_Muhenkan}']).toBeTruthy();
    expect(display['{XK_Henkan}']).toBeTruthy();
    expect(display['{XK_Hiragana_Katakana}']).toBeTruthy();
    expect(display['{XK_Zenkaku_Hankaku}']).toBeTruthy();
  });

  it('reuses existing dictionary keys for the 8 ticket-reported characters', () => {
    const display = layoutValues.displayObjJapanese.display;
    // |/\/_ covered by the dedicated Yen/Ro keys instead.
    expect(display['{XK_equal}']).toBe('^');
    expect(display['{XK_at}']).toBe('"');
    expect(display['{XK_apostrophe}']).toBe(':');
    expect(display['{XK_colon}']).toBe('+');
    expect(display['{XK_asciicircum}']).toBe('&');
  });

  it('labels the QWERTY-row-end and minus-key-shift keys with what they actually produce on a JIS host', () => {
    const display = layoutValues.displayObjJapanese.display;
    expect(display['{XK_bracketleft}']).toBe('@');
    expect(display['{XK_bracketright}']).toBe('[');
    expect(display['{XK_backslash}']).toBe(']');
    expect(display['{XK_underscore}']).toBe('=');
    // Shift state, derived but not independently re-confirmed live.
    expect(display['{XK_braceleft}']).toBe('`');
    expect(display['{XK_braceright}']).toBe('{');
  });

  it('keeps letter keys Latin/QWERTY, unlike the Russian layout which shows Cyrillic', () => {
    const display = layoutValues.displayObjJapanese.display;
    // Japanese IME converts typed romaji; OS on-screen keyboards show QWERTY too.
    expect(display['{XK_q}']).toBe('q');
    expect(display['{XK_w}']).toBe('w');
    expect(display['{XK_a}']).toBe('a');
    expect(display['{XK_z}']).toBe('z');
    expect(display['{XK_Q}']).toBe('Q');
    expect(display['{XK_A}']).toBe('A');
  });

  it('adds a dedicated backslash/underscore key at the JIS "Ro" key position', () => {
    const { default: defaultRows, shift: shiftRows } =
      layoutValues.scanCodeLayoutObjJapanese.layout;
    // Ro key = last entry of the Z row (second-to-last row overall).
    const defaultZRow = defaultRows[defaultRows.length - 2];
    const shiftZRow = shiftRows[shiftRows.length - 2];
    expect(defaultZRow).toContain('{XK_Ro_backslash}');
    expect(shiftZRow).toContain('{XK_Ro_underscore}');
  });

  it('uses Zenkaku_Hankaku (not grave/tilde) at the top-left key', () => {
    const { default: defaultRows, shift: shiftRows, caps: capsRows } =
      layoutValues.scanCodeLayoutObjJapanese.layout;
    [defaultRows, shiftRows, capsRows].forEach((rows) => {
      expect(rows[1].startsWith('{XK_Zenkaku_Hankaku}')).toBe(true);
    });
    const display = layoutValues.displayObjJapanese.display;
    expect(display['{XK_grave}']).toBeUndefined();
    expect(display['{XK_asciitilde}']).toBeUndefined();
  });

  it('labels the Shift+8/9/0 keys with what they actually produce on a JIS host', () => {
    const display = layoutValues.displayObjJapanese.display;
    expect(display['{XK_asterisk}']).toBe('(');
    expect(display['{XK_left_bracket}']).toBe(')');
    expect(display['{XK_right_bracket}']).toBe('0');
  });

  it('adds a dedicated Yen key at the end of the number row', () => {
    const { default: defaultRows, shift: shiftRows } =
      layoutValues.scanCodeLayoutObjJapanese.layout;
    // Shows the keycap glyph (¥/|), not the Linux-driver-specific '\'.
    const numberRowDefault = defaultRows[1];
    const numberRowShift = shiftRows[1];
    expect(numberRowDefault).toContain('{XK_Yen_sign}');
    expect(numberRowShift).toContain('{XK_Yen_bar}');
    const display = layoutValues.displayObjJapanese.display;
    expect(display['{XK_Yen_sign}']).toBe('¥');
    expect(display['{XK_Yen_bar}']).toBe('|');
  });

  it('labels the old legacy bar key with what it actually produces on a JIS host', () => {
    const display = layoutValues.displayObjJapanese.display;
    expect(display['{XK_bar}']).toBe('}');
  });

  it('labels Caps Lock as Caps/Eisu, reflecting its real JIS function', () => {
    // Host XKB maps this key to Eisu_toggle, not Caps_Lock, on JIS layouts.
    const display = layoutValues.displayObjJapanese.display;
    expect(display['{XK_Caps_Lock}']).toBe('Caps/Eisu');
  });

  it('keeps punctuation unchanged by Caps Lock, unlike letters', () => {
    // Caps Lock only affects letter case on any keyboard; the _caps-suffixed
    // punctuation tokens must match their non-caps counterparts, not the
    // English-inherited values they were never corrected from.
    const display = layoutValues.displayObjJapanese.display;
    expect(display['{XK_bracketleft_caps}']).toBe(display['{XK_bracketleft}']);
    expect(display['{XK_backslash_caps}']).toBe(display['{XK_backslash}']);
  });
});

describe('keyboardLayouts.js - keyMappingForArrowKeys (sanity: existing data untouched)', () => {
  it('still maps all 4 arrow keys', () => {
    expect(Object.keys(layoutValues.keyMappingForArrowKeys)).toHaveLength(4);
  });
});
