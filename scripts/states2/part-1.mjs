// US states, Round 2, Part 1 of 5: Texas, Ohio, New Jersey, Minnesota,
// Colorado, Georgia, Maine, Utah, Louisiana and Michigan. Round 1 gave all
// 50 states a team from the things everyone knows. Round 2 does all 50
// again, ten a part in a mixed-up order, with six more things the state is
// known for, and nothing repeats a pick's reason from Round 1.
// Slides are written to slides/states-round-2-part-1/.
//
// Like Round 1, a pick only goes in if the match is obvious at a glance: a
// thing people from the state would name, and a Pokémon that plainly is
// that thing. No pick should need its place or a paragraph to make sense.
//
// Each state: `bg` is its color (its outline, the discs, its chip on the
// site), `deep` the dark page behind it. (`capital`, `joined`, `order` and
// `tell` are for the atlas layout's index card, which this part's `big`
// layout leaves out.) Each team member is
//   [name, types, what it stands for]
// and those few words are all the slide says, so they have to read on
// their own.
// Six per state, at least one legendary or mythical, no two from one
// evolution line.

export default {
  // Made, not posted yet: take this line out (and freeze the part) once
  // it's on TikTok.
  unposted: true,

  // Big Pokémon two across on flat discs with what each stands for under
  // it, and nothing else: no pin map, index card or comment line.
  layout: 'big',

  title: 'Your state’s Pokémon team, Round 2',

  // No states named here: people should swipe to find theirs.
  tiktok: {
    title: "Your state's Pokémon team, Round 2 (Part 1)",
    description: `Round 1 did all 50 states. Round 2 goes deeper: six more Pokémon for your state, picked for the things people from there actually talk about. Is yours in Part 1? Swipe to find out.

From one of these states? Tell me what I missed. All 50 are coming in 5 parts, so follow to catch yours.`,
  },

  // Mewtwo, the sequel nobody could beat the first time either.
  cover: {
    file: '01-cover',
    pokemon: 'Mewtwo',
    lines: ['Your state’s', 'Pokémon team'],
    promise: 'Six more picks for every state. The stuff people from there actually talk about.',
    ask: 'Is your state in this part?',
  },

  states: [
    {
      file: '02-texas',
      state: 'Texas',
      capital: 'Austin', joined: 1845, order: 28,
      tell: '“We’ll stop at Buc-ee’s on the way.”',
      bg: '#F0803C', deep: '#2E1407',
      team: [
        ['Jirachi', ['Steel', 'Psychic'], 'The Lone Star'],
        ['Bibarel', ['Normal', 'Water'], 'Buc-ee’s'],
        ['Passimian', ['Fighting'], 'Friday night lights'],
        ['Excadrill', ['Ground', 'Steel'], 'Oil country'],
        ['Bramblin', ['Grass', 'Ghost'], 'Tumbleweeds'],
        ['Seviper', ['Poison'], 'Rattlesnakes'],
      ],
    },
    {
      file: '03-ohio',
      state: 'Ohio',
      capital: 'Columbus', joined: 1803, order: 17,
      tell: '“O-H!” (and you answer “I-O!”)',
      bg: '#E5484D', deep: '#2B090C',
      team: [
        ['Lunala', ['Psychic', 'Ghost'], 'First man on the moon'],
        ['Tangela', ['Grass'], 'Cincinnati chili'],
        ['Machamp', ['Fighting'], 'Birthplace of the NFL'],
        ['Fletchling', ['Normal', 'Flying'], 'Cardinals'],
        ['Houndoom', ['Dark', 'Fire'], 'The Hell Is Real sign'],
        ['Mudsdale', ['Ground'], 'Amish country'],
      ],
    },
    {
      file: '04-new-jersey',
      state: 'New Jersey',
      capital: 'Trenton', joined: 1787, order: 3,
      tell: '“Oh yeah? What exit?”',
      bg: '#F2B824', deep: '#16203F',
      team: [
        ['Regigigas', ['Normal'], 'Home of the Giants'],
        ['Koffing', ['Poison'], 'Full-service gas'],
        ['Honchkrow', ['Dark', 'Flying'], 'The Sopranos'],
        ['Meowth', ['Normal'], 'Atlantic City casinos'],
        ['Toxtricity', ['Electric', 'Poison'], 'Springsteen'],
        ['Munchlax', ['Normal'], 'Diners'],
      ],
    },
    {
      file: '05-minnesota',
      state: 'Minnesota',
      capital: 'Saint Paul', joined: 1858, order: 32,
      tell: '“Duck, duck, gray duck.”',
      bg: '#3FBAD1', deep: '#06262E',
      team: [
        ['Meloetta', ['Normal', 'Psychic'], 'Prince'],
        ['Lechonk', ['Normal'], 'Spam'],
        ['Audino', ['Normal'], 'Minnesota Nice'],
        ['Glalie', ['Ice'], 'Brutal winters'],
        ['Decidueye', ['Grass', 'Ghost'], 'Target HQ'],
        ['Slugma', ['Fire'], 'The Jucy Lucy'],
      ],
    },
    {
      file: '06-colorado',
      state: 'Colorado',
      capital: 'Denver', joined: 1876, order: 38,
      tell: '“I-70 was a parking lot.”',
      bg: '#5AA9F0', deep: '#0B2038',
      team: [
        ['Spectrier', ['Ghost'], 'The demon airport horse'],
        ['Gogoat', ['Grass'], 'Mountain goats'],
        ['Sentret', ['Normal'], 'Prairie dogs'],
        ['Gengar', ['Ghost', 'Poison'], 'The Shining hotel'],
        ['Sunflora', ['Grass'], '300 days of sun'],
        ['Combusken', ['Fire', 'Fighting'], 'The headless chicken'],
      ],
    },
    {
      file: '07-georgia',
      state: 'Georgia',
      capital: 'Atlanta', joined: 1788, order: 4,
      tell: '“Which Peachtree?”',
      bg: '#F28B6B', deep: '#2E100B',
      team: [
        ['Celebi', ['Psychic', 'Grass'], 'Vidalia onions'],
        ['Greedent', ['Normal'], 'Waffle House'],
        ['Granbull', ['Fairy'], 'Uga the bulldog'],
        ['Vileplume', ['Grass', 'Poison'], 'Pollen season'],
        ['Tangrowth', ['Grass'], 'Kudzu'],
        ['Sceptile', ['Grass'], 'The Masters'],
      ],
    },
    {
      file: '08-maine',
      state: 'Maine',
      capital: 'Augusta', joined: 1820, order: 23,
      tell: '“You can’t get there from here.”',
      bg: '#6CC08B', deep: '#0A2A1C',
      team: [
        ['Articuno', ['Ice', 'Flying'], 'Nor’easters'],
        ['Stantler', ['Normal'], 'Moose'],
        ['Hitmonlee', ['Fighting'], 'The L.L.Bean boot'],
        ['Toucannon', ['Normal', 'Flying'], 'Puffins'],
        ['Seel', ['Water'], 'Harbor seals'],
        ['Ursaring', ['Normal'], 'Black bears'],
      ],
    },
    {
      file: '09-utah',
      state: 'Utah',
      capital: 'Salt Lake City', joined: 1896, order: 45,
      tell: '“Oh my heck.”',
      bg: '#F2994A', deep: '#2C1408',
      team: [
        ['Zeraora', ['Electric'], 'Salt Flats speed runs'],
        ['Reuniclus', ['Psychic'], 'Green Jell-O'],
        ['Gholdengo', ['Steel', 'Ghost'], 'The Golden Spike'],
        ['Togekiss', ['Fairy', 'Flying'], 'Angels Landing'],
        ['Miltank', ['Normal'], 'Bear Lake shakes'],
        ['Chatot', ['Normal', 'Flying'], 'Utah Jazz'],
      ],
    },
    {
      file: '10-louisiana',
      state: 'Louisiana',
      capital: 'Baton Rouge', joined: 1812, order: 18,
      tell: '“I’m going to make groceries.”',
      bg: '#A66BE0', deep: '#1D0C33',
      team: [
        ['Raikou', ['Electric'], 'LSU Tigers'],
        ['Scovillain', ['Grass', 'Fire'], 'Tabasco'],
        ['Fidough', ['Fairy'], 'Beignets'],
        ['Feraligatr', ['Water'], 'Gators'],
        ['Lycanroc', ['Rock'], 'The Rougarou'],
        ['Rillaboom', ['Grass'], 'New Orleans jazz'],
      ],
    },
    {
      file: '11-michigan',
      state: 'Michigan',
      capital: 'Lansing', joined: 1837, order: 26,
      tell: '“I live right here.” (points at hand)',
      bg: '#4C8DF0', deep: '#0A1A3A',
      team: [
        ['Glastrier', ['Ice'], 'Mackinac’s horses'],
        ['Snorlax', ['Normal'], 'Sleeping Bear Dunes'],
        ['Dhelmise', ['Ghost', 'Grass'], 'The Edmund Fitzgerald'],
        ['Corsola', ['Water', 'Rock'], 'Petoskey stones'],
        ['Houndour', ['Dark', 'Fire'], 'Coney dogs'],
        ['Pyroar', ['Fire', 'Normal'], 'Detroit Lions'],
      ],
    },
  ],

  closing: {
    file: '12-closing',
    headline: 'Did I get your state right?',
    sub: 'Tell me what a local would add. 40 states to go.',
  },
};
