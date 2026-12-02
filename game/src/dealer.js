// The rain: deals rack letters so a word is ALWAYS spellable.
// Each fresh deal starts from one real dictionary word (its letters, shuffled),
// then tops the rack up with frequent letters — the player is never stuck
// with a rack that holds no word at all.
import { CONFIG, LETTER_FREQ } from './config.js';
import { WORDS, oneLetterShort } from './words.js';
import { pick, shuffle } from './random.js';

const SPELLABLE = WORDS.filter((w) => w.length >= 3 && w.length <= 8);

/** A random dictionary word that starts with `letter` (or any word when letter is null). */
export function seedWord(rand, letter) {
  const pool = letter
    ? SPELLABLE.filter((w) => w[0].toUpperCase() === letter.toUpperCase())
    : SPELLABLE;
  return pick(rand, pool.length ? pool : SPELLABLE).toUpperCase();
}

/** Deal the opening rack for a round: one seed word's letters + frequent fillers. */
export function dealRack(rand, size, linkLetter) {
  const word = seedWord(rand, linkLetter);
  const letters = word.split('');
  while (letters.length < size) letters.push(pick(rand, LETTER_FREQ));
  return shuffle(rand, letters.slice(0, size));
}

/**
 * The next raindrop. 35% of the time it is the link letter the chain needs,
 * so a chain is never starved by luck; a third of the time it is a letter
 * that completes a word the rack is one letter short of, so the rain helps
 * instead of just piling up; otherwise a frequent letter.
 */
export function nextDrop(rand, linkLetter, rack = []) {
  if (linkLetter && rand() < 0.35) return linkLetter;
  if (rack.length >= 3 && rand() < 0.4) {
    const missing = oneLetterShort(rack, linkLetter);
    if (missing.length) return pick(rand, missing);
  }
  return pick(rand, LETTER_FREQ);
}

/** Three fresh letters for a swap, biased the same way toward the link letter. */
export function swapLetters(rand, linkLetter) {
  return [nextDrop(rand, linkLetter), nextDrop(rand, linkLetter), nextDrop(rand, linkLetter)];
}
