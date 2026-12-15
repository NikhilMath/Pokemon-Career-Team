// Slide designs for the Car Make series: "Your Pokémon team based on the
// car you drive". Every make's slide is the view from its driver's seat:
//
//   the make's name on a banner across the top of the windshield
//   a scene through the glass, and something sitting on the dash
//   the team as six gauges in the instrument cluster (the legendary or
//   mythical has the gold bezel and a "Limited edition" plate)
//   a trip computer with the make's joke, its warning lights and the
//   comment ask, then the top of the steering wheel
//
// A make sets its banner color (`bg`), the banner's lettering (`ink`), the
// gauge lighting (`glow`), the dashboard's color (`dash`) and its `scene`
// (a drawing in cars/scenes.mjs). A team member in the part files is
// [name, [types], reason] plus `true` for the limited edition.
//
// The cover is a speedometer with the mascot in the middle and the part
// number on an odometer; the closing slide's follow line is an engine
// start button. Like every series, the cover, closing slide and caption
// never say which makes are in a part. All artwork is original: no logos.

import { spriteSlug } from '../slides-data.mjs';
import { esc, slidePage, fontLink } from './common.mjs';
import { scene } from './cars/scenes.mjs';

// Racing Sans One for names, Chakra Petch for the readouts and reasons.
const FONTS = fontLink('Racing+Sans+One') + fontLink('Chakra+Petch:wght@600;700');

const img = (name, cover = false) => `<img src="../../sprites/${cover ? 'cover-' : ''}${spriteSlug(name)}.png" alt="${esc(name)}" onerror="this.parentElement.classList.add('missing');this.remove()">`;

// Long names shrink to stay on one line: the largest size at which `text`
// fits in `width` pixels of capitals `em` wide. The stylesheet caps it.
const fit = (text, width, em = 0.6) => `class="fit" style="--fit:${Math.floor(width / (text.length * em))}px"`;

const pt = (cx, cy, r, deg) => [cx + r * Math.cos(deg * Math.PI / 180), cy + r * Math.sin(deg * Math.PI / 180)].map((v) => v.toFixed(1)).join(',');
const arc = (cx, cy, r, a0, a1) => `M${pt(cx, cy, r, a0)} A${r},${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${pt(cx, cy, r, a1)}`;

// Gradients every drawing shares (ids are per page, and a page is a slide).
const DEFS = `<linearGradient id="chrome" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F7F8FA"/><stop offset="0.35" stop-color="#8E929B"/><stop offset="0.6" stop-color="#2C2E35"/><stop offset="1" stop-color="#B4B8C0"/></linearGradient>
  <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFF3B8"/><stop offset="0.35" stop-color="#E7B02E"/><stop offset="0.62" stop-color="#8A5A0C"/><stop offset="1" stop-color="#FFD866"/></linearGradient>
  <radialGradient id="face" cx="0.5" cy="0.42" r="0.6"><stop offset="0" stop-color="#3A3E4B"/><stop offset="0.7" stop-color="#171922"/><stop offset="1" stop-color="#07080B"/></radialGradient>`;

// How far round each of the six dials' needles sits, so they don't match.
const LEVELS = [0.58, 0.74, 0.42, 0.82, 0.5, 0.94];

// One dial, 232 across: a bezel, a dark face, ticks through 270 degrees, a
// red zone at the top end, and a lit sweep up to a pointer. The Pokémon
// goes on top, so everything drawn hugs the rim.
const dial = (i, legend) => {
  const end = 135 + 270 * LEVELS[i % LEVELS.length];
  return `<svg viewBox="0 0 232 232" xmlns="http://www.w3.org/2000/svg">
      <circle cx="116" cy="116" r="115" fill="url(#${legend ? 'gold' : 'chrome'})"/>
      <circle cx="116" cy="116" r="106" fill="#050608"/>
      <circle cx="116" cy="116" r="103" fill="url(#face)"/>
      <path d="${arc(116, 116, 92, 135, 405.6)}" class="tick" stroke-width="9" stroke-dasharray="2 8.84"/>
      <path d="${arc(116, 116, 90, 135, 406)}" class="tick" stroke-width="15" stroke-dasharray="4 50.19"/>
      <path d="${arc(116, 116, 100, 351, 405)}" class="red" stroke-width="5"/>
      <path d="${arc(116, 116, 100, 135, end)}" class="sweep" stroke-width="5"/>
      <polygon points="${pt(116, 116, 80, end)} ${pt(116, 116, 100, end - 5)} ${pt(116, 116, 100, end + 5)}" class="needle"/>
    </svg>`;
};

