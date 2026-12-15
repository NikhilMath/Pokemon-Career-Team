// Slide designs for the Music Genre series: "Your Pokémon team based on
// the music you listen to". Every genre is a record in one collection.
// The slide is its sleeve: the genre is the album title, set in that
// genre's own lettering over that genre's own drawing, and the team is
// the tracklist, three tracks on side A (left) and three on side B.
//
//   A1  B1      each track: its number, the Pokémon, its name and one
//   A2  B2      line on why it made the record
//   A3  B3
//
// The record itself slides out of the sleeve on the right edge, its label
// in the genre's color. The team's legendary (or mythical) is marked and
// outlined in the genre's second color.
//
// A genre in the part files has `look`, one of the keys of LOOKS below: it
// picks the lettering here, the colors in slides/music.css (.g-<look>) and
// the drawing in music/scenes.mjs. A team member is
// [name, [types], reason]; the team's legendary adds 'legendary' (or
// 'mythical') as a fourth item. Its mark says "Headliner", never the word
// legendary: people know one when they see it.
//
// Like every series, the cover, closing slide and caption never say which
// genres are in a part, so people swipe to find theirs.

import { spriteSlug } from '../slides-data.mjs';
import { esc, slidePage, fontLink } from './common.mjs';
import { scene, record } from './music/scenes.mjs';

// Unbounded for track names, the cover and the closing slide. Each genre
// adds one font of its own for its title.
const BASE = fontLink('Unbounded:wght@600;800;900');

// A genre's lettering: the Google Font for its title and the size the
// title is set at. `letters` cuts the title into single letters (emo's
// ransom note).
const LOOKS = {
  country: { font: 'Rye' },
  hiphop: { font: 'Bungee' },
  pop: { font: 'Pacifico' },
  metal: { font: 'Metal+Mania' },
  indie: { font: 'Caveat+Brush' },
  edm: { font: 'Audiowide' },
  kpop: { font: 'Bagel+Fat+One' },
  rock: { font: 'Righteous' },
  rnb: { font: 'Playfair+Display:ital,wght@1,900' },
  emo: { font: 'Special+Elite', letters: true },
};

const img = (name, cover = false) => `<img src="../../sprites/${cover ? 'cover-' : ''}${spriteSlug(name)}.png" alt="${esc(name)}" onerror="this.parentElement.classList.add('missing');this.remove()">`;

const backdrop = (key) => `<div class="bleed bg">${scene(key)}</div>`;

// The record sliding out of the sleeve on the right.
const disc = () => `<div class="bleed disc"><svg class="scene" viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><ellipse cx="1090" cy="1010" rx="250" ry="262" fill="#000" opacity=".35"/>${record(1104, 1000, 240)}</svg></div>`;

const track = (side, i, [name, , why, flag], genre) => {
  if (!why) throw new Error(`${genre}: ${name} needs a reason (the third item in its team entry)`);
  if (flag && flag !== 'legendary' && flag !== 'mythical') throw new Error(`${genre}: ${name} is marked "${flag}", which is not legendary or mythical`);
  const hit = Boolean(flag);
  return `      <article class="track${hit ? ' hit' : ''}">
        <span class="no">${side}${i + 1}</span>${hit ? `\n        <span class="mark">Headliner</span>` : ''}
        <div class="art">${img(name)}</div>
        <h3>${esc(name)}</h3>
        <p class="why">${esc(why)}</p>
      </article>`;
};

const title = (text, look) => (look.letters
  ? [...text].map((ch, i) => `<i class="c${i % 5}">${esc(ch)}</i>`).join('')
  : esc(text));

export const itemSlide = (part, it) => {
  const look = LOOKS[it.look];
  if (!look) throw new Error(`${it.name}: no look called "${it.look}" (have: ${Object.keys(LOOKS).join(', ')})`);
  if (it.team.length !== 6) throw new Error(`${it.name}: a record has 6 tracks but this team has ${it.team.length}`);
  const sides = [['A', it.team.slice(0, 3)], ['B', it.team.slice(3)]];
  return slidePage(`Your Pokémon team if you listen to ${it.name}`, `<main class="slide lp g-${esc(it.look)}">
  ${backdrop(it.look)}
  ${disc()}
  <header class="head">
    <p class="kicker">Your Pokémon team if you listen to</p>
    <h1>${title(it.name, look)}</h1>
    <p class="tag">${esc(it.tagline)}</p>
  </header>
  <section class="sides">
${sides.map(([s, list]) => `    <div class="side">
${list.map((m, i) => track(s, i, m, it.name)).join('\n')}
    </div>`).join('\n')}
  </section>
  <p class="ask"><span>${esc(it.ask ?? `Not your genre? Comment it for Part ${part.n + 1}.`)}</span></p>
</main>`, BASE + fontLink(look.font));
};

// The cover: the part number, the title with MUSIC huge, the collection
// (ten blank sleeves in the ten colors, a record on top) with a mascot
// that is on no team, then the question and the comment ask.
export const coverSlide = (part) => {
  const c = part.cover;
  return slidePage(`${part.title} (cover)`, `<main class="slide cover">
  ${backdrop('cover')}
  <p class="part"><span>Part ${part.n}</span></p>
  <h1><span class="l1">${esc(c.lines[0])}</span><span class="l2">${esc(c.lines[1])}</span><span class="l3">${esc(c.lines[2])}</span><span class="l4">${esc(c.lines[3])}</span></h1>
  <div class="hero">${c.pokemon ? img(c.pokemon, true) : ''}</div>
  <p class="hook">${esc(c.hook)}</p>
  <p class="sub">${esc(c.sub)}</p>
</main>`, BASE);
};

// The closing slide: the question, what to comment and the follow line
// over the same collection.
export const closingSlide = (part) => {
  const c = part.closing;
  const words = c.headline.split(' ');
  const last = words.splice(-2).join(' ');
  return slidePage(c.headline, `<main class="slide closing">
  ${backdrop('closing')}
  <h1>${esc(words.join(' '))} <em>${esc(last)}</em></h1>
  <p class="sub">${esc(c.sub)}</p>
  <div class="hero">${img(c.pokemon ?? part.cover.pokemon, true)}</div>
  <p class="part"><span>${esc(c.follow ?? `Follow for Part ${part.n + 1}`)}</span></p>
</main>`, BASE);
};

export const siteCredits = () => '';
export const assets = () => [];
