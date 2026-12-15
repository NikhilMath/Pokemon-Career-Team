// Downloads official artwork for every Pokémon in the slideshow from PokéAPI
// into ./sprites/<slug>.png and checks the typings in slides-data.mjs against
// the API. Existing sprites are kept; pass --force to re-download them.
//
//   npm run sprites            # fetch missing sprites + check types
//   npm run sprites -- --force # re-download everything
//   npm run sprites -- --lines # also list posted teams that share an evolution line

import { mkdir, writeFile, readFile, access } from 'node:fs/promises';
import { chromium } from 'playwright';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { PARTS, spriteSlug } from './slides-data.mjs';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const SPRITES = join(ROOT, 'sprites');
const API = 'https://pokeapi.co/api/v2';
const SPRITE_SIZE = 400; // longest side after trimming; slides draw them at up to 360px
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

// Official artwork has transparent margins of different sizes, which makes
// some Pokémon look smaller than others. Crop every sprite to its visible
// pixels (plus 2px) so each one fills its slot on the slides.
async function trim(files) {
  if (!files.length) return;
  const browser = await chromium.launch();
  const page = await browser.newPage();
  for (const file of files) {
    const src = `data:image/png;base64,${(await readFile(file)).toString('base64')}`;
    const out = await page.evaluate(async (src) => {
      const img = new Image();
      img.src = src;
      await img.decode();
      const c = document.createElement('canvas');
      c.width = img.width; c.height = img.height;
      const ctx = c.getContext('2d');
      ctx.drawImage(img, 0, 0);
      const { data } = ctx.getImageData(0, 0, c.width, c.height);
      let minX = c.width, minY = c.height, maxX = -1, maxY = -1;
      for (let y = 0; y < c.height; y++) {
        for (let x = 0; x < c.width; x++) {
          if (data[(y * c.width + x) * 4 + 3] > 8) {
            if (x < minX) minX = x;
            if (x > maxX) maxX = x;
            if (y < minY) minY = y;
            if (y > maxY) maxY = y;
          }
        }
      }
      if (maxX < 0) return null;
      minX = Math.max(0, minX - 2); minY = Math.max(0, minY - 2);
      maxX = Math.min(c.width - 1, maxX + 2); maxY = Math.min(c.height - 1, maxY + 2);
      const w = maxX - minX + 1, h = maxY - minY + 1;
      if (w === c.width && h === c.height) return null; // already trimmed
      const t = document.createElement('canvas');
      t.width = w; t.height = h;
      t.getContext('2d').drawImage(c, minX, minY, w, h, 0, 0, w, h);
      return t.toDataURL('image/png').split(',')[1];
    }, src);
    if (out) await writeFile(file, Buffer.from(out, 'base64'));
  }
  await browser.close();
}

function shrink(file) {
  // macOS ships `sips`; elsewhere the full-size artwork is kept as-is.
  try {
    execFileSync('sips', ['-Z', String(SPRITE_SIZE), file], { stdio: 'ignore' });
  } catch {}
}

await mkdir(SPRITES, { recursive: true });
const fetched = [];

// Every Pokémon across all parts, once each (a Pokémon can show up in more
// than one team).
const team = new Map();
for (const part of PARTS) {
  for (const item of part.items) for (const [name, types] of item.team) team.set(name, types);
}

const problems = [];
await Promise.all([...team].map(async ([name, types]) => {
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
    fetched.push(out);
    console.log(`  fetched  ${slug}.png`);
  } catch (err) {
    problems.push(`${name}: ${err.message}`);
  }
}));

await trim(fetched);
fetched.forEach(shrink);

