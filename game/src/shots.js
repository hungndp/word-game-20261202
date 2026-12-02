// Screenshot scenes behind ?shot=start|play|chain|end.
// Each one plays the real rules forward from a fresh game with a fixed seed,
// steered by a tiny autopilot that picks real words from the rack — so every
// frame is what a short game really looks like, and the same seed always
// gives the same frame. No fake overlays: the staged state is rendered by
// the same renderer the player sees.
import { dropLetter, dropWild, newGame, nextRound, startGame, submitWord, swapRack, tick } from './state.js';
import { linkLetter } from './scoring.js';
import { WORDS } from './words.js';

const PLAY_STEPS = 60;
const CHAIN_STEPS = 120;
const END_STEPS = 800;

function rackCounts(rack) {
  const counts = {};
  for (const ch of rack) counts[ch] = (counts[ch] ?? 0) + 1;
  return counts;
}

/** A real word the rack can spell, preferring one that keeps the chain.
 * Returns { word, linked } or null. A patient pilot waits for a linked word
 * instead of breaking the chain, and only plays unlinked when the rack is
 * nearly full — the way a chain-chasing player would. */
function autopilotWord(state, patient) {
  const counts = rackCounts(state.rack);
  const link = linkLetter(state.lastWord);
  const canSpell = (word) => {
    const need = {};
    for (const ch of word) {
      need[ch] = (need[ch] ?? 0) + 1;
      if ((need[ch] ?? 0) > (counts[ch] ?? 0)) return false;
    }
    return true;
  };
  const spellable = WORDS.filter((w) => w.length >= 3 && w.length <= 8 && canSpell(w.toUpperCase()));
  if (!spellable.length) return null;
  const linked = link ? spellable.filter((w) => w[0].toUpperCase() === link) : spellable;
  if (linked.length) {
    linked.sort((a, b) => a.length - b.length);
    return { word: linked[0].toUpperCase(), linked: true };
  }
  if (patient && state.rack.length < 12) return null; // wait for the rain to feed the link
  spellable.sort((a, b) => a.length - b.length);
  return { word: spellable[0].toUpperCase(), linked: false };
}

function playForward(state, steps, stopWhen = null) {
  for (let i = 0; i < steps; i += 1) {
    if (state.screen !== 'play') break;
    if (stopWhen && stopWhen(state)) break;
    if (i % 2 === 0) dropLetter(state);
    if (state.screen !== 'play') break;
    const pick = autopilotWord(state, true);
    if (pick) submitWord(state, pick.word);
    else if (state.rack.length >= 10 && state.swapsLeft > 0) swapRack(state);
    tick(state, 0.4);
  }
  return state;
}

/**
 * Set `state` to the named scene and return it.
 * start: the title/how-to screen. play: a mid-round game. chain: a hot chain.
 * end: a cleared round. Any other name is start.
 */
export function stageShot(name, seed = 7) {
  const state = newGame(seed);
  if (name !== 'play' && name !== 'chain' && name !== 'end') return state;
  startGame(state);
  if (name === 'play') {
    // Stop mid-round: a few words in, chain warming up, target not yet reached.
    playForward(state, PLAY_STEPS, (s) => s.wordsFound >= 4 && s.roundScore >= 40);
    // A few more drops land so the rack reads full, as it would mid-round.
    for (let i = 0; i < 3 && state.screen === 'play'; i += 1) dropLetter(state);
    return state;
  }
  if (name === 'chain') {
    // Round 3 · Downpour, chain hot: play through rounds 1 and 2 (the
    // autopilot clears them), then build a chain in round 3 — a different
    // round, target and rain speed from the play shot, so no two frames
    // repeat the same moment. Fall back to the old round-1 staging if the
    // autopilot fails to clear a round.
    let staged = false;
    playForward(state, END_STEPS);
    if (state.screen === 'roundClear') {
      nextRound(state);
      playForward(state, END_STEPS);
      if (state.screen === 'roundClear') {
        nextRound(state);
        playForward(state, CHAIN_STEPS, (s) => s.chain >= 4);
        staged = state.screen === 'play' && state.chain >= 4;
      }
    }
    if (!staged) {
      const fresh = newGame(seed);
      startGame(fresh);
      playForward(fresh, CHAIN_STEPS, (s) => s.chain >= 4);
      for (let i = 0; i < 3 && fresh.screen === 'play'; i += 1) dropLetter(fresh);
      dropWild(fresh);
      return fresh;
    }
    for (let i = 0; i < 3 && state.screen === 'play'; i += 1) dropLetter(state);
    // Drop the round's wild ★ tile too, so the second system is visible in
    // the frame: the gold tile counts as any letter.
    dropWild(state);
    return state;
  }
  // end: play until the first round clears (the autopilot swaps when clogged,
  // so it clears instead of bursting three times).
  playForward(state, END_STEPS);
  return state;
}
