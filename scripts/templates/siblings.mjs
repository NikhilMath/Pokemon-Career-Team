// Slide designs for the Birth order series: "Your Pokémon team based on
// your birth order". Every slide is the family fridge, seen close up: an
// enamel door in that kid's color with a chrome handle, the freezer seam
// above and the kitchen floor below.
//
//   label-maker strip        "Your Pokémon team if you are the"
//   alphabet magnets         the birth order, a color a letter
//   two columns              six snapshots held up by magnets, each a
//                            Pokémon with its name and, handwritten on the
//                            white strip, why it is on the team. The left
//                            column ends with a shopping-list note (the
//                            comment ask); the right one starts with a note
//                            (the tagline) and that kid's own object.
//
// An item sets the door (`bg`, and `bg2` for the twins' double door), its
// magnets (`accent`), the backdrop in its snapshots (`photo`), the colors
// of its letter magnets (`letters`), the object by the note (`thing`) and
// the one beside the handle (`extra`). A team member is
// [name, [types], reason] plus 'legend' for the legendary or mythical,
// which gets a gold star sticker. Members go left, right, left, right.
//
// Like every series, the cover, closing slide and caption never say which
// slides are in the part beyond the teaser.

import { spriteSlug } from '../slides-data.mjs';
import { esc, slidePage, fontLink } from './common.mjs';

// Fredoka for the magnets and names, Patrick Hand for anything handwritten.
const FONTS = fontLink('Fredoka:wght@600;700') + fontLink('Patrick+Hand');

const MISSING = `onerror="this.parentElement.classList.add('missing');this.remove()"`;
const COVER_LETTERS = ['#E23D3D', '#2A67C4', '#F2A900', '#2E9E5B', '#F26B21'];
const CLOSING_LETTERS = ['#E23D3D', '#2A67C4', '#FFFFFF', '#2E9E5B', '#7B3FB5'];

const vars = (o) => `style="--door:${esc(o.bg)};--door2:${esc(o.bg2 ?? o.bg)};--accent:${esc(o.accent ?? '#E23D3D')};--photo:${esc(o.photo ?? '#CFE3F5')};--photo2:${esc(o.photo2 ?? o.photo ?? '#CFE3F5')}"`;

// A word in alphabet magnets: every letter its own color and a little
// crooked. `start` shifts the colors so two lines do not match.
const TILT = [-5, 3, -2, 6, -4, 2, 5, -3, 4, -6, 1];
const LIFT = [0, 5, -3, 4, -5, 2, -2, 6, -4, 3, 0];
const magnets = (text, colors, start = 0) => {
  let i = start;
  return [...text.toUpperCase()].map((ch) => {
    if (ch === ' ') return '<span class="gap"></span>';
    const k = i++;
    return `<span class="ml" style="--c:${colors[k % colors.length]};--r:${TILT[k % TILT.length]}deg;--y:${LIFT[k % LIFT.length]}px">${esc(ch)}</span>`;
  }).join('');
};
// The largest size at which `text` fits in `width` pixels of Fredoka
// capitals (about 0.72em a letter with its gap), capped at `max`.
const fitSize = (text, width, max) => {
  const units = [...text].reduce((n, ch) => n + (ch === ' ' ? 0.34 : /[MW]/i.test(ch) ? 0.92 : /[IJ]/i.test(ch) ? 0.44 : 0.71), 0);
  return Math.min(max, Math.floor(width / units));
};

/* ---------- Drawings ---------- */

const svg = (cls, vb, body) => `<svg class="${cls}" viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${body}</svg>`;

