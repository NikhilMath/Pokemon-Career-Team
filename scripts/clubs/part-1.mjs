// Premier League club, Part 1 of 2: ten clubs, a line-up of six for each.
//
// The series is a fixed run of two parts, ten clubs each. Promotion and
// relegation change who is in the league every year, so the twenty are
// well-supported clubs that are safely thought of as Premier League clubs.
// Part 2 is meant to be: Chelsea, Manchester United, Tottenham Hotspur,
// Fulham, Brentford, Nottingham Forest, Wolves, Bournemouth, Sunderland
// and Leicester City.
//
// A team is listed in the order it lines up on the pitch: the striker
// (number 9), two midfielders (10 and 8), two defenders (5 and 4) and the
// keeper (1). A member is [name, [types], reason, 'c'?]. The reason shows
// under the name: keep it under about 55 letters. 'c' gives that Pokémon
// the captain's armband (use it for a legendary, one per team).
//
// Reasons are things supporters will recognise and that stay true:
// nicknames, grounds, songs (titles only, never the words), traditions and
// history. No current players, managers or results, and nothing unkind.
//
// A club also sets its kit (`kit`: the shirt drawn on every name plate),
// its scarf, the stand's dark color (`dark`), how the pitch is mown
// (`mow`), its nickname and something its supporters say (`chant`). `bg`
// is the club's color on the website. No crests or logos: names and
// colors only. The design is scripts/templates/clubs.mjs and slides/clubs.css.

