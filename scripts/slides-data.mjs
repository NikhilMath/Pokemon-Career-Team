// Single source of truth for the slideshow. `npm run build` turns this into
// slides/*.html and index.html; `npm run export` turns the slides into PNGs.

export const SERIES_TITLE = 'Your Pokémon team based on your job';

export const TYPE_COLORS = {
  Normal: '#6D6D4E', Fire: '#C2410C', Water: '#1D4ED8', Electric: '#A16207',
  Grass: '#15803D', Ice: '#0E7490', Fighting: '#B91C1C', Poison: '#7E22CE',
  Ground: '#92400E', Flying: '#4F46E5', Psychic: '#BE185D', Bug: '#4D7C0F',
  Rock: '#78716C', Ghost: '#5B21B6', Dragon: '#4338CA', Steel: '#475569',
  Fairy: '#A21CAF', Dark: '#3F3F46',
};

// Line icons on a 24x24 grid, stroked with currentColor (the slide background).
export const ICONS = {
  laptop:
    '<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19.5h20"/>',
  medical:
    '<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',
  book:
    '<path d="M12 6.5C10.5 5 8 4.5 3 4.5v14c5 0 7.5.5 9 2 1.5-1.5 4-2 9-2v-14c-5 0-7.5.5-9 2z"/><path d="M12 6.5v14"/>',
  chefHat:
    '<path d="M6 13.5a4 4 0 1 1 2.2-7.3A4 4 0 0 1 15.8 6.2a4 4 0 1 1 2.2 7.3V19H6z"/><path d="M6 16h12"/>',
  hardHat:
    '<path d="M10 11V5.5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1V11"/><path d="M4 15v-2.5A6.5 6.5 0 0 1 10 6.2"/><path d="M14 6.2a6.5 6.5 0 0 1 6 6.3V15"/><rect x="2" y="15" width="20" height="3.5" rx="1.2"/>',
  briefcase:
    '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/><path d="M3 13h18"/>',
};

// Slide 1. The cover Pokémon's full-size artwork is fetched by `npm run sprites`.
export const COVER = {
  file: '01-cover',
  pokemon: 'Rotom',
  bg: '#E11D74',
  lines: ['Your', 'Pokémon', 'team', 'based on', 'your job'],
};

// Job-themed object drawn behind each Pokémon, on a 272x272 grid. The
// Pokémon art is drawn at the same 272px box, so it spills over the object.
export const BACKDROPS = {
  // IT: a monitor with a light screen and a stand
  monitor: `
    <rect x="22" y="38" width="228" height="160" rx="16" fill="#fff"/>
    <rect x="35" y="51" width="202" height="134" rx="6" fill="#DBEAFE"/>
    <rect x="48" y="64" width="54" height="8" rx="4" fill="#93C5FD"/>
    <rect x="48" y="80" width="84" height="8" rx="4" fill="#93C5FD"/>
    <rect x="48" y="96" width="38" height="8" rx="4" fill="#93C5FD"/>
    <rect x="120" y="196" width="32" height="28" fill="#fff"/>
    <rect x="82" y="220" width="108" height="16" rx="8" fill="#fff"/>`,
  // Nurse: stethoscope (dark tubing, silver earpieces and chest piece)
  // looped around the Pokémon, with the chest piece in the lower right
  stethoscope: `
    <g fill="none" stroke="#1E293B" stroke-width="15" stroke-linecap="round">
      <path d="M92 24C26 74 38 194 136 202"/>
      <path d="M180 24C246 74 234 194 136 202"/>
      <path d="M136 202C136 252 182 264 200 244"/>
    </g>
    <circle cx="92" cy="20" r="13" fill="#E2E8F0" stroke="#1E293B" stroke-width="4"/>
    <circle cx="180" cy="20" r="13" fill="#E2E8F0" stroke="#1E293B" stroke-width="4"/>
    <circle cx="218" cy="222" r="42" fill="#E2E8F0" stroke="#1E293B" stroke-width="5"/>
    <circle cx="218" cy="222" r="28" fill="#fff" stroke="#94A3B8" stroke-width="5"/>
    <circle cx="218" cy="222" r="8" fill="#94A3B8"/>`,
  // Teacher: chalkboard with a wood frame, chalk tray and a little chalk
  chalkboard: `
    <rect x="12" y="44" width="248" height="176" rx="10" fill="#78350F"/>
    <rect x="25" y="57" width="222" height="150" rx="4" fill="#14532D"/>
    <text x="40" y="88" font-family="Rubik, sans-serif" font-weight="700" font-size="22" fill="#fff" fill-opacity=".8">ABC</text>
    <text x="232" y="88" text-anchor="end" font-family="Rubik, sans-serif" font-weight="700" font-size="22" fill="#fff" fill-opacity=".8">2+2</text>
    <rect x="16" y="220" width="240" height="12" rx="4" fill="#92400E"/>
    <rect x="44" y="213" width="26" height="8" rx="4" fill="#fff"/>`,
  // Chef: frying pan with a handle off to the lower right
  pan: `
    <path d="M200 200L254 254" stroke="#1F2937" stroke-width="24" stroke-linecap="round"/>
    <circle cx="126" cy="126" r="106" fill="#1F2937"/>
    <circle cx="126" cy="126" r="90" fill="#374151"/>
    <path d="M62 92A72 72 0 0 1 104 50" fill="none" stroke="#fff" stroke-opacity=".16" stroke-width="10" stroke-linecap="round"/>`,
  // Construction: orange work-zone diamond sign
  workSign: `
    <path d="M136 10L262 136L136 262L10 136Z" fill="#F97316" stroke="#1C1917" stroke-width="10" stroke-linejoin="round"/>
    <path d="M136 34L238 136L136 238L34 136Z" fill="none" stroke="#1C1917" stroke-width="4" stroke-linejoin="round"/>`,
  // Office: sticky note with a folded corner and a strip of tape
  stickyNote: `
    <path d="M34 34H238V206L208 236H34Z" fill="#FDE047"/>
    <path d="M238 206H208V236Z" fill="#CA8A04"/>
    <rect x="104" y="20" width="64" height="26" rx="2" fill="#fff" fill-opacity=".6" transform="rotate(-4 136 33)"/>`,
};

