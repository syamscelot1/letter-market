// LETTER MARKET — config.js
// One clear job: every tunable number of the game, in one place.

export const CONFIG = {
  handSize: 7,
  minWordLength: 3,
  maxWordLength: 7,
  // Length bonus: longer words pay more per letter.
  lengthBonus: { 3: 1, 4: 1.5, 5: 2, 6: 2.5, 7: 3 },
  // Streak multiplier: +0.25 per consecutive sold word, capped.
  streakStep: 0.25,
  streakCap: 2.5,
  // Market: prices walk by at most this much per tick, clamped to [minPrice, maxPrice].
  minPrice: 1,
  maxPrice: 10,
  tickStep: 1,
  // Chance an event fires after a sold word (0..1).
  eventChance: 0.3,
  // Event prices: BOOM sets a letter to max, CRASH sets one to min, RALLY lifts vowels.
  boomPrice: 10,
  crashPrice: 1,
  rallyLift: 2,
  // Modes.
  blitzSeconds: 90,
  portfolioWords: 10,
  dailyWords: 5,
  dailyTarget: 500,
  // One free tile swap per sold word keeps dead hands playable.
  swapsPerWord: 1,
  // Scrabble-style base prices: rare letters start expensive.
  basePrice: {
    A: 1, B: 3, C: 3, D: 2, E: 1, F: 4, G: 2, H: 4, I: 1, J: 8, K: 5, L: 1,
    M: 3, N: 1, O: 1, P: 3, Q: 10, R: 1, S: 1, T: 1, U: 1, V: 4, W: 4, X: 8,
    Y: 4, Z: 10,
  },
};

// English letter frequency for the tile bag (per 100 tiles, Scrabble-like).
export const BAG_FREQUENCY = {
  A: 9, B: 2, C: 2, D: 4, E: 12, F: 2, G: 3, H: 2, I: 9, J: 1, K: 1, L: 4,
  M: 2, N: 6, O: 8, P: 2, Q: 1, R: 6, S: 4, T: 6, U: 4, V: 2, W: 2, X: 1,
  Y: 2, Z: 1,
};

export const VOWELS = ['A', 'E', 'I', 'O', 'U'];

export const MODES = {
  blitz: { id: 'blitz', name: 'BLITZ 90', tagline: '90 seconds. Sell as many words as you can.', words: Infinity, seconds: 90 },
  portfolio: { id: 'portfolio', name: 'PORTFOLIO', tagline: '10 words. Build the richest portfolio.', words: 10, seconds: Infinity },
  daily: { id: 'daily', name: 'DAILY DEAL', tagline: 'Same hand, same market, everyone. 5 words. Beat $500.', words: 5, seconds: Infinity },
};