const pod = ([name, , why, legend], i) => `    <div class="pod${legend ? ' legend' : ''}">
      <div class="gauge">
        ${dial(i, legend)}
        ${img(name)}
${legend ? '        <span class="plate">Limited edition</span>\n' : ''}      </div>
      <h3 ${fit(name, 246, 0.62)}>${esc(name)}</h3>
      <p class="why">${esc(why)}</p>
    </div>`;

// The warning lights, drawn 48 across. A part lists the ones that are on.
const LIGHTS = {
  engine: ['amber', '<path d="M12,20 h6 v-5 h12 v5 h6 l5,6 v10 h-5 v4 H18 l-6,-6z M4,24 v10 M4,29 h8 M18,11 h12" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>'],
  oil: ['red', '<path d="M8,22 h8 l4,-4 h10 v6 l12,-6 -9,16 H14 v-8z M5,18 l6,4 M24,18 v-5 M20,13 h8" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/><circle cx="43" cy="30" r="2.6" fill="currentColor"/>'],
  battery: ['red', '<rect x="6" y="16" width="36" height="22" rx="3" fill="none" stroke="currentColor" stroke-width="3.4"/><path d="M12,16 v-5 h6 v5 M30,16 v-5 h6 v5 M12,27 h8 M28,27 h8 M32,23 v8" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>'],
  tire: ['amber', '<path d="M14,10 q-9,12 -2,24 h24 q7,-12 -2,-24 M11,39 h26" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M24,13 v11" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><circle cx="24" cy="30" r="2.4" fill="currentColor"/>'],
  fuel: ['amber', '<path d="M10,40 V11 h18 v29 M7,40 h24 M28,22 h5 v12 a3,3 0 0 0 6,0 V18 l-5,-6" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/><rect x="14" y="15" width="10" height="8" fill="currentColor"/>'],
};
const lights = (on = []) => `<div class="lights">${Object.entries(LIGHTS).map(([k, [tone, d]]) => `<svg class="${on.includes(k) ? `on ${tone}` : 'off'}" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">${d}</svg>`).join('')}</div>`;

// The top of the steering wheel and its hub, along the bottom of a slide.
const wheel = `<g class="wheel">
    <circle cx="486" cy="2290" r="700" fill="none" stroke="#0B0C10" stroke-width="104"/>
    <circle cx="486" cy="2290" r="700" fill="none" stroke="#1D1F27" stroke-width="88"/>
    <circle cx="486" cy="2290" r="728" fill="none" stroke="#3A3D49" stroke-width="5"/>
    <circle cx="486" cy="2290" r="676" class="thread" fill="none" stroke-width="4" stroke-dasharray="14 10"/>
    <path d="M-20,1800 H300 V1920 H-20z M672,1800 H1100 V1920 H672z" fill="#1D1F27"/>
    <path d="M236,1920 V1836 q0,-70 70,-70 h360 q70,0 70,70 v84z" fill="#14151B" stroke="#3A3D49" stroke-width="4"/>
    <rect x="396" y="1806" width="180" height="76" rx="38" fill="url(#chrome)"/><rect x="404" y="1814" width="164" height="60" rx="30" fill="#14151B"/>
    <g fill="#2B2E38" stroke="#4A4E5B" stroke-width="3"><rect x="70" y="1826" width="52" height="40" rx="12"/><rect x="134" y="1826" width="52" height="40" rx="12"/><rect x="786" y="1826" width="52" height="40" rx="12"/><rect x="850" y="1826" width="52" height="40" rx="12"/></g>
    <g class="lit"><circle cx="96" cy="1846" r="7"/><circle cx="876" cy="1846" r="7"/></g>
  </g>`;