// The object beside the tagline note, one per birth order (160 x 160).
const THINGS = {
  // Oldest: the trophy shelf, with a first-place ribbon.
  trophy: `<defs><linearGradient id="gold" x1="0" x2="1"><stop offset="0" stop-color="#B8801A"/><stop offset=".35" stop-color="#FFE27A"/><stop offset=".6" stop-color="#F2B632"/><stop offset="1" stop-color="#A66E12"/></linearGradient></defs>
    <ellipse cx="74" cy="150" rx="56" ry="7" fill="#000" opacity=".28"/>
    <path d="M38 34H20c0 30 12 42 28 46M104 34h18c0 30-12 42-28 46" fill="none" stroke="url(#gold)" stroke-width="9" stroke-linecap="round"/>
    <path d="M36 16h70v40c0 26-15 44-35 44S36 82 36 56z" fill="url(#gold)" stroke="#8A5A0C" stroke-width="3"/>
    <path d="M46 24h10v34c0 12 3 20 8 26-12-4-18-14-18-28z" fill="#fff" opacity=".55"/>
    <path d="M71 34l6 13 14 2-10 10 2 14-12-7-12 7 2-14-10-10 14-2z" fill="#fff" opacity=".9"/>
    <rect x="62" y="98" width="18" height="20" fill="url(#gold)" stroke="#8A5A0C" stroke-width="3"/>
    <rect x="44" y="116" width="54" height="12" rx="3" fill="url(#gold)" stroke="#8A5A0C" stroke-width="3"/>
    <rect x="32" y="126" width="78" height="22" rx="4" fill="#4A2C17" stroke="#2B180B" stroke-width="3"/>
    <rect x="48" y="132" width="46" height="10" rx="2" fill="#F2B632"/>
    <g transform="translate(122 96) rotate(12)"><path d="M-12 14l-6 40 14-10 8 14 2-42zM4 14l10 40-14-10-4 12-4-40z" fill="#2A67C4" stroke="#17407F" stroke-width="2"/><circle r="22" fill="#3F7FE0" stroke="#17407F" stroke-width="3"/><circle r="14" fill="#fff"/><text y="8" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="22" fill="#17407F">1</text></g>`,

  // Middle: the family photo that cut one kid in half.
  photo: `<g transform="translate(4 6) scale(.92) rotate(-5 80 80)"><rect x="8" y="14" width="146" height="132" rx="3" fill="#000" opacity=".25" transform="translate(4 6)"/>
    <rect x="8" y="14" width="146" height="132" rx="3" fill="#fff"/>
    <clipPath id="crop"><rect x="18" y="24" width="126" height="96"/></clipPath>
    <g clip-path="url(#crop)"><rect x="18" y="24" width="126" height="96" fill="#9AD4F5"/><circle cx="36" cy="40" r="12" fill="#FFE27A"/><rect x="18" y="92" width="126" height="28" fill="#6DBB5A"/>
      <g><rect x="30" y="72" width="30" height="40" rx="10" fill="#E2507C"/><circle cx="45" cy="58" r="15" fill="#F6C9A0"/><path d="M30 56a15 15 0 0 1 30 0c-8-8-22-8-30 0z" fill="#5A3A1C"/><path d="M39 62q6 6 12 0" fill="none" stroke="#5A3A1C" stroke-width="2.5" stroke-linecap="round"/></g>
      <g><rect x="72" y="62" width="34" height="50" rx="11" fill="#2A67C4"/><circle cx="89" cy="46" r="17" fill="#F6C9A0"/><path d="M72 44a17 17 0 0 1 34 0c-9-9-25-9-34 0z" fill="#2B180B"/><path d="M82 51q7 7 14 0" fill="none" stroke="#5A3A1C" stroke-width="2.5" stroke-linecap="round"/></g>
      <g><rect x="130" y="76" width="30" height="40" rx="10" fill="#F2A900"/><circle cx="146" cy="62" r="15" fill="#F6C9A0"/><path d="M131 60a15 15 0 0 1 30 0c-8-8-22-8-30 0z" fill="#8A4B1C"/></g></g>
    <ellipse cx="141" cy="80" rx="19" ry="40" fill="none" stroke="#E23D3D" stroke-width="4" transform="rotate(6 141 80)"/>
    <text x="122" y="140" font-family="Patrick Hand" font-size="22" fill="#E23D3D">me</text></g>`,

  // Youngest: the hand-me-down T-shirt, two names crossed off the tag.
  tee: `<path d="M48 18l22-8q12 12 24 0l22 8 34 30-20 22-14-12v84H48V58L34 70 14 48z" fill="#000" opacity=".25" transform="translate(4 6)"/>
    <path d="M48 18l22-8q12 12 24 0l22 8 34 30-20 22-14-12v84H48V58L34 70 14 48z" fill="#8FD0C2" stroke="#3E8C7D" stroke-width="3" stroke-linejoin="round"/>
    <path d="M70 10q12 12 24 0" fill="none" stroke="#3E8C7D" stroke-width="7" stroke-linecap="round"/>
    <path d="M48 104h68M48 118h68" stroke="#fff" stroke-width="6" opacity=".7"/>
    <rect x="86" y="60" width="24" height="24" rx="3" fill="#F2A900" stroke="#8A5A0C" stroke-width="2" stroke-dasharray="4 3" transform="rotate(8 98 72)"/>
    <ellipse cx="64" cy="84" rx="9" ry="6" fill="#6FB3A6"/>
    <g transform="translate(18 100) rotate(-10)"><rect width="74" height="54" rx="4" fill="#fff" stroke="#B9B2A3" stroke-width="2"/><circle cx="10" cy="9" r="3.5" fill="#B9B2A3"/>
      <text x="14" y="26" font-family="Patrick Hand" font-size="15" fill="#5B5547">Max</text><path d="M10 21h34" stroke="#E23D3D" stroke-width="2.5"/>
      <text x="44" y="26" font-family="Patrick Hand" font-size="15" fill="#5B5547">Sam</text><path d="M41 22h30" stroke="#E23D3D" stroke-width="2.5"/>
      <text x="37" y="46" text-anchor="middle" font-family="Patrick Hand" font-size="20" fill="#1D1A16">you</text></g>`,

  // Only: the one stocking on the hook.
  stocking: `<rect x="50" y="2" width="56" height="20" rx="8" fill="#2B2B2B"/><path d="M78 20v10" stroke="#C9CED3" stroke-width="5" stroke-linecap="round"/>
    <path d="M52 40h54v52q0 8 8 14l18 12q14 12 2 26-10 10-28 4l-44-16q-12-6-10-22z" fill="#000" opacity=".25" transform="translate(4 6)"/>
    <path d="M52 40h54v52q0 8 8 14l18 12q14 12 2 26-10 10-28 4l-44-16q-12-6-10-22z" fill="#D9342B" stroke="#8E1B15" stroke-width="3" stroke-linejoin="round"/>
    <path d="M56 104q20 10 44 26" fill="none" stroke="#fff" stroke-width="5" opacity=".5" stroke-dasharray="2 10" stroke-linecap="round"/>
    <path d="M118 124q18 10 8 24-8 8-22 4 16-6 14-28z" fill="#fff" opacity=".9"/>
    <rect x="44" y="28" width="70" height="30" rx="12" fill="#fff" stroke="#C9C2B3" stroke-width="3"/>
    <text x="79" y="51" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="20" fill="#D9342B">ME</text>`,

  // Oldest daughter: the list that is always hers.
  list: `<g transform="rotate(4 80 80)"><rect x="22" y="10" width="112" height="144" rx="6" fill="#000" opacity=".25" transform="translate(4 6)"/>
    <rect x="22" y="10" width="112" height="144" rx="6" fill="#FFF7D6" stroke="#C9B36B" stroke-width="2"/><rect x="22" y="10" width="112" height="24" rx="6" fill="#FF9EC4"/>
    <text x="78" y="28" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="16" fill="#65439A">TO DO</text>
    ${[0, 1, 2, 3, 4].map((i) => `<rect x="32" y="${44 + i * 21}" width="14" height="14" rx="3" fill="#fff" stroke="#65439A" stroke-width="2.5"/><path d="M34 ${51 + i * 21}l5 5 9-12" fill="none" stroke="#2E9E5B" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M54 ${52 + i * 21}h${[66, 50, 70, 44, 60][i]}" stroke="#5B5547" stroke-width="3.5" stroke-linecap="round"/>`).join('')}</g>
    <g transform="translate(128 60) rotate(28)"><rect x="-7" y="-52" width="14" height="88" rx="3" fill="#65439A"/><rect x="-7" y="-52" width="14" height="14" rx="3" fill="#FF9EC4"/><path d="M-7 36h14l-7 16z" fill="#F6C9A0"/><path d="M-3 46h6l-3 6z" fill="#1D1A16"/></g>`,

  // Twin: two paper dolls cut from one sheet.
  dolls: `<defs><g id="doll"><circle cx="0" cy="-34" r="17"/><path d="M-16-14h32l14 20-10 8-8-10v28l10 40h-16l-6-30-6 30h-16l10-40V4l-8 10-10-8z"/></g></defs>
    <g transform="translate(4 6)" opacity=".25"><use href="#doll" x="46" y="72"/><use href="#doll" x="110" y="72"/></g>
    <g fill="#fff" stroke="#C9C2B3" stroke-width="2.5" stroke-linejoin="round"><use href="#doll" x="46" y="72"/><use href="#doll" x="110" y="72"/></g>
    <path d="M78 64v92" stroke="#C9C2B3" stroke-width="2" stroke-dasharray="5 5"/>
    <g fill="#1D1A16"><circle cx="40" cy="36" r="2.5"/><circle cx="52" cy="36" r="2.5"/><circle cx="104" cy="36" r="2.5"/><circle cx="116" cy="36" r="2.5"/></g>
    <path d="M40 44q6 6 12 0M104 44q6 6 12 0" fill="none" stroke="#1D1A16" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M30 76h32v16H30z" fill="#C9403A"/><path d="M94 76h32v16H94z" fill="#2A67C4"/>`,
};

