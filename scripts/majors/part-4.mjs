// College majors Part 4: eight majors this time, picked from what
// people comment: English, History, Chemistry, Mathematics, Sociology, Music, Finance, Public Health.

export default {
  // Posted. Frozen parts are never rebuilt or re-exported, so their slides
  // stay exactly as they went out, whatever changes in later parts.
  frozen: true,

  title: 'Your college major’s Pokémon team',

  // No majors named here: people should swipe to find theirs.
  tiktok: {
    title: "Your college major's Pokémon team, Part 4",
    description: `Part 4, and it's twice as long: eight majors this time. Is yours in here? Swipe to find out.

Every major in this series comes from your comments. Drop yours below and follow. Your team could be the next video.`,
  },

  cover: {
    file: '01-cover',
    pokemon: 'Slowbro',
    bg: '#B91C1C',
    lines: ['Your', 'college major’s', 'Pokémon team'],
    ask: 'Drop your major in the comments and follow. Your team could be the next video',
  },

  majors: [
    {
      file: '02-english',
      major: 'English',
      subtitle: 'The curtains were blue for a reason',
      bg: '#7C2D12', icon: 'book',
      notes: ['Essays', 'Annotating', 'Overanalyzing'],
      // Jirachi has wishes written on the tags on its head, Unown is the alphabet, Chatot talks nonstop, Murkrow is Poe's raven, Noctowl is the wise owl, and Litwick is reading by candlelight.
      team: [
        ['Jirachi', ['Steel', 'Psychic']],
        ['Unown', ['Psychic']],
        ['Chatot', ['Normal', 'Flying']],
        ['Murkrow', ['Dark', 'Flying']],
        ['Noctowl', ['Normal', 'Flying']],
        ['Litwick', ['Ghost', 'Fire']],
      ],
    },
    {
      file: '03-history',
      major: 'History',
      subtitle: 'Will tell you a fun fact from 1453',
      bg: '#92400E', icon: 'scroll',
      notes: ['Old wars', 'Primary sources', 'Fun facts'],
      // Celebi travels through time, Aerodactyl and Kabutops are revived fossils, Relicanth hasn't changed in 100 million years, Bronzong was dug up from ancient ruins, and Sigilyph guards an ancient city.
      team: [
        ['Celebi', ['Psychic', 'Grass']],
        ['Aerodactyl', ['Rock', 'Flying']],
        ['Kabutops', ['Rock', 'Water']],
        ['Relicanth', ['Water', 'Rock']],
        ['Bronzong', ['Steel', 'Psychic']],
        ['Sigilyph', ['Psychic', 'Flying']],
      ],
    },
    {
      file: '04-chemistry',
      major: 'Chemistry',
      subtitle: 'Lab goggles on, eyebrows at risk',
      bg: '#0891B2', icon: 'flask',
      notes: ['Lab goggles', 'Organic chem', 'Explosions'],
      // Mewtwo was made in a lab, Weezing is a gas mixture, Muk is toxic sludge, Electrode explodes, Glimmora is a toxic crystal, and Ditto can turn into anything.
      team: [
        ['Mewtwo', ['Psychic']],
        ['Weezing', ['Poison']],
        ['Muk', ['Poison']],
        ['Electrode', ['Electric']],
        ['Glimmora', ['Rock', 'Poison']],
        ['Ditto', ['Normal']],
      ],
    },
    {
      file: '05-mathematics',
      major: 'Mathematics',
      subtitle: 'Shows all the work, every time',
      bg: '#1D4ED8', icon: 'sigma',
      notes: ['Proofs', 'Calculus', 'Pi day'],
      // Calyrex has a giant brain, Metagross calculates faster than a supercomputer, Alakazam has an IQ of 5000, Cryogonal and Staryu are pure geometry, and Klinklang is gears turning.
      team: [
        ['Calyrex', ['Psychic', 'Grass']],
        ['Metagross', ['Steel', 'Psychic']],
        ['Alakazam', ['Psychic']],
        ['Cryogonal', ['Ice']],
        ['Staryu', ['Water']],
        ['Klinklang', ['Steel']],
      ],
    },
    {
      file: '06-sociology',
      major: 'Sociology',
      subtitle: 'People-watching, but make it a degree',
      bg: '#BE123C', icon: 'users',
      notes: ['Society', 'Surveys', 'Group dynamics'],
      team: [
        ['Zygarde', ['Dragon', 'Ground']],
        ['Falinks', ['Fighting']],
        ['Dugtrio', ['Ground']],
        ['Exeggcute', ['Grass', 'Psychic']],
        ['Maushold', ['Normal']],
        ['Passimian', ['Fighting']],
      ],
    },
    {
      file: '07-music',
      major: 'Music',
      subtitle: 'Practicing scales at 2 a.m.',
      bg: '#6D28D9', icon: 'note',
      notes: ['Practice rooms', 'Recitals', 'Music theory'],
      // Meloetta is a singer, Rillaboom is the drummer, Toxtricity plays punk guitar, Kricketune plays its arms like a violin, Primarina sings to lead, and Exploud is the speaker stack.
      team: [
        ['Meloetta', ['Normal', 'Psychic']],
        ['Rillaboom', ['Grass']],
        ['Toxtricity', ['Electric', 'Poison']],
        ['Kricketune', ['Bug']],
        ['Primarina', ['Water', 'Fairy']],
        ['Exploud', ['Normal']],
      ],
    },
    {
      file: '08-finance',
      major: 'Finance',
      subtitle: 'Checks the stock market before breakfast',
      bg: '#166534', icon: 'dollar',
      notes: ['Wall Street', 'Stocks', 'Spreadsheets'],
      // Chien-Pao is a Treasure of Ruin (a market crash), Persian knows Pay Day, Tauros and Ursaluna are the bull and bear markets, Absol predicts disasters, and Bisharp wears the suit.
      team: [
        ['Chien-Pao', ['Dark', 'Ice']],
        ['Persian', ['Normal']],
        ['Tauros', ['Normal']],
        ['Ursaluna', ['Ground', 'Normal']],
        ['Absol', ['Dark']],
        ['Bisharp', ['Dark', 'Steel']],
      ],
    },
    {
      file: '09-public-health',
      major: 'Public Health',
      subtitle: 'Wash your hands. Seriously.',
      bg: '#0E7490', icon: 'shield',
      notes: ['Prevention', 'Data', 'Hand washing'],
      // Shaymin cleans the air of toxins, Chansey is the nurse, Swablu wipes everything clean, Trubbish is sanitation, Foongus spreads spores, and Indeedee keeps the house in order.
      team: [
        ['Shaymin', ['Grass']],
        ['Chansey', ['Normal']],
        ['Swablu', ['Normal', 'Flying']],
        ['Trubbish', ['Poison']],
        ['Foongus', ['Grass', 'Poison']],
        ['Indeedee', ['Psychic', 'Normal']],
      ],
    },
  ],

  closing: {
    file: '10-closing',
    headline: 'Is your major next?',
    sub: 'Drop your major in the comments and follow. Your team could be the next video.',
  },
};
