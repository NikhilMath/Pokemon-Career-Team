// Records every Clearer and Clearer part (slides/guess-part-<n>/video.html)
// to a 1080x1920 30fps MP4 in export/guess-part-<n>/, frame by frame, plus
// a cover PNG and stills of each stage for checking. Needs ffmpeg.
//
//   node scripts/export-video.mjs            every part that isn't frozen
//   node scripts/export-video.mjs --stills   stills only (fast preview)

import { chromium } from 'playwright';
import { mkdir, rm } from 'node:fs/promises';
import { spawn } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { join } from 'node:path';
import { SERIES } from './slides-data.mjs';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const W = 1080, H = 1920, FPS = 30;
const stillsOnly = process.argv.includes('--stills');

const parts = (SERIES.find((s) => s.id === 'guess')?.parts ?? []).filter((p) => !p.frozen);

const browser = await chromium.launch({ args: ['--allow-file-access-from-files'] });
const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
page.on('pageerror', (e) => console.error('  page error:', e.message));

for (const part of parts) {
  const out = join(ROOT, 'export', part.slug);
  await rm(out, { recursive: true, force: true });
  await mkdir(out, { recursive: true });
  await page.goto(pathToFileURL(join(ROOT, 'slides', part.slug, 'video.html')).href + '?export', { waitUntil: 'networkidle' });
  await page.waitForFunction(() => window.READY === true, null, { timeout: 30000 });
  const TL = await page.evaluate(() => window.Guess.TL);
  const shot = async (t, file) => {
    await page.evaluate((t) => window.Guess.render(t), t);
    return page.screenshot({ path: file, clip: { x: 0, y: 0, width: W, height: H } });
  };

  // Stills: the cover (a blob, nothing given away), the end of each pass,
  // the countdown and the reveal.
  const stills = {
    'cover.png': TL.passes[1] - 0.5,
    ...Object.fromEntries(TL.passes.map((t, i) => [`still-pass-${i + 1}.png`, t + 0.05])),
    'still-countdown.png': TL.count[0] + 0.3,
    'still-reveal.png': TL.end - 0.5,
  };
  for (const [file, t] of Object.entries(stills)) await shot(t, join(out, file));
  console.log(`✓ export/${part.slug}/ cover and stills`);
  if (stillsOnly) continue;

  const mp4 = join(out, `guess-the-pokemon-${part.slug}.mp4`);
  await rm(mp4, { force: true });
  const ff = spawn('ffmpeg', [
    '-loglevel', 'error', '-y', '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-',
    '-c:v', 'libx264', '-preset', 'slow', '-crf', '17', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', mp4,
  ], { stdio: ['pipe', 'inherit', 'inherit'] });
  const done = new Promise((res, rej) => ff.on('close', (c) => (c ? rej(new Error(`ffmpeg exited ${c}`)) : res())));

  const frames = Math.round(TL.end * FPS);
  for (let f = 0; f < frames; f++) {
    await page.evaluate((t) => window.Guess.render(t), f / FPS);
    const buf = await page.screenshot({ type: 'png', clip: { x: 0, y: 0, width: W, height: H } });
    if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once('drain', r));
    if (f % 60 === 0) process.stdout.write(`\r  frame ${f}/${frames}`);
  }
  ff.stdin.end();
  await done;
  console.log(`\r✓ export/${part.slug}/guess-the-pokemon-${part.slug}.mp4  (${frames} frames, ${TL.end}s)`);
}

await browser.close();
