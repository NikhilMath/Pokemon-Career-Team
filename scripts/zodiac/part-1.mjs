// Zodiac Part 1: Aries, Taurus, Gemini, Cancer. Slides are written to
// slides/zodiac-part-1/ and exported to export/zodiac-part-1/. Dates,
// elements and constellations come from SIGNS in scripts/templates/zodiac.mjs.

export default {
  title: 'Your zodiac sign’s Pokémon team',

  // No signs named here: people should swipe to find theirs.
  tiktok: {
    title: "Your zodiac sign's Pokémon team, Part 1",
    description: `Your zodiac sign's Pokémon team, Part 1 of 3. Is your sign in this one? Swipe to find out.

Did your sign get the right team? Tell me in the comments. Not in this part? Follow so you don't miss Part 2.`,
  },

  // Jirachi, the wishing star. Its full-size artwork is fetched by `npm run sprites`.
  cover: {
    file: '01-cover',
    pokemon: 'Jirachi',
    bg: '#312E81',
    lines: ['Your', 'zodiac', 'sign’s', 'Pokémon', 'team'],
  },

  signs: [
    {
      file: '02-aries',
      sign: 'Aries',
      bg: '#DC2626',
      traits: ['Bold', 'Competitive', 'Impatient'],
      team: [
        ['Rampardos', ['Rock']],
        ['Infernape', ['Fire', 'Fighting']],
        ['Talonflame', ['Fire', 'Flying']],
        ['Scrafty', ['Dark', 'Fighting']],
        ['Charizard', ['Fire', 'Flying']],
        ['Mareep', ['Electric']],
      ],
    },
    {
      file: '03-taurus',
      sign: 'Taurus',
      bg: '#15803D',
      traits: ['Loyal', 'Stubborn', 'Always hungry'],
      team: [
        ['Bouffalant', ['Normal']],
        ['Torterra', ['Grass', 'Ground']],
        ['Munchlax', ['Normal']],
        ['Appletun', ['Grass', 'Dragon']],
        ['Rhyperior', ['Ground', 'Rock']],
        ['Gimmighoul', ['Ghost']],
      ],
    },
    {
      file: '04-gemini',
      sign: 'Gemini',
      bg: '#D97706',
      traits: ['Chatty', 'Curious', 'Two-sided'],
      team: [
        ['Plusle', ['Electric']],
        ['Minun', ['Electric']],
        ['Girafarig', ['Normal', 'Psychic']],
        ['Zoroark', ['Dark']],
        ['Noivern', ['Flying', 'Dragon']],
        ['Dodrio', ['Normal', 'Flying']],
      ],
    },
    {
      file: '05-cancer',
      sign: 'Cancer',
      bg: '#0E7490',
      traits: ['Caring', 'Moody', 'Homebody'],
      team: [
        ['Kingler', ['Water']],
        ['Clefable', ['Fairy']],
        ['Sobble', ['Water']],
        ['Lunatone', ['Rock', 'Psychic']],
        ['Dwebble', ['Bug', 'Rock']],
        ['Shuckle', ['Bug', 'Rock']],
      ],
    },
  ],

  // The headline names the next part's signs (or says it's all 12).
  closing: {
    file: '06-closing',
    bg: '#0B1026',
    sub: 'Did your sign get the right team? Tell me in the comments.',
  },
};
