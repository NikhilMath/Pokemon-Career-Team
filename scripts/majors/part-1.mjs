// College majors Part 1: the four most common US bachelor's majors
// (NCES degree counts): Business, Nursing (health), Biology and Psychology.
// Later parts go down the list: Engineering and Computer Science are next.
// Slides are written to slides/majors-part-1/ and exported to
// export/majors-part-1/.

export default {
  title: 'Your college major’s Pokémon team',

  // No majors named here: people should swipe to find theirs.
  tiktok: {
    title: "Your college major's Pokémon team, Part 1",
    description: `Starting with the most common majors. Is yours in Part 1? Swipe to find out.

Drop your college degree in the comments and I'll make a video of what your team would be. Follow so you don't miss Part 2.`,
  },

  // Oranguru, the sage Pokémon, as the professor.
  cover: {
    file: '01-cover',
    pokemon: 'Oranguru',
    bg: '#1D4ED8',
    lines: ['Your', 'college major’s', 'Pokémon team'],
    ask: 'Drop your college degree below and I’ll make a video of what your team would be',
  },

  majors: [
    {
      file: '02-business',
      major: 'Business',
      subtitle: 'Firm handshake, quarter-zip, LinkedIn open',
      bg: '#1D4ED8', icon: 'briefcase',
      notes: ['Quarter-zips', 'Networking', 'Group projects'],
      team: [
        ['Empoleon', ['Water', 'Steel']],
        ['Persian', ['Normal']],
        ['Meowth', ['Normal']],
        ['Bisharp', ['Dark', 'Steel']],
        ['Cofagrigus', ['Ghost']],
        ['Mr. Rime', ['Ice', 'Psychic']],
      ],
    },
    {
      file: '03-nursing',
      major: 'Nursing',
      subtitle: 'Clinicals at 6 a.m., exams at 8',
      bg: '#DB2777', icon: 'medical',
      notes: ['Clinicals', 'Care plans', 'Iced coffee'],
      team: [
        ['Happiny', ['Normal']],
        ['Medicham', ['Fighting', 'Psychic']],
        ['Drowzee', ['Psychic']],
        ['Hatenna', ['Psychic']],
        ['Clefairy', ['Fairy']],
        ['Cottonee', ['Grass', 'Fairy']],
      ],
    },
    {
      file: '04-biology',
      major: 'Biology',
      subtitle: 'The mitochondria is the powerhouse of the cell',
      bg: '#16A34A', icon: 'dna',
      notes: ['Lab coats', 'Pre-med', 'Memorizing'],
      team: [
        ['Reuniclus', ['Psychic']],
        ['Parasect', ['Bug', 'Grass']],
        ['Deoxys', ['Psychic']],
        ['Bulbasaur', ['Grass', 'Poison']],
        ['Croagunk', ['Poison', 'Fighting']],
        ['Omastar', ['Rock', 'Water']],
      ],
    },
    {
      file: '05-psychology',
      major: 'Psychology',
      subtitle: 'No, I’m not analyzing you (I am)',
      bg: '#7C3AED', icon: 'brain',
      notes: ['Psych 101', 'Overthinking', 'Analyzing you'],
      team: [
        ['Mesprit', ['Psychic']],
        ['Malamar', ['Dark', 'Psychic']],
        ['Espeon', ['Psychic']],
        ['Psyduck', ['Water']],
        ['Darkrai', ['Dark']],
        ['Grumpig', ['Psychic']],
      ],
    },
  ],

  closing: {
    file: '06-closing',
    headline: 'Is your major next?',
    sub: 'Drop your college degree in the comments and I’ll make a video of what your team would be.',
  },
};
