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
      filter.frequency.value = 2800;
      filter.Q.value = 2.0;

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
    var freq = inSweet ? (2600 + speedNorm * 1400) : (1800 + speedNorm * 2400);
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
  // 3. PHOTOREALISTIC FRUIT PALETTES & TEXTURES
  // ==========================================
  var FRUITS = {
    red: {
      name: '红富士苹果',
      baseLight: '#f6d186',
      stripeA: '#c9231d',
      stripeB: '#9e1312',
      stripeC: '#e34a2d',
      shadow: '#520709',
      dotColor: 'rgba(255, 240, 195, 0.42)',
      fleshTop: '#fffdf2',
      fleshMid: '#f7ecc9',
      fleshEdge: '#e6cf95',
      peelOuter: '#c81e1e',
      peelHi: '#f87171',
      peelInner: '#faecc2',
      juice: '#fee2e2',
      leafA: '#2e8b3c',
      leafB: '#165224',
    },
    green: {
      name: '脆甜青苹果',
      baseLight: '#e5f5a4',
      stripeA: '#6ea820',
      stripeB: '#44760f',
      stripeC: '#90c735',
      shadow: '#224208',
      dotColor: 'rgba(245, 255, 210, 0.48)',
      fleshTop: '#fbfff0',
      fleshMid: '#ebf5cc',
      fleshEdge: '#d2e69c',
      peelOuter: '#5b9417',
      peelHi: '#a3e635',
      peelInner: '#edf7cf',
      juice: '#ecfccb',
      leafA: '#228b22',
      leafB: '#14532d',
    },
    pear: {
      name: '黄金脆雪梨',
      baseLight: '#fff3b8',
      stripeA: '#d9a426',
      stripeB: '#a87612',
      stripeC: '#ecc246',
      shadow: '#5e3c06',
      dotColor: 'rgba(130, 82, 22, 0.36)',
      fleshTop: '#fffff7',
      fleshMid: '#faf2cc',
      fleshEdge: '#ebd996',
      peelOuter: '#c99318',
      peelHi: '#fde047',
      peelInner: '#fcf5d4',
      juice: '#fef9c3',
      leafA: '#2e8b3c',
      leafB: '#165224',
    },
    peach: {
      name: '粉嫩水蜜桃',
      baseLight: '#ffe8d6',
      stripeA: '#e85d88',
      stripeB: '#b83260',
      stripeC: '#f58ca8',
      shadow: '#6b1433',
      dotColor: 'rgba(255, 245, 248, 0.36)',
      fleshTop: '#fff9fa',
      fleshMid: '#fde2e7',
      fleshEdge: '#f6bcc8',
      peelOuter: '#db4676',
      peelHi: '#f9a8d4',
      peelInner: '#fde4e9',
      juice: '#fce7f3',
      leafA: '#2e8b3c',
      leafB: '#165224',
    },
  };

  // Pre-bake seamless photorealistic fruit skin texture (512x256) with organic striations + lenticels
  var skinTexCache = {};
  function getSkinTexture(key) {
    if (skinTexCache[key]) return skinTexCache[key];
    var f = FRUITS[key] || FRUITS.red;
    var c = document.createElement('canvas');
    c.width = 512;
    c.height = 256;
    var g = c.getContext('2d');

    // Warm yellow-red apple base
    var bg = g.createLinearGradient(0, 0, 0, 256);
    bg.addColorStop(0, f.baseLight);
    bg.addColorStop(0.18, f.stripeC);
    bg.addColorStop(0.55, f.stripeA);
    bg.addColorStop(0.88, f.stripeB);
    bg.addColorStop(1, f.baseLight);
    g.fillStyle = bg;
    g.fillRect(0, 0, 512, 256);

    // 140 organic vertical Fuji apple striations (wrapping seamlessly across x=0..512)
    var seed = 1337;
    function rand() {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    }
    for (var i = 0; i < 150; i++) {
      var x = rand() * 512;
      var w = 1.5 + rand() * 5.5;
      var col = i % 3 === 0 ? f.stripeB : (i % 3 === 1 ? f.stripeC : f.baseLight);
      g.fillStyle = col;
      g.globalAlpha = i % 3 === 2 ? 0.14 : (0.16 + rand() * 0.22);
      g.fillRect(x, 0, w, 256);
      if (x + w > 512) g.fillRect(x - 512, 0, w, 256);
    }

    // 320 tiny natural apple lenticel skin pores
    g.globalAlpha = 1;
    g.fillStyle = f.dotColor;
    for (var d = 0; d < 320; d++) {
      var dx = rand() * 512;
      var dy = 14 + rand() * 228;
      var dr = 0.7 + rand() * 1.4;
      g.beginPath();
      g.arc(dx, dy, dr, 0, Math.PI * 2);
      g.fill();
    }

    skinTexCache[key] = c;
    return c;
  }

  // Pre-bake warm sunlit oak kitchen table texture
  var woodTex = null;
  function getWoodTexture() {
    if (woodTex) return woodTex;
    var c = document.createElement('canvas');
    c.width = 512;
    c.height = 256;
    var g = c.getContext('2d');
    var bg = g.createLinearGradient(0, 0, 0, 256);
    bg.addColorStop(0, '#c8925a');
    bg.addColorStop(0.5, '#b67d47');
    bg.addColorStop(1, '#8c5a2d');
    g.fillStyle = bg;
    g.fillRect(0, 0, 512, 256);

    for (var y = 0; y < 256; y += 3) {
      g.strokeStyle = y % 9 === 0 ? 'rgba(72, 36, 12, 0.16)' : 'rgba(255, 224, 178, 0.08)';
      g.lineWidth = 1.5;
      g.beginPath();
      g.moveTo(0, y);
      g.bezierCurveTo(170, y + Math.sin(y * 0.08) * 5, 340, y - Math.cos(y * 0.06) * 5, 512, y);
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

    // Real-time smoothed knife glide speed (0..1.3; sweet zone 0.24..0.70; danger > 0.85)
    glideSpeed: 0,
    rawSpeedAccum: 0,
    idleTimer: 0,
    overSpeedTimer: 0,

    lengthCm: 0,
    applesDone: 0,
    appleProgress: 0, // 0..1 top to bottom
    skinScrollX: 0,   // scrolls photorealistic texture horizontally as apple spins!
    knifeOffsetX: 0,  // -1..1 subtle live blade slide across apple face
    sweetTime: 0,
    totalPeelTime: 0,
    lastMilestoneIdx: 0,
    hapticTick: 0,
    time: 0,

    // Visible bruise / bump spot on apple skin (must slow down when passing!)
    nextBumpAt: 0.28,
    bumpActive: false,

    // Snap & FX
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
        r: 2 + Math.random() * 2.5,
        color: color,
        life: 0.45 + Math.random() * 0.35,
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
    state.skinScrollX = 0;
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
  // 6. UPDATE & PHYSICS LOOP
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
      state.skinScrollX = (state.skinScrollX + 26 * dt) % 512;
      return;
    }

    // Convert finger movement accumulated this frame into normalized glide speed (0..1.25)
    var instSpeed = Math.min(1.3, (state.rawSpeedAccum / Math.max(0.012, dt)) / 420);
    state.rawSpeedAccum = 0;

    // Smooth response so finger feel is super responsive yet tactile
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
      state.skinScrollX = (state.skinScrollX + (140 + spd * 380) * dt) % 512;

      updatePeelSound(spd, inSweet);
      state.hapticTick += dt;
      if (state.hapticTick >= (inSweet ? 0.19 : 0.12)) {
        state.hapticTick = 0;
        hapticShort();
      }

      if (Math.random() < (inSweet ? 0.38 : 0.22)) {
        var geom = getAppleGeom();
        var seamY = geom.cy - geom.ry * 0.82 + state.appleProgress * (geom.ry * 1.64);
        var fruit = FRUITS[state.fruitKey];
        spawnJuice(geom.cx + geom.rx * 0.35 + state.knifeOffsetX * 26, seamY, fruit.juice, 1);
      }
    } else {
      updatePeelSound(0, false);
      // Allow brief pause (~1.6s) to reposition finger on screen without unfairly breaking!
      state.idleTimer += dt;
      if (state.idleTimer >= 1.85) {
        snapPeel('停刀太久，果皮拉断啦！');
        return;
      }
    }

    // Over-speed break check
    if (tooFast) {
      state.overSpeedTimer += dt * 1.75 * diff;
      if (state.overSpeedTimer >= 0.42) {
        snapPeel('划刀太快太猛，果皮崩断啦！');
        return;
      }
    } else {
      state.overSpeedTimer = Math.max(0, state.overSpeedTimer - dt * 2.2);
    }

    // Bruise / knot obstacle check
    if (!state.bumpActive && state.appleProgress >= state.nextBumpAt - 0.10) {
      state.bumpActive = true;
      showToast('⚠️ 前方褐色小疙瘩！放慢滑刀速度！');
    }
    if (state.bumpActive && state.appleProgress >= state.nextBumpAt) {
      state.bumpActive = false;
      var geomB = getAppleGeom();
      var kyB = geomB.cy - geomB.ry * 0.82 + state.appleProgress * (geomB.ry * 1.64);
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

    // Milestone toast
    for (var m = COMPARISONS.length - 1; m > state.lastMilestoneIdx; m--) {
      if (state.lengthCm >= COMPARISONS[m].cm) {
        state.lastMilestoneIdx = m;
        showToast('✨ ' + COMPARISONS[m].text);
        playMilestoneSfx();
        break;
      }
    }

    // Completed full apple -> seamless next apple!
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
  // 7. PHOTOREALISTIC 3D KITCHEN & APPLE RENDER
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
    var r = Math.min(viewW * 0.30, viewH * 0.185, 118);
    return {
      cx: viewW * 0.46,
      cy: viewH * 0.50,
      rx: r * 1.05,
      ry: r * 0.99,
    };
  }

  function traceApplePath(cx, cy, rx, ry) {
    ctx.beginPath();
    ctx.moveTo(cx, cy - ry * 0.80);
    ctx.bezierCurveTo(cx + rx * 0.52, cy - ry * 1.08, cx + rx * 1.12, cy - ry * 0.50, cx + rx * 0.98, cy + ry * 0.14);
    ctx.bezierCurveTo(cx + rx * 0.86, cy + ry * 0.80, cx + rx * 0.40, cy + ry * 1.05, cx, cy + ry * 0.86);
    ctx.bezierCurveTo(cx - rx * 0.40, cy + ry * 1.05, cx - rx * 0.86, cy + ry * 0.80, cx - rx * 0.98, cy + ry * 0.14);
    ctx.bezierCurveTo(cx - rx * 1.12, cy - ry * 0.50, cx - rx * 0.52, cy - ry * 1.08, cx, cy - ry * 0.80);
    ctx.closePath();
  }

  function drawSunlitKitchenScene(geom) {
    // 1. Warm cozy sunlit kitchen wall with bokeh sunlight
    var wall = ctx.createLinearGradient(0, 0, 0, viewH * 0.76);
    wall.addColorStop(0, '#7c4d2b');
    wall.addColorStop(0.28, '#c9935f');
    wall.addColorStop(0.65, '#f2d3ad');
    wall.addColorStop(1, '#e6bd8d');
    ctx.fillStyle = wall;
    ctx.fillRect(0, 0, viewW, viewH);

    // Diagonal golden morning window sunbeams
    ctx.save();
    var beam = ctx.createRadialGradient(viewW * 0.15, viewH * 0.22, 10, viewW * 0.32, viewH * 0.38, viewW * 0.85);
    beam.addColorStop(0, 'rgba(255, 251, 232, 0.55)');
    beam.addColorStop(0.5, 'rgba(255, 235, 195, 0.22)');
    beam.addColorStop(1, 'rgba(255, 235, 195, 0)');
    ctx.fillStyle = beam;
    ctx.fillRect(0, 0, viewW, viewH * 0.78);

    // Soft kitchen bokeh circles
    var bokeh = [
      [0.14, 0.28, 34, 0.18], [0.84, 0.26, 46, 0.14],
      [0.24, 0.42, 22, 0.16], [0.76, 0.44, 28, 0.13],
    ];
    for (var b = 0; b < bokeh.length; b++) {
      ctx.fillStyle = 'rgba(255, 248, 225, ' + bokeh[b][3] + ')';
      ctx.beginPath();
      ctx.arc(viewW * bokeh[b][0], viewH * bokeh[b][1], bokeh[b][2], 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // 2. Oak wooden kitchen counter (bottom 26%)
    var tableY = viewH * 0.72;
    var wt = getWoodTexture();
    ctx.drawImage(wt, 0, tableY, viewW, viewH - tableY);

    // Table edge highlight
    ctx.fillStyle = 'rgba(255, 240, 210, 0.35)';
    ctx.fillRect(0, tableY, viewW, 3);

    // Realistic oak cutting board sitting under the apple
    var boardY = geom.cy + geom.ry * 0.92;
    ctx.save();
    ctx.fillStyle = 'rgba(42, 18, 6, 0.34)';
    ctx.beginPath();
    ctx.ellipse(geom.cx + 8, boardY + 18, geom.rx * 1.18, 22, 0, 0, Math.PI * 2);
    ctx.fill();

    // Apple contact shadow on table
    var sh = ctx.createRadialGradient(geom.cx, boardY + 12, 8, geom.cx, boardY + 12, geom.rx * 0.95);
    sh.addColorStop(0, 'rgba(35, 12, 4, 0.48)');
    sh.addColorStop(0.6, 'rgba(35, 12, 4, 0.18)');
    sh.addColorStop(1, 'rgba(35, 12, 4, 0)');
    ctx.fillStyle = sh;
    ctx.beginPath();
    ctx.ellipse(geom.cx, boardY + 12, geom.rx * 0.95, 20, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawRealisticApple(geom, fruit) {
    var cx = geom.cx;
    var cy = geom.cy;
    var rx = geom.rx;
    var ry = geom.ry;

    // 1. Woody Stem + Realistic Shaded Leaf
    ctx.save();
    ctx.strokeStyle = '#5c2d0c';
    ctx.lineWidth = 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx, cy - ry * 0.74);
    ctx.quadraticCurveTo(cx + 3, cy - ry * 1.14, cx + 14, cy - ry * 1.24);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255, 224, 178, 0.35)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx - 1, cy - ry * 0.78);
    ctx.quadraticCurveTo(cx + 1, cy - ry * 1.12, cx + 11, cy - ry * 1.22);
    ctx.stroke();

    // Leaf with two-tone sunlight shading
    var leafG = ctx.createLinearGradient(cx + 6, cy - ry * 1.18, cx + 52, cy - ry * 0.90);
    leafG.addColorStop(0, fruit.leafA);
    leafG.addColorStop(1, fruit.leafB);
    ctx.fillStyle = leafG;
    ctx.beginPath();
    ctx.moveTo(cx + 5, cy - ry * 1.02);
    ctx.bezierCurveTo(cx + 22, cy - ry * 1.32, cx + 48, cy - ry * 1.18, cx + 54, cy - ry * 0.94);
    ctx.bezierCurveTo(cx + 34, cy - ry * 0.80, cx + 16, cy - ry * 0.88, cx + 5, cy - ry * 1.02);
    ctx.fill();
    ctx.strokeStyle = 'rgba(220, 252, 231, 0.5)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(cx + 8, cy - ry * 1.01);
    ctx.quadraticCurveTo(cx + 28, cy - ry * 1.08, cx + 48, cy - ry * 0.96);
    ctx.stroke();
    ctx.restore();

    // 2. Clipped Photorealistic Apple Sphere
    ctx.save();
    traceApplePath(cx, cy, rx, ry);
    ctx.clip();

    // Draw scrolling pre-baked striped & speckled Fuji apple texture!
    var tex = getSkinTexture(state.fruitKey);
    var scrollX = Math.floor(state.skinScrollX) % 512;
    var destW = rx * 2.3;
    var destH = ry * 2.2;
    var destX = cx - destW * 0.5;
    var destY = cy - destH * 0.5;
    var pxOffset = (scrollX / 512) * destW;
    ctx.drawImage(tex, destX - pxOffset, destY, destW, destH);
    ctx.drawImage(tex, destX - pxOffset + destW, destY, destW, destH);

    // 3D Spherical Volume Lighting Overlay (multiply-like shadow + warm bounce rim light)
    var sphereShadow = ctx.createRadialGradient(
      cx - rx * 0.34, cy - ry * 0.32, rx * 0.12,
      cx + rx * 0.08, cy + ry * 0.08, rx * 1.18
    );
    sphereShadow.addColorStop(0, 'rgba(255, 255, 245, 0.24)');
    sphereShadow.addColorStop(0.45, 'rgba(255, 255, 255, 0)');
    sphereShadow.addColorStop(0.80, 'rgba(65, 8, 8, 0.34)');
    sphereShadow.addColorStop(1, 'rgba(40, 4, 4, 0.62)');
    ctx.fillStyle = sphereShadow;
    ctx.fillRect(cx - rx * 1.2, cy - ry * 1.2, rx * 2.4, ry * 2.4);

    // Top stem-cavity natural dimple shadow
    var dimple = ctx.createRadialGradient(cx, cy - ry * 0.78, 3, cx, cy - ry * 0.78, rx * 0.36);
    dimple.addColorStop(0, 'rgba(72, 30, 8, 0.55)');
    dimple.addColorStop(0.6, 'rgba(130, 65, 18, 0.18)');
    dimple.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = dimple;
    ctx.beginPath();
    ctx.ellipse(cx, cy - ry * 0.76, rx * 0.38, ry * 0.18, 0, 0, Math.PI * 2);
    ctx.fill();

    // 3. Exposed Juicy Creamy-White Apple Flesh (top peeled portion)
    var seamY = cy - ry * 0.80 + state.appleProgress * (ry * 1.62);
    if (state.appleProgress > 0.004) {
      var fleshG = ctx.createRadialGradient(cx - rx * 0.28, cy - ry * 0.34, rx * 0.06, cx, cy, rx * 1.18);
      fleshG.addColorStop(0, fruit.fleshTop);
      fleshG.addColorStop(0.55, fruit.fleshMid);
      fleshG.addColorStop(1, fruit.fleshEdge);
      ctx.fillStyle = fleshG;

      ctx.beginPath();
      ctx.moveTo(cx - rx * 1.2, cy - ry * 1.2);
      ctx.lineTo(cx + rx * 1.2, cy - ry * 1.2);
      ctx.lineTo(cx + rx * 1.2, seamY + 4);
      ctx.bezierCurveTo(cx + rx * 0.35, seamY + 14, cx - rx * 0.35, seamY - 8, cx - rx * 1.2, seamY - 12);
      ctx.closePath();
      ctx.fill();

      // Subtle knife-carved spiral facet lines on juicy flesh
      ctx.strokeStyle = 'rgba(180, 120, 40, 0.14)';
      ctx.lineWidth = 1.6;
      for (var fy = cy - ry * 0.76; fy < seamY - 5; fy += 12) {
        ctx.beginPath();
        ctx.moveTo(cx - rx, fy - 5);
        ctx.quadraticCurveTo(cx, fy + 6, cx + rx, fy - 1);
        ctx.stroke();
      }

      // 3D shadow cast on peeled flesh
      var fSh = ctx.createRadialGradient(cx - rx * 0.3, cy - ry * 0.3, rx * 0.2, cx, cy, rx * 1.15);
      fSh.addColorStop(0, 'rgba(255,255,255,0)');
      fSh.addColorStop(0.78, 'rgba(120, 72, 20, 0.14)');
      fSh.addColorStop(1, 'rgba(80, 40, 10, 0.36)');
      ctx.fillStyle = fSh;
      ctx.fillRect(cx - rx * 1.2, cy - ry * 1.2, rx * 2.4, seamY - (cy - ry * 1.2) + 20);

      // Crisp bevel edge where skin meets peeled flesh
      ctx.strokeStyle = fruit.peelOuter;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cx - rx * 1.1, seamY - 11);
      ctx.bezierCurveTo(cx - rx * 0.35, seamY - 8, cx + rx * 0.35, seamY + 14, cx + rx * 1.1, seamY + 4);
      ctx.stroke();
    }

    // 4. Visible Brown Fruit Bruise / Knot approaching blade!
    if (state.bumpActive) {
      var distLeft = Math.max(0, state.nextBumpAt - state.appleProgress);
      var norm = distLeft / 0.10;
      var bx = cx + rx * 0.35 - norm * rx * 0.95;
      var by = seamY + 8;
      var bGrad = ctx.createRadialGradient(bx, by, 2, bx, by, 14);
      bGrad.addColorStop(0, '#451a03');
      bGrad.addColorStop(0.65, '#78350f');
      bGrad.addColorStop(1, 'rgba(120, 53, 15, 0)');
      ctx.fillStyle = bGrad;
      ctx.beginPath();
      ctx.ellipse(bx, by, 14, 11, 0.15, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#fef08a';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(bx, by, 12, 9, 0.15, 0, Math.PI * 2);
      ctx.stroke();
    }

    // 5. Realistic Glossy Studio Specular Highlight (window reflection on wet apple!)
    ctx.fillStyle = 'rgba(255, 255, 255, 0.34)';
    ctx.beginPath();
    ctx.ellipse(cx - rx * 0.44, cy - ry * 0.26, rx * 0.17, ry * 0.32, -0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
    ctx.beginPath();
    ctx.ellipse(cx - rx * 0.47, cy - ry * 0.34, rx * 0.06, ry * 0.12, -0.35, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore(); // end apple clip

    // 6. Guided Dotted Golden Peel Track across the apple belly (so user IMMEDIATELY sees where & how to glide!)
    if (state.phase !== 'snapped') {
      ctx.save();
      ctx.strokeStyle = state.phase === 'ready'
        ? 'rgba(254, 240, 138, 0.85)'
        : 'rgba(254, 240, 138, 0.38)';
      ctx.lineWidth = 3;
      ctx.setLineDash([7, 7]);
      ctx.lineDashOffset = -state.time * 42;
      ctx.beginPath();
      ctx.moveTo(cx - rx * 0.72, seamY - 4);
      ctx.quadraticCurveTo(cx, seamY + 12, cx + rx * 0.74, seamY + 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }

    // 7. Realistic 3D Curling Unbroken Peel Ribbon draping & coiling down!
    var contactX = cx + rx * 0.36 + state.knifeOffsetX * 22;
    var contactY = seamY + 6;
    if (state.lengthCm > 0.3) {
      drawRealisticPeelRibbon(contactX, contactY, fruit);
    }

    // 8. Photorealistic Paring Knife right at the cut point
    drawRealisticKnife(contactX, contactY);

    // 9. Animated Finger Swipe Guide on ready screen so user knows in 0.5s how to play!
    if (state.phase === 'ready') {
      var wave = Math.sin(state.time * 3.2);
      var gx = cx + wave * (rx * 0.65);
      var gy = seamY + 42;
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

  function drawRealisticPeelRibbon(startX, startY, fruit) {
    ctx.save();
    if (state.phase === 'snapped') {
      ctx.translate(0, state.snapFallY);
      ctx.translate(startX, startY);
      ctx.rotate(state.snapAngle);
      ctx.translate(-startX, -startY);
    }

    var coils = Math.min(8.5, Math.max(1.1, state.lengthCm / 15));
    var sway = Math.sin(state.time * 4.5) * (state.glideSpeed > 0.1 ? 8 : 3);
    var segs = Math.floor(coils * 16);
    var ribbonW = 15;

    for (var pass = 0; pass < 2; pass++) {
      for (var i = 0; i < segs; i++) {
        var t0 = i / 16;
        var t1 = (i + 1) / 16;
        var a0 = t0 * Math.PI * 2;
        var a1 = t1 * Math.PI * 2;
        var isFront = Math.cos((a0 + a1) * 0.5) >= 0;
        if ((pass === 0 && isFront) || (pass === 1 && !isFront)) continue;

        var rad0 = 24 + Math.min(22, t0 * 4.2);
        var rad1 = 24 + Math.min(22, t1 * 4.2);
        var x0 = startX + 22 + Math.sin(a0) * rad0 + sway * (t0 / Math.max(1, coils));
        var y0 = startY + t0 * 24 + Math.cos(a0) * 5;
        var x1 = startX + 22 + Math.sin(a1) * rad1 + sway * (t1 / Math.max(1, coils));
        var y1 = startY + t1 * 24 + Math.cos(a1) * 5;

        // Drop shadow behind peel coil
        ctx.strokeStyle = 'rgba(42, 16, 4, 0.24)';
        ctx.lineWidth = ribbonW + 2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(x0 + 3, y0 + 5);
        ctx.lineTo(x1 + 3, y1 + 5);
        ctx.stroke();

        // Main peel body (bright outer skin on front, pale creamy flesh on inner curl!)
        ctx.strokeStyle = isFront ? fruit.peelOuter : fruit.peelInner;
        ctx.lineWidth = ribbonW;
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.stroke();

        // Glossy specular sheen along outer red peel
        if (isFront) {
          ctx.strokeStyle = fruit.peelHi;
          ctx.lineWidth = 3.2;
          ctx.beginPath();
          ctx.moveTo(x0, y0 - 3.5);
          ctx.lineTo(x1, y1 - 3.5);
          ctx.stroke();
        }
      }
    }
    ctx.restore();
  }

  function drawRealisticKnife(contactX, contactY) {
    ctx.save();
    var vib = state.glideSpeed > 0.1 ? Math.sin(state.time * 48) * (1 + state.glideSpeed * 2.4) : 0;
    var tilt = -0.44 - Math.min(0.22, state.glideSpeed * 0.16);
    ctx.translate(contactX + vib * 0.4, contactY + vib * 0.25);
    ctx.rotate(tilt);

    // Contact shadow on apple
    ctx.fillStyle = 'rgba(30, 10, 4, 0.26)';
    ctx.beginPath();
    ctx.ellipse(24, 12, 62, 10, 0.05, 0, Math.PI * 2);
    ctx.fill();

    // Brushed stainless-steel blade
    var bladeG = ctx.createLinearGradient(-34, -12, 42, 12);
    bladeG.addColorStop(0, '#ffffff');
    bladeG.addColorStop(0.4, '#e2e8f0');
    bladeG.addColorStop(0.75, '#94a3b8');
    bladeG.addColorStop(1, '#475569');
    ctx.fillStyle = bladeG;
    ctx.beginPath();
    ctx.moveTo(-36, 3);
    ctx.quadraticCurveTo(-14, -13, 42, -11);
    ctx.lineTo(42, 9);
    ctx.quadraticCurveTo(-8, 12, -36, 3);
    ctx.closePath();
    ctx.fill();

    // Razor edge gleam
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-34, 3);
    ctx.quadraticCurveTo(-8, 10, 40, 8);
    ctx.stroke();

    // Steel bolster
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(40, -12, 10, 23);

    // Walnut wooden handle
    var handleG = ctx.createLinearGradient(50, -13, 132, 13);
    handleG.addColorStop(0, '#c27834');
    handleG.addColorStop(0.5, '#8c4a19');
    handleG.addColorStop(1, '#542608');
    ctx.fillStyle = handleG;
    ctx.beginPath();
    ctx.moveTo(50, -11);
    ctx.lineTo(124, -14);
    ctx.quadraticCurveTo(138, -14, 138, 0);
    ctx.quadraticCurveTo(138, 14, 124, 14);
    ctx.lineTo(50, 11);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#3b1905';
    ctx.lineWidth = 1.4;
    ctx.stroke();

    // Brass rivets
    ctx.fillStyle = '#fde68a';
    ctx.beginPath(); ctx.arc(72, 0, 3.2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(106, 0, 3.2, 0, Math.PI * 2); ctx.fill();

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
    drawRealisticApple(geom, fruit);

    // Particles
    for (var i = 0; i < state.particles.length; i++) {
      var p = state.particles[i];
      ctx.globalAlpha = Math.max(0, Math.min(1, p.life * 1.6));
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // Popups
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

    // Subtle visual knife follow across apple belly (canvas-local X)
    var rect = canvas.getBoundingClientRect();
    var localX = e.clientX - rect.left;
    var geom = getAppleGeom();
    var rel = (localX - geom.cx) / Math.max(40, geom.rx);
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
