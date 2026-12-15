// Slide designs for the NFL Team series: "Your NFL team's Pokémon team".
// This series is a matchup: rivals play each other, and real type advantage
// decides who wins. It looks like a night game on television: a stadium
// under floodlights, a jumbotron hung over the field, a scorebug and a
// ticker along the bottom, with the field split down the middle in the two
// teams' colors.
//
// A rivalry is two slides, set by `kind`:
//   'kickoff'  both teams, three Pokémon a side facing each other across
//              the middle, each with its name and why it is on that team
//   'final'    the three drives (the pairs from the kickoff, in order).
//              Each is won by type advantage and is worth a touchdown, so
//              the scorebug under them reads 14 to 7 (or 21 to 0), then the
//              winner. The loser of a drive is greyed out.
//
// An item has `home` and `away` ({ name, color, accent, emblem, team }),
// `drives` ([{ beats: [attacking type, defending type], why }]), `tagline`,
// `weather` and `game` (its number in the part). See scripts/nfl/part-1.mjs.
// The winner of a drive is worked out here from `beats` and checked against
// the games' type chart, so a slide can never claim something untrue.
//
// No logos, helmets or wordmarks: team names, team colors and the small
// original emblems in nfl/art.mjs. The cover and closing slide play on a
// plain green field and never name a team.

import { spriteSlug } from '../slides-data.mjs';
import { esc, slidePage, fontLink } from './common.mjs';
import { stadium, emblem } from './nfl/art.mjs';

// Kanit, heavy and slanted, for everything on the scoreboards; Rubik (always
// loaded) for the reasons.
const FONTS = fontLink('Kanit:ital,wght@0,600;0,800;1,600;1,700;1,800;1,900');

// The games' type colors, for the two types that decide a drive.
const TYPE = {
  Normal: '#A8A77A', Fire: '#EE8130', Water: '#6390F0', Electric: '#F7D02C', Grass: '#7AC74C',
  Ice: '#96D9D6', Fighting: '#C22E28', Poison: '#A33EA1', Ground: '#E2BF65', Flying: '#A98FF3',
  Psychic: '#F95587', Bug: '#A6B91A', Rock: '#B6A136', Ghost: '#735797', Dragon: '#6F35FC',
  Dark: '#705746', Steel: '#B7B7CE', Fairy: '#D685AD',
};
const LIGHT_TYPES = ['Electric', 'Ice', 'Ground', 'Steel', 'Normal', 'Grass', 'Bug', 'Fairy', 'Flying', 'Rock'];

