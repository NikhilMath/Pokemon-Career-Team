// Clearer and Clearer, Part 1: one Pokémon, its outline getting clearer
// until the reveal. No team.
//
//   pokemon   the answer (its sprite is sprites/<slug>.png), and its types
//   level     Easy, Medium, Hard or Expert (sets the badge color)
//   color     the neon line color
//   points    the point count of each pass; more low counts = harder
//             (default 8, 16, 32, 64, 128, 512)
//   duration  video length in seconds (default 60)
export default {
  title: 'Guess the Pokémon: Hard',
  pokemon: 'Gengar',
  types: ['Ghost', 'Poison'],
  level: 'Hard',
  // Cyan, not purple: the color shouldn't hint at the type.
  color: '#3ad1ff',
  points: [4, 6, 8, 10, 12, 16, 20, 24, 32, 40, 48, 64, 96, 128, 256, 512],
  duration: 60,
  tiktok: {
    title: 'Guess the Pokémon from its outline',
    description: 'It gets clearer every few seconds, but slowly. Comment your guess before the reveal, and see how early you got it. Follow for the next one. #pokemon #guessthepokemon #pokemontrivia #whosthatpokemon',
  },
};
