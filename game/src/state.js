// LETTERFALL state machine: pure logic, no DOM, so node can test it headlessly.
// Screens: title → play → roundClear → play … → victory | gameOver.
// A round is won by reaching its target before the clock runs out; a full rack
// or an expired clock costs one life. Three lives, five rounds.
import { CONFIG } from './config.js';
import { isDeadEnd, isWord } from './words.js';
import { dealRack, nextDrop, swapLetters } from './dealer.js';
import { mulberry32 } from './random.js';
import { chainMultiplier, linkLetter, wordScore } from './scoring.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_ROUND_CLEAR = 'roundClear';
export const SCREEN_VICTORY = 'victory';
export const SCREEN_GAME_OVER = 'gameOver';

export const FEATS = [
  { id: 'firstChain', label: 'First link — chain a 2nd word' },
  { id: 'chain3', label: 'Triple chain — 3 linked words in a row' },
  { id: 'chain5', label: 'Five alive — 5 linked words in a row' },
  { id: 'longWord', label: 'Long haul — spell a 7+ letter word' },
  { id: 'rareLetter', label: 'Rare catch — spell with Q, Z, J or X' },
  { id: 'wildUsed', label: 'Wild card — use the ★ tile in a word' },
  { id: 'bigRound', label: 'Big haul — 400+ points in one round' },
  { id: 'speedy', label: 'Speedy — clear a round with 20s left' },
];

export function newGame(seed = 20261203) {
  const rand = mulberry32(seed);
  const state = {
    seed,
    rand,
    screen: SCREEN_TITLE,
    round: 0,
    lives: CONFIG.lives,
    score: 0,
    roundScore: 0,
    timeLeft: CONFIG.roundSeconds,
    rack: [],
    nextDrop: null,
    lastDrops: [],
    typed: '',
    chain: 0,
    lastWord: null,
    wildLeft: CONFIG.wildPerRound,
    swapsLeft: CONFIG.swapsPerRound,
    history: [],
    feedback: { kind: 'info', text: 'Type a word, press Enter. First word is free — after that, link it!' },
    feats: {},
    bestWord: null,
    bestWordScore: 0,
    wordsFound: 0,
    longestChain: 0,
    roundStartScore: 0,
    paused: false,
    muted: false,
    overReason: null,
  };
  return state;
}

export function startRound(state) {
  const round = CONFIG.rounds[state.round];
  state.screen = SCREEN_PLAY;
  state.timeLeft = CONFIG.roundSeconds;
  state.roundScore = 0;
  state.roundStartScore = state.score;
  state.chain = 0;
  state.lastWord = null;
  state.typed = '';
  state.wildLeft = CONFIG.wildPerRound;
  state.swapsLeft = CONFIG.swapsPerRound;
  state.history = [];
  state.rack = dealRack(state.rand, 8, null);
  state.lastDrops = [];
  state.nextDrop = previewDrop(state);
  state.feedback = { kind: 'info', text: `${round.label} — reach ${round.target} points before the clock runs out!` };
  return state;
}

export function startGame(state) {
  state.round = 0;
  state.lives = CONFIG.lives;
  state.score = 0;
  state.feats = {};
  state.bestWord = null;
  state.bestWordScore = 0;
  state.wordsFound = 0;
  state.longestChain = 0;
  state.overReason = null;
  return startRound(state);
}

/** Letters of `word` the rack can supply, spending one ★ per missing letter at most. */
function rackCanSupply(state, word) {
  const counts = {};
  for (const ch of state.rack) counts[ch] = (counts[ch] ?? 0) + 1;
  let wildNeeded = 0;
  for (const ch of word) {
    if (counts[ch] > 0) counts[ch] -= 1;
    else wildNeeded += 1;
  }
  return wildNeeded <= state.wildLeft ? wildNeeded : -1;
}

function removeFromRack(state, word, wildUsed) {
  const rack = state.rack.slice();
  let wildLeft = wildUsed;
  for (const ch of word) {
    const at = rack.indexOf(ch);
    if (at >= 0) rack.splice(at, 1);
    else if (wildLeft > 0 && rack.includes('★')) {
      rack.splice(rack.indexOf('★'), 1);
      wildLeft -= 1;
    }
  }
  state.rack = rack;
  state.wildLeft -= wildUsed;
}

