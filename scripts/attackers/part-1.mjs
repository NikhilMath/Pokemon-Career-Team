// Pokémon GO best attacking team, Part 1: Fire. One raid (PvE) team per
// kind of Pokémon, each ranked #1 to #6 by damage: Shadows only, Megas
// only, Legendaries only (Shadow legendaries and Ultra Beasts count),
// Regular only (no legendaries, Shadows or Megas), and the best team you
// could possibly have at the end (with one Mega, since you can only Mega
// one at a time). Attacker moves and damage are in fire.mjs. Slides are
// written to slides/attackers-part-1/ and exported to export/attackers-part-1/.

import { team } from './fire.mjs';

export default {
  title: 'Best Fire raid teams',
  type: 'Fire',

  tiktok: {
    title: 'The best Fire raid team in Pokémon GO',
    hashtags: '#pokemon #pokemongo #pokemongoraids #raids #firetype #pokemongotips #pokemontiktok #fyp',
    description: `The best Fire raid team in Pokémon GO with only Shadows, only Megas, only legendaries and only regular Pokémon, and the best team you could possibly have at the end. Every Pokémon has its best moves, ranked by damage.

Comment what type I should do next and follow so you don't miss it.`,
  },

  cover: {
    file: '01-cover',
    pokemon: 'Moltres',
    ask: 'Do you have the best team?',
    note: '5 teams, every Pokémon ranked by damage',
  },

  teams: [
    {
      file: '02-shadows-only',
      group: 'Shadows only',
      note: 'Straight from Team GO Rocket',
      bg: '#7C3AED', bg2: '#1A0838',
      team: team('Shadow Reshiram', 'Shadow Heatran', 'Shadow Chandelure', 'Shadow Moltres', 'Shadow Delphox', 'Shadow Blaziken'),
    },
    {
      file: '03-megas-only',
      group: 'Megas only',
      note: 'You can only Mega one at a time',
      bg: '#CA8A04', bg2: '#3A2A02',
      team: team('Mega Delphox', 'Mega Blaziken', 'Mega Charizard Y', 'Mega Chandelure', 'Mega Charizard X', 'Mega Mewtwo X'),
    },
    {
      file: '04-legendaries-only',
      group: 'Legendaries only',
      note: 'Shadow legendaries and Ultra Beasts count',
      bg: '#0F766E', bg2: '#032824',
      team: team('Shadow Reshiram', 'Blacephalon', 'Shadow Heatran', 'Reshiram', 'Shadow Moltres', 'Shadow Entei'),
    },
    {
      file: '05-regular-only',
      group: 'Regular only',
      note: 'No legendaries, Shadows or Megas',
      bg: '#EA580C', bg2: '#3B0D02',
      team: team('Volcarona', 'Chandelure', 'Cinderace', 'Blaziken', 'Delphox', 'Darmanitan'),
    },
    {
      file: '06-overall',
      group: 'Best overall',
      note: 'The best team you could possibly have',
      bg: '#DC2626', bg2: '#3F0808',
      team: team('Mega Delphox', 'Shadow Reshiram', 'Blacephalon', 'Shadow Heatran', 'Shadow Chandelure', 'Reshiram'),
    },
  ],

  closing: {
    file: '07-closing',
    headline: 'Comment what type I should do next',
    sub: 'Follow so you don’t miss it.',
  },
};