export const JOBS = [
  {
    file: '02-it-worker',
    job: 'Information Technology Worker',
    subtitle: 'Help desk, sysadmins & whoever fixes the Wi-Fi',
    bg: '#2563EB', fg: '#FFFFFF', icon: 'laptop', backdrop: 'monitor',
    team: [
      ['Porygon-Z', ['Normal']],
      ['Rotom', ['Electric', 'Ghost']],
      ['Magnezone', ['Electric', 'Steel']],
      ['Ditto', ['Normal']],
      ['Klinklang', ['Steel']],
      ['Slowpoke', ['Water', 'Psychic']],
    ],
  },
  {
    file: '03-nurse',
    job: 'Nurse',
    subtitle: 'Twelve-hour shifts, zero complaints (out loud)',
    bg: '#DB2777', fg: '#FFFFFF', icon: 'medical', backdrop: 'stethoscope',
    team: [
      ['Blissey', ['Normal']],
      ['Audino', ['Normal']],
      ['Alomomola', ['Water']],
      ['Comfey', ['Fairy']],
      ['Hatterene', ['Psychic', 'Fairy']],
      ['Snorlax', ['Normal']],
    ],
  },
  {
    file: '04-teacher',
    job: 'Teacher',
    subtitle: 'Shaping young minds on a coffee budget',
    bg: '#C2410C', fg: '#FFFFFF', icon: 'book', backdrop: 'chalkboard',
    team: [
      ['Alakazam', ['Psychic']],
      ['Exploud', ['Normal']],
      ['Chatot', ['Normal', 'Flying']],
      ['Xatu', ['Psychic', 'Flying']],
      ['Smeargle', ['Normal']],
      ['Kangaskhan', ['Normal']],
    ],
  },
  {
    file: '05-chef',
    job: 'Chef',
    subtitle: 'Yes, chef. Behind. Hot pan.',
    bg: '#DC2626', fg: '#FFFFFF', icon: 'chefHat', backdrop: 'pan',
    team: [
      ['Magmortar', ['Fire']],
      ["Sirfetch'd", ['Fighting']],
      ['Slurpuff', ['Fairy']],
      ['Garganacl', ['Rock']],
      ['Scovillain', ['Grass', 'Fire']],
      ['Gyarados', ['Water', 'Flying']],
    ],
  },
  {
    file: '06-construction-worker',
    job: 'Construction Worker',
    subtitle: 'Hard hats on, coffee in hand, 6 a.m. start',
    bg: '#FACC15', fg: '#1C1917', icon: 'hardHat', backdrop: 'workSign',
    team: [
      ['Conkeldurr', ['Fighting']],
      ['Excadrill', ['Ground', 'Steel']],
      ['Tinkaton', ['Fairy', 'Steel']],
      ['Machamp', ['Fighting']],
      ['Diggersby', ['Normal', 'Ground']],
      ['Probopass', ['Rock', 'Steel']],
    ],
  },
  {
    file: '07-office-worker',
    job: 'Office Worker',
    subtitle: 'Per my last email…',
    bg: '#7C3AED', fg: '#FFFFFF', icon: 'briefcase', backdrop: 'stickyNote',
    team: [
      ['Slowking', ['Water', 'Psychic']],
      ['Gholdengo', ['Steel', 'Ghost']],
      ['Klefki', ['Steel', 'Fairy']],
      // The brief had Komala as Normal/Dragon and Musharna as Psychic/Fairy;
      // PokéAPI (and the games) have both as single-type.
      ['Komala', ['Normal']],
      ['Musharna', ['Psychic']],
      ['Pelipper', ['Water', 'Flying']],
    ],
  },
];

export const CLOSING = {
  file: '08-closing',
  bg: '#0F172A',
  headline: 'Most-liked careers make the next round',
  sub: 'Comment your job and like the ones you want to see. The top comments get their Pokémon team next.',
};

// "Porygon-Z" -> "porygon-z", "Sirfetch'd" -> "sirfetchd"
export function spriteSlug(name) {
  return name
    .toLowerCase()
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/['’.]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
