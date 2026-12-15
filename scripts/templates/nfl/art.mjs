// Drawings for the NFL Team series: the stadium at night behind every slide
// and one small emblem per team. All of it is original and generic (a
// cheese wedge, a paw print, a bell): no logos, helmets or wordmarks.

// A repeatable random number generator, so a slide draws the same every time.
const rng = (seed) => () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);

// ---------- Emblems ----------
// Each is drawn in a 100 x 100 box in `currentColor`; .dk is a shadow tone
// and .ink is the dark used for detail on top.
const cutlass = '<path d="M48 10C63 28 63 54 53 70h-7c6-16 6-38-2-56z"/><rect x="38" y="70" width="23" height="6" rx="2"/><rect x="46" y="76" width="7" height="13"/><circle cx="49.500" cy="91" r="4.500"/>';

export const EMBLEMS = {
  cheese: '<path d="M6 76h88V42z"/><path class="dk" d="M6 76 94 42 80 31z" opacity=".55"/><path d="M6 76 94 42 80 31z" opacity=".55"/><circle class="ink" cx="72" cy="63" r="7"/><circle class="ink" cx="52" cy="69" r="4.500"/><circle class="ink" cx="86" cy="52" r="3.500"/><circle class="ink" cx="36" cy="71" r="3"/>',
  paw: '<ellipse cx="50" cy="67" rx="24" ry="19"/><ellipse cx="21" cy="43" rx="9" ry="12" transform="rotate(-20 21 43)"/><ellipse cx="40" cy="26" rx="9.500" ry="13" transform="rotate(-6 40 26)"/><ellipse cx="60" cy="26" rx="9.500" ry="13" transform="rotate(6 60 26)"/><ellipse cx="79" cy="43" rx="9" ry="12" transform="rotate(20 79 43)"/>',
  arrow: '<g transform="rotate(-45 50 50)"><rect x="12" y="46.500" width="62" height="7"/><path d="M68 32 98 50 68 68z"/><path d="M12 50 2 37h15l9 13zM12 50 2 63h15l9-13z"/></g>',
  swords: `<g transform="rotate(38 50 56)">${cutlass}</g><g transform="translate(100 0) scale(-1 1) rotate(38 50 56)">${cutlass}</g>`,
  towel: '<path d="M12 30c16-10 30 10 46 0s24-8 30 0l-4 50c-14-8-26 8-42 0s-20-8-26 0z"/><path class="ink" d="M15 37c15-9 29 10 44 1s22-8 28-1l-.500 5c-6-7-13-7-27 1s-29-10-44-1zM18 68c7-6 14-6 25 0s27-8 42 0l-.500 5c-15-8-31 6-42 0s-18-6-24 0z" opacity=".8"/>',
  feather: '<path d="M80 8C50 12 24 40 21 72l-8 18 6 3 8-17C58 72 84 44 80 8z"/><path class="ink" d="M23 80 73 18l2 2-49 62zM38 46l14 2-16 4zM48 34l14 2-16 4zM30 60l14 2-16 4z" opacity=".75"/>',
  pickaxe: '<path d="M20 92 14 86 60 28l8 6z"/><path d="M28 22C56 6 84 18 94 46l-9 2C72 28 54 24 34 32z"/><path d="M60 80 73 68l15 4 4 13-12 8-15-2z"/><path class="ink" d="M73 68l3 12-11 11zM76 80l16 5" opacity=".5"/>',
  flag: '<rect x="14" y="6" width="7" height="90" rx="3.500"/><path d="M21 12c18-8 34 10 68 0v46c-34 10-50-8-68 0z"/><text class="ink num" x="55" y="48" text-anchor="middle">12</text>',
  hat: '<path d="M2 60c7-13 19-5 28 4h40c9-9 21-17 28-4-8 26-88 26-96 0z"/><path d="M29 64C27 36 35 20 46 29c3 3 5 3 8 0 11-9 19 7 17 35z"/><path class="ink" d="M29 54c12 5 30 5 42 0l.500 9c-12 4-31 4-43 0z" opacity=".7"/>',
  bell: '<rect x="20" y="4" width="60" height="12" rx="3"/><path d="M40 16h20v6H40z"/><path d="M30 26c0-8 40-8 40 0 0 22 8 38 20 50H10c12-12 20-28 20-50z"/><rect x="6" y="74" width="88" height="10" rx="5"/><circle cx="50" cy="91" r="6"/><path class="ink" d="M47 84l5-13-7-10 6-12 3 1-4 10 7 10-5 14z" opacity=".8"/>',
  ball: '<path d="M8 50C22 24 78 24 92 50 78 76 22 76 8 50z"/><path class="ink" d="M30 48.500h40v3H30zM38 43h3v14h-3zM48.500 43h3v14h-3zM59 43h3v14h-3z" opacity=".8"/>',
};

