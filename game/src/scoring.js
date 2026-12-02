// Scoring for LETTERFALL: letter values, length bonus and the chain multiplier.
// The chain is the twist — every word linked to the last pays more than the last.
import { LETTER_VALUES, lengthBonus } from './config.js';

export function letterValue(letter) {
  return LETTER_VALUES[letter] ?? 1;
}

export function baseScore(word) {
  let total = 0;
  for (const ch of word) total += letterValue(ch);
  return Math.round(total * lengthBonus(word.length));
}

/** Chain multiplier: chain 0 (first word, or after a break) pays x1; each kept link adds half. */
export function chainMultiplier(chain) {
  return 1 + chain * 0.5;
}

export function wordScore(word, chain) {
  return Math.round(baseScore(word) * chainMultiplier(chain));
}

/** The link letter a word must start with to keep the chain: the last letter of the last word. */
export function linkLetter(lastWord) {
  return lastWord ? lastWord[lastWord.length - 1] : null;
}
