// LETTERFALL — tuning constants. All gameplay numbers live here.
export const CFG = {
  W: 1280,
  H: 720,

  // Board geometry
  COLS: 8,
  TILE: 66,
  GAP: 10,
  BOARD_TOP: 128,
  BOARD_BOTTOM: 636,
  BOARD_X0: 341, // (1280 - (8*76 - 10)) / 2
  DANGER_Y: 170,

  // Rain
  SPAWN_MS_START: 2000, // one tile every 2 s at level 1: a weak player must
  // be able to keep up by catching alone, so the rain starts slow and only
  // speeds up as words are completed (per-level factor below).
  SPAWN_MS_MIN: 480,
  SPAWN_MS_FACTOR: 0.92, // per level
  FALL_SPEED_START: 80, // px / s
  FALL_SPEED_PER_LEVEL: 14,
  MAX_STACK: 7, // a column that reaches this many tiles costs a life

  // Rules (R3 "SPELL CHASE": catch the target word's letters, in order)
  ROUND_SECONDS: 120,
  MIN_WORD: 3, // dictionary words are 3+ letters (words.js isWord uses this)
  LIVES: 3, // hearts; a column overflow costs 1 life instead of ending the game
  OVERFLOW_PAUSE_S: 1, // rain freezes this long after an overflow
  COMBO_WINDOW_MS: 6000, // a catch within this window of the last one raises combo
  COLUMN_CLEAR_BONUS: 100,
  MAX_COMBO: 8,
  // Target words: start at 3 letters, +1 every 2 words completed, cap 7.
  TARGET_LEN_START: 3,
  TARGET_LEN_MAX: 7,
  TARGET_LEN_EVERY: 2,
  // Completing a target word pays word value x10 + a level bonus.
  WORD_BONUS_MULT: 10,
  LEVEL_BONUS: 25,
  // Level up every 3 words completed: the rain falls faster.
  LEVEL_WORDS: 3,
  // Spawn bias: letters of the target word's remaining letters get extra weight.
  TARGET_SPAWN_BOOST: 5,
  // And every Nth spawn is FORCED to be the next needed letter when it is not
  // already on the board, so the player is never stuck waiting on one letter.
  FORCED_LETTER_EVERY: 2,

  // Right margin panel (board ends at x=939; free space x 955..1264).
  PANEL_X: 955,
  PANEL_W: 309,

  // Letter values (Scrabble-like: rare letters are worth more)
  LETTER_VALUES: {
    A: 1, B: 3, C: 3, D: 2, E: 1, F: 4, G: 2, H: 4, I: 1, J: 8, K: 5, L: 1, M: 3,
    N: 1, O: 1, P: 3, Q: 10, R: 1, S: 1, T: 1, U: 1, V: 4, W: 4, X: 8, Y: 4, Z: 10,
  },
  // Spawn weight per letter (English frequency, biased so words stay formable)
  LETTER_WEIGHTS: {
    A: 9, B: 2, C: 2, D: 4, E: 12, F: 2, G: 3, H: 2, I: 9, J: 1, K: 1, L: 4, M: 2,
    N: 6, O: 8, P: 2, Q: 1, R: 6, S: 4, T: 6, U: 4, V: 2, W: 2, X: 1, Y: 2, Z: 1,
  },

  // Colours
  COLORS: {
    bgTop: '#0b1030',
    bgMid: '#1b2350',
    bgBottom: '#2c1e5e',
    hudBg: 'rgba(8,10,32,0.72)',
    hudText: '#eef2ff',
    hudDim: '#9aa7e0',
    accent: '#ffd166',
    accent2: '#7ef0c1',
    danger: '#ff5d73',
    dangerLine: 'rgba(255,93,115,0.85)',
    wordBarBg: 'rgba(10,12,40,0.78)',
    // tile fill by letter value: 1,2,3,4,5,8,10
    tileByValue: {
      1: ['#3d7bd9', '#2b5cb0'],
      2: ['#2fae8f', '#1f8a70'],
      3: ['#8a5fd6', '#6d3fb8'],
      4: ['#e07b39', '#b85c22'],
      5: ['#d94f8a', '#b03568'],
      8: ['#e0b93a', '#b8931f'],
      10: ['#e05252', '#b02e2e'],
    },
    matchedGlow: '#ffe066',
    popFlash: '#ffffff',
  },
};

// Column x for a column index (left edge of the tile).
export function colX(col) {
  return CFG.BOARD_X0 + col * (CFG.TILE + CFG.GAP);
}
// Resting y (top edge) of the tile at stack position `slot` (0 = bottom).
export function slotY(slot) {
  return CFG.BOARD_BOTTOM - CFG.TILE - slot * (CFG.TILE + CFG.GAP);
}
