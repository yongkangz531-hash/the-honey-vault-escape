// main.js — THE HONEY VAULT: one room, one frame, three locks, one very awake hive.
// Chain: veil→hive tool→scrape chart (4·1·7)→smoker→calm hive→brass key→padlock
//        →radio battery→power keypad→code 417→flower dial sun→lavender→clover→door.
import { roomArt } from './room-art.js';
import { STEPS } from './clues.js';
import { renderInventory, ITEMS } from './inventory.js';
import { buildKeypad, buildDial } from './locks.js';
import { sfx } from './audio.js';

const $ = (id) => document.getElementById(id);
const room = $('room');

const fresh = () => ({
  step: 0, inv: [], used: [], selected: null,
  chartClean: false, beesCalm: false, keypadPower: false,
  locks: [false, false, false], escaped: false,
  score: 0, hints: 0, hintTier: 0, secondsLeft: 600, started: Date.now(),
  jars: 0, catFed: false,
});
let S = fresh();
let timer = null, toastTimer = null;

// Hotspots over the SVG art: [id, x, y, w, h, tag]
const HOTSPOTS = [
  ['veil', 258, 44, 104, 196, 'VEIL + POCKET'],
  ['hive', 380, 62, 238, 314, 'OBSERVATION HIVE'],
  ['chart', 638, 42, 256, 182, 'QUEEN CHART'],
  ['flowers', 638, 236, 256, 136, 'FLOWER ORDER'],
  ['shelf', 24, 296, 336, 122, 'HONEY SHELF'],
  ['smoker', 420, 366, 110, 112, 'SMOKER'],
  ['radio', 526, 372, 104, 106, 'RADIO'],
  ['frames', 646, 392, 250, 104, 'FRAMES · QUEEN CAGE'],
  ['cat', 192, 452, 140, 72, 'MISO THE CAT'],
  ['padlock', 962, 114, 256, 106, 'LOCK 1 · PADLOCK'],
  ['keypad', 962, 226, 256, 120, 'LOCK 2 · KEYPAD'],
  ['dial', 962, 352, 256, 120, 'LOCK 3 · FLOWER DIAL'],
  ['door', 918, 14, 348, 20, 'VAULT DOOR'],
];

function toast(msg, ms = 3400) {
  const t = $('toast'); t.textContent = msg; t.classList.add('show');
  $('status').textContent = msg;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), ms);
}
function sparks(x, y, n = 6) {
  for (let i = 0; i < n; i++) {
    const el = document.createElement('div');
    el.className = 'spark'; el.textContent = '✦';
    el.style.left = (x + (Math.random() * 90 - 45)) + 'px';
    el.style.top = (y + (Math.random() * 40 - 20)) + 'px';
    el.style.animationDelay = (i * 0.07) + 's';
    room.appendChild(el); setTimeout(() => el.remove(), 1500);
  }
}
function smokePuffs(x, y) {
  for (let i = 0; i < 7; i++) {
    const el = document.createElement('div');
    el.className = 'smoke';
    const sz = 46 + Math.random() * 50;
    el.style.width = el.style.height = sz + 'px';
    el.style.left = (x + Math.random() * 130 - 20) + 'px';
    el.style.top = (y + Math.random() * 90) + 'px';
    el.style.animationDelay = (i * 0.16) + 's';
    room.appendChild(el); setTimeout(() => el.remove(), 4200);
  }
}

