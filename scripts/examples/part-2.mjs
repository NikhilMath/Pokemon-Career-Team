// Testing / Examples Part 2: the "ranked" format.
//
// A team with roles instead of six equals. Each slide is one kind of person
// (here: gamers, then gym rats) and their six Pokémon are a lineup, each
// with a job: your starter, your ace, the tank, the wildcard, your
// legendary, and the one that would betray you. The ace is the biggest and
// sits at the top, the starter and legendary come next, the tank and
// wildcard are smaller, and the traitor is the joke at the bottom, drawn
// as a crooked paper notice so it is clearly the odd one out.
//
// A team member is [name, [types], role, reason]. The role is one of
// starter, ace, tank, wildcard, legendary, traitor, and every slide needs
// one of each (the order here does not matter: the design places them by
// role). The reason is a few words and is shown under the name.
//
// Slides are written to slides/examples-part-2/. The design is
// scripts/templates/examples/ranked.mjs.

export default {
  // On the site, a part of this series is named after its format.
  title: 'Team with roles',
  format: 'ranked',

  // Nothing from the slides is named here: people should swipe.
  tiktok: {
    title: 'Your Pokémon squad based on what you are into, Part 1',
    description: `Six Pokémon, six roles: your starter, your ace, the tank, the wildcard, your legendary, and the one that would betray you. Swipe to see the squads.

What are you into? Comment it and I will build your squad in the next part. Follow so you do not miss it.`,
  },

  // The cover shows the six roles but none of the Pokémon picked for them.
  // Lucario is only the cover's mascot and is on no team.
  cover: {
    file: '01-cover',
    bg: '#140B33',
    accent: '#3DFFA2',
    pokemon: 'Lucario',
    lines: ['Your Pokémon', 'squad'],
    sub: 'Based on what you are into',
    hook: 'Six roles. One of them would betray you.',
  },

  slides: [
    {
      file: '02-gamers',
      name: 'Gamers',
      kicker: 'Your squad if you are a',
      heading: 'Gamer',
      bg: '#140B33',
      accent: '#3DFFA2',
      // Greninja is the one everybody mains, Porygon is a Pokémon made of code, Mewtwo waits at the end of the game like a final boss, Snorlax has not left the chair all day, Rotom lives inside machines, and Electrode blows itself up, which is a rage quit.
      team: [
        ['Greninja', ['Water', 'Dark'], 'ace', 'Everybody’s main'],
        ['Porygon', ['Normal'], 'starter', 'Made of code'],
        ['Mewtwo', ['Psychic'], 'legendary', 'The final boss'],
        ['Snorlax', ['Normal'], 'tank', '12 hours, same chair'],
        ['Rotom', ['Electric', 'Ghost'], 'wildcard', 'Lives in the console'],
        ['Electrode', ['Electric'], 'traitor', 'Rage quits mid-match'],
      ],
    },
    {
      file: '03-gym-rats',
      name: 'Gym rats',
      kicker: 'Your squad if you are a',
      heading: 'Gym rat',
      bg: '#1C0F08',
      accent: '#FF8A1F',
      // Machamp has four arms to train, Machop is where every Machamp starts, Regigigas has Slow Start so it needs a long warm-up, Hariyama is always bulking, Miltank's milk is the protein shake, and Slaking loafs around every other turn.
      team: [
        ['Machamp', ['Fighting'], 'ace', 'Never skips arm day'],
        ['Machop', ['Fighting'], 'starter', 'Just signed up'],
        ['Regigigas', ['Normal'], 'legendary', 'Long warm-up'],
        ['Hariyama', ['Fighting'], 'tank', 'Bulking all year'],
        ['Miltank', ['Normal'], 'wildcard', 'Protein shakes'],
        ['Slaking', ['Normal'], 'traitor', 'Skips every leg day'],
      ],
    },
  ],

  closing: {
    file: '04-closing',
    bg: '#140B33',
    accent: '#3DFFA2',
    headline: 'Who is on your squad?',
    body: 'Comment what you are into and I will build your squad next.',
    follow: 'Follow for Part 2',
    // The traitor from the first slide, back for one more joke.
    pokemon: 'Electrode',
    note: 'Still not sorry',
  },
};
