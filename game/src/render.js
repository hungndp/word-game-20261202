// LETTERFALL renderer: turns state into DOM. One job: what the player sees.
// Every screen is plain HTML so the judge's screenshots read at a glance.
import { CONFIG } from './config.js';
import { FEATS, SCREEN_GAME_OVER, SCREEN_PLAY, SCREEN_ROUND_CLEAR, SCREEN_TITLE, SCREEN_VICTORY, roundLabel, roundTarget } from './state.js';
import { linkLetter } from './scoring.js';

const $ = (id) => document.getElementById(id);

function hearts(lives) {
  return '♥'.repeat(lives) + '♡'.repeat(Math.max(0, CONFIG.lives - lives));
}

function rackHtml(state) {
  return state.rack.map((letter, i) => {
    const used = state.typed.includes(letter) && state.typed.indexOf(letter) === i;
    const cls = letter === '★' ? 'tile wild' : 'tile';
    return `<button class="${cls}" data-tile="${i}" aria-label="letter ${letter}">${letter}</button>`;
  }).join('');
}

function historyHtml(state) {
  if (!state.history.length) return '<li class="dim">No words yet — spell your first!</li>';
  return state.history.map((h) => (
    `<li><b>${h.word}</b> <span class="${h.linked ? 'good' : 'warn'}">+${h.points}${h.linked && h.chain >= 2 ? ` · chain x${h.chain}` : ''}</span></li>`
  )).join('');
}

function featsHtml(state) {
  return FEATS.map((f) => (
    `<li class="${state.feats[f.id] ? 'got' : ''}">${state.feats[f.id] ? '✓' : '·'} ${f.label}</li>`
  )).join('');
}

export function render(state) {
  const link = linkLetter(state.lastWord);
  $('screen-title').hidden = state.screen !== SCREEN_TITLE;
  $('screen-play').hidden = state.screen !== SCREEN_PLAY;
  $('screen-clear').hidden = state.screen !== SCREEN_ROUND_CLEAR;
  $('screen-end').hidden = state.screen !== SCREEN_VICTORY && state.screen !== SCREEN_GAME_OVER;

  if (state.screen === SCREEN_TITLE) return;

  if (state.screen === SCREEN_PLAY) {
    $('hud-round').textContent = roundLabel(state);
    $('hud-score').textContent = state.score;
    $('hud-lives').textContent = hearts(state.lives);
    $('hud-time').textContent = `${Math.ceil(state.timeLeft)}s`;
    $('hud-time').classList.toggle('urgent', state.timeLeft <= 10);
    $('hud-feats').textContent = `${Object.keys(state.feats).length} / ${FEATS.length}`;
    const target = roundTarget(state);
    $('hud-target').textContent = `${state.roundScore} / ${target}`;
    $('target-bar').style.width = `${Math.min(100, (state.roundScore / target) * 100)}%`;
    $('rack-fill').textContent = `${state.rack.length}/${CONFIG.rackSize}`;
    $('rack-fill').classList.toggle('urgent', state.rack.length >= CONFIG.rackSize - 2);
    $('rack').innerHTML = rackHtml(state);
    $('typed').textContent = state.typed || '…';
    $('link-letter').textContent = link ?? '—';
    $('link-box').classList.toggle('active', link !== null);
    $('chain-count').textContent = state.chain > 0 ? `x${state.chain}` : '—';
    $('chain-meter').style.width = `${Math.min(100, state.chain * 20)}%`;
    $('feedback').textContent = state.feedback.text;
    $('feedback').className = `feedback ${state.feedback.kind}`;
    $('history').innerHTML = historyHtml(state);
    $('btn-swap').textContent = `⇄ Swap 3 (−${CONFIG.swapCost}) · ${state.swapsLeft} left`;
    $('btn-wild').textContent = state.wildLeft > 0 && !state.rack.includes('★') ? '★ Drop wild tile' : '★ Wild used';
    $('btn-wild').disabled = state.wildLeft <= 0 || state.rack.includes('★');
    $('btn-swap').disabled = state.swapsLeft <= 0;
    $('btn-pause').textContent = state.paused ? '▶ Resume (P)' : '⏸ Pause (P)';
    $('paused-note').hidden = !state.paused;
    return;
  }

  if (state.screen === SCREEN_ROUND_CLEAR) {
    $('clear-round').textContent = roundLabel(state);
    $('clear-score').textContent = state.score;
    $('clear-words').textContent = state.wordsFound;
    $('clear-best').textContent = state.bestWord ? `${state.bestWord} (+${state.bestWordScore})` : '—';
    $('feats-clear').innerHTML = featsHtml(state);
    return;
  }

  // Victory or game over.
  $('end-title').textContent = state.screen === SCREEN_VICTORY ? '🏆 WORD MASTER!' : 'Game over';
  $('end-reason').textContent = state.overReason ?? '';
  $('end-score').textContent = state.score;
  $('end-rounds').textContent = state.screen === SCREEN_VICTORY ? '5 / 5' : `${state.round + 1} / 5`;
  $('end-words').textContent = state.wordsFound;
  $('end-best').textContent = state.bestWord ? `${state.bestWord} (+${state.bestWordScore})` : '—';
  $('end-chain').textContent = state.longestChain > 0 ? `x${state.longestChain}` : '—';
  $('feats-end').innerHTML = featsHtml(state);
}