export default {
  title: 'Your club’s Pokémon team',

  // Made but not on TikTok yet. Remove this line once it is posted.
  unposted: true,
  total: 2,

  // No clubs named here: people should swipe to find theirs.
  tiktok: {
    title: 'Your Pokémon team based on your club, Part 1',
    description: `Every Premier League club gets a starting six, lined up on the pitch with a reason for every pick. Is your club in here? Swipe to find your team.

Not in here, or did we get yours wrong? Comment your club and follow. It could be in Part 2.`,
  },

  // Cinderace is the football Pokémon and is on no team.
  cover: {
    file: '01-cover',
    pokemon: 'Cinderace',
    hook: 'Is your club in here?',
    ask: 'Comment your club and follow. It could be in Part 2.',
  },

  slides: [
    {
      file: '02-newcastle-united',
      name: 'Newcastle United',
      bg: '#241F20',
      nickname: 'The Magpies',
      chant: 'Howay the lads',
      kit: { pattern: 'stripes', c1: '#17181C', c2: '#FFFFFF', trim: '#17181C' },
      scarf: { bg: '#17181C', bar: '#FFFFFF', text: '#FFFFFF' },
      dark: '#0E0F12',
      mow: 'bands',
      // Zebstrika is already in the stripes, Zekrom and Reshiram are Pokémon Black and White, Murkrow is the nearest thing to a magpie and hoards shiny things, Machamp is the supporter with his shirt off in winter, and Coalossal is "coals to Newcastle".
      team: [
        ['Zebstrika', ['Electric'], 'Born in the black and white stripes.'],
        ['Zekrom', ['Dragon', 'Electric'], 'The black half of Pokémon Black and White.', 'c'],
        ['Reshiram', ['Dragon', 'Fire'], 'And the white half. The kit is complete.'],
        ['Murkrow', ['Dark', 'Flying'], 'Nearest thing to a magpie. Hoards shiny things.'],
        ['Machamp', ['Fighting'], 'Shirt off in the away end, even in January.'],
        ['Coalossal', ['Rock', 'Fire'], 'Coals to Newcastle. Somebody had to carry them.'],
      ],
    },
    {
      file: '03-everton',
      name: 'Everton',
      bg: '#003399',
      nickname: 'The Toffees',
      chant: 'Nil satis nisi optimum',
      kit: { pattern: 'plain', c1: '#003399', c2: '#FFFFFF', trim: '#FFFFFF' },
      scarf: { bg: '#003399', bar: '#FFFFFF', text: '#FFFFFF' },
      dark: '#06123A',
      mow: 'checks',
      // Slurpuff is a sweet for the Toffees, Alakazam is the brain of the "School of Science", Alcremie hands out sweets like the Toffee Lady, Lapras is the ferry across the Mersey, Arcanine is the police dog for the Z-Cars walk-out music, and Kyogre is royal blue and brings the rain.
      team: [
        ['Slurpuff', ['Fairy'], 'They are the Toffees. It is made of sweets.'],
        ['Alakazam', ['Psychic'], 'The School of Science needs a big brain.'],
        ['Alcremie', ['Fairy'], 'Hands out sweets like the Toffee Lady.'],
        ['Lapras', ['Water', 'Ice'], 'The ferry across the Mersey, in royal blue.'],
        ['Arcanine', ['Fire'], 'Walks out to Z-Cars. A police dog knows the tune.'],
        ['Kyogre', ['Water'], 'Royal blue and brings the rain. Merseyside suits it.', 'c'],
      ],
    },
    {
      file: '04-arsenal',
      name: 'Arsenal',
      bg: '#EF0107',
      nickname: 'The Gunners',
      chant: 'North London is red',
      kit: { pattern: 'sleeves', c1: '#E30613', c2: '#FFFFFF', trim: '#FFFFFF' },
      scarf: { bg: '#E30613', bar: '#FFFFFF', text: '#FFFFFF' },
      dark: '#3A0508',
      mow: 'columns',
      // Blastoise, Magmortar and Volcanion all carry cannons for the Gunners, Inteleon shoots from its fingertips, Gholdengo is the one-off gold trophy for the unbeaten Invincibles season of 2003-04, and Bastiodon is the back line behind "One-nil to the Arsenal".
      team: [
        ['Blastoise', ['Water'], 'Two cannons on its back. A Gunner on sight.'],
        ['Inteleon', ['Water'], 'Shoots from its fingertips. Proper Gunner.'],
        ['Magmortar', ['Fire'], 'Both arms are cannons. Signed at once.'],
        ['Gholdengo', ['Steel', 'Ghost'], 'Solid gold, like the Invincibles’ trophy.'],
        ['Volcanion', ['Fire', 'Water'], 'Bright red with cannons on its back.', 'c'],
        ['Bastiodon', ['Rock', 'Steel'], 'One-nil to the Arsenal. This wall did that.'],
      ],
    },
    {
      file: '05-brighton',
      name: 'Brighton',
      bg: '#0057B8',
      nickname: 'The Seagulls',
      chant: 'Sussex by the Sea',
      kit: { pattern: 'stripes', c1: '#0057B8', c2: '#FFFFFF', trim: '#0057B8' },
      scarf: { bg: '#0057B8', bar: '#FFFFFF', text: '#FFFFFF' },
      dark: '#06224A',
      mow: 'diagonal',
      // Wingull is the Seagull Pokémon, Palafin is for the club's old nickname (the Dolphins), Vanilluxe is an ice cream on the seafront, Geodude is a pebble off Brighton beach, Lugia is a legendary seabird in blue and white, and Cloyster is a seaside shell that shuts tight in goal.
      team: [
        ['Wingull', ['Water', 'Flying'], 'It is literally the Seagull Pokémon.'],
        ['Palafin', ['Water'], 'They were the Dolphins before the Seagulls.'],
        ['Vanilluxe', ['Ice'], 'Ice cream on the seafront. Mind the gulls.'],
        ['Geodude', ['Rock', 'Ground'], 'Brighton beach is all pebbles. Here is one.'],
        ['Lugia', ['Psychic', 'Flying'], 'A legendary seabird in blue and white.', 'c'],
        ['Cloyster', ['Water', 'Ice'], 'A seaside shell that clamps shut. Nothing gets in.'],
      ],
    },
    {
      file: '06-west-ham-united',
      name: 'West Ham United',
      bg: '#7A263A',
      nickname: 'The Hammers',
      chant: 'Come on you Irons',
      kit: { pattern: 'sleeves', c1: '#7A263A', c2: '#5BC2F0', trim: '#5BC2F0' },
      scarf: { bg: '#7A263A', bar: '#5BC2F0', text: '#FFFFFF' },
      dark: '#2B0C16',
      mow: 'bands',
      // Tinkaton carries a giant hammer, Azumarill and Kingler blow bubbles for "I'm Forever Blowing Bubbles" (and Kingler's move is Crabhammer), Aggron is iron for Thames Ironworks, Druddigon is claret and blue, and Victini is the supporters' favourite claim that West Ham won the 1966 World Cup.
      team: [
        ['Tinkaton', ['Fairy', 'Steel'], 'Carries a giant hammer. Signed on the spot.'],
        ['Azumarill', ['Water', 'Fairy'], 'Forever blowing bubbles. It never stops.'],
        ['Kingler', ['Water'], 'Its best move is called Crabhammer.'],
        ['Aggron', ['Steel', 'Rock'], 'Iron armour, for the old Thames Ironworks team.'],
        ['Druddigon', ['Dragon'], 'Claret head, blue body. Kit sorted.'],
        ['Victini', ['Psychic', 'Fire'], 'West Ham won the World Cup in 1966. Ask any Hammer.', 'c'],
      ],
    },
    {
      file: '07-liverpool',
      name: 'Liverpool',
      bg: '#C8102E',
      nickname: 'The Reds',
      chant: 'This is Anfield',
      kit: { pattern: 'pinstripes', c1: '#C8102E', c2: '#FFFFFF', trim: '#FFFFFF' },
      scarf: { bg: '#C8102E', bar: '#F6EB61', text: '#FFFFFF' },
      dark: '#36060E',
      mow: 'rings',
      // Ho-Oh rises from the ashes like the comeback in Istanbul in 2005, Cramorant is a cormorant like the Liver bird, Maushold is a family that never walks alone, Scizor is all red (Shankly's change in 1964), Exploud is the Kop, and Spinda is the wobbly legs that won shootouts in 1984 and 2005.
      team: [
        ['Ho-Oh', ['Fire', 'Flying'], 'Rises from the ashes. See Istanbul, 2005.', 'c'],
        ['Cramorant', ['Flying', 'Water'], 'The Liver bird is a cormorant. So is this.'],
        ['Maushold', ['Normal'], 'A family that never walks alone.'],
        ['Scizor', ['Bug', 'Steel'], 'All red, head to toe. Shankly wanted that.'],
        ['Exploud', ['Normal'], 'As loud as the Kop on a European night.'],
        ['Spinda', ['Normal'], 'Wobbly legs on the line win shootouts.'],
      ],
    },
    {
      file: '08-crystal-palace',
      name: 'Crystal Palace',
      bg: '#1B458F',
      nickname: 'The Eagles',
      chant: 'South London and proud',
      kit: { pattern: 'stripes', c1: '#1B458F', c2: '#C4122E', trim: '#FFFFFF' },
      scarf: { bg: '#1B458F', bar: '#C4122E', text: '#FFFFFF' },
      dark: '#0B1C3D',
      mow: 'checks',
      // Braviary is a red and blue eagle, Togekiss is "Glad All Over", Toxtricity is the noise from the Holmesdale End, Carbink is for the old nickname (the Glaziers), Diancie is a crystal princess who needs a palace, and Aegislash is the Royal Sword Pokémon with a shield, guarding it.
      team: [
        ['Braviary', ['Normal', 'Flying'], 'A red and blue eagle. That was easy.'],
        ['Togekiss', ['Fairy', 'Flying'], 'Glad all over, every single week.'],
        ['Toxtricity', ['Electric', 'Poison'], 'Makes a racket like the Holmesdale End.'],
        ['Carbink', ['Rock', 'Fairy'], 'They were the Glaziers once. Shiny runs deep.'],
        ['Diancie', ['Rock', 'Fairy'], 'A crystal princess. She needs a Palace.', 'c'],
        ['Aegislash', ['Steel', 'Ghost'], 'A royal shield to guard the Palace.'],
      ],
    },
    {
      file: '09-leeds-united',
      name: 'Leeds United',
      bg: '#1D428A',
      nickname: 'The Whites',
      chant: 'Marching on Together',
      chip: '#1D428A',
      kit: { pattern: 'plain', c1: '#FFFFFF', c2: '#1D428A', trim: '#FFCD00' },
      scarf: { bg: '#FFFFFF', bar: '#1D428A', text: '#1D428A' },
      dark: '#0C1B3D',
      mow: 'columns',
      // Arceus is all white with gold (Don Revie put Leeds in all white in the 1960s), Falinks is six marching on together, Lillipup is based on a Yorkshire terrier, Roserade is the white rose of Yorkshire, Muk is "Dirty Leeds" (which supporters sing themselves), and Polteageist is a Yorkshire brew.
      team: [
        ['Arceus', ['Normal'], 'All white with gold trim. Revie would approve.', 'c'],
        ['Falinks', ['Fighting'], 'Marching on together, all six of them.'],
        ['Lillipup', ['Normal'], 'Basically a Yorkshire terrier.'],
        ['Roserade', ['Grass', 'Poison'], 'Roses for the White Rose county.'],
        ['Muk', ['Poison'], 'Dirty Leeds, and proud of it.'],
        ['Polteageist', ['Ghost'], 'A proper Yorkshire brew, in goal.'],
      ],
    },
    {
      file: '10-manchester-city',
      name: 'Manchester City',
      bg: '#6CABDD',
      nickname: 'The Citizens',
      chant: 'Typical City',
      kit: { pattern: 'plain', c1: '#6CABDD', c2: '#FFFFFF', trim: '#1C2C5B' },
      scarf: { bg: '#6CABDD', bar: '#FFFFFF', text: '#1C2C5B' },
      dark: '#12233F',
      mow: 'diagonal',
      // Lunala is "Blue Moon", Tropius grows bananas for the inflatable banana craze of the late 1980s, Spoink never stops bouncing (the Poznan), Altaria is sky blue, Centiskorch is the centipede for the 100-point Centurions of 2017-18, and Slowpoke left it until 93:20 in 2012.
      team: [
        ['Lunala', ['Psychic', 'Ghost'], 'Blue Moon. They sing it every week.', 'c'],
        ['Tropius', ['Grass', 'Flying'], 'Grows bananas. Remember the inflatables?'],
        ['Spoink', ['Psychic'], 'Never stops bouncing. Born for the Poznan.'],
        ['Altaria', ['Dragon', 'Flying'], 'Sky blue from beak to tail.'],
        ['Centiskorch', ['Fire', 'Bug'], 'A centipede for the Centurions. 100 points.'],
        ['Slowpoke', ['Water', 'Psychic'], 'Leaves it late. 93 minutes 20 late.'],
      ],
    },
    {
      file: '11-aston-villa',
      name: 'Aston Villa',
      bg: '#670E36',
      nickname: 'The Villans',
      chant: 'Up the Villa',
      kit: { pattern: 'sleeves', c1: '#670E36', c2: '#95BFE5', trim: '#FEE505' },
      scarf: { bg: '#670E36', bar: '#95BFE5', text: '#FEE505' },
      dark: '#26051A',
      mow: 'rings',
      // Solgaleo and Pyroar are the lion on the shirt (and the Holte End's roar), Meowth is a villain for the Villans, Salamence is blue with claret wings, Nidoking is for the future king who supports Villa, and Relicanth is the old timer: Villa helped found the Football League in 1888.
      team: [
        ['Solgaleo', ['Psychic', 'Steel'], 'The lion on the shirt, gone legendary.', 'c'],
        ['Meowth', ['Normal'], 'They are the Villans. Here is a villain.'],
        ['Salamence', ['Dragon', 'Flying'], 'Blue with claret wings. Born in the colours.'],
        ['Nidoking', ['Poison', 'Ground'], 'Even the future king is a Villa fan.'],
        ['Relicanth', ['Water', 'Rock'], 'An old timer. Villa helped start the league in 1888.'],
        ['Pyroar', ['Fire', 'Normal'], 'Roars like the Holte End.'],
      ],
    },
  ],

  closing: {
    file: '12-closing',
    headline: 'Did we get your club right?',
    sub: 'Comment your club and follow. It could be in Part 2.',
  },
};
