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
  SPAWN_MS_START: 1150,
  SPAWN_MS_MIN: 480,
  SPAWN_MS_FACTOR: 0.92, // per level
  FALL_SPEED_START: 95, // px / s
  FALL_SPEED_PER_LEVEL: 14,
  MAX_STACK: 7, // a column that reaches this many tiles ends the game

  // Rules
  ROUND_SECONDS: 120,
  MIN_WORD: 3,
  WORDS_PER_LEVEL: 6,
  COMBO_WINDOW_MS: 6000,
  COLUMN_CLEAR_BONUS: 100,
  MAX_COMBO: 8,

  // Missions: each level has 3 target words; completing one pays a bonus,
  // completing all three levels up immediately (+500).
  MISSIONS_PER_LEVEL: 3,
  MISSION_BONUS: 150,
  MISSION_ALL_BONUS: 500,
  // Spawn bias: letters of undone mission words get this extra weight.
  MISSION_SPAWN_BOOST: 3,

  // Special tiles (assigned in board.spawnTile; kinds only decorate letters).
  GOLD_CHANCE: 0.06, // letter value x2
  FREEZE_CHANCE: 0.04, // word using one freezes the rain
  WILD_CHANCE: 0.025, // displays ★, becomes any typed letter
  FREEZE_SECONDS: 5,

  // Fever: combo >= 5 starts an 8 s window where word points are x2.
  FEVER_COMBO: 5,
  FEVER_SECONDS: 8,

  // Danger clear: emptying a column that was at MAX_STACK-1 or taller.
  DANGER_CLEAR_BONUS: 250,

  // Shuffle: re-deal resting letters, once per level.
  SHUFFLES_PER_LEVEL: 1,

  // Right margin panel (board ends at x=939; free space x 955..1264).
  PANEL_X: 955,
  PANEL_W: 309,
  SHUFFLE_BTN: { x: 955, y: 352, w: 309, h: 48 },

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

  // Length bonus multiplier by word length
  LENGTH_BONUS: { 3: 1, 4: 1.5, 5: 2, 6: 2.5, 7: 3 },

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
