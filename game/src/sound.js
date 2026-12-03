// LETTER MARKET — sound.js
// One clear job: tiny synthesized sounds (WebAudio, no files). Every sound is
// an oscillator blip so the game needs no audio assets and stays offline.

export function createSound() {
  let context = null;
  let muted = false;

  function ensure() {
    if (context) return context;
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      context = new AudioContext();
    } catch {
      context = null;
    }
    return context;
  }

  function tone(freq, start, duration, type, volume) {
    if (muted) return;
    const ctx = ensure();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(volume || 0.12, ctx.currentTime + start);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + start + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(ctx.currentTime + start);
    osc.stop(ctx.currentTime + start + duration);
  }

  return {
    get muted() { return muted; },
    toggleMuted() {
      muted = !muted;
      return muted;
    },
    click() { tone(660, 0, 0.06, 'triangle', 0.08); },
    place() { tone(520, 0, 0.07, 'triangle', 0.1); },
    remove() { tone(380, 0, 0.06, 'triangle', 0.08); },
    sell() { tone(523, 0, 0.09, 'sine', 0.14); tone(659, 0.07, 0.09, 'sine', 0.14); tone(784, 0.14, 0.16, 'sine', 0.16); },
    error() { tone(160, 0, 0.18, 'sawtooth', 0.1); tone(120, 0.05, 0.2, 'sawtooth', 0.08); },
    event() { tone(880, 0, 0.08, 'square', 0.07); tone(1174, 0.08, 0.12, 'square', 0.07); },
    tick() { tone(980, 0, 0.04, 'square', 0.05); },
    fanfare() {
      [523, 659, 784, 1046].forEach((freq, i) => tone(freq, i * 0.12, 0.22, 'triangle', 0.14));
    },
  };
}
