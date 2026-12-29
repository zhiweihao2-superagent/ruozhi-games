// Shared 3D WebGL PBR Fruit Engine, Helical Peel Ribbon, Tabletop Piles & Offline MP3 Audio for Douyin Xiaozhan
// Zero runtime WebAudio synthesis; zero per-frame offscreen canvas allocation.

export const FRUITS = {
  red: {
    key: 'red',
    name: '红富士',
    chip: '红富士',
    peelOuter: [204, 38, 34],
    peelInner: [253, 243, 212],
    juice: '#fde68a',
  },
  green: {
    key: 'green',
    name: '青苹果',
    chip: '青苹果',
    peelOuter: [110, 178, 42],
    peelInner: [248, 250, 214],
    juice: '#ecfccb',
  },
  pear: {
    key: 'pear',
    name: '黄金梨',
    chip: '黄金梨',
    peelOuter: [224, 174, 52],
    peelInner: [255, 248, 224],
    juice: '#fef3c7',
  },
  peach: {
    key: 'peach',
    name: '水蜜桃',
    chip: '水蜜桃',
    peelOuter: [238, 122, 146],
    peelInner: [255, 236, 222],
    juice: '#fce7f3',
  },
};

export const FRUIT_ORDER = ['red', 'green', 'pear', 'peach'];

export const COMPARISONS = [
  { cm: 0, text: '快把果皮削起来！' },
  { cm: 12, text: '超过一根牙签啦！' },
  { cm: 28, text: '超过一根筷子！' },
  { cm: 45, text: '超过一把机械键盘！' },
  { cm: 75, text: '超过一把民谣吉他！' },
  { cm: 110, text: '超过一张书桌宽度！' },
  { cm: 165, text: '超过一个成年人身高！' },
  { cm: 260, text: '已经绕客厅一圈了！' },
  { cm: 400, text: '超过一层楼高度，刀神附体！' },
];

export function getComparison(cm) {
  for (let i = COMPARISONS.length - 1; i >= 0; i--) {
    if (cm >= COMPARISONS[i].cm) return COMPARISONS[i].text;
  }
  return COMPARISONS[0].text;
}

// ---------------- Shared Game State (Feed <-> Detail seamless continuity) ----------------
export const gameState = {
  fruitKey: 'red',
  phase: 'ready', // 'ready' | 'peeling' | 'snapped'
  glideSpeed: 0,
  rawSpeedAccum: 0,
  idleTimer: 0,
  overSpeedTimer: 0,

  lengthCm: 0,
  applesDone: 0,
  appleSeed: Math.floor(Math.random() * 1e9),
  appleProgress: 0,
  rotPhase: Math.random(),
  knifeOffsetX: 0,
  sweetTime: 0,
  totalPeelTime: 0,
  lastMilestoneIdx: 0,
  time: 0,

  nextBumpAt: 0.30,
  bumpActive: false,
  snapReason: '',
  snapFallY: 0,
  snapFallVy: 0,
  snapAngle: 0,
  shakeTimer: 0,
  particles: [],
  popups: [],
  tablePiles: [],
  muted: false,
  toastText: '',
  toastTimer: 0,
};

export function showToast(msg) {
  gameState.toastText = msg;
  gameState.toastTimer = 2.0;
}

export function addPopup(x, y, text, color) {
  gameState.popups.push({ x, y, text, color: color || '#15803d', life: 1.0 });
}

export function spawnJuice(x, y, color, count) {
  const n = count || 3;
  for (let i = 0; i < n; i++) {
    const a = -Math.PI * 0.35 + (Math.random() - 0.5) * 1.4;
    const spd = 80 + Math.random() * 160;
    gameState.particles.push({
      x,
      y,
      vx: Math.cos(a) * spd,
      vy: Math.sin(a) * spd - 30,
      r: 3.5 + Math.random() * 4.5,
      color,
      life: 0.45 + Math.random() * 0.35,
    });
  }
}

export function spawnConfetti(cx, cy) {
  const cols = ['#ef4444', '#f59e0b', '#22c55e', '#3b82f6', '#ec4899'];
  for (let i = 0; i < 28; i++) {
    const a = Math.random() * Math.PI * 2;
    const spd = 140 + Math.random() * 280;
    gameState.particles.push({
      x: cx,
      y: cy,
      vx: Math.cos(a) * spd,
      vy: Math.sin(a) * spd - 100,
      r: 6 + Math.random() * 5,
      color: cols[i % cols.length],
      life: 0.9 + Math.random() * 0.5,
    });
  }
}

export function resetRun() {
  gameState.phase = 'ready';
  gameState.glideSpeed = 0;
  gameState.rawSpeedAccum = 0;
  gameState.idleTimer = 0;
  gameState.overSpeedTimer = 0;
  gameState.lengthCm = 0;
  gameState.applesDone = 0;
  gameState.appleSeed = Math.floor(Math.random() * 1e9);
  gameState.appleProgress = 0;
  gameState.rotPhase = Math.random();
  gameState.knifeOffsetX = 0;
  gameState.sweetTime = 0;
  gameState.totalPeelTime = 0;
  gameState.lastMilestoneIdx = 0;
  gameState.nextBumpAt = 0.28 + Math.random() * 0.14;
  gameState.bumpActive = false;
  gameState.snapReason = '';
  gameState.snapFallY = 0;
  gameState.snapFallVy = 0;
  gameState.snapAngle = 0;
  gameState.shakeTimer = 0;
  gameState.particles = [];
  gameState.popups = [];
  gameState.tablePiles = [];
}

export function archiveCompletedFruit() {
  const pileIdx = gameState.tablePiles.length;
  if (pileIdx < 28) {
    const slots = [
      [0.64, 0.76], [0.30, 0.77], [0.16, 0.73], [0.82, 0.73],
      [0.48, 0.80], [0.22, 0.81], [0.76, 0.80], [0.38, 0.72],
      [0.60, 0.71], [0.12, 0.78], [0.88, 0.77], [0.50, 0.73],
    ];
    const baseSlot = slots[pileIdx % slots.length];
    const layer = Math.floor(pileIdx / slots.length);
    const jx = (Math.random() - 0.5) * 0.08;
    const jy = (Math.random() - 0.5) * 0.03 - layer * 0.016;
    gameState.tablePiles.push({
      fruitKey: gameState.fruitKey,
      seed: gameState.appleSeed,
      xNorm: Math.max(0.10, Math.min(0.90, baseSlot[0] + jx)),
      yNorm: Math.max(0.67, Math.min(0.83, baseSlot[1] + jy)),
      turns: 2.6 + Math.random() * 1.4,
      radius: 56 + Math.random() * 32 + Math.min(24, layer * 8),
      rot: Math.random() * Math.PI * 2,
    });
  }
  gameState.applesDone += 1;
  gameState.appleSeed = Math.floor(Math.random() * 1e9);
  gameState.appleProgress = 0;
  gameState.nextBumpAt = 0.28 + Math.random() * 0.14;
  gameState.bumpActive = false;
  gameState.lengthCm += 12.0;
}

