// Writes slides/<slug>/*.html (one file per slide) for every part of every
// series, plus the website: index.html, series-<id>.html for each series,
// <slug>.html for each part, covered.html and assets/catalog.js.

import { writeFile, mkdir, readdir, rm, readFile, copyFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { SITE_TITLE, SERIES, PARTS, GROUPS, PLANNED } from './slides-data.mjs';
import { esc, FONT_LINKS } from './templates/common.mjs';
import { videoName, lengthOf } from './video.mjs';
import { thumbPath } from './thumbs.mjs';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const SLIDES_DIR = join(ROOT, 'slides');

const TEMPLATES = Object.fromEntries(await Promise.all(
  [...new Set(SERIES.map((s) => s.template))].map(async (t) => [t, await import(`./templates/${t}.mjs`)]),
));
const tpl = (part) => TEMPLATES[part.series.template];
// A part's stylesheet: its series' one, unless the part names its own
// (`css` in its part file: a new look that leaves earlier parts alone).
const cssOf = (part) => part.css ?? part.series.css;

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
    part.src, 'scripts/slides-data.mjs', 'scripts/build.mjs', ...templateFiles, `slides/${cssOf(part)}`,
    ...spriteFiles, ...tpl(part).assets(part),
  ]);
// A part's YouTube Shorts video, if `npm run video` has made one.
const videoOf = async (part) => {
  const file = videoName(part.slug);
  const path = `export/${part.slug}/${file}`;
  if (!existsSync(join(ROOT, path))) return null;
  return { file, v: await hashOf([path]), seconds: lengthOf(part.slug, slidesOf(part).length) };
};
const V_CSS = await hashOf(['assets/site.css']);
const V_JS = await hashOf(['assets/site.js']);
const V_NAV = await hashOf(['assets/nav.js']);

const slidesOf = (part) => [
  { file: part.cover.file, label: 'Cover', color: part.cover.bg },
  ...part.items.map((it) => ({ file: it.file, label: it.label, color: it.bg })),
  { file: part.closing.file, label: 'Closing slide', color: '#FFFFFF' },
];

const HOME_TEAM = ['pikachu', 'eevee', 'bulbasaur', 'squirtle', 'jigglypuff', 'mewtwo'];
// ---------- Website ----------
//
// Three levels, so no page grows as series are added:
//   index.html            every series as a card (growing, planned, finished)
//   series-<id>.html      one series: its parts, and everything it has covered
//   <slug>.html           one part: the slides, downloads and TikTok caption
// plus covered.html (every series' covered list on one page) and
// assets/catalog.js, the search index, loaded only when search is opened.

const bars = (items) =>
  `<span class="bars" aria-hidden="true">${items.map((it) => `<span style="--c:${it.bg}"></span>`).join('')}</span>`;

// A part marked `wip: true` is still being filled in: a yellow yield sign
// sits on its series and on the part itself until it's finished.
// A series with a `size` (Birthdays: 8 dates a part) also keeps the sign on
// any part with fewer items than that, even if `wip` was left off.
const unfinished = (s, p) => p.wip || (s.size && p.items.length < s.size);
const yieldSign = (what) => `<svg class="wip" viewBox="0 0 24 22" role="img" aria-label="${esc(what)}"><title>${esc(what)}</title><path d="M2 2h20L12 20Z" fill="#FACC15" stroke="#DC2626" stroke-width="2.5" stroke-linejoin="round"/></svg>`;