// Everything behind a make's slide, drawn edge to edge in one picture: the
// sky and the scene through the windshield, the name banner's tint, the
// roof, pillars and mirror, the dash and instrument hood, a vent, what
// sits on the dash, and the steering wheel.
const cabin = (it) => {
  const sc = scene(it.scene);
  return `<svg class="bleed cab" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg">
  <defs>
  ${DEFS}
  <linearGradient id="sky" gradientUnits="userSpaceOnUse" x1="0" y1="60" x2="0" y2="450"><stop offset="0" stop-color="${sc.sky[0]}"/><stop offset="1" stop-color="${sc.sky[1]}"/></linearGradient>
  <linearGradient id="shade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.55"/></linearGradient>
  <linearGradient id="mirror" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#DDE6EE"/><stop offset="0.5" stop-color="#8FA3B5"/><stop offset="1" stop-color="#4C5C6C"/></linearGradient>
  <clipPath id="glass"><rect x="0" y="-340" width="1080" height="560"/></clipPath>
  </defs>
  <rect width="1080" height="620" fill="url(#sky)"/>
  <g transform="translate(0,340)" clip-path="url(#glass)">${sc.art}</g>
  <polygon points="760,340 860,340 720,600 620,600" fill="#fff" opacity="0.07"/><polygon points="890,340 920,340 780,600 750,600" fill="#fff" opacity="0.07"/>
  <rect class="strip" x="0" y="132" width="1080" height="208"/>
  <rect class="pin" x="0" y="326" width="1080" height="5"/>
  <g class="stripes"><polygon points="930,132 962,132 902,340 870,340"/><polygon points="984,132 1002,132 942,340 924,340"/><polygon points="1024,132 1034,132 974,340 964,340"/></g>
  <path d="M0,0 H1080 V74 Q540,128 0,74 Z" fill="#0C0D11"/>
  <polygon points="0,0 78,0 0,640" fill="#0C0D11"/><polygon points="1080,0 1002,0 1080,640" fill="#0C0D11"/>
  <rect x="468" y="0" width="36" height="62" fill="#191B22"/>
  <rect x="346" y="40" width="280" height="96" rx="26" fill="#0C0D11"/><rect x="356" y="48" width="260" height="78" rx="20" fill="url(#mirror)"/>
  <polygon points="420,48 480,48 440,126 380,126" fill="#fff" opacity="0.25"/>
  <path class="c-dash" d="M0,590 Q540,538 1080,590 V1920 H0 Z"/>
  <path class="c-lip" d="M0,590 Q540,538 1080,590 V606 Q540,554 0,606 Z"/>
  <rect x="0" y="600" width="1080" height="1320" fill="url(#shade)"/>
  <path class="thread" d="M0,626 Q540,574 1080,626" fill="none" stroke-width="3" stroke-dasharray="12 9"/>
  <g class="vent"><rect x="946" y="668" width="124" height="208" rx="22" fill="#0B0C10" stroke="#3A3D49" stroke-width="4"/>${[0, 1, 2, 3, 4, 5].map((k) => `<rect x="958" y="${686 + k * 30}" width="100" height="16" rx="6" fill="#23252E"/>`).join('')}<rect x="1000" y="676" width="14" height="192" rx="6" fill="#3A3D49"/>
    <circle cx="1008" cy="960" r="44" fill="url(#chrome)"/><circle cx="1008" cy="960" r="35" fill="#14151B"/><polygon points="1008,940 1026,972 990,972" fill="none" stroke="#FF3B30" stroke-width="5" stroke-linejoin="round"/>
    <rect x="950" y="1050" width="116" height="150" rx="20" fill="#0B0C10" stroke="#3A3D49" stroke-width="4"/><circle cx="1008" cy="1100" r="26" fill="#23252E" stroke="#4A4E5B" stroke-width="3"/><path class="lit-line" d="M1008,1078 v16" stroke-width="5" stroke-linecap="round"/><rect x="972" y="1146" width="72" height="30" rx="8" fill="#23252E"/></g>
  <path d="M40,606 Q40,558 96,554 Q486,528 876,554 Q932,558 932,606 V1498 Q932,1544 886,1544 H86 Q40,1544 40,1498 Z" fill="#0A0B0E" stroke="#2D3039" stroke-width="4"/>
  <path d="M96,554 Q486,528 876,554" fill="none" stroke="#fff" stroke-opacity="0.22" stroke-width="3"/>
  <rect x="56" y="566" width="860" height="966" rx="34" fill="#040506"/>
  ${sc.dash}
  ${wheel}
</svg>`;
};

