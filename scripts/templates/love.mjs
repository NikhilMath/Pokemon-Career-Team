// Slide designs for the Love Language series: "Your Pokémon team based on
// your love language". Every slide is a love letter lying on a desk:
//
//   the letter       a sheet of tinted paper with the love language written
//                    across the top and a line on who this person is
//   the drawing      the things that mean that language, lying on the
//                    letter's corner (sticky notes and a pen, two mugs on a
//                    blanket, a toolbox and folded laundry, two hands held,
//                    a wrapped box)
//   six stamps       one postage stamp per Pokémon, with its name on the
//                    stamp and a handwritten line under it on why it is
//                    there. The team's legendary or mythical gets the gold
//                    stamp and a postmark.
//   the envelope     along the bottom, closed with a wax seal
//
// A love language sets its own colors (desk, paper, ink, accent, stamp) and
// its drawing (`art`, a key of ART below). A team member in the part file
// is [name, [types], reason, legend?].
//
// The cover is an open airmail envelope with the mascot climbing out and
// five sealed question marks on it; the closing slide is the letter's last
// page. Neither says which love language is which slide.

import { spriteSlug } from '../slides-data.mjs';
import { esc, slidePage, fontLink } from './common.mjs';

// Fraunces for titles and names, Kalam for everything handwritten.
const FONTS = fontLink('Fraunces:ital,opsz,wght,SOFT,WONK@0,9..144,900,100,0;1,9..144,900,100,0') + fontLink('Kalam:wght@400;700');

const MISSING = `onerror="this.parentElement.classList.add('missing');this.remove()"`;
const art = (name) => `<img src="../../sprites/${spriteSlug(name)}.png" alt="${esc(name)}" ${MISSING}>`;
const hero = (name) => `<img src="../../sprites/cover-${spriteSlug(name)}.png" alt="${esc(name)}" ${MISSING}>`;

// A heart about 28 wide around 0,0.
const HEART = 'M0,-5 C-3,-12 -14,-12 -14,-3 C-14,5 -5,10 0,16 C5,10 14,5 14,-3 C14,-12 3,-12 0,-5 Z';
const heart = (x, y, s, fill, rot = 0, extra = '') => `<path d="${HEART}" transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" fill="${fill}" ${extra}/>`;

// The largest size at which `text` fits in `width` pixels of Fraunces
// (a little under 0.6 em a letter at its heaviest). The stylesheet caps it.
const fit = (text, width, per = 0.56) => Math.floor(width / (Math.max(...[].concat(text).map((t) => t.length)) * per));

// ---------- The drawings, one per love language (460 x 400) ----------