// A part's color: its cover's, or its first slide's.
const colorOf = (p) => p.cover?.bg ?? p.items[0]?.bg ?? '#64748B';
// A part marked `unposted: true` is made but not on TikTok yet: it says so
// on its series' card, in its series' list of parts and on its own page.
// Take the line out of the part's file once it's posted.
const notPosted = '<span class="unposted">Not on TikTok yet</span>';
// A frozen part is one that was posted, so it says that too.
const posted = '<span class="posted">On TikTok</span>';
const postedTag = (p) => (p.unposted ? notPosted : p.frozen ? posted : '');
const plural = (n, one, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
const seriesUrl = (s) => `series-${s.id}.html`;
const latest = (s) => s.parts[s.parts.length - 1];
// A fixed run (like the 3-part zodiac series) reads in order; an open-ended
// series shows its newest part first.
const ordered = (s) => (s.total ? s.parts : [...s.parts].reverse());
const statusOf = (s) => (s.test ? 'testing' : s.finished ? 'finished' : 'growing');
const STATUS = { growing: 'Ready to grow', planned: 'Planned', finished: 'Finished', testing: 'Testing' };

// What a part adds to its series' "covered so far" list. Most parts cover
// their items (states, majors, dates...). A Pokémon GO part covers one type:
// its five teams have the same names every time.
const coveredBy = (p) => (p.type
  ? [{ label: p.type, color: p.items[0]?.bg ?? p.cover.bg, hash: '' }]
  // A matchup's second slide (its result) isn't a thing of its own.
  : p.items.filter((it) => !it.verdict).map((it) => ({ label: it.short ?? it.label, color: it.bg, hash: `#${it.file}` })));
// Like the key the no-repeat check in slides-data.mjs uses (lowercase
// letters and digits only), with accents folded so é matches e. nav.js
// builds the same key from what's typed.
const keyOf = (label) => label.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '');

// A part's cover, small. Falls back to the cover's color if `npm run thumbs`
// hasn't made its thumbnail yet.
const thumbs = new Map();
const thumb = (p) => (thumbs.get(p.slug)
  ? `<img class="cover" src="${thumbPath(p.slug)}?v=${thumbs.get(p.slug)}" width="360" height="640" alt="" loading="lazy">`
  : `<span class="cover blank" style="--c:${colorOf(p)}"></span>`);

const head = ({ title, description, extra = '' }) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="theme-color" content="#0F172A">${extra}
${FONT_LINKS}
<link rel="stylesheet" href="assets/site.css?v=${V_CSS}">
</head>`;

// The same slim bar on every page: home, where you are, and search. Search
// opens over the page (assets/nav.js); without JavaScript the button is a
// plain link to the page that lists everything.
const topbar = (crumbs = []) => `<header class="topbar">
  <a class="brand" href="index.html"${crumbs.length ? '' : ' aria-current="page"'}><span class="bars" aria-hidden="true">${HOME_BARS.map((c) => `<span style="--c:${c}"></span>`).join('')}</span><span class="brand-name">${esc(SITE_TITLE)}</span></a>
  <nav class="crumbs" aria-label="You are here">${crumbs.map((c) => (c.href ? `<a href="${c.href}">${esc(c.text)}</a>` : `<span aria-current="page">${esc(c.text)}</span>`)).join('<span class="sep" aria-hidden="true">/</span>')}</nav>
  <a class="top-link" href="covered.html">Covered</a>
  <a class="search-btn" href="covered.html" data-search role="button"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg><span>Search</span><kbd>/</kbd></a>
</header>`;

const footer = (extra = '') => `<footer class="credits">
  <p>Sprites and type data from <a href="https://pokeapi.co" rel="noopener">PokéAPI</a>.${extra} Pokémon and Pokémon names are trademarks of Nintendo, Creatures and Game Freak. Fan-made, not affiliated.</p>
