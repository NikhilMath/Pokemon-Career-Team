// Slide designs for the Pokémon GO best attacking team series. Each part
// is one type, with raid (PvE) teams of its strongest attackers, each ranked
// #1 to #6: Shadows only, Megas only, Legendaries only, Regular only, and
// the best team possible at the end.
//
// Raid-battle look: a dark slide in the team's own colors, its name huge
// and faint behind the team, and six cards, each with the Pokémon on a
// glow (gold for Megas, purple for Shadows), its rank, a Mega or Shadow
// tag and its best fast and charged move. A move marked * in the data
// needs an Elite TM, and the slide explains the * under the cards.
//
// The cover is a Raid Pass with the type stamped on it and the part number
// in a hexagon. The closing slide asks what type to do next. Like every
// series, the cover and caption never say who is on a team.

import { spriteSlug, ICONS } from '../slides-data.mjs';
import { esc, slidePage, fontLink } from './common.mjs';

const FONTS = fontLink('Russo+One');

// Each type's colors. Add a type here when its part is made.
const TYPES = {
  Fire: { c: '#F97316', c2: '#FDBA74', icon: ICONS.flame },
  Dragon: { c: '#6366F1', c2: '#A5B4FC', icon: ICONS.claw },
};
const typeOf = (t) => {
  if (!TYPES[t]) throw new Error(`No colors for the ${t} type yet (add it to TYPES in templates/attackers.mjs)`);
  return TYPES[t];
};

const ALL_TYPES = ['Normal', 'Fire', 'Water', 'Grass', 'Electric', 'Ice', 'Fighting', 'Poison', 'Ground',
  'Flying', 'Psychic', 'Bug', 'Rock', 'Ghost', 'Dragon', 'Dark', 'Steel', 'Fairy'];

const icon = (svg) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${svg}</svg>`;
const hex = (inner, cls) => `<div class="hex ${cls}">${inner}</div>`;
const art = (name) => `../../sprites/${spriteSlug(name)}.png`;

// Embers rising from the bottom, placed the same way on every export.
const embers = (seed) => {
  let x = seed * 9301 + 49297;
  const rnd = () => ((x = (x * 9301 + 49297) % 233280) / 233280);
  return `<svg class="embers bleed" viewBox="0 0 1080 1920" aria-hidden="true">${
    Array.from({ length: 34 }, () => {
      const r = 3 + rnd() * 9;
      return `<circle cx="${Math.round(rnd() * 1080)}" cy="${Math.round(700 + rnd() * 1220)}" r="${r.toFixed(1)}" opacity="${(0.15 + rnd() * 0.5).toFixed(2)}"/>`;
    }).join('')}</svg>`;
};

const vars = (part, it) => {
  const t = typeOf(part.type);
  return `--bg:${it?.bg ?? t.c};--bg2:${it?.bg2 ?? '#120804'};--type:${t.c};--type2:${t.c2}`;
};

const card = ([sprite, , m], i) => {
  const form = m.form ? m.form.toLowerCase() : 'plain';
  return `    <li class="card ${form}">
      <span class="card-rank">#${i + 1}</span>
      ${m.form ? `<span class="form">${esc(m.form)}</span>` : ''}
      <div class="art"><img src="${art(sprite)}" alt="${esc([m.form, m.name].filter(Boolean).join(' '))}" onerror="this.parentElement.classList.add('missing');this.remove()"></div>
      <p class="card-name">${esc(m.name)}</p>
      <p class="card-moves${m.moves.join(' + ').length > 30 ? ' long' : ''}">${esc(m.moves[0])} <span>+</span> ${esc(m.moves[1])}</p>
    </li>`;
};

const follow = () => '<p class="follow">Follow for the next type</p>';

export const itemSlide = (part, it) => slidePage(`Best ${part.type} raid team: ${it.label}`, `<main class="slide team-slide" style="${vars(part, it)}">
  ${embers(part.items.indexOf(it) + 1)}
  <div class="big-word bleed" aria-hidden="true">${esc(it.label)}</div>
  <header>
    <div class="top">
      ${hex(icon(typeOf(part.type).icon), 'type-hex')}
      <p class="label${part.type.length > 4 ? ' long' : ''}">Best ${esc(part.type)} raid team in Pokémon GO</p>
    </div>
    <h1 class="title" style="font-size:${Math.min(120, Math.floor(800 / (it.label.length * 0.6)))}px">${esc(it.label)}</h1>
  </header>
  <ol class="cards">
${it.team.map(card).join('\n')}
  </ol>
  ${it.team.some(([, , m]) => m.moves.some((mv) => mv.endsWith('*'))) ? '<p class="elite">* Elite TM move</p>' : ''}
  <footer class="cta">Comment what type I should do next</footer>
</main>`, FONTS);

// A Raid Pass with the type stamped on it.
export const coverSlide = (part) => slidePage(`${part.title} (cover)`, `<main class="slide cover" style="${vars(part)}">
  ${embers(0)}
  <p class="eyebrow">Pokémon GO</p>
  <h1>Best attacking<br><span>team</span></h1>
  <div class="pass">
    <div class="pass-head">
      <span>Raid Pass</span>
      ${hex(`<small>Part</small>${part.n}`, 'part')}
    </div>
    <img class="pass-hero" src="../../sprites/cover-${spriteSlug(part.cover.pokemon)}.png" alt="${esc(part.cover.pokemon)}">
    <div class="stamp"><span class="stamp-icon">${icon(typeOf(part.type).icon)}</span>${esc(part.type)} type</div>
    <p class="pass-note">${esc(part.cover.note)}</p>
  </div>
  <p class="ask">${esc(part.cover.ask)}</p>
  ${follow()}
</main>`, FONTS);

// What type next? Every type's chip, with this part's filled in.
export const closingSlide = (part) => slidePage(part.closing.headline, `<main class="slide closing" style="${vars(part)}">
  ${embers(9)}
  <p class="eyebrow">Pokémon GO</p>
  <h1>${esc(part.closing.headline)}</h1>
  <ul class="types">
${ALL_TYPES.map((t) => `    <li${t === part.type ? ' class="done"' : ''}>${t}</li>`).join('\n')}
  </ul>
  <p class="sub">${esc(part.closing.sub)}</p>
</main>`, FONTS);

export const siteCredits = () => ' Rankings from <a href="https://db.pokemongohub.net" rel="noopener">Pokémon GO Hub</a>.';
export const assets = () => [];