function render() {
  room.querySelectorAll('svg.art,.hot').forEach(e => e.remove());
  room.insertAdjacentHTML('afterbegin', roomArt(S));
  for (const [id, x, y, w, h, tag] of HOTSPOTS) {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'hot'; b.dataset.hot = id;
    b.style.cssText = `left:${x}px;top:${y}px;width:${w}px;height:${h}px`;
    b.innerHTML = `<span class="tag">${tag}</span>`;
    b.setAttribute('aria-label', tag);
    b.addEventListener('click', () => clickHot(id, x + w / 2, y + h / 2));
    room.appendChild(b);
  }
  const open = S.locks.filter(Boolean).length;
  $('stat-locks').textContent = `${open} / 3`;
  S.locks.forEach((o, i) => $('pip' + (i + 1)).classList.toggle('open', o));
  $('stat-score').textContent = S.score;
  $('objective-text').textContent = S.escaped
    ? 'You escaped the Honey Vault!' : STEPS[Math.min(S.step, STEPS.length - 1)].goal;
  $('dots').innerHTML = STEPS.map((_, i) =>
    `<div class="dot${i < S.step || S.escaped ? ' done' : ''}"></div>`).join('');
  renderInventory(S, (id) => {
    S.selected = S.selected === id ? null : id; sfx.click(); render();
    if (S.selected) toast(`${ITEMS[id].name} selected — now click where to use it.`, 2200);
  });
  $('inv-hint').innerHTML = S.selected
    ? `<b style="color:#fff">${ITEMS[S.selected].name}</b> in hand —<br>click a spot to use it.`
    : 'Click a glowing spot to search.<br>Select an item, then click where to use it.';
}

function advance(points, msg, x, y) {
  S.step++; S.hintTier = 0; S.score += points; S.selected = null;
  if (x !== undefined) sparks(x, y);
  toast(msg); render();
}
function wrong(msg) { sfx.wrong(); toast(msg); }
function give(id, points, msg, x, y) {
  if (!S.inv.includes(id)) S.inv.push(id);
  sfx.pickup(); advance(points, msg, x, y);
}

