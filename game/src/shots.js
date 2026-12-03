// LETTER MARKET — shots.js
// One clear job: the screenshot scenes behind ?shot=start|play|combo|end.
// Each one plays the real rules forward from a fresh game with a fixed seed,
// steered by a simple autopilot (sell the longest word the hand can spell),
// so every frame is what a short game really looks like and the same seed
// always gives the same frame.

import { CONFIG } from './config.js';
import { SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE } from './render.js';

/** Sell up to `count` words with the autopilot; stops when the hand is stuck. */
function autoSell(game, count) {
  let sold = 0;
  for (let i = 0; i < count; i += 1) {
    let word = game.hintWord();
    if (!word) {
      game.shuffleHand();
      word = game.hintWord();
    }
    if (!word) break;
    for (const ch of word) game.typeLetter(ch);
    const result = game.submit();
    if (result && result.type === 'sold') sold += 1;
    else break;
  }
  return sold;
}

/** Leave a word half-built (placed, not sold) so the frame shows the build. */
function stageBuiltWord(game) {
  let word = game.hintWord();
  if (!word) {
    game.shuffleHand();
    word = game.hintWord();
  }
  if (!word) return null;
  for (const ch of word) game.typeLetter(ch);
  return word;
}

/** Force a BOOM on a letter of the built word, for a dramatic frame. */
function forceBoom(game) {
  const built = game.builtWord();
  if (!built) return;
  const letter = built[built.length - 1];
  game.state.market.previous[letter] = game.state.market.prices[letter];
  game.state.market.prices[letter] = CONFIG.boomPrice;
  game.state.event = {
    type: 'boom',
    letter,
    text: `▲ BOOM! ${letter} rockets to $${CONFIG.boomPrice} — sell a word with ${letter} NOW!`,
  };
}

function stagePlay(game) {
  game.reset('blitz');
  autoSell(game, 2);
  stageBuiltWord(game);
  forceBoom(game);
  return { screen: SCREEN_PLAY };
}

function stageCombo(game) {
  game.reset('portfolio');
  autoSell(game, 4);
  stageBuiltWord(game);
  forceBoom(game);
  return { screen: SCREEN_PLAY };
}

function stageEnd(game) {
  game.reset('blitz');
  autoSell(game, 8);
  game.state.timeLeft = 0;
  game.finish();
  return { screen: SCREEN_OVER };
}

/**
 * Set `game` to the named scene (start, play, combo or end; any other name is
 * start) and return the screen to draw over it.
 */
export function stageShot(name, game) {
  if (name === 'play') return stagePlay(game);
  if (name === 'combo') return stageCombo(game);
  if (name === 'end') return stageEnd(game);
  game.reset('blitz');
  return { screen: SCREEN_TITLE };
}
