// Cities Part 2: 10 mid-sized US cities (metro areas of about 400,000 to
// 1 million), in an order drawn at random: Chattanooga, Boise, Savannah,
// Madison, Reno, Des Moines, Lexington, Albuquerque, Portland (Maine) and
// Spokane. Same subway-map slides as Part 1.
// Slides are written to slides/cities-part-2/ and exported to
// export/cities-part-2/.
//
// Each city is its own subway line: `bg` is the line's color (also the lit
// state on the map). `map` is where the city's pin goes on the 1000x620 US
// map: get it from its longitude and latitude with
// scripts/tools/gen-city-map.mjs. `metro` is the metro area's population,
// rounded. Each team member is [name, types, why]: six per city, one per
// stop, and the why is a short sentence under its name.

export default {
  // Posted. Frozen parts are never rebuilt or re-exported, so their slides
  // stay exactly as they went out, whatever changes in later parts.
  frozen: true,

  title: 'Your city’s Pokémon team',

  // No cities named here: people should swipe to find theirs.
  tiktok: {
    title: "Your city's Pokémon team, Part 2",
    description: `Part 2 is all mid-sized cities. Is yours in here? Swipe to find out.

Not in here? Comment your city. The city in the most-liked comment gets into Part 3, so like the ones you want to see. Follow so you don't miss it.`,
  },

  // Latios, the jet-fast Pokémon, over the whole transit map.
  cover: {
    file: '01-cover',
    pokemon: 'Latios',
    lines: ['Your city’s', 'Pokémon', 'team'],
    ask: 'Mid-sized cities edition. Is yours in here?',
  },

  cities: [
    {
      file: '02-chattanooga',
      city: 'Chattanooga',
      state: 'Tennessee',
      nickname: 'Scenic City',
      metro: '580,000',
      subtitle: 'Has seen “See Rock City” on 400 barn roofs',
      map: [741.3, 377.1], // -85.309, 35.046
      bg: '#2F6B3A',
      team: [
        ['Regirock', ['Rock'], 'It lives up at Rock City.'],
        ['Regieleki', ['Electric'], 'For the city’s lightning-fast internet.'],
        ['Coalossal', ['Rock', 'Fire'], 'All aboard the Chattanooga Choo Choo.'],
        ['Clefairy', ['Fairy'], 'MoonPies are made right here.'],
        ['Whiscash', ['Water', 'Ground'], 'A big Tennessee River catfish.'],
        ['Gliscor', ['Ground', 'Flying'], 'It hang glides off Lookout Mountain.'],
      ],
    },
    {
      file: '03-boise',
      city: 'Boise',
      state: 'Idaho',
      nickname: 'City of Trees',
      metro: '830,000',
      subtitle: 'Will bring up the blue turf within 5 minutes',
      map: [224.5, 160.3], // -116.202, 43.615
      bg: '#0033A0',
      team: [
        ['Diancie', ['Rock', 'Fairy'], 'Idaho is the Gem State.'],
        ['Rapidash', ['Fire'], 'An orange bronco for the Broncos.'],
        ['Dugtrio', ['Ground'], 'It digs up Idaho potatoes.'],
        ['Torterra', ['Grass', 'Ground'], 'It’s the City of Trees.'],
        ['Lotad', ['Water', 'Grass'], 'It floats the Boise River all summer.'],
        ['Braviary', ['Normal', 'Flying'], 'From the World Center for Birds of Prey.'],
      ],
    },
    {
      file: '04-savannah',
      city: 'Savannah',
      state: 'Georgia',
      nickname: 'The Hostess City',
      metro: '420,000',
      subtitle: 'Walks downtown with a to-go cup, legally',
      map: [827.4, 432.8], // -81.099, 32.081
      bg: '#0E7C6B',
      team: [
        ['Giratina', ['Ghost', 'Dragon'], 'America’s most haunted city.'],
        ['Tangela', ['Grass'], 'Draped like the Spanish moss.'],
        ['Tirtouga', ['Water', 'Rock'], 'Sea turtles nest on Tybee Island.'],
        ['Corphish', ['Water'], 'Straight out of a Lowcountry boil.'],
        ['Ludicolo', ['Water', 'Grass'], 'It dances in the St. Patrick’s parade.'],
        ['Wailord', ['Water'], 'As big as the ships in the port.'],
      ],
    },
    {
      file: '05-madison',
      city: 'Madison',
      state: 'Wisconsin',
      nickname: 'Mad City',
      metro: '700,000',
      subtitle: 'Brings cheese curds to every protest',
      map: [654.7, 203.2], // -89.401, 43.073
      bg: '#C5050C',
      team: [
        ['Mesprit', ['Psychic'], 'It guards the lakes around the capitol.'],
        ['Flamigo', ['Flying', 'Fighting'], 'The plastic pink flamingo is the city bird.'],
        ['Spoink', ['Psychic'], 'It jumps around at Camp Randall.'],
        ['Linoone', ['Normal'], 'The closest thing to Bucky Badger.'],
        ['Alcremie', ['Fairy'], 'Frozen custard, a Madison classic.'],
        ['Eiscue', ['Ice'], 'It ice fishes on Lake Mendota.'],
      ],
    },
    {
      file: '06-reno',
      city: 'Reno',
      state: 'Nevada',
      nickname: 'Biggest Little City',
      metro: '500,000',
      subtitle: 'Says it’s nothing like Vegas, from inside a casino',
      map: [145, 236.1], // -119.814, 39.530
      bg: '#D6246E',
      team: [
        ['Suicune', ['Water'], 'It runs over Lake Tahoe up the road.'],
        ['Meowth', ['Normal'], 'It uses Pay Day on the slots.'],
        ['Gholdengo', ['Steel', 'Ghost'], 'Made of casino coins.'],
        ['Ponyta', ['Fire'], 'Wild mustangs roam the hills.'],
        ['Buizel', ['Water'], 'It paddles the Truckee River.'],
        ['Noivern', ['Flying', 'Dragon'], 'As loud as the Reno Air Races.'],
      ],
    },
    {
      file: '07-des-moines',
      city: 'Des Moines',
      state: 'Iowa',
      nickname: 'DSM',
      metro: '730,000',
      subtitle: 'Gets polled for president every four years',
      map: [587.3, 239.9], // -93.609, 41.587
      bg: '#D99A00',
      team: [
        ['Calyrex', ['Psychic', 'Grass'], 'The King of Bountiful Harvests, for corn country.'],
        ['Miltank', ['Normal'], 'The State Fair’s butter cow.'],
        ['Tepig', ['Fire'], 'A pork chop on a stick.'],
        ['Teddiursa', ['Normal'], 'A little cub for the Iowa Cubs.'],
        ['Rotom', ['Electric', 'Ghost'], 'It answers every poll call.'],
        ['Sunflora', ['Grass'], 'It grows in every field around town.'],
      ],
    },
    {
      file: '08-lexington',
      city: 'Lexington',
      state: 'Kentucky',
      nickname: 'Horse Capital',
      metro: '520,000',
      subtitle: 'Wears a giant hat to watch a 2 minute race',
      map: [747.6, 308.3], // -84.504, 38.041
      bg: '#1E4FB8',
      team: [
        ['Spectrier', ['Ghost'], 'It races at Keeneland.'],
        ['Rapidash', ['Fire'], 'A thoroughbred from the horse farms.'],
        ['Liepard', ['Dark'], 'A wildcat for the Kentucky Wildcats.'],
        ['Hatterene', ['Psychic', 'Fairy'], 'A giant hat, ready for the Derby.'],
        ['Skiddo', ['Grass'], 'It grazes on the bluegrass.'],
        ['Torchic', ['Fire'], 'It’s fried chicken country.'],
      ],
    },
    {
      file: '09-albuquerque',
      city: 'Albuquerque',
      state: 'New Mexico',
      nickname: 'Duke City',
      metro: '920,000',
      subtitle: 'Asks “red or green?” before you sit down',
      map: [354.8, 376.3], // -106.650, 35.084
      bg: '#E0661B',
      team: [
        ['Solgaleo', ['Psychic', 'Steel'], 'Over 300 days of sun a year.'],
        ['Drifblim', ['Ghost', 'Flying'], 'It flies in the Balloon Fiesta.'],
        ['Scovillain', ['Grass', 'Fire'], 'Red and green, like the chile.'],
        ['Cacturne', ['Grass', 'Dark'], 'A cactus from the high desert.'],
        ['Golett', ['Ground', 'Ghost'], 'Made of clay, like adobe.'],
        ['Sandile', ['Ground', 'Dark'], 'It suns itself on the mesa.'],
      ],
    },
    {
      file: '10-portland',
      city: 'Portland',
      state: 'Maine',
      nickname: 'The Forest City',
      metro: '560,000',
      subtitle: 'Gets asked “which Portland?” every week',
      map: [957.2, 138], // -70.255, 43.659
      bg: '#12355B',
      team: [
        ['Lugia', ['Psychic', 'Flying'], 'It guards the rocky coast.'],
        ['Ampharos', ['Electric'], 'It shines from Portland Head Light.'],
        ['Crawdaunt', ['Water', 'Dark'], 'A Maine lobster.'],
        ['Sawsbuck', ['Normal', 'Grass'], 'A deer for the Forest City.'],
        ['Wingull', ['Water', 'Flying'], 'It steals your fries on the pier.'],
        ['Seel', ['Water'], 'A pup for the Portland Sea Dogs.'],
      ],
    },
    {
      file: '11-spokane',
      city: 'Spokane',
      state: 'Washington',
      nickname: 'Lilac City',
      metro: '600,000',
      subtitle: 'Drives to Idaho for cheaper gas',
      map: [225.4, 67.9], // -117.426, 47.659
      bg: '#7B5EA7',
      team: [
        ['Celebi', ['Psychic', 'Grass'], 'Expo ’74 was the first green World’s Fair.'],
        ['Florges', ['Fairy'], 'It blooms for the Lilac Festival.'],
        ['Gogoat', ['Grass'], 'It eats trash like the Garbage Goat.'],
        ['Gyarados', ['Water', 'Flying'], 'It climbs Spokane Falls.'],
        ['Granbull', ['Fairy'], 'A bulldog for the Gonzaga Bulldogs.'],
        ['Dodrio', ['Normal', 'Flying'], 'It runs Bloomsday every May.'],
      ],
    },
  ],

  closing: {
    file: '12-closing',
    headline: 'Is your city next?',
    sub: 'Comment your city. The city in the most-liked comment makes Part 3, so like the ones you want to see.',
  },
};