// ---------------- Packaged Offline MP3 Audio (dy.createInnerAudioContext) ----------------
const sfxPlayers = {};
let lastPeelSfxAt = 0;

function ensureSfx(name, src) {
  if (sfxPlayers[name]) return sfxPlayers[name];
  try {
    if (typeof dy !== 'undefined' && typeof dy.createInnerAudioContext === 'function') {
      const a = dy.createInnerAudioContext();
      a.src = src;
      sfxPlayers[name] = { type: 'dy', ctx: a };
      return sfxPlayers[name];
    }
  } catch (_) {}
  try {
    const a = new Audio(src);
    a.preload = 'auto';
    sfxPlayers[name] = { type: 'html', ctx: a };
    return sfxPlayers[name];
  } catch (_) {}
  return null;
}

export function playSfx(name) {
  if (gameState.muted) return;
  const now = performance.now();
  if (name === 'peel') {
    if (now - lastPeelSfxAt < 210) return;
    lastPeelSfxAt = now;
  }
  const srcMap = {
    peel: 'assets/peel.mp3',
    milestone: 'assets/milestone.mp3',
    snap: 'assets/snap.mp3',
  };
  const p = ensureSfx(name, srcMap[name]);
  if (!p) return;
  try {
    if (p.type === 'dy') {
      p.ctx.stop();
      p.ctx.play();
    } else {
      p.ctx.currentTime = 0;
      p.ctx.play().catch(() => {});
    }
  } catch (_) {}
}

// ---------------- Studio Image Sprites ----------------
const ASSET_PATHS = {
  kitchen: 'assets/kitchen-bg.jpg',
  red: 'assets/apple-red.png',
  green: 'assets/apple-green.png',
  pear: 'assets/apple-pear.png',
  peach: 'assets/apple-peach.png',
  flesh: 'assets/apple-flesh.png',
  knife: 'assets/paring-knife.png',
};

export const sprites = {};
let invalidateCb = null;

export function bindInvalidate(fn) {
  invalidateCb = fn;
}

Object.keys(ASSET_PATHS).forEach((k) => {
  const im = new Image();
  im.onload = () => {
    if (invalidateCb) invalidateCb();
  };
  im.src = ASSET_PATHS[k];
  sprites[k] = im;
});

function imgOk(im) {
  return Boolean(im && im.complete && im.naturalWidth > 0);
}

// ---------------- Reusable Single-Allocation 360° Strip Canvases (Lazy-init AFTER main.js screen canvas!) ----------------
let skinStripCanvas = null;
let skinStripCtx = null;
let builtSkinKey = '';

let fleshStripCanvas = null;
let fleshStripCtx = null;
let builtFleshKey = '';

