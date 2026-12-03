# LETTER MARKET — Buy low. Spell high.

[![make.fun](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/c/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/syamscelot1/letter-market/rank.svg)](https://make.fun/c/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/syamscelot1/letter-market/reward.svg)](https://make.fun/c/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

A complete, original word game that plays offline in a desktop browser
from its own files. Built for the make.fun bounty
[Build a Word Game People Want to Play](https://make.fun/c/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01).

## The twist — letters are stocks

Every letter has a **live price ($1–$10)** that moves like a stock market
after each word you sell. A **BOOM** can send one letter to $10, a
**CRASH** can sink one to $1, a **RALLY** lifts all vowels. The same word
can be worth **$12 or $120** — timing your sale is the game.

## How to play

- **Build a word** from your 7 letter tiles — click tiles or type (3–7 letters).
- **Sell it** with Enter or the SELL button. Price = sum of live letter prices.
- **Longer pays more:** ×1.5 for 4 letters, ×2 for 5, ×2.5 for 6, ×3 for 7.
- **Streaks pay more:** each word sold in a row adds ×0.25, up to ×2.5.
- **After every sale** the market ticks, used tiles are replaced, events may fire.
- **Swap** one tile per word, **Shuffle** your hand free. **Esc** pauses, **R** restarts from the results screen.

## Modes

- **⚡ BLITZ 90** — 90 seconds, sell as many words as you can before the bell.
- **💼 PORTFOLIO** — 10 words, no clock, build the richest portfolio.
- **📅 DAILY DEAL** — same hand, same market for everyone (seeded by date). 5 words — beat $500.

House dictionary: 3,063 common English words (3–7 letters), each checked
against an English dictionary. Sounds are synthesized with WebAudio — no
audio files, no network, no build step.

## Controls

- **Click tiles / type letters** — build a word
- **Enter** — sell the word · **Backspace** — take a letter back
- **Esc** — pause · **R** — restart (from the results screen)

## Run it

Serve `game/` with any static server and open `index.html`, e.g.:

```sh
cd game && python3 -m http.server 8080
```

Then open http://localhost:8080 in desktop Chrome. Screenshots are staged
with `?shot=start|play|combo|end&seed=N` (see `shots.json`).