export const itemSlide = (part, it) => {
  for (const [name, , why] of it.team) if (!why) throw new Error(`${it.label}: ${name} needs a reason (the third item in its team entry)`);
  const [label, value, note] = it.trip;
  return slidePage(`Your Pokémon team if you drive a ${it.label}`, `<main class="slide seat" style="--strip:${esc(it.bg)};--ink:${esc(it.ink)};--glow:${esc(it.glow)};--dash:${esc(it.dash)}">
  ${cabin(it)}
  <header class="banner">
    <p class="kicker">Your Pokémon team if you drive a…</p>
    <h1 ${fit(it.label, 810)}>${esc(it.label)}</h1>
  </header>
  <section class="cluster">
${it.team.map(pod).join('\n')}
  </section>
  <section class="trip">
    <div class="read">
      <p class="label">${esc(label)}</p>
      <p class="value">${esc(value)}</p>
    </div>
    <div class="side">
      ${lights(it.lights)}
      <p class="note">${esc(note)}</p>
    </div>
    <p class="ask">${esc(part.cta ?? `Comment your car for Part ${part.n + 1}`)}</p>
  </section>
</main>`, FONTS);
};

// Behind the cover and the closing slide: a garage at night, strip lights
// overhead, streaks of speed down the sides and the road out at the bottom.
const night = `<svg class="bleed cab" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg">
  <defs>${DEFS}
  <linearGradient id="beam" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#FFE9A8" stop-opacity="0.5"/><stop offset="1" stop-color="#FFE9A8" stop-opacity="0"/></linearGradient>
  <radialGradient id="lamp" cx="0.5" cy="0" r="1"><stop offset="0" stop-color="#9FD0FF" stop-opacity="0.45"/><stop offset="1" stop-color="#9FD0FF" stop-opacity="0"/></radialGradient>
  </defs>
  <rect x="0" y="0" width="1080" height="700" fill="url(#lamp)"/>
  <g fill="#DDF0FF"><polygon points="130,26 950,26 930,46 150,46"/><polygon points="250,86 830,86 816,100 264,100"/><polygon points="330,128 750,128 740,138 340,138"/></g>
  <g fill="#DDF0FF" opacity="0.22"><polygon points="90,14 990,14 960,60 120,60"/><polygon points="226,78 854,78 836,108 244,108"/></g>
  <g stroke="#2A3050" stroke-width="5"><path d="M0,66 H1080 M0,116 H1080 M0,150 H1080"/></g>
  <g class="streak" stroke-linecap="round">
    <path d="M-20,330 H52 M-20,420 H30 M-20,560 H60 M-20,700 H40 M-20,930 H56 M-20,1120 H36 M-20,1290 H58" stroke-width="8"/>
    <path d="M916,250 H1100 M960,360 H1100 M930,470 H1100 M990,610 H1100 M940,760 H1100 M972,900 H1100 M924,1060 H1100 M980,1210 H1100 M944,1380 H1100" stroke-width="8"/>
    <path d="M940,300 H1100 M1000,520 H1100 M960,690 H1100 M1010,980 H1100 M950,1140 H1100 M1000,1310 H1100" stroke-width="3" opacity="0.6"/>
  </g>
  <polygon points="420,1530 552,1530 1500,1920 -420,1920" fill="#1B1D27"/>
  <polygon points="200,1920 420,1530 552,1530 780,1920" fill="url(#beam)" opacity="0.5"/>
  <g fill="#F4F4F4"><polygon points="420,1530 426,1530 -300,1920 -400,1920"/><polygon points="546,1530 552,1530 1480,1920 1380,1920"/></g>
  <g class="lane"><polygon points="483,1546 489,1546 492,1580 480,1580"/><polygon points="478,1610 494,1610 500,1680 472,1680"/><polygon points="468,1730 504,1730 516,1860 456,1860"/><polygon points="452,1900 520,1900 524,1920 448,1920"/></g>
</svg>`;

// The part number on an odometer: black drums, the last one white.
const odometer = (n) => `<p class="odo"><span class="word">Part</span>${String(n).padStart(3, '0').split('').map((d) => `<b>${d}</b>`).join('')}</p>`;

