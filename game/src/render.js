// LETTER MARKET — render.js
// One clear job: drawing only. The game's state in, pixels out — market board,
// 3D hand tiles, built word, HUD, sales log and the overlays. No rules here.

import { CONFIG, MODES } from './config.js';
import { LETTERS } from './market.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_PAUSED = 'paused';
export const SCREEN_OVER = 'over';

function $(id) {
  return document.getElementById(id);
}

function fmtTime(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function verdictFor(mode, score) {
  if (mode === 'daily') {
    if (score >= CONFIG.dailyTarget) return '★ You beat the Daily Deal — the market is yours!';
    return `So close — the Daily Deal target is $${CONFIG.dailyTarget}. Trade again tomorrow!`;
  }
  if (mode === 'portfolio') {
    if (score >= 1500) return '★ Market legend! A portfolio for the ages.';
    if (score >= 900) return '💼 Sharp trader — a portfolio to be proud of.';
    if (score >= 450) return '▲ Solid trading. The bulls salute you.';
    return '▼ The market humbled you — trade again!';
  }
  if (score >= 1500) return '★ Market legend! The bell rings for you.';
  if (score >= 800) return '⚡ Sharp trader — the floor is yours.';
  if (score >= 400) return '▲ Solid trading. Keep the streak alive.';
  return '▼ The market humbled you — trade again!';
}

export function createRenderer() {
  const marketEl = $('market');
  const cells = {};
  for (const letter of LETTERS) {
    const cell = document.createElement('div');
    cell.className = 'mcell';
    cell.innerHTML = `<div class="ml">${letter}</div><div class="mp">$<span class="pv"></span> <span class="arr"></span></div>`;
    marketEl.appendChild(cell);
    cells[letter] = cell;
  }

  function renderMarket(state) {
    const eventLetter = state.event ? state.event.letter : null;
    for (const letter of LETTERS) {
      const cell = cells[letter];
      const price = state.market.prices[letter];
      const prev = state.market.previous[letter];
      cell.querySelector('.pv').textContent = price;
      const arr = cell.querySelector('.arr');
      arr.textContent = price > prev ? '▲' : price < prev ? '▼' : '·';
      cell.classList.toggle('up', price > prev);
      cell.classList.toggle('down', price < prev);
      cell.classList.toggle('boom', !!state.event && state.event.type === 'boom' && eventLetter === letter);
      cell.classList.toggle('crash', !!state.event && state.event.type === 'crash' && eventLetter === letter);
      cell.classList.toggle('rally', !!state.event && state.event.type === 'rally' && 'AEIOU'.includes(letter));
    }
  }

  function tileButton(tile, price, index, inBuilt) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'tile';
    button.dataset.index = String(index);
    button.dataset.built = inBuilt ? '1' : '0';
    button.setAttribute('aria-label', `${tile.letter}, price $${price}`);
    const hot = price >= 8 ? ' hot' : '';
    button.innerHTML = `<span class="tl">${tile.letter}</span><span class="tp${hot}">$${price}</span>`;
    return button;
  }

  function renderHand(state) {
    const handEl = $('hand');
    handEl.innerHTML = '';
    state.hand.forEach((tile, index) => {
      if (tile.used) {
        const ghost = document.createElement('div');
        ghost.className = 'tile used';
        handEl.appendChild(ghost);
        return;
      }
      handEl.appendChild(tileButton(tile, state.market.prices[tile.letter], index, false));
    });
  }

  function renderBuilt(state, preview) {
    const builtEl = $('built');
    builtEl.innerHTML = '';
    state.built.forEach((tile, index) => {
      builtEl.appendChild(tileButton(tile, state.market.prices[tile.letter], index, true));
    });
    for (let i = state.built.length; i < CONFIG.maxWordLength; i += 1) {
      const slot = document.createElement('div');
      slot.className = 'slot';
      builtEl.appendChild(slot);
    }
    const valueEl = $('wordValue');
    if (state.built.length === 0) {
      valueEl.innerHTML = 'Pick letters to build a word (3–7 letters).';
    } else if (preview) {
      valueEl.innerHTML = `“${state.built.map((t) => t.letter).join('')}” sells for <span class="val">$${preview.total}</span> ` +
        `(base $${preview.base} × ${preview.lengthMult} length × ${preview.streakMult.toFixed(2)} streak) — press Enter to sell.`;
    } else {
      valueEl.innerHTML = `“${state.built.map((t) => t.letter).join('')}” — ${CONFIG.minWordLength - state.built.length} more letter${CONFIG.minWordLength - state.built.length === 1 ? '' : 's'} to sell.`;
    }
  }

  function renderHud(state, best) {
    $('scoreVal').innerHTML = `<small>$</small>${state.score.toLocaleString('en-US')}`;
    $('bestLine').textContent = `Best: $${best.toLocaleString('en-US')} · ${MODES[state.mode].name}`;
    const mode = MODES[state.mode];
    if (mode.seconds === Infinity) {
      $('timerLabel').textContent = 'WORDS LEFT';
      $('timerText').textContent = String(state.wordsLeft);
      $('timerFill').style.width = `${(state.wordsLeft / mode.words) * 100}%`;
    } else {
      $('timerLabel').textContent = 'TIME LEFT';
      $('timerText').textContent = fmtTime(state.timeLeft);
      $('timerFill').style.width = `${(state.timeLeft / mode.seconds) * 100}%`;
      $('timerFill').style.background = state.timeLeft <= 10
        ? 'linear-gradient(90deg, #ff5d5d, #f2c94c)'
        : 'linear-gradient(90deg, #3ddc84, #f2c94c)';
    }
    $('streakVal').textContent = `×${(1 + CONFIG.streakStep * Math.max(0, state.streak - 1)).toFixed(2)} (${state.streak} in a row)`;
    $('wordsVal').textContent = String(state.wordsSold);
    $('bestWordVal').textContent = state.bestWord ? `${state.bestWord} ($${state.bestWordValue})` : '—';
    $('accVal').textContent = state.attempts === 0 ? '—' : `${Math.round((state.correct / state.attempts) * 100)}%`;
    const log = $('salesLog');
    log.innerHTML = '';
    if (state.sales.length === 0) {
      const li = document.createElement('li');
      li.className = 'empty';
      li.textContent = 'No sales yet — sell your first word!';
      log.appendChild(li);
    } else {
      for (const sale of state.sales) {
        const li = document.createElement('li');
        li.innerHTML = `<span class="sw">${sale.word} <span style="color:var(--muted)">×${sale.streak}</span></span><span class="sv">$${sale.value}</span>`;
        log.appendChild(li);
      }
    }
    $('swapBtn').textContent = state.swapArmed ? 'Click a tile to swap ✕' : `Swap tile (${state.swapsLeft})`;
    $('swapBtn').disabled = state.swapsLeft <= 0;
    $('swapBtn').style.borderColor = state.swapArmed ? 'var(--gold)' : '';
    $('sellBtn').disabled = state.built.length < CONFIG.minWordLength;
    const banner = $('eventBanner');
    if (state.event) {
      banner.textContent = state.event.text;
      banner.className = state.event.type;
    } else {
      banner.textContent = '';
      banner.className = '';
    }
    const feedback = $('feedback');
    feedback.textContent = state.feedback.text;
    feedback.className = state.feedback.kind;
  }

  function render(state, best) {
    $('modeBadge').textContent = MODES[state.mode].name;
    renderMarket(state);
    renderHand(state);
    renderBuilt(state, null);
    renderHud(state, best);
  }

  /** Full paint with a price preview for the built word. */
  function paint(game, best) {
    const state = game.state;
    $('modeBadge').textContent = MODES[state.mode].name;
    renderMarket(state);
    renderHand(state);
    renderBuilt(state, game.preview());
    renderHud(state, best);
  }

  function showTitle() {
    $('titleOverlay').classList.remove('hidden');
    $('overOverlay').classList.add('hidden');
    $('pauseOverlay').classList.add('hidden');
  }

  function showOver(state, best, isNewBest) {
    $('overTitle').textContent = state.mode === 'blitz' ? "TIME'S UP!" : 'PORTFOLIO CLOSED!';
    $('finalScore').textContent = `$${state.score.toLocaleString('en-US')}${isNewBest ? ' ★ NEW BEST!' : ''}`;
    $('verdictText').textContent = verdictFor(state.mode, state.score);
    const rows = [
      ['Words sold', String(state.wordsSold)],
      ['Best word', state.bestWord ? `${state.bestWord} ($${state.bestWordValue})` : '—'],
      ['Best streak', `${state.bestStreak} in a row`],
      ['Accuracy', state.attempts === 0 ? '—' : `${Math.round((state.correct / state.attempts) * 100)}% (${state.correct}/${state.attempts})`],
      ['Best ever (' + MODES[state.mode].name + ')', `$${best.toLocaleString('en-US')}`],
      ['Words in the house dictionary', '3,063'],
    ];
    if (state.mode === 'daily') rows.push(['Daily target', `$${CONFIG.dailyTarget} — ${state.score >= CONFIG.dailyTarget ? 'BEATEN ✓' : 'missed'}`]);
    $('endStats').innerHTML = rows.map(([k, v]) => `<div><span>${k}</span><span>${v}</span></div>`).join('');
    $('overOverlay').classList.remove('hidden');
    $('titleOverlay').classList.add('hidden');
    $('pauseOverlay').classList.add('hidden');
  }

  function showPause() {
    $('pauseOverlay').classList.remove('hidden');
  }

  function hidePause() {
    $('pauseOverlay').classList.add('hidden');
  }

  function shakeBuilt() {
    const builtEl = $('built');
    builtEl.classList.remove('shake');
    void builtEl.offsetWidth;
    builtEl.classList.add('shake');
  }

  function announce(message) {
    $('status').textContent = message;
  }

  return { paint, render, showTitle, showOver, showPause, hidePause, shakeBuilt, announce };
}
