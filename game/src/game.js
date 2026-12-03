// LETTER MARKET — game.js
// One clear job: the rules and the state. Screens, modes, the hand, selling
// words, the market tick after every sale, streaks, the clock and the end.
// No drawing and no browser in it: it returns plain event objects the caller
// turns into sound and pixels.

import { CONFIG, MODES } from './config.js';
import { createMarket, rollEvent, scoreWord, tickMarket } from './market.js';
import { canForm, createBag, drawHand, findWordFromHand, isWord } from './words.js';
import { hashSeed, mulberry32 } from './random.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_PAUSED = 'paused';
export const SCREEN_OVER = 'over';

/** Today's Daily Deal seed: same hand, same market for everyone, every day. */
export function dailySeedText(date) {
  const d = date || new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `daily-${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

let tileId = 0;

export function createGame(seed) {
  let rng = mulberry32(seed >>> 0);
  const state = {
    seed,
    mode: 'blitz',
    screen: SCREEN_TITLE,
    score: 0,
    streak: 0,
    bestStreak: 0,
    wordsSold: 0,
    attempts: 0,
    correct: 0,
    bestWord: '',
    bestWordValue: 0,
    sales: [],
    hand: [],
    built: [],
    market: createMarket(),
    event: null,
    swapsLeft: CONFIG.swapsPerWord,
    swapArmed: false,
    timeLeft: CONFIG.blitzSeconds,
    wordsLeft: Infinity,
    over: false,
    newBest: false,
    feedback: { kind: 'info', text: 'Tip: rare letters cost more — a Q at $10 beats an E at $1.' },
  };
  let bag = createBag(rng);

  /** Draw n fresh tile objects from the bag. */
  function deal(n) {
    return drawHand(rng, bag, n).map((letter) => ({ letter, used: false, id: tileId += 1 }));
  }

  /** Replace the RNG stream (Daily Deal: same seed for everyone, every day). */
  function reseed(seedText) {
    rng = mulberry32(hashSeed(seedText));
  }

  function reset(modeId) {
    const mode = MODES[modeId] || MODES.blitz;
    state.mode = mode.id;
    state.screen = SCREEN_PLAY;
    state.score = 0;
    state.streak = 0;
    state.bestStreak = 0;
    state.wordsSold = 0;
    state.attempts = 0;
    state.correct = 0;
    state.bestWord = '';
    state.bestWordValue = 0;
    state.sales = [];
    state.built = [];
    state.market = createMarket();
    state.event = null;
    state.swapsLeft = CONFIG.swapsPerWord;
    state.swapArmed = false;
    state.timeLeft = mode.seconds;
    state.wordsLeft = mode.words;
    state.over = false;
    state.newBest = false;
    bag = createBag(rng);
    state.hand = deal(CONFIG.handSize);
    state.feedback = { kind: 'info', text: `${mode.name}: ${mode.tagline}` };
  }

  function builtWord() {
    return state.built.map((tile) => tile.letter).join('');
  }

  /** Price preview of the word currently built (null when too short). */
  function preview() {
    const word = builtWord();
    if (word.length < CONFIG.minWordLength) return null;
    return scoreWord(word, state.market, state.streak + 1);
  }

  function pickTile(index) {
    if (state.screen !== SCREEN_PLAY || state.over) return null;
    const tile = state.hand[index];
    if (!tile || tile.used) return null;
    if (state.swapArmed) return swapTile(index);
    if (state.built.length >= CONFIG.maxWordLength) return null;
    tile.used = true;
    state.built.push(tile);
    return { type: 'placed', word: builtWord(), preview: preview() };
  }

  function unpickTile(index) {
    if (state.screen !== SCREEN_PLAY || state.over) return null;
    const tile = state.built[index];
    if (!tile) return null;
    state.built.splice(index, 1);
    tile.used = false;
    return { type: 'removed', word: builtWord(), preview: preview() };
  }

  function typeLetter(letter) {
    if (state.screen !== SCREEN_PLAY || state.over) return null;
    const index = state.hand.findIndex((tile) => !tile.used && tile.letter === letter);
    if (index === -1) return null;
    return pickTile(index);
  }

  function backspace() {
    if (state.built.length === 0) return null;
    return unpickTile(state.built.length - 1);
  }

  function clearBuilt() {
    if (state.screen !== SCREEN_PLAY || state.over) return null;
    for (const tile of state.built) tile.used = false;
    state.built = [];
    state.swapArmed = false;
    return { type: 'cleared' };
  }

  function submit() {
    if (state.screen !== SCREEN_PLAY || state.over) return null;
    const word = builtWord();
    state.attempts += 1;
    if (word.length < CONFIG.minWordLength) {
      state.feedback = { kind: 'bad', text: `Too short — words need at least ${CONFIG.minWordLength} letters.` };
      return { type: 'invalid', reason: 'short', word };
    }
    if (!canForm(word, state.hand.map((t) => t.letter))) {
      state.feedback = { kind: 'bad', text: 'Those tiles are not in your hand.' };
      return { type: 'invalid', reason: 'hand', word };
    }
    if (!isWord(word)) {
      state.streak = 0;
      state.feedback = { kind: 'bad', text: `"${word}" is not in the house dictionary — streak lost.` };
      return { type: 'invalid', reason: 'word', word };
    }
    const scored = scoreWord(word, state.market, state.streak + 1);
    state.score += scored.total;
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    state.wordsSold += 1;
    state.correct += 1;
    if (scored.total > state.bestWordValue) {
      state.bestWordValue = scored.total;
      state.bestWord = word;
    }
    state.sales.unshift({ word, value: scored.total, streak: state.streak });
    if (state.sales.length > 5) state.sales.length = 5;
    state.feedback = {
      kind: 'good',
      text: `SOLD! ${word} — $${scored.total} (base $${scored.base} × ${scored.lengthMult} length × ${scored.streakMult.toFixed(2)} streak)`,
    };
    // Used tiles leave; fresh tiles arrive; the market ticks; maybe an event fires.
    const used = new Set(state.built);
    state.hand = state.hand.filter((tile) => !used.has(tile));
    state.hand.push(...deal(used.size));
    state.built = [];
    state.swapsLeft = CONFIG.swapsPerWord;
    state.swapArmed = false;
    tickMarket(state.market, rng);
    state.event = rollEvent(state.market, rng);
    if (state.wordsLeft !== Infinity) state.wordsLeft -= 1;
    if (state.wordsLeft === 0) {
      finish();
      return { type: 'sold', word, scored, event: state.event, over: true };
    }
    return { type: 'sold', word, scored, event: state.event, over: false };
  }

  /** Arm (or disarm) swap mode: the next hand tile clicked is swapped out. */
  function armSwap() {
    if (state.screen !== SCREEN_PLAY || state.over) return null;
    if (state.swapsLeft <= 0) {
      state.feedback = { kind: 'bad', text: 'No swaps left — swaps refill after each sale.' };
      return { type: 'invalid', reason: 'swaps' };
    }
    state.swapArmed = !state.swapArmed;
    state.feedback = state.swapArmed
      ? { kind: 'info', text: 'Swap armed — click a tile in your hand to swap it.' }
      : { kind: 'info', text: 'Swap cancelled.' };
    return { type: 'swapArmed', armed: state.swapArmed };
  }

  function swapTile(index) {
    if (state.screen !== SCREEN_PLAY || state.over) return null;
    if (state.swapsLeft <= 0) {
      state.swapArmed = false;
      state.feedback = { kind: 'bad', text: 'No swaps left — swaps refill after each sale.' };
      return { type: 'invalid', reason: 'swaps' };
    }
    const tile = state.hand[index];
    if (!tile || tile.used) return null;
    state.swapsLeft -= 1;
    state.swapArmed = false;
    const fresh = deal(1)[0];
    state.hand[index] = fresh;
    state.feedback = { kind: 'info', text: `Swapped ${tile.letter} for ${fresh.letter}.` };
    return { type: 'swapped', from: tile.letter, to: fresh.letter };
  }

  function shuffleHand() {
    if (state.screen !== SCREEN_PLAY || state.over) return null;
    // Shuffle only the free tiles, keeping used ones where they are.
    const freeIdx = [];
    state.hand.forEach((tile, i) => { if (!tile.used) freeIdx.push(i); });
    const free = freeIdx.map((i) => state.hand[i]);
    for (let i = free.length - 1; i > 0; i -= 1) {
      const j = Math.floor(rng() * (i + 1));
      [free[i], free[j]] = [free[j], free[i]];
    }
    freeIdx.forEach((handIdx, k) => { state.hand[handIdx] = free[k]; });
    return { type: 'shuffled' };
  }

  /** Advance the clock; returns true the moment Blitz time runs out. */
  function tick(dt) {
    if (state.screen !== SCREEN_PLAY || state.over) return false;
    if (state.timeLeft === Infinity) return false;
    state.timeLeft = Math.max(0, state.timeLeft - dt);
    if (state.timeLeft <= 0) {
      finish();
      return true;
    }
    return false;
  }

  function finish() {
    state.over = true;
    state.screen = SCREEN_OVER;
    state.built = [];
  }

  function pause() {
    if (state.screen === SCREEN_PLAY) state.screen = SCREEN_PAUSED;
  }

  function resume() {
    if (state.screen === SCREEN_PAUSED) state.screen = SCREEN_PLAY;
  }

  function toTitle() {
    state.screen = SCREEN_TITLE;
    state.over = false;
  }

  /** The screenshot autopilot's helper: a word this hand can spell. */
  function hintWord() {
    return findWordFromHand(rng, state.hand.map((tile) => tile.letter));
  }

  return {
    state,
    reseed,
    reset,
    pickTile,
    unpickTile,
    typeLetter,
    backspace,
    clearBuilt,
    submit,
    armSwap,
    swapTile,
    shuffleHand,
    tick,
    finish,
    pause,
    resume,
    toTitle,
    hintWord,
    builtWord,
    preview,
    dailySeedText,
  };
}

/** A game whose RNG is seeded from text (used for the Daily Deal). */
export function createSeededGame(seedText) {
  return createGame(hashSeed(seedText));
}
