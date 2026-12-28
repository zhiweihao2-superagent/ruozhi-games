// Douyin Xiaozhan PC Horizontal Edition (1280x720 design space)
// Pure Canvas 2D, zero DOM UI, mouse + keyboard controls, top safe-area >= 96px.

import { createAudioManager } from './audio.js';
import { createBestScore } from './cloud-progress.js';
import { createPusherEngine } from './pusher-engine.js';

const DESIGN_W = 1280;
const DESIGN_H = 720;
const FONT_FAMILY = '"ArcadeCJK", "PingFang SC", "Microsoft YaHei", "Noto Sans CJK SC", sans-serif';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d', { alpha: false });

// Synchronously defer feed ready until our first playable frame is drawn
const dyRef = typeof dy !== 'undefined' ? dy : null;
const finishFeedReady = dyRef && typeof dyRef.deferFeedReady === 'function'
  ? dyRef.deferFeedReady()
  : null;
let feedReadyDone = false;

const audio = createAudioManager();
let needsRender = true;
function invalidate() { needsRender = true; }

const bestScore = createBestScore(() => {
  invalidate();
});

const engine = createPusherEngine(audio, {
  onScoreWon(score) {
    bestScore.record(score);
    invalidate();
  },
  onVibrate() {
    // PC has no phone vibration motor
  },
  onDirty() {
    invalidate();
  },
});

if (dyRef && typeof dyRef.loadArchive === 'function') {
  bestScore.start();
}

// Viewport & layout state
let viewW = window.innerWidth || DESIGN_W;
let viewH = window.innerHeight || DESIGN_H;
let dpr = Math.min(2, window.devicePixelRatio || 1);
let scale = 1;
let offsetX = 0;
let offsetY = 0;
let hostSafeTopCss = 96;

// Lifecycle & input state
let isVisible = true;
let currentScene = 'detail';
let isHidden = false;
let rafId = null;
let lastFrameAt = 0;

let holdPointerId = null;
let holdPointerSource = null; // 'stage' | 'drop'
let holdTimer = 0;
let spaceHeld = false;
let pressedBtn = null;
let hoverBtn = null;
let hoverStage = false;

function readHostSafeTop() {
  let top = 96;
  try {
    if (dyRef && typeof dyRef.getSafeArea === 'function') {
      const sa = dyRef.getSafeArea();
      if (sa && typeof sa.top === 'number') top = Math.max(top, sa.top);
    }
    if (dyRef && typeof dyRef.getHostSafeArea === 'function') {
      const hsa = dyRef.getHostSafeArea();
      if (hsa && typeof hsa.top === 'number') top = Math.max(top, hsa.top);
    }
  } catch (_) {}
  return top;
}

function resizeCanvas() {
  viewW = Math.max(320, window.innerWidth || DESIGN_W);
  viewH = Math.max(240, window.innerHeight || DESIGN_H);
  dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = Math.round(viewW * dpr);
  canvas.height = Math.round(viewH * dpr);
  scale = Math.min(viewW / DESIGN_W, viewH / DESIGN_H);
  offsetX = (viewW - DESIGN_W * scale) / 2;
  offsetY = (viewH - DESIGN_H * scale) / 2;
  hostSafeTopCss = readHostSafeTop();
  invalidate();
}

function clientToDesign(clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  const cx = clientX - rect.left;
  const cy = clientY - rect.top;
  return {
    x: (cx - offsetX) / scale,
    y: (cy - offsetY) / scale,
  };
}

