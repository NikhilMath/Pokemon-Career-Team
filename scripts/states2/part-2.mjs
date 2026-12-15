// US states, Round 2, Part 2 of 5: California, Pennsylvania, Tennessee,
// Wisconsin, Arizona, South Carolina, Montana, Kansas, Connecticut and
// Alaska. Six more things each state is known for, with a Pokémon that plainly
// is that thing. See part-1.mjs for how a state is laid out.
// Slides are written to slides/states-round-2-part-2/.

export default {
  // Made, not posted yet: take this line out (and freeze the part) once
  // it's on TikTok.
  unposted: true,

  // Same page as Part 1: big Pokémon on the state's outline, a few words each.
  layout: 'big',

  title: 'Your state’s Pokémon team, Round 2',

  // No states named here: people should swipe to find theirs.
  tiktok: {
    title: "Your state's Pokémon team, Round 2 (Part 2)",
    description: `Round 2, Part 2: ten more states, six more Pokémon each, picked for the things people from there actually talk about. Is yours in here? Swipe to find out.

From one of these states? Tell me what I missed. Not in yet? Follow, all 50 are coming.`,
  },

  // Lugia, the second generation's legend, for the second part.
  cover: {
    file: '01-cover',
    pokemon: 'Lugia',
    lines: ['Your state’s', 'Pokémon team'],
    promise: 'Ten more states. Six more picks each.',
    ask: 'Ten more states. Is yours here?',
  },

  states: [
    {
      file: '02-california',
      state: 'California',
      capital: 'Sacramento', joined: 1850, order: 31,
      tell: '“Take the 101 to the 405.”',
      bg: '#F5A623', deep: '#2C1606',
      team: [
        ['Moltres', ['Fire', 'Flying'], 'Wildfire season'],
        ['Ursaring', ['Normal'], 'The bear on the flag'],
        ['Staryu', ['Water'], 'Walk of Fame stars'],
        ['Slowpoke', ['Water', 'Psychic'], 'Traffic on the 405'],
        ['Oshawott', ['Water'], 'Sea otters'],
        ['Mandibuzz', ['Dark', 'Flying'], 'California condors'],
      ],
    },
    {
      file: '03-pennsylvania',
      state: 'Pennsylvania',
      capital: 'Harrisburg', joined: 1787, order: 2,
      tell: '“Yinz” or “youse.” Pick a side.',
      bg: '#5B8DEF', deep: '#0C1B3D',
      team: [
        ['Zapdos', ['Electric', 'Flying'], 'Ben Franklin’s kite'],
        ['Bidoof', ['Normal'], 'Groundhog Day'],
        ['Braviary', ['Normal', 'Flying'], 'The Eagles'],
        ['Empoleon', ['Water', 'Steel'], 'The Penguins'],
        ['Darmanitan', ['Fire'], 'Gritty'],
        ['Smeargle', ['Normal'], 'Crayola crayons'],
      ],
    },
    {
      file: '04-tennessee',
      state: 'Tennessee',
      capital: 'Nashville', joined: 1796, order: 16,
      tell: '“I’ll have a meat and three.”',
      bg: '#FF8A3D', deep: '#2F1505',
      team: [
        ['Groudon', ['Ground'], 'The Titans'],
        ['Toxtricity', ['Electric', 'Poison'], 'Elvis'],
        ['Psyduck', ['Water'], 'The Peabody ducks'],
        ['Spinda', ['Normal'], 'Tennessee whiskey'],
        ['Jigglypuff', ['Normal', 'Fairy'], 'Honky-tonks'],
        ['Zigzagoon', ['Normal'], 'Raccoons'],
      ],
    },
    {
      file: '05-wisconsin',
      state: 'Wisconsin',
      capital: 'Madison', joined: 1848, order: 30,
      tell: '“Where’s the bubbler?”',
      bg: '#F4C430', deep: '#1F2A10',
      team: [
        ['Xerneas', ['Fairy'], 'Milwaukee Bucks'],
        ['Dedenne', ['Electric', 'Fairy'], 'Cheese curds'],
        ['Hawlucha', ['Fighting', 'Flying'], 'The Lambeau Leap'],
        ['Obstagoon', ['Dark', 'Normal'], 'Badgers'],
        ['Tepig', ['Fire'], 'Brats'],
        ['Blastoise', ['Water'], 'Dells waterparks'],
      ],
    },
    {
      file: '06-arizona',
      state: 'Arizona',
      capital: 'Phoenix', joined: 1912, order: 48,
      tell: '“We don’t change our clocks.”',
      bg: '#E8623A', deep: '#2E0E08',
      team: [
        ['Ho-Oh', ['Fire', 'Flying'], 'Phoenix'],
        ['Fletchinder', ['Fire', 'Flying'], 'The Cardinals'],
        ['Salazzle', ['Poison', 'Fire'], 'Gila monsters'],
        ['Flygon', ['Ground', 'Dragon'], 'Dust storms'],
        ['Delibird', ['Ice', 'Flying'], 'Snowbirds'],
        ['Copperajah', ['Steel'], 'The Copper State'],
      ],
    },
    {
      file: '07-south-carolina',
      state: 'South Carolina',
      capital: 'Columbia', joined: 1788, order: 8,
      tell: '“Mustard or vinegar?”',
      bg: '#4FB0C6', deep: '#08242E',
      team: [
        ['Lugia', ['Psychic', 'Flying'], 'Hurricane season'],
        ['Incineroar', ['Fire', 'Dark'], 'Clemson Tigers'],
        ['Capsakid', ['Grass'], 'The Carolina Reaper'],
        ['Carracosta', ['Water', 'Rock'], 'Sea turtles'],
        ['Bounsweet', ['Grass'], 'Peaches'],
        ['Sinistea', ['Ghost'], 'Sweet tea'],
      ],
    },
    {
      file: '08-montana',
      state: 'Montana',
      capital: 'Helena', joined: 1889, order: 41,
      tell: '“406.” The whole state, one area code.',
      bg: '#58B8A4', deep: '#082721',
      team: [
        ['Kyurem', ['Dragon', 'Ice'], 'Record cold'],
        ['Miltank', ['Normal'], 'More cows than people'],
        ['Tyrantrum', ['Rock', 'Dragon'], 'T. rex fossils'],
        ['Bouffalant', ['Normal'], 'Bison'],
        ['Mightyena', ['Dark'], 'Wolves'],
        ['Cyclizar', ['Dragon', 'Normal'], 'Evel Knievel'],
      ],
    },
    {
      file: '09-kansas',
      state: 'Kansas',
      capital: 'Topeka', joined: 1861, order: 34,
      tell: '“It’s the Ar-KAN-zas River.”',
      bg: '#F2C14E', deep: '#12233F',
      team: [
        ['Tornadus', ['Flying'], 'Twisters'],
        ['Registeel', ['Steel'], 'The Tin Man'],
        ['Cacturne', ['Grass', 'Dark'], 'The Scarecrow'],
        ['Litleo', ['Fire', 'Normal'], 'The Cowardly Lion'],
        ['Mismagius', ['Ghost'], 'The Wicked Witch'],
        ['Inteleon', ['Water'], 'Dodge City'],
      ],
    },
    {
      file: '10-connecticut',
      state: 'Connecticut',
      capital: 'Hartford', joined: 1788, order: 5,
      tell: '“Pepe’s or Sally’s?”',
      bg: '#7C9CF5', deep: '#0E1838',
      team: [
        ['Regigigas', ['Normal'], 'The Sleeping Giant'],
        ['Wailord', ['Water'], 'The Whalers'],
        ['Rotom', ['Electric', 'Ghost'], 'ESPN'],
        ['Joltik', ['Bug', 'Electric'], 'Lyme disease ticks'],
        ['Machamp', ['Fighting'], 'WWE headquarters'],
        ['Clamperl', ['Water'], 'White clam pizza'],
      ],
    },
    {
      file: '11-alaska',
      state: 'Alaska',
      capital: 'Juneau', joined: 1959, order: 49,
      tell: '“I’m headed Outside.” (the lower 48)',
      bg: '#6FD3E3', deep: '#07222E',
      team: [
        ['Solgaleo', ['Psychic', 'Steel'], 'Midnight sun'],
        ['Arcanine', ['Fire'], 'The Iditarod'],
        ['Snorlax', ['Normal'], 'Fat Bear Week'],
        ['Kingler', ['Water'], 'King crab'],
        ['Walrein', ['Ice', 'Water'], 'Walruses'],
        ['Beartic', ['Ice'], 'Polar bears'],
      ],
    },
  ],

  closing: {
    file: '12-closing',
    headline: 'Did I get your state right?',
    sub: 'Tell me what a local would add. 30 states to go.',
  },
};
