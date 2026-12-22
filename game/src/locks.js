// locks.js — the big keypad and flower-dial panels (locks 2 and 3).
import { sfx } from './audio.js';
import { KEYPAD_CODE, DIAL_ORDER } from './clues.js';

const FLOWERS = [
  { id: 'sun', label: 'SUN', icon: '🌻', bg: 'linear-gradient(180deg,#ffe066,#f2a007)' },
  { id: 'lavender', label: 'LAVENDER', icon: '🪻', bg: 'linear-gradient(180deg,#c9a8ff,#8e6cc8)' },
  { id: 'clover', label: 'CLOVER', icon: '🍀', bg: 'linear-gradient(180deg,#4fd1a5,#12907f)' },
];

export function buildKeypad(onResult) {
  const grid = document.getElementById('kp-grid');
  const display = document.getElementById('kp-display');
  let entry = '';
  const show = () => {
    display.textContent = [0, 1, 2].map(i => entry[i] || '_').join(' ');
  };
  const press = (d) => {
    if (d === 'C') { entry = ''; sfx.click(); show(); return; }
    if (entry.length >= 3) return;
    entry += d; sfx.key(); show();
    if (entry.length === 3) {
      const ok = entry === KEYPAD_CODE;
      setTimeout(() => { onResult(ok, entry); entry = ''; show(); }, 320);
    }
  };
  grid.innerHTML = '';
  for (const d of ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', '←']) {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'kp-btn' + (d === 'C' || d === '←' ? ' wide' : '');
    b.textContent = d; b.dataset.key = d;
    b.addEventListener('click', () => {
      if (d === '←') { entry = entry.slice(0, -1); sfx.click(); show(); }
      else press(d);
    });
    grid.appendChild(b);
  }
  show();
  return {
    press,
    setEntry(v) { entry = v; show(); },
    get entry() { return entry; },
  };
}

export function buildDial(onResult) {
  const row = document.getElementById('dial-row');
  const seq = document.getElementById('dial-seq');
  let pressed = [];
  const show = () => {
    const names = { sun: 'SUN', lavender: 'LAVENDER', clover: 'CLOVER' };
    seq.textContent = [0, 1, 2].map(i => pressed[i] ? names[pressed[i]] : '·').join('  →  ');
  };
  const press = (id) => {
    if (pressed.length >= 3) return;
    pressed.push(id); sfx.dial(); show();
    if (pressed.length === 3) {
      const ok = pressed.every((v, i) => v === DIAL_ORDER[i]);
      setTimeout(() => { onResult(ok, [...pressed]); pressed = []; show(); }, 380);
    }
  };
  row.innerHTML = '';
  for (const f of FLOWERS) {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'dial-btn'; b.dataset.flower = f.id;
    b.style.background = f.bg;
    b.innerHTML = `<span class="flower">${f.icon}</span>${f.label}`;
    b.addEventListener('click', () => press(f.id));
    row.appendChild(b);
  }
  show();
  return {
    press,
    setPressed(v) { pressed = [...v]; show(); },
    get pressed() { return [...pressed]; },
  };
}
