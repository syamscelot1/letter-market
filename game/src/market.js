// LETTER MARKET — market.js
// One clear job: the letter stock market. Prices, ticks, events and scoring.
// A word's price is the sum of its letters' live prices, times a length bonus
// and the streak multiplier — so timing a sale is the game.

import { CONFIG, VOWELS } from './config.js';
import { pick } from './random.js';

export const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

/** Fresh market: every letter at its base price. */
export function createMarket() {
  const prices = {};
  const previous = {};
  for (const letter of LETTERS) {
    prices[letter] = CONFIG.basePrice[letter];
    previous[letter] = prices[letter];
  }
  return { prices, previous };
}

/** One market tick after a sale: most letters drift by one, within [1, 10]. */
export function tickMarket(market, rng) {
  for (const letter of LETTERS) {
    market.previous[letter] = market.prices[letter];
    if (rng() < 0.7) {
      const step = rng() < 0.5 ? -CONFIG.tickStep : CONFIG.tickStep;
      market.prices[letter] = Math.min(CONFIG.maxPrice, Math.max(CONFIG.minPrice, market.prices[letter] + step));
    }
  }
  return market;
}

/**
 * Maybe fire an event after a sale (BOOM / CRASH / RALLY). Returns the event
 * ({type, letter, text}) or null; the event's price change applies at once.
 */
export function rollEvent(market, rng) {
  if (rng() >= CONFIG.eventChance) return null;
  const roll = rng();
  if (roll < 0.4) {
    const letter = pick(rng, LETTERS);
    market.previous[letter] = market.prices[letter];
    market.prices[letter] = CONFIG.boomPrice;
    return { type: 'boom', letter, text: `▲ BOOM! ${letter} rockets to $${CONFIG.boomPrice} — sell a word with ${letter} NOW!` };
  }
  if (roll < 0.7) {
    const letter = pick(rng, LETTERS);
    market.previous[letter] = market.prices[letter];
    market.prices[letter] = CONFIG.crashPrice;
    return { type: 'crash', letter, text: `▼ CRASH! ${letter} sinks to $${CONFIG.crashPrice} — avoid ${letter} this round.` };
  }
  for (const vowel of VOWELS) {
    market.previous[vowel] = market.prices[vowel];
    market.prices[vowel] = Math.min(CONFIG.maxPrice, market.prices[vowel] + CONFIG.rallyLift);
  }
  return { type: 'rally', letter: null, text: `✚ RALLY! All vowels +$${CONFIG.rallyLift} — long vowel words pay big.` };
}

/** The live price of a word: the sum of its letters' prices. */
export function wordBaseValue(word, market) {
  let sum = 0;
  for (const letter of word) sum += market.prices[letter];
  return sum;
}

/** Full sale price: base x length bonus x streak multiplier, rounded. */
export function scoreWord(word, market, streak) {
  const base = wordBaseValue(word, market);
  const lengthMult = CONFIG.lengthBonus[word.length] || 1;
  const streakMult = Math.min(CONFIG.streakCap, 1 + CONFIG.streakStep * Math.max(0, streak - 1));
  return {
    base,
    lengthMult,
    streakMult,
    total: Math.round(base * lengthMult * streakMult),
  };
}
