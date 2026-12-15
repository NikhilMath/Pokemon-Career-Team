// Hobbies Part 1: ten hobbies, a team of five for each. The slot called
// 'ace' below is shown on the slides as "Your buddy".
//
// A squad is not six equals. It is built around one Pokémon, the ace, on
// the big panel in the middle of the slide (the only one with a label).
// The other four are the rest of the squad: two cards above the ace, two
// below, all the same size and with no title.
//
// A team member is [name, [types], slot, reason]. The slot is 'ace' (one),
// 'legendary' (one: a real legendary or mythical, never the ace; it goes
// top right with an outline in the slide's color) or 'squad' (three: the
// first listed goes top left, the other two under the ace in order). The
// reason is a few words shown under the name: keep it to one line (about
// 26 letters; the ace's can run to three short lines).
//
// Each hobby has its own dark background (`bg`) and one bright color
// (`accent`), all ten different, and a `scene`: the picture drawn behind
// its lineup (the drawings are in scripts/templates/hobbies/scenes.mjs).
// The comment above each team says why its Pokémon were picked.
//
// Slides are written to slides/hobbies-part-1/ and exported to
// export/hobbies-part-1/. The design is scripts/templates/hobbies.mjs and
// slides/hobbies.css.

export default {
  title: 'Your hobby’s Pokémon team',

  // Made but not on TikTok yet. Remove this line once it is posted.
  unposted: true,

  // No hobbies named here: people should swipe to find theirs.
  tiktok: {
    title: 'Your Pokémon team based on your hobby, Part 1',
    description: `Every hobby gets a team of five: your buddy and the four that back it up. Is your hobby in here? Swipe to find your team.

Not in here? Comment your hobby. The next part comes from the comments, so follow to catch yours.`,
  },

  // The cover shows the idea (an ace and four blank spots around it) but
  // none of the Pokémon picked. Charizard is only the mascot and is on no team.
  cover: {
    file: '01-cover',
    bg: '#140B33',
    accent: '#3DFFA2',
    pokemon: 'Charizard',
    lines: ['Your Pokémon team', 'based on your', 'hobby'],
    hook: 'Your buddy and the four that back it up. Is your hobby in here?',
  },

  hobbies: [
    {
      file: '02-gaming',
      hobby: 'Gaming',
      scene: 'gaming',
      bg: '#140B33',
      accent: '#3DFFA2',
      // Greninja is the one everybody mains, Porygon is a Pokémon made of code, Mewtwo waits at the end of the game like a final boss, Snorlax has not left the chair all day, and Rotom lives inside machines.
      team: [
        ['Greninja', ['Water', 'Dark'], 'ace', 'Everybody’s main'],
        ['Porygon', ['Normal'], 'squad', 'Made of code'],
        ['Mewtwo', ['Psychic'], 'legendary', 'The final boss'],
        ['Snorlax', ['Normal'], 'squad', '12 hours, same chair'],
        ['Rotom', ['Electric', 'Ghost'], 'squad', 'Lives in the console'],
      ],
    },
    {
      file: '03-working-out',
      hobby: 'Working out',
      scene: 'working-out',
      bg: '#1C0F08',
      accent: '#FF8A1F',
      // Machamp has four arms to train, Timburr carries a wooden beam everywhere to build muscle, Regigigas has Slow Start so it needs a long warm-up, Hariyama is always bulking, and Miltank's milk is the protein shake.
      team: [
        ['Machamp', ['Fighting'], 'ace', 'Never skips arm day'],
        ['Timburr', ['Fighting'], 'squad', 'Lifts a log for now'],
        ['Regigigas', ['Normal'], 'legendary', 'Longest warm-up ever'],
        ['Hariyama', ['Fighting'], 'squad', 'Bulking all year'],
        ['Miltank', ['Normal'], 'squad', 'Makes the protein shakes'],
      ],
    },
    {
      file: '04-reading',
      hobby: 'Reading',
      scene: 'reading',
      bg: '#33101C',
      accent: '#F7DFA8',
      // Alakazam remembers everything it has ever seen, Rowlet is an owl and owls stay up all night, Uxie is the Being of Knowledge, Slowking is the wise one of its family, and Komala is asleep its whole life.
      team: [
        ['Alakazam', ['Psychic'], 'ace', 'Remembers every page'],
        ['Rowlet', ['Grass', 'Flying'], 'squad', 'Just one more chapter'],
        ['Uxie', ['Psychic'], 'legendary', 'Already knows the ending'],
        ['Slowking', ['Water', 'Psychic'], 'squad', 'Runs the book club'],
        ['Komala', ['Normal'], 'squad', 'Asleep by page two'],
      ],
    },
    {
      file: '05-cooking',
      hobby: 'Cooking',
      scene: 'cooking',
      bg: '#0C2527',
      accent: '#FF6A55',
      // Alcremie makes whipped cream, Fuecoco eats anything in front of it, Heatran lives in a volcano and is hot as an oven, Garganacl is made of salt and sprinkles it on things, and Appletun is an apple pie with legs.
      team: [
        ['Alcremie', ['Fairy'], 'ace', 'Dessert is handled'],
        ['Fuecoco', ['Fire'], 'squad', 'Taste tests everything'],
        ['Heatran', ['Fire', 'Steel'], 'legendary', 'Basically an oven'],
        ['Garganacl', ['Rock'], 'squad', 'Salts every dish'],
        ['Appletun', ['Grass', 'Dragon'], 'squad', 'Is literally a pie'],
      ],
    },
    {
      file: '06-hiking',
      hobby: 'Hiking',
      scene: 'hiking',
      bg: '#1B2110',
      accent: '#C8F03C',
      // Gogoat is a mountain goat people ride up steep paths, Rockruff is the dog that comes along, Zygarde watches over the ecosystem, Mudsdale can haul ten tons without tiring, and Bewear is the bear on the trail.
      team: [
        ['Gogoat', ['Grass'], 'ace', 'Born for steep trails'],
        ['Rockruff', ['Rock'], 'squad', 'The trail dog'],
        ['Zygarde', ['Dragon', 'Ground'], 'legendary', 'Leave no trace'],
        ['Mudsdale', ['Ground'], 'squad', 'Carries everyone’s pack'],
        ['Bewear', ['Normal', 'Fighting'], 'squad', 'Why you pack bear spray'],
      ],
    },
    {
      file: '07-fishing',
      hobby: 'Fishing',
      scene: 'fishing',
      bg: '#051C38',
      accent: '#39D5FF',
      // Wailord is the biggest catch there is, Magikarp is what every rod pulls up, Kyogre brings the rain wherever it goes, Slowpoke fishes by dangling its tail in the water all day, and Cramorant swallows whatever fish is nearby.
      team: [
        ['Wailord', ['Water'], 'ace', 'It was this big, I swear'],
        ['Magikarp', ['Water'], 'squad', 'All you ever catch'],
        ['Kyogre', ['Water'], 'legendary', 'Rains out the trip'],
        ['Slowpoke', ['Water', 'Psychic'], 'squad', 'Fishes with its tail'],
        ['Cramorant', ['Flying', 'Water'], 'squad', 'Swallows your catch'],
      ],
    },
    {
      file: '08-photography',
      hobby: 'Photography',
      scene: 'photography',
      bg: '#121214',
      accent: '#B99AFF',
      // Milotic is called the most beautiful Pokémon, Pikachu poses for everything, Mew is so rare that every photo of it is a blur, Ampharos has a light on its tail bright enough to be the flash, and Kecleon turns invisible in the background.
      team: [
        ['Milotic', ['Water'], 'ace', 'Has no bad angle'],
        ['Pikachu', ['Electric'], 'squad', 'Poses for every shot'],
        ['Mew', ['Psychic'], 'legendary', 'Blurry in every photo'],
        ['Ampharos', ['Electric'], 'squad', 'Brings the flash'],
        ['Kecleon', ['Normal'], 'squad', 'Invisible photobomber'],
      ],
    },
    {
      file: '09-gardening',
      hobby: 'Gardening',
      scene: 'gardening',
      bg: '#0D2B1C',
      accent: '#FF9CC2',
      // Venusaur carries the biggest flower around, Sunkern is a seed that has not sprouted yet, Shaymin turns bare ground into a field of flowers, Torterra has a whole garden growing on its back, and Diglett digs up whatever was just planted.
      team: [
        ['Venusaur', ['Grass', 'Poison'], 'ace', 'Biggest bloom on the block'],
        ['Sunkern', ['Grass'], 'squad', 'Just a seed for now'],
        ['Shaymin', ['Grass'], 'legendary', 'Turns dirt into meadow'],
        ['Torterra', ['Grass', 'Ground'], 'squad', 'A garden on its back'],
        ['Diglett', ['Ground'], 'squad', 'Digs up the tulips'],
      ],
    },
    {
      file: '10-drawing',
      hobby: 'Drawing',
      scene: 'drawing',
      bg: '#161C2E',
      accent: '#FFDD3C',
      // Smeargle paints with its own tail, Ditto copies whatever it looks at, Ho-Oh has feathers in seven colors, Octillery sprays ink, and Grafaiai paints patterns on trees and walls with its fingers.
      team: [
        ['Smeargle', ['Normal'], 'ace', 'Paints with its tail'],
        ['Ditto', ['Normal'], 'squad', 'Still tracing'],
        ['Ho-Oh', ['Fire', 'Flying'], 'legendary', 'Every color at once'],
        ['Octillery', ['Water'], 'squad', 'Never out of ink'],
        ['Grafaiai', ['Poison', 'Normal'], 'squad', 'Tags every wall'],
      ],
    },
    {
      file: '11-dancing',
      hobby: 'Dancing',
      scene: 'dancing',
      bg: '#2B0633',
      accent: '#FF4D94',
      // Oricorio has a different dance style on every island, Quaxly is always fixing its hair like it is in front of a mirror, Meloetta changes form to dance in the middle of a battle, Ludicolo cannot hear music without dancing, and Hitmontop spins on its head.
      team: [
        ['Oricorio', ['Fire', 'Flying'], 'ace', 'A style for every song'],
        ['Quaxly', ['Water'], 'squad', 'Practices in the mirror'],
        ['Meloetta', ['Normal', 'Psychic'], 'legendary', 'Dances mid-battle'],
        ['Ludicolo', ['Water', 'Grass'], 'squad', 'First on the dance floor'],
        ['Hitmontop', ['Fighting'], 'squad', 'Spins on its head'],
      ],
    },
  ],

  // The closing slide uses the cover's colors and mascot.
  closing: {
    file: '12-closing',
    headline: 'Who is on your team?',
    body: 'Comment your hobby and I will build its team next.',
    follow: 'Follow for Part 2',
  },
};