// The cover's speedometer, 828 across: ticks and numbers round the top,
// a red zone, and the needle buried at the far end.
const speedo = () => {
  const [cx, cy, r] = [414, 380, 372];
  const a = (k) => 174 + 192 * k;
  let ticks = '';
  for (let k = 0; k <= 40; k++) {
    const big = k % 4 === 0;
    ticks += `<path d="M${pt(cx, cy, r - 10, a(k / 40))} L${pt(cx, cy, r - (big ? 52 : 30), a(k / 40))}" stroke="${k >= 34 ? '#FF3B30' : '#fff'}" stroke-width="${big ? 9 : 4}" stroke-linecap="round"/>`;
    if (big) {
      const [x, y] = pt(cx, cy, r - 86, a(k / 40)).split(',');
      ticks += `<text x="${x}" y="${Number(y) + 14}" text-anchor="middle" class="num" fill="${k >= 34 ? '#FF3B30' : '#fff'}">${k * 5}</text>`;
    }
  }
  return `<svg class="speedo" viewBox="0 0 828 470" xmlns="http://www.w3.org/2000/svg">
    <path d="M${cx - r},${cy + 62} V${cy} A${r},${r} 0 0 1 ${cx + r},${cy} V${cy + 62} Z" fill="#0B0D15"/>
    <path d="M${cx - r},${cy + 62} V${cy} A${r},${r} 0 0 1 ${cx + r},${cy} V${cy + 62}" fill="none" stroke="url(#chrome)" stroke-width="12"/>
    <path d="${arc(cx, cy, r - 12, a(0.85), a(1))}" fill="none" stroke="#FF3B30" stroke-width="8"/>
    ${ticks}
    <polygon points="${pt(cx, cy, r - 16, a(0.97))} ${pt(cx, cy, 30, a(0.97) + 90)} ${pt(cx, cy, 30, a(0.97) - 90)}" class="pointer"/>
    <rect x="0" y="${cy + 62}" width="828" height="30" fill="#07080D"/>
  </svg>`;
};

export const coverSlide = (part) => {
  const c = part.cover;
  const [a, b, big, d] = c.lines;
  return slidePage(`${part.title} (cover)`, `<main class="slide cover">
  ${night}
  ${odometer(part.n)}
  <h1><span class="sm">${esc(a)}</span><span class="sm">${esc(b)}</span><span class="big">${esc(big)}</span><span class="md">${esc(d)}</span></h1>
  <div class="dialbox">
    ${speedo()}
    ${img(c.pokemon, true)}
  </div>
  <div class="lcd">
    <p class="hook">${esc(c.hook)}</p>
    <p class="askline">${esc(c.ask)}</p>
  </div>
</main>`, FONTS);
};

// The closing slide: the question, what to comment, and the follow line as
// an engine start button beside the cover's mascot.
export const closingSlide = (part) => {
  const c = part.closing;
  const words = c.headline.split(' ');
  const tail = words.splice(-2).join(' ');
  const [first, ...rest] = (c.follow ?? `Follow for Part ${part.n + 1}`).split(' ');
  return slidePage(c.headline, `<main class="slide closing">
  ${night}
  ${odometer(part.n)}
  <h1>${esc(words.join(' '))} <em>${esc(tail)}</em></h1>
  <p class="sub">${esc(c.sub)}</p>
  <div class="row">
    <div class="start">
      <svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
        <circle cx="200" cy="200" r="198" fill="url(#chrome)"/><circle cx="200" cy="200" r="176" fill="#07080D"/>
        <circle cx="200" cy="200" r="164" fill="none" class="ring" stroke-width="10"/>
        <circle cx="200" cy="200" r="150" fill="url(#face)"/>
        <rect x="170" y="84" width="60" height="12" rx="6" class="led"/>
      </svg>
      <p><b>${esc(first)}</b><span>${esc(rest.join(' '))}</span></p>
    </div>
    <div class="hero">${img(c.pokemon ?? part.cover.pokemon, true)}</div>
  </div>
  <div class="lcd">
    <p class="askline">${esc(c.note ?? 'Your car could be the next one in the garage.')}</p>
  </div>
</main>`, FONTS);
};

export const siteCredits = () => '';
export const assets = () => [];