function makeSeededRng(seed) {
  let a = (seed >>> 0) || 123456789;
  return () => {
    a |= 0;
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildWrapStrip(key, seed) {
  if (!skinStripCanvas) {
    skinStripCanvas = document.createElement('canvas');
    skinStripCanvas.width = 512;
    skinStripCanvas.height = 256;
    skinStripCtx = skinStripCanvas.getContext('2d');
  }
  if (!fleshStripCanvas) {
    fleshStripCanvas = document.createElement('canvas');
    fleshStripCanvas.width = 512;
    fleshStripCanvas.height = 256;
    fleshStripCtx = fleshStripCanvas.getContext('2d');
  }
  const isFlesh = key === 'flesh';
  const tag = key + '_' + (seed || 0);
  if (isFlesh && builtFleshKey === tag) return fleshStripCanvas;
  if (!isFlesh && builtSkinKey === tag) return skinStripCanvas;

  const im = sprites[key];
  if (key !== 'pear' && key !== 'peach' && !imgOk(im)) return null;

  const W = 512;
  const H = 256;
  const g = isFlesh ? fleshStripCtx : skinStripCtx;
  g.clearRect(0, 0, W, H);

  if (key === 'pear') {
    const pearBg = g.createLinearGradient(0, 0, 0, H);
    pearBg.addColorStop(0, '#e6c954');
    pearBg.addColorStop(0.35, '#f2d363');
    pearBg.addColorStop(0.75, '#e8bc43');
    pearBg.addColorStop(1, '#d49d2a');
    g.fillStyle = pearBg;
    g.fillRect(0, 0, W, H);
  } else if (key === 'peach') {
    const peachBg = g.createLinearGradient(0, 0, 0, H);
    peachBg.addColorStop(0, '#f25c78');
    peachBg.addColorStop(0.38, '#fa98a8');
    peachBg.addColorStop(0.76, '#ffe0b8');
    peachBg.addColorStop(1, '#f7c58c');
    g.fillStyle = peachBg;
    g.fillRect(0, 0, W, H);
  } else {
    const iw = im.naturalWidth;
    const ih = im.naturalHeight;
    const sx = Math.round(iw * 0.25);
    const sy = Math.round(ih * 0.36);
    const sw = Math.round(iw * 0.50);
    const sh = Math.round(ih * 0.42);
    g.drawImage(im, sx, sy, sw, sh, 0, 0, 256, H);
    g.save();
    g.translate(W, 0);
    g.scale(-1, 1);
    g.drawImage(im, sx, sy, sw, sh, 0, 0, 256, H);
    g.restore();
  }

  const rnd = makeSeededRng((seed || 1) ^ (isFlesh ? 0x51a7 : 0x9e37));
  const drawWrapped = (fn) => { fn(0); fn(-W); fn(W); };

  if (isFlesh) {
    const facetCount = 12 + Math.floor(rnd() * 6);
    for (let f = 0; f < facetCount; f++) {
      const fx = rnd() * W;
      const fw = 22 + rnd() * 34;
      const col = rnd() > 0.45 ? 'rgba(255, 253, 240, 0.14)' : 'rgba(182, 152, 92, 0.12)';
      drawWrapped((ox) => {
        const fg = g.createLinearGradient(fx + ox, 0, fx + ox + fw, 0);
        fg.addColorStop(0, 'rgba(0,0,0,0)');
        fg.addColorStop(0.5, col);
        fg.addColorStop(1, 'rgba(0,0,0,0)');
        g.fillStyle = fg;
        g.fillRect(fx + ox, 0, fw, H);
      });
    }
    for (let sp = 0; sp < 48; sp++) {
      const spx = rnd() * W;
      const spy = rnd() * H;
      const spr = 1.2 + rnd() * 2.4;
      g.fillStyle = rnd() > 0.5 ? 'rgba(255, 255, 245, 0.22)' : 'rgba(196, 168, 108, 0.16)';
      drawWrapped((ox) => {
        g.beginPath();
        g.ellipse(spx + ox, spy, spr * 1.4, spr * 0.7, 0.2, 0, Math.PI * 2);
        g.fill();
      });
    }
    builtFleshKey = tag;
    return fleshStripCanvas;
  }

  if (key === 'peach') {
    const pBlush = ['rgba(236, 78, 108, 0.42)', 'rgba(244, 114, 134, 0.34)', 'rgba(255, 244, 224, 0.36)'];
    for (let pb = 0; pb < 7; pb++) {
      const pbx = rnd() * W;
      const pby = H * (0.08 + rnd() * 0.65);
      const pbr = 68 + rnd() * 88;
      const pbCol = pBlush[Math.floor(rnd() * pBlush.length)];
      drawWrapped((ox) => {
        const bg = g.createRadialGradient(pbx + ox, pby, 6, pbx + ox, pby, pbr);
        bg.addColorStop(0, pbCol);
        bg.addColorStop(1, 'rgba(0,0,0,0)');
        g.fillStyle = bg;
        g.beginPath();
        g.arc(pbx + ox, pby, pbr, 0, Math.PI * 2);
        g.fill();
      });
    }
    for (let pf = 0; pf < 180; pf++) {
      const pfx = rnd() * W;
      const pfy = rnd() * H;
      g.fillStyle = rnd() > 0.45 ? 'rgba(255, 250, 242, 0.22)' : 'rgba(214, 96, 118, 0.14)';
      drawWrapped((ox) => { g.fillRect(pfx + ox, pfy, 1.5, 1.5); });
    }
  } else {
    const blushPresets = {
      red: ['rgba(250, 204, 110, 0.28)', 'rgba(145, 16, 18, 0.26)', 'rgba(235, 78, 52, 0.22)'],
      green: ['rgba(220, 248, 128, 0.26)', 'rgba(72, 145, 36, 0.24)', 'rgba(248, 232, 145, 0.22)'],
      pear: ['rgba(255, 240, 152, 0.34)', 'rgba(218, 152, 48, 0.26)', 'rgba(246, 202, 82, 0.28)'],
    };
    const pal = blushPresets[key] || blushPresets.red;
    const blushN = 4 + Math.floor(rnd() * 4);
    for (let b = 0; b < blushN; b++) {
      const bx = rnd() * W;
      const by = H * (0.12 + rnd() * 0.76);
      const br = 48 + rnd() * 68;
      const bCol = pal[Math.floor(rnd() * pal.length)];
      drawWrapped((ox) => {
        const bg = g.createRadialGradient(bx + ox, by, 4, bx + ox, by, br);
        bg.addColorStop(0, bCol);
        bg.addColorStop(1, 'rgba(0,0,0,0)');
        g.fillStyle = bg;
        g.beginPath();
        g.arc(bx + ox, by, br, 0, Math.PI * 2);
        g.fill();
      });
    }
    if (key !== 'pear') {
      const stripeN = 24 + Math.floor(rnd() * 18);
      for (let st = 0; st < stripeN; st++) {
        const stx = rnd() * W;
        const stw = 2 + rnd() * 6;
        g.fillStyle = rnd() > 0.48 ? 'rgba(85, 16, 10, 0.11)' : 'rgba(255, 236, 175, 0.11)';
        drawWrapped((ox) => { g.fillRect(stx + ox, 0, stw, H); });
      }
    }
    const freckleN = key === 'pear' ? 120 : 65;
    for (let fr = 0; fr < freckleN; fr++) {
      const frx = rnd() * W;
      const fry = 10 + rnd() * (H - 20);
      const frr = 0.9 + rnd() * 1.3;
      g.fillStyle = key === 'pear'
        ? (rnd() > 0.35 ? 'rgba(154, 102, 32, 0.36)' : 'rgba(255, 248, 210, 0.42)')
        : (rnd() > 0.25 ? 'rgba(255, 244, 206, 0.42)' : 'rgba(92, 42, 16, 0.34)');
      drawWrapped((ox) => {
        g.beginPath();
        g.arc(frx + ox, fry, frr, 0, Math.PI * 2);
        g.fill();
      });
    }
    for (let dr = 0; dr < 9; dr++) {
      const drx = rnd() * W;
      const dry = 24 + rnd() * (H - 48);
      const drr = 2.6 + rnd() * 2.8;
      drawWrapped((ox) => {
        const cxD = drx + ox;
        g.fillStyle = 'rgba(32, 8, 4, 0.24)';
        g.beginPath();
        g.ellipse(cxD + drr * 0.22, dry + drr * 0.42, drr * 0.95, drr * 0.68, 0, 0, Math.PI * 2);
        g.fill();
        const dg = g.createRadialGradient(cxD - drr * 0.25, dry - drr * 0.25, 0.4, cxD, dry, drr);
        dg.addColorStop(0, 'rgba(255, 255, 255, 0.78)');
        dg.addColorStop(0.55, 'rgba(255, 252, 244, 0.14)');
        dg.addColorStop(0.88, 'rgba(255, 255, 255, 0.56)');
        dg.addColorStop(1, 'rgba(160, 90, 50, 0.08)');
        g.fillStyle = dg;
        g.beginPath();
        g.arc(cxD, dry, drr, 0, Math.PI * 2);
        g.fill();
        g.fillStyle = 'rgba(255, 255, 255, 0.95)';
        g.beginPath();
        g.arc(cxD - drr * 0.32, dry - drr * 0.32, Math.max(0.8, drr * 0.28), 0, Math.PI * 2);
        g.fill();
      });
    }
  }

  builtSkinKey = tag;
  return skinStripCanvas;
}

// ---------------- Real-Time WebGL 3D Raymarched PBR Fruit Engine ----------------
let glApple = null;

function initWebGLApple() {
  if (glApple !== null) return glApple;
  try {
    const c = document.createElement('canvas');
    c.width = 448;
    c.height = 448;
    const gl = c.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: true })
      || c.getContext('experimental-webgl', { alpha: true, premultipliedAlpha: true, antialias: true });
    if (!gl) { glApple = false; return false; }

    const vsSrc = 'attribute vec2 aPos; void main() { gl_Position = vec4(aPos, 0.0, 1.0); }';
    const fsSrc = [
      'precision highp float;',
      'uniform vec2 uRes;',
      'uniform float uRot;',
      'uniform float uProgress;',
      'uniform float uFruitType;',
      'uniform float uSeed;',
      'uniform float uBumpActive;',
      'uniform float uBumpNorm;',
      'uniform sampler2D uSkinTex;',
      'uniform sampler2D uFleshTex;',
      'const float PI = 3.14159265;',
      'const float TAU = 6.28318530;',
      'mat2 rot2(float a) { float s = sin(a), c = cos(a); return mat2(c, -s, s, c); }',
      'float smin(float a, float b, float k) { float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0); return mix(b, a, h) - k * h * (1.0 - h); }',
      'float sdCapsule(vec3 p, vec3 a, vec3 b, float r1, float r2) { vec3 pa = p - a, ba = b - a; float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0); return length(pa - ba * h) - mix(r1, r2, h); }',
      'float getSeamY(vec3 q) { float lon = atan(q.z, q.x); return mix(0.76, -0.78, uProgress) + (lon / PI) * 0.055; }',
      'vec2 mapScene(vec3 p) {',
      '  vec3 q = p - vec3(0.0, -0.09, 0.0);',
      '  q.xz = rot2(-uRot) * q.xz;',
      '  float lon = atan(q.z, q.x);',
      '  float rXZ = length(q.xz);',
      '  vec3 fq = q;',
      '  float lobe = 1.0 + 0.022 * sin(5.0 * lon + uSeed * 0.01);',
      '  float yNorm = clamp(fq.y, -1.0, 1.0);',
      '  float radProfile = 0.96;',
      '  if (uFruitType > 1.5 && uFruitType < 2.5) {',
      '    radProfile = (0.86 - 0.24 * yNorm - 0.14 * yNorm * yNorm) * lobe;',
      '    fq.y *= 0.88;',
      '  } else if (uFruitType > 2.5) {',
      '    radProfile = (0.95 + 0.09 * yNorm - 0.12 * yNorm * yNorm) * lobe;',
      '    radProfile -= exp(-pow(abs(lon - 0.4) * 3.4, 2.0)) * 0.088 * smoothstep(-0.75, 0.65, yNorm);',
      '  } else {',
      '    radProfile = (0.97 + 0.12 * yNorm - 0.15 * yNorm * yNorm) * lobe;',
      '  }',
      '  float topPit = exp(-rXZ * rXZ * 7.2) * 0.24 * smoothstep(0.05, 0.85, q.y);',
      '  float botPit = exp(-rXZ * rXZ * 9.5) * 0.14 * smoothstep(-0.15, -0.85, q.y);',
      '  vec3 sq = vec3(fq.x / radProfile, (fq.y + topPit - botPit) / 0.94, fq.z / radProfile);',
      '  float dFruit = (length(sq) - 0.95) * 0.48;',
      '  if (uProgress > 0.004) {',
      '    float seamY = getSeamY(q);',
      '    float peeledMask = smoothstep(seamY - 0.025, seamY + 0.028, q.y);',
      '    float carveFacet = (sin(lon * 14.0 + q.y * 8.0) * 0.5 + cos(lon * 9.0 - q.y * 12.0) * 0.5) * 0.0045;',
      '    dFruit += peeledMask * (0.032 + carveFacet);',
      '  }',
      '  float stemLift = (uFruitType > 1.5 && uFruitType < 2.5) ? 0.16 : 0.0;',
      '  vec3 stA = vec3(0.0, 0.56 + stemLift, 0.0);',
      '  vec3 stMid = vec3(-0.04, 0.86 + stemLift, 0.02);',
      '  vec3 stB = vec3(-0.11, 1.12 + stemLift, 0.05);',
      '  float dStem = smin(sdCapsule(q, stA, stMid, 0.048, 0.038), sdCapsule(q, stMid, stB, 0.038, 0.052), 0.04);',
      '  vec3 lq = q - vec3(0.03, 0.92 + stemLift, 0.03);',
      '  lq.xy = rot2(-0.52) * lq.xy;',
      '  lq.yz = rot2(0.28) * lq.yz;',
      '  float lx = lq.x;',
      '  lq.y -= -0.22 * lx * lx + 0.10 * lx;',
      '  float leafT = clamp(lx / 0.58, 0.0, 1.0);',
      '  float leafHalfW = sin(pow(leafT, 0.72) * PI) * 0.24;',
      '  float dxLeaf = max(0.0, max(-lx, lx - 0.58));',
      '  float dzLeaf = max(0.0, abs(lq.z) - leafHalfW);',
      '  float dyLeaf = abs(lq.y - abs(lq.z) * 0.18) - 0.014;',
      '  float dLeaf = (length(vec3(dxLeaf, max(0.0, dyLeaf), dzLeaf)) + min(0.0, max(dxLeaf, max(dyLeaf, dzLeaf)))) * 0.72;',
      '  vec2 res = vec2(dFruit, 1.0);',
      '  if (dStem < res.x) res = vec2(dStem, 2.0);',
      '  if (dLeaf < res.x) res = vec2(dLeaf, 3.0);',
      '  return res;',
      '}',
      'vec3 calcNormal(vec3 p) {',
      '  vec2 e = vec2(0.0022, -0.0022);',
      '  return normalize(e.xyy * mapScene(p + e.xyy).x + e.yyx * mapScene(p + e.yyx).x + e.yxy * mapScene(p + e.yxy).x + e.xxx * mapScene(p + e.xxx).x);',
      '}',
      'float calcSoftShadow(vec3 ro, vec3 rd) {',
      '  float sh = 1.0; float t = 0.04;',
      '  for (int i = 0; i < 14; i++) {',
      '    float h = mapScene(ro + rd * t).x;',
      '    if (h < 0.002) return 0.25;',
      '    sh = min(sh, 7.0 * h / t);',
      '    t += clamp(h, 0.03, 0.18);',
      '    if (t > 1.4) break;',
      '  }',
      '  return clamp(sh, 0.25, 1.0);',
      '}',
      'void main() {',
      '  vec2 uv = (gl_FragCoord.xy / uRes - 0.5) * 2.0;',
      '  vec3 ro = vec3(0.0, 0.44, 3.12);',
      '  vec3 ta = vec3(0.0, 0.04, 0.0);',
      '  vec3 ww = normalize(ta - ro);',
      '  vec3 uu = normalize(cross(ww, vec3(0.0, 1.0, 0.0)));',
      '  vec3 vv = cross(uu, ww);',
      '  vec3 rd = normalize(uv.x * uu + uv.y * vv + 1.82 * ww);',
      '  float b = dot(ro, rd);',
      '  float c = dot(ro, ro) - 2.45;',
      '  float disc = b * b - c;',
      '  if (disc < 0.0) { gl_FragColor = vec4(0.0); return; }',
      '  float t = max(0.2, -b - sqrt(disc));',
      '  float tMax = -b + sqrt(disc);',
      '  float matId = 0.0; float hit = 0.0;',
      '  for (int i = 0; i < 56; i++) {',
      '    vec3 p = ro + rd * t;',
      '    vec2 res = mapScene(p);',
      '    if (res.x < 0.0018) { hit = 1.0; matId = res.y; break; }',
      '    t += res.x;',
      '    if (t > tMax) break;',
      '  }',
      '  if (hit < 0.5) { gl_FragColor = vec4(0.0); return; }',
      '  vec3 p = ro + rd * t;',
      '  vec3 N = calcNormal(p);',
      '  vec3 V = -rd;',
      '  vec3 q = p - vec3(0.0, -0.09, 0.0);',
      '  q.xz = rot2(-uRot) * q.xz;',
      '  float lon = atan(q.z, q.x);',
      '  float texU = fract(lon / TAU + 0.5);',
      '  float texV = clamp(0.5 - q.y * 0.52, 0.03, 0.97);',
      '  vec3 Lkey = normalize(vec3(-0.62, 0.62, 0.48));',
      '  vec3 Lfill = normalize(vec3(0.70, 0.25, 0.55));',
      '  vec3 Lrim = normalize(vec3(-0.35, 0.45, -0.82));',
      '  float sh = calcSoftShadow(p + N * 0.015, Lkey);',
      '  float diffKey = max(dot(N, Lkey), 0.0) * sh;',
      '  float diffFill = max(dot(N, Lfill), 0.0);',
      '  float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.2);',
      '  float rimKey = pow(max(dot(N, Lrim), 0.0), 2.0) * fresnel;',
      '  float woodBounce = max(-N.y, 0.0);',
      '  float rXZ = length(q.xz);',
      '  float pitAO = 1.0 - 0.68 * exp(-rXZ * rXZ * 8.5) * smoothstep(0.12, 0.78, q.y);',
      '  vec3 baseCol = vec3(0.8); float specPow = 56.0; float specStr = 0.55; float sssStr = 0.08;',
      '  if (matId < 1.5) {',
      '    vec3 skinCol = texture2D(uSkinTex, vec2(texU, texV)).rgb;',
      '    vec3 fleshCol = texture2D(uFleshTex, vec2(texU, texV)).rgb;',
      '    bool isPeach = uFruitType > 2.5;',
      '    bool isPear = uFruitType > 1.5 && uFruitType < 2.5;',
      '    if (!isPear && !isPeach) skinCol = pow(clamp(skinCol, 0.0, 1.0), vec3(1.20));',
      '    fleshCol = isPeach ? mix(fleshCol, vec3(0.99, 0.88, 0.80), 0.36) : mix(fleshCol, vec3(0.90, 0.82, 0.60), 0.18);',
      '    float seamY = getSeamY(q);',
      '    float peeled = uProgress > 0.004 ? smoothstep(seamY - 0.012, seamY + 0.016, q.y) : 0.0;',
      '    float rimBand = uProgress > 0.004 ? exp(-pow((q.y - seamY) * 62.0, 2.0)) : 0.0;',
      '    baseCol = mix(skinCol, fleshCol, peeled);',
      '    baseCol = mix(baseCol, vec3(0.98, 0.94, 0.78), rimBand * 0.70);',
      '    specPow = mix(isPeach ? 14.0 : (isPear ? 36.0 : 68.0), 18.0, peeled);',
      '    specStr = mix(isPeach ? 0.14 : (isPear ? 0.38 : 0.58), 0.13, peeled);',
      '    sssStr = mix(isPeach ? 0.24 : 0.08, 0.14, peeled);',
      '    if (!isPeach) {',
      '      vec3 R = reflect(-V, N);',
      '      baseCol += vec3(1.0, 0.98, 0.94) * smoothstep(0.84, 0.94, dot(R, Lkey)) * (1.0 - peeled) * (isPear ? 0.16 : 0.24);',
      '    } else {',
      '      baseCol += vec3(1.0, 0.94, 0.92) * fresnel * (1.0 - peeled) * 0.34;',
      '    }',
      '    if (uBumpActive > 0.5) {',
      '      float bxWorld = 0.24 - uBumpNorm * 0.68;',
      '      float byWorld = mix(0.68, -0.68, uProgress) - 0.14;',
      '      vec2 bd = vec2(p.x - bxWorld, (p.y + 0.09) - byWorld);',
      '      float bDist = length(vec2(bd.x, bd.y * 1.35));',
      '      baseCol = mix(baseCol, vec3(0.22, 0.08, 0.02), smoothstep(0.14, 0.04, bDist) * (1.0 - peeled) * 0.90);',
      '      baseCol = mix(baseCol, vec3(1.0, 0.92, 0.45), smoothstep(0.032, 0.0, abs(bDist - 0.135)) * (1.0 - peeled) * 0.92);',
      '    }',
      '  } else if (matId < 2.5) {',
      '    baseCol = vec3(0.32, 0.19, 0.10) * (0.82 + 0.18 * sin(q.y * 42.0 + lon * 6.0));',
      '    specPow = 12.0; specStr = 0.12; sssStr = 0.03; pitAO = 1.0;',
      '  } else {',
      '    float vein = smoothstep(0.02, 0.0, abs(q.z - 0.03)) * 0.18 + 0.08 * sin(q.x * 38.0 + abs(q.z) * 22.0);',
      '    baseCol = vec3(0.22, 0.48, 0.14) + vec3(0.12, 0.20, 0.04) * vein;',
      '    specPow = 28.0; specStr = 0.28; sssStr = 0.28; pitAO = 1.0;',
      '  }',
      '  vec3 H = normalize(Lkey + V);',
      '  float spec = pow(max(dot(N, H), 0.0), specPow) * specStr * sh;',
      '  float wrapDiff = max(0.0, (dot(N, Lkey) + 0.35) / 1.35);',
      '  vec3 col = baseCol * (vec3(0.16, 0.13, 0.12) * pitAO + vec3(0.92, 0.86, 0.76) * diffKey * pitAO + vec3(0.22, 0.26, 0.32) * diffFill * 0.36 + vec3(0.42, 0.26, 0.14) * woodBounce * 0.46 + vec3(0.95, 0.82, 0.62) * wrapDiff * sssStr * pitAO);',
      '  col += vec3(1.0, 0.98, 0.92) * spec + vec3(1.0, 0.94, 0.82) * (fresnel * 0.16 + rimKey * 0.34);',
      '  col = (col * (2.51 * col + 0.03)) / (col * (2.43 * col + 0.59) + 0.14);',
      '  col = clamp(col, 0.0, 1.0);',
      '  float alpha = smoothstep(0.0, 0.18, max(dot(N, V), 0.0));',
      '  gl_FragColor = vec4(col * alpha, alpha);',
      '}',
    ].join('\n');

    const compile = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) return null;
      return s;
    };
    const vs = compile(gl.VERTEX_SHADER, vsSrc);
    const fs = compile(gl.FRAGMENT_SHADER, fsSrc);
    if (!vs || !fs) { glApple = false; return false; }

    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { glApple = false; return false; }

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

    const makeTex = () => {
      const tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      return tex;
    };

    glApple = {
      canvas: c, gl, prog,
      aPos: gl.getAttribLocation(prog, 'aPos'),
      uRes: gl.getUniformLocation(prog, 'uRes'),
      uRot: gl.getUniformLocation(prog, 'uRot'),
      uProgress: gl.getUniformLocation(prog, 'uProgress'),
      uFruitType: gl.getUniformLocation(prog, 'uFruitType'),
      uSeed: gl.getUniformLocation(prog, 'uSeed'),
      uBumpActive: gl.getUniformLocation(prog, 'uBumpActive'),
      uBumpNorm: gl.getUniformLocation(prog, 'uBumpNorm'),
      uSkinTex: gl.getUniformLocation(prog, 'uSkinTex'),
      uFleshTex: gl.getUniformLocation(prog, 'uFleshTex'),
      skinTex: makeTex(),
      fleshTex: makeTex(),
      lastSkinId: '',
      lastFleshId: '',
    };
    return glApple;
  } catch (_) {
    glApple = false;
    return false;
  }
}

