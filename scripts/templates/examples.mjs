// Slide designs for the Testing / Examples series: one part per format,
// to see what a format looks like before a real series uses it. A part
// names its format (`format: 'matchup'`), and that format's module in
// scripts/templates/examples/ draws its cover, slides and closing slide and
// carries its own styles, so the formats can't affect each other.
//
// A format module exports:
//   css                  its styles, written into each slide's <style>
//   fonts                (optional) extra <link>s, from fontLink() in common.mjs
//   coverSlide(part)     the <main class="slide ..."> of the cover
//   itemSlide(part, it)  ... of one slide
//   closingSlide(part)   ... of the closing slide

import { slidePage } from './common.mjs';
import * as reveal from './examples/reveal.mjs';
import * as ranked from './examples/ranked.mjs';
import * as matchup from './examples/matchup.mjs';
import * as card from './examples/card.mjs';
import * as guess from './examples/guess.mjs';
import * as evolve from './examples/evolve.mjs';

const FORMATS = { reveal, ranked, matchup, card, guess, evolve };

const format = (part) => {
  const f = FORMATS[part.format];
  if (!f) throw new Error(`${part.slug}: unknown example format "${part.format}"`);
  return f;
};
const page = (part, title, body) => slidePage(title, body, `${format(part).fonts ?? ''}\n<style>\n${format(part).css}\n</style>`);

export const coverSlide = (part) => page(part, `${part.title} (cover)`, format(part).coverSlide(part));
export const itemSlide = (part, it) => page(part, `${part.title}: ${it.label}`, format(part).itemSlide(part, it));
export const closingSlide = (part) => page(part, `${part.title} (closing)`, format(part).closingSlide(part));

export const siteCredits = () => '';
export const assets = () => [];
