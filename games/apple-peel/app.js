(function () {
  'use strict';

  // ==========================================
  // 1. XIAOHONGSHU MINI-TOOL SDK BRIDGE (window.xhs.miniTool)
  // ==========================================
  function getMiniTool() {
    return (typeof window !== 'undefined' && window.xhs && window.xhs.miniTool) ? window.xhs.miniTool : null;
  }

  function applyWindowInfoRects(info) {
    if (!info) return false;
    var safeTop = (info.safeArea && typeof info.safeArea.top === 'number')
      ? info.safeArea.top
      : (typeof info.statusBarHeight === 'number' ? info.statusBarHeight : 0);
    var menuButtons = info.menuButtons || {};
    var capsule = menuButtons.capsule;
    var isVisibleRect = function (rect) {
      return rect && typeof rect.width === 'number' && rect.width > 0 &&
        typeof rect.height === 'number' && rect.height > 0 &&
        typeof rect.bottom === 'number';
    };
    var buttonRects = isVisibleRect(capsule)
      ? [capsule]
      : [menuButtons.back, menuButtons.me, menuButtons.share].filter(isVisibleRect);

    var contentTop = safeTop;
    for (var i = 0; i < buttonRects.length; i++) {
      if (buttonRects[i].bottom > contentTop) contentTop = buttonRects[i].bottom;
    }
    if (contentTop <= 0) return false;
    var topPad = Math.max(12, Math.ceil(contentTop + 6));
    document.documentElement.style.setProperty('--xhs-safe-top', topPad + 'px');
    return true;
  }

  function applySafeTop() {
    var xhsObj = typeof window !== 'undefined' ? window.xhs : null;
    if (!xhsObj) {
      document.documentElement.style.setProperty('--xhs-safe-top', '12px');
      return;
    }
    var syncInfo = xhsObj.launchOptions && xhsObj.launchOptions.miniToolEnv && xhsObj.launchOptions.miniToolEnv.windowInfo;
    if (!applyWindowInfoRects(syncInfo)) {
      document.documentElement.style.setProperty('--xhs-safe-top', '44px');
    }
    var mt = getMiniTool();
    if (mt && typeof mt.getWindowInfo === 'function') {
      try {
        var p = mt.getWindowInfo();
        if (p && typeof p.then === 'function') {
          p.then(function (info) { applyWindowInfoRects(info); }).catch(function () {});
        } else if (p) {
          applyWindowInfoRects(p);
        }
      } catch (_) {}
    }
  }

  function initMiniToolEnv() {
    var mt = getMiniTool();
    if (!mt) return;
    if (typeof mt.setKeepScreenOn === 'function') {
      try {
        var r1 = mt.setKeepScreenOn({ keepScreenOn: true });
        if (r1 && typeof r1.catch === 'function') r1.catch(function () {});
      } catch (_) {}
    }
    if (typeof mt.setCloseRetentionEnabled === 'function') {
      try {
        var r2 = mt.setCloseRetentionEnabled({ enabled: true });
        if (r2 && typeof r2.catch === 'function') r2.catch(function () {});
      } catch (_) {}
    }
  }

  function hapticShort() {
    try {
      var mt = getMiniTool();
      if (mt && typeof mt.vibrateShort === 'function') {
        var r = mt.vibrateShort({ type: 'light' });
        if (r && typeof r.catch === 'function') r.catch(function () {});
      } else if (navigator && navigator.vibrate) {
        navigator.vibrate(8);
      }
    } catch (_) {}
  }

  function hapticSnap() {
    try {
      var mt = getMiniTool();
      if (mt && typeof mt.vibrateLong === 'function') {
        var r = mt.vibrateLong({});
        if (r && typeof r.catch === 'function') r.catch(function () {});
      } else if (navigator && navigator.vibrate) {
        navigator.vibrate([45, 30, 65]);
      }
    } catch (_) {}
  }

  applySafeTop();
  initMiniToolEnv();
  window.addEventListener('resize', applySafeTop);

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
  var BAKE_SIZE = 340;
  var BAKE_FRAMES = 10;
  var fruitBakeCache = {};

  function getFruitBaked(key) {
    if (fruitBakeCache[key]) return fruitBakeCache[key];
    var f = FRUITS[key] || FRUITS.red;
    var S = BAKE_SIZE;
    var half = S * 0.5;
    var R = S * 0.44;

    // Warm morning window key light from upper-left front
    var lx = -0.54, ly = -0.52, lz = 0.66;
    var lLen = Math.hypot(lx, ly, lz);
    lx /= lLen; ly /= lLen; lz /= lLen;

    // Warm oak tabletop bounce light from lower-right
    var bx = 0.42, by = 0.76, bz = 0.49;
    var bLen = Math.hypot(bx, by, bz);
    bx /= bLen; by /= bLen; bz /= bLen;

    // Window specular half-vector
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

        var wProfile = 1.0 - f.taperTop * Math.max(0, -yNorm) + 0.085 * Math.cos(yNorm * Math.PI * 0.55) - 0.14 * Math.max(0, yNorm);
        for (var px = 0; px < S; px++) {
          var xNorm = (px - half) / (R * wProfile);
          var x2 = xNorm * xNorm;
          var topDip = -0.22 * Math.exp(-x2 * 4.2) * Math.max(0, -yNorm);
          var botDip = 0.13 * Math.exp(-x2 * 5.0) * Math.max(0, yNorm);
          var ny = yNorm + topDip + botDip;
          var rSq = x2 + ny * ny;
          if (rSq >= 1.0) continue;

          var nz = Math.sqrt(1.0 - rSq);
          var nx = xNorm;
          var nny = ny;
          if (yNorm < -0.35) {
            var pit = Math.exp(-x2 * 5.0) * Math.pow(Math.max(0, (-yNorm - 0.35) / 0.65), 1.6);
            nny += pit * 0.72;
            nx -= xNorm * pit * 0.44;
          }
          var nLen = Math.hypot(nx, nny, nz);
          nx /= nLen; nny /= nLen; nz /= nLen;

          var phi = Math.atan2(nx, nz) + rotPhase;
          var theta = Math.asin(Math.max(-1, Math.min(1, ny)));

          // Multi-light Pixar shading: key window + warm oak bounce + cool-gold Fresnel rim
          var ndotl = nx * lx + nny * ly + nz * lz;
          var diff = Math.max(0, (ndotl + 0.30) / 1.30);
          var bounce = Math.max(0, nx * bx + nny * by + nz * bz) * 0.30;
          var rim = Math.pow(1.0 - Math.max(0, nz), 2.8) * 0.36;

          var pitAO = 1.0;
          if (yNorm < -0.45) {
            pitAO -= 0.60 * Math.exp(-x2 * 7.2) * Math.pow(Math.max(0, (-yNorm - 0.45) / 0.55), 1.4);
          }

          var ndoth = Math.max(0, nx * hx + nny * hy + nz * hz);
          var specBroad = Math.pow(ndoth, isFlesh ? 22 : 16) * (isFlesh ? 0.18 : 0.24);
          var specSharp = Math.pow(ndoth, isFlesh ? 110 : 140) * (isFlesh ? 0.26 : 0.72);
          // Subtle soft rectangular window reflection patch on upper-left cheek
          var winRef = (nx > -0.68 && nx < -0.32 && nny > -0.58 && nny < -0.18 && !isFlesh)
            ? 0.14 * Math.exp(-Math.pow((nx + 0.50) * 5.5, 2) - Math.pow((nny + 0.38) * 5.0, 2))
            : 0;

          var cr, cg, cb;
          if (isFlesh) {
            var grain = fbm(phi * 7.0, theta * 16.0);
            var radialJuice = fbm(phi * 2.5, theta * 4.5);
            var spiralWave = Math.sin(theta * 52.0 + phi * 2.0) * 0.035;
            var mixF = Math.max(0, Math.min(1, grain * 0.38 + radialJuice * 0.20 + spiralWave + (1 - diff) * 0.32));
            cr = f.fleshBase[0] * (1 - mixF) + f.fleshDeep[0] * mixF;
            cg = f.fleshBase[1] * (1 - mixF) + f.fleshDeep[1] * mixF;
            cb = f.fleshBase[2] * (1 - mixF) + f.fleshDeep[2] * mixF;
          } else {
            var blush = fbm(phi * 1.9, theta * 2.2);
            var striation = fbm(phi * 18.0, theta * 1.9);
            var fineStreak = vnoise(phi * 38.0, theta * 3.0);
            var warmShoulder = Math.max(0, (-yNorm - 0.40) * 1.35) + Math.max(0, (yNorm - 0.65) * 1.0);
            var warmAmt = Math.max(0, Math.min(0.86, (1 - blush) * 0.52 + warmShoulder * 0.58 - striation * 0.24));
            var deepAmt = Math.max(0, Math.min(0.78, striation * 0.50 + fineStreak * 0.22 + blush * 0.32 - warmAmt * 0.42));

            cr = f.skinBase[0] * (1 - warmAmt) + f.skinWarm[0] * warmAmt;
            cg = f.skinBase[1] * (1 - warmAmt) + f.skinWarm[1] * warmAmt;
            cb = f.skinBase[2] * (1 - warmAmt) + f.skinWarm[2] * warmAmt;

            cr = cr * (1 - deepAmt * 0.46) + f.skinDeep[0] * (deepAmt * 0.46);
            cg = cg * (1 - deepAmt * 0.46) + f.skinDeep[1] * (deepAmt * 0.46);
            cb = cb * (1 - deepAmt * 0.46) + f.skinDeep[2] * (deepAmt * 0.46);

            // Soft circular natural apple lenticels
            var gx = phi * 26;
            var gy = theta * 26;
            var cellX = Math.floor(gx);
            var cellY = Math.floor(gy);
            var pNoise = hash2(cellX, cellY);
            if (pNoise > 0.905 && Math.abs(yNorm) < 0.85) {
              var fx = (gx - cellX) - (0.3 + hash2(cellX + 17, cellY) * 0.4);
              var fy = (gy - cellY) - (0.3 + hash2(cellX, cellY + 29) * 0.4);
              var d2 = fx * fx + fy * fy;
              if (d2 < 0.028) {
                var dotF = (1.0 - d2 / 0.028) * 0.44;
                cr = cr * (1 - dotF) + f.poreCol[0] * dotF;
                cg = cg * (1 - dotF) + f.poreCol[1] * dotF;
                cb = cb * (1 - dotF) + f.poreCol[2] * dotF;
              }
            }
          }

          var light = (0.22 + diff * 0.82 + bounce) * pitAO;
          var rOut = cr * light + 255 * (specBroad * 0.55 + specSharp + winRef) + 255 * rim * 0.46;
          var gOut = cg * light + 250 * (specBroad * 0.50 + specSharp + winRef * 0.96) + 225 * rim * 0.36;
          var bOut = cb * light + 236 * (specBroad * 0.44 + specSharp + winRef * 0.88) + 185 * rim * 0.26;

          var edgeAlpha = rSq > 0.96 ? Math.max(0, (1.0 - rSq) / 0.04) : 1.0;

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

  // Pre-baked Pixar-style sunlit Japanese wooden kitchen scene (depth-of-field bokeh + morning window + oak table!)
  var kitchenCache = null;
  function getKitchenSceneCanvas(w, h) {
    if (kitchenCache && kitchenCache.w === w && kitchenCache.h === h) return kitchenCache.canvas;
    var c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    var g = c.getContext('2d');

    var tableY = Math.round(h * 0.69);

    // 1. Out-of-focus background kitchen layer (rendered to temp canvas then soft-blurred for photographic DOF!)
    var bgC = document.createElement('canvas');
    bgC.width = w;
    bgC.height = tableY + 20;
    var bg = bgC.getContext('2d');

    // Warm cream tiled kitchen wall
    var wallG = bg.createLinearGradient(0, 0, w, tableY);
    wallG.addColorStop(0, '#c89b6e');
    wallG.addColorStop(0.45, '#e8cda8');
    wallG.addColorStop(1, '#d2b28e');
    bg.fillStyle = wallG;
    bg.fillRect(0, 0, w, tableY + 20);

    // Subtle kitchen backsplash tiles on right half
    bg.strokeStyle = 'rgba(130, 88, 52, 0.12)';
    bg.lineWidth = 2;
    for (var ty = 120; ty < tableY; ty += 36) {
      bg.beginPath(); bg.moveTo(w * 0.35, ty); bg.lineTo(w, ty); bg.stroke();
    }
    for (var tx = w * 0.38; tx < w; tx += 46) {
      bg.beginPath(); bg.moveTo(tx, 120); bg.lineTo(tx, tableY); bg.stroke();
    }

    // Left glowing 4-pane morning sunlit window!
    var winW = w * 0.28;
    var winH = tableY * 0.56;
    var winY = tableY * 0.16;
    bg.fillStyle = '#fff9e6';
    bg.fillRect(0, winY, winW, winH);
    // Wooden window muntins (frame bars)
    bg.fillStyle = '#b47b47';
    bg.fillRect(winW - 14, winY - 12, 16, winH + 24);
    bg.fillRect(0, winY + winH * 0.48, winW, 10);
    bg.fillRect(winW * 0.45, winY, 10, winH);
    bg.fillStyle = '#9c6334';
    bg.fillRect(0, winY + winH, winW + 18, 16);

    // Soft-focus terracotta potted green herb plant on left windowsill
    bg.fillStyle = '#b85d38';
    bg.beginPath();
    bg.moveTo(w * 0.05, winY + winH - 2);
    bg.lineTo(w * 0.18, winY + winH - 2);
    bg.lineTo(w * 0.16, winY + winH - 36);
    bg.lineTo(w * 0.07, winY + winH - 36);
    bg.closePath();
    bg.fill();
    bg.fillStyle = '#5c9436';
    bg.beginPath(); bg.arc(w * 0.115, winY + winH - 46, 22, 0, Math.PI * 2); bg.fill();
    bg.fillStyle = '#7bb846';
    bg.beginPath(); bg.arc(w * 0.09, winY + winH - 54, 15, 0, Math.PI * 2); bg.fill();
    bg.beginPath(); bg.arc(w * 0.145, winY + winH - 50, 14, 0, Math.PI * 2); bg.fill();

    // Upper-right floating oak kitchen shelf + blurred ceramic bowls/jars
    var shY = tableY * 0.31;
    bg.fillStyle = '#7a4822';
    bg.fillRect(w * 0.46, shY, w * 0.54, 18);
    bg.fillStyle = '#a86b3a';
    bg.fillRect(w * 0.46, shY, w * 0.54, 6);
    // Ceramic bowl & spice jars on shelf
    bg.fillStyle = '#f5e8d3';
    bg.beginPath(); bg.arc(w * 0.62, shY - 14, 24, 0, Math.PI); bg.fill();
    bg.fillStyle = '#d9b996';
    bg.fillRect(w * 0.74, shY - 36, 22, 36);
    bg.fillStyle = '#c49664';
    bg.fillRect(w * 0.83, shY - 44, 26, 44);

    // Upright wooden cutting board & cream ceramic mug on far right counter
    bg.fillStyle = '#a66b3b';
    bg.beginPath();
    bg.roundRect ? bg.roundRect(w * 0.76, tableY - 120, 44, 96, 8) : bg.fillRect(w * 0.76, tableY - 120, 44, 96);
    bg.fill();
    // Cream ceramic coffee mug
    bg.fillStyle = '#efe2ce';
    bg.fillRect(w * 0.82, tableY - 56, 38, 42);
    bg.strokeStyle = '#efe2ce';
    bg.lineWidth = 6;
    bg.beginPath(); bg.arc(w * 0.82 + 38, tableY - 35, 11, -Math.PI * 0.5, Math.PI * 0.5); bg.stroke();

    // Background wooden cabinet counter edge behind table
    bg.fillStyle = '#b47c48';
    bg.fillRect(0, tableY - 26, w, 46);
    bg.fillStyle = '#8b572b';
    bg.fillRect(0, tableY - 12, w, 32);

    // Apply photographic Gaussian bokeh blur to background kitchen!
    g.save();
    try { g.filter = 'blur(5.5px)'; } catch (_) {}
    g.drawImage(bgC, -8, -8, w + 16, tableY + 28);
    g.restore();

    // Diagonal warm volumetric morning sunbeams (Tyndall rays from left window!)
    g.save();
    var sunG = g.createRadialGradient(w * 0.08, tableY * 0.25, 10, w * 0.32, tableY * 0.45, w * 0.95);
    sunG.addColorStop(0, 'rgba(255, 252, 232, 0.58)');
    sunG.addColorStop(0.42, 'rgba(255, 234, 188, 0.22)');
    sunG.addColorStop(1, 'rgba(255, 234, 188, 0)');
    g.fillStyle = sunG;
    g.fillRect(0, 0, w, tableY + 40);
    g.restore();

    // Top subtle warm vignette so white HUD text pops crisply
    var topV = g.createLinearGradient(0, 0, 0, h * 0.22);
    topV.addColorStop(0, 'rgba(48, 22, 6, 0.48)');
    topV.addColorStop(1, 'rgba(48, 22, 6, 0)');
    g.fillStyle = topV;
    g.fillRect(0, 0, w, h * 0.22);

    // 2. Crisp Foreground Oak Tabletop (rich perspective wood grain + warm window sheen)
    var tblH = h - tableY;
    var tG = g.createLinearGradient(0, tableY, 0, h);
    tG.addColorStop(0, '#dcb07c');
    tG.addColorStop(0.18, '#c9935b');
    tG.addColorStop(0.65, '#ad743e');
    tG.addColorStop(1, '#7a4b22');
    g.fillStyle = tG;
    g.fillRect(0, tableY, w, tblH);

    // Fine organic wood-grain fibers & plank seams
    for (var y = tableY; y < h; y += 2) {
      var relY = (y - tableY) / Math.max(1, tblH);
      var n = vnoise(y * 0.15, 2.3);
      g.strokeStyle = n > 0.54 ? 'rgba(68, 34, 10, 0.14)' : 'rgba(255, 235, 200, 0.10)';
      g.lineWidth = 1.2 + relY * 0.8;
      g.beginPath();
      g.moveTo(0, y);
      g.bezierCurveTo(w * 0.35, y + (n - 0.5) * 8, w * 0.68, y - (n - 0.5) * 8, w, y);
      g.stroke();
    }
    // Warm sunlit pool across tabletop center
    var tblSun = g.createRadialGradient(w * 0.34, tableY + tblH * 0.22, 10, w * 0.42, tableY + tblH * 0.28, w * 0.62);
    tblSun.addColorStop(0, 'rgba(255, 248, 222, 0.34)');
    tblSun.addColorStop(1, 'rgba(255, 248, 222, 0)');
    g.fillStyle = tblSun;
    g.fillRect(0, tableY, w, tblH);

    // Soft bevel highlight on tabletop horizon edge
    g.fillStyle = 'rgba(255, 246, 225, 0.46)';
    g.fillRect(0, tableY, w, 2.5);

    kitchenCache = { w: w, h: h, canvas: c };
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
  var sessionFailCount = 0;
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
    appleSeed: Math.floor(Math.random() * 1e9),
    appleProgress: 0,
    rotPhase: Math.random(), // 0..1 continuous rotation index for 3D baked frames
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
    tablePiles: [],
    reviveUsed: false,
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
    state.appleSeed = Math.floor(Math.random() * 1e9);
    state.appleProgress = 0;
    state.rotPhase = Math.random();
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
    state.tablePiles = [];
    state.reviveUsed = false;
    resultModal.classList.remove('open');
    updatePeelSound(0, true);
    updateHUD();
  }

  function reviveCurrentRun(viaLabel) {
    if (state.phase !== 'snapped' || state.reviveUsed) return false;
    state.reviveUsed = true;
    state.phase = 'ready';
    state.dragging = false;
    state.pointerId = null;
    state.glideSpeed = 0;
    state.rawSpeedAccum = 0;
    state.idleTimer = 0;
    state.overSpeedTimer = 0;
    state.snapFallY = 0;
    state.snapFallVy = 0;
    state.snapAngle = 0;
    state.bumpActive = false;
    state.nextBumpAt = Math.min(0.92, state.appleProgress + 0.24);
    resultModal.classList.remove('open');
    var fm = document.getElementById('followModal');
    if (fm) fm.classList.remove('open');

    var geom = getAppleGeom();
    spawnConfetti(geom.cx, geom.cy);
    playAppleCompleteSfx();
    addPopup(geom.cx, geom.cy - 44, '🩹 ' + (viaLabel || '接皮') + '复活成功！', '#15803d');
    showToast('🩹 复活成功！已保留 ' + state.lengthCm.toFixed(1) + ' cm，手指贴着苹果继续削！');
    updateHUD();
    return true;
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

      var canRevive = !state.reviveUsed;
      var rBanner = document.getElementById('reviveBanner');
      var bFollow = document.getElementById('btnModalFollow');
      sessionFailCount += 1;
      if (rBanner) {
        rBanner.className = canRevive ? 'revive-banner' : 'revive-banner used';
        rBanner.textContent = canRevive
          ? '🩹 本局还有 1 次接皮复活机会！赞赏或关注作者即可保留全部长度与桌面果皮！'
          : '本局复活机会已用完（1/1）· 点「再削一颗」重新获得复活机会';
      }
      if (btnComment) {
        btnComment.style.display = sessionFailCount >= 2 ? '' : 'none';
        btnComment.textContent = '💬 去评论区炫耀战绩';
      }
      if (bFollow) bFollow.textContent = canRevive ? '🔔 关注作者·复活' : '🔔 关注更新';
      if (btnModalReward) {
        btnModalReward.textContent = canRevive
          ? '❤️ 赞赏作者支持一下 · 立即复活'
          : '❤️ 喜欢这款小工具？赞赏支持作者继续更新';
      }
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
      // Archive this completed fruit's coiled peel permanently onto the wooden tabletop!
      var pileIdx = state.tablePiles.length;
      if (pileIdx < 32) {
        // Staggered organic slots spreading from center-right -> left -> far-left -> far-right -> full table blanket
        var slots = [
          [0.64, 0.77], [0.30, 0.78], [0.16, 0.74], [0.82, 0.74],
          [0.48, 0.81], [0.22, 0.82], [0.76, 0.81], [0.38, 0.73],
          [0.60, 0.72], [0.12, 0.79], [0.88, 0.78], [0.50, 0.74],
        ];
        var baseSlot = slots[pileIdx % slots.length];
        var layer = Math.floor(pileIdx / slots.length);
        var jx = (Math.random() - 0.5) * 0.08;
        var jy = (Math.random() - 0.5) * 0.035 - layer * 0.018;
        state.tablePiles.push({
          fruitKey: state.fruitKey,
          seed: state.appleSeed,
          xNorm: Math.max(0.08, Math.min(0.92, baseSlot[0] + jx)),
          yNorm: Math.max(0.68, Math.min(0.84, baseSlot[1] + jy)),
          turns: 2.6 + Math.random() * 1.4,
          radius: 30 + Math.random() * 18 + Math.min(14, layer * 5),
          rot: Math.random() * Math.PI * 2,
        });
      }
      state.applesDone += 1;
      state.appleSeed = Math.floor(Math.random() * 1e9);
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
      cx: viewW * 0.50,
      cy: viewH * 0.51,
      r: r,
      drawSize: r * 2.28,
    };
  }

  // ==========================================
  // 7B. PHOTOREALISTIC STUDIO SPRITE & 3D SPIN TEXTURE ENGINE
  // ==========================================
  var STUDIO_ASSETS = {
    kitchen: './assets/kitchen-bg.jpg',
    red: './assets/apple-red.png',
    green: './assets/apple-green.png',
    pear: './assets/apple-pear.png',
    peach: './assets/apple-peach.png',
    flesh: './assets/apple-flesh.png',
    knife: './assets/paring-knife.png',
  };
  var sprites = {};
  var wrapStripCache = {};

  Object.keys(STUDIO_ASSETS).forEach(function (k) {
    var im = new Image();
    im.src = STUDIO_ASSETS[k];
    sprites[k] = im;
  });

  function imgOk(im) {
    return Boolean(im && im.complete && im.naturalWidth > 0);
  }

  function makeSeededRng(seed) {
    var a = (seed >>> 0) || 123456789;
    return function () {
      a |= 0;
      a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function getPhotoWrapStrip(key, seed) {
    var cacheKey = key + '_' + (seed || 0);
    if (wrapStripCache[cacheKey]) return wrapStripCache[cacheKey];
    var im = sprites[key];
    if (!imgOk(im)) return null;

    // Keep cache compact (evict older seeds for same key)
    Object.keys(wrapStripCache).forEach(function (k) {
      if (k.indexOf(key + '_') === 0) delete wrapStripCache[k];
    });

    var W = 512;
    var H = 256;
    var c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    var g = c.getContext('2d');
    var iw = im.naturalWidth;
    var ih = im.naturalHeight;

    if (key === 'pear') {
      // Dedicated authentic Golden Asian Pear: luminous honey-gold skin + warm russet lenticel dots
      var pearBg = g.createLinearGradient(0, 0, 0, H);
      pearBg.addColorStop(0, '#e6c954');
      pearBg.addColorStop(0.35, '#f2d363');
      pearBg.addColorStop(0.75, '#e8bc43');
      pearBg.addColorStop(1, '#d49d2a');
      g.fillStyle = pearBg;
      g.fillRect(0, 0, W, H);
    } else if (key === 'peach') {
      // Dedicated authentic Velvety Honey Peach: warm cream-gold base blushing into vivid coral-rose cheeks
      var peachBg = g.createLinearGradient(0, 0, 0, H);
      peachBg.addColorStop(0, '#f25c78');
      peachBg.addColorStop(0.38, '#fa98a8');
      peachBg.addColorStop(0.76, '#ffe0b8');
      peachBg.addColorStop(1, '#f7c58c');
      g.fillStyle = peachBg;
      g.fillRect(0, 0, W, H);
    } else {
      // Strictly inside 100%-opaque central apple belly (real photographed Fuji / Green Apple)
      var sx = Math.round(iw * 0.25);
      var sy = Math.round(ih * 0.36);
      var sw = Math.round(iw * 0.50);
      var sh = Math.round(ih * 0.42);
      g.drawImage(im, sx, sy, sw, sh, 0, 0, 256, H);
      g.save();
      g.translate(W, 0);
      g.scale(-1, 1);
      g.drawImage(im, sx, sy, sw, sh, 0, 0, 256, H);
      g.restore();
    }

    var rnd = makeSeededRng((seed || 1) ^ (key === 'flesh' ? 0x51a7 : 0x9e37));

    function drawWrapped(fn) {
      fn(0);
      fn(-W);
      fn(W);
    }

    if (key === 'flesh') {
      // Unique organic carved-knife facet bands & juicy creamy tones baked into 360° flesh wrap
      var facetCount = 12 + Math.floor(rnd() * 6);
      for (var f = 0; f < facetCount; f++) {
        var fx = rnd() * W;
        var fw = 22 + rnd() * 34;
        var isLight = rnd() > 0.45;
        var col = isLight ? 'rgba(255, 253, 240, 0.14)' : 'rgba(182, 152, 92, 0.12)';
        drawWrapped(function (ox) {
          var fg = g.createLinearGradient(fx + ox, 0, fx + ox + fw, 0);
          fg.addColorStop(0, 'rgba(0,0,0,0)');
          fg.addColorStop(0.5, col);
          fg.addColorStop(1, 'rgba(0,0,0,0)');
          g.fillStyle = fg;
          g.fillRect(fx + ox, 0, fw, H);
        });
      }
      // Subtle moist fiber speckles that visibly rotate with the flesh
      for (var sp = 0; sp < 48; sp++) {
        var spx = rnd() * W;
        var spy = rnd() * H;
        var spr = 1.2 + rnd() * 2.4;
        g.fillStyle = rnd() > 0.5 ? 'rgba(255, 255, 245, 0.22)' : 'rgba(196, 168, 108, 0.16)';
        drawWrapped(function (ox) {
          g.beginPath();
          g.ellipse(spx + ox, spy, spr * 1.4, spr * 0.7, 0.2, 0, Math.PI * 2);
          g.fill();
        });
      }
    } else if (key === 'peach') {
      // Honey peach: big soft rosy-coral sun blushes + velvety micro-fuzz grain (no hard apple stripes!)
      var pBlush = ['rgba(236, 78, 108, 0.42)', 'rgba(244, 114, 134, 0.34)', 'rgba(255, 244, 224, 0.36)', 'rgba(222, 56, 86, 0.30)'];
      for (var pb = 0; pb < 7; pb++) {
        var pbx = rnd() * W;
        var pby = H * (0.08 + rnd() * 0.65);
        var pbr = 68 + rnd() * 88;
        var pbCol = pBlush[Math.floor(rnd() * pBlush.length)];
        drawWrapped(function (ox) {
          var bg = g.createRadialGradient(pbx + ox, pby, 6, pbx + ox, pby, pbr);
          bg.addColorStop(0, pbCol);
          bg.addColorStop(1, 'rgba(0,0,0,0)');
          g.fillStyle = bg;
          g.beginPath();
          g.arc(pbx + ox, pby, pbr, 0, Math.PI * 2);
          g.fill();
        });
      }
      // Delicate peach-fuzz velvet micro-texture
      for (var pf = 0; pf < 220; pf++) {
        var pfx = rnd() * W;
        var pfy = rnd() * H;
        g.fillStyle = rnd() > 0.45 ? 'rgba(255, 250, 242, 0.22)' : 'rgba(214, 96, 118, 0.14)';
        drawWrapped(function (ox) {
          g.fillRect(pfx + ox, pfy, 1.5, 1.5);
        });
      }
    } else {
      // Per-fruit randomized organic skin variation: blush patches, striations, lenticels & water droplets!
      var blushPresets = {
        red: ['rgba(250, 204, 110, 0.28)', 'rgba(145, 16, 18, 0.26)', 'rgba(235, 78, 52, 0.22)'],
        green: ['rgba(220, 248, 128, 0.26)', 'rgba(72, 145, 36, 0.24)', 'rgba(248, 232, 145, 0.22)'],
        pear: ['rgba(255, 240, 152, 0.34)', 'rgba(218, 152, 48, 0.26)', 'rgba(246, 202, 82, 0.28)'],
      };
      var pal = blushPresets[key] || blushPresets.red;

      // 1. Soft sunny/deep organic blush zones wrapping seamlessly around 360°
      var blushN = 4 + Math.floor(rnd() * 4);
      for (var b = 0; b < blushN; b++) {
        var bx = rnd() * W;
        var by = H * (0.12 + rnd() * 0.76);
        var br = 48 + rnd() * 68;
        var bCol = pal[Math.floor(rnd() * pal.length)];
        drawWrapped(function (ox) {
          var bg = g.createRadialGradient(bx + ox, by, 4, bx + ox, by, br);
          bg.addColorStop(0, bCol);
          bg.addColorStop(1, 'rgba(0,0,0,0)');
          g.fillStyle = bg;
          g.beginPath();
          g.arc(bx + ox, by, br, 0, Math.PI * 2);
          g.fill();
        });
      }

      // 2. Vertical natural orchard striations (apples only; pears have speckled russet skin)
      if (key !== 'pear') {
        var stripeN = 24 + Math.floor(rnd() * 20);
        for (var st = 0; st < stripeN; st++) {
          var stx = rnd() * W;
          var stw = 2 + rnd() * 6;
          var dark = rnd() > 0.48;
          g.fillStyle = dark ? 'rgba(85, 16, 10, 0.11)' : 'rgba(255, 236, 175, 0.11)';
          drawWrapped(function (ox) {
            g.fillRect(stx + ox, 0, stw, H);
          });
        }
      }

      // 3. Natural lenticel speckles / russet pear dots (unmistakable 3D spin cue!)
      var freckleN = key === 'pear' ? (120 + Math.floor(rnd() * 50)) : (55 + Math.floor(rnd() * 35));
      for (var fr = 0; fr < freckleN; fr++) {
        var frx = rnd() * W;
        var fry = 10 + rnd() * (H - 20);
        var frr = key === 'pear' ? (0.9 + rnd() * 1.4) : (0.8 + rnd() * 1.4);
        g.fillStyle = key === 'pear'
          ? (rnd() > 0.35 ? 'rgba(154, 102, 32, 0.36)' : 'rgba(255, 248, 210, 0.42)')
          : (rnd() > 0.25 ? 'rgba(255, 244, 206, 0.42)' : 'rgba(92, 42, 16, 0.34)');
        drawWrapped(function (ox) {
          g.beginPath();
          g.arc(frx + ox, fry, frr, 0, Math.PI * 2);
          g.fill();
        });
      }

      // 4. Gleaming surface water droplets baked onto the 360° skin so they rotate WITH the fruit!
      var dropN = 7 + Math.floor(rnd() * 5);
      for (var dr = 0; dr < dropN; dr++) {
        var drx = rnd() * W;
        var dry = 24 + rnd() * (H - 48);
        var drr = 2.6 + rnd() * 3.0;
        drawWrapped(function (ox) {
          var cxD = drx + ox;
          g.fillStyle = 'rgba(32, 8, 4, 0.24)';
          g.beginPath();
          g.ellipse(cxD + drr * 0.22, dry + drr * 0.42, drr * 0.95, drr * 0.68, 0, 0, Math.PI * 2);
          g.fill();

          var dg = g.createRadialGradient(cxD - drr * 0.25, dry - drr * 0.25, 0.4, cxD, dry, drr);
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

    wrapStripCache[cacheKey] = c;
    return c;
  }

  // ==========================================
  // 7C. REAL-TIME 3D WEBGL RAYMARCHED PBR APPLE ENGINE
  // ==========================================
  var glApple = null;

  function initWebGLApple() {
    if (glApple !== null) return glApple;
    try {
      var c = document.createElement('canvas');
      c.width = 448;
      c.height = 448;
      var gl = c.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: true })
        || c.getContext('experimental-webgl', { alpha: true, premultipliedAlpha: true, antialias: true });
      if (!gl) { glApple = false; return false; }

      var vsSrc = [
        'attribute vec2 aPos;',
        'void main() { gl_Position = vec4(aPos, 0.0, 1.0); }',
      ].join('\n');

      var fsSrc = [
        'precision highp float;',
        'uniform vec2 uRes;',
        'uniform float uRot;',
        'uniform float uProgress;',
        'uniform float uFruitType;', // 0=red, 1=green, 2=pear, 3=peach
        'uniform float uSeed;',
        'uniform float uBumpActive;',
        'uniform float uBumpNorm;',
        'uniform sampler2D uSkinTex;',
        'uniform sampler2D uFleshTex;',
        '',
        'const float PI = 3.14159265;',
        'const float TAU = 6.28318530;',
        '',
        'mat2 rot2(float a) {',
        '  float s = sin(a), c = cos(a);',
        '  return mat2(c, -s, s, c);',
        '}',
        '',
        'float smin(float a, float b, float k) {',
        '  float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);',
        '  return mix(b, a, h) - k * h * (1.0 - h);',
        '}',
        '',
        'float sdCapsule(vec3 p, vec3 a, vec3 b, float r1, float r2) {',
        '  vec3 pa = p - a, ba = b - a;',
        '  float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);',
        '  return length(pa - ba * h) - mix(r1, r2, h);',
        '}',
        '',
        '// World Y of the 3D spiral cut seam as a function of longitude',
        'float getSeamY(vec3 q) {',
        '  float lon = atan(q.z, q.x);',
        '  float spiralOffset = (lon / PI) * 0.055;',
        '  float baseSeam = mix(0.76, -0.78, uProgress);',
        '  return baseSeam + spiralOffset;',
        '}',
        '',
        '// Returns vec2(distance, materialId): 1=fruit, 2=stem, 3=leaf',
        'vec2 mapScene(vec3 p) {',
        '  // Shift fruit slightly down so stem & leaf have generous headroom',
        '  vec3 q = p - vec3(0.0, -0.09, 0.0);',
        '  q.xz = rot2(-uRot) * q.xz;',
        '',
        '  float lon = atan(q.z, q.x);',
        '  float rXZ = length(q.xz);',
        '',
        '  // 1. Authentic 3D fruit body SDF with concave top stem dimple & bottom dimple',
        '  vec3 fq = q;',
        '  float lobe = 1.0 + 0.022 * sin(5.0 * lon + uSeed * 0.01);',
        '  float yNorm = clamp(fq.y, -1.0, 1.0);',
        '  float radProfile = 0.96;',
        '  if (uFruitType > 1.5 && uFruitType < 2.5) {',
        '    // Pear: slender upper neck, fuller bottom belly',
        '    radProfile = (0.86 - 0.24 * yNorm - 0.14 * yNorm * yNorm) * lobe;',
        '    fq.y *= 0.88;',
        '  } else if (uFruitType > 2.5) {',
        '    // Peach: heart-plump with classic vertical cleft crease',
        '    radProfile = (0.95 + 0.09 * yNorm - 0.12 * yNorm * yNorm) * lobe;',
        '    float cleft = exp(-pow(abs(lon - 0.4) * 3.4, 2.0)) * 0.088 * smoothstep(-0.75, 0.65, yNorm);',
        '    radProfile -= cleft;',
        '  } else {',
        '    // Apple (Fuji / Green): full upper shoulders, gently tapered base',
        '    radProfile = (0.97 + 0.12 * yNorm - 0.15 * yNorm * yNorm) * lobe;',
        '  }',
        '',
        '  // Real 3D concave top stem cavity & bottom calyx dimple',
        '  float topPit = exp(-rXZ * rXZ * 7.2) * 0.24 * smoothstep(0.05, 0.85, q.y);',
        '  float botPit = exp(-rXZ * rXZ * 9.5) * 0.14 * smoothstep(-0.15, -0.85, q.y);',
        '  vec3 sq = vec3(fq.x / radProfile, (fq.y + topPit - botPit) / 0.94, fq.z / radProfile);',
        '  float dFruit = (length(sq) - 0.95) * 0.48;',
        '',
        '  // Physical 3D peeled-flesh recession step + subtle carved knife-facet ripples!',
        '  if (uProgress > 0.004) {',
        '    float seamY = getSeamY(q);',
        '    float peeledMask = smoothstep(seamY - 0.025, seamY + 0.028, q.y);',
        '    float carveFacet = (sin(lon * 14.0 + q.y * 8.0) * 0.5 + cos(lon * 9.0 - q.y * 12.0) * 0.5) * 0.0045;',
        '    dFruit += peeledMask * (0.032 + carveFacet);',
        '  }',
        '',
        '  // 2. Real 3D curved woody stem rising out of the concave top dimple',
        '  float stemLift = (uFruitType > 1.5 && uFruitType < 2.5) ? 0.16 : 0.0;',
        '  vec3 stA = vec3(0.0, 0.56 + stemLift, 0.0);',
        '  vec3 stMid = vec3(-0.04, 0.86 + stemLift, 0.02);',
        '  vec3 stB = vec3(-0.11, 1.12 + stemLift, 0.05);',
        '  float dStem = smin(sdCapsule(q, stA, stMid, 0.048, 0.038), sdCapsule(q, stMid, stB, 0.038, 0.052), 0.04);',
        '',
        '  // 3. Real 3D curved veined green leaf orbiting on the stem',
        '  vec3 lq = q - vec3(0.03, 0.92 + stemLift, 0.03);',
        '  lq.xy = rot2(-0.52) * lq.xy;',
        '  lq.yz = rot2(0.28) * lq.yz;',
        '  // Arch the leaf gently along its length',
        '  float lx = lq.x;',
        '  lq.y -= -0.22 * lx * lx + 0.10 * lx;',
        '  // Teardrop leaf silhouette in XZ plane',
        '  float leafT = clamp(lx / 0.58, 0.0, 1.0);',
        '  float leafHalfW = sin(pow(leafT, 0.72) * PI) * 0.24;',
        '  float dxLeaf = max(0.0, max(-lx, lx - 0.58));',
        '  float dzLeaf = max(0.0, abs(lq.z) - leafHalfW);',
        '  // Subtle midrib & V-fold cross section',
        '  float vFold = abs(lq.z) * 0.18;',
        '  float dyLeaf = abs(lq.y - vFold) - 0.014;',
        '  float dLeaf = length(vec3(dxLeaf, max(0.0, dyLeaf), dzLeaf)) + min(0.0, max(dxLeaf, max(dyLeaf, dzLeaf)));',
        '  dLeaf *= 0.72;',
        '',
        '  vec2 res = vec2(dFruit, 1.0);',
        '  if (dStem < res.x) res = vec2(dStem, 2.0);',
        '  if (dLeaf < res.x) res = vec2(dLeaf, 3.0);',
        '  return res;',
        '}',
        '',
        'vec3 calcNormal(vec3 p) {',
        '  vec2 e = vec2(0.0022, -0.0022);',
        '  return normalize(',
        '    e.xyy * mapScene(p + e.xyy).x +',
        '    e.yyx * mapScene(p + e.yyx).x +',
        '    e.yxy * mapScene(p + e.yxy).x +',
        '    e.xxx * mapScene(p + e.xxx).x',
        '  );',
        '}',
        '',
        'float calcSoftShadow(vec3 ro, vec3 rd) {',
        '  float sh = 1.0;',
        '  float t = 0.04;',
        '  for (int i = 0; i < 14; i++) {',
        '    float h = mapScene(ro + rd * t).x;',
        '    if (h < 0.002) return 0.25;',
        '    sh = min(sh, 7.0 * h / t);',
        '    t += clamp(h, 0.03, 0.18);',
        '    if (t > 1.4) break;',
        '  }',
        '  return clamp(sh, 0.25, 1.0);',
        '}',
        '',
        'void main() {',
        '  vec2 uv = (gl_FragCoord.xy / uRes - 0.5) * 2.0;',
        '  // Slight elevated studio camera so player looks into the 3D concave top dimple!',
        '  vec3 ro = vec3(0.0, 0.44, 3.12);',
        '  vec3 ta = vec3(0.0, 0.04, 0.0);',
        '  vec3 ww = normalize(ta - ro);',
        '  vec3 uu = normalize(cross(ww, vec3(0.0, 1.0, 0.0)));',
        '  vec3 vv = cross(uu, ww);',
        '  vec3 rd = normalize(uv.x * uu + uv.y * vv + 1.82 * ww);',
        '',
        '  // Bounding sphere fast reject',
        '  float b = dot(ro, rd);',
        '  float c = dot(ro, ro) - 2.45;',
        '  float disc = b * b - c;',
        '  if (disc < 0.0) { gl_FragColor = vec4(0.0); return; }',
        '',
        '  float t = max(0.2, -b - sqrt(disc));',
        '  float tMax = -b + sqrt(disc);',
        '  float matId = 0.0;',
        '  float hit = 0.0;',
        '  float minD = 999.0;',
        '  for (int i = 0; i < 56; i++) {',
        '    vec3 p = ro + rd * t;',
        '    vec2 res = mapScene(p);',
        '    minD = min(minD, res.x);',
        '    if (res.x < 0.0018) {',
        '      hit = 1.0;',
        '      matId = res.y;',
        '      break;',
        '    }',
        '    t += res.x;',
        '    if (t > tMax) break;',
        '  }',
        '',
        '  if (hit < 0.5) { gl_FragColor = vec4(0.0); return; }',
        '',
        '  vec3 p = ro + rd * t;',
        '  vec3 N = calcNormal(p);',
        '  vec3 V = -rd;',
        '',
        '  // Apple-local coordinates for spherical 3D UV mapping',
        '  vec3 q = p - vec3(0.0, -0.09, 0.0);',
        '  q.xz = rot2(-uRot) * q.xz;',
        '  float lon = atan(q.z, q.x);',
        '  float texU = fract(lon / TAU + 0.5);',
        '  float texV = clamp(0.5 - q.y * 0.52, 0.03, 0.97);',
        '',
        '  // Studio kitchen lighting: warm sunlit window (top-left), cool sky fill, wood bounce from below',
        '  vec3 Lkey = normalize(vec3(-0.62, 0.62, 0.48));',
        '  vec3 Lfill = normalize(vec3(0.70, 0.25, 0.55));',
        '  vec3 Lrim = normalize(vec3(-0.35, 0.45, -0.82));',
        '',
        '  float sh = calcSoftShadow(p + N * 0.015, Lkey);',
        '  float diffKey = max(dot(N, Lkey), 0.0) * sh;',
        '  float diffFill = max(dot(N, Lfill), 0.0);',
        '  float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.2);',
        '  float rimKey = pow(max(dot(N, Lrim), 0.0), 2.0) * fresnel;',
        '  float woodBounce = max(-N.y, 0.0);',
        '',
        '  // Deep ambient occlusion inside the concave top stem pit',
        '  float rXZ = length(q.xz);',
        '  float pitAO = 1.0 - 0.68 * exp(-rXZ * rXZ * 8.5) * smoothstep(0.12, 0.78, q.y);',
        '',
        '  vec3 baseCol = vec3(0.8);',
        '  float specPow = 56.0;',
        '  float specStr = 0.55;',
        '  float sssStr = 0.08;',
        '',
        '  if (matId < 1.5) {',
        '    // Fruit body: sample real photographed 360-degree randomized skin & flesh textures!',
        '    vec3 skinCol = texture2D(uSkinTex, vec2(texU, texV)).rgb;',
        '    vec3 fleshCol = texture2D(uFleshTex, vec2(texU, texV)).rgb;',
        '    bool isPeach = uFruitType > 2.5;',
        '    bool isPear = uFruitType > 1.5 && uFruitType < 2.5;',
        '    // Deepen apple saturation slightly; keep pear bright honey-gold & peach luminous rosy-cream',
        '    if (!isPear && !isPeach) {',
        '      skinCol = pow(clamp(skinCol, 0.0, 1.0), vec3(1.20));',
        '    }',
        '    fleshCol = isPeach',
        '      ? mix(fleshCol, vec3(0.99, 0.88, 0.80), 0.36)',
        '      : mix(fleshCol, vec3(0.90, 0.82, 0.60), 0.18);',
        '',
        '    float seamY = getSeamY(q);',
        '    float peeled = uProgress > 0.004 ? smoothstep(seamY - 0.012, seamY + 0.016, q.y) : 0.0;',
        '    float rimBand = uProgress > 0.004 ? exp(-pow((q.y - seamY) * 62.0, 2.0)) : 0.0;',
        '',
        '    baseCol = mix(skinCol, fleshCol, peeled);',
        '    // Crisp moist ivory cross-section cut edge along the 3D physical ledge',
        '    baseCol = mix(baseCol, vec3(0.98, 0.94, 0.78), rimBand * 0.70);',
        '',
        '    // Apples: waxy gloss; Pear: satin sheen; Peach: soft velvety fuzz!',
        '    float skinSpecPow = isPeach ? 14.0 : (isPear ? 36.0 : 68.0);',
        '    float skinSpecStr = isPeach ? 0.14 : (isPear ? 0.38 : 0.58);',
        '    specPow = mix(skinSpecPow, 18.0, peeled);',
        '    specStr = mix(skinSpecStr, 0.13, peeled);',
        '    sssStr = mix(isPeach ? 0.24 : 0.08, 0.14, peeled);',
        '',
        '    // Crisp 3D curved window-pane reflection on glossy skin (disabled on fuzzy peach!)',
        '    if (!isPeach) {',
        '      vec3 R = reflect(-V, N);',
        '      float winGlint = smoothstep(0.84, 0.94, dot(R, Lkey)) * (1.0 - peeled) * (isPear ? 0.16 : 0.24);',
        '      baseCol += vec3(1.0, 0.98, 0.94) * winGlint;',
        '    } else {',
        '      // Soft velvety peach-fuzz backlight rim',
        '      baseCol += vec3(1.0, 0.94, 0.92) * fresnel * (1.0 - peeled) * 0.34;',
        '    }',
        '',
        '    // 3D Brown Bruise obstacle physically rotating on the apple surface',
        '    if (uBumpActive > 0.5) {',
        '      float bxWorld = 0.24 - uBumpNorm * 0.68;',
        '      float byWorld = mix(0.68, -0.68, uProgress) - 0.14;',
        '      vec2 bd = vec2(p.x - bxWorld, (p.y + 0.09) - byWorld);',
        '      float bDist = length(vec2(bd.x, bd.y * 1.35));',
        '      float bSpot = smoothstep(0.14, 0.04, bDist) * (1.0 - peeled);',
        '      float bRing = smoothstep(0.032, 0.0, abs(bDist - 0.135)) * (1.0 - peeled);',
        '      baseCol = mix(baseCol, vec3(0.22, 0.08, 0.02), bSpot * 0.90);',
        '      baseCol = mix(baseCol, vec3(1.0, 0.92, 0.45), bRing * 0.92);',
        '    }',
        '  } else if (matId < 2.5) {',
        '    // Woody 3D stem with bark grain',
        '    float bark = 0.82 + 0.18 * sin(q.y * 42.0 + lon * 6.0);',
        '    baseCol = vec3(0.32, 0.19, 0.10) * bark;',
        '    specPow = 12.0;',
        '    specStr = 0.12;',
        '    sssStr = 0.03;',
        '    pitAO = 1.0;',
        '  } else {',
        '    // Veined 3D green leaf with sunlit subsurface translucency',
        '    float vein = smoothstep(0.02, 0.0, abs(q.z - 0.03)) * 0.18 + 0.08 * sin(q.x * 38.0 + abs(q.z) * 22.0);',
        '    baseCol = vec3(0.22, 0.48, 0.14) + vec3(0.12, 0.20, 0.04) * vein;',
        '    specPow = 28.0;',
        '    specStr = 0.28;',
        '    sssStr = 0.28;',
        '    pitAO = 1.0;',
        '  }',
        '',
        '  vec3 H = normalize(Lkey + V);',
        '  float spec = pow(max(dot(N, H), 0.0), specPow) * specStr * sh;',
        '  float wrapDiff = max(0.0, (dot(N, Lkey) + 0.35) / 1.35);',
        '',
        '  vec3 col = baseCol * (',
        '    vec3(0.16, 0.13, 0.12) * pitAO +',
        '    vec3(0.92, 0.86, 0.76) * diffKey * pitAO +',
        '    vec3(0.22, 0.26, 0.32) * diffFill * 0.36 +',
        '    vec3(0.42, 0.26, 0.14) * woodBounce * 0.46 +',
        '    vec3(0.95, 0.82, 0.62) * wrapDiff * sssStr * pitAO',
        '  );',
        '  col += vec3(1.0, 0.98, 0.92) * spec;',
        '  col += vec3(1.0, 0.94, 0.82) * (fresnel * 0.16 + rimKey * 0.34);',
        '',
        '  // Rich ACES filmic tone curve (deep shadows, juicy mids, clean non-clipped highlights)',
        '  col = (col * (2.51 * col + 0.03)) / (col * (2.43 * col + 0.59) + 0.14);',
        '  col = clamp(col, 0.0, 1.0);',
        '',
        '  // Smooth anti-aliased edge alpha',
        '  float alpha = smoothstep(0.0, 0.18, max(dot(N, V), 0.0));',
        '  gl_FragColor = vec4(col * alpha, alpha);',
        '}',
      ].join('\n');

      function compile(type, src) {
        var s = gl.createShader(type);
        gl.shaderSource(s, src);
        gl.compileShader(s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
          console.error('WebGL shader compile error:', gl.getShaderInfoLog(s));
          return null;
        }
        return s;
      }

      var vs = compile(gl.VERTEX_SHADER, vsSrc);
      var fs = compile(gl.FRAGMENT_SHADER, fsSrc);
      if (!vs || !fs) { glApple = false; return false; }

      var prog = gl.createProgram();
      gl.attachShader(prog, vs);
      gl.attachShader(prog, fs);
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
        console.error('WebGL link error:', gl.getProgramInfoLog(prog));
        glApple = false;
        return false;
      }

      var buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

      function makeTex() {
        var tex = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        return tex;
      }

      glApple = {
        canvas: c,
        gl: gl,
        prog: prog,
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
    } catch (err) {
      console.error('WebGL init failed:', err);
      glApple = false;
      return false;
    }
  }

  function render3DWebGLApple(fruitKey, rotRad, progress, bumpActive, bumpNorm, appleSeed) {
    var ctxGL = initWebGLApple();
    if (!ctxGL) return null;
    var skinStrip = getPhotoWrapStrip(fruitKey, appleSeed);
    var fleshStrip = getPhotoWrapStrip('flesh', appleSeed);
    if (!skinStrip || !fleshStrip) return null;

    var gl = ctxGL.gl;
    var skinId = fruitKey + '_' + appleSeed;
    var fleshId = 'flesh_' + appleSeed;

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

    var fruitType = fruitKey === 'green' ? 1.0 : (fruitKey === 'pear' ? 2.0 : (fruitKey === 'peach' ? 3.0 : 0.0));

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

  var appleBuf = document.createElement('canvas');
  appleBuf.width = 320;
  appleBuf.height = 320;
  var appleBufCtx = appleBuf.getContext('2d');

  function renderSpinningPhotoApple(fruitKey, rotRad, progress, bumpActive, bumpNorm, appleSeed) {
    var glCanvas = render3DWebGLApple(fruitKey, rotRad, progress, bumpActive, bumpNorm, appleSeed);
    if (glCanvas) return glCanvas;

    var im = sprites[fruitKey] || sprites.red;
    var skinStrip = getPhotoWrapStrip(fruitKey, appleSeed);
    var fleshStrip = getPhotoWrapStrip('flesh', appleSeed);
    if (!imgOk(im) || !skinStrip) return null;

    var S = 320;
    var g = appleBufCtx;
    g.clearRect(0, 0, S, S);

    // Step 1: Stamp exact organic apple silhouette alpha mask
    g.globalCompositeOperation = 'source-over';
    g.drawImage(im, 0, 0, S, S);

    // Step 2: Paint 100%-opaque cylindrical-projected spinning skin & flesh inside silhouette (ZERO static veil!)
    g.save();
    g.globalCompositeOperation = 'source-atop';
    var bodyLeft = S * 0.15;
    var bodyRight = S * 0.85;
    var bodyW = bodyRight - bodyLeft;
    var bodyTop = S * 0.245;
    var bodyBot = S * 0.92;
    var bodyH = bodyBot - bodyTop;
    var seamY = S * 0.265 + progress * (S * 0.60);

    var cols = 48;
    var colW = bodyW / cols;
    g.imageSmoothingEnabled = true;

    // 100%-opaque spinning outer skin
    for (var i = 0; i < cols; i++) {
      var u0 = (i / cols) * 2 - 1;
      var u1 = ((i + 1) / cols) * 2 - 1;
      var lon0 = Math.asin(Math.max(-0.985, Math.min(0.985, u0))) + rotRad;
      var lon1 = Math.asin(Math.max(-0.985, Math.min(0.985, u1))) + rotRad;
      var normLon = ((lon0 / (Math.PI * 2)) % 1 + 1) % 1;
      var dNorm = Math.max(0.002, (lon1 - lon0) / (Math.PI * 2));
      var srcX = normLon * 508;
      var srcW = Math.min(512 - srcX, Math.max(2, dNorm * 512));
      var x0 = Math.floor(bodyLeft + i * colW);
      var x1 = Math.floor(bodyLeft + (i + 1) * colW);
      var w = Math.max(1, x1 - x0);
      g.drawImage(skinStrip, srcX, 0, srcW, 256, x0, bodyTop, w, bodyH);
    }

    // 100%-opaque spinning peeled flesh (NO static flesh overlay underneath -> zero "ghost veil"!)
    if (progress > 0.004 && fleshStrip) {
      g.save();
      g.beginPath();
      g.moveTo(0, 0);
      g.lineTo(S, 0);
      g.lineTo(S, seamY + 5);
      g.bezierCurveTo(S * 0.66, seamY + 13, S * 0.48, seamY + 4, S * 0.34, seamY - 4);
      g.bezierCurveTo(S * 0.20, seamY - 9, S * 0.08, seamY - 7, 0, seamY - 12);
      g.closePath();
      g.clip();

      for (var j = 0; j < cols; j++) {
        var uF0 = (j / cols) * 2 - 1;
        var uF1 = ((j + 1) / cols) * 2 - 1;
        var lonF0 = Math.asin(Math.max(-0.985, Math.min(0.985, uF0))) + rotRad;
        var lonF1 = Math.asin(Math.max(-0.985, Math.min(0.985, uF1))) + rotRad;
        var normF = ((lonF0 / (Math.PI * 2)) % 1 + 1) % 1;
        var dNormF = Math.max(0.002, (lonF1 - lonF0) / (Math.PI * 2));
        var srcFX = normF * 508;
        var srcFW = Math.min(512 - srcFX, Math.max(2, dNormF * 512));
        var fx0 = Math.floor(bodyLeft + j * colW);
        var fx1 = Math.floor(bodyLeft + (j + 1) * colW);
        var fw = Math.max(1, fx1 - fx0);
        g.drawImage(fleshStrip, srcFX, 0, srcFW, 256, fx0, bodyTop, fw, bodyH);
      }
      g.restore();
    }

    // Natural 3D spherical shading (subtle ambient window falloff, NO muddy static veil!)
    var lightG = g.createRadialGradient(S * 0.34, S * 0.42, S * 0.10, S * 0.50, S * 0.56, S * 0.45);
    lightG.addColorStop(0, 'rgba(255, 252, 240, 0.14)');
    lightG.addColorStop(0.52, 'rgba(255, 255, 255, 0)');
    lightG.addColorStop(0.82, 'rgba(48, 12, 6, 0.24)');
    lightG.addColorStop(1, 'rgba(26, 6, 3, 0.50)');
    g.fillStyle = lightG;
    g.fillRect(0, bodyTop, S, bodyH);

    // Top stem cavity natural depression shadow
    var pitG = g.createRadialGradient(S * 0.50, S * 0.30, 3, S * 0.50, S * 0.30, S * 0.14);
    pitG.addColorStop(0, 'rgba(58, 24, 6, 0.46)');
    pitG.addColorStop(0.55, 'rgba(92, 46, 12, 0.14)');
    pitG.addColorStop(1, 'rgba(0, 0, 0, 0)');
    g.fillStyle = pitG;
    g.fillRect(S * 0.32, S * 0.22, S * 0.36, S * 0.18);

    // Crisp freshly sliced skin-to-flesh cut edge
    if (progress > 0.004) {
      g.strokeStyle = 'rgba(255, 249, 224, 0.85)';
      g.lineWidth = 2.2;
      g.beginPath();
      g.moveTo(bodyLeft - 6, seamY - 9);
      g.bezierCurveTo(S * 0.32, seamY - 6, S * 0.62, seamY + 11, bodyRight + 6, seamY + 5);
      g.stroke();

      g.strokeStyle = 'rgba(65, 14, 8, 0.32)';
      g.lineWidth = 1.6;
      g.beginPath();
      g.moveTo(bodyLeft - 6, seamY - 6.5);
      g.bezierCurveTo(S * 0.32, seamY - 3.5, S * 0.62, seamY + 13.5, bodyRight + 6, seamY + 7.5);
      g.stroke();
    }

    if (bumpActive) {
      var bx = S * 0.63 - bumpNorm * (S * 0.42);
      var by = seamY + 11;
      var bG = g.createRadialGradient(bx, by, 2, bx, by, 14);
      bG.addColorStop(0, '#361404');
      bG.addColorStop(0.6, '#78350f');
      bG.addColorStop(1, 'rgba(120, 53, 15, 0)');
      g.fillStyle = bG;
      g.beginPath();
      g.ellipse(bx, by, 14, 10, 0.15, 0, Math.PI * 2);
      g.fill();
      g.strokeStyle = '#fef08a';
      g.lineWidth = 2;
      g.beginPath();
      g.ellipse(bx, by, 12, 8.5, 0.15, 0, Math.PI * 2);
      g.stroke();
    }

    g.restore();

    // Rotate top stem & leaf in 3D horizontal foreshortening strictly above apple shoulder
    g.save();
    g.beginPath();
    g.rect(0, 0, S, S * 0.258);
    g.clip();
    g.clearRect(0, 0, S, S * 0.258);
    var leafScaleX = 0.56 + 0.44 * Math.cos(rotRad * 1.35);
    g.translate(S * 0.50, S * 0.258);
    g.scale(leafScaleX, 1);
    g.translate(-S * 0.50, -S * 0.258);
    g.drawImage(im, 0, 0, S, S);
    g.restore();

    return appleBuf;
  }

  function drawSunlitKitchenScene(geom) {
    if (imgOk(sprites.kitchen)) {
      var im = sprites.kitchen;
      var sc = Math.max(viewW / im.naturalWidth, viewH / im.naturalHeight);
      var dw = im.naturalWidth * sc;
      var dh = im.naturalHeight * sc;
      ctx.drawImage(im, (viewW - dw) * 0.5, (viewH - dh) * 0.5, dw, dh);
      var topV = ctx.createLinearGradient(0, 0, 0, viewH * 0.24);
      topV.addColorStop(0, 'rgba(38, 18, 6, 0.52)');
      topV.addColorStop(1, 'rgba(38, 18, 6, 0)');
      ctx.fillStyle = topV;
      ctx.fillRect(0, 0, viewW, viewH * 0.24);
    } else {
      var kc = getKitchenSceneCanvas(Math.round(viewW), Math.round(viewH));
      ctx.drawImage(kc, 0, 0, viewW, viewH);
    }

    ctx.save();
    for (var m = 0; m < 10; m++) {
      var mx = ((m * 97 + state.time * (5 + (m % 3) * 3)) % (viewW * 0.72)) + viewW * 0.05;
      var my = ((m * 73 + Math.sin(state.time * 0.8 + m) * 18) % (viewH * 0.52)) + viewH * 0.14;
      var ma = 0.22 + 0.18 * Math.sin(state.time * 2.1 + m * 1.7);
      ctx.fillStyle = 'rgba(255, 250, 220, ' + ma.toFixed(2) + ')';
      ctx.beginPath();
      ctx.arc(mx, my, 1.5 + (m % 3) * 0.8, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    var shadowY = geom.cy + geom.r * 1.12;
    var shOuter = ctx.createRadialGradient(geom.cx + 10, shadowY + 4, 14, geom.cx + 10, shadowY + 4, geom.r * 1.18);
    shOuter.addColorStop(0, 'rgba(38, 16, 4, 0.46)');
    shOuter.addColorStop(0.55, 'rgba(42, 18, 6, 0.20)');
    shOuter.addColorStop(1, 'rgba(42, 18, 6, 0)');
    ctx.fillStyle = shOuter;
    ctx.beginPath();
    ctx.ellipse(geom.cx + 10, shadowY + 4, geom.r * 1.18, 24, 0, 0, Math.PI * 2);
    ctx.fill();

    var shCore = ctx.createRadialGradient(geom.cx + 2, shadowY, 4, geom.cx + 2, shadowY, geom.r * 0.58);
    shCore.addColorStop(0, 'rgba(22, 8, 2, 0.58)');
    shCore.addColorStop(1, 'rgba(22, 8, 2, 0)');
    ctx.fillStyle = shCore;
    ctx.beginPath();
    ctx.ellipse(geom.cx + 2, shadowY, geom.r * 0.58, 12, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawWaterDroplet(x, y, r) {
    ctx.save();
    ctx.fillStyle = 'rgba(40, 8, 4, 0.28)';
    ctx.beginPath();
    ctx.ellipse(x + r * 0.18, y + r * 0.45, r * 0.92, r * 0.65, 0, 0, Math.PI * 2);
    ctx.fill();
    var dg = ctx.createRadialGradient(x - r * 0.25, y - r * 0.25, r * 0.1, x, y, r);
    dg.addColorStop(0, 'rgba(255, 255, 255, 0.72)');
    dg.addColorStop(0.55, 'rgba(255, 250, 240, 0.16)');
    dg.addColorStop(0.85, 'rgba(255, 255, 255, 0.55)');
    dg.addColorStop(1, 'rgba(180, 120, 80, 0.12)');
    ctx.fillStyle = dg;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
    ctx.beginPath();
    ctx.arc(x - r * 0.32, y - r * 0.32, Math.max(0.9, r * 0.28), 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function draw3DAppleAndPeel(geom, fruit) {
    var cx = geom.cx;
    var cy = geom.cy;
    var r = geom.r;
    var ds = r * 2.75;
    var dx = cx - ds * 0.5;
    var dy = cy - ds * 0.54;

    var bodyTopY = dy + ds * 0.265;
    var bodyBotY = dy + ds * 0.87;
    var seamY = bodyTopY + state.appleProgress * (bodyBotY - bodyTopY);

    var rotRad = state.rotPhase * Math.PI * 2;
    var bumpNorm = state.bumpActive ? Math.max(0, state.nextBumpAt - state.appleProgress) / 0.10 : 0;
    var spunCanvas = renderSpinningPhotoApple(state.fruitKey, rotRad, state.appleProgress, state.bumpActive, bumpNorm, state.appleSeed);

    if (spunCanvas) {
      ctx.drawImage(spunCanvas, dx, dy, ds, ds);
    } else {
      var baked = getFruitBaked(state.fruitKey);
      ctx.drawImage(baked.skinFrames[0], cx - geom.drawSize * 0.5, cy - geom.drawSize * 0.5, geom.drawSize, geom.drawSize);
    }

    if (state.phase === 'ready') {
      ctx.save();
      ctx.strokeStyle = 'rgba(254, 240, 138, 0.94)';
      ctx.lineWidth = 3;
      ctx.setLineDash([7, 7]);
      ctx.lineDashOffset = -state.time * 42;
      ctx.beginPath();
      ctx.moveTo(cx - r * 0.68, seamY - 3);
      ctx.quadraticCurveTo(cx, seamY + 12, cx + r * 0.68, seamY + 3);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }

    var contactX = cx + r * 0.30 + state.knifeOffsetX * 18;
    var contactY = seamY + 5;

    // 1. Studio Paring Knife
    drawRealisticKnife(contactX, contactY);

    // 2. True Continuous 3D Z-Sorted Helical Peel Ribbon lifting directly off the knife edge!
    if (state.lengthCm > 0.3) {
      drawPhotorealisticPeelCurl(contactX, contactY, fruit);
    }

    if (state.phase === 'ready') {
      var wave = Math.sin(state.time * 3.2);
      var gx = cx + wave * (r * 0.62);
      var gy = seamY + 46;
      ctx.save();
      ctx.fillStyle = 'rgba(254, 240, 138, 0.30)';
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

  function drawPhotorealisticPeelCurl(bladeX, bladeY, fruit) {
    ctx.save();
    if (state.phase === 'snapped') {
      ctx.translate(0, state.snapFallY);
      ctx.translate(bladeX, bladeY);
      ctx.rotate(state.snapAngle);
      ctx.translate(-bladeX, -bladeY);
    }

    var outerRGB = fruit.peelOuter;
    var innerRGB = fruit.peelInner;
    var cmTotal = Math.max(2, state.lengthCm);
    // Allow continuous visible growth well past 300+ cm!
    var turns = Math.min(16.0, Math.max(0.32, cmTotal / 18));
    var totalTheta = turns * Math.PI * 2;
    var segs = Math.max(32, Math.min(440, Math.round(turns * 32)));
    var flow = cmTotal * 0.22;
    var swayAmp = Math.sin(state.time * 3.2) * (state.glideSpeed > 0.08 ? 8.5 : 3.0);
    var seedPhase = (state.appleSeed % 1000) * 0.00628;
    var tableY = viewH * 0.76;
    var tableCenterX = bladeX + 18;
    var maxDrop = cmTotal * 2.75; // grows continuously with real lengthCm!

    // Soft growing contact shadow on the wooden tabletop once the peel reaches the table
    var totalExcess = Math.max(0, (bladeY + 2 + maxDrop) - tableY);
    if (totalExcess > 2) {
      var shR = Math.min(135, 36 + Math.sqrt(totalExcess) * 5.2);
      var pileSh = ctx.createRadialGradient(tableCenterX, tableY + 6, 8, tableCenterX, tableY + 6, shR);
      pileSh.addColorStop(0, 'rgba(32, 12, 3, 0.42)');
      pileSh.addColorStop(0.65, 'rgba(32, 12, 3, 0.18)');
      pileSh.addColorStop(1, 'rgba(32, 12, 3, 0)');
      ctx.fillStyle = pileSh;
      ctx.beginPath();
      ctx.ellipse(tableCenterX, tableY + 6, shR, shR * 0.30, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Build continuous 3D centerline points from knife edge downward -> coiling onto tabletop!
    var pts = [];
    for (var i = 0; i <= segs; i++) {
      var u = i / segs; // 0 = freshly sliced at knife blade, 1 = oldest start-tip
      var theta = u * totalTheta;
      var spiralEnv = Math.min(1, u * 4.5);
      var lipX = Math.min(1, u * 6.5) * 24;
      var lipLiftY = -Math.sin(Math.min(1, u * 6.8) * Math.PI) * 9.5;
      var rawY = bladeY + 2 + lipLiftY + u * maxDrop;

      var px, py, pz;
      if (rawY <= tableY) {
        // Hanging freely in mid-air: swaying 3D helix
        var hangFrac = Math.min(1, (rawY - bladeY) / Math.max(40, tableY - bladeY));
        var radius = (12 + 20 * Math.sin(Math.min(1, u * 2.2) * Math.PI * 0.5)) * spiralEnv;
        var orgWobble = Math.sin(theta * 0.63 + seedPhase) * 3.0 * spiralEnv;
        var rNow = radius + orgWobble;
        var swayX = swayAmp * Math.pow(hangFrac, 1.35) * (1 - 0.65 * Math.pow(hangFrac, 3));
        px = bladeX - 4 + lipX + Math.cos(theta - 0.55) * rNow + swayX;
        py = rawY + Math.sin(theta - 0.55) * (rNow * 0.26);
        pz = Math.sin(theta - 0.55);
      } else {
        // Landed on the wooden tabletop: smoothly coil outward into an ever-growing 3D spiral pile!
        var excess = rawY - tableY;
        var pileAngle = theta - 0.55 + excess * 0.012;
        var pileR = 26 + Math.min(108, Math.sqrt(excess) * 4.9) + Math.sin(pileAngle * 1.3 + seedPhase) * 5.0;
        var stackLift = Math.min(24, excess * 0.028);
        px = tableCenterX + Math.cos(pileAngle) * pileR;
        py = tableY + Math.sin(pileAngle) * (pileR * 0.25) - stackLift + Math.min(14, excess * 0.04);
        pz = Math.sin(pileAngle);
      }

      // Keep crisp ribbon width along the entire length, tapering only at the very oldest start-tip
      var tipTaper = u > 0.90 ? Math.max(0.08, 1 - (u - 0.90) / 0.10) : 1.0;
      var bladeTaper = u < 0.05 ? (0.48 + 0.52 * (u / 0.05)) : 1.0;
      var halfW = (8.6 - 1.2 * Math.min(1, u)) * tipTaper * bladeTaper;

      pts.push({
        x: px,
        y: py,
        z: pz,
        u: u,
        theta: theta,
        halfW: halfW,
        flowVal: theta - flow,
      });
    }

    // Compute ribbon left/right edge vertices using smooth 2D tangent + 3D edge-on foreshortening
    var quads = [];
    for (var k = 0; k < segs; k++) {
      var p0 = pts[k];
      var p1 = pts[k + 1];
      var pPrev = pts[Math.max(0, k - 1)];
      var pNext = pts[Math.min(segs, k + 2)];

      // Smooth tangents at p0 and p1
      var tx0 = p1.x - pPrev.x;
      var ty0 = p1.y - pPrev.y;
      var len0 = Math.hypot(tx0, ty0) || 1;
      var nx0 = -ty0 / len0;
      var ny0 = tx0 / len0;

      var tx1 = pNext.x - p0.x;
      var ty1 = pNext.y - p0.y;
      var len1 = Math.hypot(tx1, ty1) || 1;
      var nx1 = -ty1 / len1;
      var ny1 = tx1 / len1;

      // Vertical ribbon cross-section blends perpendicular normal with downward gravity tilt
      var scale0 = 0.52 + 0.48 * Math.abs(p0.z);
      var scale1 = 0.52 + 0.48 * Math.abs(p1.z);
      var vx0 = (nx0 * 0.35) * p0.halfW * scale0;
      var vy0 = (ny0 * 0.35 + 0.88) * p0.halfW * scale0;
      var vx1 = (nx1 * 0.35) * p1.halfW * scale1;
      var vy1 = (ny1 * 0.35 + 0.88) * p1.halfW * scale1;

      var zMid = (p0.z + p1.z) * 0.5;
      // Right at the blade lip (u < 0.14), force outer glossy skin to face camera as it curls up off the apple
      var isFront = p0.u < 0.14 ? true : (zMid >= 0);

      quads.push({
        ax: p0.x - vx0, ay: p0.y - vy0,
        bx: p1.x - vx1, by: p1.y - vy1,
        cx: p1.x + vx1, cy: p1.y + vy1,
        dx: p0.x + vx0, dy: p0.y + vy0,
        z: zMid,
        u: (p0.u + p1.u) * 0.5,
        flowVal: (p0.flowVal + p1.flowVal) * 0.5,
        isFront: isFront,
      });
    }

    function shadeRGB(rgb, mult, add) {
      var r = Math.max(0, Math.min(255, Math.round(rgb[0] * mult + (add || 0))));
      var g = Math.max(0, Math.min(255, Math.round(rgb[1] * mult + (add || 0))));
      var b = Math.max(0, Math.min(255, Math.round(rgb[2] * mult + (add || 0))));
      return 'rgb(' + r + ',' + g + ',' + b + ')';
    }

    function drawQuadPath(q, ox, oy) {
      var dxO = ox || 0;
      var dyO = oy || 0;
      ctx.beginPath();
      ctx.moveTo(q.ax + dxO, q.ay + dyO);
      ctx.lineTo(q.bx + dxO, q.by + dyO);
      ctx.lineTo(q.cx + dxO, q.cy + dyO);
      ctx.lineTo(q.dx + dxO, q.dy + dyO);
      ctx.closePath();
    }

    // Pass 0: Soft ambient shadow cast onto kitchen air/table behind the hanging peel
    ctx.fillStyle = 'rgba(34, 12, 4, 0.14)';
    for (var s0 = 0; s0 < quads.length; s0++) {
      drawQuadPath(quads[s0], 6, 8);
      ctx.fill();
    }

    // Pass 1: Back-facing twists (inner moist pale-cream apple flesh facing camera)
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    for (var q1 = 0; q1 < quads.length; q1++) {
      var qb = quads[q1];
      if (qb.isFront) continue;
      var depthSh = 0.72 + 0.24 * Math.abs(qb.z);
      var mottle = Math.sin(qb.flowVal * 2.4 + seedPhase) * 0.04;
      var fillBack = shadeRGB(innerRGB, depthSh + mottle, 0);
      drawQuadPath(qb, 0, 0);
      ctx.fillStyle = fillBack;
      ctx.fill();
      ctx.strokeStyle = fillBack;
      ctx.lineWidth = 1.0;
      ctx.stroke();

      // Smooth outer skin thickness visible along the curl rim
      ctx.strokeStyle = shadeRGB(outerRGB, 0.72, 0);
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(qb.dx, qb.dy);
      ctx.lineTo(qb.cx, qb.cy);
      ctx.stroke();
    }

    // Pass 2: Soft self-cast shadow from front coils onto back coils
    ctx.fillStyle = 'rgba(32, 8, 4, 0.18)';
    for (var qS = 0; qS < quads.length; qS++) {
      var qs = quads[qS];
      if (!qs.isFront) continue;
      drawQuadPath(qs, 2.5, 4.5);
      ctx.fill();
    }

    // Pass 3: Front-facing twists (glossy mottled outer fruit skin with 3D cylindrical specular)
    for (var q2 = 0; q2 < quads.length; q2++) {
      var qf = quads[q2];
      if (!qf.isFront) continue;
      var nz = Math.max(0.08, qf.u < 0.14 ? 0.82 : qf.z);
      // Organic skin mottling that physically flows down the ribbon as you peel!
      var stripeVar = Math.sin(qf.flowVal * 3.1 + seedPhase) * 0.09 + Math.cos(qf.flowVal * 7.3) * 0.04;
      var lit = 0.56 + 0.48 * nz + stripeVar;
      var spec = Math.pow(nz, 5) * 46;
      var fillFront = shadeRGB(outerRGB, lit, spec);

      drawQuadPath(qf, 0, 0);
      ctx.fillStyle = fillFront;
      ctx.fill();
      ctx.strokeStyle = fillFront;
      ctx.lineWidth = 1.0;
      ctx.stroke();

      // Crisp wet glossy specular highlight band along the curved crest
      if (nz > 0.52) {
        var hiAlpha = Math.min(0.42, (nz - 0.52) * 0.85);
        var mx0 = qf.ax + (qf.dx - qf.ax) * 0.34;
        var my0 = qf.ay + (qf.dy - qf.ay) * 0.34;
        var mx1 = qf.bx + (qf.cx - qf.bx) * 0.34;
        var my1 = qf.by + (qf.cy - qf.by) * 0.34;
        ctx.strokeStyle = 'rgba(255, 252, 244, ' + hiAlpha.toFixed(2) + ')';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(mx0, my0);
        ctx.lineTo(mx1, my1);
        ctx.stroke();
      }

      // Subtle 1.3px sliced moist ivory cross-section thickness on upper edge
      ctx.strokeStyle = 'rgba(255, 248, 224, 0.72)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(qf.ax, qf.ay);
      ctx.lineTo(qf.bx, qf.by);
      ctx.stroke();
    }

    ctx.restore();
  }

  function drawRealisticKnife(contactX, contactY) {
    ctx.save();
    var vib = state.glideSpeed > 0.1 ? Math.sin(state.time * 48) * (1 + state.glideSpeed * 2.0) : 0;
    var tilt = -0.44 - Math.min(0.16, state.glideSpeed * 0.12);
    ctx.translate(contactX + vib * 0.35, contactY + vib * 0.22);
    ctx.rotate(tilt);

    ctx.fillStyle = 'rgba(24, 8, 2, 0.28)';
    ctx.beginPath();
    ctx.ellipse(42, 16, 84, 11, 0.04, 0, Math.PI * 2);
    ctx.fill();

    if (imgOk(sprites.knife)) {
      var kw = 228;
      var kh = kw * (sprites.knife.naturalHeight / sprites.knife.naturalWidth);
      ctx.drawImage(sprites.knife, -58, -kh * 0.56, kw, kh);
    } else {
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(-44, -8, 160, 16);
    }

    ctx.restore();
  }
  function drawTabletopPeelPiles() {
    if (!state.tablePiles || !state.tablePiles.length) return;
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    function shadeRGB(rgb, mult, add) {
      var r = Math.max(0, Math.min(255, Math.round(rgb[0] * mult + (add || 0))));
      var g = Math.max(0, Math.min(255, Math.round(rgb[1] * mult + (add || 0))));
      var b = Math.max(0, Math.min(255, Math.round(rgb[2] * mult + (add || 0))));
      return 'rgb(' + r + ',' + g + ',' + b + ')';
    }

    // Painter's sort back-to-front by yNorm so foreground piles overlap background piles naturally
    var sorted = state.tablePiles.slice().sort(function (a, b) { return a.yNorm - b.yNorm; });

    for (var pIdx = 0; pIdx < sorted.length; pIdx++) {
      var pile = sorted[pIdx];
      var fr = FRUITS[pile.fruitKey] || FRUITS.red;
      var outerRGB = fr.peelOuter;
      var innerRGB = fr.peelInner;
      var cx = viewW * pile.xNorm;
      var cy = viewH * pile.yNorm;
      var maxR = pile.radius;
      var seedPhase = (pile.seed % 1000) * 0.00628;

      // Soft contact shadow resting on the wooden tabletop
      var shG = ctx.createRadialGradient(cx, cy + 5, 4, cx, cy + 5, maxR * 1.18);
      shG.addColorStop(0, 'rgba(32, 12, 3, 0.36)');
      shG.addColorStop(0.65, 'rgba(32, 12, 3, 0.14)');
      shG.addColorStop(1, 'rgba(32, 12, 3, 0)');
      ctx.fillStyle = shG;
      ctx.beginPath();
      ctx.ellipse(cx, cy + 5, maxR * 1.18, maxR * 0.36, 0, 0, Math.PI * 2);
      ctx.fill();

      var segs = 64;
      var totalA = pile.turns * Math.PI * 2;
      var pts = [];
      for (var i = 0; i <= segs; i++) {
        var u = i / segs;
        var ang = pile.rot + u * totalA;
        var rad = maxR * (0.28 + 0.72 * u) + Math.sin(ang * 1.7 + seedPhase) * 3.5;
        var lift = (1 - u) * 11;
        pts.push({
          x: cx + Math.cos(ang) * rad,
          y: cy + Math.sin(ang) * (rad * 0.29) - lift,
          z: Math.sin(ang),
          u: u,
          ang: ang,
          halfW: (6.8 - 1.4 * u) * (u > 0.88 ? Math.max(0.15, (1 - u) / 0.12) : 1),
        });
      }

      // Draw back-facing coils first, then front-facing glossy coils on top
      for (var pass = 0; pass < 2; pass++) {
        var wantFront = pass === 1;
        for (var k = 0; k < segs; k++) {
          var p0 = pts[k];
          var p1 = pts[k + 1];
          var zMid = (p0.z + p1.z) * 0.5;
          var isFront = zMid >= 0;
          if (isFront !== wantFront) continue;

          var h0 = p0.halfW * (0.55 + 0.45 * Math.abs(p0.z));
          var h1 = p1.halfW * (0.55 + 0.45 * Math.abs(p1.z));

          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y - h0);
          ctx.lineTo(p1.x, p1.y - h1);
          ctx.lineTo(p1.x, p1.y + h1);
          ctx.lineTo(p0.x, p0.y + h0);
          ctx.closePath();

          if (!isFront) {
            var cBack = shadeRGB(innerRGB, 0.74 + 0.20 * Math.abs(zMid), 0);
            ctx.fillStyle = cBack;
            ctx.fill();
            ctx.strokeStyle = shadeRGB(outerRGB, 0.70, 0);
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.moveTo(p0.x, p0.y + h0);
            ctx.lineTo(p1.x, p1.y + h1);
            ctx.stroke();
          } else {
            var nz = Math.max(0.1, zMid);
            var lit = 0.56 + 0.46 * nz + Math.sin(p0.ang * 2.5 + seedPhase) * 0.06;
            var spec = Math.pow(nz, 5) * 38;
            var cFront = shadeRGB(outerRGB, lit, spec);
            ctx.fillStyle = cFront;
            ctx.fill();
            ctx.strokeStyle = cFront;
            ctx.lineWidth = 0.8;
            ctx.stroke();
            ctx.strokeStyle = 'rgba(255, 248, 224, 0.65)';
            ctx.lineWidth = 1.1;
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
    drawTabletopPeelPiles();
    draw3DAppleAndPeel(geom, fruit);

    // Sparkling translucent juice droplets & celebration confetti
    for (var i = 0; i < state.particles.length; i++) {
      var p = state.particles[i];
      ctx.globalAlpha = Math.max(0, Math.min(1, p.life * 1.6));
      if (p.r < 3.4) {
        drawWaterDroplet(p.x, p.y, p.r * 1.15);
      } else {
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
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
  // 9. FULL-SERVER LEADERBOARD & SDK ACTIONS (window.xhs.miniTool)
  // ==========================================
  var RANK_BOARD_ID = 1;
  var activeRankTab = 'day';
  var lastSubmittedScore = 0;
  var rankCache = { day: null, all: null };
  var RANK_CACHE_TTL = 15000;

  var lastSubmitDiag = '';

  function extractSdkErr(err) {
    if (!err) return { code: '', msg: '未知错误' };
    var code = err.errCode != null ? err.errCode : (err.code != null ? err.code : (err.errorCode != null ? err.errorCode : ''));
    var msg = err.errMsg || err.message || err.msg || (typeof err === 'string' ? err : '');
    if (!msg) {
      try { msg = JSON.stringify(err); } catch (_) { msg = String(err); }
    }
    return { code: code, msg: String(msg).slice(0, 120) };
  }

  function extractRankArray(res) {
    if (!res) return [];
    if (Array.isArray(res)) return res;
    if (Array.isArray(res.data)) return res.data;
    if (Array.isArray(res.list)) return res.list;
    if (Array.isArray(res.items)) return res.items;
    if (res.data && Array.isArray(res.data.list)) return res.data.list;
    if (res.data && Array.isArray(res.data.items)) return res.data.items;
    return [];
  }

  function escRankHtml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function wrapRankSettle(p) {
    try {
      return Promise.resolve(p).then(
        function (v) { return { ok: true, value: v }; },
        function (e) { return { ok: false, error: e }; }
      );
    } catch (e) {
      return Promise.resolve({ ok: false, error: e });
    }
  }

  function submitCloudScore(scoreInt) {
    var val = Math.max(0, Math.min(1000000, Math.floor(Number(scoreInt) || 0)));
    if (val < 10) return Promise.resolve(null);
    var mt = getMiniTool();
    if (!mt || typeof mt.submitScore !== 'function') return Promise.resolve(null);
    if (val <= lastSubmittedScore) return Promise.resolve(null);
    try {
      return Promise.resolve(mt.submitScore({ board: RANK_BOARD_ID, score: val }))
        .then(function (res) {
          lastSubmittedScore = Math.max(lastSubmittedScore, val);
          lastSubmitDiag = '';
          rankCache.day = null;
          rankCache.all = null;
          return res;
        })
        .catch(function (err) {
          var info = extractSdkErr(err);
          lastSubmitDiag = 'submit:' + (info.code !== '' ? info.code : 'err') + ' ' + info.msg;
          return null;
        });
    } catch (err) {
      var info = extractSdkErr(err);
      lastSubmitDiag = 'submit:' + (info.code !== '' ? info.code : 'err') + ' ' + info.msg;
      return Promise.resolve(null);
    }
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
        (avatar ? '<img class="rank-avatar" src="' + String(avatar).replace(/"/g, '&quot;') + '" alt="" />' : '<span class="rank-avatar" style="display:inline-flex;align-items:center;justify-content:center;font-size:13px;">🍎</span>') +
        '<span class="rank-name">' + escRankHtml(name) + '</span>' +
        '</div><span class="rank-score">' + cmStr + '</span></div>';
    }
    rankListEl.innerHTML = html;
  }

  function renderMyRankInfo(myRes) {
    var bestCm = Math.max(localBestCm, state.lengthCm || 0);
    if (!myRes || myRes.status === 'NOT_PARTICIPATING' || myRes.status === 'NO_SCORE') {
      myRankVal.textContent = '暂未上榜';
      myBestVal.textContent = bestCm.toFixed(1) + ' cm';
      return;
    }
    if (myRes.status === 'OVER_LIMIT') {
      myRankVal.textContent = '500+ 名';
      myBestVal.textContent = bestCm.toFixed(1) + ' cm';
      return;
    }
    myRankVal.textContent = myRes.rank ? ('第 ' + myRes.rank + ' 名') : '暂未上榜';
    var cloudCm = (typeof myRes.score === 'number' && myRes.score > 0) ? (myRes.score / 10) : bestCm;
    myBestVal.textContent = Math.max(bestCm, cloudCm).toFixed(1) + ' cm';
  }

  function loadLeaderboard(forceRefresh, retryCount) {
    var period = activeRankTab === 'all' ? 'all' : 'day';
    var tries = typeof retryCount === 'number' ? retryCount : 0;
    myBestVal.textContent = Math.max(localBestCm, state.lengthCm || 0).toFixed(1) + ' cm';

    var mt = getMiniTool();
    if (!mt || typeof mt.getRankList !== 'function') {
      myRankVal.textContent = '小红书内可用';
      rankListEl.innerHTML = '<div class="rank-empty">🏆 全服果皮榜在小红书小工具内自动开启！<br/>在小红书 App 内打开即可与全服玩家 PK 谁削的苹果皮更长~</div>';
      return;
    }

    var cached = rankCache[period];
    if (!forceRefresh && cached && (Date.now() - cached.at < RANK_CACHE_TTL)) {
      renderMyRankInfo(cached.my);
      renderRankRows(cached.list);
      return;
    }

    myRankVal.textContent = tries > 0 ? '同步中…' : '读取中…';
    rankListEl.innerHTML = '<div class="rank-empty">' + (tries > 0 ? '榜单正在同步，马上就好…' : '正在读取全服榜单…') + '</div>';

    var listPromise = wrapRankSettle(mt.getRankList({ board: RANK_BOARD_ID, period: period }));
    var myPromise = typeof mt.getMyRank === 'function'
      ? wrapRankSettle(mt.getMyRank({ board: RANK_BOARD_ID, period: period }))
      : Promise.resolve({ ok: true, value: null });

    Promise.all([listPromise, myPromise]).then(function (results) {
      if (activeRankTab !== period) return;
      var listOutcome = results[0];
      var myOutcome = results[1];

      if (listOutcome.ok) {
        var listData = extractRankArray(listOutcome.value);
        var myVal = myOutcome.ok ? myOutcome.value : null;
        rankCache[period] = { at: Date.now(), list: listData, my: myVal };
        renderRankRows(listData);
        if (myOutcome.ok) {
          renderMyRankInfo(myVal);
        } else {
          var myErr = extractSdkErr(myOutcome.error);
          myRankVal.textContent = Number(myErr.code) === 1005 ? '待授权' : '暂未上榜';
        }
        return;
      }

      var errInfo = extractSdkErr(listOutcome.error);
      var codeNum = Number(errInfo.code);
      if (codeNum === 1005) {
        myRankVal.textContent = '待授权/上线';
        rankListEl.innerHTML = '<div class="rank-empty">🏆 全服榜单需要「用户头像和昵称」权限。<br/>• 预览模式下暂未开放云端榜单，上线后自动生效。<br/>• 若已上线，请允许头像昵称授权后点击「刷新」重试。</div>';
        return;
      }
      if (codeNum === 2002 && tries < 3) {
        setTimeout(function () {
          if (rankModal.classList.contains('open') && activeRankTab === period) {
            loadLeaderboard(true, tries + 1);
          }
        }, 500 * Math.pow(2, tries));
        return;
      }
      myRankVal.textContent = '读取失败';
      var diag = (errInfo.code !== '' ? ('code=' + errInfo.code + ' · ') : '') + errInfo.msg + (lastSubmitDiag ? (' | ' + lastSubmitDiag) : '');
      rankListEl.innerHTML = '<div class="rank-empty">榜单加载失败，请点「刷新」重试<div style="margin-top:8px;font-size:10.5px;color:#94a3b8;word-break:break-all;">诊断：' + escRankHtml(diag) + '</div></div>';
    });
  }

  function openRankModal() {
    resultModal.classList.remove('open');
    if (followModal) followModal.classList.remove('open');
    rankModal.classList.add('open');
    var bestToUpload = Math.round(Math.max(localBestCm, state.lengthCm || 0) * 10);
    if (bestToUpload >= 10) {
      submitCloudScore(bestToUpload).then(function () {
        loadLeaderboard(true, 0);
      });
    } else {
      loadLeaderboard(false, 0);
    }
  }

  function triggerRewardAuthor(allowRevive) {
    var canRevive = Boolean(allowRevive) && state.phase === 'snapped' && !state.reviveUsed;
    var mt = getMiniTool();
    if (mt && typeof mt.rewardAuthor === 'function') {
      try {
        var ret = mt.rewardAuthor();
        if (ret && typeof ret.then === 'function') {
          ret.then(function () {
            if (canRevive) reviveCurrentRun('赞赏');
            else showToast('❤️ 感谢赞赏支持，祝你刀刀不断皮！');
          }).catch(function () {
            showToast('❤️ 谢谢你的喜欢~');
          });
        } else if (canRevive) {
          reviveCurrentRun('赞赏');
        }
        return;
      } catch (_) {
        showToast('❤️ 赞赏面板暂未调起，请稍后再试');
        return;
      }
    }
    showToast('❤️ 请在小红书 App 小工具内打开即可赞赏作者~');
  }

  function triggerCommentShare() {
    var cm = (Math.round(Math.max(state.lengthCm || 0, localBestCm || 0) * 10) / 10).toFixed(1);
    var text = '我在【削苹果不断皮】一刀削出了 ' + cm + ' cm 不断皮苹果皮（' + getComparison(Number(cm)) + '），完整削完 ' + state.applesDone + ' 颗！有人能超过我吗？🍎🔪';
    var mt = getMiniTool();
    if (mt && typeof mt.interactionOpenApi === 'function') {
      try {
        Promise.resolve(mt.interactionOpenApi({
          payload: {
            action: 'post_comment',
            content: text
          },
          saveToAlbum: false
        })).then(function () {
          showToast('💬 已拉起评论并填入战绩，去评论区炫耀一下吧！');
        }).catch(function () {
          showToast('💬 评论框未打开，已为你准备战绩文案');
        });
        return;
      } catch (_) {}
    }
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(text).then(function () {
        showToast('💬 战绩文案已复制，请在小红书评论区粘贴炫耀！');
      }).catch(function () {
        showToast('💬 请在小红书 App 内打开一键发评论炫耀战绩！');
      });
    } else {
      showToast('💬 请在小红书 App 内打开一键发评论炫耀战绩！');
    }
  }

  btnResetQuick.addEventListener('click', resetGame);
  btnPlayAgain.addEventListener('click', resetGame);
  btnRank.addEventListener('click', openRankModal);
  btnModalRank.addEventListener('click', openRankModal);
  btnRankClose.addEventListener('click', function () { rankModal.classList.remove('open'); });
  btnRefreshRank.addEventListener('click', function () { loadLeaderboard(true, 0); });
  btnReward.addEventListener('click', function () { triggerRewardAuthor(false); });
  btnModalReward.addEventListener('click', function () { triggerRewardAuthor(true); });
  btnComment.addEventListener('click', triggerCommentShare);

  var followModal = document.getElementById('followModal');
  var btnFollow = document.getElementById('btnFollow');
  var btnModalFollow = document.getElementById('btnModalFollow');
  var btnFollowClose = document.getElementById('btnFollowClose');
  var followReviveRow = document.getElementById('followReviveRow');
  var btnFollowRevive = document.getElementById('btnFollowRevive');
  var followModalBlurAt = 0;
  var followModalFromSettlement = false;

  function openFollowModal(fromSettlement) {
    followModalFromSettlement = Boolean(fromSettlement);
    followModalBlurAt = 0;
    if (followReviveRow) {
      var showRev = followModalFromSettlement && state.phase === 'snapped' && !state.reviveUsed;
      followReviveRow.style.display = showRev ? 'flex' : 'none';
    }
    if (followModal) followModal.classList.add('open');
  }
  function closeFollowModal() {
    followModalBlurAt = 0;
    followModalFromSettlement = false;
    if (followModal) followModal.classList.remove('open');
  }

  function handleFollowLeave() {
    if (followModal && followModal.classList.contains('open') && !followModalBlurAt) {
      followModalBlurAt = Date.now();
    }
  }
  function handleFollowReturn() {
    if (!followModal || !followModal.classList.contains('open') || !followModalBlurAt) return;
    var awayMs = Date.now() - followModalBlurAt;
    followModalBlurAt = 0;
    if (awayMs < 280) return;
    if (followModalFromSettlement && state.phase === 'snapped' && !state.reviveUsed) {
      reviveCurrentRun('关注');
    } else {
      closeFollowModal();
      showToast('❤️ 感谢支持！祝你刀刀不断皮~');
    }
  }
  window.addEventListener('blur', handleFollowLeave);
  window.addEventListener('focus', handleFollowReturn);
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) handleFollowLeave();
    else handleFollowReturn();
  });

  if (btnFollow) btnFollow.addEventListener('click', function () { openFollowModal(false); });
  if (btnModalFollow) btnModalFollow.addEventListener('click', function () { openFollowModal(true); });
  if (btnFollowClose) btnFollowClose.addEventListener('click', closeFollowModal);
  if (btnFollowRevive) btnFollowRevive.addEventListener('click', function () { reviveCurrentRun('关注'); });
  if (followModal) {
    followModal.addEventListener('click', function (e) {
      if (e.target === followModal) closeFollowModal();
    });
  }

  // First-open gentle welcome follow card (once per day per user, dismissible anytime)
  (function scheduleFirstOpenFollowCard() {
    var todayKey = (function () {
      var d = new Date();
      return d.getFullYear() + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0');
    })();
    var seenDay = '';
    try { seenDay = localStorage.getItem('apple_peel_welcome_follow_day') || ''; } catch (_) {}
    if (seenDay === todayKey) return;
    try { localStorage.setItem('apple_peel_welcome_follow_day', todayKey); } catch (_) {}
    setTimeout(function () {
      if (state.phase === 'ready' && (!rankModal || !rankModal.classList.contains('open')) && (!resultModal || !resultModal.classList.contains('open'))) {
        openFollowModal(false);
      }
    }, 450);
  })();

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
    state.appleSeed = Math.floor(Math.random() * 1e9);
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
