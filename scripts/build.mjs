// Writes slides/<slug>/*.html (one file per slide) for every part of every
// series, plus the website: <slug>.html for each part and index.html.

import { writeFile, mkdir, readdir, rm, readFile, copyFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { SITE_TITLE, SERIES, PARTS } from './slides-data.mjs';
import { esc, FONT_LINKS } from './templates/common.mjs';
import { videoName, TIMING } from './video.mjs';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const SLIDES_DIR = join(ROOT, 'slides');

const TEMPLATES = Object.fromEntries(await Promise.all(
  [...new Set(SERIES.map((s) => s.template))].map(async (t) => [t, await import(`./templates/${t}.mjs`)]),
));
const tpl = (part) => TEMPLATES[part.series.template];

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
const templateFiles = (await readdir(join(ROOT, 'scripts/templates'))).sort().map((f) => `scripts/templates/${f}`);
// A part's PNGs are rendered from its data, the templates, styles and sprites.
// A frozen part's PNGs never change, so its version is the PNGs themselves.
const versionOf = async (part) => part.frozen
  ? hashOf((await readdir(join(ROOT, 'export', part.slug))).filter((f) => !f.endsWith('.mp4')).sort().map((f) => `export/${part.slug}/${f}`))
  : hashOf([
    part.src, 'scripts/slides-data.mjs', 'scripts/build.mjs', ...templateFiles, `slides/${part.series.css}`,
    ...spriteFiles, ...tpl(part).assets(part),
  ]);
// A part's YouTube Shorts video, if `npm run video` has made one.
const videoOf = async (part) => {
  const file = videoName(part.slug);
  const path = `export/${part.slug}/${file}`;
  if (!existsSync(join(ROOT, path))) return null;
  const n = slidesOf(part).length;
  return { file, v: await hashOf([path]), seconds: TIMING.cover + TIMING.closing + TIMING.item * (n - 2) + TIMING.swipe * (n - 1) };
};
const V_CSS = await hashOf(['assets/site.css']);
const V_JS = await hashOf(['assets/site.js']);

const slidesOf = (part) => [
  { file: part.cover.file, label: 'Cover', color: part.cover.bg },
  ...part.items.map((it) => ({ file: it.file, label: it.label, color: it.bg })),
  { file: part.closing.file, label: 'Closing slide', color: '#FFFFFF' },
];

// ---------- Website ----------

const bars = (items) =>
  `<span class="bars" aria-hidden="true">${items.map((it) => `<span style="--c:${it.bg}"></span>`).join('')}</span>`;

// Every series and part stays listed down the left side, with what each
// part covered, so it's easy to see what's been done before planning more.
// Each series is a dropdown; only the one you're looking at starts open
// (on the home page, current is null, so they all start closed).
// A fixed run (like the 3-part zodiac series) reads in order; an open-ended
// series shows its newest part first.
// A part marked `wip: true` is still being filled in: a yellow yield sign
// sits on its series title and on the part itself until it's finished.
// A series with a `size` (Birthdays: 8 dates a part) also keeps the sign on
// any part with fewer items than that, even if `wip` was left off.
const unfinished = (s, p) => p.wip || (s.size && p.items.length < s.size);
const yieldSign = (what) => `<svg class="wip" viewBox="0 0 24 22" role="img" aria-label="${esc(what)}"><title>${esc(what)}</title><path d="M2 2h20L12 20Z" fill="#FACC15" stroke="#DC2626" stroke-width="2.5" stroke-linejoin="round"/></svg>`;

// One series' dropdown of its parts.
const seriesBlock = (s, current) => `  <details class="series"${s === current?.series ? ' open' : ''}>
    <summary class="side-label"><span>${esc(s.name)}</span>${s.parts.some((p) => unfinished(s, p)) ? ` ${yieldSign('Not finished yet')}` : ''} <span class="count">${s.parts.length} part${s.parts.length === 1 ? '' : 's'}</span></summary>
    <ol class="parts">
${(s.total ? s.parts : [...s.parts].reverse()).map((p) => `      <li class="part"${p === current ? ' aria-current="page"' : ''}>
        ${bars(p.items)}
        <a href="${p.slug}.html"><span class="part-n">Part ${p.n}${unfinished(s, p) ? ` ${yieldSign('Not finished yet')}` : ''}</span> <span class="part-title">${esc(p.title)}</span></a>
        <ul class="jobs" aria-label="${esc(s.name)} in Part ${p.n}">
${p.items.map((it) => `          <li style="--c:${it.bg}">${esc(it.short ?? it.label)}</li>`).join('\n')}
        </ul>
      </li>`).join('\n')}${s.upcoming ? `
      <li class="part upcoming">
        <span class="part-n">Part ${s.parts.length + 1}</span>
        <p>${esc(s.upcoming)}</p>
      </li>` : ''}
    </ol>
  </details>`;

const sidebar = (current) => `<aside class="sidebar" aria-label="Series and parts">
  <a class="brand" href="index.html"${current ? '' : ' aria-current="page"'}>${esc(SITE_TITLE)}</a>
  <p class="side-label side-section side-ready">Ready to grow</p>
${SERIES.filter((s) => !s.finished).map((s) => seriesBlock(s, current)).join('\n')}
  <p class="side-label side-section side-finished">Finished</p>
${SERIES.filter((s) => s.finished).map((s) => seriesBlock(s, current)).join('\n')}
</aside>`;

const HOME_TEAM = ['pikachu', 'eevee', 'bulbasaur', 'squirtle', 'jigglypuff', 'mewtwo'];
const HOME_BARS = ['#EF4444', '#F59E0B', '#FACC15', '#22C55E', '#3B82F6', '#A855F7'];

const homePage = () => {
  const parts = PARTS.length;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(SITE_TITLE)}</title>
<meta name="description" content="${SERIES.length} series of TikTok slideshows: your Pokémon team based on who you are.">
<meta name="theme-color" content="#0F172A">
${FONT_LINKS}
<link rel="stylesheet" href="assets/site.css?v=${V_CSS}">
</head>
<body>
<div class="layout">
${sidebar(null)}

<div class="content">
<main class="home">
  <div class="logo">
    <span class="bars" aria-hidden="true">${HOME_BARS.map((c) => `<span style="--c:${c}"></span>`).join('')}</span>
    <h1>${esc(SITE_TITLE)}</h1>
  </div>
  <ul class="home-team" aria-hidden="true">
${HOME_TEAM.map((n) => `    <li><img src="sprites/${n}.png" alt="" width="96" height="96"></li>`).join('\n')}
  </ul>
  <p class="welcome">Hey, welcome.</p>
  <p class="hint"><span class="hint-wide">Pick a series on the left</span><span class="hint-narrow">Pick a series above</span> to swipe through its slides.</p>
  <p class="stats">${SERIES.length} series · ${parts} parts</p>
</main>

<footer class="credits">
  <p>Sprites and type data from <a href="https://pokeapi.co" rel="noopener">PokéAPI</a>. Pokémon and Pokémon names are trademarks of Nintendo, Creatures and Game Freak. Fan-made, not affiliated.</p>
</footer>
</div>
</div>
</body>
</html>
`;
};

const partPage = (part, v, { isIndex, video }) => {
  const slides = slidesOf(part);
  const s = part.series;
  const png = (sl) => `export/${part.slug}/${sl.file}.png?v=${v}`;
  const name = (sl) => `${part.slug}-${sl.file}.png`;
  const zip = `pokemon-team-${part.slug}.zip`;
  const partOf = s.total ? `Part ${part.n} of ${s.total}` : `Part ${part.n}`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(s.name)} Part ${part.n} · ${esc(part.title)}</title>
<meta name="description" content="${esc(s.name)}, ${partOf}: ${slides.length} TikTok slideshow slides at 1080×1920.">
<meta name="theme-color" content="#0F172A">${isIndex ? `\n<link rel="canonical" href="${part.slug}.html">` : ''}
${FONT_LINKS}
<link rel="stylesheet" href="assets/site.css?v=${V_CSS}">
</head>
<body>
<div class="layout">
${sidebar(part)}

<div class="content">
<header class="intro">
  ${bars(part.items)}
  <p class="eyebrow">${esc(s.name)} · ${partOf}</p>
  <h1>${esc(part.title)}</h1>
  <p>${slides.length} slides for a TikTok photo slideshow, each one at TikTok’s full 1080×1920 size.</p>
  <div class="actions">
    <button class="btn primary" id="save-all" type="button" hidden>Save all to Photos</button>
    <a class="btn primary" id="zip-all" href="export/${part.slug}/${zip}?v=${v}" download="${zip}">Download all ${slides.length} (.zip)</a>
  </div>${video ? `
  <div class="actions video">
    <button class="btn" id="save-video" type="button" data-src="export/${part.slug}/${video.file}?v=${video.v}" data-name="${video.file}" hidden>Save video to Photos</button>
    <a class="btn" id="download-video" href="export/${part.slug}/${video.file}?v=${video.v}" download="${video.file}">Download video (.mp4)</a>
    <span class="note">For YouTube Shorts, ${Math.round(video.seconds)} seconds</span>
  </div>` : ''}
</header>

<main>
  <section class="viewer" aria-label="Slideshow">
    <button class="nav prev" type="button" aria-label="Previous slide">&larr;</button>
    <div class="phone">
      <div class="track" id="track" tabindex="0">
${slides.map((sl, i) => `        <figure class="frame" data-label="${esc(sl.label)}" data-png="${png(sl)}" data-name="${name(sl)}">
          <img src="${png(sl)}" width="1080" height="1920" alt="Slide ${i + 1}: ${esc(sl.label)}"${i ? ' loading="lazy"' : ''}>
        </figure>`).join('\n')}
      </div>
    </div>
    <button class="nav next" type="button" aria-label="Next slide">&rarr;</button>
    <div class="dots" role="tablist" aria-label="Choose a slide">
${slides.map((sl, i) => `      <button type="button" role="tab" style="--c:${sl.color}" aria-label="Slide ${i + 1}: ${esc(sl.label)}"></button>`).join('\n')}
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
${slides.map((sl, i) => `      <li>
        <button class="thumb" type="button" data-index="${i}" aria-label="Show slide ${i + 1}">
          <img src="${png(sl)}" width="1080" height="1920" alt="" loading="lazy">
        </button>
        <p><span>${i + 1}</span> ${esc(sl.label)}</p>
        <a href="${png(sl)}" download="${name(sl)}">Download</a>
      </li>`).join('\n')}
    </ol>
  </section>
</main>

<footer class="credits">
  <p>Sprites and type data from <a href="https://pokeapi.co" rel="noopener">PokéAPI</a>.${tpl(part).siteCredits(part)} Pokémon and Pokémon names are trademarks of Nintendo, Creatures and Game Freak. Fan-made, not affiliated.</p>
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
  if (/^([a-z]+-)?part-\d+\.html$/.test(f) && !partSlugs.has(f.replace(/\.html$/, ''))) await rm(join(ROOT, f));
}

for (const part of PARTS) {
  const dir = join(SLIDES_DIR, part.slug);
  const who = `${part.series.name} Part ${part.n}`;
  const pages = async () => {
    const ver = await versionOf(part);
    await writeFile(join(ROOT, `${part.slug}.html`), partPage(part, ver, { isIndex: false, video: await videoOf(part) }));
  };
  // Frozen parts keep the slides they were posted with; only their web page
  // is regenerated (for the sidebar).
  if (part.frozen) {
    await pages();
    console.log(`${who}: frozen, slides left as posted`);
    continue;
  }

  const t = tpl(part);
  await mkdir(dir, { recursive: true });
  const keep = new Set([...slidesOf(part).map((s) => `${s.file}.html`), 'slides.css']);
  for (const f of await readdir(dir)) if (!keep.has(f)) await rm(join(dir, f));

  // Each part gets its own copy of its series' styles, so freezing it later
  // also freezes how it looks.
  await copyFile(join(SLIDES_DIR, part.series.css), join(dir, 'slides.css'));
  await writeFile(join(dir, `${part.cover.file}.html`), t.coverSlide(part));
  for (const it of part.items) await writeFile(join(dir, `${it.file}.html`), t.itemSlide(part, it));
  await writeFile(join(dir, `${part.closing.file}.html`), t.closingSlide(part));

  await pages();
  console.log(`${who}: wrote ${slidesOf(part).length} slides to slides/${part.slug}/ and ${part.slug}.html`);
}
// The home page opens on a welcome, not a series: every dropdown starts
// closed and you pick one.
await writeFile(join(ROOT, 'index.html'), homePage());
console.log('index.html: home page, every series closed');
