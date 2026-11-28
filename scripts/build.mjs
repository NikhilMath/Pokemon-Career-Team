// Writes slides/*.html (one file per slide) and the website's index.html
// from slides-data.mjs.

import { writeFile, mkdir, readdir, rm, readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { SERIES_TITLE, TYPE_COLORS, ICONS, BACKDROPS, COVER, JOBS, CLOSING, spriteSlug } from './slides-data.mjs';

const ROOT = fileURLToPath(new URL('..', import.meta.url));

// Cache-busting: GitHub Pages lets browsers keep files for 10 minutes, so
// every asset URL on the site carries a hash of whatever it's made from.
// A new build changes the hash and phones/browsers fetch the fresh file.
async function hashOf(paths) {
  const h = createHash('sha1');
  for (const p of paths) h.update(await readFile(join(ROOT, p)).catch(() => ''));
  return h.digest('hex').slice(0, 8);
}
const spriteFiles = (await readdir(join(ROOT, 'sprites')).catch(() => []))
  .filter((f) => f.endsWith('.png')).sort().map((f) => `sprites/${f}`);
// The PNGs are rendered from the slide data, template, styles and sprites.
const V_SLIDES = await hashOf(['scripts/slides-data.mjs', 'scripts/build.mjs', 'slides/slides.css', ...spriteFiles]);
const V_CSS = await hashOf(['assets/site.css']);
const V_JS = await hashOf(['assets/site.js']);

const esc = (s) => String(s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

const FONT_LINKS = `<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Rubik:wght@500;700;900&display=swap" rel="stylesheet">`;

const slidePage = (title, body) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=1080">
<title>${esc(title)}</title>
${FONT_LINKS}
<link rel="stylesheet" href="slides.css">
</head>
<body>
${body}
</body>
</html>
`;

const icon = (name) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[name]}</svg>`;

const member = ([name, types]) => {
  const badges = types
    .map((t) => `<span class="type" style="--type:${TYPE_COLORS[t]}">${esc(t)}</span>`)
    .join('');
  return `    <article class="mon">
      <div class="art"><svg class="backdrop" viewBox="0 0 272 272" aria-hidden="true"><use href="#backdrop"/></svg><img src="../sprites/${spriteSlug(name)}.png" alt="${esc(name)}" onerror="this.parentElement.classList.add('missing');this.remove()"></div>
      <h2 class="name">${esc(name)}</h2>
      <div class="types">${badges}</div>
    </article>`;
};

const jobSlide = (j) => slidePage(`Your Pokémon team if you’re a ${j.job}`, `<main class="slide job" style="--bg:${j.bg};--fg:${j.fg}">
  <svg width="0" height="0" style="position:absolute" aria-hidden="true"><symbol id="backdrop" viewBox="0 0 272 272">${BACKDROPS[j.backdrop]}</symbol></svg>
  <header>
    <div class="label-row">
      <p class="label">Your Pokémon team if you’re a…</p>
      <div class="icon" aria-hidden="true">${icon(j.icon)}</div>
    </div>
    <h1 class="title">${esc(j.job)}</h1>
    <p class="subtitle">${esc(j.subtitle)}</p>
  </header>
  <section class="team bd-${j.backdrop}">
${j.team.map(member).join('\n')}
  </section>
  <footer class="cta">Which team is yours? Drop your job in the comments.</footer>
</main>`);

// Faint Pokéball behind the cover headline.
const POKEBALL = `<svg class="pokeball bleed" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="7" aria-hidden="true">
    <circle cx="50" cy="50" r="45"/><path d="M5 50h31M64 50h31"/><circle cx="50" cy="50" r="13"/>
  </svg>`;

const coverSlide = () => slidePage(`${SERIES_TITLE} (cover)`, `<main class="slide cover" style="--bg:${COVER.bg};--fg:#FFFFFF">
  ${POKEBALL}
  <h1>${COVER.lines.map(esc).join('<br>')}</h1>
  <img class="hero" src="../sprites/cover-${spriteSlug(COVER.pokemon)}.png" alt="${esc(COVER.pokemon)}">
</main>`);

const closingSlide = () => slidePage(CLOSING.headline, `<main class="slide closing" style="--bg:${CLOSING.bg};--fg:#FFFFFF">
  <div class="bars" aria-hidden="true">${JOBS.map((j) => `<span style="--c:${j.bg}"></span>`).join('')}</div>
  <h1>${esc(CLOSING.headline)}</h1>
  <p>${esc(CLOSING.sub)}</p>
</main>`);

// ---------- Website ----------

const SLIDES = [
  { file: COVER.file, label: 'Cover', color: COVER.bg },
  ...JOBS.map((j) => ({ file: j.file, label: j.job, color: j.bg })),
  { file: CLOSING.file, label: 'Closing slide', color: '#FFFFFF' },
];

const indexPage = () => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(SERIES_TITLE)}</title>
<meta name="description" content="${SLIDES.length} TikTok slideshow slides. Download every slide at 1080×1920.">
<meta name="theme-color" content="#0F172A">
${FONT_LINKS}
<link rel="stylesheet" href="assets/site.css?v=${V_CSS}">
</head>
<body>
<header class="intro">
  <div class="bars" aria-hidden="true">${JOBS.map((j) => `<span style="--c:${j.bg}"></span>`).join('')}</div>
  <h1>${esc(SERIES_TITLE)}</h1>
  <p>${SLIDES.length} slides for a TikTok photo slideshow, each one at TikTok’s full 1080×1920 size.</p>
  <div class="actions">
    <button class="btn primary" id="save-all" type="button" hidden>Save all to Photos</button>
    <a class="btn primary" id="zip-all" href="export/pokemon-team-slides.zip?v=${V_SLIDES}" download="pokemon-team-slides.zip">Download all ${SLIDES.length} (.zip)</a>
  </div>
</header>

<main>
  <section class="viewer" aria-label="Slideshow">
    <button class="nav prev" type="button" aria-label="Previous slide">&larr;</button>
    <div class="phone">
      <div class="track" id="track" tabindex="0">
${SLIDES.map((s, i) => `        <figure class="frame" data-label="${esc(s.label)}" data-png="export/${s.file}.png?v=${V_SLIDES}">
          <img src="export/${s.file}.png?v=${V_SLIDES}" width="1080" height="1920" alt="Slide ${i + 1}: ${esc(s.label)}"${i ? ' loading="lazy"' : ''}>
        </figure>`).join('\n')}
      </div>
    </div>
    <button class="nav next" type="button" aria-label="Next slide">&rarr;</button>
    <div class="dots" role="tablist" aria-label="Choose a slide">
${SLIDES.map((s, i) => `      <button type="button" role="tab" style="--c:${s.color}" aria-label="Slide ${i + 1}: ${esc(s.label)}"></button>`).join('\n')}
    </div>
    <div class="current">
      <p class="count"><span id="count">1</span> / ${SLIDES.length}</p>
      <h2 id="current-label">${esc(SLIDES[0].label)}</h2>
      <div class="actions">
        <button class="btn" id="save-one" type="button" hidden>Save to Photos</button>
        <a class="btn" id="download-one" href="export/${SLIDES[0].file}.png?v=${V_SLIDES}" download="${SLIDES[0].file}.png">Download PNG</a>
      </div>
    </div>
  </section>

  <section class="all" aria-labelledby="all-heading">
    <h2 id="all-heading">All slides</h2>
    <ol class="grid">
${SLIDES.map((s, i) => `      <li>
        <button class="thumb" type="button" data-index="${i}" aria-label="Show slide ${i + 1}">
          <img src="export/${s.file}.png?v=${V_SLIDES}" width="1080" height="1920" alt="" loading="lazy">
        </button>
        <p><span>${i + 1}</span> ${esc(s.label)}</p>
        <a href="export/${s.file}.png?v=${V_SLIDES}" download="${s.file}.png">Download</a>
      </li>`).join('\n')}
    </ol>
  </section>
</main>

<footer class="credits">
  <p>Sprites and type data from <a href="https://pokeapi.co" rel="noopener">PokéAPI</a>. Pokémon and Pokémon names are trademarks of Nintendo, Creatures and Game Freak. Fan-made, not affiliated.</p>
</footer>

<script src="assets/site.js?v=${V_JS}"></script>
</body>
</html>
`;

await mkdir(join(ROOT, 'slides'), { recursive: true });
// Drop slide files left over from an earlier numbering.
const keep = new Set(SLIDES.map((s) => `${s.file}.html`));
for (const f of await readdir(join(ROOT, 'slides'))) {
  if (f.endsWith('.html') && !keep.has(f)) await rm(join(ROOT, 'slides', f));
}
await writeFile(join(ROOT, 'slides', `${COVER.file}.html`), coverSlide());
for (const j of JOBS) await writeFile(join(ROOT, 'slides', `${j.file}.html`), jobSlide(j));
await writeFile(join(ROOT, 'slides', `${CLOSING.file}.html`), closingSlide());
await writeFile(join(ROOT, 'index.html'), indexPage());

console.log(`Wrote ${SLIDES.length} slides to slides/ and index.html`);
