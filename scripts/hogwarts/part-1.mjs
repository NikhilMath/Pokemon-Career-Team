// Hogwarts houses, Part 1 of 1: a Pokémon team for each of the four
// houses, Gryffindor, Slytherin, Hufflepuff and Ravenclaw, in that order.
// Slides are written to slides/hogwarts-part-1/ and exported to
// export/hogwarts-part-1/.
//
// Every slide is that house's common-room wall with the team hung on it as
// framed portraits (scripts/templates/hogwarts.mjs, slides/hogwarts.css).
// A house is { file, house, bg (its main colour), traits (three, shown as
// plaques under the name), team }. A team is six entries of
//   [name, [types], reason, legend?]
// where the reason is engraved on the nameplate under the portrait and the
// fourth item, true, marks the house legend: the one legendary or mythical
// Pokémon on the team, hung in the big frame. Rules for a team: exactly one
// legend, no two Pokémon from the same evolution line, and no Pokémon on
// more than one house's team. Picks follow the house's traits, not only
// its colours, with one nod to the house animal (lion, serpent, badger,
// raven).

export default {
  title: 'Your Hogwarts house’s Pokémon team',
  total: 1,
  frozen: true, // posted on TikTok 2026-12-14

  // No Pokémon named here: people should swipe to find their house's team.
  tiktok: {
    title: "Your Hogwarts house's Pokémon team",
    description: `Every Hogwarts house gets its own Pokémon team, with one legendary each. Swipe to find your house.

Comment your house and what series I should do next, and follow so you don't miss it.`,
  },

  // Delphox, the fox that carries a wand, under the shadow of a pointed hat.
  cover: {
    file: '01-cover',
    pokemon: 'Delphox',
    bg: '#1B1430',
    lines: ['Your Hogwarts house’s', 'Pokémon team'],
    seal: ['All', '4', 'houses'],
    ask: 'Which house are you?',
    hook: 'Swipe to find your team',
  },

  houses: [
    {
      file: '02-gryffindor',
      house: 'Gryffindor',
      bg: '#8E1220',
      traits: ['Brave', 'Daring', 'Chivalrous'],
      // Zacian is the hero who saved Galar, Pyroar is the house lion, Lucario only trusts the just, Sirfetch'd is a knight that duels fair, Arcanine is famous for courage and loyalty, and Braviary, the Valiant Pokémon, fights for its friends however hurt it is.
      team: [
        ['Zacian', ['Fairy'], 'The hero who saved a kingdom', true],
        ['Pyroar', ['Fire', 'Normal'], 'A lion that guards its pride'],
        ['Sirfetch’d', ['Fighting'], 'A true knight, duels fair'],
        ['Lucario', ['Fighting', 'Steel'], 'Loyal only to the just'],
        ['Arcanine', ['Fire'], 'Fearless and fiercely loyal'],
        ['Braviary', ['Normal', 'Flying'], 'Never abandons a friend'],
      ],
    },
    {
      file: '03-slytherin',
      house: 'Slytherin',
      bg: '#0F4A33',
      traits: ['Ambitious', 'Cunning', 'Resourceful'],
      // Mewtwo was made to be the strongest, Serperior is the house serpent and stops foes with a glare, Kingambit only evolves by beating rival leaders, Gyarados is the weak Magikarp that made it, Zoroark fools everyone with illusions, and Malamar is the strongest hypnotist, always plotting.
      team: [
        ['Mewtwo', ['Psychic'], 'Made to be the strongest of all', true],
        ['Serperior', ['Grass'], 'Royal serpent, wins with a glare'],
        ['Kingambit', ['Dark', 'Steel'], 'Beat every rival to rule'],
        ['Gyarados', ['Water', 'Flying'], 'Weak carp turned sea terror'],
        ['Zoroark', ['Dark'], 'Master of illusion and tricks'],
        ['Malamar', ['Dark', 'Psychic'], 'Hypnotist, always scheming'],
      ],
    },
    {
      file: '04-hufflepuff',
      house: 'Hufflepuff',
      bg: '#E9B21E',
      traits: ['Loyal', 'Patient', 'Hard-working'],
      // Shaymin is the Gratitude Pokémon, Blissey nurses anyone who is hurt, Stoutland rescues people from blizzards, Combee gathers honey for its hive all day, Shuckle waits in its shell while its berries turn to juice, and Linoone is the house badger, running dead straight at its goal.
      team: [
        ['Shaymin', ['Grass'], 'Blooms when it feels gratitude', true],
        ['Blissey', ['Normal'], 'Kindest heart, heals anyone'],
        ['Stoutland', ['Normal'], 'Loyal rescuer in any storm'],
        ['Combee', ['Bug', 'Flying'], 'Works all day for the hive'],
        ['Shuckle', ['Bug', 'Rock'], 'Patiently brews berry juice'],
        ['Linoone', ['Normal'], 'A badger that never swerves'],
      ],
    },
    {
      file: '05-ravenclaw',
      house: 'Ravenclaw',
      bg: '#16307A',
      traits: ['Wise', 'Witty', 'Creative'],
      // Uxie is the Being of Knowledge, Alakazam has an IQ of 5,000 and remembers everything, Corviknight is the house raven and a very clever one, Slowking has the intellect of a genius, Smeargle paints with its own tail, and Noctowl is the wise owl that tilts its head to think.
      team: [
        ['Uxie', ['Psychic'], 'The Being of Knowledge', true],
        ['Alakazam', ['Psychic'], 'IQ of 5,000, forgets nothing'],
        ['Corviknight', ['Flying', 'Steel'], 'A raven, and a clever one'],
        ['Slowking', ['Water', 'Psychic'], 'Genius-level problem solver'],
        ['Smeargle', ['Normal'], 'Creative, paints with its tail'],
        ['Noctowl', ['Normal', 'Flying'], 'Wise owl, thinks it through'],
      ],
    },
  ],

  closing: {
    file: '06-closing',
    headline: 'Which house are you?',
    sub: 'Comment your house and what series I should do next',
  },
};