function getLayout() {
  // Ensure top safe clearance in design coordinates is at least 96px (or hostSafeTopCss mapped into design coords)
  const safeTopInDesign = Math.max(96, Math.ceil((hostSafeTopCss - offsetY) / Math.max(0.2, scale)));
  const topY = Math.min(118, Math.max(96, safeTopInDesign));
  const botY = DESIGN_H - 16;
  const bodyH = botY - topY;

  // Center 3D Coin Pusher stage
  const stageScale = Math.min(410 / engine.STAGE_W, (bodyH - 14) / engine.STAGE_H);
  const stageW = engine.STAGE_W * stageScale;
  const stageH = engine.STAGE_H * stageScale;
  const stageX = (DESIGN_W - stageW) / 2;
  const stageY = topY + (bodyH - stageH) / 2;

  // Left & right arcade panels
  const panelGap = 28;
  const leftX = 36;
  const leftW = Math.floor(stageX - panelGap - leftX);
  const rightX = Math.ceil(stageX + stageW + panelGap);
  const rightW = DESIGN_W - 36 - rightX;

  // Right panel 4 large action buttons + 2 utility buttons
  const btnGap = 14;
  const btnH = 88;
  const btnStartY = topY + 4;
  const buttons = {
    drop:  { x: rightX, y: btnStartY, w: rightW, h: btnH },
    burst: { x: rightX, y: btnStartY + (btnH + btnGap), w: rightW, h: btnH },
    wall:  { x: rightX, y: btnStartY + (btnH + btnGap) * 2, w: rightW, h: btnH },
    shake: { x: rightX, y: btnStartY + (btnH + btnGap) * 3, w: rightW, h: btnH },
  };
  const utilY = btnStartY + (btnH + btnGap) * 4 + 6;
  const utilW = (rightW - 12) / 2;
  const utilH = 56;
  buttons.sound = { x: rightX, y: utilY, w: utilW, h: utilH };
  buttons.reset = { x: rightX + utilW + 12, y: utilY, w: utilW, h: utilH };

  // Modal card (centered)
  const modalW = 500;
  const modalH = 340;
  const modalX = (DESIGN_W - modalW) / 2;
  const modalY = (DESIGN_H - modalH) / 2;
  const modalKeepBtn = { x: modalX + 26, y: modalY + modalH - 86, w: 214, h: 64 };
  const modalResetBtn = { x: modalX + modalW - 240, y: modalY + modalH - 86, w: 214, h: 64 };

  return {
    topY, botY, bodyH,
    stageX, stageY, stageW, stageH, stageScale,
    leftX, leftW, rightX, rightW,
    buttons, utilY, utilH,
    modalX, modalY, modalW, modalH, modalKeepBtn, modalResetBtn,
  };
}

function hitRect(p, r) {
  return Boolean(r && p.x >= r.x && p.x <= r.x + r.w && p.y >= r.y && p.y <= r.y + r.h);
}

function roundedRect(c, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  c.beginPath();
  c.moveTo(x + rad, y);
  c.arcTo(x + w, y, x + w, y + h, rad);
  c.arcTo(x + w, y + h, x, y + h, rad);
  c.arcTo(x, y + h, x, y, rad);
  c.arcTo(x, y, x + w, y, rad);
  c.closePath();
}

function clearHeldInputs() {
  holdPointerId = null;
  holdPointerSource = null;
  holdTimer = 0;
  spaceHeld = false;
  pressedBtn = null;
}

function isInteractiveNow() {
  return isVisible && !isHidden;
}

function stageXFromDesignX(dx, L) {
  return Math.max(94, Math.min(engine.STAGE_W - 94, (dx - L.stageX) / L.stageScale));
}

// ==========================================
// POINTER INPUT (MOUSE / TOUCH)
// ==========================================
canvas.addEventListener('pointerdown', (e) => {
  if (!isInteractiveNow()) return;
  audio.startBgm();
  const p = clientToDesign(e.clientX, e.clientY);
  const L = getLayout();
  const st = engine.state;

  // Settlement modal
  if (st.modalMode) {
    if (hitRect(p, L.modalResetBtn)) {
      engine.resetGame();
    } else if (st.modalMode === 'win' && hitRect(p, L.modalKeepBtn)) {
      st.modalMode = null;
    } else if (st.modalMode === 'lose' && hitRect(p, L.modalKeepBtn)) {
      engine.resetGame();
    }
    invalidate();
    return;
  }

  // Action buttons
  if (hitRect(p, L.buttons.sound)) {
    audio.toggleMute();
    invalidate();
    return;
  }
  if (hitRect(p, L.buttons.reset)) {
    engine.resetGame();
    invalidate();
    return;
  }
  if (hitRect(p, L.buttons.shake)) {
    pressedBtn = 'shake';
    engine.slapMachine();
    invalidate();
    return;
  }
  if (hitRect(p, L.buttons.burst)) {
    pressedBtn = 'burst';
    engine.burstFive();
    invalidate();
    return;
  }
  if (hitRect(p, L.buttons.wall)) {
    pressedBtn = 'wall';
    engine.activateWall();
    invalidate();
    return;
  }
  if (hitRect(p, L.buttons.drop)) {
    pressedBtn = 'drop';
    holdPointerId = e.pointerId;
    holdPointerSource = 'drop';
    holdTimer = 0;
    engine.dropCoin(st.aimX + (Math.random() - 0.5) * 14, false, 'silver');
    invalidate();
    return;
  }

  // Stage click / hold-drag
  if (p.x >= L.stageX && p.x <= L.stageX + L.stageW && p.y >= L.stageY && p.y <= L.stageY + L.stageH) {
    holdPointerId = e.pointerId;
    holdPointerSource = 'stage';
    holdTimer = 0;
    st.aimX = stageXFromDesignX(p.x, L);
    engine.dropCoin(st.aimX, false, 'silver');
    invalidate();
  }
});

