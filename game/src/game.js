// LETTERFALL game logic: screens, scoring, combos, levels, timer, win/lose.
// The board owns the tiles; this module owns the rules and the numbers.
import { CFG } from './config.js';
import { createBoard } from './board.js';
import { isWord, letterValue, wordBaseValue } from './words.js';
import { makeRng } from './rng.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_OVER = 'over';

export const EVENT_NONE = 0;
export const EVENT_VALID = 1;
export const EVENT_INVALID = 2;
export const EVENT_LEVEL = 4;
export const EVENT_COLUMN_CLEAR = 8;
export const EVENT_OVER = 16;
export const EVENT_TICK = 32;

export function createGame(seed) {
  const rng = makeRng(seed);
  const board = createBoard(rng);

  const state = {
    screen: SCREEN_TITLE,
    board, // renderer reads board geometry through the state
    score: 0,
    combo: 1, // current multiplier shown as xN
    bestCombo: 1,
    level: 1,
    timeLeft: CFG.ROUND_SECONDS,
    wordsFound: 0,
    words: [], // {word, points} newest first (max 8 kept for the panel)
    longestWord: '',
    bestWord: '',
    bestWordPoints: 0,
    word: '', // current typed word
    matched: [], // tiles matched to the current word, in order
    banner: null, // {text, sub, life, color}
    shake: 0, // invalid-word shake timer
    lastValidAt: -Infinity,
    overReason: '',
    frozen: false, // screenshot mode: no timers, no spawning
    elapsed: 0,
    best: 0,
  };

  function levelRain() {
    const fall = CFG.FALL_SPEED_START + (state.level - 1) * CFG.FALL_SPEED_PER_LEVEL;
    const spawn = Math.max(
      CFG.SPAWN_MS_MIN,
      CFG.SPAWN_MS_START * Math.pow(CFG.SPAWN_MS_FACTOR, state.level - 1),
    );
    board.setRain(fall, spawn);
  }

  function setBanner(text, sub, color, life = 1.6) {
    state.banner = { text, sub: sub || '', life, color: color || '#ffd166' };
  }

  function reset() {
    board.clear();
    state.score = 0;
    state.combo = 1;
    state.bestCombo = 1;
    state.level = 1;
    state.timeLeft = CFG.ROUND_SECONDS;
    state.wordsFound = 0;
    state.words = [];
    state.longestWord = '';
    state.bestWord = '';
    state.bestWordPoints = 0;
    state.word = '';
    state.matched = [];
    state.banner = null;
    state.shake = 0;
    state.lastValidAt = -Infinity;
    state.overReason = '';
    state.elapsed = 0;
    levelRain();
  }

  function start() {
    reset();
    state.screen = SCREEN_PLAY;
    // Pre-seed the board so the player has letters to work with immediately.
    for (let i = 0; i < 10; i++) board.spawnTile();
  }

  function gameOver(reason) {
    state.screen = SCREEN_OVER;
    state.overReason = reason;
    state.word = '';
    for (const t of state.matched) t.matched = false;
    state.matched = [];
    if (state.score > state.best) state.best = state.score;
  }

  /** Type one letter: light up a matching tile, or ignore it (with a soft shake cue). */
  function typeLetter(ch) {
    if (state.screen !== SCREEN_PLAY) return false;
    const tile = board.findTile(ch);
    if (!tile) {
      state.shake = 0.12;
      return false;
    }
    tile.matched = true;
    state.matched.push(tile);
    state.word += ch;
    return true;
  }

  function backspace() {
    if (state.screen !== SCREEN_PLAY || state.word.length === 0) return;
    const tile = state.matched.pop();
    if (tile) tile.matched = false;
    state.word = state.word.slice(0, -1);
  }

  function clearWord() {
    if (state.screen !== SCREEN_PLAY) return;
    for (const t of state.matched) t.matched = false;
    state.matched = [];
    state.word = '';
  }

  function submitWord(nowMs) {
    if (state.screen !== SCREEN_PLAY) return EVENT_NONE;
    const word = state.word;
    if (word.length < CFG.MIN_WORD || !isWord(word)) {
      state.shake = 0.35;
      state.combo = 1;
      clearWord();
      return EVENT_INVALID;
    }
    // Combo: a valid word within the window of the previous one raises the multiplier.
    if (nowMs - state.lastValidAt <= CFG.COMBO_WINDOW_MS) {
      state.combo = Math.min(state.combo + 1, CFG.MAX_COMBO);
    } else {
      state.combo = 1;
    }
    state.bestCombo = Math.max(state.bestCombo, state.combo);
    state.lastValidAt = nowMs;

    const base = wordBaseValue(word);
    const lenBonus = CFG.LENGTH_BONUS[word.length] || 3;
    const points = Math.round(base * lenBonus) * state.combo;
    state.score += points;
    state.wordsFound += 1;
    state.words.unshift({ word, points });
    if (state.words.length > 8) state.words.pop();
    if (word.length > state.longestWord.length) state.longestWord = word;
    if (points > state.bestWordPoints) {
      state.bestWordPoints = points;
      state.bestWord = word;
    }

    const tiles = state.matched.slice();
    state.matched = [];
    state.word = '';
    const cleared = board.popTiles(tiles, `+${points}`, state.combo >= 3 ? '#7ef0c1' : '#ffd166');

    let events = EVENT_VALID;
    if (cleared.length > 0) {
      const bonus = CFG.COLUMN_CLEAR_BONUS * cleared.length;
      state.score += bonus;
      board.floats.push({
        x: CFG.W / 2, y: 300, text: `COLUMN CLEAR! +${bonus}`,
        life: 1.4, color: '#7ef0c1', size: 34,
      });
      events |= EVENT_COLUMN_CLEAR;
    }
    if (state.combo >= 3) {
      setBanner(`COMBO x${state.combo}!`, `${word}  +${points}`, '#7ef0c1', 1.2);
    } else if (word.length >= 6) {
      setBanner(`${word}!`, `+${points} points`, '#ffd166', 1.1);
    }

    // Level up every WORDS_PER_LEVEL valid words.
    if (state.wordsFound % CFG.WORDS_PER_LEVEL === 0) {
      state.level += 1;
      levelRain();
      setBanner(`LEVEL ${state.level}`, 'The rain falls faster!', '#ffd166', 1.6);
      events |= EVENT_LEVEL;
    }
    return events;
  }

  function step(dt, nowMs) {
    if (state.frozen) {
      board.update(dt, true);
      return EVENT_NONE;
    }
    if (state.screen !== SCREEN_PLAY) {
      board.update(dt, true);
      if (state.banner) state.banner.life -= dt;
      return EVENT_NONE;
    }
    state.elapsed += dt;
    state.timeLeft -= dt;
    if (state.shake > 0) state.shake -= dt;
    if (state.banner) {
      state.banner.life -= dt;
      if (state.banner.life <= 0) state.banner = null;
    }
    board.update(dt, false);

    // Last-10-seconds tick.
    let events = EVENT_NONE;
    const prevWhole = Math.ceil(state.timeLeft + dt);
    const whole = Math.ceil(state.timeLeft);
    if (whole <= 10 && whole > 0 && whole !== prevWhole) events |= EVENT_TICK;

    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      gameOver('time');
      return EVENT_OVER;
    }
    if (board.isOverflowing()) {
      gameOver('overflow');
      return EVENT_OVER;
    }
    return events;
  }

  return {
    state,
    board,
    rng,
    start,
    reset,
    typeLetter,
    backspace,
    clearWord,
    submitWord,
    step,
    setBanner,
    gameOver,
    // Test / screenshot helpers.
    letterValue,
    isWord,
  };
}