</footer>`;

const navScript = () => `<script defer src="assets/nav.js?v=${V_NAV}" data-catalog="assets/catalog.js?v=${V_CATALOG}"></script>`;

const HOME_BARS = ['#EF4444', '#F59E0B', '#FACC15', '#22C55E', '#3B82F6', '#A855F7'];

// ---------- Home: every series as a card ----------

const seriesCard = (s) => {
  const teams = s.parts.reduce((n, p) => n + p.items.length, 0);
  const wip = s.parts.some((p) => unfinished(s, p));
  return `      <li class="card" data-group="${s.group}">
        ${thumb(latest(s))}
        <div class="card-body">
          <p class="tag">${esc(GROUPS[s.group])}</p>
          <h3><a href="${seriesUrl(s)}">${esc(s.name)}</a>${wip ? ` ${yieldSign('Has a part that is not finished yet')}` : ''}</h3>
          <p class="meta">${s.test ? plural(s.parts.length, 'format') : `${plural(s.parts.length, 'part')} · ${plural(teams, 'team')}`}</p>${s.parts.some((p) => p.unposted) ? `
          ${notPosted}` : ''}
          ${s.upcoming ? `
          <p class="next-up">${esc(s.upcoming)}</p>` : ''}
        </div>
      </li>`;
};

const plannedCard = (p) => `      <li class="card planned" data-group="${GROUPS[p.group] ? p.group : 'other'}">
        <span class="cover blank idea" aria-hidden="true">?</span>
        <div class="card-body">
          <p class="tag">${esc(GROUPS[p.group] ?? GROUPS.other)}</p>
          <h3>${esc(p.name)}</h3>
          <p class="meta">${esc(p.note ?? 'Not started yet')}</p>
        </div>
      </li>`;

const shelf = (status, cards, n) => (n ? `  <section class="shelf shelf-${status}" aria-labelledby="shelf-${status}">
    <h2 id="shelf-${status}">${STATUS[status]} <span class="n">${n}</span></h2>
    <ul class="cards">
${cards}
    </ul>
  </section>
` : '');

const homePage = () => {
  // Testing series (formats being tried out) get their own shelf at the
  // bottom and aren't counted.
  const real = SERIES.filter((s) => !s.test);
  const growing = real.filter((s) => !s.finished);
  const finished = real.filter((s) => s.finished);
  const testing = SERIES.filter((s) => s.test);
  const realParts = real.flatMap((s) => s.parts);
  const teams = realParts.reduce((n, p) => n + p.items.length, 0);
  const todo = SERIES.flatMap((s) => s.parts.filter((p) => unfinished(s, p)).map((p) => ({ s, p })));
  return `${head({ title: SITE_TITLE, description: `${real.length} series of TikTok slideshows: your Pokémon team based on who you are.` })}
<body class="page-home">
${topbar()}

<main class="home">
  <section class="hero">
    <h1>${esc(SITE_TITLE)}</h1>
    <ul class="home-team" aria-hidden="true">
${HOME_TEAM.map((n) => `      <li><img src="sprites/${n}.png" alt="" width="96" height="96"></li>`).join('\n')}
    </ul>
    <p class="stats">${plural(real.length, 'series', 'series')} · ${plural(realParts.length, 'part')} · ${plural(teams, 'team')}${PLANNED.length ? ` · ${PLANNED.length} planned` : ''}</p>
    <a class="search-field" href="covered.html" data-search role="button"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg><span>Have I done it already? Search everything</span></a>
  </section>
${todo.length ? `
  <section class="todo" aria-labelledby="todo-heading">
    <h2 id="todo-heading">${yieldSign('Not finished yet')} Needs work</h2>
    <ul>
${todo.map(({ s, p }) => `      <li><a href="${p.slug}.html"><strong>${esc(s.name)}</strong> Part ${p.n}</a> <span>${s.size ? `${p.items.length} of ${s.size} done` : 'still being filled in'}</span></li>`).join('\n')}
    </ul>
  </section>
` : ''}
${shelf('growing', growing.map(seriesCard).join('\n'), growing.length)}${shelf('planned', PLANNED.map(plannedCard).join('\n'), PLANNED.length)}${shelf('finished', finished.map(seriesCard).join('\n'), finished.length)}${shelf('testing', testing.map(seriesCard).join('\n'), testing.length)}</main>

${footer()}
${navScript()}
</body>
</html>
`;
};

// ---------- A series: its parts, and everything it has covered ----------

const seriesPage = (s) => {
  const covered = s.parts.flatMap((p) => coveredBy(p).map((c) => ({ ...c, p })));
  const teams = s.parts.reduce((n, p) => n + p.items.length, 0);
  const last = latest(s);
  return `${head({ title: `${s.name} · ${SITE_TITLE}`, description: `${s.name}: ${plural(s.parts.length, 'part')} and everything they covered.` })}
<body class="page-series">
${topbar([{ text: s.name }])}