canvas.addEventListener('pointermove', (e) => {
  if (!isInteractiveNow()) return;
  const p = clientToDesign(e.clientX, e.clientY);
  const L = getLayout();
  const st = engine.state;

  // Update hover state for crisp PC cursor feedback
  let nextHover = null;
  for (const key of Object.keys(L.buttons)) {
    if (hitRect(p, L.buttons[key])) {
      nextHover = key;
      break;
    }
  }
  const inStage = p.x >= L.stageX && p.x <= L.stageX + L.stageW && p.y >= L.stageY && p.y <= L.stageY + L.stageH;
  if (nextHover !== hoverBtn || inStage !== hoverStage) {
    hoverBtn = nextHover;
    hoverStage = inStage;
    canvas.style.cursor = (hoverBtn || hoverStage || st.modalMode) ? 'pointer' : 'default';
    invalidate();
  }

  // Real-time nozzle aiming when moving over stage or dragging
  if (inStage || (holdPointerId === e.pointerId && holdPointerSource === 'stage')) {
    st.aimX = stageXFromDesignX(p.x, L);
    invalidate();
  }
});

function onPointerEnd(e) {
  if (holdPointerId === e.pointerId) {
    holdPointerId = null;
    holdPointerSource = null;
    holdTimer = 0;
  }
  pressedBtn = null;
  invalidate();
}
canvas.addEventListener('pointerup', onPointerEnd);
canvas.addEventListener('pointercancel', onPointerEnd);
canvas.addEventListener('pointerleave', () => {
  hoverBtn = null;
  hoverStage = false;
  if (holdPointerId === null) pressedBtn = null;
  invalidate();
});

// ==========================================
// KEYBOARD INPUT (DESKTOP SHORTCUTS)
// ==========================================
window.addEventListener('keydown', (e) => {
  if (!isInteractiveNow() || currentScene === 'feed') return;
  const code = e.code;
  const st = engine.state;

  if (code === 'Space' || code === 'ArrowLeft' || code === 'ArrowRight') {
    e.preventDefault();
  }

  audio.startBgm();

  if (st.modalMode) {
    if (code === 'Enter' || code === 'Space') {
      if (st.modalMode === 'win') st.modalMode = null;
      else engine.resetGame();
      invalidate();
    } else if (code === 'KeyR') {
      engine.resetGame();
      invalidate();
    }
    return;
  }

  if (code === 'Space') {
    if (!spaceHeld) {
      spaceHeld = true;
      holdTimer = 0;
      pressedBtn = 'drop';
      engine.dropCoin(st.aimX + (Math.random() - 0.5) * 14, false, 'silver');
      invalidate();
    }
    return;
  }
  if (e.repeat) return;

  if (code === 'KeyF') {
    pressedBtn = 'burst';
    engine.burstFive();
    invalidate();
  } else if (code === 'KeyS') {
    pressedBtn = 'wall';
    engine.activateWall();
    invalidate();
  } else if (code === 'KeyE') {
    pressedBtn = 'shake';
    engine.slapMachine();
    invalidate();
  } else if (code === 'KeyM') {
    audio.toggleMute();
    invalidate();
  } else if (code === 'KeyR') {
    engine.resetGame();
    invalidate();
  } else if (code === 'ArrowLeft' || code === 'KeyA') {
    st.aimX = Math.max(94, st.aimX - 24);
    invalidate();
  } else if (code === 'ArrowRight' || code === 'KeyD') {
    st.aimX = Math.min(engine.STAGE_W - 94, st.aimX + 24);
    invalidate();
  }
});

