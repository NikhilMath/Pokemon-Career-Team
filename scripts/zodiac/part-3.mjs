// Zodiac Part 3 (the last one): Sagittarius, Capricorn, Aquarius, Pisces.

export default {
  // Posted. Frozen parts are never rebuilt or re-exported, so their slides
  // stay exactly as they went out, whatever changes in later parts.
  frozen: true,

  title: 'Your zodiac sign’s Pokémon team',

  tiktok: {
    title: "Your zodiac sign's Pokémon team, Part 3",
    hashtags: '#pokemon #zodiac #zodiacsigns #astrology #pokemonteam #fyp',
    description: `Part 3 of 3: the last four signs. Find yours.

Sagittarius: Decidueye is the archer, Staraptor is booking another flight, and Ludicolo is the life of the party.

Capricorn: Kingambit climbed its way to the top, Lucario never skips training, and Aggron hasn't taken a day off.

Aquarius: Beheeyem might be an alien, no two Spinda are the same, and Iron Valiant came from the future.

Pisces: Lumineon is the fish, Cresselia brings sweet dreams, and Wishiwashi is tiny alone but a whole school with friends.

That's all 12 signs. Which one got the best team? Comment what I should do next and follow so you don't miss it.`,
  },

  // Lunala, the moon, to close out the series.
  cover: {
    file: '01-cover',
    pokemon: 'Lunala',
    bg: '#4C1D95',
    lines: ['Your', 'zodiac', 'sign’s', 'Pokémon', 'team'],
  },

  signs: [
    {
      file: '02-sagittarius',
      sign: 'Sagittarius',
      bg: '#7C3AED',
      traits: ['Adventurous', 'Funny', 'Restless'],
      team: [
        ['Decidueye', ['Grass', 'Ghost']],
        ['Rapidash', ['Fire']],
        ['Staraptor', ['Normal', 'Flying']],
        ['Ludicolo', ['Water', 'Grass']],
        ['Typhlosion', ['Fire']],
        ['Flygon', ['Ground', 'Dragon']],
      ],
    },
    {
      file: '03-capricorn',
      sign: 'Capricorn',
      bg: '#78350F',
      traits: ['Ambitious', 'Disciplined', 'Workaholic'],
      team: [
        ['Kingambit', ['Dark', 'Steel']],
        ['Tyranitar', ['Rock', 'Dark']],
        ['Lucario', ['Fighting', 'Steel']],
        ['Aggron', ['Steel', 'Rock']],
        ['Sawsbuck', ['Normal', 'Grass']],
        ['Bastiodon', ['Rock', 'Steel']],
      ],
    },
    {
      file: '04-aquarius',
      sign: 'Aquarius',
      bg: '#0284C7',
      traits: ['Quirky', 'Independent', 'Futuristic'],
      team: [
        ['Beheeyem', ['Psychic']],
        ['Spinda', ['Normal']],
        ['Iron Valiant', ['Fairy', 'Fighting']],
        ['Vaporeon', ['Water']],
        ['Castform', ['Normal']],
        ['Mr. Mime', ['Psychic', 'Fairy']],
      ],
    },
    {
      file: '05-pisces',
      sign: 'Pisces',
      bg: '#4F46E5',
      traits: ['Dreamy', 'Sensitive', 'Creative'],
      team: [
        ['Lumineon', ['Water']],
        ['Cresselia', ['Psychic']],
        ['Manaphy', ['Water']],
        ['Wishiwashi', ['Water']],
        ['Mantine', ['Water', 'Flying']],
        ['Frosmoth', ['Ice', 'Bug']],
      ],
    },
  ],

  closing: {
    file: '06-closing',
    bg: '#0B1026',
    sub: 'Which sign got the best team? Comment what series I should do next.',
  },
};
