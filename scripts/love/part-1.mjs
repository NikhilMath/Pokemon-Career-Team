// Love Language Part 1 (the only part): all five love languages, a team
// of six for each, in a shuffled order.
//
// Every slide is a love letter. An item has `title` (its name on two
// lines), `sub` (the line under it: who this person is), `art` (which
// drawing lies on the letter: see ART in scripts/templates/love.mjs),
// `ask` (the line at the bottom) and its colors: `bg` is the desk the
// letter lies on (also the item's color on the site), `paper` the letter,
// `ink` the writing, `accent` the bright color and `stamp` the tint of the
// postage stamps.
//
// A team member is [name, [types], reason, legend?]. The reason is one
// sentence, 70 letters at most (three lines under the stamp). `true` as
// the fourth item marks the team's legendary or mythical, which gets the
// gold stamp.
//
// The design is scripts/templates/love.mjs and slides/love.css.

export default {
  title: 'Your love language’s Pokémon team',

  // Made but not on TikTok yet. Remove this line once it is posted.
  unposted: true,

  // The whole series is this one part.
  total: 1,

  tiktok: {
    title: 'Your Pokémon team based on your love language',
    description: `All five love languages, a team of six for each. Swipe to find yours, then send it to the person who needs the hint.

Comment yours and tag who should see this. Follow for the next team.`,
  },

  // Sylveon is only the cover's mascot and is on no team.
  cover: {
    file: '01-cover',
    pokemon: 'Sylveon',
    lead: ['Your Pokémon team', 'based on your'],
    big: ['love', 'language'],
    tag: 'All five in one part',
    hook: ['All five are in here.', 'Which one is yours?'],
    ask: 'Comment yours and tag who needs to see this. Follow for more teams.',
  },

  slides: [
    {
      file: '02-quality-time',
      name: 'Quality time',
      title: ['Quality', 'time'],
      sub: 'No plan needed. You just want them on the same couch.',
      art: 'time',
      bg: '#6B2E1F', paper: '#FFF1DC', ink: '#4A1D10', accent: '#E9742B', stamp: '#FFCF9C',
      ask: 'Tag your favorite person to do nothing with.',
      team: [
        ['Slowpoke', ['Water', 'Psychic'], 'Six hours of doing nothing together. Best day ever.'],
        ['Jirachi', ['Steel', 'Psychic'], 'Awake one week every thousand years. Spends it all with you.', true],
        ['Eevee', ['Normal'], 'Follows you from room to room just to be near you.'],
        ['Snorlax', ['Normal'], 'Fully believes a nap together counts as a date.'],
        ['Pikachu', ['Electric'], 'Skips the Poké Ball so it can walk next to you.'],
        ['Lapras', ['Water', 'Ice'], 'Long ride, nowhere to be, and you pick the music.'],
      ],
    },
    {
      file: '03-acts-of-service',
      name: 'Acts of service',
      title: ['Acts of', 'service'],
      sub: 'You fill their gas tank and never say a word about it.',
      art: 'service',
      bg: '#1D5646', paper: '#F0F7E2', ink: '#143A2E', accent: '#2E9B73', stamp: '#B9E3CB',
      ask: 'Tag the one who never mentions any of it.',
      team: [
        ['Chansey', ['Normal'], 'Shows up with soup the second you sneeze.'],
        ['Suicune', ['Water'], 'Purifies water. Refills the filter every single time.', true],
        ['Machamp', ['Fighting'], 'All the groceries in one trip so you carry nothing.'],
        ['Rotom', ['Electric', 'Ghost'], 'Fixed the wifi before you noticed it was down.'],
        ['Minccino', ['Normal'], 'Swept your whole place while you were at work.'],
        ['Indeedee', ['Psychic', 'Normal'], 'Knows your coffee order and has it waiting.'],
      ],
    },
    {
      file: '04-words-of-affirmation',
      name: 'Words of affirmation',
      title: ['Words of', 'affirmation'],
      sub: 'You are the “text me when you get home” person.',
      art: 'words',
      bg: '#22408C', paper: '#FFF7D2', ink: '#1A2A66', accent: '#E0A100', stamp: '#BCD2FF',
      ask: 'Tag the one who sends you whole paragraphs.',
      team: [
        ['Chatot', ['Normal', 'Flying'], 'Repeats back every nice thing you have ever said.'],
        ['Meloetta', ['Normal', 'Psychic'], 'One song from it can turn your whole day around.', true],
        ['Unown', ['Psychic'], 'Good morning texts, fully spelled out, every day.'],
        ['Jigglypuff', ['Normal', 'Fairy'], 'Sends a three minute voice memo instead of a text.'],
        ['Smeargle', ['Normal'], 'Leaves little notes on your bathroom mirror.'],
        ['Kricketune', ['Bug'], 'Made you a playlist. Every song is about you.'],
      ],
    },
    {
      file: '05-receiving-gifts',
      name: 'Receiving gifts',
      title: ['Receiving', 'gifts'],
      sub: 'You saw it, thought of them, and bought it on the spot.',
      art: 'gifts',
      bg: '#4A2A8A', paper: '#F5EDFF', ink: '#31186A', accent: '#8A5CF0', stamp: '#D8C6FF',
      ask: 'Tag your “saw this and thought of you” person.',
      team: [
        ['Delibird', ['Ice', 'Flying'], 'Has never once shown up empty handed.'],
        ['Diancie', ['Rock', 'Fairy'], 'Does not buy the diamond. Makes it by hand.', true],
        ['Comfey', ['Fairy'], 'Made you a flower lei for no reason at all.'],
        ['Meowth', ['Normal'], 'Brings you every shiny thing it finds.'],
        ['Alcremie', ['Fairy'], 'Shows up with dessert, decorated just for you.'],
        ['Luvdisc', ['Water'], 'The heart shaped one. Subtle was never the goal.'],
      ],
    },
    {
      file: '06-physical-touch',
      name: 'Physical touch',
      title: ['Physical', 'touch'],
      sub: 'You are holding their hand before the car is in drive.',
      art: 'touch',
      bg: '#9C2650', paper: '#FFE8EE', ink: '#6A1030', accent: '#F0507A', stamp: '#FFC0D0',
      ask: 'Tag the one who is basically a koala.',
      team: [
        ['Bewear', ['Normal', 'Fighting'], 'Gives the best hugs. Maybe a little too hard.'],
        ['Cosmog', ['Psychic'], 'Will not stay in the bag. Wants to be carried.', true],
        ['Wooloo', ['Normal'], 'A weighted blanket that follows you around.'],
        ['Ambipom', ['Normal'], 'Always holding your hand. Has two extra just in case.'],
        ['Komala', ['Normal'], 'Falls asleep on you and does not let go.'],
        ['Sprigatito', ['Grass'], 'In your lap the second you sit down.'],
      ],
    },
  ],

  closing: {
    file: '07-closing',
    kicker: 'One last thing,',
    headline: 'So which one are you?',
    sub: 'Comment your love language. Extra credit if you tag the person who needs to see this.',
    follow: 'Follow for the next team',
    ps: 'P.S. Send this to your person. They will know why.',
  },
};
