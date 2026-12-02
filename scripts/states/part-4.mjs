// US states Part 4: every state came from the comments: Tennessee,
// Washington, Oklahoma, Wisconsin, North Carolina, Massachusetts,
// Connecticut and Utah. (Illinois was asked for too, but it was already in
// Part 1.)
// Slides are written to slides/states-part-4/ and exported to
// export/states-part-4/. See part-1.mjs for how a state is laid out.

export default {
  // Posted. Frozen parts are never rebuilt or re-exported, so their slides
  // stay exactly as they went out, whatever changes in later parts.
  frozen: true,

  title: 'Your state’s Pokémon team',

  // No states named here: people should swipe to find theirs.
  tiktok: {
    title: "Your state's Pokémon team, Part 4",
    description: `Every state in Part 4 came from your comments. Is yours here? Swipe to find out.

Not in here? Comment your state. The state in the most-liked comment gets into Part 5, so like the ones you want to see. Follow so you don't miss it.`,
  },

  // Reshiram, a legendary from Unova (the region based on the US), after
  // Braviary, Landorus and Victini.
  cover: {
    file: '01-cover',
    pokemon: 'Reshiram',
    lines: ['Your state’s', 'Pokémon team'],
    ask: 'You picked every state in this one. Is yours here?',
  },

  states: [
    {
      file: '02-tennessee',
      state: 'Tennessee',
      nickname: 'The Volunteer State',
      subtitle: 'Every song is about a truck or a heartbreak',
      bg: '#E8741E', bg2: '#4A1E05',
      plate: { bg: '#FFFFFF', ink: '#1E3A8A', accent: '#E8741E' },
      // Meloetta, the Melody Pokémon, is Music City, Volbeat is the Smokies' synchronous fireflies, Blaziken is Nashville hot chicken, Tepig is Memphis barbecue, Ponyta is the Tennessee walking horse, and Ursaring is the Smoky Mountain black bears.
      team: [
        ['Meloetta', ['Normal', 'Psychic'], 'Music City'],
        ['Volbeat', ['Bug'], 'Synchronous fireflies'],
        ['Blaziken', ['Fire', 'Fighting'], 'Nashville hot chicken'],
        ['Tepig', ['Fire'], 'Memphis barbecue'],
        ['Ponyta', ['Fire'], 'Walking horses'],
        ['Ursaring', ['Normal'], 'Smoky Mountain bears'],
      ],
    },
    {
      file: '03-washington',
      state: 'Washington',
      nickname: 'The Evergreen State',
      subtitle: 'Owns no umbrella. Refuses on principle.',
      bg: '#4A6B7C', bg2: '#162530',
      plate: { bg: '#FFFFFF', ink: '#1E3A8A', accent: '#2D6A4F' },
      // Heatran, the volcano Pokémon, is Mount St. Helens, Pelipper brings the rain, Applin is the apples (Washington grows the most), Basculin is the salmon runs, Talonflame is the Seahawks, and Trevenant is the evergreen forests.
      team: [
        ['Heatran', ['Fire', 'Steel'], 'Mount St. Helens'],
        ['Pelipper', ['Water', 'Flying'], 'Rain, all year'],
        ['Applin', ['Grass', 'Dragon'], 'Apples'],
        ['Basculin', ['Water'], 'Salmon runs'],
        ['Talonflame', ['Fire', 'Flying'], 'Seahawks'],
        ['Trevenant', ['Ghost', 'Grass'], 'Evergreen forests'],
      ],
    },
    {
      file: '04-oklahoma',
      state: 'Oklahoma',
      nickname: 'The Sooner State',
      subtitle: 'Hears a tornado siren, goes outside to look',
      bg: '#4B4A8C', bg2: '#15142E',
      plate: { bg: '#FFFFFF', ink: '#14385C', accent: '#B3412A' },
      // Tornadus is Tornado Alley, Tauros is the cowboys, Bouffalant is the bison, Swellow's split tail is the scissor-tailed flycatcher (the state bird), Electabuzz is the OKC Thunder, and Excadrill is the oil drilling.
      team: [
        ['Tornadus', ['Flying'], 'Tornado Alley'],
        ['Tauros', ['Normal'], 'Cowboys'],
        ['Bouffalant', ['Normal'], 'Bison'],
        ['Swellow', ['Normal', 'Flying'], 'Scissor-tailed flycatcher'],
        ['Electabuzz', ['Electric'], 'OKC Thunder'],
        ['Excadrill', ['Ground', 'Steel'], 'Oil drilling'],
      ],
    },
    {
      file: '05-wisconsin',
      state: 'Wisconsin',
      nickname: 'America’s Dairyland',
      subtitle: 'Calls a water fountain a bubbler',
      bg: '#E0A52A', bg2: '#4F3207',
      plate: { bg: '#FFFFFF', ink: '#1E3A8A', accent: '#C8102E' },
      // Mesprit, a lake guardian, is the 15,000 lakes, Miltank is the dairy, Cyclizar, the motorcycle Pokémon, is Harley-Davidson (Milwaukee), Sawsbuck is deer season, Beartic is Lambeau's frozen tundra, and Magikarp is the Friday fish fry.
      team: [
        ['Mesprit', ['Psychic'], '15,000 lakes'],
        ['Miltank', ['Normal'], 'America’s Dairyland'],
        ['Cyclizar', ['Dragon', 'Normal'], 'Harley-Davidson'],
        ['Sawsbuck', ['Normal', 'Grass'], 'Deer season'],
        ['Beartic', ['Ice'], 'The frozen tundra'],
        ['Magikarp', ['Water'], 'Friday fish fry'],
      ],
    },
    {
      file: '06-north-carolina',
      state: 'North Carolina',
      nickname: 'The Tar Heel State',
      subtitle: 'Will fight you over barbecue sauce',
      bg: '#4B9CD3', bg2: '#123A57',
      plate: { bg: '#FFFFFF', ink: '#1E3A5F', accent: '#4B9CD3' },
      // Lugia is First in Flight (the Wright brothers), Carnivine is the Venus flytrap (it only grows wild here), Lechonk is whole-hog barbecue, Mudsdale is the Outer Banks wild horses, Dhelmise is Blackbeard, and Lanturn is the lighthouses.
      team: [
        ['Lugia', ['Psychic', 'Flying'], 'First in Flight'],
        ['Carnivine', ['Grass'], 'Venus flytraps'],
        ['Lechonk', ['Normal'], 'Whole-hog barbecue'],
        ['Mudsdale', ['Ground'], 'Outer Banks horses'],
        ['Dhelmise', ['Ghost', 'Grass'], 'Blackbeard'],
        ['Lanturn', ['Water', 'Electric'], 'Lighthouses'],
      ],
    },
    {
      file: '07-massachusetts',
      state: 'Massachusetts',
      nickname: 'The Bay State',
      subtitle: 'Dunkin’ in one hand, car horn in the other',
      bg: '#1F3A68', bg2: '#0A1428',
      plate: { bg: '#FFFFFF', ink: '#B91C1C', accent: '#1F3A68' },
      // Uxie, the Being of Knowledge, is Harvard and MIT, Polteageist is the Boston Tea Party, Mismagius is the Salem witches, Tyranitar is Fenway's Green Monster, Wailord is Cape Cod whale watching, and Rapidash is the Boston Marathon.
      team: [
        ['Uxie', ['Psychic'], 'Harvard and MIT'],
        ['Polteageist', ['Ghost'], 'Boston Tea Party'],
        ['Mismagius', ['Ghost'], 'Salem witches'],
        ['Tyranitar', ['Rock', 'Dark'], 'The Green Monster'],
        ['Wailord', ['Water'], 'Whale watching'],
        ['Rapidash', ['Fire'], 'Boston Marathon'],
      ],
    },
    {
      file: '08-connecticut',
      state: 'Connecticut',
      nickname: 'The Constitution State',
      subtitle: 'Not New York. Not Boston. Don’t ask.',
      bg: '#6B3A6E', bg2: '#22102A',
      plate: { bg: '#E3EEF8', ink: '#1E3A5F', accent: '#6B3A6E' },
      // Zacian, the legendary wolf, is the UConn Huskies, Alakazam is Yale, Goldeen is Goldfish crackers (Pepperidge Farm), Bronzor is the Frisbee (invented with Yale pie tins), Cloyster is the oysters, and Lapras is Mystic Seaport.
      team: [
        ['Zacian', ['Fairy'], 'UConn Huskies'],
        ['Alakazam', ['Psychic'], 'Yale'],
        ['Goldeen', ['Water'], 'Goldfish crackers'],
        ['Bronzor', ['Steel', 'Psychic'], 'The Frisbee'],
        ['Cloyster', ['Water', 'Ice'], 'Oysters'],
        ['Lapras', ['Water', 'Ice'], 'Mystic Seaport'],
      ],
    },
    {
      file: '09-utah',
      state: 'Utah',
      nickname: 'The Beehive State',
      subtitle: 'Fry sauce on everything, no exceptions',
      bg: '#C8552B', bg2: '#4A1A0A',
      plate: { bg: '#FFFFFF', ink: '#7A2E12', accent: '#C8552B' },
      // Regirock is the red rock arches, Vespiquen is the Beehive State, Garganacl is the Great Salt Lake, Abomasnow is "the greatest snow on Earth", Tyrantrum is the dinosaur fossils, and Wingull is the California gull, the state bird.
      team: [
        ['Regirock', ['Rock'], 'Arches'],
        ['Vespiquen', ['Bug', 'Flying'], 'Beehive State'],
        ['Garganacl', ['Rock'], 'Great Salt Lake'],
        ['Abomasnow', ['Grass', 'Ice'], 'Greatest Snow on Earth'],
        ['Tyrantrum', ['Rock', 'Dragon'], 'Dinosaur fossils'],
        ['Wingull', ['Water', 'Flying'], 'Seagulls'],
      ],
    },
  ],

  closing: {
    file: '10-closing',
    headline: 'Is your state next?',
    sub: 'Comment your state. The state in the most-liked comment makes Part 5, so like the ones you want to see.',
  },
};