<header class="intro">
  <p class="eyebrow">${esc(GROUPS[s.group])} · <span class="status-${statusOf(s)}">${STATUS[statusOf(s)]}</span></p>
  <h1>${esc(s.name)}</h1>
  <p>${esc(s.title)}. ${s.total ? `${plural(s.total, 'part')}` : plural(s.parts.length, 'part')}, ${plural(teams, 'team')}.</p>
  <div class="actions">
    <a class="btn primary" href="${last.slug}.html">Open ${s.finished ? 'the last part' : 'the newest part'} (Part ${last.n})</a>
    <a class="btn" href="#covered">What’s been covered</a>
  </div>
</header>

<main>
  <section class="wide" aria-labelledby="parts-heading">
    <h2 id="parts-heading">Parts</h2>
    <ol class="part-cards">
${s.upcoming ? `      <li class="part-card upcoming">
        <span class="cover blank idea" aria-hidden="true">${s.parts.length + 1}</span>
        <div class="card-body">
          <p class="part-n">Part ${s.parts.length + 1}</p>
          <p class="names">${esc(s.upcoming)}</p>
        </div>
      </li>
` : ''}${ordered(s).map((p) => `      <li class="part-card">
        ${thumb(p)}
        <div class="card-body">
          <h3><a href="${p.slug}.html">Part ${p.n}</a>${unfinished(s, p) ? ` ${yieldSign('Not finished yet')}` : ''}</h3>
          <p class="part-n">${p.title === s.title ? plural(p.items.length, 'team') : esc(p.title)}</p>${postedTag(p) ? `
          ${postedTag(p)}` : ''}
          ${bars(p.items)}
          <p class="names">${p.items.map((it) => esc(it.short ?? it.label)).join(', ')}</p>
        </div>
      </li>`).join('\n')}
    </ol>
  </section>

  <section class="wide ledger" id="covered" aria-labelledby="covered-heading" data-ledger data-name="${esc(s.name)}">
    <div class="ledger-head">
      <h2 id="covered-heading">Covered so far <span class="n">${covered.length}</span></h2>
      <div class="ledger-tools" hidden>
        <button class="copy" type="button" data-sort aria-pressed="false">A to Z</button>
        <button class="copy" type="button" data-copy-list>Copy list</button>
      </div>
    </div>
    <p class="ledger-note">Nothing repeats inside a series, so check here before planning the next part.</p>
    <input class="filter" type="search" placeholder="Have I done… ?" aria-label="Check whether something is already covered in ${esc(s.name)}" autocomplete="off" hidden>
    <p class="verdict" aria-live="polite" hidden></p>
    <ul class="ledger-list">
${covered.map((c, i) => `      <li data-key="${keyOf(c.label)}" data-label="${esc(c.label)}" data-i="${i}" style="--c:${c.color}"><a href="${c.p.slug}.html${c.hash}">${esc(c.label)} <span>Part ${c.p.n}</span></a></li>`).join('\n')}
    </ul>
    <details class="checker" hidden>
      <summary>Check a list of requests</summary>
      <p>Paste what people commented, one per line or separated by commas.</p>
      <textarea rows="5" aria-label="Requests to check"></textarea>
      <div class="actions"><button class="btn" type="button" data-check>Check them</button><button class="btn" type="button" data-copy-new hidden>Copy the new ones</button></div>
      <ul class="checked"></ul>
    </details>
  </section>
</main>

${footer(TEMPLATES[s.template].siteCredits(last))}
${navScript()}
</body>
</html>
`;
};

// ---------- Everything covered, on one page ----------

const coveredPage = () => `${head({ title: `Everything covered · ${SITE_TITLE}`, description: 'Every series and everything each part has covered, on one page.' })}
<body class="page-covered">
${topbar([{ text: 'Everything covered' }])}

<header class="intro">
  <p class="eyebrow">${plural(SERIES.length, 'series', 'series')} · ${plural(PARTS.length, 'part')}</p>
  <h1>Everything covered</h1>
  <p>Every series, part by part. Type to check whether something has been done anywhere.</p>
  <input class="filter" type="search" placeholder="Have I done… ?" aria-label="Filter everything covered" autocomplete="off" data-covered-filter hidden>
  <p class="verdict" aria-live="polite" hidden></p>