export function render3DFruitCanvas(fruitKey, rotRad, progress, bumpActive, bumpNorm, appleSeed) {
  const ctxGL = initWebGLApple();
  if (!ctxGL) return null;
  const skinStrip = buildWrapStrip(fruitKey, appleSeed);
  const fleshStrip = buildWrapStrip('flesh', appleSeed);
  if (!skinStrip || !fleshStrip) return null;

  const gl = ctxGL.gl;
  const skinId = fruitKey + '_' + appleSeed;
  const fleshId = 'flesh_' + appleSeed;

  if (ctxGL.lastSkinId !== skinId) {
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, ctxGL.skinTex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, skinStrip);
    ctxGL.lastSkinId = skinId;
  }
  if (ctxGL.lastFleshId !== fleshId) {
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, ctxGL.fleshTex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, fleshStrip);
    ctxGL.lastFleshId = fleshId;
  }

  const fruitType = fruitKey === 'green' ? 1.0 : (fruitKey === 'pear' ? 2.0 : (fruitKey === 'peach' ? 3.0 : 0.0));
  gl.viewport(0, 0, ctxGL.canvas.width, ctxGL.canvas.height);
  gl.clearColor(0.0, 0.0, 0.0, 0.0);
  gl.clear(gl.COLOR_BUFFER_BIT);
  gl.useProgram(ctxGL.prog);
  gl.enableVertexAttribArray(ctxGL.aPos);
  gl.vertexAttribPointer(ctxGL.aPos, 2, gl.FLOAT, false, 0, 0);
  gl.uniform2f(ctxGL.uRes, ctxGL.canvas.width, ctxGL.canvas.height);
  gl.uniform1f(ctxGL.uRot, rotRad);
  gl.uniform1f(ctxGL.uProgress, progress);
  gl.uniform1f(ctxGL.uFruitType, fruitType);
  gl.uniform1f(ctxGL.uSeed, (appleSeed || 1) % 10000);
  gl.uniform1f(ctxGL.uBumpActive, bumpActive ? 1.0 : 0.0);
  gl.uniform1f(ctxGL.uBumpNorm, bumpNorm || 0.0);
  gl.uniform1i(ctxGL.uSkinTex, 0);
  gl.uniform1i(ctxGL.uFleshTex, 1);
  gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  return ctxGL.canvas;
}

