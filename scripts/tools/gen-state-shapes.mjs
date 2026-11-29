// Builds simplified outlines of the 50 states (and the whole US map) from
// us-atlas's states-albers-10m.json (US Census Bureau cartographic
// boundaries, already in an Albers USA projection), written to
// scripts/templates/state-shapes.mjs. Only needed if the shapes change. Run
// it from a scratch folder with its packages installed:
//
//   npm i us-atlas@3 topojson-client@3 topojson-simplify@3 d3-geo@3
//   node <repo>/scripts/tools/gen-state-shapes.mjs <repo>/scripts/templates/state-shapes.mjs 3
//
// The 3 is how much to simplify (bigger is coarser; 3 keeps every state
// recognizable at about 65 KB for all 50).
import { readFileSync, writeFileSync } from 'node:fs';
import { feature, mesh } from 'topojson-client';
import { presimplify, simplify } from 'topojson-simplify';
import { geoPath, geoIdentity } from 'd3-geo';
const out = process.argv[2];
let topo = JSON.parse(readFileSync(process.argv[4] ?? "node_modules/us-atlas/states-albers-10m.json"));
topo = simplify(presimplify(topo), +process.argv[3] || 0.5);
const states = feature(topo, topo.objects.states).features;
const round = (d, k) => d.replace(/-?\d+\.\d+/g, (n) => (+n).toFixed(k).replace(/\.?0+$/, ''));
const SHAPES = {};
for (const f of states) {
  const name = f.properties.name;
  if (!/^[A-Z]/.test(name) || ['District of Columbia', 'Puerto Rico'].includes(name)) continue;
  // Fit the state into a 100x100 box, keeping its shape.
  const proj = geoIdentity().fitSize([100, 100], f);
  const p = geoPath(proj);
  const [[x0, y0], [x1, y1]] = p.bounds(f);
  SHAPES[name] = { w: +(x1 - x0).toFixed(1), h: +(y1 - y0).toFixed(1), d: round(p(f), 1) };
}
const usProj = geoIdentity().fitSize([1000, 620], feature(topo, topo.objects.nation));
const us = round(geoPath(usProj)(mesh(topo, topo.objects.states)), 1);
const nation = round(geoPath(usProj)(feature(topo, topo.objects.nation)), 1);
const names = Object.keys(SHAPES).sort();
writeFileSync(out, `// Outlines of the 50 states and the whole US map, for the US states series.
// Generated from us-atlas (states-albers-10m.json: US Census Bureau
// cartographic boundaries in an Albers USA projection), simplified. Each
// state is fitted into a 100x100 box; w and h are its size inside it. The
// US map is 1000x620: \`US_BORDERS\` is every state line, \`US_NATION\` the
// outer outline.

export const STATE_SHAPES = {
${names.map((n) => `  ${JSON.stringify(n)}: ${JSON.stringify(SHAPES[n])},`).join('\n')}
};

export const US_NATION = ${JSON.stringify(nation)};

export const US_BORDERS = ${JSON.stringify(us)};
`);
console.log(names.length, 'states', (readFileSync(out).length / 1024).toFixed(0) + 'KB');
