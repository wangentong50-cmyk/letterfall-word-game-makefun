// LETTERFALL game logic: screens, scoring, combos, levels, timer, win/lose.
// The board owns the tiles; this module owns the rules and the numbers.
import { CFG } from './config.js';
import { createBoard } from './board.js';
import { isWord, letterValue, MISSION_WORDS } from './words.js';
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
export const EVENT_MISSION = 64;
export const EVENT_FREEZE = 128;
export const EVENT_FEVER = 256;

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
    // Missions: 3 target words per level, drawn from the curated list.
    missions: [], // {word, done}
    missionsDone: 0, // total completed across the whole round
    freezeT: 0, // seconds of rain freeze left (freeze tiles)
    feverT: 0, // seconds of fever left (word points x2)
    shufflesLeft: CFG.SHUFFLES_PER_LEVEL,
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

  /** Draw 3 fresh mission words (no repeats within the level) and bias spawns. */
  function pickMissions() {
    const pool = MISSION_WORDS.slice();
    const picked = [];
    while (picked.length < CFG.MISSIONS_PER_LEVEL && pool.length > 0) {
      const i = Math.floor(rng() * pool.length);
      picked.push(pool.splice(i, 1)[0]);
    }
    state.missions = picked.map((word) => ({ word, done: false }));
    board.setMissionLetters(picked.join('').split(''));
  }

  /** Central level-up: faster rain, fresh missions, a fresh shuffle. */
  function levelUp(bannerText) {
    state.level += 1;
    levelRain();
    pickMissions();
    state.shufflesLeft = CFG.SHUFFLES_PER_LEVEL;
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
    state.word = '';
    state.matched = [];
    state.banner = null;
    state.shake = 0;
    state.lastValidAt = -Infinity;
    state.overReason = '';
    state.elapsed = 0;
    state.missionsDone = 0;
    state.freezeT = 0;
    state.feverT = 0;
    state.shufflesLeft = CFG.SHUFFLES_PER_LEVEL;
    pickMissions();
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

  /** A wild tile that was assigned a letter goes back to ★, value 1. */
  function revertWild(tile) {
    if (tile && tile.kind === 'wild') {
      tile.letter = '★';
      tile.value = 1;
    }
  }

  /** Type one letter: light up a matching tile, or a wild tile, or ignore it. */
  function typeLetter(ch) {
    if (state.screen !== SCREEN_PLAY) return false;
    let tile = board.findTile(ch);
    if (!tile) {
      // No exact tile: consume a wild tile (resting first) and assign it.
      tile = board.findWild();
      if (!tile) {
        state.shake = 0.12;
        return false;
      }
      tile.letter = ch;
      tile.value = letterValue(ch);
    }
    tile.matched = true;
    state.matched.push(tile);
    state.word += ch;
    return true;
  }

  function backspace() {
    if (state.screen !== SCREEN_PLAY || state.word.length === 0) return;
    const tile = state.matched.pop();
    if (tile) {
      tile.matched = false;
      revertWild(tile);
    }
    state.word = state.word.slice(0, -1);
  }

  function clearWord() {
    if (state.screen !== SCREEN_PLAY) return;
    for (const t of state.matched) {
      t.matched = false;
      revertWild(t);
    }
    state.matched = [];
    state.word = '';
  }

  /** Floating hint when a wild tile is clicked (it is not consumed by clicks). */
  function hintWild(tile) {
    if (!tile) return;
    const x = tile.col * (CFG.TILE + CFG.GAP) + 341 + CFG.TILE / 2;
    board.floats.push({
      x, y: tile.y - 10, text: '★ is wild — type any letter',
      life: 1.4, color: '#c9a7ff', size: 22,
    });
  }

  /** Re-deal the letters of resting tiles. Once per level. */
  function shuffle() {
    if (state.screen !== SCREEN_PLAY) return false;
    if (state.shufflesLeft <= 0) {
      state.shake = 0.25;
      board.floats.push({
        x: CFG.W / 2, y: 300, text: 'No shuffles — finish the missions to level up',
        life: 1.6, color: '#ffb3c0', size: 24,
      });
      return false;
    }
    clearWord();
    board.shuffleResting();
    state.shufflesLeft -= 1;
    board.floats.push({
      x: CFG.W / 2, y: 300, text: 'SHUFFLED!',
      life: 1.2, color: '#7ef0c1', size: 32,
    });
    return true;
  }

  function submitWord(nowMs) {
    if (state.screen !== SCREEN_PLAY) return EVENT_NONE;
    const word = state.word;
    if (word.length < CFG.MIN_WORD || !isWord(word)) {
      state.shake = 0.35;
      state.combo = 1;
      state.feverT = 0; // an invalid word ends fever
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

    // Score from the matched tiles' actual values (gold tiles are already doubled).
    const tiles = state.matched.slice();
    const base = tiles.reduce((s, t) => s + t.value, 0);
    const lenBonus = CFG.LENGTH_BONUS[word.length] || 3;
    const feverActive = state.feverT > 0;
    let points = Math.round(base * lenBonus) * state.combo;
    if (feverActive) points *= 2;
    state.score += points;
    state.wordsFound += 1;
    state.words.unshift({ word, points });
    if (state.words.length > 8) state.words.pop();
    if (word.length > state.longestWord.length) state.longestWord = word;
    if (points > state.bestWordPoints) {
      state.bestWordPoints = points;
      state.bestWord = word;
    }

    let events = EVENT_VALID;

    // Fever starts when a valid submit raises the combo to 5+.
    if (state.combo >= CFG.FEVER_COMBO && state.feverT <= 0) {
      state.feverT = CFG.FEVER_SECONDS;
      setBanner('FEVER TIME!', 'every word scores double!', '#ffd166', 1.6);
      events |= EVENT_FEVER;
    }

    // Freeze: a word using >= 1 freeze tile stops the rain for 5 s.
    if (tiles.some((t) => t.kind === 'freeze')) {
      state.freezeT = CFG.FREEZE_SECONDS;
      events |= EVENT_FREEZE;
    }

    // Missions: completing a target word pays +150; all three level up (+500).
    const mission = state.missions.find((m) => !m.done && m.word === word);
    if (mission) {
      mission.done = true;
      state.missionsDone += 1;
      state.score += CFG.MISSION_BONUS;
      board.floats.push({
        x: CFG.W / 2, y: 260, text: `MISSION +${CFG.MISSION_BONUS}`,
        life: 1.4, color: '#7ef0c1', size: 32,
      });
      // Keep the spawn bias on the letters of the missions still open.
      board.setMissionLetters(
        state.missions.filter((m) => !m.done).map((m) => m.word).join('').split(''),
      );
      events |= EVENT_MISSION;
    }

    // Column lengths before the pop, for the danger-clear bonus.
    const colLen = {};
    for (const t of tiles) colLen[t.col] = board.columns[t.col].length;

    state.matched = [];
    state.word = '';
    const cleared = board.popTiles(tiles, `+${points}`, state.combo >= 3 ? '#7ef0c1' : '#ffd166');

    if (cleared.length > 0) {
      let bonus = 0;
      let danger = false;
      for (const c of cleared) {
        if (colLen[c] >= CFG.MAX_STACK - 1) {
          bonus += CFG.DANGER_CLEAR_BONUS;
          danger = true;
        } else {
          bonus += CFG.COLUMN_CLEAR_BONUS;
        }
      }
      state.score += bonus;
      board.floats.push({
        x: CFG.W / 2, y: 300,
        text: danger ? `DANGER CLEAR! +${bonus}` : `COLUMN CLEAR! +${bonus}`,
        life: 1.4, color: danger ? '#ff8fa3' : '#7ef0c1', size: 34,
      });
      events |= EVENT_COLUMN_CLEAR;
    }
    if (state.combo >= 3 && !(events & EVENT_FEVER)) {
      setBanner(`COMBO x${state.combo}!`, `${word}  +${points}`, '#7ef0c1', 1.2);
    } else if (word.length >= 6 && !(events & EVENT_FEVER)) {
      setBanner(`${word}!`, `+${points} points`, '#ffd166', 1.1);
    }

    // Level up: completing all 3 missions (+500), or every WORDS_PER_LEVEL words
    // as a fallback so a stalled mission can never soft-lock progression.
    if (mission && state.missions.every((m) => m.done)) {
      state.score += CFG.MISSION_ALL_BONUS;
      levelUp('MISSIONS COMPLETE!');
      events |= EVENT_LEVEL;
    } else if (state.wordsFound % CFG.WORDS_PER_LEVEL === 0) {
      levelUp();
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
    if (state.freezeT > 0) state.freezeT = Math.max(0, state.freezeT - dt);
    if (state.feverT > 0) state.feverT = Math.max(0, state.feverT - dt);
    board.update(dt, false, state.freezeT > 0);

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
    shuffle,
    hintWild,
    step,
    setBanner,
    gameOver,
    // Test / screenshot helpers.
    letterValue,
    isWord,
  };
}
