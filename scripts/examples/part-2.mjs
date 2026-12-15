// Testing / Examples Part 2: the "matchup" format, a head-to-head instead
// of a list. Two sides each get a team of three, and the post settles which
// side wins with type advantage. The subject here is an NFL rivalry: the
// Cowboys against the Eagles. Team names only, no logos.
//
// It is two slides between the cover and the closing slide:
//   02  the fight card: both sides, their three Pokémon and why each is there
//   03  the verdict: the three duels, the score and the winner
//
// A duel pairs the Pokémon in the same position on each side (first against
// first, and so on). `beats` names the two types that decide it, attacker
// first, and `winner` is the side that type belongs to: 'a' (the first
// side) or 'b'. The type logic has to be true in the games:
//   Water beats Fire       (Starmie against Talonflame, which is Fire and
//                           Flying; neither of those is strong against
//                           Water or Psychic)
//   Fighting beats Normal  (Hawlucha against Tauros)
//   Flying beats Grass     (Braviary against Cacturne, which is Grass and
//                           Dark; neither is strong against Normal or Flying)
//
// The cover, closing slide and caption never say which matchup is inside,
// so people swipe to find out. Slides are written to slides/examples-part-2/.

const cowboys = {
  name: 'Cowboys',
  short: 'Dallas',
  team: [
    ['Starmie', ['Water', 'Psychic'], 'The star on the helmet'],
    ['Tauros', ['Normal'], 'Charges like a linebacker'],
    ['Cacturne', ['Grass', 'Dark'], 'Tough as the Texas desert'],
  ],
};

const eagles = {
  name: 'Eagles',
  short: 'Philly',
  team: [
    ['Talonflame', ['Fire', 'Flying'], 'Fastest bird on the field'],
    ['Hawlucha', ['Fighting', 'Flying'], 'Hits like a Philly fan'],
    ['Braviary', ['Normal', 'Flying'], 'An actual eagle'],
  ],
};

const sides = [cowboys, eagles];
const team = [...cowboys.team, ...eagles.team];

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
      name: 'Cowboys vs Eagles: the fight card',
      kind: 'card',
      bg: '#5B21D6',
      event: 'Sunday night rivalry',
      sides,
      team,
    },
    {
      file: '03-verdict',
      name: 'Cowboys vs Eagles: the verdict',
      kind: 'verdict',
      bg: '#F0471A',
      sides,
      duels: [
        { beats: ['Water', 'Fire'], winner: 'a', why: 'The star puts the fire out.' },
        { beats: ['Fighting', 'Normal'], winner: 'b', why: 'One flying tackle and it’s over.' },
        { beats: ['Flying', 'Grass'], winner: 'b', why: 'The eagle picks the cactus apart.' },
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
