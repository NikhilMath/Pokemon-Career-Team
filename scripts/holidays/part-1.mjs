// Favorite Holiday Part 1: eight holidays, a team of six for each, in a
// shuffled order (not the order of the year).
//
// Every slide is a page of a wall calendar hanging in that holiday's own
// world: the scene behind it (`scene`, one of the drawings in
// scripts/templates/holidays/scenes.mjs), the page's paper, ink and marker
// colors (`paper`, `ink`, `accent`) and the torn-off date leaf pinned to
// its corner (`when`: the band on top, the big line, an optional small one).
// `bg` is the color the website uses for the holiday.
//
// A team member is [name, [types], reason]. The reason is the note written
// in that Pokémon's square: one specific, true thing about the holiday,
// about 45 letters at most (it wraps to three or four short lines). The
// team's legendary or mythical has 'star' as a fourth item: its square gets
// the gold star sticker.
//
// Slides are written to slides/holidays-part-1/. The design is
// scripts/templates/holidays.mjs and slides/holidays.css.

export default {
  title: 'Your favorite holiday’s Pokémon team',

  // Made but not on TikTok yet. Remove this line once it is posted.
  unposted: true,

  // No holidays named here: people should swipe to find theirs.
  tiktok: {
    title: 'Your Pokémon team based on your favorite holiday, Part 1',
    description: `Every holiday gets a team of six, and every pick has a reason written right on the calendar. Is your favorite in here? Swipe to find your team.

Not in here, or think a pick is wrong? Comment your favorite holiday and follow. It could be in Part 2.`,
  },

  // Dragonite is only the mascot and is on no team.
  cover: {
    file: '01-cover',
    pokemon: 'Dragonite',
    lines: ['Your Pokémon team', 'based on your favorite', 'holiday'],
    note: 'every holiday gets a team',
    hook: 'Is your favorite in here?',
    ask: 'Comment yours and follow. It could be in Part 2.',
  },

  slides: [
    {
      file: '02-fourth-of-july',
      name: 'Fourth of July',
      scene: 'july4',
      bg: '#1B3A8C',
      paper: '#F8F4EA',
      ink: '#14254F',
      accent: '#D8232F',
      when: ['JUL', '4'],
      // Braviary is modeled on the bald eagle, Blacephalon's head goes off like a firework, Volcanion is fire and water (the grill and the lake), Growlithe is a puppy and dogs hate fireworks, Squirtle is the kid jumping off the dock and Pikachu's sparks are the sparklers.
      team: [
        ['Braviary', ['Normal', 'Flying'], 'Basically a bald eagle'],
        ['Blacephalon', ['Fire', 'Ghost'], 'Its head is the grand finale'],
        ['Volcanion', ['Fire', 'Water'], 'Runs the grill at the lake and shares the tongs with no one', 'star'],
        ['Growlithe', ['Fire'], 'Under the bed until the fireworks stop'],
        ['Squirtle', ['Water'], 'Cannonball off the dock'],
        ['Pikachu', ['Electric'], 'Sparklers in the driveway'],
      ],
    },
    {
      file: '03-halloween',
      name: 'Halloween',
      scene: 'halloween',
      bg: '#F2700F',
      paper: '#1D1429',
      ink: '#FFE9C7',
      accent: '#FF8A1F',
      when: ['OCT', '31'],
      // Gourgeist is a pumpkin with a glowing face, Mimikyu wears a homemade Pikachu costume, Gengar hides in shadows to scare people, Darkrai gives people nightmares, Blissey is the generous one and Greedent hoards more food than it can carry.
      team: [
        ['Gourgeist', ['Ghost', 'Grass'], 'A jack-o’-lantern that carves itself'],
        ['Mimikyu', ['Ghost', 'Fairy'], 'Made its own costume and it shows'],
        ['Darkrai', ['Dark'], 'Why you sleep with the light on after the scary movie', 'star'],
        ['Gengar', ['Ghost', 'Poison'], 'Jumps out of the bushes at trick-or-treaters'],
        ['Blissey', ['Normal'], 'The one house with full-size candy bars'],
        ['Greedent', ['Normal'], 'Dumps the pillowcase out and trades for the good stuff'],
      ],
    },
    {
      file: '04-valentines-day',
      name: 'Valentine’s Day',
      scene: 'valentine',
      bg: '#E8315B',
      paper: '#FFF0F3',
      ink: '#7A1030',
      accent: '#E8315B',
      when: ['FEB', '14'],
      // Luvdisc is shaped like a heart, Enamorus is the Love-Hate Pokémon, Roserade has a bouquet for each hand, Slurpuff is the sweet tooth, Sylveon is covered in ribbons and Cubone is the Lonely Pokémon.
      team: [
        ['Luvdisc', ['Water'], 'Shaped like a heart, on purpose'],
        ['Roserade', ['Grass', 'Poison'], 'A bouquet in each hand, bought that morning'],
        ['Enamorus', ['Fairy', 'Flying'], 'The Love-Hate Pokémon. Depends on the year', 'star'],
        ['Slurpuff', ['Fairy'], 'Already ate the good ones out of the box'],
        ['Sylveon', ['Fairy'], 'Ties a ribbon on everything'],
        ['Cubone', ['Ground'], 'The Lonely Pokémon. Half-price candy on the 15th'],
      ],
    },
    {
      file: '05-thanksgiving',
      name: 'Thanksgiving',
      scene: 'thanksgiving',
      bg: '#C8541A',
      paper: '#FBF1DC',
      ink: '#4A2511',
      accent: '#C8541A',
      when: ['NOV', '4th', 'Thursday'],
      // Snorlax is the Pokémon the Leftovers item is known for, Slaking lies down all day, Calyrex is the King of Bountiful Harvests, Appletun is an apple pie, Exploud is the loudest voice in the room and Passimian plays a throwing and catching game in teams.
      team: [
        ['Snorlax', ['Normal'], 'The leftovers sandwich at midnight'],
        ['Appletun', ['Grass', 'Dragon'], 'The pie everyone saved room for'],
        ['Calyrex', ['Psychic', 'Grass'], 'King of Bountiful Harvests, so it hosts', 'star'],
        ['Slaking', ['Normal'], 'Asleep on the couch before the game ends'],
        ['Exploud', ['Normal'], 'The uncle who brings up politics'],
        ['Passimian', ['Fighting'], 'Backyard football before dinner'],
      ],
    },
    {
      file: '06-diwali',
      name: 'Diwali',
      scene: 'diwali',
      bg: '#F59E0B',
      paper: '#FFF3DA',
      ink: '#5E1048',
      accent: '#E8590C',
      when: ['OCT / NOV', '5', 'days of lights'],
      // Victini is the Victory Pokémon and Diwali celebrates light winning over darkness, Volcarona shone in place of the sun, Charmander's flame never goes out, Smeargle paints with its tail, Alcremie makes sweets and Comfey is a garland of flowers.
      team: [
        ['Charmander', ['Fire'], 'Keeps every diya lit all night'],
        ['Smeargle', ['Normal'], 'Draws the rangoli by the front door'],
        ['Victini', ['Psychic', 'Fire'], 'The Victory Pokémon, for light winning over darkness', 'star'],
        ['Alcremie', ['Fairy'], 'Shows up at every house with a box of sweets'],
        ['Comfey', ['Fairy'], 'A marigold garland for the doorway'],
        ['Volcarona', ['Bug', 'Fire'], 'Lights up the darkest night like the sun'],
      ],
    },
    {
      file: '07-new-years-eve',
      name: 'New Year’s Eve',
      scene: 'nye',
      bg: '#E9B949',
      paper: '#12162B',
      ink: '#F6E7B8',
      accent: '#F2C14E',
      when: ['DEC', '31'],
      // Dialga rules time, Electrode is a ball that goes off, Hoothoot keeps perfect time, Abra sleeps eighteen hours a day, Smoochum kisses everything and Machoke trains every day.
      team: [
        ['Electrode', ['Electric'], 'The ball that drops at midnight'],
        ['Abra', ['Psychic'], 'Swore it would stay up. Asleep by 10:30'],
        ['Dialga', ['Steel', 'Dragon'], 'Rules time itself, so it starts the countdown', 'star'],
        ['Hoothoot', ['Normal', 'Flying'], 'Never off by a second at midnight'],
        ['Smoochum', ['Ice', 'Psychic'], 'Looking for a midnight kiss'],
        ['Machoke', ['Fighting'], 'New gym membership. Good until about January 12'],
      ],
    },
    {
      file: '08-st-patricks-day',
      name: 'St. Patrick’s Day',
      scene: 'stpatrick',
      bg: '#1E9E4A',
      paper: '#F1F8E4',
      ink: '#0D4A2B',
      accent: '#E3A008',
      when: ['MAR', '17'],
      // Ho-Oh is the Rainbow Pokémon, Gimmighoul lives in a chest of gold coins, Celebi is small, green and almost never seen, Krabby pinches, Ludicolo dances whenever it hears music and Seviper is the snake of the legend.
      team: [
        ['Gimmighoul', ['Ghost'], 'Guards a chest of gold coins'],
        ['Krabby', ['Water'], 'Pinches you for not wearing green'],
        ['Ho-Oh', ['Fire', 'Flying'], 'The Rainbow Pokémon. Follow it to the gold', 'star'],
        ['Ludicolo', ['Water', 'Grass'], 'Dances the whole parade route'],
        ['Celebi', ['Psychic', 'Grass'], 'Small, green and gone the second you spot it', 'star'],
        ['Seviper', ['Poison'], 'Chased out of Ireland, says the legend'],
      ],
    },
    {
      file: '09-christmas',
      name: 'Christmas',
      scene: 'christmas',
      bg: '#C81E2D',
      paper: '#FFF9F0',
      ink: '#8A1220',
      accent: '#1E7A46',
      when: ['DEC', '25'],
      // Delibird carries presents in its tail, Stantler is the reindeer, Jirachi grants wishes, Abomasnow is an evergreen covered in snow, Ampharos has a light on its tail that can be seen from space and Pichu is the little kid.
      team: [
        ['Delibird', ['Ice', 'Flying'], 'Hands out presents from its sack all year'],
        ['Abomasnow', ['Grass', 'Ice'], 'A tree that comes with its own snow'],
        ['Jirachi', ['Steel', 'Psychic'], 'Grants wishes, so send it your list', 'star'],
        ['Stantler', ['Normal'], 'Pulls the sleigh'],
        ['Ampharos', ['Electric'], 'The house with so many lights you can see it from space'],
        ['Pichu', ['Electric'], 'Up at 5 am asking if it is time for presents'],
      ],
    },
  ],

  closing: {
    file: '10-closing',
    headline: 'Was your holiday in here?',
    sub: 'Comment your favorite holiday and follow. It could be in Part 2.',
  },
};