// ---------------- Shared Scene Drawing Helpers (720 x 1560 Design Coords) ----------------
export function drawKitchenBackground(ctx, app) {
  // Cover entire viewport cleanly (no black bars!)
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const cw = app.canvas.width;
  const ch = app.canvas.height;
  if (imgOk(sprites.kitchen)) {
    const im = sprites.kitchen;
    const sc = Math.max(cw / im.naturalWidth, ch / im.naturalHeight);
    const dw = im.naturalWidth * sc;
    const dh = im.naturalHeight * sc;
    ctx.drawImage(im, (cw - dw) * 0.5, (ch - dh) * 0.5, dw, dh);
  } else {
    const g = ctx.createLinearGradient(0, 0, 0, ch);
    g.addColorStop(0, '#f3dfbe');
    g.addColorStop(0.65, '#cfa06e');
    g.addColorStop(1, '#8c572b');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, cw, ch);
  }
  const topV = ctx.createLinearGradient(0, 0, 0, ch * 0.25);
  topV.addColorStop(0, 'rgba(38, 18, 6, 0.52)');
  topV.addColorStop(1, 'rgba(38, 18, 6, 0)');
  ctx.fillStyle = topV;
  ctx.fillRect(0, 0, cw, ch * 0.25);
}

function shadeRGB(rgb, mult, add) {
  const r = Math.max(0, Math.min(255, Math.round(rgb[0] * mult + (add || 0))));
  const g = Math.max(0, Math.min(255, Math.round(rgb[1] * mult + (add || 0))));
  const b = Math.max(0, Math.min(255, Math.round(rgb[2] * mult + (add || 0))));
  return `rgb(${r},${g},${b})`;
}