// The type chart, by attacking type: s = super effective against, h = not
// very effective against, z = no effect on.
const CHART = {
  Normal: { h: ['Rock', 'Steel'], z: ['Ghost'] },
  Fire: { s: ['Grass', 'Ice', 'Bug', 'Steel'], h: ['Fire', 'Water', 'Rock', 'Dragon'] },
  Water: { s: ['Fire', 'Ground', 'Rock'], h: ['Water', 'Grass', 'Dragon'] },
  Electric: { s: ['Water', 'Flying'], h: ['Electric', 'Grass', 'Dragon'], z: ['Ground'] },
  Grass: { s: ['Water', 'Ground', 'Rock'], h: ['Fire', 'Grass', 'Poison', 'Flying', 'Bug', 'Dragon', 'Steel'] },
  Ice: { s: ['Grass', 'Ground', 'Flying', 'Dragon'], h: ['Fire', 'Water', 'Ice', 'Steel'] },
  Fighting: { s: ['Normal', 'Ice', 'Rock', 'Dark', 'Steel'], h: ['Poison', 'Flying', 'Psychic', 'Bug', 'Fairy'], z: ['Ghost'] },
  Poison: { s: ['Grass', 'Fairy'], h: ['Poison', 'Ground', 'Rock', 'Ghost'], z: ['Steel'] },
  Ground: { s: ['Fire', 'Electric', 'Poison', 'Rock', 'Steel'], h: ['Grass', 'Bug'], z: ['Flying'] },
  Flying: { s: ['Grass', 'Fighting', 'Bug'], h: ['Electric', 'Rock', 'Steel'] },
  Psychic: { s: ['Fighting', 'Poison'], h: ['Psychic', 'Steel'], z: ['Dark'] },
  Bug: { s: ['Grass', 'Psychic', 'Dark'], h: ['Fire', 'Fighting', 'Poison', 'Flying', 'Ghost', 'Steel', 'Fairy'] },
  Rock: { s: ['Fire', 'Ice', 'Flying', 'Bug'], h: ['Fighting', 'Ground', 'Steel'] },
  Ghost: { s: ['Psychic', 'Ghost'], h: ['Dark'], z: ['Normal'] },
  Dragon: { s: ['Dragon'], h: ['Steel'], z: ['Fairy'] },
  Dark: { s: ['Psychic', 'Ghost'], h: ['Fighting', 'Dark', 'Fairy'] },
  Steel: { s: ['Ice', 'Rock', 'Fairy'], h: ['Fire', 'Water', 'Electric', 'Steel'] },
  Fairy: { s: ['Fighting', 'Dragon', 'Dark'], h: ['Fire', 'Poison', 'Steel'] },
};
// How hard one attacking type hits a Pokémon with these types.
const hit = (attack, types) => types.reduce((m, t) => {
  const c = CHART[attack];
  if (!c || !CHART[t]) throw new Error(`Unknown type "${c ? t : attack}"`);
  return m * (c.s?.includes(t) ? 2 : c.h?.includes(t) ? 0.5 : c.z?.includes(t) ? 0 : 1);
}, 1);
const best = (from, to) => Math.max(...from.map((t) => hit(t, to)));

// Who wins each drive: 'a' (home) or 'b' (away). `beats` has to hold in the
// games, or the slide is not drawn.
const results = (it) => {
  const { home, away, drives } = it;
  if (home.team.length !== 3 || away.team.length !== 3 || drives.length !== 3) throw new Error(`${it.name}: needs three Pokémon a side and three drives`);
  return drives.map((d, i) => {
    const [atk, def] = d.beats;
    const h = home.team[i], a = away.team[i];
    const fits = (w, l) => w[1].includes(atk) && l[1].includes(def);
    const winner = fits(h, a) && !fits(a, h) ? 'a' : fits(a, h) && !fits(h, a) ? 'b' : null;
    if (!winner) throw new Error(`${it.name}, drive ${i + 1}: "${atk} beats ${def}" does not point at one of ${h[0]} (${h[1].join('/')}) and ${a[0]} (${a[1].join('/')})`);
    const [w, l] = winner === 'a' ? [h, a] : [a, h];
    if (hit(atk, l[1]) < 2) throw new Error(`${it.name}, drive ${i + 1}: ${atk} is not super effective against ${l[0]} (${l[1].join('/')})`);
    if (best(l[1], w[1]) >= 2) throw new Error(`${it.name}, drive ${i + 1}: ${l[0]} hits ${w[0]} super effectively too, so the drive is not clear`);
    return winner;
  });
};

// Dark or white text, whichever reads on a color.
const inkOn = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return r * 0.299 + g * 0.587 + b * 0.114 > 150 ? '#090B12' : '#fff';
};
const vars = (a, b) => `style="--a:${esc(a.color)};--a2:${esc(a.accent)};--ai:${inkOn(a.accent)};--b:${esc(b.color)};--b2:${esc(b.accent)};--bi:${inkOn(b.accent)}"`;

const art = (name, cover = false) => `<img src="../../sprites/${cover ? 'cover-' : ''}${spriteSlug(name)}.png" alt="${esc(name)}" onerror="this.parentElement.classList.add('missing');this.remove()">`;

// Long words shrink to stay on one line: the largest size at which `text`
// fits in `width` pixels of Kanit capitals. The stylesheet caps it.
const fit = (text, width, em = 0.64) => `style="--fit:${Math.floor(width / (text.length * em))}px"`;