</header>

<main class="wide all-covered">
${SERIES.map((s) => `  <section class="covered-series">
    <h2><a href="${seriesUrl(s)}">${esc(s.name)}</a> <span class="status-${statusOf(s)}">${STATUS[statusOf(s)]}</span></h2>
    <ol>
${s.parts.map((p) => `      <li><a class="part-n" href="${p.slug}.html">Part ${p.n}${unfinished(s, p) ? ` ${yieldSign('Not finished yet')}` : ''}</a>
        <ul class="chips">${coveredBy(p).map((c) => `<li data-key="${keyOf(c.label)}" data-label="${esc(c.label)}" style="--c:${c.color}"><a href="${p.slug}.html${c.hash}">${esc(c.label)}</a></li>`).join('')}</ul>
      </li>`).join('\n')}
    </ol>
  </section>`).join('\n')}
${PLANNED.length ? `  <section class="covered-series">
    <h2>Planned <span class="status-planned">Not started yet</span></h2>
    <ul class="chips">${PLANNED.map((p) => `<li data-key="${keyOf(p.name)}" class="idea">${esc(p.name)}</li>`).join('')}</ul>
  </section>` : ''}
</main>

${footer()}
${navScript()}
</body>
</html>
`;

// The search index: every series, part and covered item, and the planned
// series. A plain script (not JSON to fetch) so it also works when the
// site is opened straight from the folder.
const catalog = () => `window.CATALOG = ${JSON.stringify({
  series: SERIES.map((s) => ({
    name: s.name,
    url: seriesUrl(s),
    status: STATUS[statusOf(s)],
    parts: s.parts.map((p) => ({ n: p.n, url: `${p.slug}.html`, title: p.title, items: coveredBy(p).map((c) => [c.label, c.hash, c.color]) })),
  })),
  planned: PLANNED.map((p) => p.name),
})};
`;

// ---------- A part: slides, downloads and the TikTok caption ----------

const partPage = (part, v, { video }) => {
  const slides = slidesOf(part);
  const s = part.series;
  const png = (sl) => `export/${part.slug}/${sl.file}.png?v=${v}`;
  const name = (sl) => `${part.slug}-${sl.file}.png`;
  const zip = `pokemon-team-${part.slug}.zip`;
  const partOf = s.total ? `Part ${part.n} of ${s.total}` : `Part ${part.n}`;
  const prev = s.parts[part.n - 2], next = s.parts[part.n];
  return `${head({ title: `${s.name} Part ${part.n} · ${part.title}`, description: `${s.name}, ${partOf}: ${slides.length} TikTok slideshow slides at 1080×1920.` })}
<body class="page-part">
${topbar([{ text: s.name, href: seriesUrl(s) }, { text: `Part ${part.n}` }])}

<nav class="pills" aria-label="Parts of ${esc(s.name)}">
  <a class="pill back" href="${seriesUrl(s)}">${esc(s.name)}</a>
${s.parts.map((p) => `  <a class="pill"${p === part ? ' aria-current="page"' : ''} href="${p.slug}.html" style="--c:${colorOf(p)}">Part ${p.n}${unfinished(s, p) ? ` ${yieldSign('Not finished yet')}` : ''}</a>`).join('\n')}
</nav>