// A second object, stuck beside the handle at the top right (150 x 240).
// It sits under TikTok's buttons, so it is only decoration.
const EXTRAS = {
  // Oldest: the car keys.
  keys: `<rect x="40" y="6" width="70" height="30" rx="10" fill="#2B2B2B"/><path d="M75 34v14q0 10-10 10" fill="none" stroke="#C9CED3" stroke-width="6" stroke-linecap="round"/>
    <circle cx="70" cy="82" r="24" fill="none" stroke="#DADFE4" stroke-width="6"/>
    <g transform="rotate(-18 60 104)"><circle cx="54" cy="120" r="16" fill="#C9CED3" stroke="#7B838B" stroke-width="3"/><circle cx="54" cy="114" r="5" fill="#1E3A6E"/><path d="M48 134h12v62l-6 8-6-8zM60 152h8v8h-8zM60 170h10v8H60z" fill="#C9CED3" stroke="#7B838B" stroke-width="3" stroke-linejoin="round"/></g>
    <g transform="rotate(16 88 104)"><rect x="70" y="100" width="44" height="84" rx="12" fill="#1D1A16" stroke="#000" stroke-width="3"/><circle cx="92" cy="110" r="4" fill="#555"/><rect x="80" y="122" width="24" height="14" rx="5" fill="#E23D3D"/><rect x="80" y="142" width="24" height="14" rx="5" fill="#555"/><rect x="80" y="162" width="24" height="14" rx="5" fill="#555"/></g>`,
  // Middle: the name tag nobody filled in right.
  nametag: `<g transform="rotate(7 75 110)"><rect x="6" y="50" width="138" height="120" rx="12" fill="#000" opacity=".25" transform="translate(4 6)"/><rect x="6" y="50" width="138" height="120" rx="12" fill="#fff"/><path d="M6 96V62a12 12 0 0 1 12-12h114a12 12 0 0 1 12 12v34z" fill="#E23D3D"/>
    <text x="75" y="76" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="24" fill="#fff">HELLO</text><text x="75" y="91" text-anchor="middle" font-family="Rubik" font-weight="700" font-size="11" fill="#fff">MY NAME IS</text>
    <text x="75" y="130" text-anchor="middle" font-family="Patrick Hand" font-size="24" fill="#1D1A16">the other</text><text x="75" y="154" text-anchor="middle" font-family="Patrick Hand" font-size="24" fill="#1D1A16">one</text></g>`,
  // Youngest: the pacifier that somehow never got thrown out.
  pacifier: `<g transform="rotate(-14 75 120)"><circle cx="75" cy="170" r="30" fill="none" stroke="#FFD23F" stroke-width="12"/><circle cx="75" cy="170" r="30" fill="none" stroke="#fff" stroke-width="3" opacity=".6" stroke-dasharray="30 160"/>
    <path d="M22 108q0-24 26-24h54q26 0 26 24 0 26-26 26H48q-26 0-26-26z" fill="#7FE7F2" stroke="#2F9DAA" stroke-width="4"/><circle cx="46" cy="108" r="7" fill="#2F9DAA" opacity=".5"/><circle cx="104" cy="108" r="7" fill="#2F9DAA" opacity=".5"/>
    <path d="M60 86q-10-20-2-36 6-14 17-14t17 14q8 16-2 36z" fill="#FFE9C9" stroke="#D9B27C" stroke-width="4"/><path d="M68 46q-4 10 0 24" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g>`,
  // Only: the crown.
  crown: `<g transform="rotate(-8 75 110)"><path d="M14 150l-8-84 36 34 33-56 33 56 36-34-8 84z" fill="#000" opacity=".25" transform="translate(4 6)"/><path d="M14 150l-8-84 36 34 33-56 33 56 36-34-8 84z" fill="#FFD23F" stroke="#A66E12" stroke-width="4" stroke-linejoin="round"/>
    <rect x="12" y="146" width="126" height="24" rx="6" fill="#F2A900" stroke="#A66E12" stroke-width="4"/><circle cx="6" cy="66" r="9" fill="#FF6B5B" stroke="#A66E12" stroke-width="3"/><circle cx="75" cy="44" r="10" fill="#FF6B5B" stroke="#A66E12" stroke-width="3"/><circle cx="144" cy="66" r="9" fill="#FF6B5B" stroke="#A66E12" stroke-width="3"/>
    <circle cx="44" cy="158" r="6" fill="#12958F"/><circle cx="75" cy="158" r="6" fill="#E23D3D"/><circle cx="106" cy="158" r="6" fill="#12958F"/><path d="M28 132l-4-40 16 16" fill="none" stroke="#fff" stroke-width="5" opacity=".6" stroke-linecap="round"/></g>`,
  // Oldest daughter: the family calendar, every day spoken for.
  calendar: `<g transform="rotate(5 75 120)"><rect x="6" y="40" width="138" height="150" rx="8" fill="#000" opacity=".25" transform="translate(4 6)"/><rect x="6" y="40" width="138" height="150" rx="8" fill="#fff"/><path d="M6 76V48a8 8 0 0 1 8-8h122a8 8 0 0 1 8 8v28z" fill="#FF6FA5"/>
    <rect x="34" y="30" width="8" height="22" rx="4" fill="#C9CED3"/><rect x="108" y="30" width="8" height="22" rx="4" fill="#C9CED3"/>
    ${[0, 1, 2, 3].map((r) => [0, 1, 2, 3, 4].map((c) => `<rect x="${16 + c * 25}" y="${86 + r * 25}" width="19" height="19" rx="3" fill="#EFE9F7"/>`).join('')).join('')}
    ${[[0, 0], [2, 0], [4, 0], [1, 1], [3, 1], [0, 2], [2, 2], [4, 2], [1, 3], [3, 3]].map(([c, r]) => `<circle cx="${25.5 + c * 25}" cy="${95.5 + r * 25}" r="11" fill="none" stroke="#E23D3D" stroke-width="3"/>`).join('')}</g>`,
  // Twin: two cherries on one stem.
  cherries: `<path d="M74 46q-30 40-34 96M74 46q26 44 34 100" fill="none" stroke="#3F7D2C" stroke-width="6" stroke-linecap="round"/><path d="M74 46q20-26 50-18-14 26-50 18z" fill="#58B043" stroke="#3F7D2C" stroke-width="3"/>
    <circle cx="40" cy="170" r="34" fill="#000" opacity=".25" transform="translate(4 6)"/><circle cx="110" cy="174" r="34" fill="#000" opacity=".25" transform="translate(4 6)"/>
    <circle cx="40" cy="170" r="34" fill="#E0312B" stroke="#8E1B15" stroke-width="4"/><circle cx="110" cy="174" r="34" fill="#E0312B" stroke="#8E1B15" stroke-width="4"/>
    <path d="M22 158q4-12 16-14M92 162q4-12 16-14" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".8"/>`,
};

