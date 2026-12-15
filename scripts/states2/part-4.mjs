// US states, Round 2, Part 4 of 5: New York, North Carolina, Indiana,
// Oregon, Alabama, Oklahoma, Idaho, West Virginia, Rhode Island and South
// Dakota. Six more things each state is known for, with a Pokémon that plainly
// is that thing. See part-1.mjs for how a state is laid out.
// Slides are written to slides/states-round-2-part-4/.

export default {
  // Made, not posted yet: take this line out (and freeze the part) once
  // it's on TikTok.
  unposted: true,

  // Same page as Part 1: big Pokémon on the state's outline, a few words each.
  layout: 'big',

  title: 'Your state’s Pokémon team, Round 2',

  // No states named here: people should swipe to find theirs.
  tiktok: {
    title: "Your state's Pokémon team, Round 2 (Part 4)",
    description: `Round 2, Part 4: ten more states, six more Pokémon each, picked for the things people from there actually talk about. Is yours in here? Swipe to find out.

From one of these states? Tell me what I missed. Not in yet? Follow, the last ten are next.`,
  },

  // Dialga, the fourth generation's legend, for the fourth part.
  cover: {
    file: '01-cover',
    pokemon: 'Dialga',
    lines: ['Your state’s', 'Pokémon team'],
    promise: 'Six more picks for every state.',
    ask: 'Ten more states. Is yours here?',
  },

  states: [
    {
      file: '02-new-york',
      state: 'New York',
      capital: 'Albany', joined: 1788, order: 11,
      tell: '“Upstate is anything past the Bronx.”',
      bg: '#FF9F1C', deep: '#101B3B',
      team: [
        ['Suicune', ['Water'], 'Niagara Falls'],
        ['Applin', ['Grass', 'Dragon'], 'The Big Apple'],
        ['Bouffalant', ['Normal'], 'Buffalo wings'],
        ['Rillaboom', ['Grass'], 'King Kong'],
        ['Trubbish', ['Poison'], 'Sidewalk trash bags'],
        ['Pachirisu', ['Electric'], 'Central Park squirrels'],
      ],
    },
    {
      file: '03-north-carolina',
      state: 'North Carolina',
      capital: 'Raleigh', joined: 1789, order: 12,
      tell: '“Eastern or Lexington style?”',
      bg: '#62B6F0', deep: '#0A2038',
      team: [
        ['Tornadus', ['Flying'], 'The Hurricanes'],
        ['Luxray', ['Electric'], 'The Panthers'],
        ['Beedrill', ['Bug', 'Poison'], 'The Hornets'],
        ['Dubwool', ['Normal'], 'The Tar Heels'],
        ['Lycanroc', ['Rock'], 'The Wolfpack'],
        ['Revavroom', ['Steel', 'Poison'], 'NASCAR'],
      ],
    },
    {
      file: '04-indiana',
      state: 'Indiana',
      capital: 'Indianapolis', joined: 1816, order: 19,
      tell: '“The tenderloin’s bigger than the bun.”',
      bg: '#F2CC3A', deep: '#101C3A',
      team: [
        ['Articuno', ['Ice', 'Flying'], 'Larry Bird'],
        ['Purugly', ['Normal'], 'Garfield'],
        ['Whimsicott', ['Grass', 'Fairy'], 'Popcorn'],
        ['Coalossal', ['Rock', 'Fire'], 'Purdue Boilermakers'],
        ['Volbeat', ['Bug'], 'Fireflies'],
        ['Alcremie', ['Fairy'], 'Sugar cream pie'],
      ],
    },
    {
      file: '05-oregon',
      state: 'Oregon',
      capital: 'Salem', joined: 1859, order: 33,
      tell: '“It’s OR-uh-gun.”',
      bg: '#43B581', deep: '#08261B',
      team: [
        ['Virizion', ['Grass', 'Fighting'], 'Old-growth forests'],
        ['Blaziken', ['Fire', 'Fighting'], 'Trail Blazers'],
        ['Roserade', ['Grass', 'Poison'], 'The Rose City'],
        ['Banette', ['Ghost'], 'Voodoo Doughnut'],
        ['Miltank', ['Normal'], 'Tillamook cheese'],
        ['Seedot', ['Grass'], 'Hazelnuts'],
      ],
    },
    {
      file: '06-alabama',
      state: 'Alabama',
      capital: 'Montgomery', joined: 1819, order: 22,
      tell: '“Roll Tide or War Eagle?”',
      bg: '#E84A5F', deep: '#2A0A12',
      team: [
        ['Registeel', ['Steel'], 'The Iron Bowl'],
        ['Bewear', ['Normal', 'Fighting'], 'Bear Bryant'],
        ['Varoom', ['Steel', 'Poison'], 'Talladega'],
        ['Durant', ['Bug', 'Steel'], 'Fire ants'],
        ['Exploud', ['Normal'], 'Muscle Shoals'],
        ['Barboach', ['Water', 'Ground'], 'Fried catfish'],
      ],
    },
    {
      file: '07-oklahoma',
      state: 'Oklahoma',
      capital: 'Oklahoma City', joined: 1907, order: 46,
      tell: '“It’s my-AM-uh, not Miami.”',
      bg: '#F28F3B', deep: '#2B1206',
      team: [
        ['Thundurus', ['Electric', 'Flying'], 'Storm chasers'],
        ['Wailmer', ['Water'], 'The Blue Whale'],
        ['Whiscash', ['Water', 'Ground'], 'Noodling'],
        ['Sandshrew', ['Ground'], 'Armadillos'],
        ['Mudbray', ['Ground'], 'The Sooner Schooner'],
        ['Gloom', ['Grass', 'Poison'], 'Onion burgers'],
      ],
    },
    {
      file: '08-idaho',
      state: 'Idaho',
      capital: 'Boise', joined: 1890, order: 43,
      tell: '“It’s BOY-see, not BOY-zee.”',
      bg: '#8FB339', deep: '#16240A',
      team: [
        ['Giratina', ['Ghost', 'Dragon'], 'Hells Canyon'],
        ['Talonflame', ['Fire', 'Flying'], 'Peregrine falcons'],
        ['Wooloo', ['Normal'], 'Sheep drives'],
        ['Swablu', ['Normal', 'Flying'], 'Mountain bluebirds'],
        ['Buizel', ['Water'], 'Whitewater rafting'],
        ['Wyrdeer', ['Normal', 'Psychic'], 'Elk'],
      ],
    },
    {
      file: '09-west-virginia',
      state: 'West Virginia',
      capital: 'Charleston', joined: 1863, order: 35,
      tell: '“No, not western Virginia.”',
      bg: '#F4B942', deep: '#0F1D3A',
      team: [
        ['Arceus', ['Normal'], 'Almost Heaven'],
        ['Zangoose', ['Normal'], 'Hatfields and McCoys'],
        ['Beheeyem', ['Psychic'], 'The Flatwoods Monster'],
        ['Emolga', ['Electric', 'Flying'], 'Flying squirrels'],
        ['Conkeldurr', ['Fighting'], 'John Henry'],
        ['Ursaring', ['Normal'], 'Black bears'],
      ],
    },
    {
      file: '10-rhode-island',
      state: 'Rhode Island',
      capital: 'Providence', joined: 1790, order: 13,
      tell: '“It’s where the Almacs used to be.”',
      bg: '#4DB6E8', deep: '#08203A',
      team: [
        ['Volcanion', ['Fire', 'Water'], 'WaterFire'],
        ['Heracross', ['Bug', 'Fighting'], 'The Big Blue Bug'],
        ['Milcery', ['Fairy'], 'Coffee milk'],
        ['Furfrou', ['Normal'], 'Newport mansions'],
        ['Baltoy', ['Ground', 'Psychic'], 'Hasbro toys'],
        ['Wingull', ['Water', 'Flying'], 'Seagulls'],
      ],
    },
    {
      file: '11-south-dakota',
      state: 'South Dakota',
      capital: 'Pierre', joined: 1889, order: 40,
      tell: '“It’s pronounced Peer.”',
      bg: '#E9724C', deep: '#2A0F0A',
      team: [
        ['Terrakion', ['Rock', 'Fighting'], 'The Buffalo Roundup'],
        ['Furret', ['Normal'], 'Black-footed ferrets'],
        ['Mamoswine', ['Ice', 'Ground'], 'The Mammoth Site'],
        ['Gimmighoul', ['Ghost'], 'Black Hills gold'],
        ['Bunnelby', ['Normal'], 'Jackalopes'],
        ['Inteleon', ['Water'], 'Deadwood gunslingers'],
      ],
    },
  ],

  closing: {
    file: '12-closing',
    headline: 'Did I get your state right?',
    sub: 'Tell me what a local would add. The last 10 states are next.',
  },
};
