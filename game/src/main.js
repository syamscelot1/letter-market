// LETTER MARKET — main.js
// Boot and the one loop: keyboard and pointer input, the Blitz clock, painting
// on change, best scores and the overlays. ?seed=N fixes the shuffle and the
// market. ?shot=start|play|combo|end (with &seed=N) stages that scene instead
// of running the loop and sets window.__shotReady for a screenshot.

import { MODES } from './config.js';
import { createGame, SCREEN_OVER, SCREEN_PAUSED, SCREEN_PLAY, SCREEN_TITLE, dailySeedText } from './game.js';
import { createRenderer } from './render.js';
import { createSound } from './sound.js';
import { readBest, readTotals, saveBest, saveTotals } from './stats.js';
import { stageShot } from './shots.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : Math.floor(Math.random() * 4294967296);

const game = createGame(seed);
const renderer = createRenderer();
const sound = createSound();
let best = readBest(game.state.mode);
let dirty = true;
let lastSecond = -1;

window.__game = game;
window.__renderer = renderer;

function paint() {
  renderer.paint(game, best);
  dirty = false;
}

function startMode(modeId) {
  if (modeId === 'daily') {
    // Same hand, same market for everyone today: reseed from the date.
    game.reseed(dailySeedText());
  }
  game.reset(modeId);
  best = readBest(modeId);
  document.getElementById('titleOverlay').classList.add('hidden');
  document.getElementById('titleResumeBtn').classList.add('hidden');
  renderer.announce(`${MODES[modeId].name}. ${MODES[modeId].tagline}`);
  dirty = true;
  paint();
}

function endGame() {
  const mode = game.state.mode;
  const isNewBest = saveBest(mode, game.state.score);
  game.state.newBest = isNewBest;
  best = readBest(mode);
  const totals = readTotals();
  totals.games += 1;
  totals.wordsSold += game.state.wordsSold;
  totals.earned += game.state.score;
  saveTotals(totals);
  renderer.showOver(game.state, best, isNewBest);
  renderer.announce(`Game over. Score $${game.state.score}.`);
  if (isNewBest) sound.fanfare();
  dirty = true;
  paint();
}

function react(result) {
  if (!result) return;
  if (result.type === 'placed') sound.place();
  else if (result.type === 'removed') sound.remove();
  else if (result.type === 'sold') {
    sound.sell();
    if (result.event) sound.event();
    if (result.over) endGame();
  } else if (result.type === 'invalid') {
    sound.error();
    renderer.shakeBuilt();
  } else if (result.type === 'swapped' || result.type === 'shuffled' || result.type === 'swapArmed') sound.click();
  dirty = true;
  paint();
}

function bindButtons() {
  const on = (id, fn) => document.getElementById(id).addEventListener('click', fn);
  on('sellBtn', () => react(game.submit()));
  on('clearBtn', () => react(game.clearBuilt()));
  on('swapBtn', () => react(game.armSwap()));
  on('shuffleBtn', () => react(game.shuffleHand()));
  on('soundBtn', (event) => {
    const muted = sound.toggleMuted();
    event.currentTarget.textContent = muted ? '🔇 Sound off' : '🔊 Sound on';
  });
  on('helpBtn', () => {
    // Pause the run (if one is going) and show the how-to-play sheet;
    // "Back to your game" returns to it.
    if (game.state.screen === SCREEN_PLAY) game.pause();
    if (game.state.screen === SCREEN_PAUSED) {
      document.getElementById('titleResumeBtn').classList.remove('hidden');
    }
    document.getElementById('titleOverlay').classList.remove('hidden');
    document.getElementById('pauseOverlay').classList.add('hidden');
  });
  on('titleResumeBtn', () => {
    document.getElementById('titleOverlay').classList.add('hidden');
    game.resume();
    renderer.hidePause();
    dirty = true;
    paint();
  });
  on('menuBtn', () => {
    game.toTitle();
    renderer.showTitle();
    dirty = true;
    paint();
  });
  on('againBtn', () => startMode(game.state.mode));
  on('overMenuBtn', () => {
    game.toTitle();
    renderer.showTitle();
    dirty = true;
    paint();
  });
  on('resumeBtn', () => {
    game.resume();
    renderer.hidePause();
    dirty = true;
    paint();
  });
  document.querySelectorAll('.modeBtn').forEach((button) => {
    button.addEventListener('click', () => startMode(button.dataset.mode));
  });
  // Tiles: click a hand tile to place it, a built tile to take it back.
  document.getElementById('hand').addEventListener('click', (event) => {
    const tile = event.target.closest('.tile');
    if (!tile) return;
    react(game.pickTile(Number(tile.dataset.index)));
  });
  document.getElementById('built').addEventListener('click', (event) => {
    const tile = event.target.closest('.tile');
    if (!tile) return;
    react(game.unpickTile(Number(tile.dataset.index)));
  });
}