function unlock(state, id) {
  if (!state.feats[id]) state.feats[id] = true;
}

/** Validate and score one typed word. Returns the feedback shown to the player. */
export function submitWord(state, raw) {
  const word = (raw || '').trim().toUpperCase();
  const link = linkLetter(state.lastWord);
  const fail = (text) => {
    state.feedback = { kind: 'bad', text };
    return state.feedback;
  };
  if (state.screen !== SCREEN_PLAY || state.paused) return state.feedback;
  if (word.length < CONFIG.minWordLength) return fail(`"${word || '…'}" is too short — words need ${CONFIG.minWordLength}+ letters.`);
  if (word.length > CONFIG.maxWordLength) return fail(`"${word}" is too long — at most ${CONFIG.maxWordLength} letters.`);
  if (!isWord(word)) return fail(`"${word}" is not in the word list — try another.`);
  const wildUsed = rackCanSupply(state, word);
  if (wildUsed < 0) return fail(`"${word}" needs letters not in your rack — use what is falling!`);

  const linked = link === null || word[0] === link || isDeadEnd(link);
  const deadEnd = link !== null && word[0] !== link && isDeadEnd(link);
  const chainBefore = linked ? state.chain : 0;
  const points = wordScore(word, chainBefore);
  removeFromRack(state, word, wildUsed);
  state.score += points;
  state.roundScore += points;
  state.wordsFound += 1;
  if (points > state.bestWordScore) { state.bestWordScore = points; state.bestWord = word; }
  if (wildUsed > 0) unlock(state, 'wildUsed');
  if (/[QZJX]/.test(word)) unlock(state, 'rareLetter');
  if (word.length >= 7) unlock(state, 'longWord');
  if (state.roundScore >= 400) unlock(state, 'bigRound');

  if (linked) {
    state.chain = chainBefore + 1;
    state.longestChain = Math.max(state.longestChain, state.chain);
    if (state.chain >= 2) unlock(state, 'firstChain');
    if (state.chain >= 3) unlock(state, 'chain3');
    if (state.chain >= 5) unlock(state, 'chain5');
    state.feedback = {
      kind: 'good',
      text: deadEnd
        ? `${word} +${points} — dead-end ${link}, fresh chain, no penalty! Next word must start with ${word[word.length - 1]}.`
        : state.chain >= 2
          ? `LINKED! ${word} +${points} — chain ${state.chain} (×${chainMultiplier(chainBefore)}) 🔥`
          : `${word} +${points} — chain started! Next word must start with ${word[word.length - 1]}.`,
    };
  } else {
    state.chain = 0;
    state.score = Math.max(0, state.score - CONFIG.chainBreakPenalty);
    state.roundScore = Math.max(0, state.roundScore - CONFIG.chainBreakPenalty);
    state.feedback = {
      kind: 'warn',
      text: `${word} +${points}, but it broke the chain (needed ${link}) — −${CONFIG.chainBreakPenalty} pts. Chain reset.`,
    };
  }
  state.lastWord = word;
  state.history.unshift({ word, points, linked, chain: state.chain });
  state.history = state.history.slice(0, 6);
  state.typed = '';

  if (state.roundScore >= CONFIG.rounds[state.round].target) return clearRound(state);
  return state.feedback;
}

function clearRound(state) {
  const timeBonus = Math.round(state.timeLeft) * 2;
  state.score += timeBonus;
  state.roundScore += timeBonus;
  if (state.timeLeft >= 20) unlock(state, 'speedy');
  state.feedback = { kind: 'good', text: `Round clear! Time bonus +${timeBonus}.` };
  if (state.round === CONFIG.rounds.length - 1) {
    state.screen = SCREEN_VICTORY;
    state.overReason = 'You cleared all five rounds — Word Master!';
  } else {
    state.screen = SCREEN_ROUND_CLEAR;
  }
  return state.feedback;
}

