// Slide designs for the zodiac series. Same bones as the careers slides
// (big title, six Pokémon with a white outline, a row under the team, a
// cover with a Part badge and a closing slide), but set in a night sky:
// every slide has a star field, each sign's constellation sits behind its
// team, and three personality traits take the place of the job photos.

import { spriteSlug } from '../slides-data.mjs';
import { esc, slidePage, member } from './common.mjs';

// Dates are the usual tropical-zodiac ranges. Constellations are simplified
// stick figures on a 100x100 grid, as lists of connected points.
export const SIGNS = {
  Aries:       { glyph: '♈', dates: 'Mar 21 – Apr 19', element: 'Fire',  lines: [[[8, 42], [52, 30], [74, 38], [88, 56]]] },
  Taurus:      { glyph: '♉', dates: 'Apr 20 – May 20', element: 'Earth', lines: [[[8, 10], [38, 46], [50, 58]], [[92, 22], [60, 46], [50, 58]], [[50, 58], [58, 78], [44, 94]]] },
  Gemini:      { glyph: '♊', dates: 'May 21 – Jun 20', element: 'Air',   lines: [[[22, 8], [26, 38], [30, 66], [22, 94]], [[60, 4], [64, 34], [68, 62], [76, 90]], [[26, 38], [64, 34]], [[30, 66], [16, 76]], [[68, 62], [86, 70]]] },
  Cancer:      { glyph: '♋', dates: 'Jun 21 – Jul 22', element: 'Water', lines: [[[50, 52], [46, 12]], [[50, 52], [18, 88]], [[50, 52], [82, 82]]] },
  Leo:         { glyph: '♌', dates: 'Jul 23 – Aug 22', element: 'Fire',  lines: [[[74, 18], [62, 8], [48, 14], [48, 28], [58, 38], [62, 52], [32, 56], [8, 72], [36, 78], [62, 52]]] },
  Virgo:       { glyph: '♍', dates: 'Aug 23 – Sep 22', element: 'Earth', lines: [[[6, 30], [28, 40], [44, 34], [56, 50], [72, 44], [94, 54]], [[44, 34], [38, 12]], [[56, 50], [60, 74], [78, 92]]] },
  Libra:       { glyph: '♎', dates: 'Sep 23 – Oct 22', element: 'Air',   lines: [[[50, 8], [22, 40], [78, 40], [50, 8]], [[22, 40], [16, 76]], [[78, 40], [84, 70]]] },
  Scorpio:     { glyph: '♏', dates: 'Oct 23 – Nov 21', element: 'Water', lines: [[[8, 8], [16, 20], [26, 12]], [[16, 20], [22, 32], [30, 42], [42, 48], [50, 58], [54, 70], [60, 82], [72, 92], [86, 88], [92, 74]]] },
  Sagittarius: { glyph: '♐', dates: 'Nov 22 – Dec 21', element: 'Fire',  lines: [[[30, 40], [46, 30], [62, 40], [62, 66], [30, 66], [30, 40]], [[62, 40], [84, 34], [90, 56], [62, 66]], [[30, 40], [10, 54], [30, 66]], [[46, 30], [52, 12]]] },
  Capricorn:   { glyph: '♑', dates: 'Dec 22 – Jan 19', element: 'Earth', lines: [[[8, 24], [30, 70], [62, 82], [92, 28], [70, 46], [40, 46], [8, 24]]] },
  Aquarius:    { glyph: '♒', dates: 'Jan 20 – Feb 18', element: 'Air',   lines: [[[6, 20], [28, 30], [44, 24], [56, 40], [50, 60], [66, 70], [80, 64], [92, 86]], [[44, 24], [62, 12]]] },
  Pisces:      { glyph: '♓', dates: 'Feb 19 – Mar 20', element: 'Water', lines: [[[14, 22], [50, 86], [86, 60]], [[14, 22], [6, 12], [16, 4], [26, 12], [14, 22]], [[86, 60], [80, 50], [90, 44], [98, 54], [86, 60]]] },
};

// U+FE0E asks for the plain text glyph, not the emoji.
const glyph = (sign) => `${SIGNS[sign].glyph}&#xFE0E;`;
const article = (sign) => (/^[AEIOU]/.test(sign) ? 'an' : 'a');