// A kid's crayon drawing of the family, low on the door.
const CRAYON = `<rect width="330" height="230" rx="4" fill="#000" opacity=".22" transform="translate(5 7)"/><rect width="330" height="230" rx="4" fill="#FFFDF6"/>
  <path d="M0 186q80-16 170-6t160-8v58H0z" fill="#8FD46B"/><circle cx="280" cy="48" r="26" fill="#FFD23F"/><path d="M280 8v-8M318 22l8-8M330 48h8M242 22l-8-8" stroke="#FFD23F" stroke-width="5" stroke-linecap="round"/>
  <g fill="none" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">
    <g stroke="#2A67C4"><circle cx="60" cy="74" r="20"/><path d="M60 94v62M60 112l-26 22M60 112l26 22M60 156l-18 36M60 156l18 36"/></g>
    <g stroke="#E23D3D"><circle cx="128" cy="84" r="18"/><path d="M128 102l-22 60h44zM128 116l-26 16M128 116l26 16M118 162v30M138 162v30"/></g>
    <g stroke="#7B3FB5"><circle cx="190" cy="118" r="14"/><path d="M190 132v36M190 144l-18 12M190 144l18 12M190 168l-12 24M190 168l12 24"/></g>
    <g stroke="#F26B21"><circle cx="238" cy="134" r="11"/><path d="M238 145v28M238 154l-14 10M238 154l14 10M238 173l-9 19M238 173l9 19"/></g>
  </g>`;

