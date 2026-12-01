// Pokémon GO best attacking team, TEST 2: Fire as a level ladder. Every
// level adds one thing that's harder to get: Level 1 has no legendaries,
// Shadows or Megas, Level 2 adds legendaries (Ultra Beasts count), Level 3
// adds Shadows. Then "Pick your Mega" ranks the six strongest Megas (you can
// only Mega one at a time), and Level 4 is the best team possible:
// everything, with the strongest Mega. Compare with Tests 1 and 3.

import { team } from '../attackers/fire.mjs';

export default {
  title: 'Best Fire raid teams (Test 2)',
  type: 'Fire',

  // No Pokémon named here: people should swipe to see who's #1.
  tiktok: {
    title: 'The best Fire raid team in Pokémon GO',
    hashtags: '#pokemon #pokemongo #pokemongoraids #raids #firetype #pokemongotips #pokemontiktok #fyp',
    description: `The best Fire raid team in Pokémon GO at every level: one anyone can build, then with legendaries, then with Shadows, and finally the best team possible. Plus which Mega to use, since you can only Mega one at a time. Every Pokémon has its best moves, ranked by damage.

What level is your team? Comment what type I should do next and follow so you don't miss it.`,
  },

  // Moltres, the Fire bird (only its Shadow form makes a team, on Level 3).
  cover: {
    file: '01-cover',
    pokemon: 'Moltres',
    ask: 'What level is your team?',
  },

  // `level` goes in the hexagon; "Pick your Mega" is a ranked list, not a
  // team, so it has none.
  teams: [
    {
      file: '02-level-1',
      level: 1,
      group: 'Starter',
      note: 'No legendaries, Shadows or Megas',
      bg: '#EA580C', bg2: '#3B0D02',
      team: team('Volcarona', 'Chandelure', 'Cinderace', 'Blaziken', 'Delphox', 'Darmanitan'),
    },
    {
      file: '03-level-2',
      level: 2,
      group: 'Raid regular',
      note: 'Adds legendaries',
      bg: '#0F766E', bg2: '#032824',
      team: team('Blacephalon', 'Reshiram', 'Heatran', 'Volcarona', 'Chandelure', 'Cinderace'),
    },
    {
      file: '04-level-3',
      level: 3,
      group: 'Rocket grinder',
      note: 'Adds Shadows',
      bg: '#7C3AED', bg2: '#1A0838',
      team: team('Shadow Reshiram', 'Blacephalon', 'Shadow Heatran', 'Shadow Chandelure', 'Reshiram', 'Shadow Moltres'),
    },
    {
      file: '05-pick-your-mega',
      level: null,
      group: 'Pick your Mega',
      note: 'You can only Mega one at a time',
      bg: '#CA8A04', bg2: '#3A2A02',
      team: team('Mega Delphox', 'Mega Blaziken', 'Mega Charizard Y', 'Mega Chandelure', 'Mega Charizard X', 'Mega Mewtwo X'),
    },
    {
      file: '06-level-4',
      level: 4,
      group: 'Best possible',
      note: 'Everything, with the strongest Mega',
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
