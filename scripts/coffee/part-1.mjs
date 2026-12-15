// Starbucks Order Part 1: ten orders, a team of six for each.
//
// Every slide is one order: its cup, drawn with its real colors, standing
// on a shelf with the order in marker on it, the order's name on the wall
// beside it, a handwritten note on what the order says about you, and the
// team on the chalk menu board hanging under the shelf.
//
// A team member is [name, [types], reason] and the team's one legendary or
// mythical adds 'special' as a fourth item: the board marks it "Today's
// special". The reason is chalked under the name: keep it under about 40
// letters so it takes two lines, three at most.
//
// An order has: `name` (its label on the site), `lines` (the name as it is
// split over lines on the wall), `drink` (which cup and counter props to
// draw, see scripts/templates/coffee/art.mjs), `mark` (the marker writing on
// the cup, one or two short lines), `says` (the note), `bg` (the wall color)
// and `accent` (the chalk color on the board).
//
// Slides are written to slides/coffee-part-1/. The design is
// scripts/templates/coffee.mjs and slides/coffee.css.

export default {
  title: 'Your Starbucks order’s Pokémon team',

  // Posted. Frozen parts are never rebuilt or re-exported, so their slides
  // stay exactly as they went out, whatever changes in later parts.
  frozen: true,

  // No orders named here: people should swipe to find theirs.
  tiktok: {
    title: 'Your Pokémon team based on your Starbucks order, Part 1',
    description: `Your order says a lot about you, so every order gets its own team of six. Is your order in here? Swipe to find your team.

Not in here? Comment your exact order. The next part comes from the comments, so follow to catch yours.`,
  },

  // Eevee is only the mascot, peeking out of the cup. It is on no team.
  cover: {
    file: '01-cover',
    pokemon: 'Eevee',
    kicker: 'Your Pokémon team based on your',
    lines: ['Starbucks', 'order'],
    // The note beside the title; | starts its second line.
    hook: 'Is your order|in here?',
    ask: 'Comment yours and follow. It could be in Part 2.',
  },

  slides: [
    {
      name: 'Iced caramel macchiato',
      file: '02-iced-caramel-macchiato',
      drink: 'macchiato',
      bg: '#A8641A',
      accent: '#FFC56B',
      lines: ['Iced caramel', 'macchiato'],
      mark: ['caramel', 'macch.'],
      says: 'You never stir it. The layers are the point.',
      team: [
        ['Furret', ['Normal'], 'Brown and cream stripes, never stirred'],
        ['Miltank', ['Normal'], 'Let’s be honest, it is mostly milk'],
        ['Teddiursa', ['Normal'], 'Licks the sweet stuff off its paws'],
        ['Persian', ['Normal'], 'Cream colored and a little bit fancy'],
        ['Raichu', ['Electric'], 'Caramel colored and buzzing'],
        ['Regice', ['Ice'], 'Made of solid ice. So is half your cup.', 'special'],
      ],
    },
    {
      name: 'Pink drink',
      file: '03-pink-drink',
      drink: 'pink',
      bg: '#C9457E',
      accent: '#FFB3D1',
      lines: ['Pink', 'drink'],
      mark: ['pink', 'drink'],
      says: 'You took a photo of it before the first sip.',
      team: [
        ['Sylveon', ['Fairy'], 'Pink, pretty and fully aware of it'],
        ['Jigglypuff', ['Normal', 'Fairy'], 'Round, pink and loves an audience'],
        ['Exeggutor', ['Grass', 'Psychic'], 'Where the coconut milk comes from'],
        ['Lurantis', ['Grass'], 'Always posed and ready for the photo'],
        ['Luvdisc', ['Water'], 'A pink heart, same as your likes'],
        ['Mew', ['Psychic'], 'Pink, rare, and everybody wants one', 'special'],
      ],
    },
    {
      name: 'Black coffee',
      file: '04-black-coffee',
      drink: 'black',
      bg: '#2E2622',
      accent: '#E8C9A0',
      lines: ['Black', 'coffee'],
      mark: ['black'],
      says: 'You ordered in four seconds and judged the line.',
      team: [
        ['Umbreon', ['Dark'], 'Black. No room. No extras.'],
        ['Snorlax', ['Normal'], 'You, before the first cup'],
        ['Noctowl', ['Normal', 'Flying'], 'Up all night, and fine with it'],
        ['Torkoal', ['Fire'], 'Runs on something dark and steaming'],
        ['Honchkrow', ['Dark', 'Flying'], 'The boss. Does not wait in lines.'],
        ['Darkrai', ['Dark'], 'Pitch black, and nobody sleeps after', 'special'],
      ],
    },
    {
      name: 'Pumpkin spice latte',
      file: '05-pumpkin-spice-latte',
      drink: 'psl',
      bg: '#B9501A',
      accent: '#FFB46B',
      lines: ['Pumpkin', 'spice latte'],
      mark: ['PSL'],
      says: 'You said “it’s basically fall” in August.',
      team: [
        ['Pumpkaboo', ['Ghost', 'Grass'], 'It is, in fact, a pumpkin'],
        ['Flareon', ['Fire'], 'Orange and made for sweater weather'],
        ['Wooloo', ['Normal'], 'Wears a knit sweater all year'],
        ['Litwick', ['Ghost', 'Fire'], 'The fall candle you already lit'],
        ['Skwovet', ['Normal'], 'Stocking up before it leaves the menu'],
        ['Ho-Oh', ['Fire', 'Flying'], 'Every fall color on one bird', 'special'],
      ],
    },
    {
      name: 'Iced matcha latte',
      file: '06-iced-matcha-latte',
      drink: 'matcha',
      bg: '#4F7435',
      accent: '#CFEA9A',
      lines: ['Iced matcha', 'latte'],
      mark: ['matcha', 'oat'],
      says: 'Someone told you it tastes like grass. You said “I know.”',
      team: [
        ['Bulbasaur', ['Grass', 'Poison'], 'Green, calm and everybody’s favorite'],
        ['Gogoat', ['Grass'], 'Eats grass all day. Now so do you.'],
        ['Medicham', ['Fighting', 'Psychic'], 'Yoga at seven, matcha at eight'],
        ['Lilligant', ['Grass'], 'Not one leaf out of place'],
        ['Whimsicott', ['Grass', 'Fairy'], 'Whisked until light and fluffy'],
        ['Celebi', ['Psychic', 'Grass'], 'Tiny, green and completely at peace', 'special'],
      ],
    },
    {
      name: 'Caramel Frappuccino',
      file: '07-caramel-frappuccino',
      drink: 'frapp',
      bg: '#1F6468',
      accent: '#FFD28A',
      lines: ['Caramel', 'Frappuccino'],
      mark: ['caramel', 'frapp'],
      says: 'It is a milkshake. You know it is a milkshake.',
      team: [
        ['Alcremie', ['Fairy'], 'Made of whipped cream, head to toe'],
        ['Vanilluxe', ['Ice'], 'An ice cream cone, which is what this is'],
        ['Munchlax', ['Normal'], 'Sweet tooth, zero shame'],
        ['Hitmontop', ['Fighting'], 'Spins as fast as the blender'],
        ['Pikachu', ['Electric'], 'Everybody’s first, and still a favorite'],
        ['Jirachi', ['Steel', 'Psychic'], 'Grants wishes. Yours was extra drizzle.', 'special'],
      ],
    },
    {
      name: 'Vanilla sweet cream cold brew',
      file: '08-vanilla-sweet-cream-cold-brew',
      drink: 'coldbrew',
      bg: '#22325A',
      accent: '#BFD4FF',
      lines: ['Vanilla sweet', 'cream cold brew'],
      mark: ['VSC', 'cold brew'],
      says: 'Laptop open by eight. You call this “a little treat.”',
      team: [
        ['Slowpoke', ['Water', 'Psychic'], 'Steeped slow. Twenty hours slow.'],
        ['Zebstrika', ['Electric'], 'Black and white and fully charged'],
        ['Metagross', ['Steel', 'Psychic'], 'Four brains, all of them on a deadline'],
        ['Absol', ['Dark'], 'Looks intense. Has a soft, sweet side.'],
        ['Dewgong', ['Water', 'Ice'], 'Cold, smooth, cream on top'],
        ['Zekrom', ['Dragon', 'Electric'], 'Dark, strong and pure electricity', 'special'],
      ],
    },
    {
      name: 'Iced chai latte',
      file: '09-iced-chai-latte',
      drink: 'chai',
      bg: '#8A3A2A',
      accent: '#FFC9A3',
      lines: ['Iced chai', 'latte'],
      mark: ['chai'],
      says: 'You “don’t really do coffee.” You say it every time.',
      team: [
        ['Polteageist', ['Ghost'], 'Tea, not coffee. There is a difference.'],
        ['Scovillain', ['Grass', 'Fire'], 'Here for the spice'],
        ['Cinccino', ['Normal'], 'Soft scarf, softer heart'],
        ['Vulpix', ['Fire'], 'Cinnamon colored and warm to hold'],
        ['Komala', ['Normal'], 'Never needed the caffeine anyway'],
        ['Entei', ['Fire'], 'Big, brown and warm all the way through', 'special'],
      ],
    },
    {
      name: 'Iced brown sugar oatmilk shaken espresso',
      file: '10-iced-brown-sugar-oatmilk-shaken-espresso',
      drink: 'shaken',
      bg: '#6B4630',
      accent: '#F3D2A2',
      lines: ['Iced brown sugar', 'oatmilk shaken', 'espresso'],
      mark: ['BSOSE'],
      says: 'You say the whole name. Every word. Every time.',
      team: [
        ['Machamp', ['Fighting'], 'Shakes it with all four arms'],
        ['Dudunsparce', ['Normal'], 'Its name keeps going too'],
        ['Lopunny', ['Normal'], 'Brown sugar with oat colored fluff'],
        ['Ninetales', ['Fire'], 'Blonde, like the espresso'],
        ['Dodrio', ['Normal', 'Flying'], 'Three heads, one for each shot'],
        ['Raikou', ['Electric'], 'The third shot kicking in', 'special'],
      ],
    },
    {
      name: 'A water and a cake pop',
      file: '11-a-water-and-a-cake-pop',
      drink: 'water',
      bg: '#2F7FB8',
      accent: '#FFC1DA',
      lines: ['Just a water', 'and a cake pop'],
      mark: ['water', ':)'],
      says: 'You came for the wifi and the vibes. Respect.',
      team: [
        ['Squirtle', ['Water'], 'Just the water, thanks'],
        ['Swirlix', ['Fairy'], 'A ball of sugar. So is the cake pop.'],
        ['Porygon', ['Normal'], 'Mostly here for the free wifi'],
        ['Meowth', ['Normal'], 'Holds on to every coin it has'],
        ['Togepi', ['Fairy'], 'Too little for caffeine'],
        ['Suicune', ['Water'], 'Makes any water crystal clear', 'special'],
      ],
    },
  ],

  closing: {
    file: '12-closing',
    headline: 'Didn’t see your order?',
    sub: 'Comment it and follow. It could be in Part 2.',
    // Chalked on the sign like a menu, each with a question mark for a price.
    menu: ['Your order', 'Your best friend’s order', 'Your mom’s order'],
  },
};