export function drawTabletopPeelPiles(ctx, W, H) {
  if (!gameState.tablePiles.length) return;
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  const sorted = gameState.tablePiles.slice().sort((a, b) => a.yNorm - b.yNorm);

  for (let pIdx = 0; pIdx < sorted.length; pIdx++) {
    const pile = sorted[pIdx];
    const fr = FRUITS[pile.fruitKey] || FRUITS.red;
    const cx = W * pile.xNorm;
    const cy = H * pile.yNorm;
    const maxR = pile.radius;
    const seedPhase = (pile.seed % 1000) * 0.00628;

    const shG = ctx.createRadialGradient(cx, cy + 8, 8, cx, cy + 8, maxR * 1.18);
    shG.addColorStop(0, 'rgba(32, 12, 3, 0.36)');
    shG.addColorStop(0.65, 'rgba(32, 12, 3, 0.14)');
    shG.addColorStop(1, 'rgba(32, 12, 3, 0)');
    ctx.fillStyle = shG;
    ctx.beginPath();
    ctx.ellipse(cx, cy + 8, maxR * 1.18, maxR * 0.35, 0, 0, Math.PI * 2);
    ctx.fill();

    const segs = 56;
    const totalA = pile.turns * Math.PI * 2;
    const pts = [];
    for (let i = 0; i <= segs; i++) {
      const u = i / segs;
      const ang = pile.rot + u * totalA;
      const rad = maxR * (0.28 + 0.72 * u) + Math.sin(ang * 1.7 + seedPhase) * 6;
      const lift = (1 - u) * 18;
      pts.push({
        x: cx + Math.cos(ang) * rad,
        y: cy + Math.sin(ang) * (rad * 0.29) - lift,
        z: Math.sin(ang),
        ang,
        halfW: (12 - 2.4 * u) * (u > 0.88 ? Math.max(0.15, (1 - u) / 0.12) : 1),
      });
    }

    for (let pass = 0; pass < 2; pass++) {
      const wantFront = pass === 1;
      for (let k = 0; k < segs; k++) {
        const p0 = pts[k];
        const p1 = pts[k + 1];
        const zMid = (p0.z + p1.z) * 0.5;
        if ((zMid >= 0) !== wantFront) continue;
        const h0 = p0.halfW * (0.55 + 0.45 * Math.abs(p0.z));
        const h1 = p1.halfW * (0.55 + 0.45 * Math.abs(p1.z));
        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y - h0);
        ctx.lineTo(p1.x, p1.y - h1);
        ctx.lineTo(p1.x, p1.y + h1);
        ctx.lineTo(p0.x, p0.y + h0);
        ctx.closePath();
        if (!wantFront) {
          ctx.fillStyle = shadeRGB(fr.peelInner, 0.74 + 0.20 * Math.abs(zMid), 0);
          ctx.fill();
          ctx.strokeStyle = shadeRGB(fr.peelOuter, 0.70, 0);
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y + h0);
          ctx.lineTo(p1.x, p1.y + h1);
          ctx.stroke();
        } else {
          const nz = Math.max(0.1, zMid);
          const cFront = shadeRGB(fr.peelOuter, 0.56 + 0.46 * nz, Math.pow(nz, 5) * 38);
          ctx.fillStyle = cFront;
          ctx.fill();
          ctx.strokeStyle = 'rgba(255, 248, 224, 0.65)';
          ctx.lineWidth = 2.0;
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y - h0);
          ctx.lineTo(p1.x, p1.y - h1);
          ctx.stroke();
        }
      }
    }
  }
  ctx.restore();
}