const ART = {
  // Sticky notes, a speech bubble and a pen.
  words: `
    <g transform="rotate(-10 150 230)"><rect x="42" y="128" width="214" height="214" rx="5" fill="#FF9DB6"/><path d="M70 180h120M70 214h150M70 248h96" stroke="#C4476A" stroke-width="7" stroke-linecap="round" opacity=".55"/></g>
    <g transform="rotate(6 220 240)">
      <rect x="96" y="120" width="238" height="238" rx="5" fill="#000" opacity=".16" transform="translate(6 10)"/>
      <path d="M96 125 a5 5 0 0 1 5-5 h228 a5 5 0 0 1 5 5 v178 l-55 55 h-178 a5 5 0 0 1 -5-5z" fill="#FFD84A"/>
      <path d="M334 303 l-55 55 v-43 a12 12 0 0 1 12-12z" fill="#E2B21F"/>
      <rect x="96" y="120" width="238" height="34" rx="5" fill="#F3C62C" opacity=".7"/>
      <text x="118" y="212" font-family="Kalam" font-weight="700" font-size="50" fill="#1A2A66">so proud</text>
      <text x="118" y="266" font-family="Kalam" font-weight="700" font-size="50" fill="#1A2A66">of you</text>
      ${heart(150, 312, 1.5, '#E63462', -8)}
    </g>
    <path d="M286 22 h124 a26 26 0 0 1 26 26 v44 a26 26 0 0 1 -26 26 h-52 l-34 32 v-32 h-38 a26 26 0 0 1 -26-26 v-44 a26 26 0 0 1 26-26z" fill="#fff" stroke="#1A2A66" stroke-width="6" stroke-linejoin="round"/>
    <text x="348" y="86" text-anchor="middle" font-family="Kalam" font-weight="700" font-size="40" fill="#1A2A66">home?</text>
    <g transform="rotate(38 392 262)">
      <rect x="376" y="150" width="32" height="200" rx="14" fill="#1A2A66"/>
      <rect x="376" y="150" width="32" height="62" rx="14" fill="#F3B81B"/>
      <rect x="400" y="160" width="7" height="78" rx="3" fill="#C9920A"/>
      <path d="M378 346 h28 l-14 40z" fill="#F1E6CF"/><path d="M387 372 h10 l-5 14z" fill="#1A2A66"/>
    </g>`,

  // Two mugs, steaming, on a folded blanket.
  time: `
    <ellipse cx="230" cy="368" rx="200" ry="16" fill="#000" opacity=".18"/>
    <rect x="26" y="300" width="404" height="66" rx="30" fill="#B8432F"/>
    <path d="M60 300v66M110 300v66M160 300v66M210 300v66M260 300v66M310 300v66M360 300v66M405 303v60" stroke="#F4D9A8" stroke-width="9" opacity=".85"/>
    <rect x="46" y="244" width="368" height="64" rx="30" fill="#E3A44B"/>
    <path d="M46 276h368" stroke="#B8432F" stroke-width="10" opacity=".8"/><path d="M46 258h368M46 294h368" stroke="#FFF1DC" stroke-width="4" opacity=".7"/>
    <path d="M30 322v54M44 326v54M58 328v54" stroke="#B8432F" stroke-width="7" stroke-linecap="round"/>
    <path d="M122 96 q-18 -22 0 -44 q18 -22 0 -44" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".85"/>
    <path d="M168 104 q-14 -18 0 -36 q14 -18 0 -36" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".6"/>
    <path d="M300 96 q-18 -22 0 -44 q18 -22 0 -44" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".85"/>
    <path d="M94 164 q-56 8 -44 48 q10 30 50 22" fill="none" stroke="#FFF7EA" stroke-width="18" stroke-linecap="round"/>
    <path d="M88 124 h122 v96 a30 30 0 0 1 -30 30 h-62 a30 30 0 0 1 -30-30z" fill="#FFF7EA"/>
    <ellipse cx="149" cy="124" rx="61" ry="15" fill="#FFF7EA"/><ellipse cx="149" cy="126" rx="50" ry="10" fill="#6B3A22"/>
    ${heart(149, 190, 1.9, '#E9742B')}
    <path d="M356 164 q56 8 44 48 q-10 30 -50 22" fill="none" stroke="#E9742B" stroke-width="18" stroke-linecap="round"/>
    <path d="M240 124 h122 v96 a30 30 0 0 1 -30 30 h-62 a30 30 0 0 1 -30-30z" fill="#E9742B"/>
    <ellipse cx="301" cy="124" rx="61" ry="15" fill="#E9742B"/><ellipse cx="301" cy="126" rx="50" ry="10" fill="#6B3A22"/>
    ${heart(301, 190, 1.9, '#FFF7EA')}
    <path d="M240 150 v60" stroke="#C9591A" stroke-width="6" opacity=".5"/>`,

  // A toolbox, a pile of folded laundry and a list with every box ticked.
  service: `
    <ellipse cx="230" cy="372" rx="205" ry="15" fill="#000" opacity=".2"/>
    <g transform="rotate(7 372 96)">
      <rect x="304" y="14" width="132" height="164" rx="6" fill="#fff"/>
      <rect x="304" y="14" width="132" height="26" rx="6" fill="#2E9B73"/>
      <path d="M352 70h64M352 106h64M352 142h48" stroke="#143A2E" stroke-width="7" stroke-linecap="round" opacity=".55"/>
      <path d="M318 68l8 9 14-17M318 104l8 9 14-17M318 140l8 9 14-17" fill="none" stroke="#E4572E" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
    <path d="M96 196 v-46 a18 18 0 0 1 18-18 h74 a18 18 0 0 1 18 18 v46" fill="none" stroke="#22302B" stroke-width="16"/>
    <rect x="22" y="232" width="262" height="136" rx="12" fill="#E4572E"/>
    <rect x="12" y="190" width="282" height="56" rx="12" fill="#F0693F"/>
    <rect x="12" y="232" width="282" height="14" fill="#B83C1B"/>
    <rect x="132" y="222" width="42" height="46" rx="7" fill="#F6D55C"/><rect x="144" y="236" width="18" height="18" rx="4" fill="#B8901C"/>
    <path d="M42 292h222" stroke="#B83C1B" stroke-width="6" opacity=".6"/>
    <rect x="246" y="318" width="204" height="50" rx="22" fill="#7CC4E8"/><path d="M268 343h150" stroke="#4C9CC6" stroke-width="5" stroke-linecap="round"/>
    <rect x="256" y="272" width="186" height="50" rx="22" fill="#FFFDF5"/><path d="M278 297h132" stroke="#D9D2BD" stroke-width="5" stroke-linecap="round"/>
    <rect x="266" y="226" width="166" height="50" rx="22" fill="#F4A7B9"/><path d="M288 251h112" stroke="#D97A93" stroke-width="5" stroke-linecap="round"/>
    ${heart(404, 250, 1, '#fff')}`,

  // Two arms coming in from the top corners, hands held.
  touch: `
    <g transform="translate(0 40)">
    <path d="M44 -70 L196 232" stroke="#2E4A9E" stroke-width="96" stroke-linecap="butt"/>
    <path d="M416 -70 L264 232" stroke="#F2B63A" stroke-width="96" stroke-linecap="butt"/>
    <path d="M176 192 L196 232" stroke="#223A82" stroke-width="100"/>
    <path d="M284 192 L264 232" stroke="#D99A1C" stroke-width="100"/>
    <g transform="rotate(-27 204 286)"><rect x="158" y="226" width="92" height="128" rx="40" fill="#F5C9A6"/></g>
    <g transform="rotate(27 256 286)"><rect x="210" y="226" width="92" height="128" rx="40" fill="#B5744C"/></g>
    <g fill="#F5C9A6" stroke="#D9A57E" stroke-width="3">
      <rect x="236" y="262" width="66" height="23" rx="11.5" transform="rotate(14 269 273)"/>
      <rect x="232" y="288" width="68" height="23" rx="11.5" transform="rotate(10 266 299)"/>
      <rect x="228" y="314" width="64" height="23" rx="11.5" transform="rotate(6 260 325)"/>
      <rect x="226" y="339" width="54" height="22" rx="11" transform="rotate(2 253 350)"/>
    </g>
    <g fill="#B5744C" stroke="#8E5633" stroke-width="3">
      <rect x="160" y="250" width="62" height="23" rx="11.5" transform="rotate(-14 191 261)"/>
      <rect x="162" y="276" width="64" height="23" rx="11.5" transform="rotate(-10 194 287)"/>
      <rect x="168" y="302" width="60" height="23" rx="11.5" transform="rotate(-6 198 313)"/>
      <rect x="180" y="327" width="50" height="22" rx="11" transform="rotate(-2 205 338)"/>
    </g>
    <rect x="212" y="216" width="30" height="62" rx="15" fill="#F5C9A6" stroke="#D9A57E" stroke-width="3" transform="rotate(24 227 247)"/>
    ${heart(230, 120, 2.6, '#FF7C9C', 0)}
    ${heart(180, 56, 1.3, '#fff', -14)}
    ${heart(288, 40, 1.7, '#FFC0D0', 12)}
    </g>`,

  // A wrapped box with a bow and a tag, and a smaller one beside it.
  gifts: `
    <ellipse cx="236" cy="372" rx="210" ry="15" fill="#000" opacity=".22"/>
    <rect x="300" y="268" width="130" height="100" rx="8" fill="#5FD0C0"/><rect x="292" y="250" width="146" height="34" rx="8" fill="#7FE0D2"/>
    <rect x="354" y="250" width="22" height="118" fill="#fff"/>
    <path d="M365 250 c-34-36 -58-8 -30 0z M365 250 c34-36 58-8 30 0z" fill="#fff"/>
    <rect x="40" y="190" width="250" height="178" rx="10" fill="#FFC93C"/>
    <path d="M40 232h250" stroke="#D99F12" stroke-width="10" opacity=".55"/>
    <rect x="24" y="150" width="282" height="62" rx="10" fill="#FFD85E"/>
    <rect x="142" y="150" width="46" height="218" fill="#E63573"/>
    <rect x="40" y="262" width="250" height="34" fill="#E63573" opacity=".92"/>
    <path d="M165 152 C96 44 30 96 74 138 C100 160 140 158 165 152Z" fill="#F04E86"/>
    <path d="M165 152 C234 44 300 96 256 138 C230 160 190 158 165 152Z" fill="#F04E86"/>
    <path d="M165 150 C120 96 84 110 96 128 C108 144 140 150 165 150Z" fill="#B81F56"/>
    <path d="M165 150 C210 96 246 110 234 128 C222 144 190 150 165 150Z" fill="#B81F56"/>
    <path d="M150 156 l-34 62 26-8 6 26 22-74z M180 156 l34 62 -26-8 -6 26 -22-74z" fill="#E63573"/>
    <circle cx="165" cy="150" r="24" fill="#E63573"/><circle cx="159" cy="144" r="8" fill="#fff" opacity=".35"/>
    <path d="M250 196 q30 20 40 54" fill="none" stroke="#31186A" stroke-width="3"/>
    <g transform="rotate(18 300 280)"><path d="M270 250 l30-22 30 22 v64 h-60z" fill="#fff"/><circle cx="300" cy="246" r="6" fill="#31186A"/>${heart(300, 282, 1.4, '#E63573')}</g>
    <path d="M388 60 l8 24 24 8 -24 8 -8 24 -8-24 -24-8 24-8z" fill="#FFE27A"/>
    <path d="M318 126 l5 14 14 5 -14 5 -5 14 -5-14 -14-5 14-5z" fill="#fff"/>
    <path d="M40 80 l5 14 14 5 -14 5 -5 14 -5-14 -14-5 14-5z" fill="#fff" opacity=".8"/>`,
};

