// LETTER MARKET — stats.js
// One clear job: best scores and totals in localStorage (this browser only).

const BEST_PREFIX = 'letter-market.best.';
const TOTALS_KEY = 'letter-market.totals';

function read(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function write(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage can be off (private windows): bests then last this visit only.
  }
}

export function readBest(mode) {
  return read(BEST_PREFIX + mode, 0) || 0;
}

/** Save a best score; returns true when it is a new best for the mode. */
export function saveBest(mode, score) {
  const best = readBest(mode);
  if (score > best) {
    write(BEST_PREFIX + mode, score);
    return true;
  }
  return false;
}

export function readTotals() {
  return read(TOTALS_KEY, { games: 0, wordsSold: 0, earned: 0 });
}

export function saveTotals(totals) {
  write(TOTALS_KEY, totals);
}
