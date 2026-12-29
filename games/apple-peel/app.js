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
        navigator.vibrate(10);
      }
    } catch (_) {}
  }

  function hapticSnap() {
    try {
      if (xhs && typeof xhs.vibrateLong === 'function') {
        xhs.vibrateLong({});
      } else if (navigator && navigator.vibrate) {
        navigator.vibrate([40, 30, 60]);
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
        ch[i] = (Math.random() * 2 - 1) * 0.45;
      }
      var src = ac.createBufferSource();
      src.buffer = buf;
      src.loop = true;

      var filter = ac.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 2600;
      filter.Q.value = 1.8;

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

  function updatePeelSound(active, speedNorm, inSweet) {
    if (soundMuted || !audioCtx || !peelGainNode || !peelFilterNode) return;
    var now = audioCtx.currentTime;
    if (!active) {
      peelGainNode.gain.setTargetAtTime(0.0001, now, 0.04);
      return;
    }
    var vol = Math.min(0.16, 0.03 + speedNorm * 0.11);
    var freq = inSweet ? (2500 + speedNorm * 1400) : (1600 + speedNorm * 2200);
    peelGainNode.gain.setTargetAtTime(vol, now, 0.03);
    peelFilterNode.frequency.setTargetAtTime(freq, now, 0.04);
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
    playTone(587.3, 0.11, 'triangle', 0.14);
    setTimeout(function () { playTone(880, 0.18, 'triangle', 0.16); }, 70);
  }

  function playAppleCompleteSfx() {
    playTone(523.2, 0.10, 'triangle', 0.14);
    setTimeout(function () { playTone(659.3, 0.10, 'triangle', 0.15); }, 80);
    setTimeout(function () { playTone(784.0, 0.12, 'triangle', 0.16); }, 160);
    setTimeout(function () { playTone(1046.5, 0.28, 'sine', 0.18); }, 240);
  }

  function playSnapSfx() {
    playTone(420, 0.08, 'sawtooth', 0.18, 95);
    setTimeout(function () { playTone(210, 0.24, 'triangle', 0.14, 110); }, 90);
  }

  // ==========================================
  // 3. FRUIT SKINS & LENGTH COMPARISONS
  // ==========================================
  var FRUITS = {
    red: {
      name: '红富士苹果',
      skinTop: '#f87171',
      skinMid: '#dc2626',
      skinDark: '#7f1d1d',
      skinRim: '#ef4444',
      fleshLight: '#fffbeb',
      fleshMid: '#fef3c7',
      fleshShadow: '#fde68a',
      peelOuter: '#dc2626',
      peelInner: '#fef3c7',
      juice: '#fecaca',
      leaf: '#22c55e',
    },
    green: {
      name: '脆甜青苹果',
      skinTop: '#bef264',
      skinMid: '#65a30d',
      skinDark: '#365314',
      skinRim: '#84cc16',
      fleshLight: '#f7fee7',
      fleshMid: '#ecfccb',
      fleshShadow: '#d9f99d',
      peelOuter: '#65a30d',
      peelInner: '#ecfccb',
      juice: '#d9f99d',
      leaf: '#16a34a',
    },
    pear: {
      name: '黄金脆雪梨',
      skinTop: '#fef08a',
      skinMid: '#eab308',
      skinDark: '#854d0e',
      skinRim: '#facc15',
      fleshLight: '#fffef5',
      fleshMid: '#fef9c3',
      fleshShadow: '#fde68a',
      peelOuter: '#ca8a04',
      peelInner: '#fef9c3',
      juice: '#fef08a',
      leaf: '#22c55e',
    },
    peach: {
      name: '粉嫩水蜜桃',
      skinTop: '#fbcfe8',
      skinMid: '#f472b6',
      skinDark: '#9d174d',
      skinRim: '#f9a8d4',
      fleshLight: '#fff5f7',
      fleshMid: '#ffe4e6',
      fleshShadow: '#fecdd3',
      peelOuter: '#ec4899',
      peelInner: '#ffe4e6',
      juice: '#fbcfe8',
      leaf: '#16a34a',
    },
  };

  var COMPARISONS = [
    { cm: 0, text: '刚下刀，稳住别抖~' },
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
  var stageWrap = document.getElementById('stageWrap');
  var valLength = document.getElementById('valLength');
  var valApples = document.getElementById('valApples');
  var valBest = document.getElementById('valBest');
  var valCompare = document.getElementById('valCompare');
  var comboTag = document.getElementById('comboTag');
  var tensionState = document.getElementById('tensionState');
  var tensionNeedle = document.getElementById('tensionNeedle');
  var btnPeel = document.getElementById('btnPeel');
  var peelBtnMain = document.getElementById('peelBtnMain');
  var peelBtnSub = document.getElementById('peelBtnSub');
  var btnResetQuick = document.getElementById('btnResetQuick');
  var btnSound = document.getElementById('btnSound');
  var btnRank = document.getElementById('btnRank');
  var btnReward = document.getElementById('btnReward');
  var fruitBar = document.getElementById('fruitBar');
  var toastEl = document.getElementById('toastEl');
  var milestoneEl = document.getElementById('milestoneEl');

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
  // 5. GAME STATE
  // ==========================================
  var BEST_STORAGE_KEY = 'apple_peel_best_cm_v1';
  var localBestCm = 0;
  try {
    localBestCm = parseFloat(localStorage.getItem(BEST_STORAGE_KEY) || '0') || 0;
  } catch (_) {}

  var state = {
    fruitKey: 'red',
    phase: 'ready', // 'ready' | 'peeling' | 'snapped'
    holding: false,
    lengthCm: 0,
    applesDone: 0,
    appleProgress: 0, // 0..1 top to bottom on current apple
    spinAngle: 0,
    tension: 0.45, // 0..1 (sweet zone 0.34..0.72)
    dangerTimer: 0, // accumulates when out of safe zone
    sweetTime: 0,
    totalPeelTime: 0,
    lastMilestoneIdx: 0,
    hapticTick: 0,
    time: 0,

    // Incoming skin bump obstacle (progress 0..1 on current apple)
    nextBumpAt: 0.32,
    bumpActive: false,
    bumpAngle: 0,
    bumpPassedCount: 0,

    // Detached falling peel animation after snap
    snapFallY: 0,
    snapFallVy: 0,
    snapAngle: 0,
    snapReason: '',
    shakeTimer: 0,
    celebrateTimer: 0,

    // Visual particles & floating popups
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

  var milestoneTimer = null;
  function showMilestone(msg) {
    if (!milestoneEl) return;
    milestoneEl.textContent = msg;
    milestoneEl.classList.add('show');
    if (milestoneTimer) clearTimeout(milestoneTimer);
    milestoneTimer = setTimeout(function () {
      milestoneEl.classList.remove('show');
    }, 2000);
  }

  function addPopup(x, y, text, color) {
    state.popups.push({ x: x, y: y, text: text, color: color || '#15803d', life: 1.0 });
  }

  function spawnJuice(x, y, color, count) {
    var n = count || 4;
    for (var i = 0; i < n; i++) {
      var a = -Math.PI * 0.25 + (Math.random() - 0.5) * 1.4;
      var spd = 40 + Math.random() * 90;
      state.particles.push({
        x: x,
        y: y,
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
    for (var i = 0; i < 28; i++) {
      var a = Math.random() * Math.PI * 2;
      var spd = 70 + Math.random() * 170;
      state.particles.push({
        x: cx,
        y: cy,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd - 60,
        r: 3.5 + Math.random() * 3,
        color: cols[i % cols.length],
        life: 0.9 + Math.random() * 0.6,
      });
    }
  }

  // ==========================================
  // 6. GAMEPLAY LOGIC
  // ==========================================
  function resetGame(keepFruit) {
    state.phase = 'ready';
    state.holding = false;
    state.lengthCm = 0;
    state.applesDone = 0;
    state.appleProgress = 0;
    state.spinAngle = 0;
    state.tension = 0.48;
    state.dangerTimer = 0;
    state.sweetTime = 0;
    state.totalPeelTime = 0;
    state.lastMilestoneIdx = 0;
    state.nextBumpAt = 0.28 + Math.random() * 0.14;
    state.bumpActive = false;
    state.bumpPassedCount = 0;
    state.snapFallY = 0;
    state.snapFallVy = 0;
    state.snapAngle = 0;
    state.snapReason = '';
    state.shakeTimer = 0;
    state.celebrateTimer = 0;
    state.particles = [];
    state.popups = [];
    if (!keepFruit) state.fruitKey = state.fruitKey || 'red';
    resultModal.classList.remove('open');
    btnPeel.classList.remove('holding');
    peelBtnMain.textContent = '🔪 按住削皮';
    peelBtnSub.textContent = '按住加力 · 松手减压 · 遇疙瘩轻放';
    updatePeelSound(false, 0, true);
    updateHUD();
  }

  function snapPeel(reason) {
    if (state.phase === 'snapped') return;
    state.phase = 'snapped';
    state.holding = false;
    state.snapReason = reason;
    state.snapFallY = 0;
    state.snapFallVy = 40;
    state.shakeTimer = 0.35;
    btnPeel.classList.remove('holding');
    updatePeelSound(false, 0, false);
    playSnapSfx();
    hapticSnap();

    var finalCm = Math.round(state.lengthCm * 10) / 10;
    if (finalCm > localBestCm) {
      localBestCm = finalCm;
      try { localStorage.setItem(BEST_STORAGE_KEY, String(localBestCm)); } catch (_) {}
    }

    // Auto-sync score to Xiaohongshu full-server leaderboard
    if (finalCm >= 1) {
      submitCloudScore(Math.round(finalCm * 10));
    }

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

  function startHolding() {
    if (resultModal.classList.contains('open') || rankModal.classList.contains('open')) return;
    if (state.phase === 'snapped') return;
    ensurePeelLoop();
    if (state.phase === 'ready') {
      state.phase = 'peeling';
      state.tension = 0.46;
      showToast('稳住绿色甜区，遇到小疙瘩轻放手！');
    }
    state.holding = true;
    btnPeel.classList.add('holding');
    peelBtnMain.textContent = '🔪 正在削皮...';
    peelBtnSub.textContent = '松手减速减压 · 保持在绿色区';
  }

  function stopHolding() {
    state.holding = false;
    btnPeel.classList.remove('holding');
    if (state.phase === 'peeling') {
      peelBtnMain.textContent = '🔪 按住继续削';
      peelBtnSub.textContent = '别停太久，会断皮哦！';
    }
  }

  function update(dt) {
    state.time += dt;
    if (state.shakeTimer > 0) state.shakeTimer = Math.max(0, state.shakeTimer - dt);
    if (state.celebrateTimer > 0) state.celebrateTimer = Math.max(0, state.celebrateTimer - dt);

    // Update particles
    for (var i = state.particles.length - 1; i >= 0; i--) {
      var p = state.particles[i];
      p.life -= dt;
      if (p.life <= 0) {
        state.particles.splice(i, 1);
      } else {
        p.vy += 320 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
      }
    }

    // Update popups
    for (var j = state.popups.length - 1; j >= 0; j--) {
      var pop = state.popups[j];
      pop.life -= dt * 1.15;
      pop.y -= 36 * dt;
      if (pop.life <= 0) state.popups.splice(j, 1);
    }

    if (state.phase === 'snapped') {
      state.snapFallVy += 560 * dt;
      state.snapFallY += state.snapFallVy * dt;
      state.snapAngle += 1.6 * dt;
      return;
    }

    if (state.phase !== 'peeling') {
      state.spinAngle += dt * 0.45;
      return;
    }

    // Difficulty scales gently with each completed apple
    var diff = 1 + state.applesDone * 0.16;
    var riseRate = (0.46 + 0.08 * Math.sin(state.time * 2.1)) * diff;
    var fallRate = 0.42 * diff;

    if (state.holding) {
      state.tension = Math.min(1.0, state.tension + riseRate * dt);
    } else {
      state.tension = Math.max(0.0, state.tension - fallRate * dt);
    }

    var inSweet = state.tension >= 0.34 && state.tension <= 0.72;
    var tooHigh = state.tension > 0.86;
    var tooLow = state.tension < 0.10;

    state.totalPeelTime += dt;
    if (inSweet) state.sweetTime += dt;

    // Peel speed & length gain
    var speedNorm = Math.max(0.12, state.tension);
    var peelRate = (0.072 + speedNorm * 0.095) * (1 + state.applesDone * 0.08);
    var cmGain = (inSweet ? 14.5 : 9.2) * speedNorm * dt;

    state.appleProgress += peelRate * dt;
    state.lengthCm += cmGain;
    state.spinAngle += (2.4 + speedNorm * 4.2) * dt;

    // Audio & subtle haptic rhythm
    updatePeelSound(true, speedNorm, inSweet);
    state.hapticTick += dt;
    if (state.hapticTick >= (inSweet ? 0.22 : 0.14)) {
      state.hapticTick = 0;
      if (inSweet || tooHigh) hapticShort();
    }

    // Juicy droplets from knife contact point
    if (Math.random() < (inSweet ? 0.32 : 0.15)) {
      var geom = getAppleGeom();
      var ky = geom.cy - geom.ry * 0.76 + state.appleProgress * (geom.ry * 1.52);
      var fruit = FRUITS[state.fruitKey];
      spawnJuice(geom.cx + geom.rx * 0.62, ky, fruit.juice, 1);
    }

    // Check fruit skin bump obstacle
    if (!state.bumpActive && state.appleProgress >= state.nextBumpAt - 0.09) {
      state.bumpActive = true;
      showToast('⚠️ 遇到果皮小疙瘩！轻放手慢过！');
    }
    if (state.bumpActive && state.appleProgress >= state.nextBumpAt) {
      state.bumpActive = false;
      state.bumpPassedCount += 1;
      var geomB = getAppleGeom();
      var kyB = geomB.cy - geomB.ry * 0.76 + state.appleProgress * (geomB.ry * 1.52);
      if (state.tension > 0.68) {
        snapPeel('遇小疙瘩未减速，卡断啦！');
        return;
      } else {
        state.lengthCm += 5.0;
        addPopup(geomB.cx, kyB - 18, '+5.0 cm 丝滑过坎！', '#15803d');
        playMilestoneSfx();
        state.nextBumpAt = state.appleProgress + 0.24 + Math.random() * 0.16;
      }
    }

    // Danger timer for too high or too low tension
    if (tooHigh) {
      state.dangerTimer += dt * 1.65;
      if (state.dangerTimer >= 0.55) {
        snapPeel('用力过猛，一刀削断啦！');
        return;
      }
    } else if (tooLow) {
      state.dangerTimer += dt * 1.35;
      if (state.dangerTimer >= 0.65) {
        snapPeel('停顿太久，果皮扯断啦！');
        return;
      }
    } else {
      state.dangerTimer = Math.max(0, state.dangerTimer - dt * 1.8);
    }

    // Check milestone banners
    for (var m = COMPARISONS.length - 1; m > state.lastMilestoneIdx; m--) {
      if (state.lengthCm >= COMPARISONS[m].cm) {
        state.lastMilestoneIdx = m;
        showMilestone('✨ ' + COMPARISONS[m].text);
        playMilestoneSfx();
        break;
      }
    }

    // Completed whole apple! Seamless endless next apple!
    if (state.appleProgress >= 1.0) {
      state.applesDone += 1;
      state.appleProgress = 0;
      state.nextBumpAt = 0.25 + Math.random() * 0.14;
      state.bumpActive = false;
      state.celebrateTimer = 1.4;
      state.lengthCm += 10.0;
      var geomC = getAppleGeom();
      spawnConfetti(geomC.cx, geomC.cy);
      addPopup(geomC.cx, geomC.cy - 40, '🎉 整颗不断皮！+10 cm', '#dc2626');
      showMilestone('🍎 完整削完第 ' + state.applesDone + ' 颗！速度升级！');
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
      ? '按住下方按钮或屏幕开始削皮~'
      : getComparison(cm);

    var pct = Math.max(2, Math.min(98, Math.round(state.tension * 100)));
    tensionNeedle.style.left = pct + '%';

    if (state.phase === 'ready') {
      tensionState.textContent = '准备就绪';
      tensionState.className = 'tension-state';
      comboTag.textContent = '等待下刀';
      comboTag.style.color = '#9a3412';
    } else if (state.phase === 'snapped') {
      tensionState.textContent = '果皮已断';
      tensionState.className = 'tension-state warn';
      comboTag.textContent = '咔嚓断皮';
      comboTag.style.color = '#dc2626';
    } else if (state.tension > 0.82) {
      tensionState.textContent = '⚠️ 太用力！快松手！';
      tensionState.className = 'tension-state warn';
      comboTag.textContent = '即将削断！';
      comboTag.style.color = '#dc2626';
    } else if (state.tension < 0.18) {
      tensionState.textContent = '⚠️ 太慢了！快按住！';
      tensionState.className = 'tension-state warn';
      comboTag.textContent = '快要扯断！';
      comboTag.style.color = '#ea580c';
    } else if (state.tension >= 0.34 && state.tension <= 0.72) {
      tensionState.textContent = '✨ 完美甜区 · 丝滑不断';
      tensionState.className = 'tension-state';
      comboTag.textContent = '🔥 刀神丝滑';
      comboTag.style.color = '#15803d';
    } else {
      tensionState.textContent = '刀法平稳';
      tensionState.className = 'tension-state';
      comboTag.textContent = '继续稳住';
      comboTag.style.color = '#b45309';
    }
  }

  // ==========================================
  // 7. COZY 3D CANVAS RENDERING
  // ==========================================
  var viewW = 360;
  var viewH = 380;
  var dpr = 1;

  function resizeCanvas() {
    var rect = stageWrap.getBoundingClientRect();
    viewW = Math.max(280, rect.width || 360);
    viewH = Math.max(240, rect.height || 380);
    dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(viewW * dpr);
    canvas.height = Math.round(viewH * dpr);
  }

  function getAppleGeom() {
    var r = Math.min(viewW * 0.25, viewH * 0.24, 92);
    return {
      cx: viewW * 0.48,
      cy: viewH * 0.42,
      rx: r * 1.04,
      ry: r * 0.98,
    };
  }

  function drawSunlitKitchenBg() {
    // Soft warm sunlight rays
    var g = ctx.createRadialGradient(viewW * 0.22, viewH * 0.12, 10, viewW * 0.45, viewH * 0.45, viewW * 0.95);
    g.addColorStop(0, 'rgba(255, 251, 235, 0.85)');
    g.addColorStop(0.55, 'rgba(254, 240, 215, 0.35)');
    g.addColorStop(1, 'rgba(243, 214, 181, 0.15)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, viewW, viewH);

    // Subtle wooden table horizon at bottom
    var tableY = viewH * 0.80;
    var tg = ctx.createLinearGradient(0, tableY, 0, viewH);
    tg.addColorStop(0, '#e5b887');
    tg.addColorStop(0.12, '#d9a46c');
    tg.addColorStop(1, '#c48a4f');
    ctx.fillStyle = tg;
    ctx.fillRect(0, tableY, viewW, viewH - tableY);

    ctx.strokeStyle = 'rgba(120, 53, 15, 0.18)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, tableY);
    ctx.lineTo(viewW, tableY);
    ctx.stroke();

    // Soft wooden cutting board ellipse
    ctx.fillStyle = 'rgba(120, 53, 15, 0.14)';
    ctx.beginPath();
    ctx.ellipse(viewW * 0.48, tableY + 26, viewW * 0.32, 16, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  function traceApplePath(cx, cy, rx, ry) {
    // Classic charming apple silhouette with subtle top/bottom dimples
    ctx.beginPath();
    ctx.moveTo(cx, cy - ry * 0.82);
    ctx.bezierCurveTo(cx + rx * 0.55, cy - ry * 1.08, cx + rx * 1.12, cy - ry * 0.52, cx + rx * 0.98, cy + ry * 0.12);
    ctx.bezierCurveTo(cx + rx * 0.88, cy + ry * 0.78, cx + rx * 0.42, cy + ry * 1.05, cx, cy + ry * 0.88);
    ctx.bezierCurveTo(cx - rx * 0.42, cy + ry * 1.05, cx - rx * 0.88, cy + ry * 0.78, cx - rx * 0.98, cy + ry * 0.12);
    ctx.bezierCurveTo(cx - rx * 1.12, cy - ry * 0.52, cx - rx * 0.55, cy - ry * 1.08, cx, cy - ry * 0.82);
    ctx.closePath();
  }

  function drawAppleAndPeel(geom, fruit) {
    var cx = geom.cx;
    var cy = geom.cy;
    var rx = geom.rx;
    var ry = geom.ry;

    // 1. Stem & fresh leaf on top
    ctx.save();
    ctx.strokeStyle = '#78350f';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx, cy - ry * 0.78);
    ctx.quadraticCurveTo(cx + 4, cy - ry * 1.15, cx + 12, cy - ry * 1.24);
    ctx.stroke();

    // Green leaf
    ctx.fillStyle = fruit.leaf;
    ctx.beginPath();
    ctx.moveTo(cx + 5, cy - ry * 1.02);
    ctx.quadraticCurveTo(cx + 34, cy - ry * 1.26, cx + 44, cy - ry * 0.95);
    ctx.quadraticCurveTo(cx + 22, cy - ry * 0.84, cx + 5, cy - ry * 1.02);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.45)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(cx + 8, cy - ry * 1.01);
    ctx.quadraticCurveTo(cx + 24, cy - ry * 1.06, cx + 38, cy - ry * 0.97);
    ctx.stroke();
    ctx.restore();

    // 2. Clipped Apple Body (Unpeeled Skin + Peeled Creamy Flesh on top portion)
    ctx.save();
    traceApplePath(cx, cy, rx, ry);
    ctx.clip();

    // Base unpeeled glossy skin gradient
    var skinGrad = ctx.createRadialGradient(cx - rx * 0.34, cy - ry * 0.3, rx * 0.08, cx, cy, rx * 1.15);
    skinGrad.addColorStop(0, fruit.skinTop);
    skinGrad.addColorStop(0.5, fruit.skinMid);
    skinGrad.addColorStop(1, fruit.skinDark);
    ctx.fillStyle = skinGrad;
    ctx.fillRect(cx - rx * 1.2, cy - ry * 1.2, rx * 2.4, ry * 2.4);

    // Rotating subtle apple vertical stripes/speckles to show real rotation!
    ctx.save();
    for (var s = 0; s < 6; s++) {
      var ang = (state.spinAngle + s * (Math.PI / 3)) % (Math.PI * 2);
      var sinA = Math.sin(ang);
      if (Math.cos(ang) > -0.2) {
        var sx = cx + sinA * rx * 0.85;
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.13)';
        ctx.lineWidth = 6 * (1 - Math.abs(sinA) * 0.5);
        ctx.beginPath();
        ctx.moveTo(sx, cy - ry * 0.95);
        ctx.quadraticCurveTo(sx + sinA * 14, cy, sx, cy + ry * 0.95);
        ctx.stroke();
      }
    }
    ctx.restore();

    // Peeled creamy-white apple flesh revealing smoothly from top down!
    var seamY = cy - ry * 0.86 + state.appleProgress * (ry * 1.72);
    if (state.appleProgress > 0.005) {
      var fleshGrad = ctx.createRadialGradient(cx - rx * 0.25, cy - ry * 0.3, rx * 0.1, cx, cy, rx * 1.15);
      fleshGrad.addColorStop(0, fruit.fleshLight);
      fleshGrad.addColorStop(0.6, fruit.fleshMid);
      fleshGrad.addColorStop(1, fruit.fleshShadow);
      ctx.fillStyle = fleshGrad;

      ctx.beginPath();
      ctx.moveTo(cx - rx * 1.2, cy - ry * 1.2);
      ctx.lineTo(cx + rx * 1.2, cy - ry * 1.2);
      ctx.lineTo(cx + rx * 1.2, seamY);
      // Slight spiral diagonal cut across the front
      ctx.bezierCurveTo(cx + rx * 0.4, seamY + 10, cx - rx * 0.4, seamY - 8, cx - rx * 1.2, seamY - 12);
      ctx.closePath();
      ctx.fill();

      // Subtle spiral knife-mark grooves on peeled flesh
      ctx.strokeStyle = 'rgba(217, 119, 6, 0.13)';
      ctx.lineWidth = 1.6;
      for (var gy = cy - ry * 0.82; gy < seamY - 6; gy += 13) {
        ctx.beginPath();
        ctx.moveTo(cx - rx, gy - 4);
        ctx.quadraticCurveTo(cx, gy + 5, cx + rx, gy - 2);
        ctx.stroke();
      }

      // Crisp red rim line along the active cut seam
      ctx.strokeStyle = fruit.skinRim;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(cx - rx * 1.1, seamY - 11);
      ctx.bezierCurveTo(cx - rx * 0.4, seamY - 8, cx + rx * 0.4, seamY + 10, cx + rx * 1.1, seamY);
      ctx.stroke();
    }

    // Incoming Skin Bump Obstacle (visible dark apple knot approaching the blade!)
    if (state.bumpActive) {
      var distLeft = Math.max(0, state.nextBumpAt - state.appleProgress); // 0.09 -> 0
      var norm = distLeft / 0.09; // 1 -> 0
      var bx = cx + rx * 0.56 - norm * rx * 1.05;
      var by = seamY + 6;
      ctx.fillStyle = '#78350f';
      ctx.beginPath();
      ctx.ellipse(bx, by, 10, 8, 0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#fef08a';
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    // Glossy specular highlight on left cheek
    ctx.fillStyle = 'rgba(255, 255, 255, 0.32)';
    ctx.beginPath();
    ctx.ellipse(cx - rx * 0.46, cy - ry * 0.24, rx * 0.16, ry * 0.34, -0.32, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore(); // end apple clip

    // Soft outer rim stroke
    ctx.strokeStyle = 'rgba(124, 45, 18, 0.22)';
    ctx.lineWidth = 2;
    traceApplePath(cx, cy, rx, ry);
    ctx.stroke();

    // 3. Dangling Curling Unbroken Peel Ribbon!
    if (state.lengthCm > 0.3) {
      drawPeelRibbon(cx + rx * 0.62, seamY, fruit);
    }

    // 4. Sleek Wooden-Handle Paring Knife right at the cut seam
    drawParingKnife(cx + rx * 0.58, seamY);
  }

  function drawPeelRibbon(startX, startY, fruit) {
    ctx.save();
    if (state.phase === 'snapped') {
      ctx.translate(0, state.snapFallY);
      ctx.translate(startX, startY);
      ctx.rotate(state.snapAngle);
      ctx.translate(-startX, -startY);
    }

    var coils = Math.min(9, Math.max(1.2, state.lengthCm / 16));
    var sway = Math.sin(state.time * 4.2) * (state.phase === 'peeling' ? 7 : 3);
    var segs = Math.floor(coils * 14);
    var ribbonW = 13;

    // Draw back-side cream coils then front-side bright skin coils for real 3D spiral depth!
    for (var pass = 0; pass < 2; pass++) {
      for (var i = 0; i < segs; i++) {
        var t0 = i / 14;
        var t1 = (i + 1) / 14;
        var a0 = t0 * Math.PI * 2;
        var a1 = t1 * Math.PI * 2;
        var isFront = Math.cos((a0 + a1) * 0.5) >= 0;
        if ((pass === 0 && isFront) || (pass === 1 && !isFront)) continue;

        var rad0 = 20 + Math.min(18, t0 * 3.2);
        var rad1 = 20 + Math.min(18, t1 * 3.2);
        var x0 = startX + 16 + Math.sin(a0) * rad0 + sway * (t0 / Math.max(1, coils));
        var y0 = startY + t0 * 24 + Math.cos(a0) * 4;
        var x1 = startX + 16 + Math.sin(a1) * rad1 + sway * (t1 / Math.max(1, coils));
        var y1 = startY + t1 * 24 + Math.cos(a1) * 4;

        ctx.strokeStyle = isFront ? fruit.peelOuter : fruit.peelInner;
        ctx.lineWidth = ribbonW;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.stroke();

        if (isFront) {
          ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(x0, y0 - 3);
          ctx.lineTo(x1, y1 - 3);
          ctx.stroke();
        }
      }
    }

    ctx.restore();
  }

  function drawParingKnife(contactX, contactY) {
    ctx.save();
    var vib = state.phase === 'peeling' ? Math.sin(state.time * 42) * (1.2 + state.tension * 2.5) : 0;
    var tilt = -0.38 - (state.tension - 0.5) * 0.26;
    ctx.translate(contactX + vib * 0.5, contactY + vib * 0.3);
    ctx.rotate(tilt);

    // Glow aura around blade when in danger or sweet zone
    if (state.phase === 'peeling') {
      if (state.tension > 0.82) {
        ctx.fillStyle = 'rgba(239, 68, 68, 0.28)';
        ctx.beginPath();
        ctx.arc(0, 0, 26, 0, Math.PI * 2);
        ctx.fill();
      } else if (state.tension >= 0.34 && state.tension <= 0.72) {
        ctx.fillStyle = 'rgba(250, 204, 21, 0.24)';
        ctx.beginPath();
        ctx.arc(0, 0, 22, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Stainless steel blade
    var bladeGrad = ctx.createLinearGradient(-22, -10, 38, 12);
    bladeGrad.addColorStop(0, '#f8fafc');
    bladeGrad.addColorStop(0.5, '#cbd5e1');
    bladeGrad.addColorStop(1, '#64748b');
    ctx.fillStyle = bladeGrad;
    ctx.beginPath();
    ctx.moveTo(-26, 2);
    ctx.quadraticCurveTo(-8, -11, 36, -9);
    ctx.lineTo(36, 8);
    ctx.quadraticCurveTo(-4, 10, -26, 2);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Metallic bolster
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(34, -10, 9, 20);

    // Warm wooden handle
    var handleGrad = ctx.createLinearGradient(43, -11, 112, 11);
    handleGrad.addColorStop(0, '#d97706');
    handleGrad.addColorStop(0.5, '#b45309');
    handleGrad.addColorStop(1, '#78350f');
    ctx.fillStyle = handleGrad;
    ctx.beginPath();
    ctx.moveTo(43, -10);
    ctx.lineTo(106, -12);
    ctx.quadraticCurveTo(118, -12, 118, 0);
    ctx.quadraticCurveTo(118, 12, 106, 12);
    ctx.lineTo(43, 10);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#451a03';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Rivets
    ctx.fillStyle = '#fde68a';
    ctx.beginPath(); ctx.arc(62, 0, 3, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(92, 0, 3, 0, Math.PI * 2); ctx.fill();

    ctx.restore();
  }

  function render() {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, viewW, viewH);

    ctx.save();
    if (state.shakeTimer > 0) {
      var mag = state.shakeTimer * 22;
      ctx.translate((Math.random() - 0.5) * mag, (Math.random() - 0.5) * mag);
    }

    drawSunlitKitchenBg();

    var geom = getAppleGeom();
    var fruit = FRUITS[state.fruitKey] || FRUITS.red;
    drawAppleAndPeel(geom, fruit);

    // Particles (juice droplets & celebration confetti)
    for (var i = 0; i < state.particles.length; i++) {
      var p = state.particles[i];
      ctx.globalAlpha = Math.max(0, Math.min(1, p.life * 1.6));
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // Floating popups
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '900 16px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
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
  // 8. FULL-SERVER LEADERBOARD (apiCloudStore)
  // ==========================================
  var activeRankTab = 'day';

  function getDayBoardId() {
    var d = new Date();
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return 'apple_peel_day_' + y + m + day;
  }

  function submitCloudScore(scoreInt) {
    if (!xhs || !xhs.apiCloudStore || typeof xhs.apiCloudStore.setScore !== 'function') return;
    var boards = [getDayBoardId(), 'apple_peel_all'];
    boards.forEach(function (bid) {
      try {
        xhs.apiCloudStore.setScore({
          rankId: bid,
          score: scoreInt,
          success: function () {},
          fail: function () {},
        });
      } catch (_) {}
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
      html += '<div class="rank-item">' +
        '<div class="rank-left">' +
        '<span class="rank-num">' + medal + '</span>' +
        (avatar ? '<img class="rank-avatar" src="' + avatar + '" alt="" />' : '<span class="rank-avatar" style="display:inline-flex;align-items:center;justify-content:center;font-size:13px;">🍎</span>') +
        '<span class="rank-name">' + String(name).replace(/</g, '&lt;') + '</span>' +
        '</div>' +
        '<span class="rank-score">' + cmStr + '</span>' +
        '</div>';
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
          if (res && res.selfRank) {
            myRankVal.textContent = '第 ' + res.selfRank + ' 名';
          } else {
            myRankVal.textContent = '暂未上榜';
          }
        },
        fail: function (err) {
          var code = err && (err.errCode || err.code);
          if (code === 1005) {
            myRankVal.textContent = '预览模式暂不支持';
            rankListEl.innerHTML = '<div class="rank-empty">正式发布后将在小红书内自动同步全服排行榜！</div>';
          } else {
            myRankVal.textContent = '加载失败';
            rankListEl.innerHTML = '<div class="rank-empty">榜单加载失败，请点右上角「刷新」重试</div>';
          }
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
    var text = '我在【削苹果不断皮】一刀削出了 ' + cm + ' cm 不断皮苹果皮（' + getComparison(state.lengthCm) + '），完整削完 ' + state.applesDone + ' 颗！强迫症极度舒适，有人能超过我吗？🍎🔪';
    if (xhs && xhs.interactionOpenApi && typeof xhs.interactionOpenApi.publishComment === 'function') {
      try {
        xhs.interactionOpenApi.publishComment({
          content: text,
          success: function () { showToast('💬 已填入评论草稿，去晒长度吧！'); },
          fail: function () { showToast('💬 已准备好战绩文案，欢迎在评论区晒图！'); },
        });
        return;
      } catch (_) {}
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast('💬 战绩文案已复制，去评论区晒长度吧！');
      }).catch(function () {
        showToast('💬 你的纪录：' + cm + ' cm！快去评论区晒单吧~');
      });
    } else {
      showToast('💬 你的纪录：' + cm + ' cm！快去评论区晒单吧~');
    }
  }

  // ==========================================
  // 9. EVENT LISTENERS & LOOP
  // ==========================================
  function bindHoldTarget(el) {
    el.addEventListener('pointerdown', function (e) {
      e.preventDefault();
      startHolding();
    });
  }
  bindHoldTarget(btnPeel);
  bindHoldTarget(canvas);

  window.addEventListener('pointerup', stopHolding);
  window.addEventListener('pointercancel', stopHolding);
  window.addEventListener('blur', stopHolding);

  // Keyboard support for desktop testing
  window.addEventListener('keydown', function (e) {
    if (e.code === 'Space' && !e.repeat) {
      e.preventDefault();
      startHolding();
    }
  });
  window.addEventListener('keyup', function (e) {
    if (e.code === 'Space') stopHolding();
  });

  btnResetQuick.addEventListener('click', function () { resetGame(true); });
  btnPlayAgain.addEventListener('click', function () { resetGame(true); });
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
    if (soundMuted) updatePeelSound(false, 0, false);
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
  resetGame(true);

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