// What is pressed into each wax seal (about 70 wide around 0,0).
const SEAL = {
  words: `<path d="M-30 -26 h60 a12 12 0 0 1 12 12 v24 a12 12 0 0 1 -12 12 h-28 l-18 18 v-18 h-14 a12 12 0 0 1 -12-12 v-24 a12 12 0 0 1 12-12z"/>`,
  time: `<circle r="34" fill="none" stroke-width="9"/><path d="M0 -20 V2 L16 12" fill="none" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`,
  service: `<path d="M-30 2 L-8 24 L32 -22" fill="none" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/>`,
  touch: `<circle cx="-14" r="24" fill="none" stroke-width="9"/><circle cx="14" r="24" fill="none" stroke-width="9"/>`,
  gifts: `<path d="M0 0 C-44 -40 -52 16 0 0 C44 -40 52 16 0 0Z M0 0 L-22 34 M0 0 L22 34" stroke-width="7" stroke-linecap="round"/>`,
  heart: `<path d="${HEART}" transform="scale(2.6) translate(0 -2)"/>`,
};

// A wax seal: a blob of wax with a pressed ring and a mark in the middle.
const seal = (key, x, y, r = 92) => {
  const drips = [[-0.92, 0.3, 0.3], [0.86, -0.42, 0.26], [0.2, 0.95, 0.28], [-0.5, -0.86, 0.24], [0.74, 0.7, 0.22], [-0.86, -0.34, 0.2]]
    .map(([dx, dy, s]) => `<circle cx="${dx * r}" cy="${dy * r}" r="${s * r}"/>`).join('');
  return `<g class="seal" transform="translate(${x} ${y})">
      <g class="wax" transform="translate(5 9)" opacity=".28" style="fill:#000"><circle r="${r}"/>${drips}</g>
      <g class="wax"><circle r="${r}"/>${drips}</g>
      <circle class="press" r="${r * 0.72}"/>
      <circle class="shine" cx="${-r * 0.3}" cy="${-r * 0.34}" r="${r * 0.2}"/>
      <g class="mark" transform="scale(${r / 92})">${SEAL[key] ?? SEAL.heart}</g>
    </g>`;
};

