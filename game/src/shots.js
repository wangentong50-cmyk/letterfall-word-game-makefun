// The screenshot scenes behind ?shot=title|play|combo|finish.
// Each one builds a REAL game state through the actual game code (never fake
// drawing): a fresh game is started, tiles are placed with a seeded RNG, letters
// are caught through the real input path, and the state is then frozen so the
// frame the screenshot catches is exactly the staged moment.
import { CFG } from './config.js';
import { SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE } from './game.js';
import { pickWeighted } from './rng.js';

// A full-ish mid-game board, deterministic for a seed, with the letters of `word`
// guaranteed to be present (top of columns 0..n-1) so it can be half-caught.
function seededLayout(game, word) {
  const rng = game.rng;
  const layout = [];
  for (let c = 0; c < CFG.COLS; c++) {
    const n = 2 + Math.floor(rng() * 3); // 2-4 tiles per column
    const col = [];
    for (let i = 0; i < n; i++) col.push(pickWeighted(rng, CFG.LETTER_WEIGHTS));
    layout.push(col);
  }
  // Force the word's letters onto the board, one per column, on top of each stack.
  [...word].forEach((ch, i) => {
    layout[i % CFG.COLS].push(ch);
  });
  return layout;
}

function freeze(game) {
  game.state.frozen = true;
}

function popOneTile(game, col, slot) {
  const t = game.board.columns[col]?.[slot];
  if (!t) return;
  t.state = 'popping';
  t.popT = 0.15;
  const cx = 341 + col * 76 + 33;
  const cy = 636 - 66 - slot * 76 + 33;
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2;
    game.board.particles.push({
      x: cx, y: cy,
      vx: Math.cos(a) * 170, vy: Math.sin(a) * 170 - 50,
      life: 0.7, maxLife: 0.9, color: i % 2 ? '#ffe066' : '#ffffff', size: 4 + (i % 3),
    });
  }
}

function setStats(game, { score, combo, level, timeLeft, wordsFound, words, lives }) {
  const s = game.state;
  if (score !== undefined) s.score = score;
  if (combo !== undefined) { s.combo = combo; s.bestCombo = Math.max(s.bestCombo, combo); }
  if (level !== undefined) s.level = level;
  if (timeLeft !== undefined) s.timeLeft = timeLeft;
  if (wordsFound !== undefined) s.wordsFound = wordsFound;
  if (words) s.words = words;
  if (lives !== undefined) s.lives = lives;
}

/** Set the target word for a scene (and the spawn bias for its letters). */
function setTarget(game, word) {
  const s = game.state;
  s.target = word;
  s.targetProgress = 0;
  game.board.setTargetLetters(word.split(''));
}

/** Set `game` to the named scene and return the screen to draw and the best score. */
export function stageShot(name, game) {
  game.reset();
  if (name === 'play') {
    game.start();
    game.board.placeTiles(seededLayout(game, 'GARDEN'));
    setTarget(game, 'GARDEN');
    // Half-catch GARDEN through the real path: three letters lit green, the
    // next one (D) pulsing gold, one tile mid-pop beside them.
    for (const ch of 'GAR') game.typeLetter(ch);
    popOneTile(game, 6, 1);
    setStats(game, {
      score: 340, combo: 3, level: 2, timeLeft: 72, wordsFound: 5,
      words: [{ word: 'RAIN', points: 84 }, { word: 'GOLD', points: 96 }, { word: 'SUN', points: 42 }],
      lives: 3,
    });
    freeze(game);
    return { screen: SCREEN_PLAY, best: 340 };
  }
  if (name === 'combo') {
    game.start();
    game.board.placeTiles(seededLayout(game, 'RAINBOW'));
    setTarget(game, 'RAINBOW');
    // RAIN caught, combo x6, one life already lost to an overflow.
    for (const ch of 'RAIN') game.typeLetter(ch);
    setStats(game, {
      score: 1250, combo: 6, level: 3, timeLeft: 54, wordsFound: 11,
      words: [{ word: 'RAINBOW', points: 260 }, { word: 'GARDEN', points: 148 }, { word: 'LIGHT', points: 132 }],
      lives: 2,
    });
    game.state.bestCombo = 6;
    game.setBanner('COMBO x6!', 'RAINBOW  +260', '#7ef0c1', 1.6);
    popOneTile(game, 5, 2);
    popOneTile(game, 7, 1);
    game.board.floats.push({ x: CFG.W / 2, y: 440, text: '+260', life: 1.1, color: '#7ef0c1', size: 34 });
    freeze(game);
    return { screen: SCREEN_PLAY, best: 1250 };
  }
  if (name === 'finish') {
    game.start();
    game.board.placeTiles(seededLayout(game, 'LETTER'));
    setTarget(game, 'LETTER');
    setStats(game, {
      score: 1840, combo: 1, level: 4, timeLeft: 37, wordsFound: 23,
      words: [{ word: 'RAINBOW', points: 260 }, { word: 'GARDEN', points: 148 }],
      lives: 0,
    });
    const s = game.state;
    s.longestWord = 'RAINBOW';
    s.bestWord = 'RAINBOW';
    s.bestWordPoints = 260;
    s.bestCombo = 5;
    s.overReason = 'lives';
    s.screen = SCREEN_OVER;
    freeze(game);
    return { screen: SCREEN_OVER, best: 1840 };
  }
  // title (default): a few tiles raining behind the how-to panel.
  game.start();
  game.board.placeTiles(seededLayout(game, 'LETTER'));
  game.state.screen = SCREEN_TITLE;
  freeze(game);
  return { screen: SCREEN_TITLE, best: 0 };
}
