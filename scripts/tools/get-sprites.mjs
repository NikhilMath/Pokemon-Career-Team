// Fetches the sprites one part file needs, before the part is added to
// slides-data.mjs (after that, `npm run sprites` does it), and checks its
// teams the way `npm run sprites` will: typings against PokéAPI, a legendary
// or mythical on every team, and no two Pokémon from one evolution line.
//
//   node scripts/tools/get-sprites.mjs <part file> <items key>
//   node scripts/tools/get-sprites.mjs scripts/holidays/part-1.mjs slides
//
// A team is `team` on an item (or `teams`: several lists, for a matchup);
// each member starts [name, [types], ...]. Also fetches cover.pokemon.

import { writeFile, readFile, access } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { join, resolve } from 'node:path';
import { chromium } from 'playwright';
import { spriteSlug } from '../slides-data.mjs';

const [file, key] = process.argv.slice(2);
if (!key) throw new Error('usage: get-sprites.mjs <part file> <items key>');
const SPRITES = join(fileURLToPath(new URL('../..', import.meta.url)), 'sprites');
const API = 'https://pokeapi.co/api/v2';
const exists = (p) => access(p).then(() => true, () => false);
const cap = (s) => s[0].toUpperCase() + s.slice(1);
const cache = new Map();
const getJson = (url) => {
  if (!cache.has(url)) cache.set(url, fetch(url).then((r) => { if (!r.ok) throw new Error(`${r.status} for ${url}`); return r.json(); }));
  return cache.get(url);
};
const lookup = async (slug) => {
  try { return await getJson(`${API}/pokemon/${slug}`); } catch {
    const sp = await getJson(`${API}/pokemon-species/${slug}`);
    return getJson((sp.varieties.find((v) => v.is_default) ?? sp.varieties[0]).pokemon.url);
  }
};
const speciesOf = async (name) => getJson((await lookup(spriteSlug(name))).species.url);

async function trim(files) {
  if (!files.length) return;
  const browser = await chromium.launch();
  const page = await browser.newPage();
  for (const f of files) {
    const src = `data:image/png;base64,${(await readFile(f)).toString('base64')}`;
    const out = await page.evaluate(async (src) => {
      const img = new Image(); img.src = src; await img.decode();
      const c = document.createElement('canvas'); c.width = img.width; c.height = img.height;
      const ctx = c.getContext('2d'); ctx.drawImage(img, 0, 0);
      const { data } = ctx.getImageData(0, 0, c.width, c.height);
      let x0 = c.width, y0 = c.height, x1 = -1, y1 = -1;
      for (let y = 0; y < c.height; y++) for (let x = 0; x < c.width; x++) if (data[(y * c.width + x) * 4 + 3] > 8) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
      if (x1 < 0) return null;
      x0 = Math.max(0, x0 - 2); y0 = Math.max(0, y0 - 2); x1 = Math.min(c.width - 1, x1 + 2); y1 = Math.min(c.height - 1, y1 + 2);
      const t = document.createElement('canvas'); t.width = x1 - x0 + 1; t.height = y1 - y0 + 1;
      t.getContext('2d').drawImage(c, x0, y0, t.width, t.height, 0, 0, t.width, t.height);
      return t.toDataURL('image/png').split(',')[1];
    }, src);
    if (out) await writeFile(f, Buffer.from(out, 'base64'));
  }
  await browser.close();
}

const part = (await import(pathToFileURL(resolve(file)).href)).default;
const teams = part[key].flatMap((it) => (it.teams ?? [it.team]).filter(Boolean).map((team) => ({ label: it.name ?? it.file, team })));
const problems = [];
const fetched = [];
const all = new Map(teams.flatMap((t) => t.team.map(([n, types]) => [n, types])));
await Promise.all([...all].map(async ([name, types]) => {
  try {
    const data = await lookup(spriteSlug(name));
    const api = [...data.types].sort((a, b) => a.slot - b.slot).map((t) => cap(t.type.name));
    if (api.join('/') !== (types ?? []).join('/')) problems.push(`${name}: file says ${(types ?? []).join('/')}, PokéAPI says ${api.join('/')}`);
    const out = join(SPRITES, `${spriteSlug(name)}.png`);
    if (await exists(out)) return;
    const art = data.sprites.other?.['official-artwork']?.front_default ?? data.sprites.other?.home?.front_default ?? data.sprites.front_default;
    const img = await fetch(art);
    if (!img.ok) throw new Error(`artwork download failed (${img.status})`);
    await writeFile(out, Buffer.from(await img.arrayBuffer()));
    fetched.push(out);
  } catch (e) { problems.push(`${name}: ${e.message}`); }
}));
await trim(fetched);
for (const f of fetched) { try { execFileSync('sips', ['-Z', '400', f], { stdio: 'ignore' }); } catch {} }
if (part.cover?.pokemon) {
  const out = join(SPRITES, `cover-${spriteSlug(part.cover.pokemon)}.png`);
  if (!await exists(out)) {
    try {
      const img = await fetch((await lookup(spriteSlug(part.cover.pokemon))).sprites.other['official-artwork'].front_default);
      await writeFile(out, Buffer.from(await img.arrayBuffer()));
      await trim([out]);
    } catch (e) { problems.push(`cover ${part.cover.pokemon}: ${e.message}`); }
  }
}
for (const { label, team } of teams) {
  const sp = await Promise.all(team.map(([n]) => speciesOf(n).catch(() => null)));
  if (!sp.some((s) => s && (s.is_legendary || s.is_mythical))) problems.push(`${label}: no legendary or mythical on the team`);
  for (let i = 0; i < team.length; i++) for (let j = i + 1; j < team.length; j++) {
    const a = sp[i], b = sp[j];
    if (!a || !b || a.evolution_chain.url !== b.evolution_chain.url) continue;
    const { chain } = await getJson(a.evolution_chain.url);
    const up = new Map();
    const walk = (n, above) => { up.set(n.species.name, above); n.evolves_to.forEach((x) => walk(x, [n.species.name, ...above])); };
    walk(chain, []);
    if (a.name === b.name || up.get(a.name).includes(b.name) || up.get(b.name).includes(a.name)) problems.push(`${label}: ${team[i][0]} and ${team[j][0]} are in the same evolution line`);
  }
}
console.log(`${fetched.length} sprite(s) fetched, ${all.size} Pokémon checked.`);
if (problems.length) { console.log(`${problems.length} issue(s):\n  ${problems.join('\n  ')}`); process.exitCode = 1; } else console.log('No issues.');