// The envelope along the bottom of a slide, with its striped edge and seal.
const pocket = (key) => `<svg class="pocket" viewBox="0 0 1080 420" width="1080" height="420" aria-hidden="true">
    <path class="env" d="M0 26 L540 196 L1080 26 V420 H0Z"/>
    <path class="fold" d="M0 420 L430 162 M1080 420 L650 162"/>
    <path class="edge" d="M0 26 L540 196 L1080 26"/>
    <path class="stripe" d="M0 26 L540 196 L1080 26"/>
    ${seal(key, 540, 226, 96)}
  </svg>`;

// The round postmark on the legendary's stamp.
const postmark = (id) => `<svg class="postmark" viewBox="0 0 120 120" aria-hidden="true">
      <defs><path id="pm-${id}" d="M60 60 m-41 0 a41 41 0 1 1 82 0 a41 41 0 1 1 -82 0"/></defs>
      <circle cx="60" cy="60" r="56"/><circle cx="60" cy="60" r="27"/>
      <text><textPath href="#pm-${id}">SPECIAL DELIVERY · WITH LOVE ·</textPath></text>
      <path class="pm-heart" d="${HEART}" transform="translate(60 58) scale(1.25)"/>
    </svg>`;

const vars = (o) => `style="--desk:${esc(o.bg)};--paper:${esc(o.paper)};--ink:${esc(o.ink)};--accent:${esc(o.accent)};--stamp:${esc(o.stamp)}"`;