export function drawActiveFruitAndPeel(ctx, cx, cy, r, tableY) {
  const fruit = FRUITS[gameState.fruitKey] || FRUITS.red;

  // Ground shadow on wooden table
  const shadowY = cy + r * 1.15;
  const shOuter = ctx.createRadialGradient(cx + 16, shadowY, 20, cx + 16, shadowY, r * 1.15);
  shOuter.addColorStop(0, 'rgba(36, 14, 4, 0.48)');
  shOuter.addColorStop(0.55, 'rgba(36, 14, 4, 0.18)');
  shOuter.addColorStop(1, 'rgba(36, 14, 4, 0)');
  ctx.fillStyle = shOuter;
  ctx.beginPath();
  ctx.ellipse(cx + 16, shadowY, r * 1.15, 38, 0, 0, Math.PI * 2);
  ctx.fill();

  const ds = r * 2.75;
  const dx = cx - ds * 0.5;
  const dy = cy - ds * 0.54;
  const bodyTopY = dy + ds * 0.265;
  const bodyBotY = dy + ds * 0.87;
  const seamY = bodyTopY + gameState.appleProgress * (bodyBotY - bodyTopY);

  const rotRad = gameState.rotPhase * Math.PI * 2;
  const bumpNorm = gameState.bumpActive ? Math.max(0, gameState.nextBumpAt - gameState.appleProgress) / 0.10 : 0;
  const glCanvas = render3DFruitCanvas(gameState.fruitKey, rotRad, gameState.appleProgress, gameState.bumpActive, bumpNorm, gameState.appleSeed);

  if (glCanvas) {
    ctx.drawImage(glCanvas, dx, dy, ds, ds);
  } else if (imgOk(sprites[gameState.fruitKey])) {
    ctx.drawImage(sprites[gameState.fruitKey], dx, dy, ds, ds);
  }

  const contactX = cx + r * 0.30 + gameState.knifeOffsetX * 32;
  const contactY = seamY + 10;

  // Studio Paring Knife
  ctx.save();
  const vib = gameState.glideSpeed > 0.1 ? Math.sin(gameState.time * 48) * (2 + gameState.glideSpeed * 3.5) : 0;
  const tilt = -0.44 - Math.min(0.16, gameState.glideSpeed * 0.12);
  ctx.translate(contactX + vib * 0.35, contactY + vib * 0.22);
  ctx.rotate(tilt);
  if (imgOk(sprites.knife)) {
    const kw = 410;
    const kh = kw * (sprites.knife.naturalHeight / sprites.knife.naturalWidth);
    ctx.drawImage(sprites.knife, -106, -kh * 0.56, kw, kh);
  }
  ctx.restore();

  // Continuous 3D Helical Peel Ribbon piling onto tabletop
  if (gameState.lengthCm > 0.3) {
    drawHelicalPeel(ctx, contactX, contactY, fruit, tableY);
  }

  return { seamY, contactX, contactY };
}

