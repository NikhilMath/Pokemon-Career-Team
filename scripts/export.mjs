// Renders every slides/*.html to a 1080x1920 PNG in export/ with Playwright,
// checks each slide's layout, and bundles the PNGs into one .zip for the site.

import { chromium } from 'playwright';
import { readdir, mkdir, rm } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { join } from 'node:path';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const SLIDES = join(ROOT, 'slides');
const EXPORT = join(ROOT, 'export');
const ZIP = join(EXPORT, 'pokemon-team-slides.zip');
const W = 1080, H = 1920;
const SAFE_BOTTOM = H - 300; // TikTok caption + buttons live below this line

const files = (await readdir(SLIDES)).filter((f) => f.endsWith('.html')).sort();
await mkdir(EXPORT, { recursive: true });
// Clear PNGs from an earlier numbering so the site and .zip only hold current slides.
for (const f of await readdir(EXPORT)) {
  if (f.endsWith('.png') && !files.includes(f.replace(/\.png$/, '.html'))) await rm(join(EXPORT, f));
}

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });

const pngs = [];
let warnings = 0;
for (const file of files) {
  await page.goto(pathToFileURL(join(SLIDES, file)).href, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);

  const report = await page.evaluate(({ W, H, SAFE_BOTTOM }) => {
    const issues = [];
    const lines = (el) => Math.round(el.getBoundingClientRect().height / parseFloat(getComputedStyle(el).lineHeight));
    if (!document.fonts.check('900 88px Rubik')) issues.push('Rubik did not load (using fallback font)');

    const title = document.querySelector('.title');
    if (title && lines(title) > 2) issues.push(`title wraps to ${lines(title)} lines`);

    document.querySelectorAll('.joke').forEach((j) => {
      if (lines(j) > 2) issues.push(`joke wraps to ${lines(j)} lines: "${j.textContent}"`);
    });

    // Lowest piece of content must stay out of TikTok's bottom UI zone.
    const content = [...document.querySelectorAll('.slide > :not(.bleed)')];
    const bottom = Math.max(...content.map((el) => el.getBoundingClientRect().bottom));
    if (bottom > SAFE_BOTTOM) issues.push(`content reaches y=${Math.round(bottom)} (safe limit ${SAFE_BOTTOM})`);

    // Nothing may spill outside the 72px side / 96px top-bottom padding.
    for (const el of document.querySelectorAll('.slide *:not(.bleed, .bleed *)')) {
      const r = el.getBoundingClientRect();
      if (!r.width && !r.height) continue;
      if (r.left < 71.5 || r.right > W - 71.5 || r.top < 95.5 || r.bottom > H - 95.5) {
        issues.push(`<${el.tagName.toLowerCase()} class="${el.className}"> spills outside the padding`);
        break;
      }
    }

    const missing = [...document.querySelectorAll('.sprite.missing')].length;
    return { issues, bottom: Math.round(bottom), missing };
  }, { W, H, SAFE_BOTTOM });

  const out = join(EXPORT, file.replace(/\.html$/, '.png'));
  await page.screenshot({ path: out, clip: { x: 0, y: 0, width: W, height: H } });
  pngs.push(out);

  const notes = [`content ends at y=${report.bottom}`];
  if (report.missing) notes.push(`${report.missing} sprite placeholder(s)`);
  console.log(`✓ export/${file.replace(/\.html$/, '.png')}  (${notes.join(', ')})`);
  for (const issue of report.issues) {
    warnings++;
    console.warn(`    ! ${issue}`);
  }
}
await browser.close();

try {
  await rm(ZIP, { force: true });
  execFileSync('zip', ['-j', '-q', ZIP, ...pngs]);
  console.log(`✓ export/pokemon-team-slides.zip  (${pngs.length} slides)`);
} catch {
  console.warn('! Could not build the .zip (is `zip` installed?). PNGs are still exported.');
}

if (warnings) {
  console.warn(`\n${warnings} layout warning(s).`);
  process.exitCode = 1;
}
