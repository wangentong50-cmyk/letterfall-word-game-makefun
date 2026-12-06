// LETTERFALL game logic (R3 "SPELL CHASE"): screens, scoring, combos, levels,
// timer, lives. One rule: catch the letters of the big target word, in order,
// by typing the key or clicking the tile. The board owns the tiles; this module
// owns the rules and the numbers.
import { CFG } from './config.js';
import { createBoard } from './board.js';
import { letterValue, wordBaseValue, wordsOfLength } from './words.js';
import { makeRng } from './rng.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_OVER = 'over';

export const EVENT_NONE = 0;
export const EVENT_VALID = 1; // a letter was caught
export const EVENT_INVALID = 2; // wrong letter: shake + buzz, combo reset
export const EVENT_LEVEL = 4;
export const EVENT_COLUMN_CLEAR = 8;
export const EVENT_OVER = 16;
export const EVENT_TICK = 32;
export const EVENT_WORD = 64; // target word completed
export const EVENT_LIFE_LOST = 128; // a column overflowed: -1 life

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
    wordsFound: 0, // target words completed
    words: [], // {word, points} newest first (max 8 kept for the panel)
    longestWord: '',
    bestWord: '',
    bestWordPoints: 0,
    target: '', // the word being chased right now
    targetProgress: 0, // letters of target already caught
    lives: CFG.LIVES,
    banner: null, // {text, sub, life, color}
    shake: 0, // wrong-letter shake timer
    lastCaughtAt: -Infinity,
    overReason: '',
    frozen: false, // screenshot mode: no timers, no spawning
    elapsed: 0,
    best: 0,
    overflowPause: 0, // seconds of rain pause left after an overflow
    overflowFlash: 0, // red-flash timer after an overflow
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

  /** Target length: 3 letters, +1 every 2 words completed, cap 7. */
  function targetLength() {
    return Math.min(
      CFG.TARGET_LEN_START + Math.floor(state.wordsFound / CFG.TARGET_LEN_EVERY),
      CFG.TARGET_LEN_MAX,
    );
  }

  /** Draw a fresh target word of the current length (never the same twice in
   * a row) and bias spawns toward its letters. */
  function pickTarget() {
    const len = targetLength();
    const pool = wordsOfLength(len).filter((w) => w.toUpperCase() !== state.target);
    const word = pool[Math.floor(rng() * pool.length)].toUpperCase();
    state.target = word;
    state.targetProgress = 0;
    board.setTargetLetters(word.split(''));
  }

  /** Central level-up: faster rain, banner. */
  function levelUp(bannerText) {
    state.level += 1;
    levelRain();
    setBanner(bannerText || `LEVEL ${state.level}`, 'The rain falls faster!', '#ffd166', 1.6);
    return EVENT_LEVEL;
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
    state.target = '';
    state.targetProgress = 0;
    state.lives = CFG.LIVES;
    state.banner = null;
    state.shake = 0;
    state.lastCaughtAt = -Infinity;
    state.overReason = '';
    state.elapsed = 0;
    state.overflowPause = 0;
    state.overflowFlash = 0;
    levelRain();
    pickTarget();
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
    if (state.score > state.best) state.best = state.score;
  }

  /** The next letter the player has to catch, or '' when there is no target. */
  function nextLetter() {
    return state.targetProgress < state.target.length
      ? state.target[state.targetProgress]
      : '';
  }

  /**
   * Type (or click) one letter.
   * - The next needed letter, with a matching tile on the board: catch it.
   *   The tile pops, points are letter value x combo, progress advances.
   * - The next needed letter, but no such tile on the board yet: nothing
   *   happens — the rain has not delivered it, so there is no penalty.
   * - Any other letter: shake + buzz, combo resets to x1, no tile consumed.
   * Returns an event bitmask (EVENT_VALID / EVENT_INVALID / EVENT_NONE).
   */
  function typeLetter(ch, nowMs = performance.now()) {
    if (state.screen !== SCREEN_PLAY) return EVENT_NONE;
    if (state.overflowPause > 0) return EVENT_NONE;
    const want = nextLetter();
    if (!want) return EVENT_NONE;
    if (ch !== want) {
      state.shake = 0.25;
      state.combo = 1;
      return EVENT_INVALID;
    }
    const tile = board.findTile(ch);
    if (!tile) return EVENT_NONE; // right letter, not on the board yet: wait
    // Combo: a catch within the window of the previous one raises the multiplier.
    if (nowMs - state.lastCaughtAt <= CFG.COMBO_WINDOW_MS) {
      state.combo = Math.min(state.combo + 1, CFG.MAX_COMBO);
    } else {
      state.combo = 1;
    }
    state.bestCombo = Math.max(state.bestCombo, state.combo);
    state.lastCaughtAt = nowMs;

    const points = tile.value * state.combo;
    state.score += points;
    state.targetProgress += 1;
    board.setTargetLetters(state.target.slice(state.targetProgress).split(''));

    const cleared = board.popTiles([tile], `+${points}`, state.combo >= 3 ? '#7ef0c1' : '#ffd166');
    let events = EVENT_VALID;
    if (cleared.length > 0) {
      state.score += CFG.COLUMN_CLEAR_BONUS * cleared.length;
      board.floats.push({
        x: CFG.W / 2, y: 300,
        text: `COLUMN CLEAR! +${CFG.COLUMN_CLEAR_BONUS * cleared.length}`,
        life: 1.4, color: '#7ef0c1', size: 34,
      });
      events |= EVENT_COLUMN_CLEAR;
    }

    if (state.targetProgress >= state.target.length) {
      events |= completeTarget();
    }
    return events;
  }

  /** The target word is fully caught: pay the word bonus, draw a new target. */
  function completeTarget() {
    const word = state.target;
    const bonus = wordBaseValue(word) * CFG.WORD_BONUS_MULT + state.level * CFG.LEVEL_BONUS;
    state.score += bonus;
    state.wordsFound += 1;
    state.words.unshift({ word, points: bonus });
    if (state.words.length > 8) state.words.pop();
    if (word.length > state.longestWord.length) state.longestWord = word;
    if (bonus > state.bestWordPoints) {
      state.bestWordPoints = bonus;
      state.bestWord = word;
    }
    setBanner(`${word}!`, `+${bonus} points`, '#ffd166', 1.4);
    pickTarget();
    let events = EVENT_WORD;
    if (state.wordsFound % CFG.LEVEL_WORDS === 0) {
      events |= levelUp();
    }
    return events;
  }

  /** The tallest column hit MAX_STACK: lose 1 life and clear that column. */
  function loseLife() {
    let tallest = 0;
    let tallestLen = -1;
    for (let c = 0; c < CFG.COLS; c++) {
      if (board.columns[c].length > tallestLen) {
        tallestLen = board.columns[c].length;
        tallest = c;
      }
    }
    board.popColumn(tallest);
    state.lives -= 1;
    state.overflowPause = CFG.OVERFLOW_PAUSE_S;
    state.overflowFlash = 0.7;
    state.combo = 1;
    if (state.lives <= 0) {
      gameOver('lives');
      return EVENT_OVER;
    }
    setBanner('COLUMN OVERFLOW!', '-1 LIFE — the tallest column was cleared', '#ff5d73', 1.6);
    return EVENT_LIFE_LOST;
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
    if (state.overflowFlash > 0) state.overflowFlash -= dt;
    if (state.overflowPause > 0) state.overflowPause = Math.max(0, state.overflowPause - dt);
    if (state.banner) {
      state.banner.life -= dt;
      if (state.banner.life <= 0) state.banner = null;
    }
    board.update(dt, false, state.overflowPause > 0);

    // Last-10-seconds tick.
    let events = EVENT_NONE;
    const prevWhole = Math.ceil(state.timeLeft + dt);
    const whole = Math.ceil(state.timeLeft);
    if (whole <= 10 && whole > 0 && whole !== prevWhole) events |= EVENT_TICK;

    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      gameOver('time');
      return events | EVENT_OVER;
    }
    if (state.overflowPause <= 0 && board.isOverflowing()) {
      return events | loseLife();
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
    nextLetter,
    targetLength,
    step,
    setBanner,
    gameOver,
    // Test / screenshot helpers.
    letterValue,
    wordBaseValue,
  };
}