function bindKeys() {
  window.addEventListener('keydown', (event) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    const screen = game.state.screen;
    if (event.code === 'Escape') {
      // Escape is the pause key: P and R are letters, so they must keep typing.
      if (screen === SCREEN_PLAY) {
        game.pause();
        renderer.showPause();
      } else if (screen === SCREEN_PAUSED) {
        game.resume();
        renderer.hidePause();
      }
      dirty = true;
      paint();
      return;
    }
    if (event.code === 'KeyR') {
      if (screen === SCREEN_OVER || screen === SCREEN_PAUSED) {
        renderer.hidePause();
        startMode(game.state.mode);
      } else if (screen === SCREEN_PLAY) {
        react(game.typeLetter('R'));
      }
      return;
    }
    if (screen === SCREEN_TITLE) {
      if (event.code === 'Enter' || event.code === 'Space') {
        event.preventDefault();
        startMode('blitz');
      }
      return;
    }
    if (screen === SCREEN_OVER) {
      if (event.code === 'Enter' || event.code === 'Space') {
        event.preventDefault();
        startMode(game.state.mode);
      }
      return;
    }
    if (screen !== SCREEN_PLAY) return;
    if (event.code === 'Enter') {
      event.preventDefault();
      react(game.submit());
    } else if (event.code === 'Backspace') {
      event.preventDefault();
      react(game.backspace());
    } else if (event.code === 'Escape') {
      react(game.clearBuilt());
    } else if (/^Key[A-Z]$/.test(event.code)) {
      react(game.typeLetter(event.code.slice(3)));
    }
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && game.state.screen === SCREEN_PLAY) {
      game.pause();
      renderer.showPause();
      dirty = true;
      paint();
    }
  });
}

function runShot(name) {
  const scene = stageShot(name, game);
  best = readBest(game.state.mode);
  if (scene.screen === SCREEN_TITLE) renderer.showTitle();
  else if (scene.screen === SCREEN_OVER) renderer.showOver(game.state, Math.max(best, game.state.score), false);
  else {
    document.getElementById('titleOverlay').classList.add('hidden');
    document.getElementById('overOverlay').classList.add('hidden');
  }
  let painted = 0;
  function paintShot() {
    renderer.paint(game, Math.max(best, game.state.score));
    painted += 1;
    if (painted < 2) requestAnimationFrame(paintShot);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paintShot);
}

function runGame() {
  bindButtons();
  bindKeys();
  game.reset('blitz');
  game.toTitle();
  renderer.showTitle();
  paint();
  let last = performance.now();
  function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min(0.25, (now - last) / 1000);
    last = now;
    if (game.state.screen === SCREEN_PLAY) {
      if (game.tick(dt)) endGame();
      const second = Math.ceil(game.state.timeLeft);
      if (second !== lastSecond) {
        lastSecond = second;
        if (second <= 10 && second > 0) sound.tick();
        dirty = true;
      }
    }
    if (dirty) paint();
  }
  renderer.announce('Letter Market. Pick a mode to start trading words.');
  requestAnimationFrame(frame);
}

if (shot) runShot(shot);
else runGame();
