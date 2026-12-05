// Drawing only: the game state in, pixels out. The 1280x720 playfield is scaled to
// fit the window and centred. Night-sky backdrop with stars, drifting clouds and rain
// streaks; glossy rounded letter tiles; glow on matched tiles; particle bursts;
// floating score text; HUD, word bar, banners, title and game-over panels.
import { CFG, colX, slotY } from './config.js';
import { SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE } from './game.js';
import { letterValue } from './words.js';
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
    if (t.matched) {
      ctx.shadowColor = CFG.COLORS.matchedGlow;
      ctx.shadowBlur = 22;
    } else if (t.kind === 'gold') {
      ctx.shadowColor = '#ffd700';
      ctx.shadowBlur = 14;
    } else if (t.kind === 'wild') {
      ctx.shadowColor = '#b388ff';
      ctx.shadowBlur = 12;
    }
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
    // Freeze tiles get an icy tint.
    if (t.kind === 'freeze') {
      ctx.fillStyle = 'rgba(120,200,255,0.38)';
      roundRect(ctx, cx - w / 2, cy - h / 2, w, h, 13 * scale);
      ctx.fill();
    }
    // Border: gold when matched, special-kind colours otherwise.
    ctx.lineWidth = t.matched ? 4 : 2;
    ctx.strokeStyle = t.matched
      ? CFG.COLORS.matchedGlow
      : t.kind === 'gold' ? '#ffd700'
      : t.kind === 'freeze' ? '#8fd4ff'
      : t.kind === 'wild' ? '#c9a7ff'
      : 'rgba(255,255,255,0.35)';
    roundRect(ctx, cx - w / 2, cy - h / 2, w, h, 13 * scale);
    ctx.stroke();
    // Letter + value.
    text(t.letter, cx, cy + 15, 36, '#ffffff', 'center', 800);
    text(String(t.value), cx + w / 2 - 9, cy + h / 2 - 7, 13, 'rgba(255,255,255,0.85)', 'right', 700);
    // Kind badges (top corners).
    if (t.kind === 'gold') {
      text('x2', cx + w / 2 - 8, cy - h / 2 + 17, 14, '#ffe066', 'right', 900);
    } else if (t.kind === 'freeze') {
      text('❄', cx + w / 2 - 8, cy - h / 2 + 18, 16, '#cfeaff', 'right', 900);
    } else if (t.kind === 'wild' && t.letter !== '★') {
      text('★', cx + w / 2 - 8, cy - h / 2 + 17, 14, '#e6d4ff', 'right', 900);
    }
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
    // Danger line.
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
    roundRect(ctx, 16, 12, CFG.W - 32, 84, 16);
    ctx.fill();
    const lowTime = state.timeLeft <= 15 && state.screen === SCREEN_PLAY;
    text('SCORE', 44, 40, 15, C.hudDim, 'left', 800);
    text(String(state.score), 44, 74, 32, C.hudText, 'left', 800);
    text('COMBO', 268, 40, 15, C.hudDim, 'left', 800);
    const comboColor = state.combo >= 3 ? '#7ef0c1' : state.combo >= 2 ? C.accent : C.hudText;
    text(`x${state.combo}`, 268, 74, 32, comboColor, 'left', 800);
    // Combo countdown meter: time left in the 6 s combo window (full when frozen).
    if (state.combo > 1) {
      const frac = state.frozen
        ? 1
        : Math.max(0, Math.min(1, 1 - (now - state.lastValidAt) / CFG.COMBO_WINDOW_MS));
      ctx.fillStyle = 'rgba(255,255,255,0.18)';
      roundRect(ctx, 268, 82, 120, 5, 2.5);
      ctx.fill();
      ctx.fillStyle = comboColor;
      roundRect(ctx, 268, 82, 120 * frac, 5, 2.5);
      ctx.fill();
    }
    text('TIME', 470, 40, 15, C.hudDim, 'left', 800);
    text(fmtTime(state.timeLeft), 470, 74, 32, lowTime ? C.danger : C.hudText, 'left', 800);
    text('LEVEL', 660, 40, 15, C.hudDim, 'left', 800);
    text(String(state.level), 660, 74, 32, C.hudText, 'left', 800);
    text('WORDS', 800, 40, 15, C.hudDim, 'left', 800);
    text(String(state.wordsFound), 800, 74, 32, C.hudText, 'left', 800);
    // FEVER badge + countdown bar while fever is active. It sits at the right
    // end of the HUD, where LAST WORDS normally lives — the recent-words block
    // is hidden during fever so the two can never overlap.
    if (state.feverT > 0) {
      const pulse = 0.85 + 0.15 * Math.sin(now / 160);
      ctx.save();
      ctx.globalAlpha = pulse;
      ctx.fillStyle = '#ffd166';
      roundRect(ctx, 1090, 28, 146, 44, 10);
      ctx.fill();
      ctx.restore();
      text('FEVER x2', 1163, 56, 20, '#3a2a00', 'center', 900);
      const frac = Math.max(0, Math.min(1, state.feverT / CFG.FEVER_SECONDS));
      ctx.fillStyle = 'rgba(58,42,0,0.35)';
      roundRect(ctx, 1100, 64, 126, 4, 2);
      ctx.fill();
      ctx.fillStyle = '#3a2a00';
      roundRect(ctx, 1100, 64, 126 * frac, 4, 2);
      ctx.fill();
    }
    // Recent words, right side (hidden while the FEVER badge is there).
    const recent = state.words.slice(0, 3).map((w) => w.word).join('  ·  ');
    if (recent && state.feverT <= 0) {
      text('LAST WORDS', 1236, 40, 15, C.hudDim, 'right', 800);
      text(recent, 1236, 74, 24, C.accent2, 'right', 700);
    }
  }

  // Right margin: missions checklist, freeze countdown, shuffle button.
  function drawSidePanel(state) {
    const C = CFG.COLORS;
    const x = CFG.PANEL_X;
    const w = CFG.PANEL_W;
    ctx.fillStyle = 'rgba(8,10,32,0.55)';
    roundRect(ctx, x, 128, w, 168, 16);
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = 'rgba(255,209,102,0.35)';
    roundRect(ctx, x, 128, w, 168, 16);
    ctx.stroke();
    text('MISSIONS', x + 18, 158, 18, C.accent, 'left', 900);
    text(`${state.missions.filter((m) => m.done).length}/3`, x + w - 18, 158, 18, C.accent2, 'right', 800);
    let my = 192;
    for (const m of state.missions) {
      if (m.done) {
        text('✓', x + 18, my, 22, '#7ef0c1', 'left', 900);
        text(m.word, x + 48, my, 22, '#7ef0c1', 'left', 800);
      } else {
        text('○', x + 18, my, 22, C.hudDim, 'left', 800);
        text(m.word, x + 48, my, 22, '#eef2ff', 'left', 800);
      }
      my += 32;
    }
    text('All 3 = LEVEL UP +500', x + 18, 284, 14, C.hudDim, 'left', 600);
    // Freeze countdown pill while the rain is stopped.
    if (state.freezeT > 0) {
      const secs = Math.ceil(state.freezeT);
      ctx.fillStyle = 'rgba(120,190,255,0.28)';
      roundRect(ctx, x, 308, w, 34, 10);
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = '#8fd4ff';
      roundRect(ctx, x, 308, w, 34, 10);
      ctx.stroke();
      text(`❄ FROZEN  ${secs}s`, x + w / 2, 332, 19, '#dff2ff', 'center', 900);
    }
    // Shuffle button (clickable; rect defined in CFG.SHUFFLE_BTN).
    const btn = CFG.SHUFFLE_BTN;
    const left = state.shufflesLeft;
    ctx.fillStyle = left > 0 ? 'rgba(126,240,193,0.22)' : 'rgba(255,255,255,0.07)';
    roundRect(ctx, btn.x, btn.y, btn.w, btn.h, 12);
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = left > 0 ? '#7ef0c1' : 'rgba(255,255,255,0.25)';
    roundRect(ctx, btn.x, btn.y, btn.w, btn.h, 12);
    ctx.stroke();
    text('⟳  SHUFFLE  (S)', btn.x + 20, btn.y + 31, 20, left > 0 ? '#c9ffe9' : C.hudDim, 'left', 800);
    text(left > 0 ? `x${left} left` : '0 left', btn.x + btn.w - 20, btn.y + 31, 18, left > 0 ? '#7ef0c1' : C.hudDim, 'right', 700);
  }

  function drawWordBar(state) {
    const C = CFG.COLORS;
    const y0 = 648;
    ctx.fillStyle = C.wordBarBg;
    roundRect(ctx, 16, y0, CFG.W - 32, 58, 14);
    ctx.fill();
    if (state.word) {
      let x = 44;
      for (const ch of state.word) {
        text(ch, x, y0 + 40, 34, '#ffffff', 'left', 800);
        const w = ctx.measureText(ch).width;
        text(String(letterValue(ch)), x + w / 2 - 2, y0 + 52, 11, C.accent, 'center', 700);
        x += w + 14;
      }
      // Estimate from the matched tiles' actual values (gold tiles count double).
      const base = state.matched.reduce((s, t) => s + t.value, 0);
      const bonus = CFG.LENGTH_BONUS[state.word.length] || 3;
      let est = Math.round(base * bonus) * state.combo;
      if (state.feverT > 0) est *= 2;
      text(`= ${est} pts${state.feverT > 0 ? '  (FEVER x2)' : ''}`, x + 6, y0 + 40, 26, C.accent, 'left', 800);
    } else {
      text('Type letters to build a word — Enter submits · Backspace deletes · Esc clears · S shuffles', 44, y0 + 38, 20, C.hudDim, 'left', 600);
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
    text('Letters rain from the sky — type words of 3+ letters from the', CFG.W / 2, y + 112, 23, '#eef2ff', 'center', 600);
    text('falling tiles before the columns overflow — 120 seconds per round!', CFG.W / 2, y + 142, 23, '#eef2ff', 'center', 600);
    const lines = [
      ['Missions', 'complete the 3 target words on the right to level up.'],
      ['★ Wild tiles', 'type any letter — they become it. Click one for a hint.'],
      ['❄ Freeze tiles', 'use one in a word to stop the rain for 5 seconds.'],
      ['Gold tiles', 'are worth double points — grab them while they last.'],
      ['FEVER', 'reach combo x5 and every word scores double for 8 seconds.'],
      ['Shuffle (S)', 'once per level, re-deal the resting letters.'],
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
    text('Type letters  ·  Enter submit  ·  Backspace delete  ·  Esc clear  ·  S shuffle  ·  Click tiles', CFG.W / 2, ly + 44, 19, '#eef2ff', 'center', 600);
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
    const title = state.overReason === 'overflow' ? 'THE COLUMNS OVERFLOWED!' : "TIME'S UP!";
    drawPanel(x, y, w, h, title, CFG.COLORS.danger);
    text(`FINAL SCORE  ${state.score}`, CFG.W / 2, y + 122, 30, '#ffffff', 'center', 900);
    const rows = [
      ['Words found', String(state.wordsFound)],
      ['Missions completed', String(state.missionsDone)],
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
    // Freeze: ice-blue tint while the rain is stopped.
    if (state.freezeT > 0 && screen === SCREEN_PLAY) {
      ctx.fillStyle = 'rgba(120,190,255,0.10)';
      ctx.fillRect(0, 0, CFG.W, CFG.H);
    }
    // Fever: gold vignette while word points are doubled.
    if (state.feverT > 0 && screen === SCREEN_PLAY) {
      const vg = ctx.createRadialGradient(
        CFG.W / 2, CFG.H / 2, CFG.H * 0.35,
        CFG.W / 2, CFG.H / 2, CFG.H * 0.75,
      );
      vg.addColorStop(0, 'rgba(255,209,102,0)');
      vg.addColorStop(1, 'rgba(255,209,102,0.30)');
      ctx.fillStyle = vg;
      ctx.fillRect(0, 0, CFG.W, CFG.H);
    }
    drawHud(state, now);
    if (screen === SCREEN_PLAY) {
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
