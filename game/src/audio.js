// audio.js — tiny WebAudio synth: no assets, no network. Sounds start on first click.
let ctx = null;
function ac() {
  if (!ctx) {
    try { ctx = new (window.AudioContext || window.webkitAudioContext)(); }
    catch { return null; }
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}
function tone(freq, t0, dur, type = 'sine', vol = 0.16, slideTo = null) {
  const c = ac(); if (!c) return;
  const o = c.createOscillator(), g = c.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, c.currentTime + t0);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, c.currentTime + t0 + dur);
  g.gain.setValueAtTime(0, c.currentTime + t0);
  g.gain.linearRampToValueAtTime(vol, c.currentTime + t0 + 0.015);
  g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + t0 + dur);
  o.connect(g).connect(c.destination);
  o.start(c.currentTime + t0); o.stop(c.currentTime + t0 + dur + 0.05);
}
export const sfx = {
  click() { tone(720, 0, 0.07, 'triangle', 0.1); },
  pickup() { tone(660, 0, 0.12, 'triangle', 0.16); tone(990, 0.09, 0.16, 'triangle', 0.16); },
  scrape() { tone(240, 0, 0.28, 'sawtooth', 0.05, 140); tone(320, 0.12, 0.22, 'sawtooth', 0.04, 180); },
  puff() { tone(180, 0, 0.5, 'sine', 0.14, 90); tone(120, 0.15, 0.5, 'sine', 0.1, 70); },
  buzz() { for (let i = 0; i < 5; i++) tone(196 + (i % 2) * 24, i * 0.09, 0.09, 'sawtooth', 0.045); },
  clunk() { tone(110, 0, 0.22, 'square', 0.18, 60); tone(520, 0.1, 0.14, 'triangle', 0.14); },
  key() { tone(1180, 0, 0.08, 'square', 0.07); },
  dial() { tone(440, 0, 0.14, 'triangle', 0.15); tone(587, 0.1, 0.16, 'triangle', 0.15); },
  wrong() { tone(220, 0, 0.18, 'square', 0.1); tone(185, 0.14, 0.24, 'square', 0.1); },
  unlock() { tone(523, 0, 0.16, 'triangle', 0.18); tone(659, 0.12, 0.16, 'triangle', 0.18);
    tone(784, 0.24, 0.3, 'triangle', 0.2); },
  win() { [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, i * 0.16, 0.42, 'triangle', 0.2)); },
};
