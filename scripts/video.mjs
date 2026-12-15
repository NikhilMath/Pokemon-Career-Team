// Turns a part's exported PNGs into a 1080x1920 MP4 for YouTube Shorts,
// which only takes videos. Each slide holds for a set time and slides left
// into the next one, like swiping the slideshow.
//
//   npm run video                           every part
//   npm run video -- majors-part-5          one or more parts
//
// Needs ffmpeg (brew install ffmpeg). Reads export/<slug>/*.png as they are,
// so it works on frozen parts too without touching their slides.

import { readdir } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { PARTS } from './slides-data.mjs';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const EXPORT = join(ROOT, 'export');

// Seconds each slide is fully on screen. The cover is a quick hook, every
// item slide gets long enough to read the title and take in the team, and
// the closing slide stays up for the comment ask.
export const TIMING = { cover: 2.5, item: 4, closing: 3, swipe: 0.35 };
// Slides with more to read hold longer: cities give a sentence per Pokémon,
// Pokémon GO lists every Pokémon's moves. A 12-slide cities part still
// comes in under a minute, so a Short with licensed music is not blocked.
const ITEM_BY_SERIES = { cities: 5, attackers: 5 };
// A part can set its own timing and transition with `video`, for formats
// that are really videos (a team revealed one Pokémon at a time):
//   video: { transition: 'fade', swipe: 0.2, cover: 1.5, item: 1, closing: 3 }
// `transition` is any ffmpeg xfade transition (slideleft, the swipe, by
// default; fade for a cut that pops in). One slide can hold longer or
// shorter than the rest with its own `hold` (seconds).
const partOf = (slug) => PARTS.find((p) => p.slug === slug);
export const timingFor = (slug) => ({ ...TIMING, item: ITEM_BY_SERIES[slug.split('-')[0]] ?? TIMING.item, ...partOf(slug)?.video });
// Seconds each slide is held, cover first and closing slide last.
const holdsFor = (slug, slides) => {
  const t = timingFor(slug);
  const items = partOf(slug)?.items ?? [];
  return Array.from({ length: slides }, (_, i) => (i === 0 ? t.cover : i === slides - 1 ? t.closing : items[i - 1]?.hold ?? t.item));
};
export const lengthOf = (slug, slides) =>
  holdsFor(slug, slides).reduce((a, b) => a + b, 0) + timingFor(slug).swipe * (slides - 1);
const FPS = 30;

export const videoName = (slug) => `pokemon-team-${slug}.mp4`;

export async function makeVideo(slug) {
  const dir = join(EXPORT, slug);
  const pngs = (await readdir(dir)).filter((f) => f.endsWith('.png')).sort();
  if (pngs.length < 2) throw new Error(`export/${slug} has no slides to make a video from`);

  const t = timingFor(slug);
  const holds = holdsFor(slug, pngs.length);
  const { swipe } = t;
  const args = ['-y', '-loglevel', 'error'];
  // Each slide's clip also covers the swipe in from the slide before and the
  // swipe out to the next one. If a clip ends before its swipe out starts,
  // the video stops there.
  pngs.forEach((f, i) => {
    const len = holds[i] + (i > 0 ? swipe : 0) + (i < pngs.length - 1 ? swipe : 0);
    args.push('-loop', '1', '-framerate', String(FPS), '-t', len.toFixed(3), '-i', join(dir, f));
  });
  // A silent track, so phone editors that expect audio take the file and
  // YouTube's "Add sound" can lay music over it.
  args.push('-f', 'lavfi', '-i', 'anullsrc=channel_layout=stereo:sample_rate=44100');

  const filters = pngs.map((_, i) => `[${i}:v]scale=1080:1920,setsar=1,format=yuv420p[s${i}]`);
  let last = 's0', offset = 0;
  for (let i = 1; i < pngs.length; i++) {
    offset += holds[i - 1];
    const out = i === pngs.length - 1 ? 'v' : `x${i}`;
    filters.push(`[${last}][s${i}]xfade=transition=${t.transition ?? 'slideleft'}:duration=${swipe}:offset=${offset.toFixed(3)}[${out}]`);
    last = out;
    offset += swipe;
  }
  const total = holds.reduce((a, b) => a + b, 0) + swipe * (pngs.length - 1);

  const file = join(dir, videoName(slug));
  execFileSync('ffmpeg', [
    ...args,
    '-filter_complex', filters.join(';'),
    '-map', '[v]', '-map', `${pngs.length}:a`,
    '-t', total.toFixed(3),
    '-c:v', 'libx264', '-preset', 'slow', '-crf', '18', '-tune', 'stillimage',
    '-pix_fmt', 'yuv420p', '-r', String(FPS),
    '-c:a', 'aac', '-b:a', '128k',
    '-movflags', '+faststart',
    file,
  ], { stdio: 'inherit' });

  // The picture has to run the whole video, not stop early over silence.
  const shown = Number(execFileSync('ffprobe', [
    '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=duration', '-of', 'csv=p=0', file,
  ]).toString());
  if (Math.abs(shown - total) > 0.1) throw new Error(`export/${slug}: the picture runs ${shown}s of ${total.toFixed(2)}s`);
  return { file, seconds: total, slides: pngs.length };
}

// Run directly: make the videos for the slugs given.
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const slugs = process.argv.slice(2).length ? process.argv.slice(2) : PARTS.map((p) => p.slug);
  for (const slug of slugs) {
    const { seconds, slides } = await makeVideo(slug);
    console.log(`✓ export/${slug}/${videoName(slug)}  (${slides} slides, ${seconds.toFixed(1)}s)`);
  }
}