window.addEventListener('keyup', (e) => {
  if (e.code === 'Space') {
    spaceHeld = false;
    holdTimer = 0;
  }
  pressedBtn = null;
  invalidate();
});

// ==========================================
// LIFECYCLE & VISIBILITY MANAGEMENT
// ==========================================
function applyVisibility(vis) {
  isVisible = Boolean(vis);
  audio.setVisible(isVisible);
  if (!isVisible) {
    clearHeldInputs();
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  } else {
    lastFrameAt = performance.now();
    if (rafId === null) rafId = requestAnimationFrame(loop);
  }
}

window.addEventListener('blur', clearHeldInputs);
window.addEventListener('resize', resizeCanvas);
document.addEventListener('visibilitychange', () => {
  applyVisibility(!document.hidden && !isHidden);
});

if (dyRef && typeof dyRef.onLifecycleChange === 'function') {
  dyRef.onLifecycleChange((ev) => {
    if (!ev) return;
    if (ev.scene) currentScene = ev.scene;
    if (ev.type === 'hide' || ev.visible === false) {
      isHidden = true;
      clearHeldInputs();
      applyVisibility(false);
    } else if (ev.type === 'show' || ev.visible === true) {
      isHidden = false;
      applyVisibility(!document.hidden);
      resizeCanvas();
    } else {
      clearHeldInputs();
      resizeCanvas();
    }
  });
}

// ==========================================
// RENDERING HELPERS (PURE CANVAS 2D)
// ==========================================
function drawArcadePanel(x, y, w, h, radius) {
  // Drop shadow
  ctx.fillStyle = 'rgba(18, 2, 2, 0.72)';
  roundedRect(ctx, x + 2, y + 6, w, h, radius);
  ctx.fill();
  // Deep crimson wood-steel body
  const grad = ctx.createLinearGradient(x, y, x, y + h);
  grad.addColorStop(0, 'rgba(92, 12, 14, 0.92)');
  grad.addColorStop(1, 'rgba(42, 6, 8, 0.94)');
  ctx.fillStyle = grad;
  roundedRect(ctx, x, y, w, h, radius);
  ctx.fill();
  // Brass inner highlight & outer stroke
  ctx.strokeStyle = '#d97706';
  ctx.lineWidth = 2.5;
  roundedRect(ctx, x, y, w, h, radius);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(254, 240, 138, 0.25)';
  ctx.lineWidth = 1;
  roundedRect(ctx, x + 3, y + 3, w - 6, h - 6, Math.max(4, radius - 3));
  ctx.stroke();
}

function drawStatBox(x, y, w, h, label, valueText, valueColor, subText) {
  ctx.fillStyle = '#140505';
  roundedRect(ctx, x, y, w, h, 12);
  ctx.fill();
  ctx.strokeStyle = 'rgba(245, 158, 11, 0.55)';
  ctx.lineWidth = 1.6;
  roundedRect(ctx, x, y, w, h, 12);
  ctx.stroke();

  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#fcd34d';
  ctx.font = 'bold 13px ' + FONT_FAMILY;
  ctx.fillText(label, x + 14, y + 21);

  ctx.fillStyle = valueColor;
  ctx.font = 'bold 30px ' + FONT_FAMILY;
  ctx.fillText(valueText, x + 14, y + 54);

  if (subText) {
    ctx.textAlign = 'right';
    ctx.fillStyle = 'rgba(254, 243, 199, 0.72)';
    ctx.font = 'bold 12px ' + FONT_FAMILY;
    ctx.fillText(subText, x + w - 12, y + 58);
  }
}

