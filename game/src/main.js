// LETTERFALL boot: read ?shot= / ?seed=, stage or start a real game,
// and run the rain + clock while the player plays.
import { dropIntervalMs, newGame, nextRound, startGame, dropLetter, tick } from './state.js';
import { render } from './render.js';
import { bindInput } from './input.js';
import { sfx } from './audio.js';
import { stageShot } from './shots.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seed = Number(params.get('seed') ?? '20261203') || 20261203;

const state = shot ? stageShot(shot, seed) : newGame(seed);
window.__letterfall = { startGame, nextRound };

// The start buttons live on the title, round-clear and end screens; every one
// starts a fresh game, or advances past a cleared round. One click starts once.
document.querySelectorAll('.btn-start').forEach((button) => {
  button.addEventListener('click', () => {
    if (state.screen === 'roundClear') nextRound(state);
    else startGame(state);
    render(state);
  });
});

const sound = (kind) => { if (!state.muted) sfx(kind); };
bindInput(state, render, sound);
render(state);

if (!shot) {
  let lastDrop = performance.now();
  let lastTick = performance.now();
  const loop = (now) => {
    if (state.screen === 'play' && !state.paused) {
      if (now - lastDrop >= dropIntervalMs(state)) {
        lastDrop = now;
        dropLetter(state);
      }
      const dt = (now - lastTick) / 1000;
      if (dt > 0) tick(state, dt);
      render(state);
    }
    lastTick = now;
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}
