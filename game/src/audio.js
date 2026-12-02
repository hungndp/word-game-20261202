// LETTERFALL sound: tiny WebAudio bleeps, synthesised, no files.
// Guarded so a browser without audio (or a headless screenshot run) never breaks.
let ctx = null;

function audio() {
  if (ctx) return ctx;
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    return ctx;
  } catch {
    return null;
  }
}

function beep(freq, ms, type = 'sine', gain = 0.08) {
  const ac = audio();
  if (!ac) return;
  try {
    const osc = ac.createOscillator();
    const g = ac.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    g.gain.value = gain;
    osc.connect(g).connect(ac.destination);
    osc.start();
    osc.stop(ac.currentTime + ms / 1000);
  } catch {
    // Sound is garnish; a failure here must never stop the game.
  }
}

/** One bleep per feedback kind; `before` avoids replaying an unchanged message. */
export function sfx(kind) {
  if (kind === 'good') { beep(660, 90); setTimeout(() => beep(880, 120), 90); }
  else if (kind === 'warn') { beep(440, 120, 'triangle'); }
  else if (kind === 'bad') { beep(180, 200, 'sawtooth', 0.05); }
  else { beep(520, 60); }
}