function drawHelicalPeel(ctx, bladeX, bladeY, fruit, tableY) {
  ctx.save();
  if (gameState.phase === 'snapped') {
    ctx.translate(0, gameState.snapFallY);
    ctx.translate(bladeX, bladeY);
    ctx.rotate(gameState.snapAngle);
    ctx.translate(-bladeX, -bladeY);
  }

  const outerRGB = fruit.peelOuter;
  const innerRGB = fruit.peelInner;
  const cmTotal = Math.max(2, gameState.lengthCm);
  const turns = Math.min(14.0, Math.max(0.35, cmTotal / 18));
  const totalTheta = turns * Math.PI * 2;
  const segs = Math.max(30, Math.min(340, Math.round(turns * 28)));
  const flow = cmTotal * 0.22;
  const swayAmp = Math.sin(gameState.time * 3.2) * (gameState.glideSpeed > 0.08 ? 16 : 6);
  const seedPhase = (gameState.appleSeed % 1000) * 0.00628;
  const tableCenterX = bladeX + 34;
  const maxDrop = cmTotal * 5.4;

  const totalExcess = Math.max(0, (bladeY + 4 + maxDrop) - tableY);
  if (totalExcess > 4) {
    const shR = Math.min(250, 68 + Math.sqrt(totalExcess) * 7.2);
    const pileSh = ctx.createRadialGradient(tableCenterX, tableY + 10, 14, tableCenterX, tableY + 10, shR);
    pileSh.addColorStop(0, 'rgba(32, 12, 3, 0.42)');
    pileSh.addColorStop(0.65, 'rgba(32, 12, 3, 0.16)');
    pileSh.addColorStop(1, 'rgba(32, 12, 3, 0)');
    ctx.fillStyle = pileSh;
    ctx.beginPath();
    ctx.ellipse(tableCenterX, tableY + 10, shR, shR * 0.30, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  const pts = [];
  for (let i = 0; i <= segs; i++) {
    const u = i / segs;
    const theta = u * totalTheta;
    const spiralEnv = Math.min(1, u * 4.5);
    const lipX = Math.min(1, u * 6.5) * 44;
    const lipLiftY = -Math.sin(Math.min(1, u * 6.8) * Math.PI) * 18;
    const rawY = bladeY + 4 + lipLiftY + u * maxDrop;

    let px, py, pz;
    if (rawY <= tableY) {
      const hangFrac = Math.min(1, (rawY - bladeY) / Math.max(80, tableY - bladeY));
      const radius = (22 + 38 * Math.sin(Math.min(1, u * 2.2) * Math.PI * 0.5)) * spiralEnv;
      const rNow = radius + Math.sin(theta * 0.63 + seedPhase) * 6 * spiralEnv;
      const swayX = swayAmp * Math.pow(hangFrac, 1.35) * (1 - 0.65 * Math.pow(hangFrac, 3));
      px = bladeX - 8 + lipX + Math.cos(theta - 0.55) * rNow + swayX;
      py = rawY + Math.sin(theta - 0.55) * (rNow * 0.26);
      pz = Math.sin(theta - 0.55);
    } else {
      const excess = rawY - tableY;
      const pileAngle = theta - 0.55 + excess * 0.008;
      const pileR = 48 + Math.min(200, Math.sqrt(excess) * 7.2) + Math.sin(pileAngle * 1.3 + seedPhase) * 9;
      const stackLift = Math.min(44, excess * 0.028);
      px = tableCenterX + Math.cos(pileAngle) * pileR;
      py = tableY + Math.sin(pileAngle) * (pileR * 0.25) - stackLift + Math.min(26, excess * 0.04);
      pz = Math.sin(pileAngle);
    }

    const tipTaper = u > 0.90 ? Math.max(0.08, 1 - (u - 0.90) / 0.10) : 1.0;
    const bladeTaper = u < 0.05 ? (0.48 + 0.52 * (u / 0.05)) : 1.0;
    const halfW = (16 - 2.2 * u) * tipTaper * bladeTaper;
    pts.push({ x: px, y: py, z: pz, u, halfW, flowVal: theta - flow });
  }

  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  for (let pass = 0; pass < 2; pass++) {
    const wantFront = pass === 1;
    for (let k = 0; k < segs; k++) {
      const p0 = pts[k];
      const p1 = pts[k + 1];
      const zMid = (p0.z + p1.z) * 0.5;
      const isFront = p0.u < 0.14 ? true : (zMid >= 0);
      if (isFront !== wantFront) continue;

      const h0 = p0.halfW * (0.52 + 0.48 * Math.abs(p0.z));
      const h1 = p1.halfW * (0.52 + 0.48 * Math.abs(p1.z));
      ctx.beginPath();
      ctx.moveTo(p0.x, p0.y - h0);
      ctx.lineTo(p1.x, p1.y - h1);
      ctx.lineTo(p1.x, p1.y + h1);
      ctx.lineTo(p0.x, p0.y + h0);
      ctx.closePath();

      if (!wantFront) {
        const cBack = shadeRGB(innerRGB, 0.72 + 0.24 * Math.abs(zMid), 0);
        ctx.fillStyle = cBack;
        ctx.fill();
        ctx.strokeStyle = shadeRGB(outerRGB, 0.72, 0);
        ctx.lineWidth = 3.0;
        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y + h0);
        ctx.lineTo(p1.x, p1.y + h1);
        ctx.stroke();
      } else {
        const nz = Math.max(0.08, p0.u < 0.14 ? 0.82 : zMid);
        const lit = 0.56 + 0.48 * nz + Math.sin(p0.flowVal * 3.1 + seedPhase) * 0.08;
        const cFront = shadeRGB(outerRGB, lit, Math.pow(nz, 5) * 44);
        ctx.fillStyle = cFront;
        ctx.fill();
        ctx.strokeStyle = cFront;
        ctx.lineWidth = 1.6;
        ctx.stroke();
        ctx.strokeStyle = 'rgba(255, 248, 224, 0.72)';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y - h0);
        ctx.lineTo(p1.x, p1.y - h1);
        ctx.stroke();
      }
    }
  }
  ctx.restore();
}

export function drawParticlesAndPopups(ctx, font) {
  for (let i = 0; i < gameState.particles.length; i++) {
    const p = gameState.particles[i];
    ctx.globalAlpha = Math.max(0, Math.min(1, p.life * 1.6));
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = 'bold 34px ' + font;
  for (let j = 0; j < gameState.popups.length; j++) {
    const pop = gameState.popups[j];
    ctx.globalAlpha = Math.max(0, Math.min(1, pop.life));
    ctx.strokeStyle = '#fffbeb';
    ctx.lineWidth = 7;
    ctx.strokeText(pop.text, pop.x, pop.y);
    ctx.fillStyle = pop.color;
    ctx.fillText(pop.text, pop.x, pop.y);
  }
  ctx.globalAlpha = 1;
}

export function stepCommonParticles(dt) {
  gameState.time += dt;
  if (gameState.shakeTimer > 0) gameState.shakeTimer = Math.max(0, gameState.shakeTimer - dt);
  if (gameState.toastTimer > 0) gameState.toastTimer = Math.max(0, gameState.toastTimer - dt);
  for (let i = gameState.particles.length - 1; i >= 0; i--) {
    const p = gameState.particles[i];
    p.life -= dt;
    if (p.life <= 0) gameState.particles.splice(i, 1);
    else {
      p.vy += 680 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
    }
  }
  for (let j = gameState.popups.length - 1; j >= 0; j--) {
    const pop = gameState.popups[j];
    pop.life -= dt * 1.15;
    pop.y -= 70 * dt;
    if (pop.life <= 0) gameState.popups.splice(j, 1);
  }
}

export function drawRoundRect(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w * 0.5, h * 0.5);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

export function drawLabel(ctx, app, text, cx, cy, opts) {
  const o = opts || {};
  ctx.fillStyle = o.color || '#ffffff';
  const fs = o.fontSize || 24;
  app.drawFittedText(
    ctx,
    text,
    cx,
    cy,
    o.maxWidth || 300,
    o.maxHeight || fs * 1.6,
    {
      fontSize: fs,
      minFontSize: o.minFontSize || 14,
      fontWeight: o.weight || 'bold',
      fontFamily: o.fontFamily || app.font,
      textAlign: o.align || 'center',
      maxLines: o.maxLines || 1,
    }
  );
}