// Both names of a rivalry are set at one size: the one the longer fits at.
const longer = (a, b) => (a.name.length >= b.name.length ? a.name : b.name);

const backdrop = (o) => `<div class="bleed bg">${stadium(o)}</div>`;

// The plain green field of the cover and the closing slide.
const TURF = { color: '#14713B', accent: '#FFD60A', emblem: 'ball' };

// The line along the bottom of a slide, like a sports ticker.
const ticker = (tag, text) => `<footer class="ticker"><b>${esc(tag)}</b><span>${esc(text)}</span></footer>`;

// ---------- The kickoff: both teams ----------

const player = (side, [name, , why], team) => {
  if (!why) throw new Error(`${team}: ${name} needs a reason (the third item in its team entry)`);
  return `      <figure class="mon ${side}">
        <div class="art">${art(name)}</div>
        <figcaption><span class="name" ${fit(name, 372, 0.6)}>${esc(name)}</span><span class="why">${esc(why)}</span></figcaption>
      </figure>`;
};

const kickoffSlide = (part, it) => {
  const { home: a, away: b } = it;
  results(it);
  return slidePage(`${a.name} vs ${b.name}`, `<main class="slide kickoff" ${vars(a, b)}>
  ${backdrop({ a, b, weather: it.weather, seed: it.game })}
  <header class="board">
    <p class="strip"><b>Game ${it.game}</b><span>${esc(it.tagline)}</span></p>
    <h1 class="teams">
      <span class="tm a">${emblem(a.emblem)}<i ${fit(longer(a, b), 640)}>${esc(a.name)}</i></span>
      <span class="tm b"><i ${fit(longer(a, b), 640)}>${esc(b.name)}</i>${emblem(b.emblem)}</span>
      <em class="vs">vs</em>
    </h1>
  </header>
  <section class="lineup">
${a.team.map((m, i) => `    <div class="pair">
${player('a', m, a.name)}
      <b class="x">vs</b>
${player('b', b.team[i], b.name)}
    </div>`).join('\n')}
  </section>
  ${ticker('Your call', 'Who wins this one? Comment it, then swipe for the final.')}
</main>`, FONTS);
};

// ---------- The final: three drives and the score ----------

const typeWord = (t) => `<b class="type" style="background:${TYPE[t]};color:${LIGHT_TYPES.includes(t) ? '#10131A' : '#fff'}">${esc(t)}</b>`;

const finalSlide = (part, it) => {
  const { home: a, away: b } = it;
  const won = results(it);
  const score = { a: 0, b: 0 };
  const corner = (side, [name], win) => `<div class="corner ${side} ${win ? 'won' : 'lost'}">
        <div class="art">${art(name)}</div>
        <span class="name" ${fit(name, 200, 0.6)}>${esc(name)}</span>
        <span class="tag">${win ? 'Touchdown' : 'Stopped'}</span>
      </div>`;
  const plays = it.drives.map((d, i) => {
    const w = won[i];
    score[w] += 7;
    return `    <article class="play win-${w}">
      ${corner('a', a.team[i], w === 'a')}
      <div class="call">
        <p class="dn">Drive ${i + 1}</p>
        <p class="rule">${typeWord(d.beats[0])}<i>beats</i>${typeWord(d.beats[1])}</p>
        <p class="why">${esc(d.why)}</p>
        <p class="run"><b class="a">${score.a}</b><b class="b">${score.b}</b></p>
      </div>
      ${corner('b', b.team[i], w === 'b')}
    </article>`;
  });
  const w = score.a > score.b ? 'a' : 'b';
  const [champ, wins] = [w === 'a' ? a : b, Math.max(score.a, score.b) / 7];
  const row = (side, t) => `<div class="row ${side} ${side === w ? 'won' : 'lost'}">
      <span class="mark">${emblem(t.emblem)}</span>
      <em ${fit(t.name, 420)}>${esc(t.name)}</em>
      ${side === w ? '<span class="w">Winner</span>' : ''}
      <strong>${score[side]}</strong>
    </div>`;
  return slidePage(`${a.name} vs ${b.name}: the final`, `<main class="slide final win-${w}" ${vars(a, b)}>
  ${backdrop({ a, b, weather: it.weather, seed: it.game + 40 })}
  <header class="board">
    <p class="strip"><b>Final</b><span>Three drives. Type advantage scores.</span></p>
    <h1 class="teams">
      <span class="tm a"><i ${fit(longer(a, b), 296)}>${esc(a.name)}</i></span>
      <span class="tm b"><i ${fit(longer(a, b), 296)}>${esc(b.name)}</i></span>
      <em class="vs">vs</em>
    </h1>
  </header>
  <section class="drives">
${plays.join('\n')}
  </section>
  <section class="bug">
    ${row('a', a)}
    ${row('b', b)}
  </section>
  <p class="champ"><b ${fit(`${champ.name} win`, 520)}>${esc(champ.name)} win</b><span>${wins === 3 ? 'A clean sweep' : `${wins} drives to ${3 - wins}`}</span></p>
  ${ticker('Robbed?', 'Comment who really wins this one.')}
</main>`, FONTS);
};

