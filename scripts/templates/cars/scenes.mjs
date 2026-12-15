// What you see through the windshield on each Car Make slide, and what is
// sitting on top of the dash. All original drawings: no logos or badges.
//
// A scene is { sky: [top, horizon], art, dash }.
//   art   SVG drawn in the windshield's own box: 1080 wide, y 0 is the
//         bottom edge of the name banner, the horizon is at y 110 and the
//         dash hides everything below about y 205.
//   dash  SVG in slide coordinates (1080x1920) for things resting on the
//         instrument hood, whose top edge is at about y 546.

const HZ = 110;

// The road ahead, running to a point on the horizon.
const road = (fill = '#4A4B55', line = '#F4D35E', vx = 486) => `
  <polygon points="${vx - 14},${HZ} ${vx + 14},${HZ} 930,240 60,240" fill="${fill}"/>
  <polygon points="${vx - 1.5},${HZ + 6} ${vx + 1.5},${HZ + 6} ${vx + 3},${HZ + 20} ${vx - 3},${HZ + 20}" fill="${line}"/>
  <polygon points="${vx - 4},${HZ + 32} ${vx + 4},${HZ + 32} ${vx + 7},${HZ + 58} ${vx - 7},${HZ + 58}" fill="${line}"/>
  <polygon points="${vx - 9},${HZ + 76} ${vx + 9},${HZ + 76} ${vx + 14},${HZ + 130} ${vx - 14},${HZ + 130}" fill="${line}"/>`;

const cloud = (x, y, s = 1, fill = '#fff', o = 0.9) => `<g transform="translate(${x},${y}) scale(${s})" fill="${fill}" opacity="${o}"><ellipse cx="0" cy="0" rx="44" ry="13"/><ellipse cx="-16" cy="-9" rx="20" ry="13"/><ellipse cx="14" cy="-12" rx="24" ry="16"/></g>`;

const pine = (x, y, h, fill) => `<polygon points="${x},${y - h} ${x + h * 0.3},${y - h * 0.45} ${x + h * 0.16},${y - h * 0.45} ${x + h * 0.36},${y} ${x - h * 0.36},${y} ${x - h * 0.16},${y - h * 0.45} ${x - h * 0.3},${y - h * 0.45}" fill="${fill}"/>`;

// The back of a small car a little way ahead.
const carRear = (x, y, s, body, { wing = false, lights = '#FF2B3A' } = {}) => `<g transform="translate(${x},${y}) scale(${s})">
  ${wing ? `<rect x="-52" y="-64" width="104" height="9" rx="3" fill="#111"/><rect x="-40" y="-56" width="6" height="18" fill="#111"/><rect x="34" y="-56" width="6" height="18" fill="#111"/>` : ''}
  <path d="M-34,-44 H34 L46,-14 H-46 Z" fill="${body}"/>
  <path d="M-29,-39 H29 L38,-16 H-38 Z" fill="#1B2330"/>
  <rect x="-52" y="-16" width="104" height="38" rx="8" fill="${body}"/>
  <rect x="-50" y="-9" width="26" height="10" rx="3" fill="${lights}"/><rect x="24" y="-9" width="26" height="10" rx="3" fill="${lights}"/>
  <rect x="-13" y="2" width="26" height="12" rx="2" fill="#F1F1F1"/>
  <rect x="-54" y="16" width="108" height="10" rx="4" fill="#15161A"/>
  <rect x="-48" y="22" width="18" height="14" rx="4" fill="#0B0B0D"/><rect x="30" y="22" width="18" height="14" rx="4" fill="#0B0B0D"/>
</g>`;

const duck = (x, y, s, fill) => `<g transform="translate(${x},${y}) scale(${s})">
  <ellipse cx="0" cy="-12" rx="22" ry="13" fill="${fill}"/>
  <path d="M-22,-14 q-10,-10 -2,-16 q6,8 12,10z" fill="${fill}"/>
  <circle cx="13" cy="-30" r="12" fill="${fill}"/>
  <path d="M22,-31 h13 q2,5 -4,7 h-9z" fill="#F2622E"/>
  <circle cx="16" cy="-33" r="2.6" fill="#16171A"/>
  <ellipse cx="-4" cy="-13" rx="9" ry="5" fill="rgba(255,255,255,0.35)"/>
</g>`;