// ---- the chain ----
function clickHot(id, x, y) {
  if (S.escaped) return;
  const sel = S.selected;
  const stepId = STEPS[Math.min(S.step, STEPS.length - 1)].id;

  if (id === 'veil') {
    if (!S.inv.includes('tool') && stepId === 'tool')
      return give('tool', 100, 'Found the HIVE TOOL in the veil pocket! +100', x, y);
    return toast('A spotless veil. The pocket is empty now.');
  }
  if (id === 'chart') {
    if (!S.chartClean) {
      if (sel === 'tool') {
        S.chartClean = true; S.used.push('tool'); sfx.scrape();
        return advance(150, 'Wax scraped clean: QUEEN MARKED 4 · 1 · 7 — that is the keypad code! +150', x, y);
      }
      return wrong(sel ? `The ${ITEMS[sel].name} won't clean wax. A flat metal tool would.`
        : 'Wax smears hide the queen’s mark. Scrape it with something flat.');
    }
    return toast('QUEEN MARKED 4 · 1 · 7. The red dot is her mark — three digits for the keypad.');
  }
  if (id === 'smoker') {
    if (!S.inv.includes('smoker') && S.step >= 2)
      return give('smoker', 100, 'Took the SMOKER. Bees get drowsy in smoke. +100', x, y);
    return toast('The smoker is already in your inventory.');
  }
  if (id === 'hive') {
    if (!S.beesCalm) {
      if (sel === 'smoker') {
        S.beesCalm = true; sfx.puff(); smokePuffs(x - 90, y - 60);
        return advance(150, 'Puff… puff… The hive settles. The panel hangs loose. +150', x, y);
      }
      sfx.buzz();
      return wrong(sel ? `Waving the ${ITEMS[sel].name} at angry bees? Bad plan. Calm them with smoke.`
        : 'BZZZT! Very awake bees guard something brass inside. Calm them first.');
    }
    if (!S.inv.includes('key'))
      return give('key', 150, 'Reached past sleepy bees: the BRASS KEY! +150', x, y);
    return toast('Sleepy bees, golden frames, one very smug queen.');
  }
  if (id === 'padlock') {
    if (S.locks[0]) return toast('LOCK 1 is open. One down, two to go.');
    if (sel === 'key') {
      S.locks[0] = true; S.used.push('key'); sfx.clunk(); setTimeout(() => sfx.unlock(), 160);
      return advance(250, 'CLUNK! LOCK 1 · PADLOCK is OPEN. +250', x, y);
    }
    return wrong(S.inv.includes('key')
      ? 'Select the BRASS KEY first, then click the padlock.'
      : 'A hefty brass padlock. Its key is somewhere the bees can guard it…');
  }
  if (id === 'radio') {
    if (!S.inv.includes('battery') && S.locks[0])
      return give('battery', 100, 'Borrowed the radio’s BATTERY. It fits a keypad, surely. +100', x, y);
    if (!S.locks[0]) return toast('A cheerful radio playing bee-keeping weather. Finish lock 1 first.');
    return toast('The radio is silent now. Sorry, radio.');
  }
  if (id === 'keypad') {
    if (S.locks[1]) return toast('LOCK 2 is open. Code 417 did the trick.');
    if (!S.locks[0]) return wrong('Locks open in order — the padlock (1) comes first.');
    if (!S.keypadPower) {
      if (sel === 'battery') {
        S.keypadPower = true; S.used.push('battery'); sfx.key();
        return advance(150, 'Battery slotted in — the keypad glows green. +150', x, y);
      }
      return wrong(S.inv.includes('battery')
        ? 'Select the BATTERY first, then click the keypad.'
        : 'The keypad is dark and dead. It needs a battery.');
    }
    sfx.click(); $('keypad-overlay').classList.add('open'); return;
  }
  if (id === 'dial') {
    if (S.locks[2]) return toast('LOCK 3 is open. Sun, lavender, clover — perfect.');
    if (!S.locks[1]) return wrong('Locks open in order — finish the keypad (2) before the dial.');
    sfx.click(); $('dial-overlay').classList.add('open'); return;
  }
  if (id === 'door') {
    if (S.locks.every(Boolean)) return escape();
    return wrong(`The vault door holds fast: ${S.locks.filter(Boolean).length} of 3 locks open.`);
  }
  if (id === 'flowers')
    return toast('Painted hive boxes: 1 SUN (gold) → 2 LAVENDER (violet) → 3 CLOVER (teal). That is the dial order.');
  if (id === 'shelf') {
    if (!S.inv.includes('dipper')) {
      S.inv.push('dipper'); S.score += 50; sfx.pickup();
      toast('Took the HONEY DIPPER from the shelf. +50 (Miso approves.)'); return render();
    }
    S.jars = Math.min(4, S.jars + 1);
    return toast(`Jar ${S.jars} of 4: ${['Acacia — pale and floral.', 'Wildflower — tastes like June.', 'Clover — mild and sweet.', 'Queen’s reserve — do not touch. (You touched it.)'][S.jars - 1]}`);
  }
  if (id === 'frames')
    return toast('Capped honey frames and the queen cage — red dot on her back, just like the chart.');
  if (id === 'cat') {
    if (sel === 'dipper' && !S.catFed) {
      S.catFed = true; S.score += 50; S.selected = null; sfx.pickup();
      toast('Miso licks the dipper clean and purrs. +50 supervisor bonus.'); return render();
    }
    return toast('Miso the cat supervises. She has seen the code. She will not tell.');
  }
}

const keypad = buildKeypad((ok, entry) => {
  if (ok) {
    S.locks[1] = true; sfx.unlock();
    $('keypad-overlay').classList.remove('open');
    advance(250, 'BEEP-BEEP-CLICK! LOCK 2 · KEYPAD is OPEN. +250', 1090, 280);
  } else {
    sfx.wrong();
    const p = $('keypad-panel'); p.classList.remove('shake'); void p.offsetWidth; p.classList.add('shake');
    $('kp-note').textContent = `${entry} — wrong. The QUEEN CHART by the hive has her mark.`;
  }
});
const dial = buildDial((ok, pressed) => {
  if (ok) {
    S.locks[2] = true; sfx.unlock();
    $('dial-overlay').classList.remove('open');
    advance(250, 'SUN → LAVENDER → CLOVER. LOCK 3 · FLOWER DIAL is OPEN! +250', 1090, 410);
  } else {
    sfx.wrong();
    const p = $('dial-panel'); p.classList.remove('shake'); void p.offsetWidth; p.classList.add('shake');
    toast('The dial springs back. Check the painted flower boxes for the bee-visit order.');
  }
});

