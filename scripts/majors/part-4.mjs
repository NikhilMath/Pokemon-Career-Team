// College majors Part 4: eight majors this time, picked from what
// people comment: English, History, Chemistry, Mathematics, Sociology, Music, Finance, Public Health.

export default {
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
      team: [
        ['Reshiram', ['Dragon', 'Fire']],
        ['Espurr', ['Psychic']],
        ['Natu', ['Psychic', 'Flying']],
        ['Gothita', ['Psychic']],
        ['Litwick', ['Ghost', 'Fire']],
        ['Munna', ['Psychic']],
      ],
    },
    {
      file: '03-history',
      major: 'History',
      subtitle: 'Will tell you a fun fact from 1453',
      bg: '#92400E', icon: 'scroll',
      notes: ['Old wars', 'Primary sources', 'Fun facts'],
      team: [
        ['Regirock', ['Rock']],
        ['Aerodactyl', ['Rock', 'Flying']],
        ['Kabutops', ['Rock', 'Water']],
        ['Relicanth', ['Water', 'Rock']],
        ['Sigilyph', ['Psychic', 'Flying']],
        ['Claydol', ['Ground', 'Psychic']],
      ],
    },
    {
      file: '04-chemistry',
      major: 'Chemistry',
      subtitle: 'Lab goggles on, eyebrows at risk',
      bg: '#0891B2', icon: 'flask',
      notes: ['Lab goggles', 'Organic chem', 'Explosions'],
      team: [
        ['Heatran', ['Fire', 'Steel']],
        ['Weezing', ['Poison']],
        ['Muk', ['Poison']],
        ['Electrode', ['Electric']],
        ['Glimmora', ['Rock', 'Poison']],
        ['Salandit', ['Poison', 'Fire']],
      ],
    },
    {
      file: '05-mathematics',
      major: 'Mathematics',
      subtitle: 'Shows all the work, every time',
      bg: '#1D4ED8', icon: 'sigma',
      notes: ['Proofs', 'Calculus', 'Pi day'],
      team: [
        ['Dialga', ['Steel', 'Dragon']],
        ['Cryogonal', ['Ice']],
        ['Staryu', ['Water']],
        ['Solosis', ['Psychic']],
        ['Baltoy', ['Ground', 'Psychic']],
        ['Nosepass', ['Rock']],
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
      team: [
        ['Lugia', ['Psychic', 'Flying']],
        ['Rillaboom', ['Grass']],
        ['Toxel', ['Electric', 'Poison']],
        ['Kommo-o', ['Dragon', 'Fighting']],
        ['Pikipek', ['Normal', 'Flying']],
        ['Kricketot', ['Bug']],
      ],
    },
    {
      file: '08-finance',
      major: 'Finance',
      subtitle: 'Checks the stock market before breakfast',
      bg: '#166534', icon: 'dollar',
      notes: ['Wall Street', 'Stocks', 'Spreadsheets'],
      team: [
        ['Melmetal', ['Steel']],
        ['Absol', ['Dark']],
        ['Liepard', ['Dark']],
        ['Skarmory', ['Steel', 'Flying']],
        ['Goldeen', ['Water']],
        ['Sneasel', ['Dark', 'Ice']],
      ],
    },
    {
      file: '09-public-health',
      major: 'Public Health',
      subtitle: 'Wash your hands. Seriously.',
      bg: '#0E7490', icon: 'shield',
      notes: ['Prevention', 'Data', 'Hand washing'],
      team: [
        ['Shaymin', ['Grass']],
        ['Trubbish', ['Poison']],
        ['Foongus', ['Grass', 'Poison']],
        ['Mareanie', ['Poison', 'Water']],
        ['Tangela', ['Grass']],
        ['Skiploom', ['Grass', 'Flying']],
      ],
    },
  ],

  closing: {
    file: '10-closing',
    headline: 'Is your major next?',
    sub: 'Drop your major in the comments and follow. Your team could be the next video.',
  },
};