// Cover art is kept at full resolution (official artwork is 475px).
for (const pokemon of new Set(PARTS.map((p) => p.cover.pokemon).filter(Boolean))) {
  const slug = spriteSlug(pokemon);
  const out = join(SPRITES, `cover-${slug}.png`);
  try {
    if (force || !await exists(out)) {
      const data = await lookup(slug);
      const art = data.sprites.other?.['official-artwork']?.front_default;
      const img = await fetch(art);
      if (!img.ok) throw new Error(`cover artwork download failed (${img.status})`);
      await writeFile(out, Buffer.from(await img.arrayBuffer()));
      await trim([out]);
      console.log(`  fetched  cover-${slug}.png`);
    } else {
      console.log(`  kept     cover-${slug}.png`);
    }
  } catch (err) {
    problems.push(`cover ${pokemon}: ${err.message}`);
  }
}

// Series marked `special` need at least one legendary or mythical per team.
const species = new Map();
const isSpecial = async (name) => {
  const slug = spriteSlug(name);
  if (!species.has(slug)) {
    species.set(slug, getJson(`${API}/pokemon-species/${slug}`).catch(() => lookup(slug).then((p) => getJson(p.species.url))));
  }
  const s = await species.get(slug);
  return s.is_legendary || s.is_mythical;
};
for (const part of PARTS.filter((p) => p.series.special && !p.frozen)) {
  for (const item of part.items) {
    const flags = await Promise.all(item.team.map(([n]) => isSpecial(n)));
    if (!flags.some(Boolean)) problems.push(`${part.series.name} Part ${part.n}, ${item.label}: no legendary or mythical on the team`);
  }
}

// No team has two Pokémon from the same evolution line (Machop and Machamp,
// or the same Pokémon twice as a Mega or Shadow). Branches of one family
// that don't evolve into each other (Espeon and Umbreon) are fine.
// Skipped: Pokémon GO raid teams, which are picked by damage alone, and a
// part marked `oneLine: true`, whose whole idea is one evolution line.
// Frozen parts and finished series were posted as they are, so theirs
// don't fail the check; `--lines` lists them.
const speciesOf = async (name) => {
  await isSpecial(name);
  return species.get(spriteSlug(name));
};
const chains = new Map();
// Each species in a chain mapped to the species it evolved from, back to
// the start: bulbasaur -> [], venusaur -> [ivysaur, bulbasaur].
const ancestorsIn = (url) => {
  if (!chains.has(url)) {
    chains.set(url, getJson(url).then(({ chain }) => {
      const up = new Map();
      const walk = (node, above) => {
        up.set(node.species.name, above);
        for (const next of node.evolves_to) walk(next, [node.species.name, ...above]);
      };
      walk(chain, []);
      return up;
    }));
  }
  return chains.get(url);
};
const sameLine = async (a, b) => {
  const [sa, sb] = await Promise.all([speciesOf(a), speciesOf(b)]);
  if (sa.evolution_chain.url !== sb.evolution_chain.url) return false;
  if (sa.name === sb.name) return true;
  const up = await ancestorsIn(sa.evolution_chain.url);
  return up.get(sa.name).includes(sb.name) || up.get(sb.name).includes(sa.name);
};
const posted = [];
for (const part of PARTS.filter((p) => p.series.id !== 'attackers' && !p.oneLine)) {
  for (const item of part.items) {
    const names = [...new Set(item.team.map(([n]) => n))];
    for (let i = 0; i < names.length; i++) {
      for (let j = i + 1; j < names.length; j++) {
        if (!await sameLine(names[i], names[j]).catch(() => false)) continue;
        const what = `${part.series.name} Part ${part.n}, ${item.label}: ${names[i]} and ${names[j]} are in the same evolution line`;
        (part.frozen || part.series.finished ? posted : problems).push(what);
      }
    }
  }
}
if (posted.length && process.argv.includes('--lines')) {
  console.log(`\nPosted parts with two Pokémon from one evolution line (frozen, left as they are):\n  ${posted.join('\n  ')}`);
}

if (problems.length) {
  console.warn(`\n${problems.length} issue(s):\n  ${problems.join('\n  ')}`);
  process.exitCode = 1;
} else {
  console.log('\nAll sprites present and every typing matches PokéAPI.');
}