// A fixed scatter of stars per slide (seeded, so every build is the same).
function rng(seed) {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

const sky = (seed, count = 140) => {
  const r = rng(seed);
  const stars = Array.from({ length: count }, () => {
    const big = r() < 0.12;
    return `<circle cx="${Math.round(r() * 1080)}" cy="${Math.round(r() * 1920)}" r="${big ? (3 + r() * 2).toFixed(1) : (1 + r() * 1.6).toFixed(1)}" opacity="${(0.35 + r() * 0.6).toFixed(2)}"/>`;
  });
  return `<svg class="sky bleed" viewBox="0 0 1080 1920" fill="#fff" aria-hidden="true">${stars.join('')}</svg>`;
};

// The sign's constellation, large and faint behind its team.
const constellation = (sign) => {
  const { lines } = SIGNS[sign];
  const pts = [...new Map(lines.flat().map((p) => [p.join(), p])).values()];
  return `<svg class="constellation bleed" viewBox="-4 -4 108 108" aria-hidden="true">
    ${lines.map((l) => `<polyline points="${l.map((p) => p.join(',')).join(' ')}"/>`).join('')}
    ${pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6"/>`).join('')}
  </svg>`;
};

export const itemSlide = (part, s) => slidePage(`Your Pokémon team if you’re ${article(s.sign)} ${s.sign}`, `<main class="slide sign" style="--bg:${s.bg}">
  ${sky(s.sign)}
  ${constellation(s.sign)}
  <header>
    <div class="label-row">
      <p class="label">Your Pokémon team if you’re ${article(s.sign)}…</p>
      <div class="glyph" aria-hidden="true">${glyph(s.sign)}</div>
    </div>
    <h1 class="title">${esc(s.sign)}</h1>
    <p class="subtitle">${SIGNS[s.sign].dates} · ${SIGNS[s.sign].element} sign</p>
  </header>
  <section class="team">
${s.team.map(member).join('\n')}
  </section>
  <ul class="traits">
${s.traits.map((t) => `    <li>${esc(t)}</li>`).join('\n')}
  </ul>
  <footer class="cta">Tag ${article(s.sign)} ${esc(s.sign)} who needs to see this.</footer>
</main>`);

// The 12 signs around the cover Pokémon, this part's four lit up.
const wheel = (part) => {
  const all = Object.keys(SIGNS);
  const here = new Set(part.signs.map((s) => s.sign));
  return `<svg class="wheel bleed" viewBox="-500 -500 1000 1000" aria-hidden="true">
    <circle r="440"/><circle r="300"/>
    ${all.map((sign, i) => {
      const a = ((i + 0.5) / 12) * 2 * Math.PI - Math.PI / 2;
      return `<text x="${(380 * Math.cos(a)).toFixed(1)}" y="${(380 * Math.sin(a)).toFixed(1)}"${here.has(sign) ? ' class="on"' : ''}>${glyph(sign)}</text>`;
    }).join('')}
  </svg>`;
};

// On the cover and closing slide: follow so you see the next part (or the
// next series, after the last part).
const follow = (part) => part.n < part.series.total
  ? `<p class="follow">Follow so you don’t miss Part ${part.n + 1}</p>`
  : '<p class="follow">Follow for the next series</p>';

export const coverSlide = (part) => slidePage(`${part.title} (cover)`, `<main class="slide cover" style="--bg:${part.cover.bg}">
  ${sky(`cover-${part.n}`, 180)}
  ${wheel(part)}
  <p class="part-badge">Part ${part.n} of ${part.series.total}</p>
  <h1>${part.cover.lines.map(esc).join('<br>')}</h1>
  <img class="hero" src="../../sprites/cover-${spriteSlug(part.cover.pokemon)}.png" alt="${esc(part.cover.pokemon)}">
  <ul class="cover-signs">
${part.signs.map((s) => `    <li style="--c:${s.bg}"><span aria-hidden="true">${glyph(s.sign)}</span>${esc(s.sign)}</li>`).join('\n')}
  </ul>
  ${follow(part)}
</main>`);

const list = (names) => names.length > 1 ? `${names.slice(0, -1).join(', ')} and ${names.at(-1)}` : names[0];

export const closingSlide = (part) => {
  const next = part.series.parts[part.n];
  const headline = next ? `${list(next.signs.map((s) => s.sign))} are next` : 'That’s all 12 signs';
  return slidePage(headline, `<main class="slide closing" style="--bg:${part.closing.bg}">
  ${sky(`closing-${part.n}`, 180)}
  <div class="glyphs" aria-hidden="true">${part.signs.map((s) => `<span style="--c:${s.bg}">${glyph(s.sign)}</span>`).join('')}</div>
  <h1>${esc(headline)}</h1>
  <p>${esc(part.closing.sub)}</p>
  ${follow(part)}
</main>`);
};

export const siteCredits = () => '';
export const assets = () => [];