// The door itself, edge to edge behind everything: enamel, the freezer
// seam, the handle, the floor, plus whatever else is stuck to it.
const door = (o, { extra, crayon = true } = {}) => `<div class="bleed door${o.bg2 ? ' double' : ''}">
    <svg class="grain" width="1080" height="1920" aria-hidden="true"><filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="7"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .55 0"/></filter><rect width="1080" height="1920" filter="url(#grain)"/></svg>
    <i class="gloss"></i>
    <i class="seam"></i>
    <i class="fhandle"></i>
    ${o.bg2 ? '<i class="split"></i><i class="drawer"></i><i class="dhandle"></i>' : '<i class="handle"></i>'}
    ${extra && EXTRAS[extra] ? svg('extra', '0 0 150 240', EXTRAS[extra]) : ''}
    ${crayon && !o.bg2 ? svg('crayon', '0 0 340 240', CRAYON) : ''}
    <span class="stray" style="--c:#E23D3D;left:520px;top:1560px;--r:-14deg">A</span>
    <span class="stray" style="--c:#FFD23F;left:640px;top:1612px;--r:9deg">B</span>
    <span class="stray" style="--c:#2A67C4;left:770px;top:1548px;--r:-6deg">C</span>
    <i class="kick"></i>
    <i class="floor"></i>
  </div>`;

