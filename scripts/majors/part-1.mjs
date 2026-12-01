// College majors Part 1: the four most common US bachelor's majors
// (NCES degree counts): Business, Nursing (health), Biology and Psychology.
// Part 2 has the next four.
// Slides are written to slides/majors-part-1/ and exported to
// export/majors-part-1/.

export default {
  // Posted. Frozen parts are never rebuilt or re-exported, so their slides
  // stay exactly as they went out, whatever changes in later parts.
  frozen: true,

  title: 'Your college major’s Pokémon team',

  // No majors named here: people should swipe to find theirs.
  tiktok: {
    title: "Your college major's Pokémon team, Part 1",
    hashtags: '#pokemon #collegemajor #college #studytok #pokemonteam #fyp',
    description: `Starting with the most common majors. Is yours in Part 1? Swipe to find out.

Drop your major in the comments and follow. Your team could be the next video.`,
  },

  // Oranguru, the sage Pokémon, as the professor.
  cover: {
    file: '01-cover',
    pokemon: 'Oranguru',
    bg: '#1D4ED8',
    lines: ['Your', 'college major’s', 'Pokémon team'],
    ask: 'Drop your major in the comments and follow. Your team could be the next video',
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
        ['Arceus', ['Normal']],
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
        ['Suicune', ['Water']],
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
    sub: 'Drop your major in the comments and follow. Your team could be the next video.',
  },
};