// One Pokémon: its stamp (the art, its name and its number in the set),
// then the handwritten reason.
const card = ([name, , why, legend], i, key) => {
  if (!why) throw new Error(`${key}: ${name} needs a reason (the third item in its team entry)`);
  return `    <div class="card${legend ? ' legend' : ''}">
      <div class="stamp"><div class="face">
        <div class="pic">${art(name)}</div>
        <div class="info">
          <h3 style="--fit:${fit(name, 146, 0.62)}px">${esc(name)}</h3>
          ${legend ? '<span class="rare">First class</span>' : `<span class="post">Love post</span>`}
          <span class="no">${i + 1}</span>
        </div>
        ${legend ? postmark(`${key}-${i}`) : ''}
      </div></div>
      <p class="why">${esc(why)}</p>
    </div>`;
};

export const itemSlide = (part, it) => {
  if (!ART[it.art]) throw new Error(`${it.label}: no drawing called "${it.art}" (one of ${Object.keys(ART).join(', ')})`);
  if (it.team.filter((m) => m[3]).length !== 1) throw new Error(`${it.label}: mark exactly one legendary (true as the fourth item)`);
  return slidePage(`Your Pokémon team if your love language is ${it.label}`, `<main class="slide letter" ${vars(it)}>
  <div class="bleed desk"></div>
  <div class="bleed sheet"><i class="tape t1"></i><i class="tape t2"></i></div>
  <div class="bleed bottom">${pocket(it.art)}</div>
  <div class="bleed drawing"><svg viewBox="0 0 460 400" width="460" height="400" aria-hidden="true">${ART[it.art]}</svg></div>
  <header class="head">
    <p class="kicker">If your love language is</p>
    <h1 style="--fit:${fit(it.title, 560, 0.58)}px">${it.title.map((l) => `<span>${esc(l)}</span>`).join('')}</h1>
    <p class="sub">${esc(it.sub)}</p>
  </header>
  <section class="grid">
${it.team.map((m, i) => card(m, i, it.art)).join('\n')}
  </section>
  <p class="ask">${esc(it.ask)}</p>
</main>`, FONTS);
};

// The five love languages' colors, for the cover's five sealed letters.
const FIVE = ['#E9742B', '#2E9B73', '#3D62C9', '#8A5CF0', '#F0507A'];

