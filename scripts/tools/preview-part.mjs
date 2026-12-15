// Draws one part of a series on its own, without the full build or export,
// to work on a new series before it's added to slides-data.mjs (or while
// other series are mid-change): writes its slides to slides/<slug>/ and a
// PNG of each to the folder given, then lists anything outside TikTok's
// safe box (x 72–900, y 160–1520; elements marked .bleed are exempt).
//
//   node scripts/tools/preview-part.mjs <template> <part file> <slug> <items key> <label key> <png folder> [--safe]
//   node scripts/tools/preview-part.mjs hogwarts scripts/hogwarts/part-1.mjs hogwarts-part-1 houses house /tmp/out
//
// <template> is scripts/templates/<template>.mjs and its stylesheet
// slides/<template>.css. --safe also draws the unsafe edges in red.

import { chromium } from 'playwright';
import { mkdir, writeFile, copyFile, readdir, rm } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { join, resolve } from 'node:path';

const [template, file, slug, itemsKey, labelKey, outArg, ...flags] = process.argv.slice(2);
if (!outArg) throw new Error('usage: preview-part.mjs <template> <part file> <slug> <items key> <label key> <png folder> [--safe]');
const ROOT = fileURLToPath(new URL('../..', import.meta.url));
const out = resolve(outArg);
const dir = join(ROOT, 'slides', slug);

const data = (await import(`${pathToFileURL(resolve(file)).href}?${Date.now()}`)).default;
const t = await import(`../templates/${template}.mjs?${Date.now()}`);
const n = Number(slug.match(/(\d+)$/)?.[1] ?? 1);
const part = {
  ...data, n, slug,
  series: { name: template, id: template, total: data.total },
  items: data[itemsKey].map((it) => ({ ...it, label: it[labelKey] })),
};
const slides = [
  [part.cover.file, t.coverSlide(part)],
  ...part.items.map((it) => [it.file, t.itemSlide(part, it)]),
  [part.closing.file, t.closingSlide(part)],
];

await mkdir(dir, { recursive: true });
await mkdir(out, { recursive: true });
for (const f of await readdir(dir)) await rm(join(dir, f));
for (const f of await readdir(out)) if (f.endsWith('.png')) await rm(join(out, f));
await copyFile(join(ROOT, 'slides', `${template}.css`), join(dir, 'slides.css'));
for (const [name, html] of slides) await writeFile(join(dir, `${name}.html`), html);

const SAFE = { top: 160, right: 900, bottom: 1520, left: 72 };
const browser = await chromium.launch();
const tab = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
let problems = 0;
for (const [name] of slides) {
  await tab.goto(pathToFileURL(join(dir, `${name}.html`)).href, { waitUntil: 'networkidle' });
  await tab.evaluate(() => document.fonts.ready);
  const issues = await tab.evaluate((SAFE) => {
    const found = [];
    for (const img of document.querySelectorAll('img')) if (!img.naturalWidth) found.push(`image did not load: ${img.getAttribute('src')}`);
    for (const el of document.querySelectorAll('.slide *:not(.bleed, .bleed *, br)')) {
      const r = el.getBoundingClientRect();
      if (!r.width && !r.height) continue;
      const o = [];
      if (r.top < SAFE.top - 0.5) o.push(`top ${Math.round(r.top)} < ${SAFE.top}`);
      if (r.left < SAFE.left - 0.5) o.push(`left ${Math.round(r.left)} < ${SAFE.left}`);
      if (r.right > SAFE.right + 0.5) o.push(`right ${Math.round(r.right)} > ${SAFE.right}`);
      if (r.bottom > SAFE.bottom + 0.5) o.push(`bottom ${Math.round(r.bottom)} > ${SAFE.bottom}`);
      if (o.length) found.push(`<${el.tagName.toLowerCase()} class="${el.getAttribute('class') ?? ''}"> is outside the safe box (${o.join(', ')})`);
    }
    return [...new Set(found)];
  }, SAFE);
  if (flags.includes('--safe')) {
    await tab.evaluate((SAFE) => {
      const d = document.createElement('div');
      d.style.cssText = `position:fixed;inset:0;z-index:99;pointer-events:none;border-style:solid;border-color:rgba(255,0,0,.28);border-width:${SAFE.top}px ${1080 - SAFE.right}px ${1920 - SAFE.bottom}px ${SAFE.left}px`;
      document.body.append(d);
    }, SAFE);
  }
  await tab.screenshot({ path: join(out, `${name}.png`), clip: { x: 0, y: 0, width: 1080, height: 1920 } });
  console.log(`${join(out, `${name}.png`)}${issues.length ? '' : '  ok'}`);
  for (const i of issues) { problems++; console.log(`  ! ${i}`); }
}
await browser.close();
console.log(problems ? `${problems} problem(s).` : 'No layout problems.');