export const itemSlide = (part, it) => (it.kind === 'final' ? finalSlide(part, it) : kickoffSlide(part, it));

// ---------- Cover ----------
// The jumbotron asks the question and two rivals that are on no team face
// off at midfield. No team is named.
export const coverSlide = (part) => {
  const c = part.cover;
  const [l1, l2, l3] = c.lines;
  return slidePage(`${part.title} (cover)`, `<main class="slide cover" ${vars(TURF, TURF)}>
  ${backdrop({ a: TURF, b: TURF, seed: 91, weather: 'stars' })}
  <header class="board">
    <p class="strip"><b>Part ${part.n}</b><span>${esc(c.kicker)}</span></p>
    <h1>
      <span class="l1" ${fit(l1, 770, 0.6)}>${esc(l1)}</span>
      <span class="l2"><em class="vs">vs</em><i ${fit(l2, 590, 0.6)}>${esc(l2)}</i></span>
      <span class="l3" ${fit(l3, 770, 0.62)}>${esc(l3)}</span>
    </h1>
  </header>
  <section class="faceoff">
    <div class="hero left"><div class="art">${art(c.pokemon, true)}</div></div>
    <b class="q">?</b>
    <div class="hero right"><div class="art">${art(c.rival, true)}</div></div>
  </section>
  <ul class="rules">${c.rules.map((r) => `<li>${esc(r)}</li>`).join('')}</ul>
  <p class="hook">${esc(c.hook)}</p>
  ${ticker('Your call', c.ask)}
</main>`, FONTS);
};

// ---------- Closing ----------
// The same board with an empty scorebug: the next game is the viewer's.
export const closingSlide = (part) => {
  const c = part.closing;
  const words = c.headline.split(' ');
  const last = words.pop();
  return slidePage(c.headline, `<main class="slide closing" ${vars(TURF, TURF)}>
  ${backdrop({ a: TURF, b: TURF, seed: 57, weather: 'confetti' })}
  <header class="board">
    <p class="strip"><b>Part ${part.n}</b><span>That’s the final whistle</span></p>
    <h1><span class="l1">${esc(words.join(' '))}</span><span class="l3">${esc(last)}</span></h1>
  </header>
  <section class="bug">
    <div class="row a"><span class="mark">${emblem('ball')}</span><em>Your team</em><strong>?</strong></div>
    <div class="row b"><span class="mark">${emblem('ball')}</span><em>Its rival</em><strong>?</strong></div>
  </section>
  <p class="sub">${esc(c.sub)}</p>
  <p class="note">${esc(c.note)}</p>
  <p class="follow">${esc(c.follow ?? `Follow for Part ${part.n + 1}`)}</p>
</main>`, FONTS);
};

export const siteCredits = () => '';
export const assets = () => [];