export const emblem = (key, cls = '') => {
  if (!EMBLEMS[key]) throw new Error(`No emblem called "${key}". There are: ${Object.keys(EMBLEMS).join(', ')}`);
  return `<svg class="emblem ${cls}" viewBox="0 0 100 100" aria-hidden="true">${EMBLEMS[key]}</svg>`;
};

// ---------- Weather ----------
// What falls over the field. Each returns SVG for the whole 1080 x 1920 slide.
const WEATHER = {
  snow: (r) => Array.from({ length: 150 }, () => {
    const s = 2 + r() * 7;
    return `<circle cx="${(r() * 1080).toFixed(0)}" cy="${(r() * 1920).toFixed(0)}" r="${s.toFixed(1)}" fill="#fff" opacity="${(0.25 + r() * 0.6).toFixed(2)}"/>`;
  }).join(''),
  rain: (r) => Array.from({ length: 170 }, () => {
    const x = r() * 1180 - 50, y = r() * 1920, l = 30 + r() * 70;
    return `<path d="M${x.toFixed(0)} ${y.toFixed(0)}l${(-l * 0.26).toFixed(0)} ${l.toFixed(0)}" stroke="#DDEBFF" stroke-width="${(1.5 + r() * 2.5).toFixed(1)}" stroke-linecap="round" opacity="${(0.15 + r() * 0.4).toFixed(2)}"/>`;
  }).join(''),
  embers: (r) => Array.from({ length: 110 }, () => {
    const s = 2 + r() * 6, y = 300 + r() * r() * 1620;
    return `<circle cx="${(r() * 1080).toFixed(0)}" cy="${(1920 - y + 300).toFixed(0)}" r="${s.toFixed(1)}" fill="${r() > 0.5 ? '#FFB02E' : '#FF6A1F'}" opacity="${(0.35 + r() * 0.6).toFixed(2)}"/>`;
  }).join(''),
  sparks: (r) => Array.from({ length: 120 }, () => {
    const x = r() * 1080, y = r() * 1920, l = 14 + r() * 46, a = (r() - 0.5) * 1.6;
    return `<path d="M${x.toFixed(0)} ${y.toFixed(0)}l${(Math.sin(a) * l).toFixed(0)} ${(Math.cos(a) * l).toFixed(0)}" stroke="${r() > 0.4 ? '#FFD23F' : '#FFF3C4'}" stroke-width="${(2 + r() * 3).toFixed(1)}" stroke-linecap="round" opacity="${(0.3 + r() * 0.6).toFixed(2)}"/>`;
  }).join(''),
  stars: (r) => Array.from({ length: 90 }, () => {
    const x = r() * 1080, y = r() * 1920, s = 5 + r() * 16;
    return `<path d="M${x.toFixed(0)} ${(y - s).toFixed(0)}l${(s * 0.22).toFixed(1)} ${(s * 0.78).toFixed(1)} ${(s * 0.78).toFixed(1)} ${(s * 0.22).toFixed(1)} ${(-s * 0.78).toFixed(1)} ${(s * 0.22).toFixed(1)} ${(-s * 0.22).toFixed(1)} ${(s * 0.78).toFixed(1)} ${(-s * 0.22).toFixed(1)} ${(-s * 0.78).toFixed(1)} ${(-s * 0.78).toFixed(1)} ${(-s * 0.22).toFixed(1)} ${(s * 0.78).toFixed(1)} ${(-s * 0.22).toFixed(1)}z" fill="#fff" opacity="${(0.2 + r() * 0.55).toFixed(2)}"/>`;
  }).join(''),
  confetti: (r) => Array.from({ length: 130 }, () => {
    const x = r() * 1080, y = r() * 1920, w = 10 + r() * 16;
    const c = ['#FFD60A', '#fff', '#FF4D4D', '#39C6FF', '#7ED321'][Math.floor(r() * 5)];
    return `<rect x="${x.toFixed(0)}" y="${y.toFixed(0)}" width="${w.toFixed(0)}" height="${(w * 0.45).toFixed(0)}" fill="${c}" opacity="${(0.35 + r() * 0.55).toFixed(2)}" transform="rotate(${(r() * 180).toFixed(0)} ${x.toFixed(0)} ${y.toFixed(0)})"/>`;
  }).join(''),
};

