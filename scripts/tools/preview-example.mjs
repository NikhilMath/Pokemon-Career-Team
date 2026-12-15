// Draws one Testing / Examples part on its own, without the full build, to
// work on a format: writes its slides to slides/examples-part-<n>/ and a
// PNG of each to the folder given, then lists anything outside TikTok's
// safe box (x 72–900, y 160–1520; elements marked .bleed are exempt).
//
//   node scripts/tools/preview-example.mjs <n> <png folder> [--safe]
//
// --safe also draws the unsafe edges in red on the PNGs. It imports only
// that part's data and the examples template, so a broken part or format
// elsewhere doesn't stop it.

import { chromium } from 'playwright';
import { mkdir, writeFile, copyFile, readdir, rm } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { join, resolve } from 'node:path';

const [n, outArg, ...flags] = process.argv.slice(2);
if (!n || !outArg) throw new Error('usage: preview-example.mjs <part number> <png folder> [--safe]');
const ROOT = fileURLToPath(new URL('../..', import.meta.url));
const out = resolve(outArg);
const slug = `examples-part-${n}`;
const dir = join(ROOT, 'slides', slug);

const data = (await import(`../examples/part-${n}.mjs?${Date.now()}`)).default;
const formatFile = new URL(`../templates/examples/${data.format}.mjs?${Date.now()}`, import.meta.url);
const f = await import(formatFile.href);
const { slidePage } = await import('../templates/common.mjs');
const part = {
  ...data, n: Number(n), slug,
  series: { name: 'Testing / Examples', id: 'examples' },
  items: data.slides.map((it) => ({ ...it, label: it.name })),
};
const page = (title, body) => slidePage(title, body, `${f.fonts ?? ''}\n<style>\n${f.css}\n</style>`);
const slides = [
  [part.cover.file, page(part.title, f.coverSlide(part))],
  ...part.items.map((it) => [it.file, page(it.label, f.itemSlide(part, it))]),
  [part.closing.file, page(part.title, f.closingSlide(part))],
];

await mkdir(dir, { recursive: true });
await mkdir(out, { recursive: true });
for (const file of await readdir(dir)) await rm(join(dir, file));
for (const file of await readdir(out)) if (file.endsWith('.png')) await rm(join(out, file));
await copyFile(join(ROOT, 'slides/examples.css'), join(dir, 'slides.css'));
for (const [file, html] of slides) await writeFile(join(dir, `${file}.html`), html);

const SAFE = { top: 160, right: 900, bottom: 1520, left: 72 };
const browser = await chromium.launch();
const tab = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
let problems = 0;
for (const [file] of slides) {
  await tab.goto(pathToFileURL(join(dir, `${file}.html`)).href, { waitUntil: 'networkidle' });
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
  await tab.screenshot({ path: join(out, `${file}.png`), clip: { x: 0, y: 0, width: 1080, height: 1920 } });
  console.log(`${join(out, `${file}.png`)}${issues.length ? '' : '  ok'}`);
  for (const i of issues) { problems++; console.log(`  ! ${i}`); }
}
await browser.close();
console.log(problems ? `${problems} problem(s).` : 'No layout problems.');
