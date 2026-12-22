// room-art.js — the whole vault as one hand-built SVG frame.
// Bright amber honeycomb walls + teal door so the cover pops against dark rooms.
// roomArt(state) re-renders with lock lights, wax, door and hive states baked in.

function hexPattern() {
  // Honeycomb tile: two rows of hexagons, drawn once and tiled by <pattern>.
  const hex = (cx, cy, r, fill, op) => {
    let pts = '';
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI / 3) * i + Math.PI / 6;
      pts += `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)} `;
    }
    return `<polygon points="${pts}" fill="${fill}" fill-opacity="${op}" stroke="#c97e06" stroke-width="2"/>`;
  };
  return `<pattern id="comb" width="92" height="80" patternUnits="userSpaceOnUse">
    ${hex(23, 20, 22, '#ffc93f', .55)}${hex(69, 20, 22, '#ffb020', .5)}
    ${hex(46, 60, 22, '#ffd23f', .5)}${hex(0, 60, 22, '#ffb020', .45)}
    ${hex(92, 60, 22, '#ffc93f', .45)}</pattern>`;
}

function jar(x, y, label, fill) {
  return `<g>
    <rect x="${x}" y="${y}" width="52" height="66" rx="12" fill="${fill}" stroke="#7a4a00" stroke-width="3"/>
    <rect x="${x + 6}" y="${y + 8}" width="12" height="48" rx="6" fill="#ffffff" opacity=".45"/>
    <rect x="${x - 3}" y="${y - 12}" width="58" height="16" rx="6" fill="#0e6e63" stroke="#083f39" stroke-width="2.5"/>
    <rect x="${x + 5}" y="${y + 24}" width="42" height="24" rx="5" fill="#fff6dd" stroke="#a8731c" stroke-width="2"/>
    <text x="${x + 26}" y="${y + 40}" text-anchor="middle" font-size="11" font-weight="900" fill="#5b3a10">${label}</text>
  </g>`;
}

function flower(x, y, petal, center) {
  let petals = '';
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI / 3) * i;
    petals += `<circle cx="${(x + 13 * Math.cos(a)).toFixed(1)}" cy="${(y + 13 * Math.sin(a)).toFixed(1)}" r="10" fill="${petal}" stroke="rgba(0,0,0,.25)" stroke-width="1.5"/>`;
  }
  return `${petals}<circle cx="${x}" cy="${y}" r="9" fill="${center}" stroke="#7a4a00" stroke-width="2"/>`;
}

function lockLight(x, y, open, word = true) {
  return `<circle cx="${x}" cy="${y}" r="13" fill="${open ? '#1d9e75' : '#d63c14'}"
    stroke="#402806" stroke-width="3.5"/>
    <circle cx="${x - 4}" cy="${y - 4}" r="4" fill="#ffffff" opacity=".75"/>
    ${word ? `<text x="${x}" y="${y + 30}" text-anchor="middle" font-size="12" font-weight="900"
      fill="${open ? '#0b5c40' : '#8a2b12'}">${open ? 'OPEN' : 'LOCKED'}</text>` : ''}`;
}