<header class="intro">
  ${bars(part.items)}
  <p class="eyebrow">${esc(s.name)} · ${partOf}</p>
  <h1>${esc(part.title)}</h1>${postedTag(part) ? `
  ${postedTag(part)}` : ''}
  <p>${slides.length} slides for a TikTok photo slideshow, each one at TikTok’s full 1080×1920 size.</p>
  <div class="actions" id="main-actions">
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
${slides.map((sl, i) => `        <figure class="frame" id="${sl.file}" data-label="${esc(sl.label)}" data-png="${png(sl)}" data-name="${name(sl)}">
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
${s.test && video ? `
  <section class="watch" aria-labelledby="watch-heading">
    <h2 id="watch-heading">As a video</h2>
    <video controls playsinline preload="none" poster="${thumbs.get(part.slug) ? `${thumbPath(part.slug)}?v=${thumbs.get(part.slug)}` : png(slides[0])}" src="export/${part.slug}/${video.file}?v=${video.v}" width="1080" height="1920"></video>
  </section>
` : ''}${part.items.length ? `
  <section class="in-part" aria-labelledby="in-part-heading">
    <h2 id="in-part-heading">In this part</h2>
    <ul class="chips">${part.items.map((it, i) => `<li style="--c:${it.bg}"><button type="button" data-go="${i + 1}">${esc(it.short ?? it.label)}</button></li>`).join('')}</ul>
  </section>
` : ''}${part.tiktok ? `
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

  <nav class="neighbors" aria-label="Other parts of ${esc(s.name)}">
    ${prev ? `<a class="btn" href="${prev.slug}.html">&larr; Part ${prev.n}</a>` : '<span></span>'}
    <a class="btn" href="${seriesUrl(s)}">All of ${esc(s.name)}</a>
    ${next ? `<a class="btn" href="${next.slug}.html">Part ${next.n} &rarr;</a>` : '<span></span>'}
  </nav>
</main>

${footer(tpl(part).siteCredits(part))}

<div class="quickbar" id="quickbar" hidden>
  <button type="button" data-proxy="save-all zip-all" data-label="Save all">Save all</button>${part.tiktok ? `
  <button type="button" data-copy="post-title">Title</button>
  <button type="button" data-copy="post-description">Caption</button>` : ''}${video ? `
  <button type="button" data-proxy="save-video download-video" data-label="Video">Video</button>` : ''}
</div>

<script src="assets/site.js?v=${V_JS}"></script>
${navScript()}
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
const seriesPages = new Set(SERIES.map(seriesUrl));
for (const f of await readdir(ROOT)) {
  if (/^([a-z]+-)?part-\d+\.html$/.test(f) && !partSlugs.has(f.replace(/\.html$/, ''))) await rm(join(ROOT, f));
  if (/^series-.+\.html$/.test(f) && !seriesPages.has(f)) await rm(join(ROOT, f));
}

// Cover thumbnails made by `npm run thumbs`, versioned by their own bytes.
for (const p of PARTS) {
  if (existsSync(join(ROOT, thumbPath(p.slug)))) thumbs.set(p.slug, await hashOf([thumbPath(p.slug)]));
}
// The search index is written first: every page links to it by its hash.
const CATALOG = catalog();
await writeFile(join(ROOT, 'assets/catalog.js'), CATALOG);
const V_CATALOG = createHash('sha1').update(CATALOG).digest('hex').slice(0, 8);

for (const part of PARTS) {
  const dir = join(SLIDES_DIR, part.slug);
  const who = `${part.series.name} Part ${part.n}`;
  const pages = async () => {
    const ver = await versionOf(part);
    await writeFile(join(ROOT, `${part.slug}.html`), partPage(part, ver, { video: await videoOf(part) }));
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
  await copyFile(join(SLIDES_DIR, cssOf(part)), join(dir, 'slides.css'));
  await writeFile(join(dir, `${part.cover.file}.html`), t.coverSlide(part));
  for (const it of part.items) await writeFile(join(dir, `${it.file}.html`), t.itemSlide(part, it));
  await writeFile(join(dir, `${part.closing.file}.html`), t.closingSlide(part));

  await pages();
  console.log(`${who}: wrote ${slidesOf(part).length} slides to slides/${part.slug}/ and ${part.slug}.html`);
}
for (const s of SERIES) await writeFile(join(ROOT, seriesUrl(s)), seriesPage(s));
console.log(`series-<id>.html: ${SERIES.length} series pages`);
await writeFile(join(ROOT, 'covered.html'), coveredPage());
await writeFile(join(ROOT, 'index.html'), homePage());
console.log(`index.html: ${SERIES.length} series and ${PLANNED.length} planned; covered.html and assets/catalog.js`);
