// Pokémon GO best attacking team, Part 2: Dragon. Same five teams as Part 1
// (Shadows only, Megas only, Legendaries only, Regular only, then the best
// team possible with one Mega), each ranked #1 to #6 by damage. Attacker
// moves and damage are in dragon.mjs.

import { team } from './dragon.mjs';

export default {
  title: 'Best Dragon raid teams',
  type: 'Dragon',
  frozen: true, // posted

  tiktok: {
    title: 'The best Dragon raid team in Pokémon GO',
    description: `The best Dragon raid team in Pokémon GO with only Shadows, only Megas, only legendaries and only regular Pokémon, and the best team you could possibly have at the end. Every Pokémon has its best moves, ranked by damage.

Comment what type I should do next and follow so you don't miss it.`,
  },

  cover: {
    file: '01-cover',
    pokemon: 'Rayquaza',
    ask: 'Do you have the best team?',
    note: '5 teams, every Pokémon ranked by damage',
  },

  teams: [
    {
      file: '02-shadows-only',
      group: 'Shadows only',
      bg: '#7C3AED', bg2: '#1A0838',
      team: team('Shadow Garchomp', 'Shadow Haxorus', 'Shadow Palkia', 'Shadow Dialga', 'Shadow Salamence', 'Shadow Zekrom'),
    },
    {
      file: '03-megas-only',
      group: 'Megas only',
      bg: '#CA8A04', bg2: '#3A2A02',
      team: team('Mega Rayquaza', 'Mega Garchomp', 'Mega Dragonite', 'Mega Salamence', 'Mega Latios', 'Mega Latias'),
    },
    {
      file: '04-legendaries-only',
      group: 'Legendaries only',
      bg: '#0F766E', bg2: '#032824',
      team: team('Eternatus', 'Black Kyurem', 'White Kyurem', 'Origin Palkia', 'Origin Dialga', 'Regidrago'),
    },
    {
      file: '05-regular-only',
      group: 'Regular only',
      bg: '#2563EB', bg2: '#06163F',
      team: team('Baxcalibur', 'Haxorus', 'Garchomp', 'Dragapult', 'Salamence', 'Dragonite'),
    },
    {
      file: '06-overall',
      group: 'Best overall',
      bg: '#4338CA', bg2: '#0F0B38',
      team: team('Eternatus', 'Mega Rayquaza', 'Black Kyurem', 'White Kyurem', 'Shadow Garchomp', 'Shadow Haxorus'),
    },
  ],

  closing: {
    file: '07-closing',
    headline: 'Comment what type I should do next',
    sub: 'Follow so you don’t miss it.',
  },
};
