// Every Fire raid attacker the Fire part's teams use, strongest first, by
// the name on the slide. From Pokémon GO Hub's Fire attacker list
// (db.pokemongohub.net/pokemon-list/best-per-type/fire, updated
// 2026-11-30). Dittobase's list (2026-11-23) agrees on the top group.
//
//   art      PokéAPI name for the artwork (Shadows use the normal artwork)
//   types    its typing, checked against PokéAPI by `npm run sprites`
//   form     'Mega', 'Shadow' or null
//   moves    its best fast and charged move; * marks a legacy move, which
//            outside special events needs an Elite TM (per Pokémon GO
//            Hub's move list for that Pokémon)
//   edps     effective DPS at level 40, 15/15/15, no weather
export const A = {
  'Mega Delphox':      { art: 'Delphox-Mega', types: ['Fire', 'Psychic'], form: 'Mega', moves: ['Fire Spin', 'Blast Burn*'], edps: 32.01 },
  'Mega Blaziken':     { art: 'Blaziken-Mega', types: ['Fire', 'Fighting'], form: 'Mega', moves: ['Fire Spin', 'Blast Burn*'], edps: 31.01 },
  'Mega Charizard Y':  { art: 'Charizard-Mega-Y', types: ['Fire', 'Flying'], form: 'Mega', moves: ['Fire Spin', 'Blast Burn*'], edps: 31.0 },
  'Shadow Reshiram':   { art: 'Reshiram', types: ['Dragon', 'Fire'], form: 'Shadow', moves: ['Fire Fang', 'Fusion Flare*'], edps: 30.81 },
  'Blacephalon':       { art: 'Blacephalon', types: ['Fire', 'Ghost'], form: null, moves: ['Incinerate', 'Mind Blown*'], edps: 30.31 },
  'Mega Chandelure':   { art: 'Chandelure-Mega', types: ['Ghost', 'Fire'], form: 'Mega', moves: ['Fire Spin', 'Overheat'], edps: 28.86 },
  'Shadow Heatran':    { art: 'Heatran', types: ['Fire', 'Steel'], form: 'Shadow', moves: ['Fire Spin', 'Magma Storm*'], edps: 28.17 },
  'Mega Charizard X':  { art: 'Charizard-Mega-X', types: ['Fire', 'Dragon'], form: 'Mega', moves: ['Fire Spin', 'Blast Burn*'], edps: 26.5 },
  'Shadow Chandelure': { art: 'Chandelure', types: ['Ghost', 'Fire'], form: 'Shadow', moves: ['Fire Spin', 'Overheat'], edps: 26.43 },
  'Reshiram':          { art: 'Reshiram', types: ['Dragon', 'Fire'], form: null, moves: ['Fire Fang', 'Fusion Flare*'], edps: 26.35 },
  'Shadow Moltres':    { art: 'Moltres', types: ['Fire', 'Flying'], form: 'Shadow', moves: ['Fire Spin', 'Overheat'], edps: 26.22 },
  'Shadow Delphox':    { art: 'Delphox', types: ['Fire', 'Psychic'], form: 'Shadow', moves: ['Fire Spin', 'Blast Burn*'], edps: 25.98 },
  'Shadow Blaziken':   { art: 'Blaziken', types: ['Fire', 'Fighting'], form: 'Shadow', moves: ['Fire Spin', 'Blast Burn*'], edps: 25.85 },
  'Mega Mewtwo X':     { art: 'Mewtwo-Mega-X', types: ['Psychic', 'Fighting'], form: 'Mega', moves: ['Counter*', 'Flamethrower'], edps: 24.49 },
  'Heatran':           { art: 'Heatran', types: ['Fire', 'Steel'], form: null, moves: ['Fire Spin', 'Magma Storm*'], edps: 23.74 },
  'Volcarona':         { art: 'Volcarona', types: ['Bug', 'Fire'], form: null, moves: ['Fire Spin', 'Overheat'], edps: 23.35 },
  'Chandelure':        { art: 'Chandelure', types: ['Ghost', 'Fire'], form: null, moves: ['Fire Spin', 'Overheat'], edps: 22.88 },
  'Cinderace':         { art: 'Cinderace', types: ['Fire'], form: null, moves: ['Fire Spin', 'Blast Burn*'], edps: 22.8 },
  'Blaziken':          { art: 'Blaziken', types: ['Fire', 'Fighting'], form: null, moves: ['Fire Spin', 'Blast Burn*'], edps: 22.43 },
  'Delphox':           { art: 'Delphox', types: ['Fire', 'Psychic'], form: null, moves: ['Fire Spin', 'Blast Burn*'], edps: 22.23 },
  'Darmanitan':        { art: 'Darmanitan-Standard', types: ['Fire'], form: null, moves: ['Fire Fang', 'Overheat'], edps: 22.19 },
  'Moltres':           { art: 'Moltres', types: ['Fire', 'Flying'], form: null, moves: ['Fire Spin', 'Overheat'], edps: 22.43 },
  'Victini':           { art: 'Victini', types: ['Psychic', 'Fire'], form: null, moves: ['Quick Attack', 'V-create'], edps: 21.63 },
  'Entei':             { art: 'Entei', types: ['Fire'], form: null, moves: ['Fire Spin', 'Overheat'], edps: 21.55 },
};

// A team entry in the shape every series uses: [artwork, types, details].
export const team = (...names) => names.map((name) => {
  const a = A[name];
  if (!a) throw new Error(`No attacker data for "${name}"`);
  return [a.art, a.types, { ...a, name: name.replace(/^(Mega|Shadow) /, '') }];
});