/* ---------- Slides ---------- */

const ROT = [-1.4, 1.2, 1.5, -1.1, -0.9, 1.3];

// One snapshot on the door: the Pokémon, its name, and why it is here.
const snap = ([name, , why, flag], i) => `      <div class="snap${flag === 'legend' ? ' legend' : ''}" style="--r:${ROT[i % ROT.length]}deg">
        <i class="mag"></i>${flag === 'legend' ? svg('star', '0 0 60 60', '<path d="M30 3l8 17 19 3-14 13 4 19-17-9-17 9 4-19L3 23l19-3z" fill="#FFD23F" stroke="#A66E12" stroke-width="3" stroke-linejoin="round"/><path d="M30 12l5 11 12 2-9 8 2 12-10-6z" fill="#fff" opacity=".55"/>') : ''}
        <div class="pic"><img src="../../sprites/${spriteSlug(name)}.png" alt="${esc(name)}" ${MISSING}></div>
        <h3>${esc(name)}</h3>
        <p class="why">${esc(why)}</p>
      </div>`;

export const itemSlide = (part, it) => {
  for (const [name, , why] of it.team) if (!why) throw new Error(`${it.name}: ${name} needs a reason (the third item in its team entry)`);
  const label = it.label ?? it.name;
  const left = it.team.map((m, i) => [m, i]).filter(([, i]) => i % 2 === 0);
  const right = it.team.map((m, i) => [m, i]).filter(([, i]) => i % 2 === 1);
  return slidePage(`Your Pokémon team if you are ${label}`, `<main class="slide item${it.bg2 ? ' double' : ''}" ${vars(it)}>
  ${door(it, { extra: it.extra })}
  <p class="tape">${esc(it.lead ?? 'Your Pokémon team if you are the')}</p>
  <h1 class="letters" style="font-size:${fitSize(label, 790, 132)}px">${magnets(label, it.letters ?? COVER_LETTERS)}</h1>
  <section class="cols">
    <div class="col a">
${left.map(([m, i]) => snap(m, i)).join('\n')}
      <div class="pad"><i class="mag"></i><b>Comment yours</b><p>${esc(it.ask)}</p></div>
    </div>
    <div class="col b">
      <div class="top">
        <p class="note">${esc(it.tag)}</p>
        ${THINGS[it.thing] ? svg('thing', '0 0 160 160', THINGS[it.thing]) : ''}
      </div>
${right.map(([m, i]) => snap(m, i)).join('\n')}
    </div>
  </section>
</main>`, FONTS);
};