function escape() {
  S.escaped = true; S.step = STEPS.length;
  const timeBonus = Math.max(0, S.secondsLeft) * 2;
  S.score += 500 + timeBonus;
  clearInterval(timer); sfx.win();
  const used = 600 - S.secondsLeft;
  const mm = String(Math.floor(used / 60)).padStart(2, '0');
  const ss = String(used % 60).padStart(2, '0');
  let best = null;
  try {
    best = Number(localStorage.getItem('honey-vault-best')) || null;
    if (!best || used < best) { best = used; localStorage.setItem('honey-vault-best', String(used)); }
  } catch { /* private mode: no best time, no crash */ }
  const stars = S.hints === 0 ? 3 : S.hints <= 3 ? 2 : 1;
  $('win-stars').textContent = '★★★'.slice(0, stars) + '☆☆☆'.slice(0, 3 - stars);
  $('win-stats').innerHTML =
    `Time <b>${mm}:${ss}</b> · Score <b>${S.score}</b> (incl. +${timeBonus} time bonus)<br>` +
    `Hints used <b>${S.hints}</b> · Locks <b>3 / 3</b>` +
    (best ? `<br>Best escape <b>${String(Math.floor(best / 60)).padStart(2, '0')}:${String(best % 60).padStart(2, '0')}</b>` : '');
  render(); sparks(1090, 260, 14);
  setTimeout(() => $('win-overlay').classList.add('open'), 650);
}

function hint() {
  if (S.escaped) return;
  const st = STEPS[Math.min(S.step, STEPS.length - 1)];
  S.hints++;
  if (S.hintTier === 0) { S.hintTier = 1; S.score = Math.max(0, S.score - 25); toast('HINT (−25): ' + st.hint1, 5200); }
  else { S.score = Math.max(0, S.score - 75); toast('BIG HINT (−75): ' + st.hint2, 6200); }
  sfx.click(); render();
}

function startTimer() {
  clearInterval(timer);
  const tick = () => {
    const m = String(Math.floor(S.secondsLeft / 60)).padStart(2, '0');
    const s = String(S.secondsLeft % 60).padStart(2, '0');
    $('stat-timer').textContent = `${m}:${s}`;
    $('stat-timer').style.color = S.secondsLeft <= 60 ? '#ff9d7a' : '';
  };
  tick();
  timer = setInterval(() => {
    if (S.escaped) return;
    S.secondsLeft = Math.max(0, S.secondsLeft - 1); tick();
    if (S.secondsLeft === 0) {
      toast('The hive is fully awake now — but the door still opens the same way. Keep going!', 5000);
      sfx.buzz(); S.secondsLeft = 600; // gentle: no hard fail, the clock resets
    }
  }, 1000);
}

function restart() {
  S = fresh();
  $('keypad-overlay').classList.remove('open');
  $('dial-overlay').classList.remove('open');
  $('win-overlay').classList.remove('open');
  $('kp-note').textContent = 'The queen’s mark is the code. Three digits.';
  render(); startTimer();
  toast('Locked in the Honey Vault. The hive wakes in 10:00 — open the vault door!', 4200);
}

$('btn-hint').addEventListener('click', hint);
$('btn-restart').addEventListener('click', restart);
$('win-again').addEventListener('click', restart);
$('kp-close').addEventListener('click', () => $('keypad-overlay').classList.remove('open'));
$('dial-close').addEventListener('click', () => $('dial-overlay').classList.remove('open'));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    $('keypad-overlay').classList.remove('open');
    $('dial-overlay').classList.remove('open');
  } else if (e.key === 'h' || e.key === 'H') hint();
  else if (e.key === 'r' || e.key === 'R') restart();
  else if ($('keypad-overlay').classList.contains('open') && /^[0-9]$/.test(e.key)) keypad.press(e.key);
  else if ($('keypad-overlay').classList.contains('open') && e.key === 'Backspace') keypad.press('C');
});

