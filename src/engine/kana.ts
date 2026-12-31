/** Hiragana or katakana - a script no language other than Japanese uses. */
export const KANA_RE = /[぀-ゟァ-ヺーヽヾㇰ-ㇿ]/;
export const KANJI_RE = /[一-龯㐀-䶿豈-﫿々〇〻]/;
export const LATIN_RE = /[a-z]/i;

export const isKanjiish = (ch: string): boolean => KANJI_RE.test(ch);

// 嗚 is often written for 鳴, which it looks like. In 嗚呼 and 嗚咽 it is itself; next to a kanji, or
// with the endings of 鳴る and 鳴く after it, 鳴 was meant.
const MISWRITTEN_RE = new RegExp(
  `嗚(?![呼咽])(?=[らりるれろっかきくけこい])|(?<=${KANJI_RE.source})嗚(?![呼咽])`,
  "g"
);

/** The line as it was meant to be spelled, for reading it. Each character keeps its place. */
export const spellAsMeant = (text: string): string => text.replace(MISWRITTEN_RE, "鳴");

export function katakanaToHiragana(input: string): string {
  return input.replace(/[ァ-ヶ]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0x60));
}