// One bank of floodlights centered on (cx, cy), with its glow and beam.
const lights = (cx, cy, lean) => {
  const lamps = [];
  for (let row = 0; row < 3; row++) for (let col = 0; col < 6; col++) {
    const x = cx - 100 + col * 40, y = cy - 34 + row * 34;
    lamps.push(`<circle cx="${x}" cy="${y}" r="17" fill="#fff" opacity=".22"/><circle cx="${x}" cy="${y}" r="11" fill="#fff"/>`);
  }
  return `<path d="M${cx - 90} ${cy + 40}L${cx + 90} ${cy + 40}L${cx + 620 * lean + 520} 1920L${cx + 620 * lean - 520} 1920z" fill="url(#nflBeam)"/>
  <circle cx="${cx}" cy="${cy}" r="330" fill="url(#nflGlow)"/>
  <rect x="${cx - 132}" y="${cy - 62}" width="264" height="124" rx="12" fill="#161C2C" stroke="#39425A" stroke-width="4"/>
  <rect x="${cx - 8}" y="0" width="16" height="${cy - 62}" fill="#161C2C"/>
  ${lamps.join('')}`;
};

// The stadium: night sky, floodlights, a crowd in both teams' colors, and
// the field, split down the middle (x 486, the middle of the safe box) in
// the two teams' colors, with an end zone and both emblems at the bottom.
//   a, b      { color, accent, emblem } for the left and right half
//   weather   a key of WEATHER, or nothing
//   top       where the field starts
export const stadium = ({ a, b, weather, seed = 1, top = 474 }) => {
  const r = rng(seed * 7919 + 13);
  const MID = 486;
  const crowd = Array.from({ length: 900 }, () => {
    const x = r() * 1080, y = 150 + r() * (top - 150);
    const mine = x < MID ? a : b;
    const pick = r();
    const fill = pick < 0.45 ? mine.accent : pick < 0.7 ? mine.color : pick < 0.9 ? '#C9D2E3' : '#fff';
    return `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(3 + r() * 3).toFixed(1)}" fill="${fill}" opacity="${(0.25 + r() * 0.5).toFixed(2)}"/>`;
  }).join('');
  const flashes = Array.from({ length: 26 }, () => {
    const x = r() * 1080, y = 170 + r() * (top - 190), s = 6 + r() * 12;
    return `<path d="M${x.toFixed(0)} ${(y - s).toFixed(0)}l2 ${(s - 2).toFixed(0)} ${(s - 2).toFixed(0)} 2 ${(-s + 2).toFixed(0)} 2 -2 ${(s - 2).toFixed(0)} -2 ${(-s + 2).toFixed(0)} ${(-s + 2).toFixed(0)} -2 ${(s - 2).toFixed(0)} -2z" fill="#fff" opacity="${(0.5 + r() * 0.5).toFixed(2)}"/>`;
  }).join('');
  const lines = [];
  const END = 1560;
  for (let y = top, i = 0; y < END; y += 153, i++) {
    lines.push(`<rect x="0" y="${y}" width="1080" height="153" fill="${i % 2 ? '#000' : '#fff'}" opacity="${i % 2 ? 0.1 : 0.05}"/>`);
    lines.push(`<rect x="0" y="${y - 2}" width="1080" height="4" fill="#fff" opacity=".34"/>`);
    for (let k = 1; k < 5; k++) {
      const hy = y + k * 30.6;
      lines.push(`<path d="M10 ${hy}h26M936 ${hy}h26M1050 ${hy}h30" stroke="#fff" stroke-width="3" opacity=".3"/>`);
    }
    const yards = [10, 20, 30, 40, 50, 40, 30, 20][i] ?? 10;
    if (y + 153 < END + 20) lines.push(`<text class="yard" transform="translate(994 ${y + 76}) rotate(90)" y="22" text-anchor="middle">${yards}</text>`);
  }
  const zone = (x, w, side, id) => `<rect x="${x}" y="${END + 10}" width="${w}" height="${1920 - END - 10}" fill="${side.color}"/>
  <rect x="${x}" y="${END + 10}" width="${w}" height="${1920 - END - 10}" fill="url(#${id})"/>
  <svg x="${x + w / 2 - 130}" y="${END + 62}" width="260" height="260" viewBox="0 0 100 100" style="color:${side.accent}" class="emblem ez">${EMBLEMS[side.emblem] ?? EMBLEMS.ball}</svg>`;
  const hatch = (id, c) => `<pattern id="${id}" width="46" height="46" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)"><rect width="16" height="46" fill="${c}" opacity=".2"/></pattern>`;
  return `<svg class="stadium" viewBox="0 0 1080 1920" width="1080" height="1920" aria-hidden="true">
  <defs>
    <linearGradient id="nflSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#04060E"/><stop offset="1" stop-color="#111B38"/></linearGradient>
    <radialGradient id="nflGlow"><stop offset="0" stop-color="#fff" stop-opacity=".8"/><stop offset=".35" stop-color="#BFD6FF" stop-opacity=".26"/><stop offset="1" stop-color="#BFD6FF" stop-opacity="0"/></radialGradient>
    <linearGradient id="nflBeam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".2"/><stop offset=".6" stop-color="#fff" stop-opacity=".03"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
    <linearGradient id="nflShade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset=".18" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".5"/></linearGradient>
    <linearGradient id="nflSeam" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset=".5" stop-color="#000" stop-opacity=".55"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>
    ${hatch('nflHatchA', a.accent)}${hatch('nflHatchB', b.accent)}
  </defs>
  <rect width="1080" height="${top}" fill="url(#nflSky)"/>
  <path d="M0 150Q540 96 1080 150V${top}H0z" fill="#0C1326"/>
  <path d="M0 262Q540 214 1080 262V${top}H0z" fill="#0F1830"/>
  <path d="M0 372Q540 330 1080 372V${top}H0z" fill="#121D3A"/>
  ${crowd}
  <path d="M0 258Q540 210 1080 258v8Q540 218 0 266zM0 368Q540 326 1080 368v8Q540 334 0 376z" fill="#05070E" opacity=".8"/>
  ${flashes}
  <rect x="0" y="${top}" width="${MID}" height="${END - top + 10}" fill="${a.color}"/>
  <rect x="${MID}" y="${top}" width="${1080 - MID}" height="${END - top + 10}" fill="${b.color}"/>
  ${lines.join('\n  ')}
  ${zone(0, MID, a, 'nflHatchA')}
  ${zone(MID, 1080 - MID, b, 'nflHatchB')}
  <rect x="0" y="${END}" width="1080" height="12" fill="#fff" opacity=".9"/>
  <rect x="0" y="${top}" width="1080" height="${1920 - top}" fill="url(#nflShade)"/>
  <rect x="${MID - 70}" y="${top}" width="140" height="${1920 - top}" fill="url(#nflSeam)"/>
  <rect x="${MID - 3}" y="${top}" width="6" height="${1920 - top}" fill="#fff" opacity=".85"/>
  <rect x="0" y="${top - 12}" width="1080" height="12" fill="#05070E"/>
  <rect x="0" y="${top - 4}" width="1080" height="4" fill="#fff" opacity=".5"/>
  ${lights(150, 86, 0.35)}
  ${lights(930, 86, -0.35)}
  <path d="M330 0v176M642 0v176" stroke="#1B2233" stroke-width="12"/>
  <path d="M330 0v176M642 0v176" stroke="#465172" stroke-width="3"/>
  ${weather && WEATHER[weather] ? `<g class="weather">${WEATHER[weather](rng(seed * 104729 + 7))}</g>` : ''}
</svg>`;
};
