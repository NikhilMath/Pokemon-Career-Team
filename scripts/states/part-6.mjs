// US states Part 6, the last one: the ten states left, smallest by
// population going up: Iowa, Nevada, Oregon, Louisiana, Alabama, Minnesota,
// Colorado, Missouri, Maryland and Indiana. With it, all 50 have a team.
// Slides are written to slides/states-part-6/ and exported to
// export/states-part-6/. See part-1.mjs for how a state is laid out.

export default {
  title: 'Your state’s Pokémon team',

  // No states named here: people should swipe to find theirs.
  tiktok: {
    title: "Your state's Pokémon team, Part 6, the last one",
    description: `The last part: every state left, so all 50 states have a Pokémon team now. Is yours here? Swipe to find out.

Not in here? Yours is in Parts 1 to 5. What should I do next? Comment it and follow for the next series.`,
  },

  // Kyurem, the third of Unova's dragon trio after Reshiram (Part 4) and
  // Zekrom (Part 5), to finish the series.
  cover: {
    file: '01-cover',
    pokemon: 'Kyurem',
    lines: ['Your state’s', 'Pokémon team'],
    ask: 'The last ten states. Is yours here?',
  },

  // Under every state's team: there are no states left to ask for.
  cta: 'All 50 states are done. Follow for the next series.',

  states: [
    {
      file: '02-iowa',
      state: 'Iowa',
      nickname: 'The Hawkeye State',
      subtitle: 'Corn on the left. Corn on the right.',
      bg: '#D4A017', bg2: '#3A2A06',
      plate: { bg: '#FFFFFF', ink: '#1F3C88', accent: '#B8860B' },
      // Calyrex, the King of Bountiful Harvests, is the cornfields, Lechonk is the pigs (Iowa raises the most), Miltank is the State Fair's Butter Cow, Pidgeot is the Hawkeyes, Dusknoir is the ghost players walking out of the corn in Field of Dreams, and Dachsbun, a dog made of bread, is the State Fair corn dogs.
      team: [
        ['Calyrex', ['Psychic', 'Grass'], 'Cornfields'],
        ['Lechonk', ['Normal'], 'Most pigs in the US'],
        ['Miltank', ['Normal'], 'The Butter Cow'],
        ['Pidgeot', ['Normal', 'Flying'], 'Hawkeyes'],
        ['Dusknoir', ['Ghost'], 'Field of Dreams'],
        ['Dachsbun', ['Fairy'], 'State Fair corn dogs'],
      ],
    },
    {
      file: '03-nevada',
      state: 'Nevada',
      nickname: 'The Silver State',
      subtitle: 'What happens here ends up on your feed',
      bg: '#B0306A', bg2: '#2A0A1A',
      plate: { bg: '#FFFFFF', ink: '#14306E', accent: '#B0306A' },
      // Lugia, from Pokémon Silver, is the Silver State, Elgyem, the alien Pokémon, is Area 51, Chandelure is the Las Vegas lights, Ceruledge, a fire warrior, is Burning Man, Cacturne is the Mojave Desert, and Milotic is Lake Tahoe.
      team: [
        ['Lugia', ['Psychic', 'Flying'], 'The Silver State'],
        ['Elgyem', ['Psychic'], 'Area 51'],
        ['Chandelure', ['Ghost', 'Fire'], 'Las Vegas lights'],
        ['Ceruledge', ['Fire', 'Ghost'], 'Burning Man'],
        ['Cacturne', ['Grass', 'Dark'], 'Mojave Desert'],
        ['Milotic', ['Water'], 'Lake Tahoe'],
      ],
    },
    {
      file: '04-oregon',
      state: 'Oregon',
      nickname: 'The Beaver State',
      subtitle: 'Pumps nobody’s gas. Not even their own.',
      bg: '#1F5B3A', bg2: '#0A2014',
      plate: { bg: '#FFFFFF', ink: '#1F3C5A', accent: '#2D6A4F' },
      // Mesprit, a lake guardian, is Crater Lake, Bibarel is the beavers, Ursaluna is the Bigfoot sightings, Psyduck is the Oregon Ducks, Hitmonlee, the kicking Pokémon, is Nike, and Mudsdale is the wagons on the Oregon Trail.
      team: [
        ['Mesprit', ['Psychic'], 'Crater Lake'],
        ['Bibarel', ['Normal', 'Water'], 'Beavers'],
        ['Ursaluna', ['Ground', 'Normal'], 'Bigfoot sightings'],
        ['Psyduck', ['Water'], 'Oregon Ducks'],
        ['Hitmonlee', ['Fighting'], 'Nike'],
        ['Mudsdale', ['Ground'], 'Oregon Trail'],
      ],
    },
    {
      file: '05-louisiana',
      state: 'Louisiana',
      nickname: 'The Pelican State',
      subtitle: 'Puts hot sauce on the hot sauce',
      bg: '#5B2A86', bg2: '#1C0B2E',
      plate: { bg: '#FFFFFF', ink: '#1B3A6B', accent: '#B8860B' },
      // Kyogre, which brings huge storms, is hurricane season, Pelipper is the brown pelican (the state bird), Crawdaunt is the crawfish boils, Swampert is the bayou, Banette, a doll come to life, is New Orleans voodoo, and Ludicolo, which dances to music, is Mardi Gras.
      team: [
        ['Kyogre', ['Water'], 'Hurricane season'],
        ['Pelipper', ['Water', 'Flying'], 'Brown pelicans'],
        ['Crawdaunt', ['Water', 'Dark'], 'Crawfish boils'],
        ['Swampert', ['Water', 'Ground'], 'The bayou'],
        ['Banette', ['Ghost'], 'Voodoo dolls'],
        ['Ludicolo', ['Water', 'Grass'], 'Mardi Gras'],
      ],
    },
    {
      file: '06-alabama',
      state: 'Alabama',
      nickname: 'The Yellowhammer State',
      subtitle: 'Roll Tide works as hello, goodbye and amen',
      bg: '#9E1B32', bg2: '#2E0710',
      plate: { bg: '#FFFFFF', ink: '#1F3C88', accent: '#9E1B32' },
      // Celesteela, the rocket Pokémon, is Huntsville, the Rocket City, Donphan is Big Al, the Crimson Tide's elephant, Braviary is Auburn's War Eagle, Pikipek is the yellowhammer woodpecker (the state bird), Manaphy is Gulf Shores, and Lunatone is the Moon Pies thrown at Mobile's Mardi Gras (the first in the US).
      team: [
        ['Celesteela', ['Steel', 'Flying'], 'Rocket City'],
        ['Donphan', ['Ground'], 'Roll Tide'],
        ['Braviary', ['Normal', 'Flying'], 'War Eagle'],
        ['Pikipek', ['Normal', 'Flying'], 'Yellowhammers'],
        ['Manaphy', ['Water'], 'Gulf Shores'],
        ['Lunatone', ['Rock', 'Psychic'], 'Moon Pies'],
      ],
    },
    {
      file: '07-minnesota',
      state: 'Minnesota',
      nickname: 'The North Star State',
      subtitle: 'Says oh ya and means every word',
      bg: '#2B7A8C', bg2: '#0A2A30',
      plate: { bg: '#FFFFFF', ink: '#1E3A6B', accent: '#2B7A8C' },
      // Uxie, a lake guardian, is the 10,000 lakes, Cramorant is the loons (the state bird), Yanma is the mosquitoes, the unofficial state bird, Eiscue is ice fishing, Conkeldurr, which swings big logs, is Paul Bunyan, and Starmie is the North Star.
      team: [
        ['Uxie', ['Psychic'], '10,000 lakes'],
        ['Cramorant', ['Flying', 'Water'], 'Loons'],
        ['Yanma', ['Bug', 'Flying'], 'Mosquitoes'],
        ['Eiscue', ['Ice'], 'Ice fishing'],
        ['Conkeldurr', ['Fighting'], 'Paul Bunyan'],
        ['Starmie', ['Water', 'Psychic'], 'The North Star'],
      ],
    },
    {
      file: '08-colorado',
      state: 'Colorado',
      nickname: 'The Centennial State',
      subtitle: 'Mentions the altitude within five minutes',
      bg: '#4A86C5', bg2: '#14273D',
      plate: { bg: '#FFFFFF', ink: '#1F5C34', accent: '#1F5C34' },
      // Rayquaza, which lives high in the sky, is the Mile High City, Regirock is the fourteeners, Avalugg, shaped like a ski slope, is the ski resorts, Rapidash is the Broncos, Stantler is the elk, and Exploud is the concerts at Red Rocks.
      team: [
        ['Rayquaza', ['Dragon', 'Flying'], 'Mile High City'],
        ['Regirock', ['Rock'], 'Fourteeners'],
        ['Avalugg', ['Ice'], 'Ski slopes'],
        ['Rapidash', ['Fire'], 'Broncos'],
        ['Stantler', ['Normal'], 'Elk'],
        ['Exploud', ['Normal'], 'Red Rocks concerts'],
      ],
    },
    {
      file: '09-missouri',
      state: 'Missouri',
      nickname: 'The Show-Me State',
      subtitle: 'Says Missour-ah when it’s feeling fancy',
      bg: '#6E7681', bg2: '#1C2026',
      plate: { bg: '#FFFFFF', ink: '#1F3C88', accent: '#B22234' },
      // Registeel is the steel Gateway Arch, Torkoal, which puffs smoke, is Kansas City barbecue, Decidueye, the arrow Pokémon, is the Chiefs at Arrowhead, Lapras, which carries people across the water, is the riverboats, Golbat is the caves (Missouri has more than 7,000), and Vanillite is the ice cream cone, made famous at the 1904 St. Louis World's Fair.
      team: [
        ['Registeel', ['Steel'], 'Gateway Arch'],
        ['Torkoal', ['Fire'], 'KC barbecue'],
        ['Decidueye', ['Grass', 'Ghost'], 'Chiefs'],
        ['Lapras', ['Water', 'Ice'], 'Riverboats'],
        ['Golbat', ['Poison', 'Flying'], 'Over 7,000 caves'],
        ['Vanillite', ['Ice'], 'Ice cream cones'],
      ],
    },
    {
      file: '10-maryland',
      state: 'Maryland',
      nickname: 'The Old Line State',
      subtitle: 'Puts Old Bay on everything, even fruit',
      bg: '#C8462B', bg2: '#3A0F08',
      plate: { bg: '#FFFFFF', ink: '#111111', accent: '#C8462B' },
      // Jirachi, the wish-granting star, is the Star-Spangled Banner (written at Fort McHenry), Kingler is the blue crabs, Honchkrow is the Ravens, Oricorio is the Orioles, Dhelmise, the anchor Pokémon, is the Naval Academy, and Squirtle is the Terrapins.
      team: [
        ['Jirachi', ['Steel', 'Psychic'], 'Star-Spangled Banner'],
        ['Kingler', ['Water'], 'Blue crabs'],
        ['Honchkrow', ['Dark', 'Flying'], 'Ravens'],
        ['Oricorio', ['Fire', 'Flying'], 'Orioles'],
        ['Dhelmise', ['Ghost', 'Grass'], 'Naval Academy'],
        ['Squirtle', ['Water'], 'Terrapins'],
      ],
    },
    {
      file: '11-indiana',
      state: 'Indiana',
      nickname: 'The Hoosier State',
      subtitle: 'Nobody knows what a Hoosier is. Including Hoosiers.',
      bg: '#2F4AA0', bg2: '#0D1230',
      plate: { bg: '#FFFFFF', ink: '#1F2A5C', accent: '#B8860B' },
      // Regieleki, the fastest legendary, is the Indy 500, Hoopa is the hoops (basketball is everything here), Hitmonchan, the boxer, is the Fighting Irish, Ponyta is the Colts, Sandaconda is the Indiana Dunes, and Delibird, which carries presents, is the town of Santa Claus, Indiana.
      team: [
        ['Regieleki', ['Electric'], 'Indy 500'],
        ['Hoopa', ['Psychic', 'Ghost'], 'Hoosier hoops'],
        ['Hitmonchan', ['Fighting'], 'Fighting Irish'],
        ['Ponyta', ['Fire'], 'Colts'],
        ['Sandaconda', ['Ground'], 'Indiana Dunes'],
        ['Delibird', ['Ice', 'Flying'], 'Santa Claus, Indiana'],
      ],
    },
  ],

  closing: {
    file: '12-closing',
    headline: 'All 50 states, done',
    sub: 'Find yours in Parts 1 to 6. What should I do next? Comment it.',
  },
};
