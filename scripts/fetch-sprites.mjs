// Downloads official artwork for every Pokémon in the slideshow from PokéAPI
// into ./sprites/<slug>.png and checks the typings in slides-data.mjs against
// the API. Existing sprites are kept; pass --force to re-download them.
//
//   npm run sprites            # fetch missing sprites + check types
//   npm run sprites -- --force # re-download everything

import { mkdir, writeFile, access } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { COVER, JOBS, spriteSlug } from './slides-data.mjs';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const SPRITES = join(ROOT, 'sprites');
const API = 'https://pokeapi.co/api/v2';
const SPRITE_SIZE = 300; // 2x the 150px slot on the slides
const force = process.argv.includes('--force');

const cap = (s) => s[0].toUpperCase() + s.slice(1);
const exists = (p) => access(p).then(() => true, () => false);

async function getJson(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} for ${url}`);
  return res.json();
}

// /pokemon/<name> works for nearly everything; fall back to the species'
// default variety for Pokémon whose base name is a species, not a form.
async function lookup(slug) {
  try {
    return await getJson(`${API}/pokemon/${slug}`);
  } catch {
    const species = await getJson(`${API}/pokemon-species/${slug}`);
    const def = species.varieties.find((v) => v.is_default) ?? species.varieties[0];
    return getJson(def.pokemon.url);
  }
}

function shrink(file) {
  // macOS ships `sips`; elsewhere the full-size artwork is kept as-is.
  try {
    execFileSync('sips', ['-Z', String(SPRITE_SIZE), file], { stdio: 'ignore' });
  } catch {}
}

await mkdir(SPRITES, { recursive: true });

const problems = [];
for (const job of JOBS) {
  await Promise.all(job.team.map(async ([name, types]) => {
    const slug = spriteSlug(name);
    const out = join(SPRITES, `${slug}.png`);
    try {
      const data = await lookup(slug);
      const apiTypes = [...data.types].sort((a, b) => a.slot - b.slot).map((t) => cap(t.type.name));
      if (apiTypes.join('/') !== types.join('/')) {
        problems.push(`${name}: slides say ${types.join('/')}, PokéAPI says ${apiTypes.join('/')}`);
      }

      if (!force && await exists(out)) {
        console.log(`  kept     ${slug}.png`);
        return;
      }
      const art = data.sprites.other?.['official-artwork']?.front_default
        ?? data.sprites.other?.home?.front_default
        ?? data.sprites.front_default;
      if (!art) throw new Error('no artwork listed');
      const img = await fetch(art);
      const type = img.headers.get('content-type') ?? '';
      if (!img.ok || !type.startsWith('image/png')) throw new Error(`artwork download failed (${img.status} ${type})`);
      await writeFile(out, Buffer.from(await img.arrayBuffer()));
      shrink(out);
      console.log(`  fetched  ${slug}.png`);
    } catch (err) {
      problems.push(`${name}: ${err.message}`);
    }
  }));
}

// Cover art is kept at full resolution (official artwork is 475px).
{
  const slug = spriteSlug(COVER.pokemon);
  const out = join(SPRITES, `cover-${slug}.png`);
  try {
    if (force || !await exists(out)) {
      const data = await lookup(slug);
      const art = data.sprites.other?.['official-artwork']?.front_default;
      const img = await fetch(art);
      if (!img.ok) throw new Error(`cover artwork download failed (${img.status})`);
      await writeFile(out, Buffer.from(await img.arrayBuffer()));
      console.log(`  fetched  cover-${slug}.png`);
    } else {
      console.log(`  kept     cover-${slug}.png`);
    }
  } catch (err) {
    problems.push(`cover ${COVER.pokemon}: ${err.message}`);
  }
}

if (problems.length) {
  console.warn(`\n${problems.length} issue(s):\n  ${problems.join('\n  ')}`);
  process.exitCode = 1;
} else {
  console.log('\nAll sprites present and every typing matches PokéAPI.');
}
