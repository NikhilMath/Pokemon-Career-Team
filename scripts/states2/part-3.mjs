// US states, Round 2, Part 3 of 5: Florida, Illinois, Washington, Missouri,
// Kentucky, New Mexico, Vermont, Nebraska, Mississippi and Hawaii. Six more things each
// state is known for, with a Pokémon that plainly is that thing. See
// part-1.mjs for how a state is laid out.
// Slides are written to slides/states-round-2-part-3/.

export default {
  // Made, not posted yet: take this line out (and freeze the part) once
  // it's on TikTok.
  unposted: true,

  // Same page as Part 1: big Pokémon on the state's outline, a few words each.
  layout: 'big',

  title: 'Your state’s Pokémon team, Round 2',

  // No states named here: people should swipe to find theirs.
  tiktok: {
    title: "Your state's Pokémon team, Round 2 (Part 3)",
    description: `Round 2, Part 3: ten more states, six more Pokémon each, picked for the things people from there actually talk about. Is yours in here? Swipe to find out.

From one of these states? Tell me what I missed. Not in yet? Follow, 20 more are coming.`,
  },

  // Rayquaza, the third generation's legend, for the third part.
  cover: {
    file: '01-cover',
    pokemon: 'Rayquaza',
    lines: ['Your state’s', 'Pokémon team'],
    promise: 'Six more picks for every state.',
    ask: 'Halfway there. Is your state here?',
  },

  states: [
    {
      file: '02-florida',
      state: 'Florida',
      capital: 'Tallahassee', joined: 1845, order: 27,
      tell: '“Pub subs are on sale.”',
      bg: '#FF7A59', deep: '#06283A',
      team: [
        ['Deoxys', ['Psychic'], 'Rocket launches'],
        ['Dewgong', ['Water', 'Ice'], 'Manatees'],
        ['Pikachu', ['Electric'], 'Disney World'],
        ['Sharpedo', ['Water', 'Dark'], 'Shark bites'],
        ['Arbok', ['Poison'], 'Everglades pythons'],
        ['Ludicolo', ['Water', 'Grass'], 'Spring break'],
      ],
    },
    {
      file: '03-illinois',
      state: 'Illinois',
      capital: 'Springfield', joined: 1818, order: 21,
      tell: '“No ketchup.”',
      bg: '#F25F5C', deep: '#0E1F3D',
      team: [
        ['Entei', ['Fire'], 'The Great Chicago Fire'],
        ['Teddiursa', ['Normal'], 'The Cubs'],
        ['Duraludon', ['Steel', 'Dragon'], 'Sears Tower'],
        ['Gourgeist', ['Ghost', 'Grass'], 'Pumpkin capital'],
        ['Dachsbun', ['Fairy'], 'Chicago hot dogs'],
        ['Staraptor', ['Normal', 'Flying'], 'The Blackhawks'],
      ],
    },
    {
      file: '04-washington',
      state: 'Washington',
      capital: 'Olympia', joined: 1889, order: 42,
      tell: '“The mountain’s out today.”',
      bg: '#3DBE8B', deep: '#07261D',
      team: [
        ['Kyogre', ['Water'], 'Orcas'],
        ['Primarina', ['Water', 'Fairy'], 'Starbucks'],
        ['Magikarp', ['Water'], 'Pike Place fish toss'],
        ['Porygon', ['Normal'], 'Microsoft'],
        ['Corviknight', ['Flying', 'Steel'], 'Boeing'],
        ['Scrafty', ['Dark', 'Fighting'], 'Grunge'],
      ],
    },
    {
      file: '05-missouri',
      state: 'Missouri',
      capital: 'Jefferson City', joined: 1821, order: 24,
      tell: '“Is the ravioli toasted?”',
      bg: '#C9A227', deep: '#1F1608',
      team: [
        ['Calyrex', ['Psychic', 'Grass'], 'The Royals'],
        ['Mudsdale', ['Ground'], 'The Clydesdales'],
        ['Basculin', ['Water'], 'Bass Pro Shops'],
        ['Chatot', ['Normal', 'Flying'], 'St. Louis Blues'],
        ['Politoed', ['Water'], 'The Budweiser frogs'],
        ['Incineroar', ['Fire', 'Dark'], 'Mizzou Tigers'],
      ],
    },
    {
      file: '06-kentucky',
      state: 'Kentucky',
      capital: 'Frankfort', joined: 1792, order: 15,
      tell: '“It’s LOO-uh-vul.”',
      bg: '#4A90E2', deep: '#0A1C3A',
      team: [
        ['Shaymin', ['Grass'], 'Bluegrass fields'],
        ['Shuckle', ['Bug', 'Rock'], 'Bourbon'],
        ['Timburr', ['Fighting'], 'Louisville Sluggers'],
        ['Revavroom', ['Steel', 'Poison'], 'Corvettes'],
        ['Hitmonchan', ['Fighting'], 'Muhammad Ali'],
        ['Hatterene', ['Psychic', 'Fairy'], 'Derby hats'],
      ],
    },
    {
      file: '07-new-mexico',
      state: 'New Mexico',
      capital: 'Santa Fe', joined: 1912, order: 47,
      tell: '“Red or green?” “Christmas.”',
      bg: '#F2C94C', deep: '#2E0F0F',
      team: [
        ['Kubfu', ['Fighting'], 'Smokey Bear'],
        ['Weezing', ['Poison'], 'Breaking Bad'],
        ['Electrode', ['Electric'], 'The first atomic bomb'],
        ['Carbink', ['Rock', 'Fairy'], 'Turquoise'],
        ['Baltoy', ['Ground', 'Psychic'], 'Adobe pueblos'],
        ['Litwick', ['Ghost', 'Fire'], 'Luminarias'],
      ],
    },
    {
      file: '08-vermont',
      state: 'Vermont',
      capital: 'Montpelier', joined: 1791, order: 14,
      tell: '“Jeezum Crow.”',
      bg: '#5CB85C', deep: '#0B2613',
      team: [
        ['Raikou', ['Electric'], 'The Catamounts'],
        ['Lapras', ['Water', 'Ice'], 'Champ the lake monster'],
        ['Stufful', ['Normal', 'Fighting'], 'Vermont Teddy Bears'],
        ['Flapple', ['Grass', 'Dragon'], 'Apple cider'],
        ['Mudkip', ['Water'], 'Mud season'],
        ['Ponyta', ['Fire'], 'Morgan horses'],
      ],
    },
    {
      file: '09-nebraska',
      state: 'Nebraska',
      capital: 'Lincoln', joined: 1867, order: 37,
      tell: '“Chili comes with a cinnamon roll.”',
      bg: '#E4572E', deep: '#2A0D08',
      team: [
        ['Celebi', ['Psychic', 'Grass'], 'Arbor Day'],
        ['Tauros', ['Normal'], 'Omaha steaks'],
        ['Persian', ['Normal'], 'Warren Buffett'],
        ['Stonjourner', ['Rock'], 'Carhenge'],
        ['Mamoswine', ['Ice', 'Ground'], 'Mammoth fossils'],
        ['Bouffalant', ['Normal'], 'Buffalo Bill'],
      ],
    },
    {
      file: '10-mississippi',
      state: 'Mississippi',
      capital: 'Jackson', joined: 1817, order: 20,
      tell: '“Comeback sauce on the side.”',
      bg: '#6C8EF2', deep: '#0C1836',
      team: [
        ['Darkrai', ['Dark'], 'The Crossroads'],
        ['Kricketune', ['Bug'], 'The Delta blues'],
        ['Eldegoss', ['Grass'], 'Cotton fields'],
        ['Blissey', ['Normal'], 'The Hospitality State'],
        ['Clauncher', ['Water'], 'Gulf shrimp'],
        ['Unown', ['Psychic'], 'M-I-S-S-I-S-S-I-P-P-I'],
      ],
    },
    {
      file: '11-hawaii',
      state: 'Hawaii',
      capital: 'Honolulu', joined: 1959, order: 50,
      tell: '“Mauka or makai?”',
      bg: '#2EC4B6', deep: '#06262E',
      team: [
        ['Ho-Oh', ['Fire', 'Flying'], 'Rainbows'],
        ['Comfey', ['Fairy'], 'Leis'],
        ['Vanillite', ['Ice'], 'Shave ice'],
        ['Bruxish', ['Water', 'Psychic'], 'The humuhumu'],
        ['Gumshoos', ['Normal'], 'Mongooses'],
        ['Torchic', ['Fire'], 'Wild chickens'],
      ],
    },
  ],

  closing: {
    file: '12-closing',
    headline: 'Did I get your state right?',
    sub: 'Tell me what a local would add. 20 states to go.',
  },
};
