// Shared pieces for every part of the series, plus the list of parts.
// Each part's slides live in scripts/parts/part-<n>.mjs. `npm run build`
// turns them into slides/part-<n>/*.html and the website pages;
// `npm run export` turns the slides into PNGs in export/part-<n>/.

import part1 from './parts/part-1.mjs';

export const SERIES_TITLE = 'Pokémon Career Team';

// Oldest first. To start a new part, copy parts/part-1.mjs to the next
// number, change its jobs, and add it here.
export const PARTS = [part1].map((p, i) => ({ ...p, n: i + 1, slug: `part-${i + 1}` }));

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

// "Porygon-Z" -> "porygon-z", "Sirfetch'd" -> "sirfetchd"
export function spriteSlug(name) {
  return name
    .toLowerCase()
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/['’.]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
