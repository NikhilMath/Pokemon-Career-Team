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

export const JOBS = [
  {
    file: '02-it-worker',
    job: 'Information Technology Worker',
    subtitle: 'Help desk, sysadmins & whoever fixes the Wi-Fi',
    bg: '#2563EB', fg: '#FFFFFF', icon: 'laptop',
    team: [
      ['Porygon-Z', ['Normal'], 'Literally made of code. Still buggy.'],
      ['Rotom', ['Electric', 'Ghost'], 'Lives inside every printer that acts up.'],
      ['Magnezone', ['Electric', 'Steel'], 'Basically a server rack that floats.'],
      ['Ditto', ['Normal'], 'Have you tried turning it off and on again?'],
      ['Klinklang', ['Steel'], 'Gears still turning during the 2 a.m. outage.'],
      ['Slowpoke', ['Water', 'Psychic'], 'Still waiting on the update to install.'],
    ],
  },
  {
    file: '03-nurse',
    job: 'Nurse',
    subtitle: 'Twelve-hour shifts, zero complaints (out loud)',
    bg: '#DB2777', fg: '#FFFFFF', icon: 'medical',
    team: [
      ['Blissey', ['Normal'], 'Pulls a double shift with a smile.'],
      ['Audino', ['Normal'], 'Can hear your heartbeat. Literally.'],
      ['Alomomola', ['Water'], 'Heals everyone, asks for nothing.'],
      ['Comfey', ['Fairy'], 'Top-tier bedside manner.'],
      ['Hatterene', ['Psychic', 'Fairy'], 'Senses pain from across the ward.'],
      ['Snorlax', ['Normal'], 'Post-shift energy, every single time.'],
    ],
  },
  {
    file: '04-teacher',
    job: 'Teacher',
    subtitle: 'Shaping young minds on a coffee budget',
    bg: '#C2410C', fg: '#FFFFFF', icon: 'book',
    team: [
      ['Alakazam', ['Psychic'], 'Knows the answer before you ask.'],
      ['Exploud', ['Normal'], "Doesn't need the microphone."],
      ['Chatot', ['Normal', 'Flying'], 'Same lesson, five periods in a row.'],
      ['Xatu', ['Psychic', 'Flying'], 'Has eyes in the back of its head.'],
      ['Smeargle', ['Normal'], 'Covers art class on the side.'],
      ['Kangaskhan', ['Normal'], 'Carrying 30 kids at all times.'],
    ],
  },
  {
    file: '05-chef',
    job: 'Chef',
    subtitle: 'Yes, chef. Behind. Hot pan.',
    bg: '#DC2626', fg: '#FFFFFF', icon: 'chefHat',
    team: [
      ['Magmortar', ['Fire'], "Doesn't use the oven. Is the oven."],
      ["Sirfetch'd", ['Fighting'], 'Brings its own leek to work.'],
      ['Slurpuff', ['Fairy'], 'Runs the pastry station.'],
      ['Garganacl', ['Rock'], 'Seasons everything. Is the seasoning.'],
      ['Scovillain', ['Grass', 'Fire'], 'Handles every spice-level complaint.'],
      ['Gyarados', ['Water', 'Flying'], 'Head chef during the dinner rush.'],
    ],
  },
  {
    file: '06-construction-worker',
    job: 'Construction Worker',
    subtitle: 'Hard hats on, coffee in hand, 6 a.m. start',
    bg: '#FACC15', fg: '#1C1917', icon: 'hardHat',
    team: [
      ['Conkeldurr', ['Fighting'], 'Carries concrete pillars for fun.'],
      ['Excadrill', ['Ground', 'Steel'], 'Digs the whole foundation by lunch.'],
      ['Tinkaton', ['Fairy', 'Steel'], 'Always brings a bigger hammer.'],
      ['Machamp', ['Fighting'], 'Four arms, zero breaks.'],
      ['Diggersby', ['Normal', 'Ground'], 'The excavator, but fluffy.'],
      ['Probopass', ['Rock', 'Steel'], 'Site foreman. Look at that mustache.'],
    ],
  },
  {
    file: '07-office-worker',
    job: 'Office Worker',
    subtitle: 'Per my last email…',
    bg: '#7C3AED', fg: '#FFFFFF', icon: 'briefcase',
    team: [
      ['Slowking', ['Water', 'Psychic'], 'Middle management. Wears the crown.'],
      ['Gholdengo', ['Steel', 'Ghost'], 'Guards the quarterly budget.'],
      ['Klefki', ['Steel', 'Fairy'], 'Holds the key to every conference room.'],
      // The brief had Komala as Normal/Dragon and Musharna as Psychic/Fairy;
      // PokéAPI (and the games) have both as single-type.
      ['Komala', ['Normal'], 'Has been asleep at the desk since 2019.'],
      ['Musharna', ['Psychic'], 'This meeting could have been a dream.'],
      ['Pelipper', ['Water', 'Flying'], 'Hits reply-all. Every. Time.'],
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
