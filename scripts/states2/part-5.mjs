// US states, Round 2, Part 5 of 5, the last one: Massachusetts, Virginia,
// Maryland, Iowa, Nevada, Arkansas, New Hampshire, Wyoming, Delaware and
// North Dakota. With it all 50 states have a second team. Six more things each
// state is known for, with a Pokémon that plainly is that thing. See
// part-1.mjs for how a state is laid out.
// Slides are written to slides/states-round-2-part-5/.

export default {
  // Made, not posted yet: take this line out (and freeze the part) once
  // it's on TikTok.
  unposted: true,

  // Same page as Part 1: big Pokémon on the state's outline, a few words each.
  layout: 'big',

  title: 'Your state’s Pokémon team, Round 2',

  // No states named here: people should swipe to find theirs.
  tiktok: {
    title: "Your state's Pokémon team, Round 2 (Part 5)",
    description: `Round 2, the last part: the final ten states, six more Pokémon each, picked for the things people from there actually talk about. Is yours in here? Swipe to find out.

Not in here? Yours is in Parts 1 to 4. Tell me what I missed in your state, and what series I should do next.`,
  },

  // Arceus, said to have made everything, to finish the map.
  cover: {
    file: '01-cover',
    pokemon: 'Arceus',
    lines: ['Your state’s', 'Pokémon team'],
    promise: 'Six more picks for every state.',
    ask: 'The last ten states. Is yours here?',
  },

  states: [
    {
      file: '02-massachusetts',
      state: 'Massachusetts',
      capital: 'Boston', joined: 1788, order: 6,
      tell: '“Bang a U-ey at the packie.”',
      bg: '#E5566D', deep: '#0E1B3A',
      team: [
        ['Spectrier', ['Ghost'], 'Paul Revere’s ride'],
        ['Geodude', ['Rock', 'Ground'], 'Plymouth Rock'],
        ['Clawitzer', ['Water'], 'Lobster rolls'],
        ['Ursaring', ['Normal'], 'The Bruins'],
        ['Braviary', ['Normal', 'Flying'], 'The Patriots'],
        ['Grimer', ['Poison'], 'The Molasses Flood'],
      ],
    },
    {
      file: '03-virginia',
      state: 'Virginia',
      capital: 'Richmond', joined: 1788, order: 10,
      tell: '“NoVA doesn’t count.”',
      bg: '#3FA7D6', deep: '#0A1F38',
      team: [
        ['Keldeo', ['Water', 'Fighting'], 'Chincoteague ponies'],
        ['Escavalier', ['Bug', 'Steel'], 'UVA Cavaliers'],
        ['Blastoise', ['Water'], 'Norfolk battleships'],
        ['Cherrim', ['Grass'], 'The cherry tree myth'],
        ['Boltund', ['Electric'], 'Foxhounds'],
        ['Quagsire', ['Water', 'Ground'], 'Great Dismal Swamp'],
      ],
    },
    {
      file: '04-maryland',
      state: 'Maryland',
      capital: 'Annapolis', joined: 1788, order: 7,
      tell: '“Goin’ downy ocean, hon.”',
      bg: '#F2A541', deep: '#2A0C0C',
      team: [
        ['Glastrier', ['Ice'], 'The Preakness'],
        ['Sirfetch’d', ['Fighting'], 'Jousting'],
        ['Slurpuff', ['Fairy'], 'Smith Island cake'],
        ['Cloyster', ['Water', 'Ice'], 'Chesapeake oysters'],
        ['Floatzel', ['Water'], 'Michael Phelps'],
        ['Sunflora', ['Grass'], 'Black-eyed Susans'],
      ],
    },
    {
      file: '05-iowa',
      state: 'Iowa',
      capital: 'Des Moines', joined: 1846, order: 29,
      tell: '“Grab a Casey’s breakfast pizza.”',
      bg: '#F2C230', deep: '#1B2410',
      team: [
        ['Tornadus', ['Flying'], 'Iowa State Cyclones'],
        ['Cyclizar', ['Dragon', 'Normal'], 'RAGBRAI'],
        ['Vanilluxe', ['Ice'], 'Ice Cream Capital'],
        ['Hariyama', ['Fighting'], 'Iowa wrestling'],
        ['Exeggcute', ['Grass', 'Psychic'], 'Most eggs in the US'],
        ['Deerling', ['Normal', 'Grass'], 'Deer on every road'],
      ],
    },
    {
      file: '06-nevada',
      state: 'Nevada',
      capital: 'Carson City', joined: 1864, order: 36,
      tell: '“It’s Ne-VAD-a, not Ne-VAH-da.”',
      bg: '#F25C9A', deep: '#2A0B22',
      team: [
        ['Zacian', ['Fairy'], 'Golden Knights'],
        ['Gholdengo', ['Steel', 'Ghost'], 'Casino jackpots'],
        ['Gardevoir', ['Psychic', 'Fairy'], 'Vegas weddings'],
        ['Bibarel', ['Normal', 'Water'], 'Hoover Dam'],
        ['Oricorio', ['Fire', 'Flying'], 'Showgirls'],
        ['Alakazam', ['Psychic'], 'Vegas magicians'],
      ],
    },
    {
      file: '07-arkansas',
      state: 'Arkansas',
      capital: 'Little Rock', joined: 1836, order: 25,
      tell: '“Woo Pig Sooie!”',
      bg: '#D64550', deep: '#2A0A10',
      team: [
        ['Xerneas', ['Fairy'], 'The Natural State'],
        ['Murkrow', ['Dark', 'Flying'], 'Johnny Cash'],
        ['Torchic', ['Fire'], 'Tyson chicken'],
        ['Slaking', ['Normal'], 'The Fouke Monster'],
        ['Seismitoad', ['Water', 'Ground'], 'Toad Suck Daze'],
        ['Carbink', ['Rock', 'Fairy'], 'Quartz crystals'],
      ],
    },
    {
      file: '08-new-hampshire',
      state: 'New Hampshire',
      capital: 'Concord', joined: 1788, order: 9,
      tell: '“Wicked good. And no sales tax.”',
      bg: '#7BC67B', deep: '#0C2616',
      team: [
        ['Rayquaza', ['Dragon', 'Flying'], 'Alan Shepard in space'],
        ['Gimmighoul', ['Ghost'], 'No sales tax'],
        ['Stantler', ['Normal'], 'Brake for moose'],
        ['Gigalith', ['Rock'], 'The Granite State'],
        ['Revavroom', ['Steel', 'Poison'], 'Laconia Bike Week'],
        ['Mienshao', ['Fighting'], 'Fisher Cats'],
      ],
    },
    {
      file: '09-wyoming',
      state: 'Wyoming',
      capital: 'Cheyenne', joined: 1890, order: 44,
      tell: '“It’s not that windy today.”',
      bg: '#E8A33D', deep: '#2A1608',
      team: [
        ['Heatran', ['Fire', 'Steel'], 'The supervolcano'],
        ['Ursaluna', ['Ground', 'Normal'], 'Grizzly 399'],
        ['Mightyena', ['Dark'], 'Yellowstone wolves'],
        ['Sawsbuck', ['Normal', 'Grass'], 'Pronghorn herds'],
        ['Rapidash', ['Fire'], 'The bucking horse'],
        ['Shiftry', ['Grass', 'Dark'], 'Wyoming wind'],
      ],
    },
    {
      file: '10-delaware',
      state: 'Delaware',
      capital: 'Dover', joined: 1787, order: 1,
      tell: '“Above the canal or below it?”',
      bg: '#56B4D3', deep: '#0A1F33',
      team: [
        ['Mew', ['Psychic'], 'Small Wonder'],
        ['Carvanha', ['Water', 'Dark'], 'Dogfish Head'],
        ['Oinkologne', ['Normal'], 'Scrapple'],
        ['Tyranitar', ['Rock', 'Dark'], 'The Monster Mile'],
        ['Ledian', ['Bug', 'Flying'], 'Ladybugs'],
        ['Slowbro', ['Water', 'Psychic'], 'Slower Lower Delaware'],
      ],
    },
    {
      file: '11-north-dakota',
      state: 'North Dakota',
      capital: 'Bismarck', joined: 1889, order: 39,
      tell: '“Uff da.”',
      bg: '#5FC9A8', deep: '#08261F',
      team: [
        ['Cresselia', ['Psychic'], 'Northern lights'],
        ['Bouffalant', ['Normal'], 'NDSU Bison'],
        ['Teddiursa', ['Normal'], 'Teddy Roosevelt'],
        ['Combee', ['Bug', 'Flying'], 'Most honey in the US'],
        ['Staraptor', ['Normal', 'Flying'], 'Fighting Hawks'],
        ['Miltank', ['Normal'], 'Salem Sue'],
      ],
    },
  ],

  closing: {
    file: '12-closing',
    headline: 'All 50 states, twice',
    sub: 'Find yours in Parts 1 to 5. Tell me what I missed, and what to do next.',
  },
};
