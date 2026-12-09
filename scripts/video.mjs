// Turns a part's exported PNGs into a 1080x1920 MP4 for YouTube Shorts,
// which only takes videos. Each slide holds for a set time and slides left
// into the next one, like swiping the slideshow.
//
//   npm run video -- majors-part-5          one or more parts
//
// Needs ffmpeg (brew install ffmpeg). Reads export/<slug>/*.png as they are,
// so it works on frozen parts too without touching their slides.

import { readdir } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const EXPORT = join(ROOT, 'export');

// Seconds each slide is fully on screen. The cover is a quick hook, every
// item slide gets long enough to read the title and take in the team, and
// the closing slide stays up for the comment ask.
export const TIMING = { cover: 2.5, item: 4, closing: 3, swipe: 0.35 };
const FPS = 30;

export const videoName = (slug) => `pokemon-team-${slug}.mp4`;

export async function makeVideo(slug) {
  const dir = join(EXPORT, slug);
  const pngs = (await readdir(dir)).filter((f) => f.endsWith('.png')).sort();
  if (pngs.length < 2) throw new Error(`export/${slug} has no slides to make a video from`);

  const holds = pngs.map((f, i) => (i === 0 ? TIMING.cover : i === pngs.length - 1 ? TIMING.closing : TIMING.item));
  const { swipe } = TIMING;
  const args = ['-y', '-loglevel', 'error'];
  // Every slide but the last also runs through the swipe into the next one.
  pngs.forEach((f, i) => {
    const len = holds[i] + (i < pngs.length - 1 ? swipe : 0);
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
    filters.push(`[${last}][s${i}]xfade=transition=slideleft:duration=${swipe}:offset=${offset.toFixed(3)}[${out}]`);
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
  return { file, seconds: total, slides: pngs.length };
}

// Run directly: make the videos for the slugs given.
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const slugs = process.argv.slice(2);
  if (!slugs.length) {
    console.error('Usage: npm run video -- <slug> [<slug> …]   e.g. majors-part-5');
    process.exit(1);
  }
  for (const slug of slugs) {
    const { seconds, slides } = await makeVideo(slug);
    console.log(`✓ export/${slug}/${videoName(slug)}  (${slides} slides, ${seconds.toFixed(1)}s)`);
  }
}
