// LETTER MARKET — words.js
// One clear job: the dictionary and the tile bag. Validates words, draws hands,
// and finds playable words from a hand (used by the screenshot autopilot).

import { BAG_FREQUENCY, CONFIG, VOWELS } from './config.js';
import { WORDS_BY_LENGTH } from './words-data.js';
import { shuffle } from './random.js';

const WORD_SET = new Set();
const WORDS_LIST = [];
for (const list of Object.values(WORDS_BY_LENGTH)) {
  for (const word of list.split(/\s+/)) {
    if (!word) continue;
    const upper = word.toUpperCase();
    if (!WORD_SET.has(upper)) {
      WORD_SET.add(upper);
      WORDS_LIST.push(upper);
    }
  }
}

export const WORD_COUNT = WORD_SET.size;

/** True when the word is in the house dictionary (3-7 letters). */
export function isWord(word) {
  return word.length >= CONFIG.minWordLength && word.length <= CONFIG.maxWordLength && WORD_SET.has(word);
}

/** True when the hand's tiles can spell the word (each tile used once). */
export function canForm(word, hand) {
  const counts = {};
  for (const tile of hand) counts[tile] = (counts[tile] || 0) + 1;
  for (const letter of word) {
    if (!counts[letter]) return false;
    counts[letter] -= 1;
  }
  return true;
}

/** A random dictionary word the hand can spell, longest first; null when none. */
export function findWordFromHand(rng, hand) {
  const byLength = {};
  for (const word of WORDS_LIST) {
    if (word.length < CONFIG.minWordLength) continue;
    (byLength[word.length] = byLength[word.length] || []).push(word);
  }
  for (let len = CONFIG.maxWordLength; len >= CONFIG.minWordLength; len -= 1) {
    const candidates = shuffle(rng, byLength[len] || []).filter((word) => canForm(word, hand));
    if (candidates.length > 0) return candidates[0];
  }
  return null;
}

/** A fresh shuffled tile bag from the letter frequencies. */
export function createBag(rng) {
  const bag = [];
  for (const [letter, count] of Object.entries(BAG_FREQUENCY)) {
    for (let i = 0; i < count; i += 1) bag.push(letter);
  }
  return shuffle(rng, bag);
}

/** Draw n tiles, refilling the bag when it runs low; hands always hold 2+ vowels. */
export function drawHand(rng, bag, n) {
  const hand = [];
  while (hand.length < n) {
    if (bag.length === 0) bag.push(...createBag(rng));
    hand.push(bag.pop());
  }
  const vowels = hand.filter((letter) => VOWELS.includes(letter)).length;
  if (vowels < 2) {
    for (let i = 0; i < hand.length && hand.filter((l) => VOWELS.includes(l)).length < 2; i += 1) {
      if (VOWELS.includes(hand[i])) continue;
      hand[i] = VOWELS[Math.floor(rng() * VOWELS.length)];
    }
  }
  return hand;
}
