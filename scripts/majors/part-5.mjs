// College majors Part 5: ten majors. Pharmacy, Computer Engineering,
// Zoology and Automotive Restoration come from the comments (Finance and
// Computer Science were commented too, but already have teams in Parts 4
// and 2); Physics, Philosophy, Architecture, Art, Nutrition and
// Biochemistry fill it out to ten.

export default {
  // Posted. Frozen parts are never rebuilt or re-exported, so their slides
  // stay exactly as they went out, whatever changes in later parts.
  frozen: true,

  title: 'Your college major’s Pokémon team',

  // No majors named here: people should swipe to find theirs.
  tiktok: {
    title: "Your college major's Pokémon team, Part 5",
    description: `Part 5, and it's the biggest one yet: ten majors this time. Is yours in here? Swipe to find out.

Thanks for the majors @kamdensaling @mrcockmonkey @reunic4210 @griffin3403 @s1dash @rmilinski1209

Drop your major below and follow. Your team could be the next video.`,
  },

  cover: {
    file: '01-cover',
    pokemon: 'Rotom',
    bg: '#7E22CE',
    lines: ['Your', 'college major’s', 'Pokémon team'],
    ask: 'Drop your major in the comments and follow. Your team could be the next video',
  },

  majors: [
    {
      file: '02-pharmacy',
      major: 'Pharmacy',
      subtitle: 'Counts pills by fives in their sleep',
      bg: '#BE185D', icon: 'medical',
      notes: ['Counting pills', 'Drug names', 'Side effects'],
      // Cresselia's feathers cure nightmares, Blissey, Comfey and Audino heal, Shuckle ferments berries into medicine, and Foongus is a mushroom remedy.
      team: [
        ['Cresselia', ['Psychic']],
        ['Blissey', ['Normal']],
        ['Comfey', ['Fairy']],
        ['Shuckle', ['Bug', 'Rock']],
        ['Foongus', ['Grass', 'Poison']],
        ['Audino', ['Normal']],
      ],
    },
    {
      file: '03-physics',
      major: 'Physics',
      subtitle: 'Assumes there’s no air resistance',
      bg: '#1E40AF', icon: 'bolt',
      notes: ['Gravity', 'Quantum', 'Lab reports'],
      // Dialga and Palkia rule time and space, Magnemite is magnetism, Lunatone is a meteorite, Starmie is a star, and Beheeyem came from space.
      team: [
        ['Dialga', ['Steel', 'Dragon']],
        ['Palkia', ['Water', 'Dragon']],
        ['Magnemite', ['Electric', 'Steel']],
        ['Lunatone', ['Rock', 'Psychic']],
        ['Starmie', ['Water', 'Psychic']],
        ['Beheeyem', ['Psychic']],
      ],
    },
    {
      file: '04-computer-engineering',
      major: 'Computer Engineering',
      subtitle: 'Half hardware, half software, all debugging',
      bg: '#0F766E', icon: 'gear',
      notes: ['Circuits', 'Soldering', 'Debugging'],
      // Magearna and Genesect were built by people, Rotom lives in electronics, Porygon-Z is code, Magnezone is a walking magnet, and Galvantula is a literal bug in the wiring.
      team: [
        ['Magearna', ['Steel', 'Fairy']],
        ['Genesect', ['Bug', 'Steel']],
        ['Rotom', ['Electric', 'Ghost']],
        ['Porygon-Z', ['Normal']],
        ['Magnezone', ['Electric', 'Steel']],
        ['Galvantula', ['Bug', 'Electric']],
      ],
    },
    {
      file: '05-philosophy',
      major: 'Philosophy',
      subtitle: 'Asks why, then asks why again',
      bg: '#6D28D9', icon: 'brain',
      notes: ['Big questions', 'Debates', 'Plato'],
      // Uxie, Mesprit and Azelf are knowledge, emotion and willpower, Slowking is the wise one, Xatu stares at the past and future, and Oranguru is the old sage.
      team: [
        ['Uxie', ['Psychic']],
        ['Mesprit', ['Psychic']],
        ['Azelf', ['Psychic']],
        ['Slowking', ['Water', 'Psychic']],
        ['Xatu', ['Psychic', 'Flying']],
        ['Oranguru', ['Normal', 'Psychic']],
      ],
    },
    {
      file: '06-zoology',
      major: 'Zoology',
      subtitle: 'Knows the Latin name of every animal',
      bg: '#15803D', icon: 'paw',
      notes: ['Field work', 'Animal behavior', 'Taxonomy'],
      // Raikou is a thunder tiger, and the rest are a zoo: Mamoswine the mammoth, Mudsdale the horse, Bewear the bear, Ambipom the monkey and Pelipper the pelican.
      team: [
        ['Raikou', ['Electric']],
        ['Mamoswine', ['Ice', 'Ground']],
        ['Mudsdale', ['Ground']],
        ['Bewear', ['Normal', 'Fighting']],
        ['Ambipom', ['Normal']],
        ['Pelipper', ['Water', 'Flying']],
      ],
    },
    {
      file: '07-architecture',
      major: 'Architecture',
      subtitle: 'Hasn’t slept since freshman studio',
      bg: '#B45309', icon: 'columns',
      notes: ['All-nighters', 'Models', 'Blueprints'],
      // Regigigas built the Regis, Conkeldurr carries concrete pillars, Stonjourner is Stonehenge, Golurk was built by an ancient people, Bastiodon is a wall, and Probopass is a compass.
      team: [
        ['Regigigas', ['Normal']],
        ['Conkeldurr', ['Fighting']],
        ['Stonjourner', ['Rock']],
        ['Golurk', ['Ground', 'Ghost']],
        ['Bastiodon', ['Rock', 'Steel']],
        ['Probopass', ['Rock', 'Steel']],
      ],
    },
    {
      file: '08-automotive-restoration',
      major: 'Automotive Restoration',
      subtitle: 'Can bring a rusted ’69 Camaro back to life',
      bg: '#B91C1C', icon: 'wrench',
      notes: ['Engine rebuilds', 'Rust repair', 'Grease'],
      // Miraidon is a motorcycle, Revavroom is an engine, Cyclizar is a ride, Klefki holds the keys, Copperajah is all copper, and Machamp has four arms for pulling an engine.
      team: [
        ['Miraidon', ['Electric', 'Dragon']],
        ['Revavroom', ['Steel', 'Poison']],
        ['Cyclizar', ['Dragon', 'Normal']],
        ['Klefki', ['Steel', 'Fairy']],
        ['Copperajah', ['Steel']],
        ['Machamp', ['Fighting']],
      ],
    },
    {
      file: '09-art',
      major: 'Art',
      subtitle: 'Owns 40 shades of the same blue',
      bg: '#C2410C', icon: 'pen',
      notes: ['Critiques', 'Sketchbooks', 'Paint stains'],
      // Ho-Oh has rainbow wings, Smeargle paints, Grafaiai does graffiti, Vivillon's wings are art, Kecleon changes color, and no two Spinda look the same.
      team: [
        ['Ho-Oh', ['Fire', 'Flying']],
        ['Smeargle', ['Normal']],
        ['Grafaiai', ['Poison', 'Normal']],
        ['Vivillon', ['Bug', 'Flying']],
        ['Kecleon', ['Normal']],
        ['Spinda', ['Normal']],
      ],
    },
    {
      file: '10-nutrition',
      major: 'Nutrition',
      subtitle: 'Reads the label before every snack',
      bg: '#65A30D', icon: 'chefHat',
      notes: ['Macros', 'Meal prep', 'Vitamins'],
      // Zarude lives on jungle fruit, Tropius grows bananas, Miltank makes milk, Appletun is an apple pie, Chansey lays eggs, and Snorlax is the cheat day.
      team: [
        ['Zarude', ['Dark', 'Grass']],
        ['Tropius', ['Grass', 'Flying']],
        ['Miltank', ['Normal']],
        ['Appletun', ['Grass', 'Dragon']],
        ['Chansey', ['Normal']],
        ['Snorlax', ['Normal']],
      ],
    },
    {
      file: '11-biochemistry',
      major: 'Biochemistry',
      subtitle: 'Draws the Krebs cycle from memory',
      bg: '#0369A1', icon: 'dna',
      notes: ['Enzymes', 'Pipettes', 'Proteins'],
      // Deoxys is DNA from a space virus, Reuniclus is a cell, Parasect is run by a mushroom, Swalot digests anything, Goomy is slime, and Ditto rewrites itself.
      team: [
        ['Deoxys', ['Psychic']],
        ['Reuniclus', ['Psychic']],
        ['Parasect', ['Bug', 'Grass']],
        ['Swalot', ['Poison']],
        ['Goomy', ['Dragon']],
        ['Ditto', ['Normal']],
      ],
    },
  ],

  closing: {
    file: '12-closing',
    headline: 'Is your major next?',
    sub: 'Drop your major in the comments and follow. Your team could be the next video.',
  },
};
