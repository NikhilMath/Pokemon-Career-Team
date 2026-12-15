// Makes a small JPEG of every part's cover (360x640, about 40KB) in
// thumbs/<slug>.jpg, for the series cards and part lists on the site. The
// full 1080x1920 cover PNGs are 0.3 to 2MB each, far too heavy for a page
// that shows dozens of them.
//
//   npm run thumbs                          every part
//   npm run thumbs -- majors-part-5         one or more parts
//
// Needs ffmpeg (brew install ffmpeg), like `npm run video`. Thumbnails live
// outside export/<slug>/ on purpose: that folder holds exactly what was
// posted, and a frozen part's version on the site is a hash of it.
// thumbs/manifest.json remembers which cover each thumbnail was made from,
// so only new or changed covers are redone.

import { readFile, writeFile, mkdir, readdir, rm } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { PARTS } from './slides-data.mjs';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const THUMBS = join(ROOT, 'thumbs');
const MANIFEST = join(THUMBS, 'manifest.json');

export const thumbPath = (slug) => `thumbs/${slug}.jpg`;

export async function makeThumbs(slugs = PARTS.map((p) => p.slug)) {
  await mkdir(THUMBS, { recursive: true });
  const manifest = JSON.parse(await readFile(MANIFEST, 'utf8').catch(() => '{}'));
  let made = 0;
  for (const part of PARTS.filter((p) => slugs.includes(p.slug))) {
    const cover = join(ROOT, 'export', part.slug, `${part.cover?.file}.png`);
    if (!part.cover || !existsSync(cover)) continue;
    const hash = createHash('sha1').update(await readFile(cover)).digest('hex').slice(0, 12);
    const out = join(ROOT, thumbPath(part.slug));
    if (manifest[part.slug] === hash && existsSync(out)) continue;
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', cover, '-vf', 'scale=360:640:flags=lanczos', '-q:v', '4', out]);
    manifest[part.slug] = hash;
    made++;
  }
  // Drop thumbnails of parts that no longer exist.
  const live = new Set(PARTS.map((p) => p.slug));
  for (const f of await readdir(THUMBS)) {
    if (f.endsWith('.jpg') && !live.has(f.replace(/\.jpg$/, ''))) await rm(join(THUMBS, f));
  }
  for (const slug of Object.keys(manifest)) if (!live.has(slug)) delete manifest[slug];
  await writeFile(MANIFEST, `${JSON.stringify(Object.fromEntries(Object.entries(manifest).sort()), null, 2)}\n`);
  return made;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const slugs = process.argv.slice(2);
  const made = await makeThumbs(slugs.length ? slugs : undefined);
  console.log(`thumbs/: ${made} cover thumbnail${made === 1 ? '' : 's'} made, the rest were up to date`);
}
