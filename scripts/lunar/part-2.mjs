// Chinese zodiac Part 2: the other six animals, in the order drawn at
// random. Slides are written to slides/lunar-part-2/ and exported to
// export/lunar-part-2/. See part-1.mjs for how an animal is laid out.

export default {
  title: 'Your Chinese zodiac’s Pokémon team',

  tiktok: {
    title: "Your Chinese zodiac's Pokémon team, Part 2",
    hashtags: '#pokemon #chinesezodiac #lunarnewyear #pokemonteam #pokemontiktok #fyp',
    description: `The other six animals. Swipe to find your birth year. Every Pokémon has a reason it's on the team.

Born in January or early February? Your animal might be the year before, since the Lunar New Year starts later.

Comment your animal and follow for the next series.`,
  },

  // Ho-Oh, the phoenix: good fortune for the new year.
  cover: {
    file: '01-cover',
    pokemon: 'Ho-Oh',
    lines: ['Your Chinese zodiac’s', 'Pokémon team'],
    ask: 'Is your animal in this part?',
  },

  animals: [
    {
      file: '02-goat',
      animal: 'Goat',
      bg: '#65A30D', bg2: '#1A2E05', // meadow green
      // The Goat is gentle, calm and creative: Gogoat, Mareep and Dubwool are the goat and sheep, Shaymin the peaceful meadow mythical, Smeargle paints and Ampharos lights the way.
      team: [
        ['Gogoat', ['Grass'], 'Year of the Goat'],
        ['Mareep', ['Electric'], 'Year of the Sheep'],
        ['Shaymin', ['Grass'], 'Peaceful'],
        ['Dubwool', ['Normal'], 'Soft and calm'],
        ['Smeargle', ['Normal'], 'Creative'],
        ['Ampharos', ['Electric'], 'Lights the way'],
      ],
    },
    {
      file: '03-rooster',
      animal: 'Rooster',
      bg: '#E11D48', bg2: '#5A0A1E', // scarlet
      // The Rooster is confident, punctual and a little loud: Blaziken and Torchic are the chickens, Ho-Oh the phoenix, Chatot loud and proud, Oricorio dressed up and Fletchling up at sunrise.
      team: [
        ['Blaziken', ['Fire', 'Fighting'], 'Year of the Rooster'],
        ['Ho-Oh', ['Fire', 'Flying'], 'Phoenix'],
        ['Torchic', ['Fire'], 'Little chick'],
        ['Chatot', ['Normal', 'Flying'], 'Loud and proud'],
        ['Oricorio', ['Fire', 'Flying'], 'Dressed to impress'],
        ['Fletchling', ['Normal', 'Flying'], 'Up at sunrise'],
      ],
    },
    {
      file: '04-snake',
      animal: 'Snake',
      bg: '#7E22CE', bg2: '#2A0647', // purple
      // The Snake is wise, elegant and mysterious: Serperior is elegant, Milotic charming, Zygarde the ancient serpent legendary, Seviper has the venom and Sandaconda coils up.
      team: [
        ['Arbok', ['Poison'], 'Year of the Snake'],
        ['Zygarde', ['Dragon', 'Ground'], 'Ancient serpent'],
        ['Serperior', ['Grass'], 'Elegant'],
        ['Milotic', ['Water'], 'Charming'],
        ['Seviper', ['Poison'], 'Venom fangs'],
        ['Sandaconda', ['Ground'], 'Coiled up'],
      ],
    },
    {
      file: '05-tiger',
      animal: 'Tiger',
      bg: '#C2410C', bg2: '#3B0F04', // tiger orange
      // The Tiger is brave, bold and a leader: Raikou is the legendary tiger, Incineroar has the stripes, Pyroar leads the pride, Lucario is brave, Liepard hunts and Zangoose fears nothing.
      team: [
        ['Raikou', ['Electric'], 'Legendary tiger'],
        ['Incineroar', ['Fire', 'Dark'], 'Tiger stripes'],
        ['Pyroar', ['Fire', 'Normal'], 'Born leader'],
        ['Lucario', ['Fighting', 'Steel'], 'Brave'],
        ['Liepard', ['Dark'], 'Sneaky hunter'],
        ['Zangoose', ['Normal'], 'Fearless'],
      ],
    },
    {
      file: '06-monkey',
      animal: 'Monkey',
      bg: '#0891B2', bg2: '#0A2E3D', // teal
      // The Monkey is clever, playful and mischievous: Infernape is the Monkey King, Zarude the jungle mythical, Hoopa the mischief maker, Ambipom plays, Oranguru thinks and Rillaboom drums.
      team: [
        ['Infernape', ['Fire', 'Fighting'], 'Monkey King'],
        ['Zarude', ['Dark', 'Grass'], 'Jungle king'],
        ['Hoopa', ['Psychic', 'Ghost'], 'Mischief maker'],
        ['Ambipom', ['Normal'], 'Playful'],
        ['Oranguru', ['Normal', 'Psychic'], 'Clever'],
        ['Rillaboom', ['Grass'], 'Life of the party'],
      ],
    },
    {
      file: '07-rabbit',
      animal: 'Rabbit',
      bg: '#3B5BDB', bg2: '#0B1437', // moonlit blue
      // The Rabbit is gentle, kind and elegant, and in the legend a jade rabbit lives on the Moon: Cresselia is the moon, Lopunny elegant, Cinderace quick, Azumarill gentle, Diggersby digs.
      team: [
        ['Buneary', ['Normal'], 'Year of the Rabbit'],
        ['Cresselia', ['Psychic'], 'Rabbit on the Moon'],
        ['Lopunny', ['Normal'], 'Elegant'],
        ['Cinderace', ['Fire'], 'Quick on its feet'],
        ['Azumarill', ['Water', 'Fairy'], 'Gentle'],
        ['Diggersby', ['Normal', 'Ground'], 'Digs burrows'],
      ],
    },
  ],

  closing: {
    file: '08-closing',
    headline: 'All 12 animals done',
    sub: 'Which team was the best? Tell me in the comments.',
  },
};
