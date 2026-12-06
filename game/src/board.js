// The falling-letter board: 8 columns of tiles that rain from the top and stack.
// A tile is { id, letter, value, col, slot, y, state: 'falling'|'rest'|'popping',
// popT, matched, wobble, kind: null }.
// R3 spawns plain tiles only: no special kinds.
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
  let missionLetters = []; // letters of the target word still to catch, for the spawn bias
  let spawnCount = 0; // every FORCED_LETTER_EVERY-th spawn delivers the next needed letter

  function makeTile(letter, col, kind = null) {
    const value = letterValue(letter);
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
    // Forced delivery: every Nth spawn is the next needed letter (the first
    // of the remaining target letters) when it is not already on the board,
    // so the player is never stuck waiting on one letter.
    spawnCount += 1;
    const need = missionLetters[0];
    let letter;
    if (need && spawnCount % CFG.FORCED_LETTER_EVERY === 0 && !hasLetter(need)) {
      letter = need;
    } else {
      // Target bias: letters of the target word still to catch spawn more often.
      let weights = CFG.LETTER_WEIGHTS;
      if (missionLetters.length > 0) {
        weights = { ...CFG.LETTER_WEIGHTS };
        for (const ch of missionLetters) {
          weights[ch] = (weights[ch] || 1) * CFG.TARGET_SPAWN_BOOST;
        }
      }
      letter = pickWeighted(rng, weights);
    }
    columns[col].push(makeTile(letter, col, null));
    return true;
  }

  /** True when a non-popping tile with this letter is on the board. */
  function hasLetter(letter) {
    for (const c of columns) {
      for (const t of c) {
        if (t.state !== 'popping' && t.letter === letter) return true;
      }
    }
    return false;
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
  // rainPaused: overflow pause — no spawning, no falling, but popping,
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
          if (t.popT >= 0.35) { colTiles.splice(i, 1); i--; } // step back: splice shifts the next tile into i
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

    /** Letters of the target word still to catch, for the spawn bias. */
    setTargetLetters(letters) {
      missionLetters = letters.slice();
    },

    /**
     * Pop every tile in a column (overflow: the tallest column is cleared,
     * no points). Returns the number of tiles popped.
     */
    popColumn(col) {
      const tiles = columns[col].slice();
      for (const t of tiles) {
        const c = tileCenter(t);
        burst(c.x, c.y, '#ff5d73', 10, 170);
        t.state = 'popping';
        t.popT = 0;
        t.matched = false;
      }
      return tiles.length;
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
     * Each entry is a letter string, or {letter, kind} (kind is kept for
     * compatibility; R3 play never assigns one). */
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
