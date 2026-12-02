// Every Dragon raid attacker the Dragon part's teams use, strongest first, by
// the name on the slide. From Pokémon GO Hub's Dragon attacker list
// (db.pokemongohub.net/pokemon-list/best-per-type/dragon, updated
// 2026-12-01). Fields are the same as fire.mjs: * marks a legacy move that
// needs an Elite TM (GO Hub marks them on the list itself). Off-type
// attackers with Hidden Power (Regigigas) are left out, since its type is
// random.
export const A = {
  'Eternatus':          { art: 'Eternatus', types: ['Poison', 'Dragon'], form: null, moves: ['Dragon Tail', 'Dynamax Cannon*'], edps: 33.32 },
  'Mega Rayquaza':      { art: 'Rayquaza-Mega', types: ['Dragon', 'Flying'], form: 'Mega', moves: ['Dragon Tail', 'Breaking Swipe*'], edps: 33.04 },
  'Mega Garchomp':      { art: 'Garchomp-Mega', types: ['Dragon', 'Ground'], form: 'Mega', moves: ['Dragon Tail', 'Breaking Swipe'], edps: 30.25 },
  'Black Kyurem':       { art: 'Kyurem-Black', types: ['Dragon', 'Ice'], form: null, moves: ['Dragon Tail', 'Freeze Shock'], edps: 30.13 },
  'White Kyurem':       { art: 'Kyurem-White', types: ['Dragon', 'Ice'], form: null, moves: ['Dragon Breath', 'Ice Burn'], edps: 27.67 },
  'Shadow Garchomp':    { art: 'Garchomp', types: ['Dragon', 'Ground'], form: 'Shadow', moves: ['Dragon Tail', 'Breaking Swipe'], edps: 27.08 },
  'Mega Dragonite':     { art: 'Dragonite-Mega', types: ['Dragon', 'Flying'], form: 'Mega', moves: ['Dragon Tail', 'Outrage+'], edps: 27.0 },
  'Shadow Haxorus':     { art: 'Haxorus', types: ['Dragon'], form: 'Shadow', moves: ['Dragon Tail', 'Breaking Swipe*'], edps: 26.48 },
  'Mega Salamence':     { art: 'Salamence-Mega', types: ['Dragon', 'Flying'], form: 'Mega', moves: ['Dragon Tail', 'Draco Meteor'], edps: 26.17 },
  'Shadow Palkia':      { art: 'Palkia', types: ['Water', 'Dragon'], form: 'Shadow', moves: ['Dragon Tail', 'Draco Meteor'], edps: 26.04 },
  'Shadow Dialga':      { art: 'Dialga', types: ['Steel', 'Dragon'], form: 'Shadow', moves: ['Dragon Breath', 'Draco Meteor'], edps: 25.75 },
  'Origin Palkia':      { art: 'Palkia-Origin', types: ['Water', 'Dragon'], form: null, moves: ['Dragon Tail', 'Spacial Rend*'], edps: 25.54 },
  'Shadow Salamence':   { art: 'Salamence', types: ['Dragon', 'Flying'], form: 'Shadow', moves: ['Dragon Tail', 'Outrage*'], edps: 25.16 },
  'Origin Dialga':      { art: 'Dialga-Origin', types: ['Steel', 'Dragon'], form: null, moves: ['Dragon Breath', 'Roar of Time*'], edps: 25.13 },
  'Shadow Zekrom':      { art: 'Zekrom', types: ['Dragon', 'Electric'], form: 'Shadow', moves: ['Dragon Breath', 'Outrage'], edps: 25.11 },
  'Baxcalibur':         { art: 'Baxcalibur', types: ['Dragon', 'Ice'], form: null, moves: ['Ice Fang', 'Glaive Rush*'], edps: 25.0 },
  'Mega Latios':        { art: 'Latios-Mega', types: ['Dragon', 'Psychic'], form: 'Mega', moves: ['Dragon Breath', 'Dragon Claw'], edps: 24.67 },
  'Regidrago':          { art: 'Regidrago', types: ['Dragon'], form: null, moves: ['Dragon Breath*', 'Dragon Energy*'], edps: 24.43 },
  'Haxorus':            { art: 'Haxorus', types: ['Dragon'], form: null, moves: ['Dragon Tail', 'Breaking Swipe*'], edps: 23.29 },
  'Garchomp':           { art: 'Garchomp', types: ['Dragon', 'Ground'], form: null, moves: ['Dragon Tail', 'Breaking Swipe'], edps: 23.28 },
  'Mega Latias':        { art: 'Latias-Mega', types: ['Dragon', 'Psychic'], form: 'Mega', moves: ['Dragon Breath', 'Outrage'], edps: 23.23 },
  'Dragapult':          { art: 'Dragapult', types: ['Dragon', 'Ghost'], form: null, moves: ['Dragon Tail', 'Breaking Swipe'], edps: 22.81 },
  'Salamence':          { art: 'Salamence', types: ['Dragon', 'Flying'], form: null, moves: ['Dragon Tail', 'Outrage*'], edps: 21.99 },
  'Dragonite':          { art: 'Dragonite', types: ['Dragon', 'Flying'], form: null, moves: ['Dragon Tail', 'Outrage'], edps: 21.39 },
};

// A team entry in the shape every series uses: [artwork, types, details].
export const team = (...names) => names.map((name) => {
  const a = A[name];
  if (!a) throw new Error(`No attacker data for "${name}"`);
  return [a.art, a.types, { ...a, name: name.replace(/^(Mega|Shadow) /, '') }];
});
