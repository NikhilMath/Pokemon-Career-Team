// Pokémon GO best attacking team, TEST 1: Fire, the first version. Six
// teams, each ranked #1 to #6: no Megas, no Shadows, Shadows only, Megas
// only, no legendaries (or Ultra Beasts), and the best overall at the end.
// Every team but Megas only has one Mega at most, since you can only Mega
// one at a time. Compare with Tests 2 and 3.

import { team } from '../attackers/fire.mjs';

export default {
  title: 'Best Fire raid teams (Test 1)',
  type: 'Fire',

  // No Pokémon named here: people should swipe to see who's #1.
  tiktok: {
    title: 'The best Fire raid team in Pokémon GO',
    hashtags: '#pokemon #pokemongo #pokemongoraids #raids #firetype #pokemongotips #pokemontiktok #fyp',
    description: `The best Fire raid team in Pokémon GO with no Megas, with no Shadows, with only Shadows, with only Megas, with no legendaries, and the best overall. You can only Mega one at a time, so the other teams use one Mega at most. Every Pokémon has its best moves, ranked by damage.

Comment what type I should do next and follow so you don't miss it.`,
  },

  // Moltres, the Fire bird (only its Shadow form makes a team, on Shadows only).
  cover: {
    file: '01-cover',
    pokemon: 'Moltres',
    ask: 'Do you have the best team?',
    note: '6 teams, every Pokémon ranked by damage',
  },

  teams: [
    {
      file: '02-no-megas',
      group: 'No Megas',
      note: 'No Mega Energy needed',
      bg: '#EA580C', bg2: '#3B0D02',
      team: team('Shadow Reshiram', 'Blacephalon', 'Shadow Heatran', 'Shadow Chandelure', 'Reshiram', 'Shadow Moltres'),
    },
    {
      file: '03-no-shadows',
      group: 'No Shadows',
      note: 'One Mega, no Team GO Rocket',
      bg: '#D97706', bg2: '#3D1D02',
      team: team('Mega Delphox', 'Blacephalon', 'Reshiram', 'Heatran', 'Volcarona', 'Chandelure'),
    },
    {
      file: '04-shadows-only',
      group: 'Shadows only',
      note: 'Straight from Team GO Rocket',
      bg: '#7C3AED', bg2: '#1A0838',
      team: team('Shadow Reshiram', 'Shadow Heatran', 'Shadow Chandelure', 'Shadow Moltres', 'Shadow Delphox', 'Shadow Blaziken'),
    },
    {
      file: '05-megas-only',
      group: 'Megas only',
      note: 'The six strongest Megas. Pick one!',
      bg: '#CA8A04', bg2: '#3A2A02',
      team: team('Mega Delphox', 'Mega Blaziken', 'Mega Charizard Y', 'Mega Chandelure', 'Mega Charizard X', 'Mega Mewtwo X'),
    },
    {
      file: '06-no-legendaries',
      group: 'No legendaries',
      note: 'No legendaries or Ultra Beasts, one Mega',
      bg: '#0F766E', bg2: '#032824',
      team: team('Mega Delphox', 'Shadow Chandelure', 'Shadow Delphox', 'Shadow Blaziken', 'Shadow Emboar', 'Shadow Charizard'),
    },
    {
      file: '07-overall',
      group: 'Best overall',
      note: 'The strongest Mega and the five best after it',
      bg: '#DC2626', bg2: '#3F0808',
      team: team('Mega Delphox', 'Shadow Reshiram', 'Blacephalon', 'Shadow Heatran', 'Shadow Chandelure', 'Reshiram'),
    },
  ],

  closing: {
    file: '08-closing',
    headline: 'Comment what type I should do next',
    sub: 'Follow so you don’t miss it.',
  },
};
