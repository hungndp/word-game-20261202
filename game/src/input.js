// LETTERFALL input: keyboard and mouse, one job each way in.
// Type letters to build a word, Enter to play it, Backspace to undo,
// Esc to clear. Clicking a rack tile types it; clicking the typed word clears it.
import { submitWord, swapRack, dropWild } from './state.js';

export function bindInput(state, render, sfx) {
  const onSubmit = () => {
    if (!state.typed) return;
    const before = state.feedback.text;
    submitWord(state, state.typed);
    sfx(state.feedback.kind, before);
    render(state);
  };

  document.addEventListener('keydown', (event) => {
    if (state.screen !== 'play') {
      if (event.key === 'Enter' && (state.screen === 'title' || state.screen === 'roundClear' || state.screen === 'victory' || state.screen === 'gameOver')) {
        const visible = document.querySelector('section:not([hidden]) .btn-start');
        if (visible) visible.click();
      }
      return;
    }
    if (event.key === 'Enter') { onSubmit(); return; }
    if (event.key === 'Escape') { state.typed = ''; render(state); return; }
    if (event.key === 'Backspace') { state.typed = state.typed.slice(0, -1); render(state); return; }
    if (event.key === 'p' || event.key === 'P') { state.paused = !state.paused; render(state); return; }
    if (/^[a-zA-Z]$/.test(event.key) && state.typed.length < 8) {
      state.typed += event.key.toUpperCase();
      render(state);
    }
  });

  document.getElementById('rack').addEventListener('click', (event) => {
    const tile = event.target.closest('[data-tile]');
    if (!tile) return;
    // The ★ wild tile counts as any letter automatically when a word is
    // played — it must never be typed into the word itself, or the word
    // could never validate.
    if (tile.textContent === '★') {
      state.feedback = { kind: 'info', text: '★ Wild counts as any letter automatically — type the word and it fills the missing letter.' };
      render(state);
      return;
    }
    if (state.typed.length >= 8) return;
    state.typed += tile.textContent;
    render(state);
  });
  document.getElementById('typed').addEventListener('click', () => {
    state.typed = '';
    render(state);
  });
  document.getElementById('btn-submit').addEventListener('click', onSubmit);
  document.getElementById('btn-clear').addEventListener('click', () => {
    state.typed = '';
    render(state);
  });
  document.getElementById('btn-swap').addEventListener('click', () => {
    swapRack(state);
    render(state);
  });
  document.getElementById('btn-wild').addEventListener('click', () => {
    if (dropWild(state)) {
      state.feedback = { kind: 'info', text: '★ Wild tile dropped — it counts as any letter, once!' };
      sfx('info');
    }
    render(state);
  });
  document.getElementById('btn-pause').addEventListener('click', () => {
    state.paused = !state.paused;
    render(state);
  });
  document.getElementById('btn-mute').addEventListener('click', (event) => {
    state.muted = !state.muted;
    event.target.textContent = state.muted ? '🔇 Muted' : '🔊 Sound on';
  });
  // The start button is wired in main.js (it starts a fresh game, or advances
  // past a cleared round) — input.js never touches it, so one click starts once.
}
