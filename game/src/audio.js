// All sounds are synthesized with WebAudio — no audio files, no network.
export function createAudio() {
  let ctx = null;
  let muted = false;

  function ensure() {
    if (!ctx) {
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        ctx = new AC();
      } catch {
        ctx = null;
      }
    }
    if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
    return ctx;
  }

  function tone(freq, dur, type, vol, when = 0, slideTo = null) {
    const c = ensure();
    if (!c || muted) return;
    const t0 = c.currentTime + when;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(vol, t0 + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(gain).connect(c.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.05);
  }

  function noise(dur, vol, when = 0, lowpass = 1200) {
    const c = ensure();
    if (!c || muted) return;
    const t0 = c.currentTime + when;
    const len = Math.max(1, Math.floor(c.sampleRate * dur));
    const buf = c.createBuffer(1, len, c.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = c.createBufferSource();
    src.buffer = buf;
    const filter = c.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = lowpass;
    const gain = c.createGain();
    gain.gain.value = vol;
    src.connect(filter).connect(gain).connect(c.destination);
    src.start(t0);
  }

  return {
    unlock() { ensure(); },
    toggleMute() { muted = !muted; return muted; },
    get muted() { return muted; },
    // Soft click when a letter is typed / a tile is clicked.
    key() { tone(660, 0.07, 'triangle', 0.12); },
    // Invalid word: low buzz.
    buzz() { tone(140, 0.22, 'sawtooth', 0.14, 0, 90); },
    // Valid word: bright rising chime; more notes for longer words.
    chime(wordLen) {
      const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
      const n = Math.min(wordLen, notes.length);
      for (let i = 0; i < n; i++) tone(notes[i], 0.16, 'sine', 0.14, i * 0.05);
      noise(0.12, 0.05, 0, 4000);
    },
    // Tiles popping: little sparkle.
    pop() { tone(880, 0.09, 'sine', 0.12, 0, 1560); noise(0.08, 0.06, 0, 5000); },
    // Column cleared: fanfare arpeggio.
    fanfare() {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, 0.18, 'triangle', 0.16, i * 0.07));
    },
    // Level up: quick rising run.
    levelUp() {
      [392, 523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, 0.12, 'square', 0.07, i * 0.05));
    },
    // Mission complete: bright two-note chime, distinct from the word chime.
    mission() {
      tone(1046.5, 0.14, 'sine', 0.16);
      tone(1567.98, 0.22, 'sine', 0.16, 0.09);
      noise(0.1, 0.04, 0, 5000);
    },
    // Fever starts: fast golden jingle.
    fever() {
      [783.99, 1046.5, 1318.5, 1567.98, 2093].forEach((f, i) => tone(f, 0.11, 'triangle', 0.15, i * 0.05));
    },
    // Freeze: cold descending tones with a shimmer.
    freeze() {
      [1318.5, 1046.5, 783.99].forEach((f, i) => tone(f, 0.18, 'sine', 0.12, i * 0.08));
      noise(0.25, 0.04, 0, 6000);
    },
    // Shuffle: quick rising swish.
    shuffle() {
      [440, 587.33, 880].forEach((f, i) => tone(f, 0.07, 'triangle', 0.12, i * 0.04));
      noise(0.12, 0.05, 0, 3000);
    },
    // Countdown tick in the last 10 seconds.
    tick() { tone(980, 0.05, 'square', 0.06); },
    // Game over: gentle descending notes.
    gameOver() {
      [659.25, 523.25, 392, 329.63].forEach((f, i) => tone(f, 0.3, 'triangle', 0.12, i * 0.16));
    },
  };
}
