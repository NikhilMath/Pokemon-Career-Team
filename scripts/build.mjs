// Writes slides/part-<n>/*.html (one file per slide) for every part, plus the
// website: part-<n>.html for each part and index.html (the newest part).

import { writeFile, mkdir, readdir, rm, readFile, copyFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { SERIES_TITLE, PARTS, ICONS, spriteSlug } from './slides-data.mjs';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const SLIDES_DIR = join(ROOT, 'slides');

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
const photoFiles = (part) => part.jobs.flatMap((j) => (j.photos ?? []).map(([f]) => `photos/${part.slug}/${f}`));
// A part's PNGs are rendered from its data, the template, styles and sprites.
// A frozen part's PNGs never change, so its version is the PNGs themselves.
const versionOf = async (part) => part.frozen
  ? hashOf((await readdir(join(ROOT, 'export', part.slug))).sort().map((f) => `export/${part.slug}/${f}`))
  : hashOf([
  `scripts/parts/${part.slug}.mjs`, 'scripts/slides-data.mjs', 'scripts/build.mjs', 'slides/slides.css', ...spriteFiles, ...photoFiles(part),
]);
const V_CSS = await hashOf(['assets/site.css']);
const V_JS = await hashOf(['assets/site.js']);

const esc = (s) => String(s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

const FONT_LINKS = `<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Rubik:wght@500;700;900&display=swap" rel="stylesheet">`;

// ---------- Slides (slides/part-<n>/*.html) ----------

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

// Just the Pokémon, no name or type badges: the art gets the whole cell.
const member = ([name]) => `    <div class="mon"><img src="../../sprites/${spriteSlug(name)}.png" alt="${esc(name)}" onerror="this.parentElement.classList.add('missing');this.remove()"></div>`;

// A row of three real-life photos of the job under the team.
const photoRow = (part, j) => j.photos?.length ? `
  <section class="photos">
${j.photos.map(([file]) => `    <img src="../../photos/${part.slug}/${file}" alt="">`).join('\n')}
  </section>
  <p class="credit">Photos are NOT AI generated, they come from pexels.com</p>` : '';

const jobSlide = (part, j) => slidePage(`Your Pokémon team if you’re a ${j.job}`, `<main class="slide job" style="--bg:${j.bg};--fg:${j.fg}">
  <header>
    <div class="label-row">
      <p class="label">Your Pokémon team if you’re a…</p>
      <div class="icon" aria-hidden="true">${icon(j.icon)}</div>
    </div>
    <h1 class="title">${esc(j.job)}</h1>
    <p class="subtitle">${esc(j.subtitle)}</p>
  </header>
  <section class="team">
${j.team.map(member).join('\n')}
  </section>${photoRow(part, j)}
  <footer class="cta">Which team is yours? Drop your job in the comments.</footer>
</main>`);

// Faint Pokéball behind the cover headline.
const POKEBALL = `<svg class="pokeball bleed" viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width="7" aria-hidden="true">
    <circle cx="50" cy="50" r="45"/><path d="M5 50h31M64 50h31"/><circle cx="50" cy="50" r="13"/>
  </svg>`;

// On the cover and closing slide: follow so you see the next part.
const follow = (n) => `<p class="follow">Follow so you don’t miss Part ${n + 1}</p>`;

const coverSlide = ({ n, title, cover }) => slidePage(`${title} (cover)`, `<main class="slide cover" style="--bg:${cover.bg};--fg:#FFFFFF">
  ${POKEBALL}
  <p class="part-badge">Part ${n}</p>
  <h1>${cover.lines.map(esc).join('<br>')}</h1>
  <img class="hero" src="../../sprites/cover-${spriteSlug(cover.pokemon)}.png" alt="${esc(cover.pokemon)}">
  ${follow(n)}
</main>`);

const closingSlide = ({ n, jobs, closing }) => slidePage(closing.headline, `<main class="slide closing" style="--bg:${closing.bg};--fg:#FFFFFF">
  <div class="bars" aria-hidden="true">${jobs.map((j) => `<span style="--c:${j.bg}"></span>`).join('')}</div>
  <h1>${esc(closing.headline)}</h1>
  <p>${esc(closing.sub)}</p>
  ${follow(n)}
</main>`);

const slidesOf = (part) => [
  { file: part.cover.file, label: 'Cover', color: part.cover.bg },
  ...part.jobs.map((j) => ({ file: j.file, label: j.job, color: j.bg })),
  { file: part.closing.file, label: 'Closing slide', color: '#FFFFFF' },
];

// ---------- Website ----------

const bars = (jobs) =>
  `<span class="bars" aria-hidden="true">${jobs.map((j) => `<span style="--c:${j.bg}"></span>`).join('')}</span>`;

// Every part stays listed down the left side, with the jobs it covered, so
// it's easy to see what's been done before planning the next one.
const sidebar = (current) => {
  const next = PARTS.length + 1;
  return `<aside class="sidebar" aria-label="Parts">
  <a class="brand" href="index.html">${esc(SERIES_TITLE)}</a>
  <p class="side-label">Parts</p>
  <ol class="parts">
${[...PARTS].reverse().map((p) => `    <li class="part"${p === current ? ' aria-current="page"' : ''}>
      ${bars(p.jobs)}
      <a href="${p.slug}.html"><span class="part-n">Part ${p.n}</span> <span class="part-title">${esc(p.title)}</span></a>
      <ul class="jobs" aria-label="Jobs in Part ${p.n}">
${p.jobs.map((j) => `        <li style="--c:${j.bg}">${esc(j.short ?? j.job)}</li>`).join('\n')}
      </ul>
    </li>`).join('\n')}
    <li class="part upcoming">
      <span class="part-n">Part ${next}</span>
      <p>Next up: the most-liked careers from the comments.</p>
    </li>
  </ol>
</aside>`;
};

// Pexels doesn't require credit, but it's nice to give.
const photoCredits = (part) => {
  const people = [...new Set(part.jobs.flatMap((j) => (j.photos ?? []).map(([, , who]) => who)))];
  return people.length ? ` Job photos are NOT AI generated, they come from <a href="https://www.pexels.com" rel="noopener">pexels.com</a>, by ${people.map(esc).join(', ')}.` : '';
};

const partPage = (part, v, { isIndex }) => {
  const slides = slidesOf(part);
  const png = (s) => `export/${part.slug}/${s.file}.png?v=${v}`;
  const name = (s) => `${part.slug}-${s.file}.png`;
  const zip = `pokemon-team-${part.slug}.zip`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Part ${part.n} · ${esc(part.title)}</title>
<meta name="description" content="Part ${part.n} of ${esc(SERIES_TITLE)}: ${slides.length} TikTok slideshow slides at 1080×1920.">
<meta name="theme-color" content="#0F172A">${isIndex ? `\n<link rel="canonical" href="${part.slug}.html">` : ''}
${FONT_LINKS}
<link rel="stylesheet" href="assets/site.css?v=${V_CSS}">
</head>
<body>
<div class="layout">
${sidebar(part)}

<div class="content">
<header class="intro">
  ${bars(part.jobs)}
  <p class="eyebrow">Part ${part.n}</p>
  <h1>${esc(part.title)}</h1>
  <p>${slides.length} slides for a TikTok photo slideshow, each one at TikTok’s full 1080×1920 size.</p>
  <div class="actions">
    <button class="btn primary" id="save-all" type="button" hidden>Save all to Photos</button>
    <a class="btn primary" id="zip-all" href="export/${part.slug}/${zip}?v=${v}" download="${zip}">Download all ${slides.length} (.zip)</a>
  </div>
</header>

<main>
  <section class="viewer" aria-label="Slideshow">
    <button class="nav prev" type="button" aria-label="Previous slide">&larr;</button>
    <div class="phone">
      <div class="track" id="track" tabindex="0">
${slides.map((s, i) => `        <figure class="frame" data-label="${esc(s.label)}" data-png="${png(s)}" data-name="${name(s)}">
          <img src="${png(s)}" width="1080" height="1920" alt="Slide ${i + 1}: ${esc(s.label)}"${i ? ' loading="lazy"' : ''}>
        </figure>`).join('\n')}
      </div>
    </div>
    <button class="nav next" type="button" aria-label="Next slide">&rarr;</button>
    <div class="dots" role="tablist" aria-label="Choose a slide">
${slides.map((s, i) => `      <button type="button" role="tab" style="--c:${s.color}" aria-label="Slide ${i + 1}: ${esc(s.label)}"></button>`).join('\n')}
    </div>
    <div class="current">
      <p class="count"><span id="count">1</span> / ${slides.length}</p>
      <h2 id="current-label">${esc(slides[0].label)}</h2>
      <div class="actions">
        <button class="btn" id="save-one" type="button" hidden>Save to Photos</button>
        <a class="btn" id="download-one" href="${png(slides[0])}" download="${name(slides[0])}">Download PNG</a>
      </div>
    </div>
  </section>
${part.tiktok ? `
  <section class="post" aria-labelledby="post-heading">
    <h2 id="post-heading">TikTok post</h2>
    <div class="field">
      <div class="field-head"><h3>Title</h3><button class="copy" type="button" data-copy="post-title">Copy</button></div>
      <p id="post-title">${esc(part.tiktok.title)}</p>
    </div>
    <div class="field">
      <div class="field-head"><h3>Description</h3><button class="copy" type="button" data-copy="post-description">Copy</button></div>
      <p id="post-description" class="description">${esc(part.tiktok.description)}</p>
    </div>
  </section>
` : ''}
  <section class="all" aria-labelledby="all-heading">
    <h2 id="all-heading">All slides</h2>
    <ol class="grid">
${slides.map((s, i) => `      <li>
        <button class="thumb" type="button" data-index="${i}" aria-label="Show slide ${i + 1}">
          <img src="${png(s)}" width="1080" height="1920" alt="" loading="lazy">
        </button>
        <p><span>${i + 1}</span> ${esc(s.label)}</p>
        <a href="${png(s)}" download="${name(s)}">Download</a>
      </li>`).join('\n')}
    </ol>
  </section>
</main>

<footer class="credits">
  <p>Sprites and type data from <a href="https://pokeapi.co" rel="noopener">PokéAPI</a>.${photoCredits(part)} Pokémon and Pokémon names are trademarks of Nintendo, Creatures and Game Freak. Fan-made, not affiliated.</p>
</footer>
</div>
</div>

<script src="assets/site.js?v=${V_JS}"></script>
</body>
</html>
`;
};

// ---------- Write everything ----------

await mkdir(SLIDES_DIR, { recursive: true });
const partSlugs = new Set(PARTS.map((p) => p.slug));

// Drop slide files and pages left over from an earlier layout or numbering.
for (const entry of await readdir(SLIDES_DIR, { withFileTypes: true })) {
  if (entry.isFile() && entry.name.endsWith('.html')) await rm(join(SLIDES_DIR, entry.name));
  if (entry.isDirectory() && !partSlugs.has(entry.name)) await rm(join(SLIDES_DIR, entry.name), { recursive: true });
}
for (const f of await readdir(ROOT)) {
  if (/^part-\d+\.html$/.test(f) && !partSlugs.has(f.replace(/\.html$/, ''))) await rm(join(ROOT, f));
}

for (const part of PARTS) {
  const dir = join(SLIDES_DIR, part.slug);
  const v = () => versionOf(part);
  const pages = async () => {
    const ver = await v();
    await writeFile(join(ROOT, `${part.slug}.html`), partPage(part, ver, { isIndex: false }));
    if (part === PARTS.at(-1)) await writeFile(join(ROOT, 'index.html'), partPage(part, ver, { isIndex: true }));
  };
  // Frozen parts keep the slides they were posted with; only their web page
  // is regenerated (for the sidebar).
  if (part.frozen) {
    await pages();
    console.log(`Part ${part.n}: frozen, slides left as posted`);
    continue;
  }

  await mkdir(dir, { recursive: true });
  const keep = new Set([...slidesOf(part).map((s) => `${s.file}.html`), 'slides.css']);
  for (const f of await readdir(dir)) if (!keep.has(f)) await rm(join(dir, f));

  // Each part gets its own copy of the shared styles, so freezing it later
  // also freezes how it looks.
  await copyFile(join(SLIDES_DIR, 'slides.css'), join(dir, 'slides.css'));
  await writeFile(join(dir, `${part.cover.file}.html`), coverSlide(part));
  for (const j of part.jobs) await writeFile(join(dir, `${j.file}.html`), jobSlide(part, j));
  await writeFile(join(dir, `${part.closing.file}.html`), closingSlide(part));

  await pages();
  console.log(`Part ${part.n}: wrote ${slidesOf(part).length} slides to slides/${part.slug}/ and ${part.slug}.html`);
}
console.log(`index.html shows Part ${PARTS.at(-1).n}`);
