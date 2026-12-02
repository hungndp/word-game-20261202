// LETTERFALL — Chain the Rain: tuning for every round.
// One job: the numbers that shape difficulty, scoring and the rain.
export const CONFIG = {
  rackSize: 14, // a full rack bursts the round's life
  roundSeconds: 75,
  lives: 3,
  minWordLength: 3,
  maxWordLength: 8,
  wildPerRound: 1, // a ★ tile counts as any letter, once per round
  swapsPerRound: 3, // swap 3 rack letters for 3 fresh ones
  swapCost: 15,
  chainBreakPenalty: 5,
  rounds: [
    { target: 120, dropMs: 2600, label: 'Round 1 · Drizzle' },
    { target: 200, dropMs: 2100, label: 'Round 2 · Shower' },
    { target: 320, dropMs: 1700, label: 'Round 3 · Downpour' },
    { target: 450, dropMs: 1350, label: 'Round 4 · Storm' },
    { target: 600, dropMs: 1050, label: 'Round 5 · Monsoon' },
  ],
};

// Scrabble-flavoured letter values: rare letters pay for the risk of holding them.
export const LETTER_VALUES = {
  A: 1, E: 1, I: 1, O: 1, N: 1, R: 1, T: 1, L: 1, S: 1, U: 1,
  D: 2, G: 2, B: 3, C: 3, M: 3, P: 3,
  F: 4, H: 4, V: 4, W: 4, Y: 4,
  K: 5, J: 8, X: 8, Q: 10, Z: 10,
};

// How much a word's length multiplies its letter total.
export function lengthBonus(len) {
  if (len <= 3) return 1;
  if (len === 4) return 1.2;
  if (len === 5) return 1.5;
  if (len === 6) return 1.8;
  return 2.2;
}

// Frequency weights for filler letters: the rain mostly brings usable letters.
export const LETTER_FREQ =
  'EEEEEEEEAAAAAAAIIIIOOOOONNNNRRRRTTTTLLLLSSSSUUUUDDDDGGGBBCCMMPPFFHHVVWWYYKJXQZ';