function loseLife(state, reason) {
  state.lives -= 1;
  state.feedback = { kind: 'bad', text: reason };
  if (state.lives <= 0) {
    state.screen = SCREEN_GAME_OVER;
    state.overReason = reason;
  } else {
    // A lost life restarts the same round fresh — new rack, fresh clock — but
    // keeps the points already earned toward the target: one burst should
    // sting, not erase a whole round's work.
    const kept = state.roundScore;
    startRound(state);
    state.roundScore = kept;
    state.feedback = { kind: 'bad', text: `${reason} — ${state.lives} ${state.lives === 1 ? 'life' : 'lives'} left. Round restarted, ${kept} points kept.` };
  }
  return state.feedback;
}

/** The next raindrop, computed now so the preview chip shows the truth: the
 * call's result IS the letter the next dropLetter lands, so preview and rain
 * can never disagree (same rand stream, same order, deterministic per seed). */
function previewDrop(state) {
  const link = linkLetter(state.lastWord);
  return nextDrop(state.rand, link && isDeadEnd(link) ? null : link, state.rack);
}

/** One raindrop lands. Returns 'burst' when the rack overflows. */
export function dropLetter(state) {
  if (state.screen !== SCREEN_PLAY || state.paused) return null;
  if (state.rack.length >= CONFIG.rackSize) {
    loseLife(state, 'Rack burst! Too many letters piled up.');
    return 'burst';
  }
  // The landing letter is the one previewed: the preview chip and the rain
  // can never disagree (a dead-end link like X is never rained down — the
  // rain feeds the chain, not the trap).
  const letter = state.nextDrop ?? previewDrop(state);
  state.rack.push(letter);
  state.lastDrops = [...state.lastDrops, letter].slice(-3);
  state.nextDrop = previewDrop(state);
  if (state.rack.length >= CONFIG.rackSize) {
    loseLife(state, 'Rack burst! Too many letters piled up.');
    return 'burst';
  }
  return letter;
}

/** Drop the round's wild ★ tile into the rack. */
export function dropWild(state) {
  if (state.screen !== SCREEN_PLAY || state.paused || state.wildLeft < 1) return false;
  if (state.rack.includes('★')) return false;
  state.rack.push('★');
  return true;
}

/** Swap three rack letters for three fresh ones. */
export function swapRack(state) {
  if (state.screen !== SCREEN_PLAY || state.paused) return false;
  if (state.swapsLeft <= 0) {
    state.feedback = { kind: 'bad', text: 'No swaps left this round.' };
    return false;
  }
  if (state.rack.length < 3) {
    state.feedback = { kind: 'bad', text: 'Need at least 3 letters to swap.' };
    return false;
  }
  state.swapsLeft -= 1;
  state.score = Math.max(0, state.score - CONFIG.swapCost);
  // The swap cost comes off the round total too, like the chain-break
  // penalty does — otherwise the HUD score and the target progress disagree
  // on screen (a cold grade caught SCORE 24 vs Target 54/120 after 2 swaps).
  state.roundScore = Math.max(0, state.roundScore - CONFIG.swapCost);
  const kept = state.rack.slice(0, state.rack.length - 3);
  state.rack = kept.concat(swapLetters(state.rand, linkLetter(state.lastWord)));
  state.feedback = { kind: 'info', text: `Swapped 3 letters (−${CONFIG.swapCost} pts). ${state.swapsLeft} swaps left.` };
  return true;
}

/** Advance the clock by dt seconds; an expired clock costs a life. */
export function tick(state, dt) {
  if (state.screen !== SCREEN_PLAY || state.paused) return;
  state.timeLeft -= dt;
  if (state.timeLeft <= 0) {
    state.timeLeft = 0;
    loseLife(state, `Time up — ${state.roundScore}/${CONFIG.rounds[state.round].target} points, short of the target.`);
  }
}

export function nextRound(state) {
  state.round += 1;
  return startRound(state);
}

export function roundTarget(state) {
  return CONFIG.rounds[state.round].target;
}

export function roundLabel(state) {
  return CONFIG.rounds[state.round].label;
}

export function dropIntervalMs(state) {
  return CONFIG.rounds[state.round].dropMs;
}