// The family photo on the cover and the closing slide: a big snapshot of
// a Pokémon that is on no team.
const family = (name, caption) => `<div class="snap big">
      <i class="mag"></i><i class="mag two"></i>
      <div class="pic"><img src="../../sprites/cover-${spriteSlug(name)}.png" alt="${esc(name)}" ${MISSING}></div>
      <p class="why">${esc(caption)}</p>
    </div>`;

const partLine = (part) => (part.series?.total > 1 ? `Part ${part.n} of ${part.series.total}` : `Part ${part.n}`);

// The cover: the title spelled in alphabet magnets on a cream door, the
// family photo, a round magnet with the part number and the teaser.
export const coverSlide = (part) => {
  const c = part.cover;
  return slidePage(`${part.title} (cover)`, `<main class="slide cover" ${vars({ accent: '#E23D3D', photo: '#BFE0F2', ...c })}>
  ${door(c)}
  <p class="tape">Your Pokémon team based on your</p>
  <h1 class="letters"><span class="line">${magnets('Birth', COVER_LETTERS)}</span><span class="line">${magnets('Order', COVER_LETTERS, 3)}</span></h1>
  <section class="mid">
    ${family(c.pokemon, c.caption)}
    <div class="side">
      <div class="badge"><span>${esc(partLine(part).replace(/^Part /, ''))}</span><small>Part</small></div>
      <p class="note">${esc(c.tease)}</p>
    </div>
  </section>
  <div class="pad wide"><i class="mag"></i><b>${esc(c.hook)}</b><p>${esc(c.ask)}</p></div>
</main>`, FONTS);
};

// The closing slide: the question in magnets, what to comment, the follow
// strip and the family photo again.
export const closingSlide = (part) => {
  const c = part.closing;
  const lines = c.lines ?? [c.headline];
  let n = 0;
  return slidePage(c.headline, `<main class="slide closing" ${vars({ accent: '#E23D3D', photo: '#BFE0F2', ...c })}>
  ${door(c, { crayon: false })}
  <h1 class="letters">${lines.map((l) => { const s = `<span class="line" style="font-size:${fitSize(l, 780, 180)}px">${magnets(l, CLOSING_LETTERS, n)}</span>`; n += l.length + 2; return s; }).join('')}</h1>
  <div class="pad wide"><i class="mag"></i><b>Comment yours</b><p>${esc(c.sub)}</p></div>
  <p class="tape">${esc(c.follow ?? 'Follow for more Pokémon teams')}</p>
  <section class="mid">
    ${family(c.pokemon ?? part.cover.pokemon, c.caption ?? part.cover.caption)}
    <div class="side">
      ${svg('thing', '0 0 340 240', CRAYON)}
    </div>
  </section>
</main>`, FONTS);
};

export const siteCredits = () => '';
export const assets = () => [];