// The cover: the title, then an open airmail envelope with the mascot
// climbing out of it and five wax seals, each a question mark.
export const coverSlide = (part) => {
  const c = part.cover;
  const seals = FIVE.map((col, i) => `<g transform="translate(${130 + i * 142} ${404 + (i % 2 ? 14 : 0)}) rotate(${[-8, 5, -3, 7, -6][i]})" style="--wax:${col}">
        <g class="wax"><circle r="54"/><circle cx="-48" cy="18" r="16"/><circle cx="44" cy="-26" r="14"/><circle cx="14" cy="50" r="15"/></g>
        <circle class="press" r="39"/><circle class="shine" cx="-17" cy="-19" r="10"/>
        <text y="22" text-anchor="middle">?</text>
      </g>`).join('\n      ');
  return slidePage(`${part.title} (cover)`, `<main class="slide cover">
  <div class="bleed desk"></div>
  <div class="bleed air top"></div>
  <div class="bleed air bot"></div>
  <p class="tag">${esc(c.tag)}</p>
  <h1><span class="lead">${c.lead.map((l) => esc(l)).join('<br>')}</span><em style="--fit:${fit(c.big, 828, 0.49)}px">${c.big.map((l) => `<span>${esc(l)}</span>`).join('')}</em></h1>
  <div class="scene">
    <svg class="back" viewBox="0 0 828 500" aria-hidden="true">
      <defs><pattern id="lining" width="56" height="56" patternUnits="userSpaceOnUse" patternTransform="rotate(-14)"><rect width="56" height="56" fill="#C2185B"/><path d="${HEART}" transform="translate(28 26) scale(.9)" fill="#E8508A"/></pattern></defs>
      <path d="M8 234 L414 12 L820 234 Z" fill="url(#lining)" stroke="#8E0E3E" stroke-width="6" stroke-linejoin="round"/>
      <rect x="8" y="230" width="812" height="262" rx="14" fill="#F3D9C4"/>
    </svg>
    <div class="hero"><div class="bleed glow"></div>${hero(c.pokemon)}</div>
    <svg class="front" viewBox="0 0 828 500" aria-hidden="true">
      <defs>
        <pattern id="airmail" width="60" height="60" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="60" height="60" fill="#FFF8EE"/><rect width="20" height="60" fill="#E63462"/><rect x="30" width="20" height="60" fill="#2F6FD6"/></pattern>
        <clipPath id="pk"><path d="M8 234 L414 336 L820 234 V478 a14 14 0 0 1 -14 14 H22 a14 14 0 0 1 -14-14Z"/></clipPath>
      </defs>
      <path d="M8 234 L414 336 L820 234 V478 a14 14 0 0 1 -14 14 H22 a14 14 0 0 1 -14-14Z" fill="url(#airmail)"/>
      <path d="M30 264 L414 361 L798 264 V464 a8 8 0 0 1 -8 8 H38 a8 8 0 0 1 -8-8Z" fill="#FFF8EE"/>
      <g clip-path="url(#pk)"><path d="M8 492 L340 318 M820 492 L488 318" stroke="#E4CDB6" stroke-width="5"/></g>
      <path d="M8 234 L414 336 L820 234" fill="none" stroke="#7A0F38" stroke-width="5" stroke-linejoin="round" opacity=".35"/>
      ${seals}
    </svg>
  </div>
  <p class="hook">${c.hook.map((l) => `<span>${esc(l)}</span>`).join('')}</p>
  <p class="ask">${esc(c.ask)}</p>
</main>`, FONTS);
};

// The closing slide: the last page of the letter, signed and sealed.
export const closingSlide = (part) => {
  const c = part.closing;
  const words = c.headline.split(' ');
  const last = words.pop();
  return slidePage(c.headline, `<main class="slide closing">
  <div class="bleed desk"></div>
  <div class="bleed air top"></div>
  <div class="bleed sheet"><i class="tape t1"></i><i class="tape t2"></i></div>
  <div class="bleed bottom" style="--desk:#C2185B;--accent:#E63462">${pocket('heart')}</div>
  <p class="kicker">${esc(c.kicker)}</p>
  <h1>${esc(words.join(' '))} <em>${esc(last)}</em></h1>
  <p class="body">${esc(c.sub)}</p>
  <p class="follow">${esc(c.follow)}</p>
  <svg class="five" viewBox="0 0 620 130" aria-hidden="true">
    ${['time', 'service', 'words', 'gifts', 'touch'].map((k, i) => `<g style="--accent:${FIVE[i]}">${seal(k, 62 + i * 124, 62, 46)}</g>`).join('')}
  </svg>
  <div class="sign">
    <div class="txt">
      <p class="love">With love,</p>
      <p class="ps">${esc(c.ps)}</p>
    </div>
    <div class="hero"><div class="bleed glow"></div>${hero(c.pokemon ?? part.cover.pokemon)}</div>
  </div>
</main>`, FONTS);
};

export const siteCredits = () => '';
export const assets = () => [];