const scenes = {
  // Sunset on an empty desert highway, mile 300,000.
  toyota: {
    sky: ['#F08A4B', '#FFE2A0'],
    art: `<circle cx="300" cy="${HZ}" r="50" fill="#FFF6CF"/><circle cx="300" cy="${HZ}" r="72" fill="#FFF6CF" opacity="0.3"/>
      <polygon points="20,110 50,86 130,86 160,110" fill="#C96F4C"/>
      <polygon points="560,110 584,58 664,58 678,78 724,78 742,110" fill="#B4533C"/>
      <polygon points="800,110 826,40 932,40 950,66 1020,66 1044,110" fill="#A44A36"/>
      <polygon points="826,40 932,40 950,66 880,66" fill="#C2603F"/>
      <rect x="0" y="${HZ}" width="1080" height="140" fill="#DDA367"/>
      <rect x="0" y="${HZ}" width="1080" height="10" fill="#C98952"/>
      ${road('#4B4A54')}
      <g fill="#3E6B48"><rect x="128" y="62" width="16" height="72" rx="8"/><path d="M128,104 h-18 a9,9 0 0 1 -9,-9 v-22 h12 v19 h15z"/><path d="M144,96 h16 a9,9 0 0 0 9,-9 v-18 h-12 v15 h-13z"/></g>
      <ellipse cx="136" cy="136" rx="34" ry="6" fill="#B97D49"/>
      <rect x="772" y="150" width="8" height="70" fill="#7A7D84"/>
      <rect x="706" y="96" width="140" height="64" rx="8" fill="#F7F7F2" stroke="#16171A" stroke-width="4"/>
      <text x="776" y="121" text-anchor="middle" font-family="'Chakra Petch',sans-serif" font-weight="700" font-size="20" fill="#16171A">MILE</text>
      <text x="776" y="150" text-anchor="middle" font-family="'Chakra Petch',sans-serif" font-weight="700" font-size="28" fill="#16171A">300,000</text>`,
    // A box of tissues, where it has sat since 2009.
    dash: `<g transform="translate(214,547)"><rect x="0" y="-38" width="104" height="38" rx="5" fill="#8FC1D9"/><rect x="0" y="-38" width="104" height="10" rx="5" fill="#B5DAEA"/><path d="M30,-38 q8,-34 22,-16 q10,-20 22,16z" fill="#fff"/><path d="M12,-18 h80" stroke="#6FA6C0" stroke-width="3"/></g>`,
  },

  // A late-night street, and a hatchback with a very tall wing ahead.
  honda: {
    sky: ['#0A0E2A', '#3A2F6B'],
    art: `<circle cx="860" cy="34" r="20" fill="#F5F0D8"/>
      <g fill="#fff" opacity="0.8"><circle cx="120" cy="20" r="2"/><circle cx="250" cy="48" r="1.6"/><circle cx="620" cy="16" r="2"/><circle cx="720" cy="52" r="1.6"/><circle cx="980" cy="70" r="2"/></g>
      <g fill="#161A3A"><rect x="0" y="40" width="120" height="70"/><rect x="120" y="66" width="90" height="44"/><rect x="210" y="24" width="110" height="86"/><rect x="640" y="50" width="120" height="60"/><rect x="760" y="74" width="110" height="36"/><rect x="870" y="30" width="130" height="80"/><rect x="1000" y="60" width="80" height="50"/></g>
      <g fill="#FFD76A"><rect x="18" y="54" width="14" height="10"/><rect x="56" y="54" width="14" height="10"/><rect x="56" y="80" width="14" height="10"/><rect x="226" y="40" width="14" height="10"/><rect x="262" y="40" width="14" height="10"/><rect x="226" y="66" width="14" height="10"/><rect x="290" y="84" width="14" height="10"/><rect x="660" y="64" width="14" height="10"/><rect x="720" y="84" width="14" height="10"/><rect x="890" y="46" width="14" height="10"/><rect x="950" y="46" width="14" height="10"/><rect x="920" y="74" width="14" height="10"/></g>
      <rect x="130" y="76" width="70" height="20" fill="#FF3355"/><rect x="772" y="82" width="86" height="16" fill="#3FD6E0"/>
      <rect x="0" y="${HZ}" width="1080" height="140" fill="#15172A"/>
      ${road('#23253A', '#E9E9F2')}
      <g><rect x="336" y="20" width="6" height="96" fill="#2A2E55"/><rect x="336" y="20" width="40" height="6" fill="#2A2E55"/><circle cx="378" cy="26" r="26" fill="#FFE9A8" opacity="0.25"/><circle cx="378" cy="26" r="9" fill="#FFF3C9"/></g>
      <g><rect x="630" y="20" width="6" height="96" fill="#2A2E55"/><rect x="596" y="20" width="40" height="6" fill="#2A2E55"/><circle cx="594" cy="26" r="26" fill="#FFE9A8" opacity="0.25"/><circle cx="594" cy="26" r="9" fill="#FFF3C9"/></g>
      <ellipse cx="486" cy="174" rx="96" ry="10" fill="#000" opacity="0.5"/>
      ${carRear(486, 136, 1.45, '#E9E9EC', { wing: true })}
      <circle cx="538" cy="168" r="13" fill="#9FA3AD"/><circle cx="538" cy="168" r="8" fill="#16171A"/>
      <ellipse cx="447" cy="126" rx="30" ry="10" fill="#FF2B3A" opacity="0.35"/><ellipse cx="525" cy="126" rx="30" ry="10" fill="#FF2B3A" opacity="0.35"/>
      <g fill="#FF7A1A"><polygon points="180,200 192,150 204,200"/><polygon points="800,206 813,154 826,206"/></g>
      <g fill="#fff"><rect x="186" y="172" width="12" height="7"/><rect x="807" y="176" width="12" height="7"/></g>`,
    // A boost gauge stuck on top of the dash.
    dash: `<g transform="translate(196,548)"><rect x="-8" y="-12" width="16" height="12" fill="#101115"/><circle cx="0" cy="-42" r="34" fill="#101115"/><circle cx="0" cy="-42" r="27" fill="#F4F4F0"/><path d="M-18,-30 A22,22 0 1 1 18,-30" fill="none" stroke="#16171A" stroke-width="3" stroke-dasharray="3 6"/><path d="M12,-34 A16,16 0 0 0 16,-48" fill="none" stroke="#FF3355" stroke-width="5"/><path d="M0,-42 L14,-56" stroke="#FF3355" stroke-width="4" stroke-linecap="round"/><circle cx="0" cy="-42" r="5" fill="#16171A"/></g>`,
  },

  // High up in a truck, looking down on the hardware store parking lot.
  ford: {
    sky: ['#4FA3EE', '#D3ECFF'],
    art: `${cloud(150, 40, 1.1)}${cloud(930, 28, 0.9)}
      <rect x="0" y="${HZ - 6}" width="1080" height="150" fill="#8C9097"/>
      <rect x="230" y="10" width="640" height="100" fill="#EDE7D8"/>
      <rect x="230" y="10" width="640" height="26" fill="#E8791D"/>
      <rect x="230" y="36" width="640" height="6" fill="#16171A" opacity="0.25"/>
      <rect x="424" y="-2" width="252" height="46" rx="4" fill="#16171A"/>
      <text x="550" y="33" text-anchor="middle" font-family="'Chakra Petch',sans-serif" font-weight="700" font-size="32" letter-spacing="4" fill="#fff">HARDWARE</text>
      <rect x="500" y="62" width="100" height="48" fill="#2B3F52"/><rect x="548" y="62" width="4" height="48" fill="#EDE7D8"/>
      <g fill="#C9B79A"><rect x="270" y="58" width="60" height="52"/><rect x="340" y="70" width="60" height="40"/><rect x="760" y="64" width="70" height="46"/></g>
      <g stroke="#B08D5B" stroke-width="3"><path d="M270,72 h60 M270,86 h60 M270,100 h60 M340,84 h60 M340,98 h60 M760,78 h70 M760,92 h70"/></g>
      <g stroke="#F4F4F4" stroke-width="5" opacity="0.9"><path d="M120,240 L250,122 M330,240 L390,122 M640,240 L590,122 M850,240 L730,122 M1060,240 L870,122"/></g>
      <rect x="92" y="6" width="6" height="112" fill="#5B5F66"/><rect x="74" y="2" width="42" height="10" rx="4" fill="#5B5F66"/>
      <rect x="978" y="6" width="6" height="112" fill="#5B5F66"/><rect x="960" y="2" width="42" height="10" rx="4" fill="#5B5F66"/>
      <g transform="translate(470,172)"><ellipse cx="0" cy="18" rx="92" ry="10" fill="#000" opacity="0.25"/><rect x="-80" y="-18" width="160" height="38" rx="14" fill="#D5152B"/><path d="M-56,-18 q6,-30 30,-30 h52 q24,0 30,30z" fill="#D5152B"/><path d="M-46,-20 q5,-22 24,-22 h44 q19,0 24,22z" fill="#22303E"/><rect x="-74" y="-8" width="22" height="9" rx="3" fill="#FF9AA5"/><rect x="52" y="-8" width="22" height="9" rx="3" fill="#FF9AA5"/></g>
      <g transform="translate(676,166) scale(0.8)"><rect x="-80" y="-18" width="160" height="38" rx="14" fill="#F2C230"/><path d="M-56,-18 q6,-30 30,-30 h52 q24,0 30,30z" fill="#F2C230"/><path d="M-46,-20 q5,-22 24,-22 h44 q19,0 24,22z" fill="#22303E"/></g>`,
    // A hard hat that has never seen a job site, and a large coffee.
    dash: `<g transform="translate(206,548)"><ellipse cx="0" cy="-6" rx="70" ry="9" fill="#E0A800"/><path d="M-52,-8 a52,46 0 0 1 104,0z" fill="#FFCB1F"/><path d="M-8,-52 h16 v44 h-16z" fill="#FFE27A"/><path d="M-34,-40 q-8,14 -8,32 M34,-40 q8,14 8,32" stroke="#E0A800" stroke-width="4" fill="none"/></g>
      <g transform="translate(770,548)"><path d="M-24,-70 h48 l-6,70 h-36z" fill="#F4F1EA"/><rect x="-28" y="-80" width="56" height="12" rx="5" fill="#16171A"/><path d="M-21,-44 h42 l-2,22 h-38z" fill="#8A5A34"/></g>`,
  },

  // A row of fast chargers under a solar canopy.
  tesla: {
    sky: ['#6EC1FF', '#EEF8FF'],
    art: `${cloud(900, 30, 1)}${cloud(90, 52, 0.8)}
      <path d="M0,110 q160,-46 360,-18 q200,-44 420,-6 q160,-30 300,24z" fill="#9BCB9A"/>
      <rect x="0" y="${HZ}" width="1080" height="140" fill="#C4C8CF"/>
      <rect x="0" y="${HZ}" width="1080" height="8" fill="#AEB3BB"/>
      <polygon points="150,14 930,14 960,36 120,36" fill="#1D2E57"/>
      <g stroke="#6F8FD6" stroke-width="2" opacity="0.9"><path d="M135,25 H945 M250,14 L236,36 M370,14 L362,36 M490,14 V36 M610,14 L618,36 M730,14 L744,36 M840,14 L860,36"/></g>
      <rect x="120" y="36" width="840" height="6" fill="#E9ECF1"/>
      <rect x="176" y="42" width="8" height="82" fill="#E9ECF1"/><rect x="896" y="42" width="8" height="82" fill="#E9ECF1"/>
      ${[270, 414, 558, 702, 846].map((x) => `<g transform="translate(${x},0)"><ellipse cx="0" cy="150" rx="26" ry="5" fill="#000" opacity="0.18"/><rect x="-17" y="56" width="34" height="94" rx="12" fill="#FDFDFD"/><rect x="-9" y="66" width="18" height="56" rx="7" fill="#E8344A"/><rect x="-5" y="76" width="10" height="16" rx="3" fill="#fff" opacity="0.85"/><path d="M17,84 q26,4 22,40 q-3,22 -20,16" fill="none" stroke="#16171A" stroke-width="5" stroke-linecap="round"/></g>`).join('')}
      <g stroke="#fff" stroke-width="5"><path d="M196,240 L250,156 M370,240 L384,156 M560,240 L540,156 M760,240 L684,156 M960,240 L828,156"/></g>
      <path d="M455,196 l22,-30 v20 h18 l-22,30 v-20z" fill="#3ED46B"/>`,
    // Nothing on the dash at all. That is the look.
    dash: '',
  },

  // A red rock trail, an arch, and no pavement anywhere.
  jeep: {
    sky: ['#2F9BEF', '#C5E8FF'],
    art: `${cloud(880, 34, 1)}
      <polygon points="0,110 0,58 90,58 120,84 210,84 236,110" fill="#B4532E"/>
      <path d="M560,112 V46 q0,-36 60,-40 h150 q64,4 64,44 v62 h-50 V72 q0,-26 -40,-26 h-98 q-36,0 -36,26 v40z" fill="#C4552D"/>
      <path d="M560,112 V46 q0,-36 60,-40 h40 q-52,6 -52,40 v66z" fill="#9E4123"/>
      <polygon points="880,110 904,62 1000,62 1024,88 1080,88 1080,110" fill="#A84A28"/>
      <rect x="0" y="${HZ}" width="1080" height="140" fill="#D98E57"/>
      <path d="M470,110 q-40,40 -210,130 h480 q-150,-80 -230,-130z" fill="#C27643"/>
      <path d="M476,116 q-36,44 -150,124 M500,116 q30,44 150,124" stroke="#8E5330" stroke-width="7" fill="none" stroke-linecap="round"/>
      <g fill="#8E4A2B"><ellipse cx="170" cy="170" rx="56" ry="26"/><ellipse cx="850" cy="184" rx="70" ry="30"/><ellipse cx="690" cy="136" rx="26" ry="12"/></g>
      <g fill="#B8633A"><ellipse cx="158" cy="162" rx="36" ry="13"/><ellipse cx="836" cy="174" rx="44" ry="14"/></g>
      <rect x="318" y="112" width="8" height="60" fill="#5A3A22"/>
      <rect x="270" y="74" width="104" height="48" rx="6" fill="#6B4426"/>
      <text x="322" y="96" text-anchor="middle" font-family="'Chakra Petch',sans-serif" font-weight="700" font-size="18" fill="#F4E9B8">PAVEMENT</text>
      <text x="322" y="115" text-anchor="middle" font-family="'Chakra Petch',sans-serif" font-weight="700" font-size="18" fill="#F4E9B8">ENDS</text>`,
    // The ducks. There are always more ducks.
    dash: `${duck(246, 548, 1.05, '#FFD21F')}${duck(336, 546, 0.9, '#FF7FB0')}${duck(420, 545, 1.1, '#5CC8FF')}${duck(516, 545, 0.92, '#FFD21F')}${duck(604, 546, 1.05, '#7BE08A')}${duck(700, 548, 0.9, '#FF9A3C')}${duck(782, 549, 1, '#C9A0FF')}`,
  },

  // First car at the trailhead: pines, snow on the peaks, dog in the next seat.
  subaru: {
    sky: ['#F4A988', '#FFEBD3'],
    art: `<circle cx="210" cy="78" r="30" fill="#FFF4D6"/>
      <polygon points="330,110 470,6 560,70 640,26 790,110" fill="#7F93B5"/>
      <polygon points="470,6 506,32 484,40 462,30 440,44 430,36" fill="#fff"/>
      <polygon points="640,26 672,44 650,52 628,44 612,52" fill="#fff"/>
      <polygon points="0,110 110,40 230,110" fill="#93A5C4"/><polygon points="780,110 920,30 1080,110" fill="#93A5C4"/>
      <polygon points="920,30 948,46 930,54 906,46 892,52" fill="#fff"/>
      <rect x="0" y="${HZ - 4}" width="1080" height="150" fill="#7C8F63"/>
      ${[30, 96, 160, 236, 300, 700, 770, 846, 920, 1000, 1060].map((x, i) => pine(x, 124 + (i % 3) * 6, 78 + (i % 4) * 14, i % 2 ? '#1F4A38' : '#2C5E45')).join('')}
      <path d="M440,110 q-30,60 -260,130 h620 q-220,-60 -270,-130z" fill="#B9AE98"/>
      <g fill="#9C917C"><circle cx="420" cy="170" r="4"/><circle cx="520" cy="150" r="3"/><circle cx="600" cy="200" r="5"/><circle cx="350" cy="214" r="4"/><circle cx="486" cy="206" r="3"/></g>
      <rect x="566" y="100" width="8" height="70" fill="#5E4024"/><rect x="668" y="100" width="8" height="70" fill="#5E4024"/>
      <rect x="548" y="78" width="146" height="52" rx="6" fill="#7A532E"/><rect x="554" y="84" width="134" height="40" rx="4" fill="none" stroke="#F3E3BF" stroke-width="2"/>
      <text x="621" y="113" text-anchor="middle" font-family="'Chakra Petch',sans-serif" font-weight="700" font-size="24" fill="#F3E3BF">TRAILHEAD</text>`,
    // The dog rides up front, and has been at the glass.
    dash: `<g fill="#fff" opacity="0.2"><ellipse cx="900" cy="430" rx="20" ry="13"/><ellipse cx="866" cy="462" rx="14" ry="9"/><ellipse cx="930" cy="474" rx="12" ry="8"/></g>
      <g transform="translate(998,566)"><path d="M-70,112 q-10,-162 40,-184 q44,-16 80,8 q30,24 32,176z" fill="#D9A24A"/><path d="M-66,22 q50,22 150,6 v20 q-90,18 -150,-6z" fill="#D5152B"/><circle cx="-30" cy="52" r="11" fill="#E7B02E"/><path d="M-40,-66 q-40,10 -44,70 q24,6 40,-22z" fill="#A9742C"/><path d="M-66,-30 q-44,-4 -62,20 q4,26 40,28 q30,0 36,-20z" fill="#E3B564"/><ellipse cx="-122" cy="-10" rx="13" ry="10" fill="#2A1C12"/><circle cx="-52" cy="-40" r="7" fill="#2A1C12"/><circle cx="-54" cy="-42" r="2.2" fill="#fff"/><path d="M-104,18 q10,26 26,6z" fill="#F0708A"/></g>`,
  },

  // The left lane, and somebody's bumper filling the whole windshield.
  bmw: {
    sky: ['#8FA9C0', '#E3ECF2'],
    art: `${cloud(140, 40, 1.2, '#fff', 0.7)}${cloud(940, 30, 1, '#fff', 0.7)}
      <rect x="0" y="${HZ}" width="1080" height="140" fill="#6B8F5E"/>
      <polygon points="330,110 640,110 1300,240 -220,240" fill="#55575F"/>
      <g fill="#F1F1F1"><polygon points="660,118 668,118 752,160 736,160"/><polygon points="790,180 812,180 930,240 896,240"/></g>
      <polygon points="330,110 336,110 -150,240 -190,240" fill="#F4D35E"/>
      <path d="M0,150 L324,100" stroke="#C9CDD3" stroke-width="7"/><g stroke="#8A8E96" stroke-width="5"><path d="M40,146 v26 M130,132 v22 M220,118 v18"/></g>
      <ellipse cx="486" cy="206" rx="300" ry="16" fill="#000" opacity="0.35"/>
      <path d="M318,74 L372,10 H600 L654,74 Z" fill="#2F6FD0"/>
      <path d="M338,72 L382,20 H590 L634,72 Z" fill="#1A2533"/>
      <path d="M352,66 L390,26 H470 L440,66 Z" fill="#33485F" opacity="0.7"/>
      <rect x="262" y="70" width="448" height="96" rx="22" fill="#2F6FD0"/>
      <rect x="262" y="70" width="448" height="16" rx="8" fill="#5B93E8"/>
      <rect x="276" y="88" width="126" height="30" rx="9" fill="#FF2B3A"/><rect x="570" y="88" width="126" height="30" rx="9" fill="#FF2B3A"/>
      <rect x="284" y="94" width="110" height="8" rx="4" fill="#FF9AA2"/><rect x="578" y="94" width="110" height="8" rx="4" fill="#FF9AA2"/>
      <ellipse cx="339" cy="103" rx="92" ry="34" fill="#FF2B3A" opacity="0.22"/><ellipse cx="633" cy="103" rx="92" ry="34" fill="#FF2B3A" opacity="0.22"/>
      <rect x="418" y="110" width="136" height="44" rx="5" fill="#F7F7F2" stroke="#16171A" stroke-width="3"/>
      <text x="486" y="142" text-anchor="middle" font-family="'Chakra Petch',sans-serif" font-weight="700" font-size="27" fill="#16171A">2 CLOSE</text>
      <rect x="250" y="160" width="472" height="30" rx="12" fill="#17181C"/>
      <rect x="300" y="182" width="56" height="16" rx="6" fill="#8D9097"/><rect x="616" y="182" width="56" height="16" rx="6" fill="#8D9097"/>
      <rect x="276" y="186" width="70" height="40" rx="10" fill="#0B0B0D"/><rect x="626" y="186" width="70" height="40" rx="10" fill="#0B0B0D"/>`,
    // A radar detector, front and center.
    dash: `<g transform="translate(700,548)"><rect x="0" y="-34" width="118" height="34" rx="8" fill="#101115"/><rect x="8" y="-27" width="62" height="18" rx="3" fill="#0A2A12"/><text x="39" y="-13" text-anchor="middle" font-family="'Chakra Petch',sans-serif" font-weight="700" font-size="15" fill="#4BFF7A">CLEAR</text><circle cx="84" cy="-18" r="5" fill="#4BFF7A"/><circle cx="102" cy="-18" r="5" fill="#FF5A2A"/></g>`,
  },

  // Golden hour on a county road: a barn, a windmill, hay in the field.
  chevrolet: {
    sky: ['#F59A45', '#FFE9AE'],
    art: `<circle cx="486" cy="${HZ}" r="46" fill="#FFF7D4"/><circle cx="486" cy="${HZ}" r="74" fill="#FFF7D4" opacity="0.3"/>
      <path d="M0,110 q200,-34 420,-6 q260,-30 660,6z" fill="#C79A3B"/>
      <rect x="0" y="${HZ}" width="1080" height="140" fill="#E2B64B"/>
      <g stroke="#C4962F" stroke-width="3"><path d="M0,132 H1080 M0,160 H1080 M0,196 H1080"/></g>
      <polygon points="466,110 506,110 760,240 220,240" fill="#B98C5A"/>
      <path d="M480,116 q-40,60 -150,124 M494,116 q40,60 150,124" stroke="#9A7045" stroke-width="6" fill="none"/>
      <g><rect x="700" y="46" width="150" height="72" fill="#B3261E"/><polygon points="690,48 775,2 860,48" fill="#8E1B16"/><polygon points="700,48 775,10 850,48" fill="#B3261E"/><rect x="752" y="74" width="46" height="44" fill="#7A1712"/><path d="M752,74 l46,44 M798,74 l-46,44 M752,74 h46 v44 h-46z" stroke="#F6EFE2" stroke-width="3" fill="none"/><rect x="764" y="26" width="22" height="18" fill="#F6EFE2"/></g>
      <g><rect x="868" y="24" width="44" height="94" fill="#D9DCE1"/><path d="M868,24 a22,18 0 0 1 44,0z" fill="#AEB3BB"/><path d="M868,50 h44 M868,76 h44" stroke="#AEB3BB" stroke-width="3"/></g>
      <g stroke="#5B4630" stroke-width="4" fill="none"><path d="M196,118 L210,34 L224,118 M200,96 h20 M204,70 h12"/></g>
      <g transform="translate(210,32)" fill="#5B4630">${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<polygon points="-5,-28 5,-28 2,-4 -2,-4" transform="rotate(${a})"/>`).join('')}<circle r="5"/><polygon points="0,-3 34,-10 34,10 0,3"/></g>
      <g><ellipse cx="96" cy="166" rx="40" ry="34" fill="#D9A93F"/><ellipse cx="96" cy="166" rx="26" ry="22" fill="none" stroke="#B5852A" stroke-width="3"/><ellipse cx="96" cy="166" rx="10" ry="8" fill="#B5852A"/></g>
      <g><ellipse cx="940" cy="176" rx="46" ry="38" fill="#D9A93F"/><ellipse cx="940" cy="176" rx="30" ry="25" fill="none" stroke="#B5852A" stroke-width="3"/><ellipse cx="940" cy="176" rx="12" ry="10" fill="#B5852A"/></g>
      <g fill="#6B4E32"><rect x="330" y="124" width="6" height="26"/><rect x="262" y="144" width="7" height="34"/><rect x="170" y="174" width="9" height="46"/><rect x="636" y="124" width="6" height="26"/><rect x="704" y="144" width="7" height="34"/></g>
      <g stroke="#6B4E32" stroke-width="3" fill="none"><path d="M333,132 L265,154 L174,190 M639,132 L707,154 L800,190"/></g>`,
    // A cowboy hat rides on the dash.
    dash: `<g transform="translate(232,549)"><ellipse cx="0" cy="-8" rx="92" ry="13" fill="#B88A55"/><path d="M-90,-10 q10,-14 30,-10 M90,-10 q-10,-14 -30,-10" stroke="#8E6638" stroke-width="5" fill="none"/><path d="M-48,-12 q-6,-52 22,-56 q12,10 26,10 q14,0 26,-10 q28,4 22,56z" fill="#C89A63"/><path d="M-49,-22 h98 v10 h-98z" fill="#4A2F1A"/><circle cx="0" cy="-17" r="5" fill="#E3B23C"/></g>`,
  },

  // Dusk, a gas station, and what is left of the rear tires.
  dodge: {
    sky: ['#2A1650', '#F27A4A'],
    art: `<g fill="#fff" opacity="0.7"><circle cx="90" cy="16" r="2"/><circle cx="300" cy="30" r="1.6"/><circle cx="520" cy="12" r="2"/></g>
      <g fill="#2B1A3F"><rect x="0" y="70" width="140" height="40"/><rect x="140" y="84" width="120" height="26"/><rect x="400" y="80" width="150" height="30"/></g>
      <rect x="0" y="${HZ}" width="1080" height="140" fill="#2B2A33"/>
      <polygon points="-200,240 300,110 700,110 1280,240" fill="#3A3944"/>
      <g fill="#F4F4F4" opacity="0.8"><polygon points="484,118 490,118 492,136 482,136"/><polygon points="480,152 494,152 498,186 476,186"/></g>
      <rect x="640" y="16" width="400" height="26" fill="#F4F4F0"/><rect x="640" y="36" width="400" height="8" fill="#E5252A"/>
      <rect x="640" y="42" width="400" height="5" fill="#FFF3B0"/>
      <polygon points="650,47 1030,47 1060,118 620,118" fill="#FFF3B0" opacity="0.16"/>
      <rect x="676" y="44" width="10" height="80" fill="#C9CCD2"/><rect x="996" y="44" width="10" height="80" fill="#C9CCD2"/>
      ${[760, 880].map((x) => `<g transform="translate(${x},0)"><rect x="-20" y="64" width="40" height="64" rx="5" fill="#E9E9EC"/><rect x="-14" y="70" width="28" height="18" fill="#17181C"/><rect x="-14" y="94" width="28" height="8" fill="#E5252A"/><path d="M20,78 q22,6 16,44" stroke="#17181C" stroke-width="4" fill="none"/><rect x="-26" y="126" width="52" height="8" fill="#8D9097"/></g>`).join('')}
      <rect x="590" y="30" width="8" height="96" fill="#8D9097"/><rect x="552" y="-4" width="84" height="62" rx="5" fill="#17181C" stroke="#F4F4F0" stroke-width="3"/>
      <text x="594" y="22" text-anchor="middle" font-family="'Chakra Petch',sans-serif" font-weight="700" font-size="17" fill="#F4F4F0">PREMIUM</text>
      <text x="594" y="48" text-anchor="middle" font-family="'Chakra Petch',sans-serif" font-weight="700" font-size="26" fill="#FF4A3D">6.99</text>
      <path d="M430,240 q-60,-50 10,-74 q80,-22 20,-50" stroke="#0B0B0D" stroke-width="16" fill="none" stroke-linecap="round"/>
      <path d="M520,240 q-60,-50 10,-74 q80,-22 20,-50" stroke="#0B0B0D" stroke-width="16" fill="none" stroke-linecap="round"/>
      <g fill="#EDEAF2"><circle cx="110" cy="170" r="54" opacity="0.92"/><circle cx="196" cy="140" r="48" opacity="0.88"/><circle cx="284" cy="170" r="50" opacity="0.9"/><circle cx="150" cy="104" r="36" opacity="0.7"/><circle cx="250" cy="88" r="28" opacity="0.55"/><circle cx="360" cy="190" r="36" opacity="0.8"/><circle cx="40" cy="130" r="34" opacity="0.7"/><circle cx="330" cy="120" r="22" opacity="0.5"/></g>
      <g fill="#CFC8DC" opacity="0.7"><circle cx="130" cy="186" r="30"/><circle cx="270" cy="186" r="28"/><circle cx="200" cy="160" r="22"/></g>`,
    // Fuzzy dice, off the mirror for once.
    dash: `<g transform="translate(730,548)"><g transform="rotate(-10)"><rect x="0" y="-50" width="50" height="50" rx="9" fill="#F4F4F0"/><g fill="#17181C"><circle cx="13" cy="-37" r="5"/><circle cx="25" cy="-25" r="5"/><circle cx="37" cy="-13" r="5"/></g></g><g transform="translate(56,0) rotate(8)"><rect x="0" y="-50" width="50" height="50" rx="9" fill="#F4F4F0"/><g fill="#17181C"><circle cx="13" cy="-37" r="5"/><circle cx="37" cy="-37" r="5"/><circle cx="13" cy="-13" r="5"/><circle cx="37" cy="-13" r="5"/><circle cx="25" cy="-25" r="5"/></g></g></g>`,
  },

  // Splitting two cars past a 55 sign, through a cracked windshield.
  nissan: {
    sky: ['#55668C', '#F4B58A'],
    art: `<g fill="#3B4560"><rect x="0" y="76" width="200" height="34"/><rect x="200" y="60" width="90" height="50"/><rect x="700" y="70" width="120" height="40"/><rect x="900" y="56" width="180" height="54"/></g>
      <rect x="0" y="${HZ}" width="1080" height="140" fill="#4A4C57"/>
      <polygon points="380,110 592,110 1500,240 -420,240" fill="#3B3D47"/>
      <g fill="#F1F1F1" opacity="0.85"><polygon points="438,116 442,116 430,140 422,140"/><polygon points="408,160 418,160 384,214 366,214"/><polygon points="530,116 534,116 550,140 542,140"/><polygon points="558,160 568,160 606,214 588,214"/></g>
      <ellipse cx="270" cy="196" rx="110" ry="10" fill="#000" opacity="0.3"/><ellipse cx="716" cy="190" rx="100" ry="10" fill="#000" opacity="0.3"/>
      ${carRear(270, 156, 1.5, '#3F8F6B')}${carRear(716, 152, 1.4, '#C9CCD2')}
      <g stroke="#fff" stroke-width="4" opacity="0.6" stroke-linecap="round"><path d="M450,180 l-22,50 M486,170 v66 M522,180 l22,50 M150,120 l-60,22 M130,96 l-80,14 M900,120 l70,24 M930,96 l90,16"/></g>
      <rect x="900" y="110" width="8" height="90" fill="#8D9097"/>
      <rect x="856" y="24" width="96" height="112" rx="8" fill="#F7F7F2" stroke="#16171A" stroke-width="4"/>
      <text x="904" y="50" text-anchor="middle" font-family="'Chakra Petch',sans-serif" font-weight="700" font-size="17" fill="#16171A">SPEED</text>
      <text x="904" y="69" text-anchor="middle" font-family="'Chakra Petch',sans-serif" font-weight="700" font-size="17" fill="#16171A">LIMIT</text>
      <text x="904" y="122" text-anchor="middle" font-family="'Chakra Petch',sans-serif" font-weight="700" font-size="54" fill="#16171A">55</text>
      <g stroke="#fff" fill="none" stroke-linejoin="round" stroke-linecap="round"><path d="M70,236 L170,168 L236,176 L330,96 L420,116 L486,54 L560,82 L640,20" stroke-width="3.5" opacity="0.95"/><path d="M486,54 l-44,-36 M486,54 l20,-48 M486,54 l64,-10 M486,54 l-70,6 M486,54 l-10,56 M486,54 l52,44 M330,96 l-30,-44 M236,176 l14,40 M560,82 l30,44" stroke-width="2.5" opacity="0.8"/><path d="M462,34 l22,-10 l28,10 l10,24 l-16,22 l-28,4 l-20,-16z M448,58 l-10,-30 l30,-22" stroke-width="1.8" opacity="0.7"/></g>`,
    // Duct tape holding the dash together, and a very old temporary tag.
    dash: `<g transform="translate(486,538)"><rect x="-70" y="-10" width="140" height="22" fill="#A9ADB5" transform="rotate(-16)"/><rect x="-70" y="-10" width="140" height="22" fill="#BFC3CA" transform="rotate(14)"/><path d="M-60,-6 l120,30" stroke="#9A9EA6" stroke-width="2" opacity="0.6"/></g>
      <g transform="translate(770,549) rotate(-5)"><rect x="0" y="-58" width="150" height="58" rx="3" fill="#F7F4EA"/><text x="75" y="-36" text-anchor="middle" font-family="'Chakra Petch',sans-serif" font-weight="700" font-size="16" fill="#16171A">TEMP TAG</text><text x="75" y="-10" text-anchor="middle" font-family="'Chakra Petch',sans-serif" font-weight="700" font-size="24" fill="#E5252A">EXP 2022</text></g>`,
  },
};

export const scene = (key) => scenes[key] ?? { sky: ['#2B3A67', '#C9D6EA'], art: '', dash: '' };
