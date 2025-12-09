// src/utils/pickRandomMovies.js
import { shuffle } from "./shuffle";

export function pickRandomMovies(all, count) {
  if (!Array.isArray(all)) return [];
  const shuffled = shuffle(all);
  return shuffled.slice(0, count);
}
