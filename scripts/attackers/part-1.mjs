// Pokémon GO best attacking team, Part 1: Fire. Six teams of the strongest
// Fire raid (PvE) attackers, each ranked #1 to #6: no Megas, no Shadows,
// Shadows only, Megas only, no legendaries (or Ultra Beasts), and the best
// overall at the end. You can only
// Mega Evolve one Pokémon at a time in a raid, so every team except Megas
// only has one Mega at most. Slides are written to
// slides/attackers-part-1/ and exported to export/attackers-part-1/.
//
// Ranks, movesets and eDPS are from Pokémon GO Hub's Fire attacker list
// (db.pokemongohub.net/pokemon-list/best-per-type/fire, updated
// 2026-11-30). Dittobase's list (2026-11-23) agrees on the top group.

// Every attacker used below, by the name on the slide.
//   art      PokéAPI name for the artwork (Shadows use the normal artwork)
//   types    its typing, checked against PokéAPI by `npm run sprites`
//   form     'Mega', 'Shadow' or null
//   moves    its best fast and charged move
//   edps     effective DPS at level 40, 15/15/15, no weather
const A = {
  'Mega Delphox':      { art: 'Delphox-Mega', types: ['Fire', 'Psychic'], form: 'Mega', moves: ['Fire Spin', 'Blast Burn'], edps: 32.01 },
  'Mega Blaziken':     { art: 'Blaziken-Mega', types: ['Fire', 'Fighting'], form: 'Mega', moves: ['Fire Spin', 'Blast Burn'], edps: 31.01 },
  'Mega Charizard Y':  { art: 'Charizard-Mega-Y', types: ['Fire', 'Flying'], form: 'Mega', moves: ['Fire Spin', 'Blast Burn'], edps: 31.0 },
  'Shadow Reshiram':   { art: 'Reshiram', types: ['Dragon', 'Fire'], form: 'Shadow', moves: ['Fire Fang', 'Fusion Flare'], edps: 30.81 },
  'Blacephalon':       { art: 'Blacephalon', types: ['Fire', 'Ghost'], form: null, moves: ['Incinerate', 'Mind Blown'], edps: 30.31 },
  'Mega Chandelure':   { art: 'Chandelure-Mega', types: ['Ghost', 'Fire'], form: 'Mega', moves: ['Fire Spin', 'Overheat'], edps: 28.86 },
  'Shadow Heatran':    { art: 'Heatran', types: ['Fire', 'Steel'], form: 'Shadow', moves: ['Fire Spin', 'Magma Storm'], edps: 28.17 },
  'Mega Charizard X':  { art: 'Charizard-Mega-X', types: ['Fire', 'Dragon'], form: 'Mega', moves: ['Fire Spin', 'Blast Burn'], edps: 26.5 },
  'Shadow Chandelure': { art: 'Chandelure', types: ['Ghost', 'Fire'], form: 'Shadow', moves: ['Fire Spin', 'Overheat'], edps: 26.43 },
  'Reshiram':          { art: 'Reshiram', types: ['Dragon', 'Fire'], form: null, moves: ['Fire Fang', 'Fusion Flare'], edps: 26.35 },
  'Shadow Moltres':    { art: 'Moltres', types: ['Fire', 'Flying'], form: 'Shadow', moves: ['Fire Spin', 'Overheat'], edps: 26.22 },
  'Shadow Delphox':    { art: 'Delphox', types: ['Fire', 'Psychic'], form: 'Shadow', moves: ['Fire Spin', 'Blast Burn'], edps: 25.98 },
  'Shadow Blaziken':   { art: 'Blaziken', types: ['Fire', 'Fighting'], form: 'Shadow', moves: ['Fire Spin', 'Blast Burn'], edps: 25.85 },
  'Shadow Emboar':     { art: 'Emboar', types: ['Fire', 'Fighting'], form: 'Shadow', moves: ['Ember', 'Blast Burn'], edps: 25.46 },
  'Shadow Charizard':  { art: 'Charizard', types: ['Fire', 'Flying'], form: 'Shadow', moves: ['Fire Spin', 'Blast Burn'], edps: 25.43 },
  'Mega Mewtwo X':     { art: 'Mewtwo-Mega-X', types: ['Psychic', 'Fighting'], form: 'Mega', moves: ['Counter', 'Flamethrower'], edps: 24.49 },
  'Heatran':           { art: 'Heatran', types: ['Fire', 'Steel'], form: null, moves: ['Fire Spin', 'Magma Storm'], edps: 23.74 },
  'Volcarona':         { art: 'Volcarona', types: ['Bug', 'Fire'], form: null, moves: ['Fire Spin', 'Overheat'], edps: 23.35 },
  'Chandelure':        { art: 'Chandelure', types: ['Ghost', 'Fire'], form: null, moves: ['Fire Spin', 'Overheat'], edps: 22.88 },
};

// A team entry in the shape every series uses: [artwork, types, details].
const team = (...names) => names.map((name) => {
  const a = A[name];
  if (!a) throw new Error(`No attacker data for "${name}"`);
  return [a.art, a.types, { ...a, name: name.replace(/^(Mega|Shadow) /, '') }];
});

export default {
  title: 'Best Fire raid teams',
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