export function roomArt(s) {
  const code = s.chartClean ? '4 · 1 · 7' : '? · ? · ?';
  const doorShift = s.escaped ? 46 : 0;
  return `<svg class="art" viewBox="0 0 1280 536" xmlns="http://www.w3.org/2000/svg" role="img"
    aria-label="A bright honey vault: glass hive, queen chart, flower boxes and a teal door with three locks">
  <defs>
    ${hexPattern()}
    <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffd968"/><stop offset=".62" stop-color="#f7b733"/>
      <stop offset="1" stop-color="#eda00c"/></linearGradient>
    <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#a86a24"/><stop offset="1" stop-color="#7c4a12"/></linearGradient>
    <linearGradient id="doorG" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#12907f"/><stop offset=".5" stop-color="#0e6e63"/>
      <stop offset="1" stop-color="#0a554c"/></linearGradient>
    <linearGradient id="honey" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffcf4d"/><stop offset="1" stop-color="#e8890c"/></linearGradient>
    <radialGradient id="sunG" cx=".5" cy=".45" r=".55">
      <stop offset="0" stop-color="#fff7cf"/><stop offset="1" stop-color="#ffd23f"/></radialGradient>
    <radialGradient id="hiveGlow" cx=".5" cy=".42" r=".62">
      <stop offset="0" stop-color="#fff0b3"/><stop offset=".65" stop-color="#ffc93f"/>
      <stop offset="1" stop-color="#e8890c"/></radialGradient>
  </defs>

  <rect width="1280" height="466" fill="url(#wall)"/>
  <rect width="1280" height="466" fill="url(#comb)"/>
  <rect y="430" width="1280" height="36" fill="#0e6e63"/>
  <rect y="430" width="1280" height="7" fill="#ffd23f"/>
  <rect y="466" width="1280" height="70" fill="url(#floor)"/>
  ${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i =>
    `<line x1="${i * 142 - 30}" y1="466" x2="${i * 142 - 66}" y2="536" stroke="#5f380c" stroke-width="4"/>`).join('')}
  <ellipse cx="470" cy="508" rx="300" ry="24" fill="#b83a1e" opacity=".85"/>
  <ellipse cx="470" cy="508" rx="262" ry="17" fill="#d95f2e"/>
  <ellipse cx="470" cy="508" rx="216" ry="11" fill="#f2a007"/>

  <!-- window with sun + flower boxes -->
  <g>
    <rect x="28" y="26" width="224" height="238" rx="16" fill="#bfeaff" stroke="#7c4a12" stroke-width="10"/>
    <circle cx="188" cy="88" r="40" fill="url(#sunG)" stroke="#f2a007" stroke-width="4"/>
    <ellipse cx="86" cy="84" rx="42" ry="17" fill="#ffffff" opacity=".92"/>
    <ellipse cx="120" cy="70" rx="30" ry="14" fill="#ffffff" opacity=".92"/>
    <path d="M28 220 Q90 168 140 206 T252 196 V264 H28 Z" fill="#57b34c"/>
    <path d="M28 238 Q110 196 180 228 T252 224 V264 H28 Z" fill="#3f9440"/>
    <line x1="140" y1="26" x2="140" y2="264" stroke="#7c4a12" stroke-width="8"/>
    <polygon points="252,60 620,300 620,392 252,190" fill="#fff3b0" opacity=".20"/>
    <rect x="20" y="258" width="240" height="30" rx="8" fill="#8a5a18" stroke="#5f380c" stroke-width="3"/>
    ${flower(62, 250, '#ff7fa5', '#ffd23f')}${flower(118, 244, '#b388ff', '#fff3d6')}
    ${flower(176, 250, '#ffffff', '#f2a007')}${flower(226, 244, '#ff7fa5', '#ffd23f')}
  </g>

  <!-- beekeeper veil on a hook -->
  <g>
    <circle cx="310" cy="52" r="8" fill="#5f380c"/>
    <path d="M310 60 L268 108 Q310 92 352 108 Z" fill="#fff6dd" stroke="#a8731c" stroke-width="3.5"/>
    <path d="M272 106 Q310 92 348 106 L356 196 Q310 214 264 196 Z"
      fill="#ffffff" fill-opacity=".5" stroke="#8a5a18" stroke-width="3"/>
    <path d="M282 120 L338 120 M280 148 L340 148 M282 176 L338 176" stroke="#a8731c" stroke-width="1.6" opacity=".6"/>
    <rect x="292" y="196" width="36" height="26" rx="6" fill="#f2a007" stroke="#7a4a00" stroke-width="3"/>
    <text x="310" y="244" text-anchor="middle" font-size="14" font-weight="900" fill="#5b3a10">VEIL</text>
  </g>

  <!-- glass observation hive -->
  <g>
    <rect x="382" y="66" width="232" height="306" rx="20" fill="#8a5a18" stroke="#5f380c" stroke-width="5"/>
    <rect x="396" y="82" width="204" height="240" rx="14" fill="url(#hiveGlow)" stroke="#402806" stroke-width="4"/>
    ${[0, 1, 2, 3].map(i => `<g>
      <rect x="${410 + i * 46}" y="94" width="38" height="216" rx="8" fill="#f7b733" stroke="#a8731c" stroke-width="3"/>
      ${[0, 1, 2, 3, 4, 5].map(j =>
        `<circle cx="${429 + i * 46}" cy="${118 + j * 34}" r="11" fill="${j % 2 ? '#e8890c' : '#ffd23f'}" stroke="#c97e06" stroke-width="2"/>`).join('')}
    </g>`).join('')}
    <path d="M410 310 Q440 268 452 310 Q478 262 492 310 Q520 270 532 310 Q562 266 586 310 L586 322 L410 322 Z" fill="url(#honey)"/>
    <rect x="396" y="82" width="204" height="240" rx="14" fill="#ffffff" opacity=".10"/>
    <polygon points="420,82 478,82 430,322 396,322" fill="#ffffff" opacity=".18"/>
    <rect x="396" y="330" width="204" height="30" rx="9" fill="#0e6e63" stroke="#083f39" stroke-width="3"/>
    <text x="498" y="351" text-anchor="middle" font-size="14.5" font-weight="900" fill="#eafff8" letter-spacing=".5">
      ${s.beesCalm ? 'HIVE CALM ✓ PANEL LOOSE' : 'HIVE · BUZZING!'}</text>
    <circle cx="498" cy="52" r="17" fill="#ffd23f" stroke="#7a4a00" stroke-width="3.5"/>
    <text x="498" y="59" text-anchor="middle" font-size="17" font-weight="900" fill="#5b3a10">H</text>
  </g>

  <!-- queen chart: the clue in plain sight -->
  <g>
    <rect x="640" y="44" width="252" height="178" rx="14" fill="#fff8e2" stroke="#7c4a12" stroke-width="6"/>
    <rect x="640" y="44" width="252" height="42" rx="14" fill="#0e6e63"/>
    <text x="766" y="73" text-anchor="middle" font-size="21" font-weight="900" fill="#ffffff" letter-spacing="1">QUEEN CHART</text>
    <circle cx="688" cy="126" r="27" fill="#ffd23f" stroke="#7a4a00" stroke-width="3.5"/>
    <path d="M672 112 L704 112 M670 126 L706 126 M674 140 L702 140" stroke="#3a2408" stroke-width="7"/>
    <circle cx="700" cy="108" r="5" fill="#d63c14"/>
    <text x="790" y="120" text-anchor="middle" font-size="19" font-weight="900" fill="#5b3a10">QUEEN MARKED</text>
    <text x="790" y="162" text-anchor="middle" font-size="40" font-weight="900" fill="#b83a1e" letter-spacing="2">${code}</text>
    <text x="766" y="202" text-anchor="middle" font-size="15" font-weight="800" fill="#7a5210">
      ${s.chartClean ? 'red dot = her mark = the code' : 'wax hides her mark…'}</text>
    ${s.chartClean ? '' : `<path d="M716 138 Q760 118 806 140 Q850 160 884 142 L884 176 Q800 196 716 172 Z"
      fill="#e8a812" opacity=".92" stroke="#c97e06" stroke-width="3"/>
      <circle cx="748" cy="186" r="9" fill="#e8a812"/><circle cx="838" cy="190" r="7" fill="#e8a812"/>`}
  </g>

  <!-- flower order sign + three painted hive boxes -->
  <g>
    <rect x="640" y="238" width="252" height="132" rx="14" fill="#fff8e2" stroke="#7c4a12" stroke-width="5"/>
    <text x="766" y="266" text-anchor="middle" font-size="17" font-weight="900" fill="#5b3a10">BEES VISIT IN ORDER:</text>
    <g>
      <rect x="654" y="278" width="68" height="58" rx="9" fill="#ffd23f" stroke="#7a4a00" stroke-width="3.5"/>
      ${flower(688, 300, '#fff3d6', '#b83a1e')}
      <text x="688" y="330" text-anchor="middle" font-size="12" font-weight="900" fill="#5b3a10">1 SUN</text>
      <rect x="732" y="278" width="68" height="58" rx="9" fill="#8e6cc8" stroke="#4a2f7a" stroke-width="3.5"/>
      ${flower(766, 300, '#d9c8ff', '#5b3a10')}
      <text x="766" y="330" text-anchor="middle" font-size="12" font-weight="900" fill="#ffffff">2 LAVENDER</text>
      <rect x="810" y="278" width="68" height="58" rx="9" fill="#12907f" stroke="#083f39" stroke-width="3.5"/>
      ${flower(844, 300, '#ffffff', '#f2a007')}
      <text x="844" y="330" text-anchor="middle" font-size="12" font-weight="900" fill="#ffffff">3 CLOVER</text>
    </g>
    <text x="766" y="360" text-anchor="middle" font-size="14.5" font-weight="800" fill="#7a5210">sun → lavender → clover = the dial</text>
  </g>

  <!-- honey shelf -->
  <g>
    <rect x="26" y="398" width="330" height="18" rx="7" fill="#8a5a18" stroke="#5f380c" stroke-width="3"/>
    ${jar(44, 320, 'ACACIA', '#ffcf4d')}${jar(112, 320, 'WILDFLR', '#f2a007')}
    ${jar(180, 320, 'CLOVER', '#ffb020')}${jar(248, 320, 'QUEEN', '#e8890c')}
    <path d="M322 330 L322 384 M306 346 Q322 360 338 346 M308 364 Q322 376 336 364"
      stroke="#a8731c" stroke-width="6" fill="none" stroke-linecap="round"/>
    <text x="190" y="442" text-anchor="middle" font-size="14" font-weight="900" fill="#ffe9b8">HONEY SHELF · 4 JARS + DIPPER</text>
  </g>

  <!-- smoker on the work table -->
  <g>
    <rect x="392" y="470" width="210" height="16" rx="6" fill="#8a5a18" stroke="#5f380c" stroke-width="3"/>
    <rect x="404" y="486" width="14" height="42" fill="#7c4a12"/><rect x="576" y="486" width="14" height="42" fill="#7c4a12"/>
    ${s.inv.includes('smoker') ? `<text x="452" y="452" text-anchor="middle" font-size="14" font-weight="800" fill="#7a5210">(smoker taken)</text>` : `
    <path d="M428 470 L438 408 L478 408 L488 470 Z" fill="#c8d4da" stroke="#5a6a72" stroke-width="3.5"/>
    <path d="M438 408 L458 372 L478 408 Z" fill="#9fb2ba" stroke="#5a6a72" stroke-width="3.5"/>
    <rect x="488" y="414" width="34" height="52" rx="9" fill="#b83a1e" stroke="#7a2410" stroke-width="3"/>
    <path d="M492 424 L518 424 M492 440 L518 440 M492 456 L518 456" stroke="#7a2410" stroke-width="3"/>
    <text x="458" y="496" text-anchor="middle" font-size="14" font-weight="900" fill="#402806">SMOKER</text>`}
    <!-- radio -->
    <rect x="532" y="416" width="66" height="54" rx="10" fill="#0e6e63" stroke="#083f39" stroke-width="3.5"/>
    <circle cx="552" cy="444" r="13" fill="#ffd23f" stroke="#083f39" stroke-width="3"/>
    <circle cx="582" cy="436" r="6" fill="#eafff8"/><circle cx="582" cy="454" r="6" fill="#eafff8"/>
    <line x1="590" y1="416" x2="622" y2="378" stroke="#5a6a72" stroke-width="4" stroke-linecap="round"/>
    <circle cx="622" cy="378" r="5" fill="#d63c14"/>
    <text x="565" y="496" text-anchor="middle" font-size="14" font-weight="900" fill="#ffe9b8">RADIO</text>
  </g>

  <!-- frame rack + queen cage -->
  <g>
    <rect x="648" y="398" width="244" height="16" rx="6" fill="#8a5a18" stroke="#5f380c" stroke-width="3"/>
    ${[0, 1, 2].map(i => `<g>
      <rect x="${660 + i * 62}" y="414" width="52" height="74" rx="6" fill="#f7b733" stroke="#7c4a12" stroke-width="3.5"/>
      <circle cx="${686 + i * 62}" cy="440" r="12" fill="#ffd23f" stroke="#c97e06" stroke-width="2.5"/>
      <circle cx="${686 + i * 62}" cy="466" r="12" fill="#e8890c" stroke="#c97e06" stroke-width="2.5"/>
    </g>`).join('')}
    <rect x="838" y="420" width="46" height="58" rx="8" fill="#fff6dd" stroke="#7a4a00" stroke-width="3.5"/>
    <path d="M848 420 V478 M861 420 V478 M874 420 V478" stroke="#a8731c" stroke-width="2.5"/>
    <circle cx="861" cy="448" r="10" fill="#ffd23f" stroke="#3a2408" stroke-width="2.5"/>
    <circle cx="865" cy="443" r="3.5" fill="#d63c14"/>
    <text x="770" y="510" text-anchor="middle" font-size="14" font-weight="900" fill="#ffe9b8">HIVE FRAMES · QUEEN CAGE</text>
  </g>

  <!-- cat asleep on the rug -->
  <g>
    <ellipse cx="250" cy="500" rx="52" ry="20" fill="#5a4632"/>
    <circle cx="208" cy="490" r="19" fill="#6b5540"/>
    <path d="M196 476 L192 460 L206 470 Z M216 474 L220 458 L226 472 Z" fill="#6b5540"/>
    <path d="M198 490 Q204 494 210 490 M214 490 Q220 494 226 490" stroke="#2e2118" stroke-width="2.5" fill="none"/>
    <path d="M298 498 Q330 488 324 468" stroke="#5a4632" stroke-width="11" fill="none" stroke-linecap="round"/>
    <text x="250" y="532" text-anchor="middle" font-size="12.5" font-weight="800" fill="#ffe9b8">Miso the cat (supervising)</text>
  </g>

  <!-- THE VAULT DOOR with three labeled locks -->
  <g transform="translate(${doorShift},0)">
    <rect x="918" y="18" width="344" height="488" rx="22" fill="#5f380c"/>
    <rect x="932" y="32" width="316" height="460" rx="16" fill="url(#doorG)" stroke="#083f39" stroke-width="5"/>
    <rect x="950" y="48" width="280" height="428" rx="12" fill="none" stroke="#ffd23f" stroke-width="3" opacity=".65"/>
    <text x="1090" y="80" text-anchor="middle" font-size="24" font-weight="900" fill="#ffd23f" letter-spacing="2">VAULT DOOR</text>
    <text x="1090" y="104" text-anchor="middle" font-size="14" font-weight="800" fill="#c8fff2">open all three locks, in order</text>

    <!-- lock 1 padlock -->
    <g>
      <rect x="966" y="118" width="248" height="98" rx="14" fill="#fff8e2" stroke="#402806" stroke-width="4"/>
      <text x="982" y="146" font-size="19" font-weight="900" fill="#5b3a10">1 · PADLOCK</text>
      ${lockLight(1182, 142, s.locks[0])}
      <path d="M1022 196 V172 Q1022 148 1046 148 Q1070 148 1070 172 ${s.locks[0] ? 'L1086 160' : 'V196'}"
        fill="none" stroke="#8a94a0" stroke-width="11" stroke-linecap="round"/>
      <rect x="1012" y="190" width="68" height="52" rx="11" fill="${s.locks[0] ? '#1d9e75' : '#f2a007'}" stroke="#402806" stroke-width="4"/>
      <circle cx="1046" cy="210" r="8" fill="#402806"/>
      <rect x="1042" y="210" width="8" height="16" rx="4" fill="#402806"/>
      <text x="1096" y="192" font-size="15" font-weight="800" fill="#7a5210">${s.locks[0] ? 'key did it!' : 'needs a key'}</text>
      <text x="1096" y="210" font-size="15" font-weight="800" fill="#7a5210">${s.locks[0] ? 'one down!' : 'bees guard it'}</text>
    </g>

    <!-- lock 2 keypad -->
    <g>
      <rect x="966" y="230" width="248" height="112" rx="14" fill="#fff8e2" stroke="#402806" stroke-width="4"/>
      <text x="982" y="258" font-size="19" font-weight="900" fill="#5b3a10">2 · KEYPAD</text>
      ${lockLight(1182, 254, s.locks[1], false)}
      <rect x="982" y="270" width="104" height="56" rx="10" fill="#123c36" stroke="#402806" stroke-width="3.5"/>
      <text x="1034" y="309" text-anchor="middle" font-size="30" font-weight="900" fill="#7dffd4"
        font-family="Courier New, monospace">${s.locks[1] ? '417✓' : (s.keypadPower ? '_ _ _' : '···')}</text>
      ${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${1100 + (i % 3) * 34}" y="${270 + Math.floor(i / 3) * 30}"
        width="28" height="24" rx="6" fill="#ffd23f" stroke="#7a4a00" stroke-width="2.5"/>
        <text x="${1114 + (i % 3) * 34}" y="${288 + Math.floor(i / 3) * 30}" text-anchor="middle"
        font-size="14" font-weight="900" fill="#5b3a10">${i + 1}</text>`).join('')}
      <text x="982" y="338" font-size="14" font-weight="800" fill="#7a5210">${s.locks[1] ? 'code accepted!' : (s.keypadPower ? 'powered — enter the code' : 'dark… it needs a battery')}</text>
    </g>

    <!-- lock 3 flower dial -->
    <g>
      <rect x="966" y="356" width="248" height="112" rx="14" fill="#fff8e2" stroke="#402806" stroke-width="4"/>
      <text x="982" y="384" font-size="19" font-weight="900" fill="#5b3a10">3 · FLOWER DIAL</text>
      ${lockLight(1182, 380, s.locks[2])}
      <circle cx="1034" cy="426" r="34" fill="#fff6dd" stroke="#402806" stroke-width="4.5"/>
      <circle cx="1034" cy="400" r="11" fill="#ffd23f" stroke="#7a4a00" stroke-width="2.5"/>
      <circle cx="1011" cy="440" r="11" fill="#8e6cc8" stroke="#4a2f7a" stroke-width="2.5"/>
      <circle cx="1057" cy="440" r="11" fill="#12907f" stroke="#083f39" stroke-width="2.5"/>
      <line x1="1034" y1="426" x2="${s.locks[2] ? 1057 : 1034}" y2="${s.locks[2] ? 440 : 404}"
        stroke="#b83a1e" stroke-width="6" stroke-linecap="round"/>
      <circle cx="1034" cy="426" r="7" fill="#402806"/>
      <text x="1080" y="432" font-size="15" font-weight="800" fill="#7a5210">${s.locks[2] ? 'sun→lav→clover ✓' : 'turn to flowers'}</text>
      <text x="1080" y="456" font-size="15" font-weight="800" fill="#7a5210">${s.locks[2] ? 'door is free!' : 'in bee order'}</text>
    </g>
    <circle cx="960" cy="300" r="0" fill="none"/>
  </g>
  ${s.escaped ? `<rect x="918" y="18" width="120" height="488" fill="#fff7cf"/>
    <text x="978" y="270" text-anchor="middle" font-size="26" font-weight="900" fill="#b83a1e"
      transform="rotate(-90 978 270)">DAYLIGHT!</text>` : ''}
  </svg>`;
}