// ---- animated bees (fewer + slower once calmed) ----
const bees = [];
for (let i = 0; i < 9; i++) {
  const el = document.createElement('div');
  el.className = 'bee';
  el.innerHTML = '<div class="wing"></div><div class="body"></div>';
  room.appendChild(el);
  bees.push({ el, cx: 498, cy: 210, r: 90 + Math.random() * 190,
    a: Math.random() * Math.PI * 2, sp: 0.5 + Math.random() * 0.9,
    bob: Math.random() * Math.PI * 2 });
}
let lastT = performance.now();
function flyBees(t) {
  const dt = Math.min(0.05, (t - lastT) / 1000); lastT = t;
  bees.forEach((b, i) => {
    const calm = S.beesCalm;
    b.a += dt * b.sp * (calm ? 0.25 : 1);
    b.bob += dt * (calm ? 2 : 7);
    const r = b.r * (calm ? 0.45 : 1);
    const x = b.cx + Math.cos(b.a) * r;
    const y = b.cy + Math.sin(b.a * 1.7 + i) * r * 0.42 + Math.sin(b.bob) * 7;
    b.el.style.left = x + 'px'; b.el.style.top = y + 'px';
    b.el.style.transform = `scaleX(${Math.cos(b.a) > 0 ? -1 : 1})`;
    b.el.style.opacity = calm && i > 4 ? '0.25' : '1';
  });
  requestAnimationFrame(flyBees);
}
requestAnimationFrame(flyBees);

// ---- fit the 1280x720 stage to any window ----
function fit() {
  const k = Math.min(innerWidth / 1280, innerHeight / 720);
  $('stage').style.transform = `translate(-50%,-50%) scale(${k})`;
}
addEventListener('resize', fit); fit();

// ---- deterministic demo states for screenshots (all reachable in real play) ----
function applyDemo(name) {
  const upto = (n) => { // replay the real chain n steps, silently
    const acts = [
      () => clickHot('veil', 310, 140),
      () => { S.selected = 'tool'; clickHot('chart', 766, 130); },
      () => clickHot('smoker', 460, 420),
      () => { S.selected = 'smoker'; clickHot('hive', 498, 220); },
      () => clickHot('hive', 498, 220),
      () => { S.selected = 'key'; clickHot('padlock', 1090, 165); },
      () => clickHot('radio', 565, 440),
      () => { S.selected = 'battery'; clickHot('keypad', 1090, 285); },
      () => { S.locks[1] = true; S.step = 9; },
      () => { S.locks[2] = true; S.step = 10; },
      () => escape(),
    ];
    for (let i = 0; i < n; i++) acts[i]();
  };
  if (name === 'cover') { upto(6); S.inv.push('dipper'); S.secondsLeft = 512; render(); }
  else if (name === 'keypad') {
    upto(8); S.secondsLeft = 431; render();
    $('keypad-overlay').classList.add('open'); keypad.setEntry('41');
  } else if (name === 'dial') {
    upto(9); S.secondsLeft = 356; render();
    $('dial-overlay').classList.add('open'); dial.setPressed(['sun']);
  } else if (name === 'escaped') {
    upto(8); S.locks[1] = true; S.locks[2] = true; S.step = 10;
    S.secondsLeft = 298;
    try { localStorage.removeItem('honey-vault-best'); } catch { /* ignore */ }
    escape();
    $('win-overlay').classList.add('open');
  }
  const t = $('toast'); t.classList.remove('show');
  startTimer();
}

const demo = new URLSearchParams(location.search).get('demo');
if (demo) { render(); applyDemo(demo); }
else restart();

// Debug / verification hook: state snapshot + the same actions a player can take.
window.__game = {
  state: () => JSON.parse(JSON.stringify(S)),
  click: (id) => { const h = HOTSPOTS.find(h => h[0] === id); clickHot(id, h[1] + h[3] / 2, h[2] + h[4] / 2); },
  select: (id) => { S.selected = id; render(); },
  keypad: (d) => keypad.press(d),
  dial: (id) => dial.press(id),
  hint, restart,
};
