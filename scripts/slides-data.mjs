// Shared pieces for every part of the series, plus the list of parts.
// Each part's slides live in scripts/parts/part-<n>.mjs. `npm run build`
// turns them into slides/part-<n>/*.html and the website pages;
// `npm run export` turns the slides into PNGs in export/part-<n>/.

import part1 from './parts/part-1.mjs';
import part2 from './parts/part-2.mjs';

export const SERIES_TITLE = 'Pokémon Career Team';

// Oldest first. To start a new part, copy parts/part-1.mjs to the next
// number, change its jobs, and add it here.
export const PARTS = [part1, part2].map((p, i) => ({ ...p, n: i + 1, slug: `part-${i + 1}` }));

// Every career appears once in the whole series. Stop the build if a job
// title comes back (ignoring case, spacing and punctuation).
{
  const seen = new Map();
  for (const p of PARTS) {
    for (const j of p.jobs) {
      const key = j.job.toLowerCase().replace(/[^a-z0-9]+/g, '');
      if (seen.has(key)) throw new Error(`"${j.job}" in Part ${p.n} was already done in Part ${seen.get(key)}. Careers can't repeat.`);
      seen.set(key, p.n);
    }
  }
}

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
  headset:
    '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="13" width="4" height="6" rx="1.5"/><rect x="17" y="13" width="4" height="6" rx="1.5"/><path d="M19 19c0 1.5-2 2.5-5 2.5h-1.5"/>',
  horseshoe:
    '<path d="M7 20H4.5L4 12a8 8 0 0 1 16 0l-.5 8H17l.5-8a5.5 5.5 0 0 0-11 0z"/>',
  coffee:
    '<path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M17 11h1.5a2.5 2.5 0 0 1 0 5H16.5"/><path d="M8 3.5c0 1.2 1 1.3 1 2.5M12 3.5c0 1.2 1 1.3 1 2.5"/>',
  bolt:
    '<path d="M13 2.5 5 13.5h6l-1 8 8-11h-6z"/>',
  plane:
    '<path d="M21 4.5c.6-.6.6-1.5 0-2s-1.4-.6-2 0l-4.5 4.5L4 4 2.5 5.5l8.5 5L7.5 14H4.5L3 15.5l4 1.5 1.5 4L10 19.5v-3l3.5-3.5 5 8.5 1.5-1.5L17 9.5z"/>',
  lifebuoy:
    '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="m5.6 5.6 3.6 3.6M14.8 14.8l3.6 3.6M18.4 5.6l-3.6 3.6M9.2 14.8l-3.6 3.6"/>',
  briefcase:
    '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/><path d="M3 13h18"/>',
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
