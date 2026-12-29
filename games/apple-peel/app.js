(function () {
  'use strict';

  // ==========================================
  // 1. XIAOHONGSHU MINI-TOOL SDK BRIDGE
  // ==========================================
  var xhs = typeof window !== 'undefined' && window.xhs ? window.xhs : null;

  function applySafeTop() {
    var topPad = 12;
    try {
      if (xhs && typeof xhs.getWindowInfo === 'function') {
        var info = xhs.getWindowInfo();
        if (info) {
          var sb = info.statusBarHeight || (info.safeArea && info.safeArea.top) || 0;
          if (sb > 0) topPad = Math.max(12, Math.min(64, sb + 6));
        }
      }
    } catch (_) {}
    document.documentElement.style.setProperty('--xhs-safe-top', topPad + 'px');
  }

  function keepScreenOn() {
    try {
      if (xhs && typeof xhs.setKeepScreenOn === 'function') {
        xhs.setKeepScreenOn({ keepScreenOn: true });
      }
    } catch (_) {}
  }

  function hapticShort() {
    try {
      if (xhs && typeof xhs.vibrateShort === 'function') {
        xhs.vibrateShort({ type: 'light' });
      } else if (navigator && navigator.vibrate) {
        navigator.vibrate(8);
      }
    } catch (_) {}
  }

  function hapticSnap() {
    try {
      if (xhs && typeof xhs.vibrateLong === 'function') {
        xhs.vibrateLong({});
      } else if (navigator && navigator.vibrate) {
        navigator.vibrate([45, 30, 65]);
      }
    } catch (_) {}
  }

  applySafeTop();
  keepScreenOn();

  // ==========================================
  // 2. PROCEDURAL ASMR AUDIO ENGINE
  // ==========================================
  var audioCtx = null;
  var soundMuted = false;
  var peelNoiseNode = null;
  var peelGainNode = null;
  var peelFilterNode = null;

  function ensureAudio() {
    if (soundMuted) return null;
    if (!audioCtx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      audioCtx = new AC();
    }
    if (audioCtx.state === 'suspended') {
      try { audioCtx.resume(); } catch (_) {}
    }
    return audioCtx;
  }

  function ensurePeelLoop() {
    var ac = ensureAudio();
    if (!ac || peelNoiseNode) return;
    try {
      var len = ac.sampleRate * 1.5;
      var buf = ac.createBuffer(1, len, ac.sampleRate);
      var ch = buf.getChannelData(0);
      for (var i = 0; i < len; i++) {
        ch[i] = (Math.random() * 2 - 1) * 0.5;
      }
      var src = ac.createBufferSource();
      src.buffer = buf;
      src.loop = true;

      var filter = ac.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 3100;
      filter.Q.value = 2.2;

      var gain = ac.createGain();
      gain.gain.value = 0.0001;

      src.connect(filter);
      filter.connect(gain);
      gain.connect(ac.destination);
      src.start();

      peelNoiseNode = src;
      peelFilterNode = filter;
      peelGainNode = gain;
    } catch (_) {}
  }

  function updatePeelSound(speedNorm, inSweet) {
    if (soundMuted || !audioCtx || !peelGainNode || !peelFilterNode) return;
    var now = audioCtx.currentTime;
    if (speedNorm < 0.04) {
      peelGainNode.gain.setTargetAtTime(0.0001, now, 0.035);
      return;
    }
    var vol = Math.min(0.18, 0.03 + speedNorm * 0.13);
    var freq = inSweet ? (2800 + speedNorm * 1400) : (1800 + speedNorm * 2400);
    peelGainNode.gain.setTargetAtTime(vol, now, 0.025);
    peelFilterNode.frequency.setTargetAtTime(freq, now, 0.035);
  }

  function playTone(freq, dur, type, vol, slideTo) {
    var ac = ensureAudio();
    if (!ac) return;
    try {
      var now = ac.currentTime;
      var o = ac.createOscillator();
      var g = ac.createGain();
      o.type = type || 'sine';
      o.frequency.setValueAtTime(freq, now);
      if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, now + dur);
      g.gain.setValueAtTime(vol || 0.14, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + dur);
      o.connect(g);
      g.connect(ac.destination);
      o.start(now);
      o.stop(now + dur + 0.02);
    } catch (_) {}
  }

  function playMilestoneSfx() {
    playTone(587.3, 0.10, 'triangle', 0.14);
    setTimeout(function () { playTone(880, 0.16, 'triangle', 0.15); }, 65);
  }

  function playAppleCompleteSfx() {
    playTone(523.2, 0.10, 'triangle', 0.14);
    setTimeout(function () { playTone(659.3, 0.10, 'triangle', 0.15); }, 75);
    setTimeout(function () { playTone(784.0, 0.12, 'triangle', 0.16); }, 150);
    setTimeout(function () { playTone(1046.5, 0.28, 'sine', 0.18); }, 225);
  }

  function playSnapSfx() {
    playTone(440, 0.08, 'sawtooth', 0.18, 90);
    setTimeout(function () { playTone(200, 0.25, 'triangle', 0.14, 105); }, 85);
  }

  // ==========================================
  // 3. TRUE 3D PIXEL-RAYTRACED PHOTOREALISTIC FRUIT ENGINE
  // ==========================================
  var FRUITS = {
    red: {
      name: '红富士苹果',
      // RGB triplets for true 3D PBR shader
      skinBase: [204, 34, 28],
      skinWarm: [238, 178, 86],
      skinDeep: [122, 14, 16],
      poreCol: [248, 224, 172],
      fleshBase: [250, 240, 206],
      fleshDeep: [224, 204, 152],
      peelOuter: [196, 26, 22],
      peelSpec: [255, 165, 145],
      peelInner: [250, 238, 198],
      juice: '#fff1f2',
      leafA: '#2f7a38',
      leafB: '#164520',
      aspectY: 0.96,
      taperTop: 0.06,
    },
    green: {
      name: '脆甜青苹果',
      skinBase: [118, 174, 38],
      skinWarm: [208, 232, 114],
      skinDeep: [56, 104, 18],
      poreCol: [236, 248, 196],
      fleshBase: [244, 250, 224],
      fleshDeep: [212, 226, 176],
      peelOuter: [102, 158, 28],
      peelSpec: [210, 248, 140],
      peelInner: [242, 249, 218],
      juice: '#f7fee7',
      leafA: '#2a7532',
      leafB: '#14441e',
      aspectY: 0.96,
      taperTop: 0.05,
    },
    pear: {
      name: '黄金脆雪梨',
      skinBase: [216, 168, 52],
      skinWarm: [248, 226, 134],
      skinDeep: [148, 102, 24],
      poreCol: [142, 96, 36],
      fleshBase: [252, 248, 226],
      fleshDeep: [228, 218, 176],
      peelOuter: [198, 148, 36],
      peelSpec: [255, 240, 176],
      peelInner: [252, 246, 222],
      juice: '#fefce8',
      leafA: '#2f7a38',
      leafB: '#164520',
      aspectY: 1.08,
      taperTop: 0.24,
    },
    peach: {
      name: '粉嫩水蜜桃',
      skinBase: [232, 104, 134],
      skinWarm: [252, 214, 186],
      skinDeep: [158, 38, 72],
      poreCol: [255, 235, 238],
      fleshBase: [254, 236, 238],
      fleshDeep: [238, 194, 202],
      peelOuter: [218, 84, 118],
      peelSpec: [255, 198, 214],
      peelInner: [254, 232, 236],
      juice: '#fff1f2',
      leafA: '#2f7a38',
      leafB: '#164520',
      aspectY: 0.98,
      taperTop: 0.08,
    },
  };

  // Fast deterministic 2D value noise for organic mottled fruit skin
  function hash2(ix, iy) {
    var n = Math.sin(ix * 127.1 + iy * 311.7) * 43758.5453;
    return n - Math.floor(n);
  }
  function vnoise(x, y) {
    var ix = Math.floor(x);
    var iy = Math.floor(y);
    var fx = x - ix;
    var fy = y - iy;
    var ux = fx * fx * (3 - 2 * fx);
    var uy = fy * fy * (3 - 2 * fy);
    var a = hash2(ix, iy);
    var b = hash2(ix + 1, iy);
    var c = hash2(ix, iy + 1);
    var d = hash2(ix + 1, iy + 1);
    return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
  }
  function fbm(x, y) {
    return vnoise(x, y) * 0.55 + vnoise(x * 2.1, y * 2.1) * 0.30 + vnoise(x * 4.3, y * 4.3) * 0.15;
  }

  // True 3D spherical pixel-shaded fruit cache (skin + peeled juicy flesh)
  // Pre-computes 3D normal map, stem depression, waxy clearcoat specular, Fresnel rim,
  // organic curved Fuji striations & lenticel pores!
  var BAKE_SIZE = 280;
  var BAKE_FRAMES = 10;
  var fruitBakeCache = {};

  function getFruitBaked(key) {
    if (fruitBakeCache[key]) return fruitBakeCache[key];
    var f = FRUITS[key] || FRUITS.red;
    var S = BAKE_SIZE;
    var half = S * 0.5;
    var R = S * 0.44;

    // Light direction (warm morning window light from upper-left front)
    var lx = -0.52, ly = -0.54, lz = 0.66;
    var lLen = Math.hypot(lx, ly, lz);
    lx /= lLen; ly /= lLen; lz /= lLen;

    // Secondary soft warm bounce light from wooden table below-right
    var bx = 0.45, by = 0.72, bz = 0.52;
    var bLen = Math.hypot(bx, by, bz);
    bx /= bLen; by /= bLen; bz /= bLen;

    // View vector (0, 0, 1), Blinn-Phong half vector
    var hx = lx, hy = ly, hz = lz + 1;
    var hLen = Math.hypot(hx, hy, hz);
    hx /= hLen; hy /= hLen; hz /= hLen;

    function bakeSphere(isFlesh, rotPhase) {
      var c = document.createElement('canvas');
      c.width = S;
      c.height = S;
      var g = c.getContext('2d');
      var img = g.createImageData(S, S);
      var data = img.data;

      for (var py = 0; py < S; py++) {
        var yNorm = (py - half) / (R * f.aspectY);
        if (Math.abs(yNorm) > 1.12) continue;

        // Lush rounded Fuji apple shoulders, gentle natural taper toward bottom
        var wProfile = 1.0 - f.taperTop * Math.max(0, -yNorm) + 0.08 * Math.cos(yNorm * Math.PI * 0.55) - 0.14 * Math.max(0, yNorm);
        for (var px = 0; px < S; px++) {
          var xNorm = (px - half) / (R * wProfile);
          // True heart-shaped apple dimple at top & gentle dimple at bottom!
          var x2 = xNorm * xNorm;
          var topDip = -0.22 * Math.exp(-x2 * 4.2) * Math.max(0, -yNorm);
          var botDip = 0.13 * Math.exp(-x2 * 5.0) * Math.max(0, yNorm);
          var ny = yNorm + topDip + botDip;
          var rSq = x2 + ny * ny;
          if (rSq >= 1.0) continue;

          var nz = Math.sqrt(1.0 - rSq);
          // Smooth 3D normal with recessed stem cavity funnel
          var nx = xNorm;
          var nny = ny;
          if (yNorm < -0.35) {
            var pit = Math.exp(-x2 * 5.0) * Math.pow(Math.max(0, (-yNorm - 0.35) / 0.65), 1.6);
            nny += pit * 0.68;
            nx -= xNorm * pit * 0.42;
          }
          var nLen = Math.hypot(nx, nny, nz);
          nx /= nLen; nny /= nLen; nz /= nLen;

          // True 3D spherical UV coordinates (curved meridians converging to top stem!)
          var phi = Math.atan2(nx, nz) + rotPhase;
          var theta = Math.asin(Math.max(-1, Math.min(1, ny)));

          // Lighting
          var ndotl = nx * lx + nny * ly + nz * lz;
          var diff = Math.max(0, (ndotl + 0.28) / 1.28);
          var bounce = Math.max(0, nx * bx + nny * by + nz * bz) * 0.24;
          var rim = Math.pow(1.0 - Math.max(0, nz), 3.0) * 0.30;

          // Stem-pit ambient occlusion
          var pitAO = 1.0;
          if (yNorm < -0.45) {
            pitAO -= 0.56 * Math.exp(-x2 * 7.5) * Math.pow(Math.max(0, (-yNorm - 0.45) / 0.55), 1.4);
          }

          // Specular (glossy waxy apple skin vs wet juicy flesh)
          var ndoth = Math.max(0, nx * hx + nny * hy + nz * hz);
          var specBroad = Math.pow(ndoth, isFlesh ? 24 : 18) * (isFlesh ? 0.16 : 0.22);
          var specSharp = Math.pow(ndoth, isFlesh ? 90 : 120) * (isFlesh ? 0.22 : 0.62);

          var cr, cg, cb;
          if (isFlesh) {
            var grain = fbm(phi * 6.0, theta * 14.0);
            var spiralWave = Math.sin(theta * 46.0 + phi * 2.0) * 0.04;
            var mixF = Math.max(0, Math.min(1, grain * 0.45 + spiralWave + (1 - diff) * 0.35));
            cr = f.fleshBase[0] * (1 - mixF) + f.fleshDeep[0] * mixF;
            cg = f.fleshBase[1] * (1 - mixF) + f.fleshDeep[1] * mixF;
            cb = f.fleshBase[2] * (1 - mixF) + f.fleshDeep[2] * mixF;
          } else {
            var blush = fbm(phi * 1.9, theta * 2.2);
            var striation = fbm(phi * 16.0, theta * 1.8);
            var warmShoulder = Math.max(0, (-yNorm - 0.40) * 1.3) + Math.max(0, (yNorm - 0.65) * 1.0);
            var warmAmt = Math.max(0, Math.min(0.85, (1 - blush) * 0.55 + warmShoulder * 0.55 - striation * 0.25));
            var deepAmt = Math.max(0, Math.min(0.75, striation * 0.55 + blush * 0.35 - warmAmt * 0.4));

            cr = f.skinBase[0] * (1 - warmAmt) + f.skinWarm[0] * warmAmt;
            cg = f.skinBase[1] * (1 - warmAmt) + f.skinWarm[1] * warmAmt;
            cb = f.skinBase[2] * (1 - warmAmt) + f.skinWarm[2] * warmAmt;

            cr = cr * (1 - deepAmt * 0.45) + f.skinDeep[0] * (deepAmt * 0.45);
            cg = cg * (1 - deepAmt * 0.45) + f.skinDeep[1] * (deepAmt * 0.45);
            cb = cb * (1 - deepAmt * 0.45) + f.skinDeep[2] * (deepAmt * 0.45);

            // Soft circular natural apple lenticels (no square artifacts!)
            var gx = phi * 24;
            var gy = theta * 24;
            var cellX = Math.floor(gx);
            var cellY = Math.floor(gy);
            var pNoise = hash2(cellX, cellY);
            if (pNoise > 0.91 && Math.abs(yNorm) < 0.85) {
              var fx = (gx - cellX) - (0.3 + hash2(cellX + 17, cellY) * 0.4);
              var fy = (gy - cellY) - (0.3 + hash2(cellX, cellY + 29) * 0.4);
              var d2 = fx * fx + fy * fy;
              if (d2 < 0.032) {
                var dotF = (1.0 - d2 / 0.032) * 0.48;
                cr = cr * (1 - dotF) + f.poreCol[0] * dotF;
                cg = cg * (1 - dotF) + f.poreCol[1] * dotF;
                cb = cb * (1 - dotF) + f.poreCol[2] * dotF;
              }
            }
          }

          // Combine lighting + subsurface warm glow + waxy specular + soft edge AA
          var light = (0.24 + diff * 0.82 + bounce) * pitAO;
          var rOut = cr * light + 255 * (specBroad * 0.55 + specSharp) + 255 * rim * 0.45;
          var gOut = cg * light + 250 * (specBroad * 0.50 + specSharp) + 225 * rim * 0.38;
          var bOut = cb * light + 235 * (specBroad * 0.45 + specSharp) + 190 * rim * 0.30;

          // Smooth anti-aliased edge
          var edgeAlpha = rSq > 0.955 ? Math.max(0, (1.0 - rSq) / 0.045) : 1.0;

          var idx = (py * S + px) * 4;
          data[idx] = Math.max(0, Math.min(255, rOut));
          data[idx + 1] = Math.max(0, Math.min(255, gOut));
          data[idx + 2] = Math.max(0, Math.min(255, bOut));
          data[idx + 3] = Math.round(edgeAlpha * 255);
        }
      }
      g.putImageData(img, 0, 0);
      return c;
    }

    var skinFrames = [];
    for (var fi = 0; fi < BAKE_FRAMES; fi++) {
      skinFrames.push(bakeSphere(false, (fi / BAKE_FRAMES) * Math.PI * 2));
    }
    var fleshCanvas = bakeSphere(true, 0);
    fruitBakeCache[key] = { skinFrames: skinFrames, flesh: fleshCanvas, size: S };
    return fruitBakeCache[key];
  }

  // Pre-bake warm oak cutting board & kitchen counter texture
  var woodTex = null;
  function getWoodTexture() {
    if (woodTex) return woodTex;
    var c = document.createElement('canvas');
    c.width = 512;
    c.height = 256;
    var g = c.getContext('2d');
    var bg = g.createLinearGradient(0, 0, 0, 256);
    bg.addColorStop(0, '#cfa06e');
    bg.addColorStop(0.4, '#b8824e');
    bg.addColorStop(1, '#7d4f27');
    g.fillStyle = bg;
    g.fillRect(0, 0, 512, 256);
    for (var y = 0; y < 256; y += 2) {
      var n = vnoise(y * 0.14, 1.7);
      g.strokeStyle = n > 0.55 ? 'rgba(65, 32, 10, 0.16)' : 'rgba(255, 232, 195, 0.09)';
      g.lineWidth = 1.4;
      g.beginPath();
      g.moveTo(0, y);
      g.bezierCurveTo(160, y + (n - 0.5) * 9, 340, y - (n - 0.5) * 9, 512, y);
      g.stroke();
    }
    woodTex = c;
    return c;
  }

  var COMPARISONS = [
    { cm: 0, text: '手指在苹果上左右匀速滑动开削！' },
    { cm: 12, text: '超过一根牙签啦！' },
    { cm: 25, text: '超过一根筷子！' },
    { cm: 45, text: '超过一把机械键盘！' },
    { cm: 75, text: '超过一把民谣吉他！' },
    { cm: 115, text: '超过一张书桌宽度！' },
    { cm: 165, text: '超过一个成年人身高！' },
    { cm: 226, text: '超过姚明身高了！！' },
    { cm: 320, text: '超过一整层楼高度！！' },
    { cm: 500, text: '超过一只成年长颈鹿！！' },
    { cm: 800, text: '传说级削皮之神降临！！' },
  ];

  function getComparison(cm) {
    var best = COMPARISONS[0].text;
    for (var i = 0; i < COMPARISONS.length; i++) {
      if (cm >= COMPARISONS[i].cm) best = COMPARISONS[i].text;
    }
    return best;
  }

  // ==========================================
  // 4. DOM REFERENCES
  // ==========================================
  var canvas = document.getElementById('gameCanvas');
  var ctx = canvas.getContext('2d');
  var valLength = document.getElementById('valLength');
  var valApples = document.getElementById('valApples');
  var valBest = document.getElementById('valBest');
  var valCompare = document.getElementById('valCompare');
  var comboTag = document.getElementById('comboTag');
  var speedStatus = document.getElementById('speedStatus');
  var speedDot = document.getElementById('speedDot');
  var tipBadge = document.getElementById('tipBadge');
  var btnResetQuick = document.getElementById('btnResetQuick');
  var btnSound = document.getElementById('btnSound');
  var btnRank = document.getElementById('btnRank');
  var btnReward = document.getElementById('btnReward');
  var fruitBar = document.getElementById('fruitBar');
  var toastEl = document.getElementById('toastEl');

  var resultModal = document.getElementById('resultModal');
  var mBadge = document.getElementById('mBadge');
  var mTitle = document.getElementById('mTitle');
  var mScore = document.getElementById('mScore');
  var mCompare = document.getElementById('mCompare');
  var mApples = document.getElementById('mApples');
  var mPerfect = document.getElementById('mPerfect');
  var mBest = document.getElementById('mBest');
  var mReason = document.getElementById('mReason');
  var btnPlayAgain = document.getElementById('btnPlayAgain');
  var btnComment = document.getElementById('btnComment');
  var btnModalRank = document.getElementById('btnModalRank');
  var btnModalReward = document.getElementById('btnModalReward');

  var rankModal = document.getElementById('rankModal');
  var btnRankClose = document.getElementById('btnRankClose');
  var tabRankDay = document.getElementById('tabRankDay');
  var tabRankAll = document.getElementById('tabRankAll');
  var myRankVal = document.getElementById('myRankVal');
  var myBestVal = document.getElementById('myBestVal');
  var rankListEl = document.getElementById('rankListEl');
  var btnRefreshRank = document.getElementById('btnRefreshRank');

  // ==========================================
  // 5. DIRECT FINGER-GLIDE GAMEPLAY STATE
  // ==========================================
  var BEST_STORAGE_KEY = 'apple_peel_best_cm_v1';
  var localBestCm = 0;
  try {
    localBestCm = parseFloat(localStorage.getItem(BEST_STORAGE_KEY) || '0') || 0;
  } catch (_) {}

  var state = {
    fruitKey: 'red',
    phase: 'ready', // 'ready' | 'peeling' | 'snapped'
    dragging: false,
    pointerId: null,
    lastPx: 0,
    lastPy: 0,

    glideSpeed: 0,
    rawSpeedAccum: 0,
    idleTimer: 0,
    overSpeedTimer: 0,

    lengthCm: 0,
    applesDone: 0,
    appleProgress: 0,
    rotPhase: 0, // 0..1 continuous rotation index for 3D baked frames
    knifeOffsetX: 0,
    sweetTime: 0,
    totalPeelTime: 0,
    lastMilestoneIdx: 0,
    hapticTick: 0,
    time: 0,

    nextBumpAt: 0.28,
    bumpActive: false,

    snapFallY: 0,
    snapFallVy: 0,
    snapAngle: 0,
    shakeTimer: 0,
    particles: [],
    popups: [],
  };

  var toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove('show');
    }, 1800);
  }

  function addPopup(x, y, text, color) {
    state.popups.push({ x: x, y: y, text: text, color: color || '#15803d', life: 1.0 });
  }

  function spawnJuice(x, y, color, count) {
    var n = count || 3;
    for (var i = 0; i < n; i++) {
      var a = -Math.PI * 0.35 + (Math.random() - 0.5) * 1.4;
      var spd = 45 + Math.random() * 95;
      state.particles.push({
        x: x, y: y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 20,
        r: 1.8 + Math.random() * 2.4,
        color: color,
        life: 0.42 + Math.random() * 0.35,
      });
    }
  }

  function spawnConfetti(cx, cy) {
    var cols = ['#ef4444', '#f59e0b', '#22c55e', '#3b82f6', '#ec4899'];
    for (var i = 0; i < 32; i++) {
      var a = Math.random() * Math.PI * 2;
      var spd = 80 + Math.random() * 180;
      state.particles.push({
        x: cx, y: cy,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 60,
        r: 3.5 + Math.random() * 3,
        color: cols[i % cols.length],
        life: 0.9 + Math.random() * 0.6,
      });
    }
  }

  function resetGame() {
    state.phase = 'ready';
    state.dragging = false;
    state.pointerId = null;
    state.glideSpeed = 0;
    state.rawSpeedAccum = 0;
    state.idleTimer = 0;
    state.overSpeedTimer = 0;
    state.lengthCm = 0;
    state.applesDone = 0;
    state.appleProgress = 0;
    state.rotPhase = 0;
    state.knifeOffsetX = 0;
    state.sweetTime = 0;
    state.totalPeelTime = 0;
    state.lastMilestoneIdx = 0;
    state.nextBumpAt = 0.28 + Math.random() * 0.14;
    state.bumpActive = false;
    state.snapFallY = 0;
    state.snapFallVy = 0;
    state.snapAngle = 0;
    state.shakeTimer = 0;
    state.particles = [];
    state.popups = [];
    resultModal.classList.remove('open');
    updatePeelSound(0, true);
    updateHUD();
  }

  function snapPeel(reason) {
    if (state.phase === 'snapped') return;
    state.phase = 'snapped';
    state.dragging = false;
    state.pointerId = null;
    state.glideSpeed = 0;
    state.snapFallY = 0;
    state.snapFallVy = 45;
    state.shakeTimer = 0.36;
    updatePeelSound(0, false);
    playSnapSfx();
    hapticSnap();

    var finalCm = Math.round(state.lengthCm * 10) / 10;
    if (finalCm > localBestCm) {
      localBestCm = finalCm;
      try { localStorage.setItem(BEST_STORAGE_KEY, String(localBestCm)); } catch (_) {}
    }
    if (finalCm >= 1) submitCloudScore(Math.round(finalCm * 10));
    updateHUD();

    setTimeout(function () {
      if (state.phase !== 'snapped') return;
      var perfPct = state.totalPeelTime > 0.1
        ? Math.round((state.sweetTime / state.totalPeelTime) * 100)
        : 0;
      mBadge.textContent = state.applesDone > 0 ? '🎉 完整削完 ' + state.applesDone + ' 颗！' : '💥 咔嚓！果皮断了';
      mTitle.textContent = finalCm >= 120 ? '强迫症极度舒适！' : (finalCm >= 45 ? '刀法越来越稳啦！' : '手抖了一下，再来！');
      mScore.innerHTML = finalCm.toFixed(1) + '<small>cm</small>';
      mCompare.textContent = getComparison(finalCm);
      mApples.textContent = state.applesDone + ' 颗';
      mPerfect.textContent = perfPct + '%';
      mBest.textContent = localBestCm.toFixed(1) + ' cm';
      mReason.textContent = reason;
      resultModal.classList.add('open');
    }, 620);
  }

  // ==========================================
  // 6. UPDATE & PHYSICS
  // ==========================================
  function update(dt) {
    state.time += dt;
    if (state.shakeTimer > 0) state.shakeTimer = Math.max(0, state.shakeTimer - dt);

    for (var i = state.particles.length - 1; i >= 0; i--) {
      var p = state.particles[i];
      p.life -= dt;
      if (p.life <= 0) state.particles.splice(i, 1);
      else {
        p.vy += 360 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
      }
    }
    for (var j = state.popups.length - 1; j >= 0; j--) {
      var pop = state.popups[j];
      pop.life -= dt * 1.15;
      pop.y -= 38 * dt;
      if (pop.life <= 0) state.popups.splice(j, 1);
    }

    if (state.phase === 'snapped') {
      state.snapFallVy += 560 * dt;
      state.snapFallY += state.snapFallVy * dt;
      state.snapAngle += 1.4 * dt;
      return;
    }

    if (state.phase === 'ready') {
      state.rotPhase = (state.rotPhase + 0.06 * dt) % 1;
      return;
    }

    var instSpeed = Math.min(1.3, (state.rawSpeedAccum / Math.max(0.012, dt)) / 420);
    state.rawSpeedAccum = 0;

    var smooth = state.dragging ? 0.28 : 0.16;
    state.glideSpeed += (instSpeed - state.glideSpeed) * smooth;
    if (!state.dragging) state.glideSpeed *= Math.pow(0.06, dt);

    var spd = state.glideSpeed;
    var inSweet = spd >= 0.24 && spd <= 0.70;
    var tooFast = spd > 0.86;
    var diff = 1 + state.applesDone * 0.14;

    if (spd > 0.05) {
      state.idleTimer = 0;
      state.totalPeelTime += dt;
      if (inSweet) state.sweetTime += dt;

      var peelStep = (0.065 + spd * 0.14) * diff * dt;
      var cmGain = (inSweet ? 18.5 : 11.5) * spd * dt;
      state.appleProgress += peelStep;
      state.lengthCm += cmGain;
      state.rotPhase = (state.rotPhase + (0.28 + spd * 0.62) * dt) % 1;

      updatePeelSound(spd, inSweet);
      state.hapticTick += dt;
      if (state.hapticTick >= (inSweet ? 0.19 : 0.12)) {
        state.hapticTick = 0;
        hapticShort();
      }

      if (Math.random() < (inSweet ? 0.42 : 0.24)) {
        var geom = getAppleGeom();
        var seamY = geom.cy - geom.r * 0.76 + state.appleProgress * (geom.r * 1.52);
        var fruit = FRUITS[state.fruitKey];
        spawnJuice(geom.cx + geom.r * 0.34 + state.knifeOffsetX * 26, seamY, fruit.juice, 1);
      }
    } else {
      updatePeelSound(0, false);
      state.idleTimer += dt;
      if (state.idleTimer >= 1.85) {
        snapPeel('停刀太久，果皮拉断啦！');
        return;
      }
    }

    if (tooFast) {
      state.overSpeedTimer += dt * 1.75 * diff;
      if (state.overSpeedTimer >= 0.42) {
        snapPeel('划刀太快太猛，果皮崩断啦！');
        return;
      }
    } else {
      state.overSpeedTimer = Math.max(0, state.overSpeedTimer - dt * 2.2);
    }

    if (!state.bumpActive && state.appleProgress >= state.nextBumpAt - 0.10) {
      state.bumpActive = true;
      showToast('⚠️ 前方褐色小疙瘩！放慢滑刀速度！');
    }
    if (state.bumpActive && state.appleProgress >= state.nextBumpAt) {
      state.bumpActive = false;
      var geomB = getAppleGeom();
      var kyB = geomB.cy - geomB.r * 0.76 + state.appleProgress * (geomB.r * 1.52);
      if (spd > 0.62) {
        snapPeel('遇褐斑没减速，一刀卡断啦！');
        return;
      } else {
        state.lengthCm += 6.0;
        addPopup(geomB.cx, kyB - 20, '+6.0 cm 丝滑过疙瘩！', '#15803d');
        playMilestoneSfx();
        state.nextBumpAt = state.appleProgress + 0.25 + Math.random() * 0.16;
      }
    }

    for (var m = COMPARISONS.length - 1; m > state.lastMilestoneIdx; m--) {
      if (state.lengthCm >= COMPARISONS[m].cm) {
        state.lastMilestoneIdx = m;
        showToast('✨ ' + COMPARISONS[m].text);
        playMilestoneSfx();
        break;
      }
    }

    if (state.appleProgress >= 1.0) {
      state.applesDone += 1;
      state.appleProgress = 0;
      state.nextBumpAt = 0.26 + Math.random() * 0.14;
      state.bumpActive = false;
      state.lengthCm += 12.0;
      var geomC = getAppleGeom();
      spawnConfetti(geomC.cx, geomC.cy);
      addPopup(geomC.cx, geomC.cy - 44, '🎉 整颗完美不断皮！+12 cm', '#dc2626');
      showToast('🍎 削完第 ' + state.applesDone + ' 颗！无缝接下一颗！');
      playAppleCompleteSfx();
    }

    updateHUD();
  }

  function updateHUD() {
    var cm = state.lengthCm;
    valLength.innerHTML = cm.toFixed(1) + '<small>cm</small>';
    valApples.innerHTML = state.applesDone + '<small>颗</small>';
    valBest.textContent = '最高 ' + Math.max(localBestCm, cm).toFixed(1) + ' cm';
    valCompare.textContent = state.phase === 'ready'
      ? '手指在苹果上左右匀速滑动开削'
      : getComparison(cm);

    var dotPct = Math.max(2, Math.min(98, Math.round(state.glideSpeed * 100)));
    speedDot.style.left = dotPct + '%';

    if (state.phase === 'ready') {
      speedStatus.textContent = '等待滑动';
      speedStatus.className = 'speed-status';
      comboTag.textContent = '等待下刀';
      comboTag.style.color = '#9a3412';
      tipBadge.textContent = '👆 手指贴着苹果左右匀速滑动，像真削皮一样！';
    } else if (state.phase === 'snapped') {
      speedStatus.textContent = '果皮已断';
      speedStatus.className = 'speed-status warn';
      comboTag.textContent = '咔嚓断皮';
      comboTag.style.color = '#dc2626';
    } else if (state.glideSpeed > 0.82) {
      speedStatus.textContent = '⚠️ 太快了！快放慢！';
      speedStatus.className = 'speed-status warn';
      comboTag.textContent = '即将崩断！';
      comboTag.style.color = '#dc2626';
      tipBadge.textContent = '⚠️ 滑动太快！慢一点稳住果皮！';
    } else if (state.glideSpeed >= 0.24 && state.glideSpeed <= 0.70) {
      speedStatus.textContent = '✨ 完美匀速 · 极度丝滑';
      speedStatus.className = 'speed-status';
      comboTag.textContent = '🔥 刀神丝滑';
      comboTag.style.color = '#15803d';
      tipBadge.textContent = state.bumpActive ? '⚠️ 褐色疙瘩来了！放慢一点滑过去！' : '✨ 保持这个节奏左右滑，果皮越卷越长！';
    } else if (state.glideSpeed < 0.08) {
      speedStatus.textContent = '⚠️ 快继续滑（' + Math.max(0, 1.8 - state.idleTimer).toFixed(1) + 's）';
      speedStatus.className = 'speed-status warn';
      comboTag.textContent = '停顿中';
      comboTag.style.color = '#ea580c';
    } else {
      speedStatus.textContent = '刀法平稳';
      speedStatus.className = 'speed-status';
      comboTag.textContent = '继续滑动';
      comboTag.style.color = '#b45309';
    }
  }

  // ==========================================
  // 7. PHOTOREALISTIC 3D SCENE & RIBBON MESH RENDER
  // ==========================================
  var viewW = 360;
  var viewH = 640;
  var dpr = 1;

  function resizeCanvas() {
    var rect = canvas.getBoundingClientRect();
    viewW = Math.max(300, Math.round(rect.width || Math.min(480, window.innerWidth || 360)));
    viewH = Math.max(480, Math.round(rect.height || window.innerHeight || 640));
    dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(viewW * dpr);
    canvas.height = Math.round(viewH * dpr);
  }

  function getAppleGeom() {
    var r = Math.min(viewW * 0.31, viewH * 0.19, 126);
    return {
      cx: viewW * 0.45,
      cy: viewH * 0.50,
      r: r,
      drawSize: r * 2.28,
    };
  }

  function drawSunlitKitchenScene(geom) {
    // Cozy warm sunlit depth-of-field kitchen backdrop
    var wall = ctx.createLinearGradient(0, 0, 0, viewH * 0.74);
    wall.addColorStop(0, '#5e391e');
    wall.addColorStop(0.26, '#a97446');
    wall.addColorStop(0.62, '#e8c499');
    wall.addColorStop(1, '#d8aa77');
    ctx.fillStyle = wall;
    ctx.fillRect(0, 0, viewW, viewH);

    // Soft window sunlight shafts & warm studio bokeh
    var sun = ctx.createRadialGradient(viewW * 0.12, viewH * 0.18, 12, viewW * 0.28, viewH * 0.36, viewW * 0.92);
    sun.addColorStop(0, 'rgba(255, 252, 235, 0.62)');
    sun.addColorStop(0.45, 'rgba(255, 236, 198, 0.24)');
    sun.addColorStop(1, 'rgba(255, 236, 198, 0)');
    ctx.fillStyle = sun;
    ctx.fillRect(0, 0, viewW, viewH * 0.76);

    // Subtle kitchen shelf silhouette in background bokeh
    ctx.fillStyle = 'rgba(72, 36, 14, 0.12)';
    ctx.fillRect(viewW * 0.52, viewH * 0.25, viewW * 0.48, 12);
    ctx.fillStyle = 'rgba(255, 245, 224, 0.14)';
    ctx.beginPath(); ctx.arc(viewW * 0.18, viewH * 0.34, 42, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(viewW * 0.84, viewH * 0.31, 52, 0, Math.PI * 2); ctx.fill();

    // Oak wooden kitchen table
    var tableY = viewH * 0.69;
    var wt = getWoodTexture();
    ctx.drawImage(wt, 0, tableY, viewW, viewH - tableY);

    // Table front bevel light
    ctx.fillStyle = 'rgba(255, 242, 214, 0.35)';
    ctx.fillRect(0, tableY, viewW, 3);

    // Soft grounded contact shadow under the 3D apple
    var shadowY = geom.cy + geom.r * 0.98;
    var sh = ctx.createRadialGradient(geom.cx + 4, shadowY, 10, geom.cx + 4, shadowY, geom.r * 1.05);
    sh.addColorStop(0, 'rgba(32, 12, 4, 0.58)');
    sh.addColorStop(0.55, 'rgba(38, 16, 6, 0.26)');
    sh.addColorStop(1, 'rgba(38, 16, 6, 0)');
    ctx.fillStyle = sh;
    ctx.beginPath();
    ctx.ellipse(geom.cx + 4, shadowY, geom.r * 1.05, 22, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  function draw3DAppleAndPeel(geom, fruit) {
    var baked = getFruitBaked(state.fruitKey);
    var cx = geom.cx;
    var cy = geom.cy;
    var r = geom.r;
    var ds = geom.drawSize;
    var dx = cx - ds * 0.5;
    var dy = cy - ds * 0.5;

    // 1. Realistic Curved Woody Stem + Veined Leaf
    ctx.save();
    var stemG = ctx.createLinearGradient(cx - 4, cy - r * 1.18, cx + 16, cy - r * 0.72);
    stemG.addColorStop(0, '#45200a');
    stemG.addColorStop(0.5, '#7c4119');
    stemG.addColorStop(1, '#3b1906');
    ctx.strokeStyle = stemG;
    ctx.lineWidth = 7.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx, cy - r * 0.72);
    ctx.quadraticCurveTo(cx + 2, cy - r * 1.12, cx + 15, cy - r * 1.24);
    ctx.stroke();

    // Leaf with realistic midrib & warm edge highlight
    var leafG = ctx.createLinearGradient(cx + 6, cy - r * 1.24, cx + 56, cy - r * 0.86);
    leafG.addColorStop(0, '#4ea847');
    leafG.addColorStop(0.45, fruit.leafA);
    leafG.addColorStop(1, fruit.leafB);
    ctx.fillStyle = leafG;
    ctx.beginPath();
    ctx.moveTo(cx + 5, cy - r * 1.00);
    ctx.bezierCurveTo(cx + 22, cy - r * 1.34, cx + 52, cy - r * 1.20, cx + 58, cy - r * 0.92);
    ctx.bezierCurveTo(cx + 36, cy - r * 0.78, cx + 16, cy - r * 0.86, cx + 5, cy - r * 1.00);
    ctx.fill();
    ctx.strokeStyle = 'rgba(220, 252, 231, 0.45)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(cx + 8, cy - r * 0.99);
    ctx.quadraticCurveTo(cx + 30, cy - r * 1.08, cx + 52, cy - r * 0.94);
    ctx.stroke();
    ctx.restore();

    // 2. Draw True 3D Ray-Traced Fruit Skin (cross-fading between pre-baked rotation frames for silky 60fps spin!)
    var fExact = state.rotPhase * BAKE_FRAMES;
    var f0 = Math.floor(fExact) % BAKE_FRAMES;
    var f1 = (f0 + 1) % BAKE_FRAMES;
    var frac = fExact - Math.floor(fExact);

    ctx.save();
    ctx.drawImage(baked.skinFrames[f0], dx, dy, ds, ds);
    if (frac > 0.02) {
      ctx.globalAlpha = frac;
      ctx.drawImage(baked.skinFrames[f1], dx, dy, ds, ds);
      ctx.globalAlpha = 1;
    }

    // 3. Reveal True 3D Juicy Peeled Flesh on Top Portion (clipped along real diagonal spiral cut!)
    var seamY = cy - r * 0.78 + state.appleProgress * (r * 1.56);
    if (state.appleProgress > 0.004) {
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(dx, dy);
      ctx.lineTo(dx + ds, dy);
      ctx.lineTo(dx + ds, seamY + 5);
      ctx.bezierCurveTo(cx + r * 0.35, seamY + 15, cx - r * 0.35, seamY - 7, dx, seamY - 12);
      ctx.closePath();
      ctx.clip();
      ctx.drawImage(baked.flesh, dx, dy, ds, ds);
      ctx.restore();

      // Subtle crisp dark cut-lip shadow right below the freshly peeled seam
      ctx.strokeStyle = 'rgba(72, 16, 10, 0.42)';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(cx - r * 0.92, seamY - 9);
      ctx.bezierCurveTo(cx - r * 0.32, seamY - 5, cx + r * 0.32, seamY + 15, cx + r * 0.92, seamY + 6);
      ctx.stroke();
    }

    // 4. Visible Organic Bruise / Knot approaching blade
    if (state.bumpActive) {
      var distLeft = Math.max(0, state.nextBumpAt - state.appleProgress);
      var norm = distLeft / 0.10;
      var bx = cx + r * 0.34 - norm * r * 0.92;
      var by = seamY + 10;
      var bGrad = ctx.createRadialGradient(bx, by, 2, bx, by, 14);
      bGrad.addColorStop(0, '#3b1604');
      bGrad.addColorStop(0.65, '#78350f');
      bGrad.addColorStop(1, 'rgba(120, 53, 15, 0)');
      ctx.fillStyle = bGrad;
      ctx.beginPath();
      ctx.ellipse(bx, by, 14, 10, 0.15, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#fef08a';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(bx, by, 12, 8.5, 0.15, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();

    // 5. Guided Golden Dotted Peel Track
    if (state.phase !== 'snapped') {
      ctx.save();
      ctx.strokeStyle = state.phase === 'ready'
        ? 'rgba(254, 240, 138, 0.9)'
        : 'rgba(254, 240, 138, 0.32)';
      ctx.lineWidth = 2.8;
      ctx.setLineDash([7, 7]);
      ctx.lineDashOffset = -state.time * 42;
      ctx.beginPath();
      ctx.moveTo(cx - r * 0.72, seamY - 3);
      ctx.quadraticCurveTo(cx, seamY + 12, cx + r * 0.72, seamY + 3);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }

    // 6. True 3D Twisted Flat Ribbon Mesh (wide when facing front, thin edge-on, cream underside + glossy red skin!)
    var contactX = cx + r * 0.34 + state.knifeOffsetX * 22;
    var contactY = seamY + 7;
    if (state.lengthCm > 0.3) {
      draw3DTwistedRibbon(contactX, contactY, fruit);
    }

    // 7. Realistic Brushed-Steel Paring Knife with Contact Shadow
    drawRealisticKnife(contactX, contactY);

    // 8. Animated Finger Guide on ready screen
    if (state.phase === 'ready') {
      var wave = Math.sin(state.time * 3.2);
      var gx = cx + wave * (r * 0.65);
      var gy = seamY + 44;
      ctx.save();
      ctx.fillStyle = 'rgba(254, 240, 138, 0.28)';
      ctx.beginPath();
      ctx.arc(gx, gy, 24, 0, Math.PI * 2);
      ctx.fill();
      ctx.font = '32px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('👆', gx + 4, gy + 4);
      ctx.restore();
    }
  }

  // Real 3D Quad-Strip Helical Apple Peel Ribbon!
  function draw3DTwistedRibbon(startX, startY, fruit) {
    ctx.save();
    if (state.phase === 'snapped') {
      ctx.translate(0, state.snapFallY);
      ctx.translate(startX, startY);
      ctx.rotate(state.snapAngle);
      ctx.translate(-startX, -startY);
    }

    var coils = Math.min(7.5, Math.max(1.0, state.lengthCm / 15));
    var sway = Math.sin(state.time * 4.2) * (state.glideSpeed > 0.08 ? 9 : 3);
    var stepsPerCoil = 22;
    var totalSteps = Math.floor(coils * stepsPerCoil);
    var ribbonHalfH = 8.5;

    function ribbonPoint(idx) {
      var t = idx / stepsPerCoil;
      var ang = t * Math.PI * 2 - 0.35;
      var rad = 24 + Math.min(24, t * 4.5);
      var x = startX + 26 + Math.sin(ang) * rad + sway * (t / Math.max(1, coils));
      var y = startY + t * 26 + Math.cos(ang) * 5.5;
      var facing = Math.cos(ang); // +1 front (red outer), -1 back (cream inner)
      return { x: x, y: y, facing: facing, t: t };
    }

    // Two-pass painter's algorithm: back cream coils first, then front glossy red coils!
    for (var pass = 0; pass < 2; pass++) {
      for (var i = 0; i < totalSteps; i++) {
        var p0 = ribbonPoint(i);
        var p1 = ribbonPoint(i + 1);
        var fAvg = (p0.facing + p1.facing) * 0.5;
        var isFront = fAvg >= 0;
        if ((pass === 0 && isFront) || (pass === 1 && !isFront)) continue;

        var shade = 0.58 + 0.42 * Math.abs(fAvg);
        var baseRGB = isFront ? fruit.peelOuter : fruit.peelInner;
        var rC = Math.min(255, Math.round(baseRGB[0] * shade + (isFront ? Math.pow(Math.max(0, fAvg), 4) * 55 : 0)));
        var gC = Math.min(255, Math.round(baseRGB[1] * shade + (isFront ? Math.pow(Math.max(0, fAvg), 4) * 35 : 0)));
        var bC = Math.min(255, Math.round(baseRGB[2] * shade + (isFront ? Math.pow(Math.max(0, fAvg), 4) * 30 : 0)));

        // Taper ribbon tip smoothly at very bottom end
        var tipScale = i > totalSteps - 6 ? Math.max(0.25, (totalSteps - i) / 6) : 1.0;
        var h0 = ribbonHalfH * tipScale;
        var h1 = ribbonHalfH * (i + 1 > totalSteps - 6 ? Math.max(0.2, (totalSteps - (i + 1)) / 6) : 1.0);

        // Soft cast shadow behind ribbon quad
        ctx.fillStyle = 'rgba(36, 12, 4, 0.16)';
        ctx.beginPath();
        ctx.moveTo(p0.x + 4, p0.y - h0 + 6);
        ctx.lineTo(p1.x + 4, p1.y - h1 + 6);
        ctx.lineTo(p1.x + 4, p1.y + h1 + 6);
        ctx.lineTo(p0.x + 4, p0.y + h0 + 6);
        ctx.closePath();
        ctx.fill();

        // Real flat twisted ribbon quad
        ctx.fillStyle = 'rgb(' + rC + ',' + gC + ',' + bC + ')';
        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y - h0);
        ctx.lineTo(p1.x, p1.y - h1);
        ctx.lineTo(p1.x, p1.y + h1);
        ctx.lineTo(p0.x, p0.y + h0);
        ctx.closePath();
        ctx.fill();

        // Crisp pale cut-flesh rim along the bottom edge of the ribbon
        ctx.strokeStyle = 'rgba(255, 248, 220, 0.55)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y + h0);
        ctx.lineTo(p1.x, p1.y + h1);
        ctx.stroke();
      }
    }

    ctx.restore();
  }

  function drawRealisticKnife(contactX, contactY) {
    ctx.save();
    var vib = state.glideSpeed > 0.1 ? Math.sin(state.time * 48) * (1 + state.glideSpeed * 2.2) : 0;
    var tilt = -0.45 - Math.min(0.20, state.glideSpeed * 0.15);
    ctx.translate(contactX + vib * 0.4, contactY + vib * 0.25);
    ctx.rotate(tilt);

    // Contact shadow cast on apple
    ctx.fillStyle = 'rgba(26, 8, 2, 0.28)';
    ctx.beginPath();
    ctx.ellipse(26, 13, 66, 10, 0.04, 0, Math.PI * 2);
    ctx.fill();

    // Brushed stainless-steel paring blade
    var bladeG = ctx.createLinearGradient(-38, -13, 44, 13);
    bladeG.addColorStop(0, '#ffffff');
    bladeG.addColorStop(0.32, '#e2e8f0');
    bladeG.addColorStop(0.65, '#94a3b8');
    bladeG.addColorStop(1, '#475569');
    ctx.fillStyle = bladeG;
    ctx.beginPath();
    ctx.moveTo(-40, 3);
    ctx.quadraticCurveTo(-14, -14, 44, -11);
    ctx.lineTo(44, 9);
    ctx.quadraticCurveTo(-8, 13, -40, 3);
    ctx.closePath();
    ctx.fill();

    // Sharp beveled cutting edge reflection
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-38, 3);
    ctx.quadraticCurveTo(-8, 11, 42, 8);
    ctx.stroke();

    // Metallic bolster collar
    var bolG = ctx.createLinearGradient(42, -12, 52, 12);
    bolG.addColorStop(0, '#cbd5e1');
    bolG.addColorStop(0.5, '#64748b');
    bolG.addColorStop(1, '#334155');
    ctx.fillStyle = bolG;
    ctx.fillRect(42, -12, 10, 23);

    // Ergonomic walnut handle with warm highlight & grain
    var handleG = ctx.createLinearGradient(52, -13, 142, 13);
    handleG.addColorStop(0, '#c8803c');
    handleG.addColorStop(0.45, '#8c4a18');
    handleG.addColorStop(1, '#4f2206');
    ctx.fillStyle = handleG;
    ctx.beginPath();
    ctx.moveTo(52, -11);
    ctx.quadraticCurveTo(96, -15, 130, -13);
    ctx.quadraticCurveTo(144, -12, 144, 0);
    ctx.quadraticCurveTo(144, 12, 130, 13);
    ctx.quadraticCurveTo(96, 15, 52, 11);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#361604';
    ctx.lineWidth = 1.3;
    ctx.stroke();

    // Top handle specular sheen
    ctx.strokeStyle = 'rgba(255, 224, 178, 0.34)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(58, -7);
    ctx.quadraticCurveTo(96, -10, 132, -8);
    ctx.stroke();

    // Flush brass rivets
    ctx.fillStyle = '#fde68a';
    ctx.beginPath(); ctx.arc(76, 0, 3.3, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(112, 0, 3.3, 0, Math.PI * 2); ctx.fill();

    ctx.restore();
  }

  function render() {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, viewW, viewH);

    ctx.save();
    if (state.shakeTimer > 0) {
      var mag = state.shakeTimer * 24;
      ctx.translate((Math.random() - 0.5) * mag, (Math.random() - 0.5) * mag);
    }

    var geom = getAppleGeom();
    var fruit = FRUITS[state.fruitKey] || FRUITS.red;

    drawSunlitKitchenScene(geom);
    draw3DAppleAndPeel(geom, fruit);

    for (var i = 0; i < state.particles.length; i++) {
      var p = state.particles[i];
      ctx.globalAlpha = Math.max(0, Math.min(1, p.life * 1.6));
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 17px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
    for (var j = 0; j < state.popups.length; j++) {
      var pop = state.popups[j];
      ctx.globalAlpha = Math.max(0, Math.min(1, pop.life));
      ctx.strokeStyle = '#fffbeb';
      ctx.lineWidth = 4;
      ctx.strokeText(pop.text, pop.x, pop.y);
      ctx.fillStyle = pop.color;
      ctx.fillText(pop.text, pop.x, pop.y);
    }
    ctx.globalAlpha = 1;

    ctx.restore();
  }

  // ==========================================
  // 8. DIRECT TOUCH / MOUSE GLIDE INPUT
  // ==========================================
  canvas.addEventListener('pointerdown', function (e) {
    if (resultModal.classList.contains('open') || rankModal.classList.contains('open')) return;
    if (state.phase === 'snapped') return;
    e.preventDefault();
    ensurePeelLoop();
    if (state.phase === 'ready') {
      state.phase = 'peeling';
      state.idleTimer = 0;
    }
    state.dragging = true;
    state.pointerId = e.pointerId;
    state.lastPx = e.clientX;
    state.lastPy = e.clientY;
  });

  window.addEventListener('pointermove', function (e) {
    if (!state.dragging || e.pointerId !== state.pointerId || state.phase !== 'peeling') return;
    var dx = e.clientX - state.lastPx;
    var dy = e.clientY - state.lastPy;
    state.lastPx = e.clientX;
    state.lastPy = e.clientY;

    var dist = Math.hypot(dx, dy * 0.5);
    state.rawSpeedAccum += dist;

    var rect = canvas.getBoundingClientRect();
    var localX = e.clientX - rect.left;
    var geom = getAppleGeom();
    var rel = (localX - geom.cx) / Math.max(40, geom.r);
    state.knifeOffsetX = Math.max(-1, Math.min(1, rel));
  });

  function stopDrag(e) {
    if (e && state.pointerId !== null && e.pointerId !== state.pointerId) return;
    state.dragging = false;
    state.pointerId = null;
  }
  window.addEventListener('pointerup', stopDrag);
  window.addEventListener('pointercancel', stopDrag);
  window.addEventListener('blur', function () { state.dragging = false; state.pointerId = null; });

  // ==========================================
  // 9. FULL-SERVER LEADERBOARD & SDK ACTIONS
  // ==========================================
  var activeRankTab = 'day';

  function getDayBoardId() {
    var d = new Date();
    return 'apple_peel_day_' + d.getFullYear() + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0');
  }

  function submitCloudScore(scoreInt) {
    if (!xhs || !xhs.apiCloudStore || typeof xhs.apiCloudStore.setScore !== 'function') return;
    [getDayBoardId(), 'apple_peel_all'].forEach(function (bid) {
      try { xhs.apiCloudStore.setScore({ rankId: bid, score: scoreInt, success: function () {}, fail: function () {} }); } catch (_) {}
    });
  }

  function renderRankRows(list) {
    if (!list || !list.length) {
      rankListEl.innerHTML = '<div class="rank-empty">榜单暂时空着，快削一条超长苹果皮霸榜吧！🍎</div>';
      return;
    }
    var html = '';
    for (var i = 0; i < list.length; i++) {
      var item = list[i];
      var rankNo = item.rank || (i + 1);
      var medal = rankNo === 1 ? '🥇' : (rankNo === 2 ? '🥈' : (rankNo === 3 ? '🥉' : String(rankNo)));
      var name = item.nickname || item.nickName || item.name || ('削皮达人#' + rankNo);
      var cmStr = ((Number(item.score) || 0) / 10).toFixed(1) + ' cm';
      var avatar = item.avatar || item.avatarUrl || '';
      html += '<div class="rank-item"><div class="rank-left">' +
        '<span class="rank-num">' + medal + '</span>' +
        (avatar ? '<img class="rank-avatar" src="' + avatar + '" alt="" />' : '<span class="rank-avatar" style="display:inline-flex;align-items:center;justify-content:center;font-size:13px;">🍎</span>') +
        '<span class="rank-name">' + String(name).replace(/</g, '&lt;') + '</span>' +
        '</div><span class="rank-score">' + cmStr + '</span></div>';
    }
    rankListEl.innerHTML = html;
  }

  function loadLeaderboard() {
    myBestVal.textContent = localBestCm.toFixed(1) + ' cm';
    if (!xhs || !xhs.apiCloudStore || typeof xhs.apiCloudStore.getTopN !== 'function') {
      myRankVal.textContent = '小红书内可用';
      rankListEl.innerHTML = '<div class="rank-empty">🏆 全服最长果皮榜在小红书小工具内自动开启！<br/>在小红书内打开即可与全服玩家 PK 谁削的苹果皮最长~</div>';
      return;
    }
    var rankId = activeRankTab === 'day' ? getDayBoardId() : 'apple_peel_all';
    myRankVal.textContent = '读取中…';
    rankListEl.innerHTML = '<div class="rank-empty">正在读取全服榜单…</div>';
    try {
      xhs.apiCloudStore.getTopN({
        rankId: rankId,
        count: 50,
        success: function (res) {
          var list = (res && (res.list || res.data || res.rankList)) || [];
          renderRankRows(list);
          myRankVal.textContent = (res && res.selfRank) ? ('第 ' + res.selfRank + ' 名') : '暂未上榜';
        },
        fail: function (err) {
          var code = err && (err.errCode || err.code);
          myRankVal.textContent = code === 1005 ? '预览模式暂不支持' : '加载失败';
          rankListEl.innerHTML = code === 1005
            ? '<div class="rank-empty">正式发布后将在小红书内自动同步全服排行榜！</div>'
            : '<div class="rank-empty">榜单加载失败，请点「刷新」重试</div>';
        },
      });
    } catch (_) {
      myRankVal.textContent = '暂不可用';
    }
  }

  function openRankModal() {
    resultModal.classList.remove('open');
    rankModal.classList.add('open');
    loadLeaderboard();
  }

  function triggerRewardAuthor() {
    if (xhs && typeof xhs.rewardAuthor === 'function') {
      try {
        xhs.rewardAuthor({
          success: function () { showToast('❤️ 感谢赞赏支持，祝你刀刀不断皮！'); },
          fail: function () { showToast('❤️ 谢谢你的喜欢~'); },
        });
        return;
      } catch (_) {}
    }
    showToast('❤️ 感谢喜欢！小红书内打开可赞赏作者~');
  }

  function triggerCommentShare() {
    var cm = (Math.round(state.lengthCm * 10) / 10).toFixed(1);
    var text = '我在【削苹果不断皮】一刀削出了 ' + cm + ' cm 不断皮苹果皮（' + getComparison(state.lengthCm) + '），完整削完 ' + state.applesDone + ' 颗！有人能超过我吗？🍎🔪';
    if (xhs && xhs.interactionOpenApi && typeof xhs.interactionOpenApi.publishComment === 'function') {
      try {
        xhs.interactionOpenApi.publishComment({
          content: text,
          success: function () { showToast('💬 已填入评论草稿，去晒长度吧！'); },
          fail: function () { showToast('💬 战绩已备好，欢迎去评论区晒图！'); },
        });
        return;
      } catch (_) {}
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast('💬 战绩文案已复制，去评论区晒长度吧！');
      }).catch(function () {
        showToast('💬 你的纪录：' + cm + ' cm！');
      });
    } else {
      showToast('💬 你的纪录：' + cm + ' cm！');
    }
  }

  btnResetQuick.addEventListener('click', resetGame);
  btnPlayAgain.addEventListener('click', resetGame);
  btnRank.addEventListener('click', openRankModal);
  btnModalRank.addEventListener('click', openRankModal);
  btnRankClose.addEventListener('click', function () { rankModal.classList.remove('open'); });
  btnRefreshRank.addEventListener('click', loadLeaderboard);
  btnReward.addEventListener('click', triggerRewardAuthor);
  btnModalReward.addEventListener('click', triggerRewardAuthor);
  btnComment.addEventListener('click', triggerCommentShare);

  tabRankDay.addEventListener('click', function () {
    activeRankTab = 'day';
    tabRankDay.classList.add('active');
    tabRankAll.classList.remove('active');
    loadLeaderboard();
  });
  tabRankAll.addEventListener('click', function () {
    activeRankTab = 'all';
    tabRankAll.classList.add('active');
    tabRankDay.classList.remove('active');
    loadLeaderboard();
  });

  btnSound.addEventListener('click', function () {
    soundMuted = !soundMuted;
    btnSound.textContent = soundMuted ? '🔇' : '🔊';
    if (soundMuted) updatePeelSound(0, false);
  });

  fruitBar.addEventListener('click', function (e) {
    var btn = e.target.closest('.fruit-chip');
    if (!btn) return;
    var key = btn.getAttribute('data-fruit');
    if (!FRUITS[key]) return;
    state.fruitKey = key;
    var chips = fruitBar.querySelectorAll('.fruit-chip');
    for (var i = 0; i < chips.length; i++) chips[i].classList.remove('active');
    btn.classList.add('active');
    showToast('已切换为「' + FRUITS[key].name + '」');
  });

  // Pre-warm default red apple 3D bake before first frame
  getFruitBaked('red');

  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();
  resetGame();

  var lastTime = performance.now();
  function tick(now) {
    var dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
    lastTime = now;
    update(dt);
    render();
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();
