// Drawing only: the game state in, pixels out. The 1280x720 playfield is scaled to
// fit the window and centred. Night-sky backdrop with stars, drifting clouds and rain
// streaks; glossy rounded letter tiles; glow on the next target letter; particle
// bursts; floating score text; HUD, target display, banners, title and game-over panels.
import { CFG, colX, slotY } from './config.js';
import { SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE } from './game.js';
import { makeRng } from './rng.js';

const FONT = 'system-ui, -apple-system, "Segoe UI", sans-serif';

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function createRenderer(canvas) {
  const ctx = canvas.getContext('2d');
  const view = { scale: 1, x: 0, y: 0, ratio: 1 };

  // Fixed star field + clouds, seeded once so the sky never flickers.
  const skyRng = makeRng(20261204);
  const stars = [];
  for (let i = 0; i < 130; i++) {
    stars.push({ x: skyRng() * CFG.W, y: skyRng() * CFG.H * 0.62, r: 0.6 + skyRng() * 1.7, tw: skyRng() * Math.PI * 2 });
  }
  const clouds = [];
  for (let i = 0; i < 6; i++) {
    clouds.push({ x: skyRng() * CFG.W, y: 40 + skyRng() * 130, s: 0.7 + skyRng() * 0.9, v: 6 + skyRng() * 10 });
  }
  const rain = [];
  for (let i = 0; i < 60; i++) {
    rain.push({ x: skyRng() * CFG.W, y: skyRng() * CFG.H, l: 14 + skyRng() * 18, v: 260 + skyRng() * 160 });
  }

  function resize() {
    const ratio = window.devicePixelRatio || 1;
    const width = Math.round(window.innerWidth * ratio);
    const height = Math.round(window.innerHeight * ratio);
    canvas.width = width;
    canvas.height = height;
    view.ratio = ratio;
    view.scale = Math.min(width / CFG.W, height / CFG.H);
    view.x = (width - CFG.W * view.scale) / 2;
    view.y = (height - CFG.H * view.scale) / 2;
  }

  const fonts = new Map();
  function font(size, weight = 700) {
    const key = `${weight}:${size}`;
    if (!fonts.has(key)) fonts.set(key, `${weight} ${size}px ${FONT}`);
    return fonts.get(key);
  }
  function text(value, x, y, size, color, align = 'left', weight = 700) {
    ctx.font = font(size, weight);
    ctx.fillStyle = color;
    ctx.textAlign = align;
    ctx.textBaseline = 'alphabetic';
    ctx.fillText(value, x, y);
  }

  function drawSky(now) {
    const g = ctx.createLinearGradient(0, 0, 0, CFG.H);
    g.addColorStop(0, CFG.COLORS.bgTop);
    g.addColorStop(0.55, CFG.COLORS.bgMid);
    g.addColorStop(1, CFG.COLORS.bgBottom);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, CFG.W, CFG.H);

    // Stars (twinkle).
    for (const s of stars) {
      const a = 0.35 + 0.35 * Math.sin(now / 900 + s.tw);
      ctx.globalAlpha = a;
      ctx.fillStyle = '#dfe8ff';
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // Moon, in the free left margin so it never sits behind the HUD or the board.
    ctx.fillStyle = '#f5eeda';
    ctx.beginPath();
    ctx.arc(118, 196, 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(11,16,48,0.35)';
    ctx.beginPath();
    ctx.arc(109, 189, 6, 0, Math.PI * 2);
    ctx.arc(126, 204, 4, 0, Math.PI * 2);
    ctx.fill();

    // Drifting clouds.
    ctx.fillStyle = 'rgba(148,163,230,0.10)';
    for (const c of clouds) {
      const cx = ((c.x + (now / 1000) * c.v) % (CFG.W + 220)) - 110;
      ctx.beginPath();
      ctx.ellipse(cx, c.y, 90 * c.s, 20 * c.s, 0, 0, Math.PI * 2);
      ctx.ellipse(cx + 50 * c.s, c.y + 8, 60 * c.s, 15 * c.s, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Rain streaks.
    ctx.strokeStyle = 'rgba(174,196,255,0.16)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    for (const r of rain) {
      const y = (r.y + (now / 1000) * r.v) % (CFG.H + 40);
      ctx.moveTo(r.x, y);
      ctx.lineTo(r.x - 3, y + r.l);
    }
    ctx.stroke();
  }

  function drawTile(t, now) {
    const x = colX(t.col);
    const y = t.y;
    const [c1, c2] = CFG.COLORS.tileByValue[t.value] || CFG.COLORS.tileByValue[1];
    let scale = 1;
    let alpha = 1;
    let flash = 0;
    if (t.state === 'popping') {
      const k = t.popT / 0.35;
      scale = 1 + k * 0.3;
      alpha = 1 - k * 0.45; // stays bright: a pop is a flash, not a fade to a hole
      flash = k * 0.55;
    }
    const cx = x + CFG.TILE / 2;
    const cy = y + CFG.TILE / 2;
    const w = CFG.TILE * scale;
    const h = CFG.TILE * scale;

    ctx.save();
    ctx.globalAlpha = alpha;
    const g = ctx.createLinearGradient(x, y, x, y + CFG.TILE);
    g.addColorStop(0, c1);
    g.addColorStop(1, c2);
    ctx.fillStyle = g;
    roundRect(ctx, cx - w / 2, cy - h / 2, w, h, 13 * scale);
    ctx.fill();
    ctx.shadowBlur = 0;
    // Glossy top edge.
    ctx.fillStyle = 'rgba(255,255,255,0.28)';
    roundRect(ctx, cx - w / 2 + 4, cy - h / 2 + 4, w - 8, h * 0.32, 9 * scale);
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = 'rgba(255,255,255,0.35)';
    roundRect(ctx, cx - w / 2, cy - h / 2, w, h, 13 * scale);
    ctx.stroke();
    // Letter + value.
    text(t.letter, cx, cy + 15, 36, '#ffffff', 'center', 800);
    text(String(t.value), cx + w / 2 - 9, cy + h / 2 - 7, 13, 'rgba(255,255,255,0.85)', 'right', 700);
    // White flash while popping.
    if (flash > 0) {
      ctx.fillStyle = `rgba(255,255,255,${flash})`;
      roundRect(ctx, cx - w / 2, cy - h / 2, w, h, 13 * scale);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawBoard(state) {
    const C = CFG.COLORS;
    // Board backdrop panel.
    ctx.fillStyle = 'rgba(8,10,32,0.45)';
    roundRect(ctx, CFG.BOARD_X0 - 16, CFG.BOARD_TOP - 14, CFG.COLS * (CFG.TILE + CFG.GAP) - CFG.GAP + 32, CFG.BOARD_BOTTOM - CFG.BOARD_TOP + 28, 18);
    ctx.fill();
    // Column guides.
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.lineWidth = 1;
    for (let c = 0; c <= CFG.COLS; c++) {
      const x = CFG.BOARD_X0 - 8 + c * (CFG.TILE + CFG.GAP) - (c === CFG.COLS ? CFG.GAP : 0);
      ctx.beginPath();
      ctx.moveTo(x, CFG.BOARD_TOP - 6);
      ctx.lineTo(x, CFG.BOARD_BOTTOM + 6);
      ctx.stroke();
    }
    // Danger line: a column reaching it costs a life.
    const danger = state.board.maxStack() >= CFG.MAX_STACK - 1;
    ctx.strokeStyle = danger ? C.danger : C.dangerLine;
    ctx.lineWidth = danger ? 4 : 2;
    ctx.setLineDash([10, 8]);
    ctx.beginPath();
    ctx.moveTo(CFG.BOARD_X0 - 16, CFG.DANGER_Y);
    ctx.lineTo(CFG.BOARD_X0 + CFG.COLS * (CFG.TILE + CFG.GAP) + 16, CFG.DANGER_Y);
    ctx.stroke();
    ctx.setLineDash([]);
    text('DANGER', CFG.BOARD_X0 - 16, CFG.DANGER_Y - 8, 13, danger ? C.danger : 'rgba(255,93,115,0.7)', 'left', 800);
  }

  function fmtTime(sec) {
    const s = Math.max(0, Math.ceil(sec));
    return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  }

  function drawHud(state, now) {
    const C = CFG.COLORS;
    ctx.fillStyle = C.hudBg;
    roundRect(ctx, 16, 12, CFG.W - 32, 52, 14);
    ctx.fill();
    const lowTime = state.timeLeft <= 15 && state.screen === SCREEN_PLAY;
    text('SCORE', 44, 30, 12, C.hudDim, 'left', 800);
    text(String(state.score), 44, 56, 26, C.hudText, 'left', 800);
    text('COMBO', 220, 30, 12, C.hudDim, 'left', 800);
    const comboColor = state.combo >= 3 ? '#7ef0c1' : state.combo >= 2 ? C.accent : C.hudText;
    text(`x${state.combo}`, 220, 56, 26, comboColor, 'left', 800);
    // Combo countdown meter: time left in the 6 s combo window (full when frozen).
    if (state.combo > 1) {
      const frac = state.frozen
        ? 1
        : Math.max(0, Math.min(1, 1 - (now - state.lastCaughtAt) / CFG.COMBO_WINDOW_MS));
      ctx.fillStyle = 'rgba(255,255,255,0.18)';
      roundRect(ctx, 220, 60, 100, 4, 2);
      ctx.fill();
      ctx.fillStyle = comboColor;
      roundRect(ctx, 220, 60, 100 * frac, 4, 2);
      ctx.fill();
    }
    text('TIME', 380, 30, 12, C.hudDim, 'left', 800);
    text(fmtTime(state.timeLeft), 380, 56, 26, lowTime ? C.danger : C.hudText, 'left', 800);
    text('LEVEL', 540, 30, 12, C.hudDim, 'left', 800);
    text(String(state.level), 540, 56, 26, C.hudText, 'left', 800);
    text('WORDS', 680, 30, 12, C.hudDim, 'left', 800);
    text(String(state.wordsFound), 680, 56, 26, C.hudText, 'left', 800);
    text('LIVES', 800, 30, 12, C.hudDim, 'left', 800);
    const hearts = '♥'.repeat(Math.max(0, state.lives)) + '♡'.repeat(Math.max(0, CFG.LIVES - state.lives));
    text(hearts, 800, 56, 26, '#ff5d73', 'left', 800);
    // Recent words, right side of the HUD.
    const recent = state.words.slice(0, 3).map((w) => w.word).join('  ·  ');
    if (recent) {
      text('LAST WORDS', 1236, 30, 12, C.hudDim, 'right', 800);
      text(recent, 1236, 56, 20, C.accent2, 'right', 700);
    }
  }

  // The big target word: caught letters green, the next letter pulsing gold.
  function drawTarget(state, now) {
    const C = CFG.COLORS;
    const y0 = 72;
    const h = 46;
    ctx.fillStyle = 'rgba(8,10,32,0.60)';
    roundRect(ctx, CFG.BOARD_X0 - 16, y0, CFG.COLS * (CFG.TILE + CFG.GAP) - CFG.GAP + 32, h, 12);
    ctx.fill();
    const word = state.target || '';
    if (!word) return;
    text('TARGET', CFG.BOARD_X0 - 2, y0 + 30, 15, C.hudDim, 'left', 900);
    const bw = 38;
    const gap = 8;
    const total = word.length * bw + (word.length - 1) * gap;
    let x = CFG.W / 2 - total / 2;
    const pulse = 0.7 + 0.3 * Math.sin(now / 200);
    for (let i = 0; i < word.length; i++) {
      const caught = i < state.targetProgress;
      const next = i === state.targetProgress;
      ctx.save();
      if (next) {
        ctx.shadowColor = '#ffd166';
        ctx.shadowBlur = 16 * pulse;
      }
      ctx.fillStyle = caught ? '#2fae8f' : next ? '#e0b93a' : 'rgba(255,255,255,0.14)';
      roundRect(ctx, x, y0 + 4, bw, bw, 9);
      ctx.fill();
      ctx.restore();
      ctx.lineWidth = next ? 3 : 1.5;
      ctx.strokeStyle = next ? '#ffd166' : caught ? '#7ef0c1' : 'rgba(255,255,255,0.25)';
      roundRect(ctx, x, y0 + 4, bw, bw, 9);
      ctx.stroke();
      text(word[i], x + bw / 2, y0 + 33, 26, caught || next ? '#ffffff' : 'rgba(238,242,255,0.55)', 'center', 800);
      x += bw + gap;
    }
    text(`${state.targetProgress}/${word.length}`, CFG.BOARD_X0 + CFG.COLS * (CFG.TILE + CFG.GAP) + 2, y0 + 30, 15, C.hudDim, 'right', 800);
  }

  // Right margin: words caught so far, newest first.
  function drawSidePanel(state) {
    const C = CFG.COLORS;
    const x = CFG.PANEL_X;
    const w = CFG.PANEL_W;
    const h = Math.min(168 + Math.max(0, state.words.length - 4) * 30, 430);
    ctx.fillStyle = 'rgba(8,10,32,0.55)';
    roundRect(ctx, x, 128, w, h, 16);
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = 'rgba(255,209,102,0.35)';
    roundRect(ctx, x, 128, w, h, 16);
    ctx.stroke();
    text('WORDS CAUGHT', x + 18, 158, 18, C.accent, 'left', 900);
    text(String(state.wordsFound), x + w - 18, 158, 18, C.accent2, 'right', 800);
    if (state.words.length === 0) {
      text('Catch a word to see it here.', x + 18, 196, 16, C.hudDim, 'left', 600);
      text('Type the next letter of the', x + 18, 222, 16, C.hudDim, 'left', 600);
      text('target word — or click its tile.', x + 18, 248, 16, C.hudDim, 'left', 600);
    } else {
      let my = 192;
      for (const entry of state.words.slice(0, 8)) {
        text('✓', x + 18, my, 20, '#7ef0c1', 'left', 900);
        text(entry.word, x + 48, my, 20, '#eef2ff', 'left', 800);
        text(`+${entry.points}`, x + w - 18, my, 18, C.accent2, 'right', 700);
        my += 30;
      }
    }
    if (state.bestWord) {
      text('BEST WORD', x + 18, 128 + h - 26, 14, C.hudDim, 'left', 800);
      text(`${state.bestWord}  +${state.bestWordPoints}`, x + w - 18, 128 + h - 26, 16, C.accent2, 'right', 800);
    }
  }

  function drawWordBar(state) {
    const C = CFG.COLORS;
    const y0 = 648;
    ctx.fillStyle = C.wordBarBg;
    roundRect(ctx, 16, y0, CFG.W - 32, 58, 14);
    ctx.fill();
    const next = state.target && state.targetProgress < state.target.length
      ? state.target[state.targetProgress]
      : '';
    if (next) {
      text('Next letter:', 44, y0 + 38, 20, C.hudDim, 'left', 600);
      text(next, 170, y0 + 40, 30, C.accent, 'left', 900);
      text('— type it or click its tile. A wrong letter only resets your combo.', 205, y0 + 38, 19, '#eef2ff', 'left', 600);
    } else {
      text('Type the letters of the target word, in order — or click their tiles.', 44, y0 + 38, 20, C.hudDim, 'left', 600);
    }
    text('M mute', CFG.W - 44, y0 + 38, 15, C.hudDim, 'right', 600);
  }

  function drawBanner(state) {
    const b = state.banner;
    if (!b) return;
    const a = Math.min(1, b.life / 0.4);
    ctx.save();
    ctx.globalAlpha = a;
    const cx = CFG.W / 2;
    const scale = 1 + Math.max(0, (1.2 - b.life)) * 0.15;
    ctx.translate(cx, 330);
    ctx.scale(scale, scale);
    ctx.font = font(64, 900);
    ctx.textAlign = 'center';
    ctx.lineWidth = 10;
    ctx.strokeStyle = 'rgba(8,10,32,0.85)';
    ctx.strokeText(b.text, 0, 0);
    ctx.fillStyle = b.color;
    ctx.fillText(b.text, 0, 0);
    if (b.sub) {
      ctx.font = font(24, 700);
      ctx.lineWidth = 6;
      ctx.strokeText(b.sub, 0, 38);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(b.sub, 0, 38);
    }
    ctx.restore();
  }

  function drawParticles(board) {
    for (const p of board.particles) {
      ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    for (const f of board.floats) {
      ctx.globalAlpha = Math.min(1, f.life / 0.5);
      text(f.text, f.x, f.y, f.size, f.color, 'center', 900);
    }
    ctx.globalAlpha = 1;
  }

  function drawPanel(x, y, w, h, title, titleColor) {
    ctx.fillStyle = 'rgba(8,10,34,0.88)';
    roundRect(ctx, x, y, w, h, 22);
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = 'rgba(255,209,102,0.45)';
    roundRect(ctx, x, y, w, h, 22);
    ctx.stroke();
    text(title, CFG.W / 2, y + 66, 54, titleColor, 'center', 900);
  }

  function drawTitle(state, best) {
    // Dim the board behind the panel.
    ctx.fillStyle = 'rgba(8,10,32,0.45)';
    ctx.fillRect(0, 0, CFG.W, CFG.H);
    const x = 250, y = 96, w = 780, h = 528;
    drawPanel(x, y, w, h, 'LETTERFALL', CFG.COLORS.accent);
    text('Type the letters of the target word, in order, before the columns fill up!', CFG.W / 2, y + 112, 21, '#eef2ff', 'center', 600);
    text('Catch every letter from the falling rain — 120 seconds per round.', CFG.W / 2, y + 142, 21, '#eef2ff', 'center', 600);
    const lines = [
      ['Type or click', 'the next letter to catch its tile and score points.'],
      ['Wrong letters', 'only reset your combo — no other penalty.'],
      ['3 lives', 'a column reaching the top costs one life, not the game.'],
      ['Finish a word', 'for a big bonus — targets get longer as you go.'],
      ['Level up', 'every 3 words: the rain falls faster.'],
      ['Combo', 'catch letters quickly to raise your multiplier to x8.'],
    ];
    let ly = y + 190;
    for (const [bold, rest] of lines) {
      text('★ ', 300, ly, 21, CFG.COLORS.accent, 'left', 800);
      text(bold, 328, ly, 21, '#ffffff', 'left', 800);
      const bw = ctx.measureText(bold).width;
      text(rest, 328 + bw + 8, ly, 21, '#c6cfee', 'left', 600);
      ly += 30;
    }
    text('CONTROLS', CFG.W / 2, ly + 16, 16, CFG.COLORS.hudDim, 'center', 800);
    text('Type letters  ·  Click tiles  ·  M mute  ·  Enter to start', CFG.W / 2, ly + 44, 19, '#eef2ff', 'center', 600);
    if (best > 0) text(`Best score: ${best}`, CFG.W / 2, ly + 78, 20, CFG.COLORS.accent2, 'center', 800);
    const pulse = 0.75 + 0.25 * Math.sin(performance.now() / 350);
    ctx.globalAlpha = pulse;
    text('— PRESS ENTER TO START —', CFG.W / 2, y + h - 30, 26, CFG.COLORS.accent, 'center', 900);
    ctx.globalAlpha = 1;
  }

  function drawOver(state, best) {
    ctx.fillStyle = 'rgba(8,10,32,0.55)';
    ctx.fillRect(0, 0, CFG.W, CFG.H);
    const x = 330, y = 120, w = 620, h = 480;
    const title = state.overReason === 'lives' ? 'OUT OF LIVES!' : "TIME'S UP!";
    drawPanel(x, y, w, h, title, CFG.COLORS.danger);
    text(`FINAL SCORE  ${state.score}`, CFG.W / 2, y + 122, 30, '#ffffff', 'center', 900);
    const rows = [
      ['Words completed', String(state.wordsFound)],
      ['Longest word', state.longestWord || '—'],
      ['Best word', state.bestWord ? `${state.bestWord}  (+${state.bestWordPoints})` : '—'],
      ['Best combo', `x${state.bestCombo}`],
      ['Level reached', String(state.level)],
    ];
    let ry = y + 170;
    for (const [label, value] of rows) {
      text(label, 420, ry, 22, CFG.COLORS.hudDim, 'left', 700);
      text(value, 860, ry, 22, '#ffffff', 'right', 800);
      ry += 36;
    }
    if (state.score >= best && state.score > 0) {
      text('★ NEW BEST SCORE! ★', CFG.W / 2, y + 392, 24, CFG.COLORS.accent, 'center', 900);
    }
    const pulse = 0.75 + 0.25 * Math.sin(performance.now() / 350);
    ctx.globalAlpha = pulse;
    text('— PRESS ENTER TO PLAY AGAIN —', CFG.W / 2, y + h - 32, 24, CFG.COLORS.accent, 'center', 900);
    ctx.globalAlpha = 1;
  }

  /** Paint one frame. `now` is a performance.now()-style clock (ms). */
  function draw(state, screen, best, now) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.fillStyle = '#0b1030';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.setTransform(view.scale, 0, 0, view.scale, view.x, view.y);
    const shakeX = state.shake > 0 ? (Math.random() - 0.5) * 10 * state.shake : 0;
    ctx.save();
    ctx.translate(shakeX, 0);
    drawSky(now);
    drawBoard(state);
    for (const t of state.board.allTiles()) drawTile(t, now);
    drawParticles(state.board);
    // Overflow: red flash while the rain is paused after a lost life.
    if (state.overflowFlash > 0 && screen === SCREEN_PLAY) {
      ctx.fillStyle = `rgba(255,40,60,${Math.min(0.28, state.overflowFlash * 0.4)})`;
      ctx.fillRect(0, 0, CFG.W, CFG.H);
    }
    drawHud(state, now);
    if (screen === SCREEN_PLAY) {
      drawTarget(state, now);
      drawSidePanel(state);
      drawWordBar(state);
    }
    drawBanner(state);
    if (screen === SCREEN_TITLE) drawTitle(state, best);
    else if (screen === SCREEN_OVER) drawOver(state, best);
    ctx.restore();
  }

  resize();
  window.addEventListener('resize', resize);
  return { draw, resize };
}
