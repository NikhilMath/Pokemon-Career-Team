// `npm run export` renders every part that isn't frozen;
// `npm run export -- <slug> <slug>` only those.
// Renders every slides/part-<n>/*.html to a 1080x1920 PNG in export/part-<n>/
// with Playwright, checks each slide's layout, and bundles each part's PNGs
// into one .zip for the site.

import { chromium } from 'playwright';
import { readdir, mkdir, rm } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { join } from 'node:path';
import { PARTS } from './slides-data.mjs';
import { makeVideo, videoName } from './video.mjs';
import { makeThumbs } from './thumbs.mjs';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const SLIDES = join(ROOT, 'slides');
const EXPORT = join(ROOT, 'export');
const W = 1080, H = 1920;
// TikTok draws its own UI over these edges of a 1080x1920 photo post:
//   top 160    "Following | For You" tabs
//   right 180  like / comment / save / share column and the "1/8" counter
//   bottom 400 username, caption, sound and the bottom bar
//   left 72    general edge margin
// Every element on a slide (except decorative .bleed backgrounds) has to
// stay inside the box that's left over.
const SAFE = { top: 160, right: W - 180, bottom: H - 400, left: 72 };

// Frozen parts keep the PNGs they were posted with and are never re-rendered.
const frozen = PARTS.filter((p) => p.frozen).map((p) => p.slug);
const live = PARTS.filter((p) => !p.frozen).map((p) => p.slug);
// `npm run export -- cities-part-3` renders only the parts named.
const only = process.argv.slice(2);
const parts = only.length ? live.filter((s) => only.includes(s)) : live;
for (const slug of only) if (!live.includes(slug)) console.warn(`! ${slug} is not a part that can be exported (frozen, or no such part)\n`);
for (const slug of frozen) console.log(`- ${slug} is frozen, keeping its PNGs as posted\n`);

// Clear anything from an earlier layout or numbering so the site and the
// .zips only hold current slides.
await mkdir(EXPORT, { recursive: true });
for (const e of await readdir(EXPORT, { withFileTypes: true })) {
  if (!e.isDirectory() || ![...live, ...frozen].includes(e.name)) await rm(join(EXPORT, e.name), { recursive: true });
}

// Runs in the page: returns layout problems and the area the content uses.
function checkLayout(SAFE) {
  const issues = [];
  for (const img of document.querySelectorAll('.photos img')) {
    if (!img.naturalWidth) issues.push(`photo missing: ${img.getAttribute('src')}`);
  }
  const lines = (el) => Math.round(el.getBoundingClientRect().height / parseFloat(getComputedStyle(el).lineHeight));
  if (!document.fonts.check('900 88px Rubik')) issues.push('Rubik did not load (using fallback font)');
  for (const f of ['Shrikhand', 'Permanent Marker', 'Bebas Neue', 'Lilita One', 'Alfa Slab One', 'Russo One']) {
    if (document.querySelector(`link[href*="${f.replaceAll(' ', '+')}"]`) && !document.fonts.check(`400 88px "${f}"`)) issues.push(`${f} did not load`);
  }

  // Birthdays: the title sits wholly on the frosting (its straight edge is
  // below the title), and the drips stop clear of the Pokémon, never
  // touching one (20px of cake between them at least).
  const frost = document.querySelector('.frosting[data-base]');
  const art = [...document.querySelectorAll('.mon img, .hero')];
  if (frost) {
    const base = Number(frost.dataset.base);
    for (const t of document.querySelectorAll('header, .cover h1')) {
      const bottom = t.getBoundingClientRect().bottom;
      if (bottom > base) issues.push(`the frosting edge (y ${base}) cuts through the title (ends at y ${Math.round(bottom)})`);
    }
    if (art.length) {
      const end = frost.querySelector('path').getBoundingClientRect().bottom;
      const top = Math.min(...art.map((i) => i.getBoundingClientRect().top));
      if (end > top - 20) issues.push(`frosting reaches y ${Math.round(end)}, too close to the Pokémon (art starts at y ${Math.round(top)})`);
    }
  }

  const title = document.querySelector('.title');
  if (title && lines(title) > 2) issues.push(`title wraps to ${lines(title)} lines`);


  // Everything visible must sit inside TikTok's safe box.
  const box = { top: Infinity, right: -Infinity, bottom: -Infinity, left: Infinity };
  for (const el of document.querySelectorAll('.slide *:not(.bleed, .bleed *, br)')) {
    const r = el.getBoundingClientRect();
    if (!r.width && !r.height) continue;
    box.top = Math.min(box.top, r.top); box.left = Math.min(box.left, r.left);
    box.bottom = Math.max(box.bottom, r.bottom); box.right = Math.max(box.right, r.right);
    const out = [];
    if (r.top < SAFE.top - 0.5) out.push(`top ${Math.round(r.top)} < ${SAFE.top}`);
    if (r.left < SAFE.left - 0.5) out.push(`left ${Math.round(r.left)} < ${SAFE.left}`);
    if (r.right > SAFE.right + 0.5) out.push(`right ${Math.round(r.right)} > ${SAFE.right}`);
    if (r.bottom > SAFE.bottom + 0.5) out.push(`bottom ${Math.round(r.bottom)} > ${SAFE.bottom}`);
    if (out.length) issues.push(`<${el.tagName.toLowerCase()} class="${el.getAttribute('class') ?? ''}"> enters a TikTok UI zone (${out.join(', ')})`);
  }

  const missing = document.querySelectorAll('.mon.missing').length;
  const used = `x ${Math.round(box.left)}–${Math.round(box.right)}, y ${Math.round(box.top)}–${Math.round(box.bottom)}`;
  return { issues: [...new Set(issues)], used, missing };
}

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
let warnings = 0;