function drawTactileButton(rect, title, subtitle, keyBadge, colors, isPressed, isHovered, isDisabled) {
  const dyOffset = isPressed ? 4 : 0;
  const x = rect.x;
  const y = rect.y + dyOffset;
  const w = rect.w;
  const h = rect.h - dyOffset;

  // Base 3D extrusion
  ctx.fillStyle = isDisabled ? '#292524' : colors.base;
  roundedRect(ctx, rect.x, rect.y + 5, rect.w, rect.h - 2, 16);
  ctx.fill();

  // Button face gradient
  const grad = ctx.createLinearGradient(x, y, x, y + h);
  if (isDisabled) {
    grad.addColorStop(0, '#57534e');
    grad.addColorStop(1, '#44403c');
  } else {
    grad.addColorStop(0, isHovered ? colors.topHover : colors.top);
    grad.addColorStop(1, colors.bot);
  }
  ctx.fillStyle = grad;
  roundedRect(ctx, x, y, w, h, 16);
  ctx.fill();

  // Top gloss sheen
  ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
  roundedRect(ctx, x + 6, y + 4, w - 12, Math.min(22, h * 0.34), 10);
  ctx.fill();

  // Rim stroke
  ctx.strokeStyle = isDisabled ? '#78716c' : (isHovered ? '#fef08a' : colors.border);
  ctx.lineWidth = isHovered ? 3 : 2.2;
  roundedRect(ctx, x, y, w, h, 16);
  ctx.stroke();

  // Title & subtitle
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = isDisabled ? '#d6d3d1' : colors.text;
  ctx.font = 'bold 24px ' + FONT_FAMILY;
  ctx.fillText(title, x + 20, y + (subtitle ? h * 0.38 : h * 0.52));

  if (subtitle) {
    ctx.fillStyle = isDisabled ? '#a8a29e' : colors.subText;
    ctx.font = 'bold 14px ' + FONT_FAMILY;
    ctx.fillText(subtitle, x + 20, y + h * 0.72);
  }

  // Keycap badge on right
  if (keyBadge) {
    ctx.font = 'bold 14px ' + FONT_FAMILY;
    const kw = Math.max(44, ctx.measureText(keyBadge).width + 18);
    const kh = 32;
    const kx = x + w - kw - 16;
    const ky = y + (h - kh) / 2;
    ctx.fillStyle = 'rgba(0, 0, 0, 0.34)';
    roundedRect(ctx, kx, ky, kw, kh, 8);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.38)';
    ctx.lineWidth = 1.5;
    roundedRect(ctx, kx, ky, kw, kh, 8);
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.fillStyle = '#fffbeb';
    ctx.fillText(keyBadge, kx + kw / 2, ky + kh / 2 + 1);
  }
}

