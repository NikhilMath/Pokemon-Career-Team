// Testing / Examples Part 3: the "matchup" format, a head-to-head instead
// of a list. Two sides each get a team of three, and the post settles which
// side wins with type advantage. The subject here is cat people against
// dog people.
//
// It is two slides between the cover and the closing slide:
//   02  the fight card: both sides, their three Pokémon and why each is there
//   03  the verdict: the three duels, the score and the winner
//
// A duel pairs the Pokémon in the same position on each side (first against
// first, and so on). `beats` names the two types that decide it, attacker
// first, and `winner` is the side that type belongs to: 'a' (the first
// side) or 'b'. The type logic has to be true in the games:
//   Dark beats Psychic    (and Psychic moves do nothing to Dark)
//   Fire beats Steel      (Lucario is Fighting and Steel, and neither of
//                          those is strong against Fire)
//   Fairy beats Dark      (and Fairy resists Dark)
//
// The cover, closing slide and caption never say which matchup is inside,
// so people swipe to find out. Slides are written to slides/examples-part-3/.

const cats = {
  name: 'Cat people',
  short: 'Cats',
  team: [
    ['Espeon', ['Psychic'], 'Naps in the sun'],
    ['Litten', ['Fire'], 'Zoomies at 3 a.m.'],
    ['Liepard', ['Dark'], 'Knocks your cup over'],
  ],
};

const dogs = {
  name: 'Dog people',
  short: 'Dogs',
  team: [
    ['Mightyena', ['Dark'], 'Barks at the door'],
    ['Lucario', ['Fighting', 'Steel'], 'Knows when you’re sad'],
    ['Granbull', ['Fairy'], 'Scary face, big softie'],
  ],
};

const sides = [cats, dogs];
const team = [...cats.team, ...dogs.team];

export default {
  // On the site, a part of this series is named after its format.
  title: 'Matchup',
  format: 'matchup',

  // No sides named here: the matchup is the surprise.
  tiktok: {
    title: 'Which side wins? Pokémon team showdown, Part 1',
    description: `Two sides, three Pokémon each, three duels. Type advantage decides the winner. Swipe to see who takes it.

Think the result is wrong? Comment the matchup you want next and follow for the next fight.`,
  },

  // Two blacked-out Pokémon that are on neither team, so the cover gives
  // nothing away. The marker says Part 1 (not this example's number) to
  // show what the first cover of a real series in this format looks like.
  cover: {
    file: '01-cover',
    partLabel: 'Part 1',
    bg: '#5B21D6',
    lines: ['Your side', 'Their side'],
    silhouettes: ['Charizard', 'Blastoise'],
    hook: 'Three duels. Type advantage picks the winner.',
  },

  slides: [
    {
      file: '02-fight-card',
      name: 'Cat people vs Dog people: the fight card',
      kind: 'card',
      bg: '#5B21D6',
      event: 'Main event',
      sides,
      team,
    },
    {
      file: '03-verdict',
      name: 'Cat people vs Dog people: the verdict',
      kind: 'verdict',
      bg: '#F0471A',
      sides,
      duels: [
        { beats: ['Dark', 'Psychic'], winner: 'b', why: 'Psychic moves do nothing to Dark.' },
        { beats: ['Fire', 'Steel'], winner: 'a', why: 'The kitten melts the armor.' },
        { beats: ['Fairy', 'Dark'], winner: 'b', why: 'Fairy shrugs off Dark, too.' },
      ],
      team,
    },
  ],

  closing: {
    file: '04-closing',
    headline: 'Who fights next?',
    ask: 'Comment your matchup',
    follow: 'Follow for the next fight',
  },
};