for (const part of parts) {
  const files = (await readdir(join(SLIDES, part))).filter((f) => f.endsWith('.html')).sort();
  const outDir = join(EXPORT, part);
  await mkdir(outDir, { recursive: true });
  // Also removes the old .zip (and any old video), rebuilt below.
  for (const f of await readdir(outDir)) {
    if (!files.includes(f.replace(/\.png$/, '.html'))) await rm(join(outDir, f));
  }

  const pngs = [];
  for (const file of files) {
    await page.goto(pathToFileURL(join(SLIDES, part, file)).href, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    const report = await page.evaluate(checkLayout, SAFE);

    const png = file.replace(/\.html$/, '.png');
    await page.screenshot({ path: join(outDir, png), clip: { x: 0, y: 0, width: W, height: H } });
    pngs.push(join(outDir, png));

    const notes = [`content ${report.used}`];
    if (report.missing) notes.push(`${report.missing} sprite placeholder(s)`);
    console.log(`✓ export/${part}/${png}  (${notes.join(', ')})`);
    for (const issue of report.issues) {
      warnings++;
      console.warn(`    ! ${issue}`);
    }
  }

  const zip = `pokemon-team-${part}.zip`;
  try {
    execFileSync('zip', ['-j', '-q', join(outDir, zip), ...pngs]);
    console.log(`✓ export/${part}/${zip}  (${pngs.length} slides)\n`);
  } catch {
    console.warn('! Could not build the .zip (is `zip` installed?). PNGs are still exported.\n');
  }
  // Only the testing series' formats are videos; every other part is a
  // photo slideshow and gets no video.
  if (PARTS.find((p) => p.slug === part)?.series.test) {
    try {
      const { seconds } = await makeVideo(part);
      console.log(`✓ export/${part}/${videoName(part)}  (${seconds.toFixed(1)}s video)\n`);
    } catch (err) {
      console.warn(`! Could not make the video (is ffmpeg installed?): ${err.message}\n`);
    }
  }
}
await browser.close();

// Small cover images for the site's series cards and part lists.
try {
  const made = await makeThumbs();
  console.log(`✓ thumbs/  (${made} cover thumbnail${made === 1 ? '' : 's'} made)\n`);
} catch (err) {
  console.warn(`! Could not make cover thumbnails (is ffmpeg installed?): ${err.message}\n`);
}

if (warnings) {
  console.warn(`${warnings} layout warning(s).`);
  process.exitCode = 1;
}