function drawLeftPanel(L) {
  const st = engine.state;
  const x = L.leftX;
  const y = L.topY;
  const w = L.leftW;
  const h = L.bodyH;

  drawArcadePanel(x, y, w, h, 18);

  // Marquee header box
  const mh = 86;
  const mx = x + 14;
  const my = y + 14;
  const mw = w - 28;
  const mGrad = ctx.createLinearGradient(mx, my, mx, my + mh);
  mGrad.addColorStop(0, '#b91c1c');
  mGrad.addColorStop(1, '#7f1d1d');
  ctx.fillStyle = mGrad;
  roundedRect(ctx, mx, my, mw, mh, 14);
  ctx.fill();
  ctx.strokeStyle = '#fbbf24';
  ctx.lineWidth = 2.5;
  roundedRect(ctx, mx, my, mw, mh, 14);
  ctx.stroke();

  // Blinking bulbs along marquee top
  const bulbPhase = Math.floor(st.time * (st.feverTime > 0 ? 12 : 4)) % 2;
  const bulbN = 11;
  for (let i = 0; i < bulbN; i++) {
    const bx = mx + 18 + (i / (bulbN - 1)) * (mw - 36);
    const by = my + 11;
    const on = i % 2 === bulbPhase;
    ctx.fillStyle = on ? (st.feverTime > 0 ? '#38bdf8' : '#fef08a') : 'rgba(254, 240, 138, 0.25)';
    ctx.beginPath();
    ctx.arc(bx, by, on ? 4.2 : 3.2, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#fef08a';
  ctx.font = 'bold 26px ' + FONT_FAMILY;
  ctx.fillText('童年电玩城推币机', mx + mw / 2, my + 44);
  ctx.fillStyle = '#fed7aa';
  ctx.font = 'bold 13px ' + FONT_FAMILY;
  ctx.fillText('电脑大屏版 · 瞄准投币 · 逼疯老板', mx + mw / 2, my + 70);

  // 2x2 LED stats grid
  const gx = mx;
  const gy = my + mh + 16;
  const gap = 12;
  const sw = (mw - gap) / 2;
  const sh = 80;
  const bestVal = Math.max(bestScore.best, st.won);

  drawStatBox(gx, gy, sw, sh, '手头游戏币', String(st.coins), '#fde047', '枚');
  drawStatBox(gx + sw + gap, gy, sw, sh, '推落收获', String(st.won), '#4ade80', '/ ' + engine.WIN_GOAL);
  drawStatBox(gx, gy + sh + gap, sw, sh, '老板吃掉', String(st.eaten), '#f87171', '枚');
  drawStatBox(gx + sw + gap, gy + sh + gap, sw, sh, '历史最高', String(bestVal), '#fbbf24', '枚');

  // Goal progress bar
  const py = gy + (sh + gap) * 2 + 4;
  const ph = 30;
  ctx.fillStyle = '#1c0707';
  roundedRect(ctx, gx, py, mw, ph, 10);
  ctx.fill();
  const ratio = Math.max(0, Math.min(1, st.won / engine.WIN_GOAL));
  if (ratio > 0) {
    const pGrad = ctx.createLinearGradient(gx, py, gx + mw * ratio, py);
    pGrad.addColorStop(0, '#f59e0b');
    pGrad.addColorStop(1, '#22c55e');
    ctx.fillStyle = pGrad;
    roundedRect(ctx, gx + 2, py + 2, Math.max(12, (mw - 4) * ratio), ph - 4, 8);
    ctx.fill();
  }
  ctx.strokeStyle = 'rgba(251, 191, 36, 0.5)';
  ctx.lineWidth = 1.5;
  roundedRect(ctx, gx, py, mw, ph, 10);
  ctx.stroke();
  ctx.textAlign = 'center';
  ctx.fillStyle = '#fffbeb';
  ctx.font = 'bold 13px ' + FONT_FAMILY;
  const goalText = st.feverTime > 0
    ? '777 狂暴币雨中！剩余 ' + Math.ceil(st.feverTime) + 's'
    : '本局通关目标：推落 ' + st.won + ' / ' + engine.WIN_GOAL + ' 枚';
  ctx.fillText(goalText, gx + mw / 2, py + ph / 2 + 1);

  // Desktop Controls Guide
  const cy = py + ph + 16;
  const ch = y + h - 16 - cy;
  ctx.fillStyle = 'rgba(20, 4, 5, 0.72)';
  roundedRect(ctx, gx, cy, mw, ch, 14);
  ctx.fill();
  ctx.strokeStyle = 'rgba(217, 119, 6, 0.45)';
  ctx.lineWidth = 1.5;
  roundedRect(ctx, gx, cy, mw, ch, 14);
  ctx.stroke();

  ctx.textAlign = 'left';
  ctx.fillStyle = '#fbbf24';
  ctx.font = 'bold 16px ' + FONT_FAMILY;
  ctx.fillText('键鼠快捷操作', gx + 16, cy + 24);

  const tips = [
    ['鼠标移动', '实时瞄准落币位置'],
    ['左键 / Space', '单发投币（按住连射）'],
    ['F 键', '5连发狂推（快速堆币）'],
    ['S 键', '花3币升起两侧护栏防吃币'],
    ['E 键', '大力拍机器（震落边缘币）'],
    ['M / R 键', '静音切换 / 重开新局'],
  ];
  const rowStart = cy + 52;
  const rowStep = Math.min(26, (ch - 60) / tips.length);
  for (let i = 0; i < tips.length; i++) {
    const ry = rowStart + i * rowStep;
    ctx.fillStyle = '#fde68a';
    ctx.font = 'bold 13px ' + FONT_FAMILY;
    ctx.fillText(tips[i][0], gx + 16, ry);
    ctx.fillStyle = '#e7e5e4';
    ctx.font = '13px ' + FONT_FAMILY;
    ctx.fillText(tips[i][1], gx + 124, ry);
  }
}

function drawRightPanel(L) {
  const st = engine.state;
  const b = L.buttons;

  drawTactileButton(
    b.drop,
    '投 1 币',
    '按住连发 · 鼠标瞄准落点',
    'Space',
    { top: '#fbbf24', topHover: '#fde047', bot: '#d97706', base: '#78350f', border: '#fef08a', text: '#451a03', subText: '#78350f' },
    pressedBtn === 'drop',
    hoverBtn === 'drop',
    st.coins < 1
  );

  drawTactileButton(
    b.burst,
    '5 连 发',
    '连射5枚 · 瞬间冲开币墙',
    'F',
    { top: '#ef4444', topHover: '#f87171', bot: '#b91c1c', base: '#450a0a', border: '#fca5a5', text: '#fffbeb', subText: '#fecaca' },
    pressedBtn === 'burst',
    hoverBtn === 'burst',
    st.coins < 5
  );

  const wallActive = st.wallTime > 0;
  drawTactileButton(
    b.wall,
    wallActive ? ('护栏升起 ' + Math.ceil(st.wallTime) + 's') : '升 护 栏',
    wallActive ? '两侧吃币口已封死！' : '花费3币 · 10秒防侧面吃币',
    'S',
    { top: '#10b981', topHover: '#34d399', bot: '#047857', base: '#064e3b', border: '#6ee7b7', text: '#ecfdf5', subText: '#a7f3d0' },
    pressedBtn === 'wall',
    hoverBtn === 'wall',
    !wallActive && st.coins < 3
  );

  const slapCooling = st.shakeCD > 0;
  drawTactileButton(
    b.shake,
    slapCooling ? ('拍机冷却 ' + Math.ceil(st.shakeCD) + 's') : '拍 机 器',
    slapCooling ? '老板正盯着监控呢...' : '震动推盘 · 强震边缘硬币',
    'E',
    { top: '#8b5cf6', topHover: '#a78bfa', bot: '#6d28d9', base: '#2e1065', border: '#ddd6fe', text: '#f5f3ff', subText: '#ddd6fe' },
    pressedBtn === 'shake',
    hoverBtn === 'shake',
    slapCooling
  );

  // Utility buttons row
  drawTactileButton(
    b.sound,
    audio.muted ? '已静音' : '音效开',
    null,
    'M',
    { top: '#44403c', topHover: '#57534e', bot: '#292524', base: '#1c1917', border: '#a8a29e', text: '#fafaf9', subText: '#d6d3d1' },
    false,
    hoverBtn === 'sound',
    false
  );
  drawTactileButton(
    b.reset,
    '重开一局',
    null,
    'R',
    { top: '#7f1d1d', topHover: '#991b1b', bot: '#450a0a', base: '#2a0606', border: '#f59e0b', text: '#fef3c7', subText: '#fde68a' },
    false,
    hoverBtn === 'reset',
    false
  );

  // Bottom easter-egg hint card
  const hintY = L.utilY + L.utilH + 14;
  const hintH = L.botY - hintY;
  if (hintH >= 60) {
    drawArcadePanel(L.rightX, hintY, L.rightW, hintH, 14);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#fde047';
    ctx.font = 'bold 15px ' + FONT_FAMILY;
    ctx.fillText('隐藏彩蛋提示', L.rightX + 18, hintY + 24);
    ctx.fillStyle = '#fef3c7';
    ctx.font = '13px ' + FONT_FAMILY;
    ctx.fillText('• 连击落币 ≥ 12 或摇出 777 触发「老板心梗」', L.rightX + 18, hintY + 50);
    if (hintH >= 90) {
      ctx.fillText('• 疯狂拍机器或大爆币，小心老板来拔电源！', L.rightX + 18, hintY + 74);
    }
  }
}

function drawModal(L) {
  const st = engine.state;
  if (!st.modalMode) return;
  const isWin = st.modalMode === 'win';

  ctx.fillStyle = 'rgba(0, 0, 0, 0.72)';
  ctx.fillRect(0, 0, DESIGN_W, DESIGN_H);

  drawArcadePanel(L.modalX, L.modalY, L.modalW, L.modalH, 22);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = isWin ? '#fde047' : '#f87171';
  ctx.font = 'bold 38px ' + FONT_FAMILY;
  ctx.fillText(isWin ? '大爆币！老板心梗啦！' : '币投光啦！被老板吃光', L.modalX + L.modalW / 2, L.modalY + 62);

  ctx.fillStyle = '#fef3c7';
  ctx.font = 'bold 20px ' + FONT_FAMILY;
  ctx.fillText(
    '本局推落 ' + st.won + ' 枚  ·  老板吃掉 ' + st.eaten + ' 枚',
    L.modalX + L.modalW / 2,
    L.modalY + 130
  );
  ctx.fillStyle = '#fbbf24';
  ctx.font = 'bold 18px ' + FONT_FAMILY;
  ctx.fillText(
    '历史最高纪录：' + Math.max(bestScore.best, st.won) + ' 枚',
    L.modalX + L.modalW / 2,
    L.modalY + 174
  );

  if (isWin) {
    drawTactileButton(
      L.modalKeepBtn,
      '继续狂推',
      null,
      'Enter',
      { top: '#10b981', topHover: '#34d399', bot: '#047857', base: '#064e3b', border: '#6ee7b7', text: '#ecfdf5', subText: '#a7f3d0' },
      false,
      false,
      false
    );
    drawTactileButton(
      L.modalResetBtn,
      '再来一局',
      null,
      'R',
      { top: '#fbbf24', topHover: '#fde047', bot: '#d97706', base: '#78350f', border: '#fef08a', text: '#451a03', subText: '#78350f' },
      false,
      false,
      false
    );
  } else {
    const singleBtn = { x: L.modalX + 110, y: L.modalY + L.modalH - 86, w: L.modalW - 220, h: 64 };
    L.modalResetBtn.x = singleBtn.x;
    L.modalResetBtn.w = singleBtn.w;
    L.modalKeepBtn.x = singleBtn.x;
    L.modalKeepBtn.w = singleBtn.w;
    drawTactileButton(
      singleBtn,
      '不服再来一局',
      null,
      'Space',
      { top: '#fbbf24', topHover: '#fde047', bot: '#d97706', base: '#78350f', border: '#fef08a', text: '#451a03', subText: '#78350f' },
      false,
      false,
      false
    );
  }
}

function render() {
  const L = getLayout();

  // 1. Full-bleed retro arcade background
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  engine.renderFullBleedBg(ctx, canvas.width, canvas.height);

  // 2. Design-space transform (1280x720 centered & DPR-scaled)
  ctx.setTransform(dpr * scale, 0, 0, dpr * scale, dpr * offsetX, dpr * offsetY);

  // Subtle dark ambient scrim behind side panels for high contrast
  ctx.fillStyle = 'rgba(18, 3, 4, 0.36)';
  ctx.fillRect(0, 0, DESIGN_W, DESIGN_H);

  // 3. Center stage outer arcade bezel
  ctx.fillStyle = '#3b0707';
  roundedRect(ctx, L.stageX - 8, L.stageY - 8, L.stageW + 16, L.stageH + 16, 20);
  ctx.fill();
  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 3.5;
  roundedRect(ctx, L.stageX - 8, L.stageY - 8, L.stageW + 16, L.stageH + 16, 20);
  ctx.stroke();

  // Render 3D Coin Pusher stage (engine handles its own stageX, stageY, stageScale transform)
  engine.renderStage(ctx, FONT_FAMILY, L.stageX, L.stageY, L.stageScale, true);

  // 4. Left HUD & Right Console panels
  drawLeftPanel(L);
  drawRightPanel(L);

  // 5. Settlement modal overlay (if active)
  drawModal(L);

  // Notify host once first playable frame is rendered
  if (!feedReadyDone) {
    feedReadyDone = true;
    if (finishFeedReady) {
      try { finishFeedReady(); } catch (_) {}
    }
  }
}

function loop(now) {
  if (!isVisible) {
    rafId = null;
    return;
  }
  const dt = Math.min(0.05, Math.max(0.001, (now - lastFrameAt) / 1000));
  lastFrameAt = now;

  // Hold-to-rapid-fire via mouse or Space key
  const st = engine.state;
  if ((holdPointerId !== null || spaceHeld) && !st.gameOver && !st.modalMode) {
    holdTimer += dt;
    if (holdTimer >= 0.14) {
      holdTimer = 0;
      engine.dropCoin(st.aimX + (Math.random() - 0.5) * 14, false, 'silver');
    }
  }

  engine.update(dt);
  render();
  needsRender = false;
  rafId = requestAnimationFrame(loop);
}

resizeCanvas();
lastFrameAt = performance.now();
render();
rafId = requestAnimationFrame(loop);
