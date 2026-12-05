// The falling-letter board: 8 columns of tiles that rain from the top and stack.
// A tile is { id, letter, value, col, slot, y, state: 'falling'|'rest'|'popping',
// popT, matched, wobble, kind: null|'gold'|'freeze'|'wild' }.
//   gold:   letter value x2 (stored doubled at creation), gold border + x2 badge.
//   freeze: a valid word using one freezes the rain for a few seconds.
//   wild:   displays ★, value 1; typing a letter with no exact tile assigns it.
import { CFG, colX, slotY } from './config.js';
import { letterValue } from './words.js';
import { pickWeighted } from './rng.js';

let nextId = 1;

export function createBoard(rng) {
  const columns = Array.from({ length: CFG.COLS }, () => []);
  const particles = []; // {x,y,vx,vy,life,maxLife,color,size}
  const floats = []; // floating score text {x,y,text,life,color,size}
  let spawnTimer = 0.6; // first tile comes quickly so the board is never empty
  let fallSpeed = CFG.FALL_SPEED_START;
  let spawnMs = CFG.SPAWN_MS_START;
  let missionLetters = []; // letters of undone mission words get extra spawn weight

  function rollKind() {
    const r = rng();
    if (r < CFG.WILD_CHANCE) return 'wild';
    if (r < CFG.WILD_CHANCE + CFG.FREEZE_CHANCE) return 'freeze';
    if (r < CFG.WILD_CHANCE + CFG.FREEZE_CHANCE + CFG.GOLD_CHANCE) return 'gold';
    return null;
  }

  function makeTile(letter, col, kind = null) {
    if (kind === 'wild') return {
      id: nextId++,
      letter: '★',
      value: 1,
      col,
      slot: -1,
      y: CFG.BOARD_TOP - CFG.TILE - 8,
      state: 'falling',
      popT: 0,
      matched: false,
      wobble: 0,
      kind: 'wild',
    };
    const value = letterValue(letter) * (kind === 'gold' ? 2 : 1);
    return {
      id: nextId++,
      letter,
      value,
      col,
      slot: -1,
      y: CFG.BOARD_TOP - CFG.TILE - 8,
      state: 'falling',
      popT: 0,
      matched: false,
      wobble: 0,
      kind,
    };
  }

  function spawnTile() {
    // Prefer columns with room; a full column is skipped for this spawn.
    const roomy = [];
    for (let c = 0; c < CFG.COLS; c++) if (columns[c].length < CFG.MAX_STACK) roomy.push(c);
    if (roomy.length === 0) return false;
    const col = roomy[Math.floor(rng() * roomy.length)];
    // Mission bias: letters of undone mission words spawn more often.
    let weights = CFG.LETTER_WEIGHTS;
    if (missionLetters.length > 0) {
      weights = { ...CFG.LETTER_WEIGHTS };
      for (const ch of missionLetters) {
        weights[ch] = (weights[ch] || 1) * CFG.MISSION_SPAWN_BOOST;
      }
    }
    const letter = pickWeighted(rng, weights);
    columns[col].push(makeTile(letter, col, rollKind()));
    return true;
  }

  function landTile(tile) {
    tile.state = 'rest';
    tile.slot = columns[tile.col].indexOf(tile);
    tile.y = slotY(tile.slot);
  }

  function burst(x, y, color, count, speed) {
    for (let i = 0; i < count; i++) {
      const a = rng() * Math.PI * 2;
      const s = speed * (0.4 + rng() * 0.8);
      particles.push({
        x, y,
        vx: Math.cos(a) * s,
        vy: Math.sin(a) * s - 60,
        life: 0.55 + rng() * 0.35,
        maxLife: 0.9,
        color,
        size: 3 + rng() * 5,
      });
    }
  }

  // frozen: screenshot mode — nothing moves at all.
  // rainPaused: freeze-tile effect — no spawning, no falling, but popping,
  // particles and floating text keep animating.
  function update(dt, frozen, rainPaused = false) {
    if (!frozen && !rainPaused) {
      spawnTimer -= dt;
      if (spawnTimer <= 0) {
        spawnTile();
        spawnTimer = spawnMs / 1000;
      }
    }
    for (let c = 0; c < CFG.COLS; c++) {
      const colTiles = columns[c];
      for (let i = 0; i < colTiles.length; i++) {
        const t = colTiles[i];
        if (t.state === 'falling') {
          if (frozen || rainPaused) continue;
          t.y += fallSpeed * dt;
          const target = slotY(i);
          if (t.y >= target) landTile(t);
        } else if (t.state === 'popping') {
          if (!frozen) t.popT += dt;
          if (t.popT >= 0.35) colTiles.splice(i, 1);
        }
      }
      // Re-slot resting tiles after removals so the stack closes up.
      if (!frozen) {
        for (let i = 0; i < colTiles.length; i++) {
          const t = colTiles[i];
          if (t.state === 'rest') {
            t.slot = i;
            t.y = slotY(i);
          }
        }
      }
    }
    if (!frozen) {
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life -= dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 320 * dt;
        if (p.life <= 0) particles.splice(i, 1);
      }
      for (let i = floats.length - 1; i >= 0; i--) {
        const f = floats[i];
        f.life -= dt;
        f.y -= 42 * dt;
        if (f.life <= 0) floats.splice(i, 1);
      }
    }
  }

  function tileCenter(t) {
    return { x: colX(t.col) + CFG.TILE / 2, y: t.y + CFG.TILE / 2 };
  }

  return {
    columns,
    particles,
    floats,

    update,
    spawnTile,

    setRain(fall, spawn) {
      fallSpeed = fall;
      spawnMs = spawn;
    },

    /** The tallest column height (resting + falling tiles). */
    maxStack() {
      let m = 0;
      for (const c of columns) m = Math.max(m, c.length);
      return m;
    },

    /** True when any column has reached the overflow limit. */
    isOverflowing() {
      return this.maxStack() >= CFG.MAX_STACK;
    },

    /** All tiles on the board, bottom-up per column. */
    allTiles() {
      const out = [];
      for (const c of columns) for (const t of c) out.push(t);
      return out;
    },

    /** Find the first unmatched, non-popping tile with this letter (resting first). */
    findTile(letter) {
      let falling = null;
      for (const c of columns) {
        for (const t of c) {
          if (t.state === 'popping' || t.matched || t.letter !== letter) continue;
          if (t.state === 'rest') return t;
          if (!falling) falling = t;
        }
      }
      return falling;
    },

    /** First unmatched wild tile (resting first, else falling), or null. */
    findWild() {
      let falling = null;
      for (const c of columns) {
        for (const t of c) {
          if (t.state === 'popping' || t.matched || t.kind !== 'wild') continue;
          if (t.state === 'rest') return t;
          if (!falling) falling = t;
        }
      }
      return falling;
    },

    /** Letters of undone mission words, for the spawn bias. */
    setMissionLetters(letters) {
      missionLetters = letters.slice();
    },

    /**
     * Shuffle the LETTERS of resting tiles among themselves. Kinds stay with
     * their tiles and values are recomputed (gold doubles, wild resets to ★).
     * The in-progress word must already be cleared by the caller.
     */
    shuffleResting() {
      const rest = [];
      for (const c of columns) {
        for (const t of c) {
          if (t.state !== 'rest') continue;
          if (t.kind === 'wild') {
            // An assigned wild tile goes back to ★; it never enters the pool.
            t.letter = '★';
            t.value = 1;
            t.matched = false;
          } else {
            rest.push(t);
          }
        }
      }
      const letters = rest.map((t) => t.letter);
      // Fisher-Yates with the game RNG.
      for (let i = letters.length - 1; i > 0; i--) {
        const j = Math.floor(rng() * (i + 1));
        [letters[i], letters[j]] = [letters[j], letters[i]];
      }
      rest.forEach((t, i) => {
        t.letter = letters[i];
        t.value = letterValue(t.letter) * (t.kind === 'gold' ? 2 : 1);
        t.matched = false;
      });
      return rest.length;
    },

    /** Pop the given tiles: burst particles + floating text, then remove them. */
    popTiles(tiles, floatText, floatColor) {
      const clearedCols = new Set();
      for (const t of tiles) {
        const c = tileCenter(t);
        burst(c.x, c.y, '#ffe066', 14, 190);
        burst(c.x, c.y, '#ffffff', 6, 120);
        t.state = 'popping';
        t.popT = 0;
        t.matched = false;
      }
      // Column-clear check happens after the pop animation removes the tiles;
      // record which columns are about to empty.
      for (const t of tiles) {
        const remaining = columns[t.col].filter((o) => o.state !== 'popping').length;
        if (remaining === 0) clearedCols.add(t.col);
      }
      if (floatText) {
        const first = tiles[0];
        const c = first ? tileCenter(first) : { x: CFG.W / 2, y: CFG.H / 2 };
        floats.push({ x: c.x, y: c.y - 20, text: floatText, life: 1.1, color: floatColor || '#ffd166', size: 30 });
      }
      return [...clearedCols];
    },

    /** Tile at logical board coordinates (for mouse clicks). Returns null when none. */
    tileAt(lx, ly) {
      for (let c = 0; c < CFG.COLS; c++) {
        const x0 = colX(c);
        if (lx < x0 || lx > x0 + CFG.TILE) continue;
        for (const t of columns[c]) {
          if (t.state === 'popping') continue;
          if (ly >= t.y && ly <= t.y + CFG.TILE) return t;
        }
      }
      return null;
    },

    /** Deterministic placement for screenshot scenes: tiles per column, bottom-up.
     * Each entry is a letter string, or {letter, kind} for a special tile. */
    placeTiles(layout) {
      for (let c = 0; c < CFG.COLS; c++) columns[c].length = 0;
      particles.length = 0;
      floats.length = 0;
      layout.forEach((letters, c) => {
        letters.forEach((entry, slot) => {
          const letter = typeof entry === 'string' ? entry : entry.letter;
          const kind = typeof entry === 'string' ? null : (entry.kind || null);
          const t = makeTile(letter, c, kind);
          t.state = 'rest';
          t.slot = slot;
          t.y = slotY(slot);
          columns[c].push(t);
        });
      });
    },

    clear() {
      for (const c of columns) c.length = 0;
      particles.length = 0;
      floats.length = 0;
    },
  };
}
