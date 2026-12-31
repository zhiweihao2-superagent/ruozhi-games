/**
 * 2027 冲天炮 · 别放歪了！
 * 电影级精细画面版：
 * - 程序化混凝土/砖墙离屏材质 + 三段式高度建筑群（烟火老城 -> 霓虹商圈 -> 云端天际塔）
 * - 精细阳台/窗帘/人物剪影/多层丝绸宫灯/动态 LED 跨年幕墙/湿润石板地面镜面倒影
 * - 电影级多段弯曲拖尾烟花（锦冠金柳、双环牡丹、千轮菊花、二次裂变棕榈弹）+ 实时环境反光
 * - 主角级 3D 质感红金祥云冲天炮 + 黄铜精密齿轮摆钟发射台
 */
(function (global) {
  'use strict';

  // 兼容旧版 iOS WKWebView / Android WebView（小红书 App 内可能无原生 ctx.roundRect）
  if (typeof CanvasRenderingContext2D !== 'undefined' && !CanvasRenderingContext2D.prototype.roundRect) {
    CanvasRenderingContext2D.prototype.roundRect = function (x, y, w, h, radii) {
      var r = Array.isArray(radii) ? Number(radii[0] || 0) : Number(radii || 0);
      if (w < 2 * r) r = w / 2;
      if (h < 2 * r) r = h / 2;
      if (r < 0) r = 0;
      this.moveTo(x + r, y);
      this.arcTo(x + w, y, x + w, y + h, r);
      this.arcTo(x + w, y + h, x, y + h, r);
      this.arcTo(x, y + h, x, y, r);
      this.arcTo(x, y, x + w, y, r);
      this.closePath();
      return this;
    };
  }

  const WORLD_W = 400;
  const WALL_W = 78;                   // 更有建筑纵深感的左右楼体
  const SHAFT_LEFT = WALL_W;           // 78
  const SHAFT_RIGHT = WORLD_W - WALL_W; // 322
  const SHAFT_CENTER = WORLD_W / 2;    // 200
  const ROCKET_RADIUS = 10;
  const FLOOR_H = 66;
  const MAX_FLOOR_CAP = 2027;
  const MAX_ANGLE_DEG = 18;
  const RELAY_STEP = 25;
  const STORAGE_KEY = 'ruozhi_newyear_rocket_2027_v1';

  const MILESTONE_BANNERS = {
    10: '告别 2026 · 烦恼清零',
    20: '2027 暴富预警',
    30: '新的一年 · 绝不加班',
    40: '桃花朵朵 · 甜度超标',
    50: '半百大关 · 好运连连',
    66: '六六大顺 · 逢考必过',
    80: '平步青云 · 直线起飞',
    100: '★ 2027 黄金百层线 · 一飞冲天 ★',
    150: '冲破云海 · 俯瞰烟火',
    200: '200 层神迹 · 直通天庭',
    300: '大气平流层 · 人体激光仪',
    500: '500 层传说 · 物理外挂',
    1000: '千层星河 · 2027 欧皇之王',
    2027: '★ 2027 终极巅峰 · 万事胜意 ★',
  };

  const FW_PALETTES = [
    { core: '#fffbeb', mid: '#fde047', outer: '#f59e0b', glow: 'rgba(251, 191, 36, 0.36)' }, // 锦冠鎏金
    { core: '#fff1f2', mid: '#fb7185', outer: '#e11d48', glow: 'rgba(244, 63, 94, 0.34)' },  // 跨年绛红
    { core: '#fefce8', mid: '#facc15', outer: '#ef4444', glow: 'rgba(239, 68, 68, 0.34)' },  // 红金牡丹
    { core: '#f0f9ff', mid: '#7dd3fc', outer: '#3b82f6', glow: 'rgba(56, 189, 248, 0.32)' }, // 冰蓝星河
    { core: '#faf5ff', mid: '#d8b4fe', outer: '#ec4899', glow: 'rgba(217, 70, 239, 0.32)' }, // 紫粉流霞
    { core: '#ecfdf5', mid: '#6ee7b7', outer: '#10b981', glow: 'rgba(16, 185, 129, 0.30)' }, // 翡翠流光
  ];

  const EXPLOSION_BLESSINGS = [
    '2027 新年快乐 · 万事胜意',
    '岁岁常欢愉 · 年年皆胜意',
    '一飞冲天 · 前程似锦',
    '所求皆如愿 · 所行化坦途',
    '2027 平安喜乐 · 暴富暴美',
    '烟火向星辰 · 所愿皆成真',
    '新岁启封 · 好运连连',
    '扶摇直上 · 顺风顺水',
  ];

  function hash2D(a, b) {
    const n = Math.sin(a * 127.1 + b * 311.7) * 43758.5453123;
    return n - Math.floor(n);
  }

  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function lerpColor(c1, c2, t) {
    const k = clamp(t, 0, 1);
    return [
      Math.round(lerp(c1[0], c2[0], k)),
      Math.round(lerp(c1[1], c2[1], k)),
      Math.round(lerp(c1[2], c2[2], k)),
    ];
  }

  function rgbStr(c, a = 1) {
    return a < 1 ? `rgba(${c[0]},${c[1]},${c[2]},${a})` : `rgb(${c[0]},${c[1]},${c[2]})`;
  }

  function getFortune(floor, angleDeg) {
    if (floor >= 2027) {
      return {
        tier: 3,
        badge: '终极神迹',
        title: '直达 2027 · 宇宙级垂直',
        poem: '一发干穿 2027 层，连地球自转都得给你让道！',
        blessing: '2027 欧皇满格，所求皆如愿，所行化坦途。',
        fireworkName: '2027 穹顶黄金巨型礼花',
      };
    }
    if (floor >= 250) {
      return {
        tier: 3,
        badge: 'SSR 激光仪',
        title: '人体激光仪 · 直通天庭',
        poem: `偏角仅 ${angleDeg.toFixed(2)}°，肉眼精度堪比航天陀螺仪。`,
        blessing: '2027 扶摇直上九万里，事业财运双双起飞！',
        fireworkName: '鎏金锦冠连环礼花',
      };
    }
    if (floor >= 100) {
      return {
        tier: 2,
        badge: '破百大吉',
        title: '一飞冲天 · 破百大吉',
        poem: `精准拿捏 ${angleDeg.toFixed(2)}°，稳稳冲破 2027 黄金百层线！`,
        blessing: '2027 直线起飞，告别内耗，万事胜意！',
        fireworkName: '赤金牡丹双环礼花',
      };
    }
    if (floor >= 50) {
      return {
        tier: 2,
        badge: '上上签',
        title: '平步青云 · 十里烟花',
        poem: `前半程笔直如箭，终在 ${floor} 层高空绚丽绽放。`,
        blessing: '2027 逢考必过，暴富预警，好运接踵而来！',
        fireworkName: '跨年霓虹菊花弹',
      };
    }
    if (floor >= 18) {
      return {
        tier: 1,
        badge: '中吉签',
        title: '稳步高升 · 小有烟火',
        poem: `就差那么一丢丢垂直！在 ${floor} 层敲开了邻居家的窗。`,
        blessing: '2027 稳扎稳打，烦恼退散，平安喜乐！',
        fireworkName: '喜庆三响红炮',
      };
    }
    return {
      tier: 0,
      badge: '接地气签',
      title: '歪打正着 · 贴地呲花',
      poem: `偏角 ${angleDeg.toFixed(2)}°，刚起飞就给 ${Math.max(1, floor)} 楼拜了个早年。`,
      blessing: '2027 脚踏实地，闷声发大财，开心最重要！',
      fireworkName: '胡同口迷你呲花',
    };
  }

  function calcBeatPercent(floor) {
    if (floor >= 2027) return 99.99;
    if (floor >= 500) return 99.8;
    if (floor >= 250) return 99.2;
    if (floor >= 150) return 97.6;
    if (floor >= 100) return 94.5;
    if (floor >= 60) return 84.0;
    if (floor >= 35) return 66.5;
    if (floor >= 18) return 42.0;
    if (floor >= 8) return 19.5;
    return 6.2;
  }

  class NewYearRocketGame {
    constructor(canvas, uiCallbacks) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.ui = uiCallbacks || {};
      this.audio = new global.RocketAudio();

      this.mode = 'classic';
      this.state = 'aim';
      this.dpr = Math.min(global.devicePixelRatio || 1, 2.5);
      this.viewW = WORLD_W;
      this.viewH = 740;
      this.scale = 1;
      this.stats = this._loadStats();

      // 摆钟状态
      this.pendulumPhase = 0;
      this.pendulumSpeed = 2.66;
      this.angleDeg = 0;
      this.prevAngleSign = 0;
      this.relayCount = 0;
      this.nextRelayFloor = RELAY_STEP;
      this.shaftShrink = 0;

      // 冲天炮状态
      this.rocket = {
        x: SHAFT_CENTER,
        y: 52,
        angleRad: 0,
        angleDeg: 0,
        speed: 0,
        floor: 0,
        lastFloorPassed: 0,
        trail: [],
      };

      this.cameraY = 0;
      this.shakeTime = 0;
      this.shakeIntensity = 0;
      this.flashAlpha = 0;
      this.flashColor = '#ffdfa0';
      this.slowMo = 1;
      this.impactSide = 0;
      this.scorchMark = null;
      this.explodeTimer = 0;
      this.resultShown = false;
      this.explosionBlessing = null;
      this.reviveUsed = false;
      this.goldenSkin = this._loadGoldenSkin();

      // 前景粒子池
      this.smoke = [];
      this.sparks = [];
      this.fireworks = [];
      this.confetti = [];
      this.floatingTexts = [];

      // 背景电影级连续跨年烟花秀
      this.bgShells = [];
      this.bgSparks = [];
      this.bgGlows = [];
      this.bgSpawnTimer = 0.2;

      // 环境氛围（星空、云海、天际线、冬夜微尘/雪粒、地面红纸屑）
      this.stars = [];
      this.clouds = [];
      this.skylineFar = [];
      this.skylineNear = [];
      this.motes = [];
      this.groundScraps = [];

      // 预渲染高精离屏材质（砖石微纹理 + 柔光烟雾）
      this.wallTex = this._createWallTexture();
      this.smokeTex = this._createSmokeTexture();

      this._initEnvironment();
      this._resize();
      this._bindEvents();

      // 开局即放两发错落有致的跨年礼花
      this._spawnBgShell(136, 0.28);
      this._spawnBgShell(266, 0.42);

      this.lastTs = performance.now();
      this._loop = this._loop.bind(this);
      requestAnimationFrame(this._loop);
    }

    /** 预渲染细腻的建筑混凝土/外墙瓷砖微颗粒贴图 */
    _createWallTexture() {
      const c = document.createElement('canvas');
      c.width = 96;
      c.height = 96;
      const g = c.getContext('2d');
      g.clearRect(0, 0, 96, 96);
      // 细密外墙砖缝
      g.strokeStyle = 'rgba(0, 0, 0, 0.22)';
      g.lineWidth = 1;
      for (let y = 0; y < 96; y += 12) {
        g.beginPath();
        g.moveTo(0, y + 0.5);
        g.lineTo(96, y + 0.5);
        g.stroke();
        const offset = (y / 12) % 2 === 0 ? 0 : 12;
        for (let x = offset; x < 96; x += 24) {
          g.beginPath();
          g.moveTo(x + 0.5, y);
          g.lineTo(x + 0.5, y + 12);
          g.stroke();
        }
      }
      // 细腻表面颗粒与风化斑点
      for (let i = 0; i < 420; i++) {
        const x = hash2D(i, 301) * 96;
        const y = hash2D(i, 302) * 96;
        const bright = hash2D(i, 303) > 0.5;
        g.fillStyle = bright ? 'rgba(255,255,255,0.035)' : 'rgba(0,0,0,0.06)';
        g.fillRect(x, y, 2, 2);
      }
      return c;
    }

    /** 预渲染柔和体积感云烟贴图 */
    _createSmokeTexture() {
      const c = document.createElement('canvas');
      c.width = 64;
      c.height = 64;
      const g = c.getContext('2d');
      const puffs = [
        [32, 32, 28, 0.55],
        [24, 28, 18, 0.42],
        [40, 30, 17, 0.4],
        [31, 38, 19, 0.38],
      ];
      for (const [x, y, r, a] of puffs) {
        const gr = g.createRadialGradient(x, y, 2, x, y, r);
        gr.addColorStop(0, `rgba(255,255,255,${a})`);
        gr.addColorStop(0.55, `rgba(220,225,240,${a * 0.42})`);
        gr.addColorStop(1, 'rgba(200,210,230,0)');
        g.fillStyle = gr;
        g.beginPath();
        g.arc(x, y, r, 0, Math.PI * 2);
        g.fill();
      }
      return c;
    }

    _loadStats() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const p = JSON.parse(raw);
          return {
            bestFloor: p.bestFloor || 0,
            bestAngle: p.bestAngle != null ? p.bestAngle : null,
            launches: p.launches || 0,
          };
        }
      } catch (_) {}
      return { bestFloor: 0, bestAngle: null, launches: 0 };
    }

    _saveStats() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.stats));
      } catch (_) {}
    }

    _initEnvironment() {
      // 双层视差远景天际线（远层高耸CBD + 近层暖光楼宇）
      let sx = 44;
      let idx = 0;
      while (sx < WORLD_W - 44) {
        const w = 24 + Math.floor(hash2D(sx, 1) * 30);
        const h = 110 + Math.floor(hash2D(sx, 2) * 165);
        const spire = hash2D(sx, 3) > 0.65;
        const neonText = idx === 2 ? '2027' : (idx === 5 ? '新年快乐' : null);
        this.skylineFar.push({ x: sx, w, h, seed: sx, spire, neonText });
        sx += w - 5;
        idx++;
      }

      sx = 50;
      while (sx < WORLD_W - 50) {
        const w = 20 + Math.floor(hash2D(sx, 11) * 28);
        const h = 55 + Math.floor(hash2D(sx, 12) * 105);
        this.skylineNear.push({ x: sx, w, h, seed: sx + 77 });
        sx += w - 4;
      }

      // 璀璨星空
      for (let i = 0; i < 140; i++) {
        this.stars.push({
          x: hash2D(i, 11) * WORLD_W,
          y: hash2D(i, 12) * 920,
          r: 0.5 + hash2D(i, 13) * 1.5,
          phase: hash2D(i, 14) * Math.PI * 2,
          tint: hash2D(i, 15) > 0.7 ? '#ffe8b6' : (hash2D(i, 16) > 0.5 ? '#c6dcff' : '#ffffff'),
        });
      }

      // 柔和夜空流云
      for (let i = 0; i < 18; i++) {
        this.clouds.push({
          x: hash2D(i, 21) * WORLD_W,
          y: 55 * FLOOR_H + hash2D(i, 22) * (180 * FLOOR_H),
          w: 115 + hash2D(i, 23) * 145,
          h: 22 + hash2D(i, 24) * 26,
          speed: (hash2D(i, 25) - 0.5) * 14,
          alpha: 0.08 + hash2D(i, 26) * 0.13,
        });
      }

      // 冬夜空气中漂浮的细小金红烟火余烬/微光尘埃
      for (let i = 0; i < 36; i++) {
        this.motes.push({
          x: SHAFT_LEFT + hash2D(i, 51) * (SHAFT_RIGHT - SHAFT_LEFT),
          y: hash2D(i, 52) * 900,
          r: 0.8 + hash2D(i, 53) * 1.5,
          vy: -8 - hash2D(i, 54) * 16,
          phase: hash2D(i, 55) * Math.PI * 2,
          warm: hash2D(i, 56) > 0.35,
        });
      }

      // 地面喜庆红鞭炮碎纸屑
      for (let i = 0; i < 55; i++) {
        this.groundScraps.push({
          x: SHAFT_LEFT + 6 + hash2D(i, 91) * (SHAFT_RIGHT - SHAFT_LEFT - 12),
          dy: 5 + hash2D(i, 92) * 62,
          w: 2.5 + hash2D(i, 93) * 4.5,
          h: 1.5 + hash2D(i, 94) * 2.5,
          rot: hash2D(i, 95) * Math.PI,
          col: hash2D(i, 96) > 0.22 ? '#dc2626' : '#f59e0b',
        });
      }
    }

    _resize() {
      const parent = this.canvas.parentElement;
      const rect = parent ? parent.getBoundingClientRect() : { width: 0, height: 0 };
      const rawW = rect.width > 10 ? rect.width : (global.innerWidth || 390);
      const rawH = rect.height > 10 ? rect.height : (global.innerHeight || 740);
      this._lastCw = Math.round(rawW);
      this._lastCh = Math.round(rawH);
      this.dpr = Math.min(global.devicePixelRatio || 1, 2.5);
      const cw = Math.max(280, rawW);
      const ch = Math.max(420, rawH);
      this.canvas.width = Math.round(cw * this.dpr);
      this.canvas.height = Math.round(ch * this.dpr);
      this.scale = cw / WORLD_W;
      this.viewW = WORLD_W;
      this.viewH = ch / this.scale;
    }

    _bindEvents() {
      global.addEventListener('resize', () => this._resize());
      this.canvas.addEventListener('pointerdown', (e) => {
        if (e.target && e.target.closest('button, .modal-card, .mode-tabs')) return;
        this.handleTap();
      });
      global.addEventListener('keydown', (e) => {
        if ((e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'Enter') && (this.state === 'aim' || this.state === 'relay_aim')) {
          e.preventDefault();
          this.handleTap();
        }
      });
    }

    setMode(mode) {
      if (this.mode !== mode) {
        this.mode = mode;
        this.reset();
      }
    }

    setMuted(muted) {
      this.audio.setMuted(muted);
    }

    reset() {
      this.audio.stopFlightLoop();
      this.audio.stopScrape();
      this.state = 'aim';
      this.pendulumPhase = (Math.random() - 0.5) * Math.PI * 0.9;
      this.pendulumSpeed = this.mode === 'classic' ? 2.68 : 2.52;
      this.angleDeg = Math.sin(this.pendulumPhase) * MAX_ANGLE_DEG;
      this.prevAngleSign = Math.sign(this.angleDeg);
      this.relayCount = 0;
      this.nextRelayFloor = RELAY_STEP;
      this.shaftShrink = 0;

      this.rocket = {
        x: SHAFT_CENTER,
        y: 52,
        angleRad: 0,
        angleDeg: 0,
        speed: 0,
        floor: 0,
        lastFloorPassed: 0,
        trail: [],
      };

      this.cameraY = 0;
      this.shakeTime = 0;
      this.shakeIntensity = 0;
      this.flashAlpha = 0;
      this.slowMo = 1;
      this.impactSide = 0;
      this.scorchMark = null;
      this.explodeTimer = 0;
      this.resultShown = false;
      this.explosionBlessing = null;
      this.reviveUsed = false;
      this.revivesUsed = 0;

      this.smoke.length = 0;
      this.sparks.length = 0;
      this.fireworks.length = 0;
      this.confetti.length = 0;
      this.floatingTexts.length = 0;

      if (this.ui.onReset) this.ui.onReset(this.stats);
      if (this.ui.onHudUpdate) {
        this.ui.onHudUpdate({ floor: 0, angleDeg: null, bestFloor: this.stats.bestFloor, state: this.state });
      }
    }

    _loadGoldenSkin() {
      try {
        return localStorage.getItem(STORAGE_KEY + '_gold') === '1';
      } catch (_) {
        return false;
      }
    }

    unlockGoldenSkin() {
      this.goldenSkin = true;
      try {
        localStorage.setItem(STORAGE_KEY + '_gold', '1');
      } catch (_) {}
    }

    setGoldenSkin(enabled) {
      this.goldenSkin = Boolean(enabled);
      try {
        if (this.goldenSkin) localStorage.setItem(STORAGE_KEY + '_gold', '1');
        else localStorage.removeItem(STORAGE_KEY + '_gold');
      } catch (_) {}
    }

    /** B站一键三连尊享：满屏金龙彩蛋大烟花 */
    triggerTripleFireworkShow() {
      var baseY = Math.max(260, (this.rocket ? this.rocket.y : 0) + 120);
      this.flashAlpha = 0.42;
      this.flashColor = '#fb7299';
      for (var i = 0; i < 4; i++) {
        var ox = SHAFT_CENTER + (i - 1.5) * 90;
        var oy = baseY + (i % 2) * 85;
        this._spawnConfetti(ox, oy, 28);
      }
      this._spawnFloatingText(
        SHAFT_CENTER,
        baseY + 40,
        '🐉 三连尊享 · 2027 金龙彩蛋大烟花！',
        '#fde047',
        18
      );
      try { this.audio.playRelayRing(); } catch (_) {}
    }

    /** B站关注/一键三连触发的「扶正再冲」续命（支持 1 次/2 次） */
    reviveCurrentRun(viaLabel, maxRevives) {
      var cap = typeof maxRevives === 'number' ? maxRevives : 1;
      if (this.revivesUsed >= cap || (this.state !== 'exploding' && this.state !== 'result')) return false;
      this.revivesUsed += 1;
      this.reviveUsed = this.revivesUsed >= cap;
      this.state = 'relay_aim';
      this.explosionBlessing = null;
      this.scorchMark = null;
      this.resultShown = false;
      this.explodeTimer = 0;
      this.slowMo = 1;

      // 将冲天炮拉回走廊正中，保留当前已冲破的楼层高度
      this.rocket.x = SHAFT_CENTER;
      this.rocket.y = Math.max(FLOOR_H, this.rocket.floor * FLOOR_H);
      this.rocket.speed = Math.max(880, this.rocket.speed);
      this.rocket.trail = [{ x: this.rocket.x, y: this.rocket.y }];
      this.pendulumPhase = Math.random() > 0.5 ? 0.42 : -0.42;

      this.flashAlpha = 0.35;
      this.flashColor = '#fde047';
      this._spawnConfetti(SHAFT_CENTER, this.rocket.y + 20, 42);
      this._spawnFloatingText(
        SHAFT_CENTER,
        this.rocket.y + 76,
        `🧧 ${viaLabel || '福气'}扶正成功 · 点击继续冲！`,
        '#fef08a',
        17
      );
      this.audio.playRelayRing();

      if (this.ui.onHudUpdate) {
        this.ui.onHudUpdate({
          floor: this.rocket.floor,
          angleDeg: this.rocket.angleDeg,
          bestFloor: this.stats.bestFloor,
          state: this.state,
        });
      }
      return true;
    }

    handleTap() {
      this.audio.init();
      if (this.state === 'aim') this._launchFromGround();
      else if (this.state === 'relay_aim') this._launchFromRelay();
    }

    /** 发射背景跨年礼花弹 */
    _spawnBgShell(forcedX, heightRatio) {
      const x = forcedX != null ? forcedX : (SHAFT_LEFT + 28 + Math.random() * (SHAFT_RIGHT - SHAFT_LEFT - 56));
      const targetY = this.viewH * (heightRatio != null ? heightRatio : (0.14 + Math.random() * 0.42));
      const pal = FW_PALETTES[Math.floor(Math.random() * FW_PALETTES.length)];
      const style = Math.floor(Math.random() * 4); // 0=双环牡丹, 1=锦冠金柳, 2=千轮菊花, 3=二次裂变彩星
      this.bgShells.push({
        x,
        y: this.viewH * 0.86,
        vx: (Math.random() - 0.5) * 26,
        vy: -(310 + Math.random() * 145),
        targetY,
        pal,
        style,
        scale: 0.78 + Math.random() * 0.52,
        hist: [],
      });
    }

    _burstBgShell(shell) {
      const { x, y, pal, style, scale } = shell;
      this.bgGlows.push({ x, y, r: 95 * scale, color: pal.glow, alpha: 0.9 });

      const count = style === 0 ? 54 : (style === 1 ? 40 : 46);
      const baseSpd = (style === 1 ? 82 : 108) * scale;

      for (let i = 0; i < count; i++) {
        const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.12;
        const isInner = style === 0 && i % 2 === 0;
        const spd = baseSpd * (isInner ? 0.52 : (0.78 + Math.random() * 0.36));
        this.bgSparks.push({
          x,
          y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          drag: style === 1 ? 0.952 : 0.966,
          gravity: style === 1 ? 92 : 52,
          pal,
          isInner,
          size: (style === 1 ? 2.1 : 2.3) * scale,
          life: (style === 1 ? 1.85 : 1.25) + Math.random() * 0.45,
          maxLife: style === 1 ? 2.3 : 1.7,
          strobe: style === 1 || style === 3 || Math.random() > 0.65,
          hist: [{ x, y }],
          splitAt: style === 3 && i % 5 === 0 ? 0.45 : -1,
        });
      }

      const volScale = this.state === 'flying' ? 0.38 : 0.75;
      this.audio.playDistantFirework(scale * volScale);
    }

    _launchFromGround() {
      const lockedDeg = Math.round(this.angleDeg * 100) / 100;
      this.rocket.angleDeg = lockedDeg;
      this.rocket.angleRad = (lockedDeg * Math.PI) / 180;
      this.rocket.speed = 460;
      this.rocket.trail = [{ x: this.rocket.x, y: this.rocket.y }];
      this.state = 'flying';

      this.shakeTime = 0.24;
      this.shakeIntensity = 4.8;
      this.flashAlpha = 0.32;
      this.flashColor = '#ffd580';

      for (let i = 0; i < 46; i++) {
        const ang = Math.PI * 0.5 + (Math.random() - 0.5) * 1.4;
        const spd = 80 + Math.random() * 265;
        this.sparks.push({
          x: this.rocket.x + (Math.random() - 0.5) * 10,
          y: Math.max(12, this.rocket.y - 20),
          vx: Math.cos(ang) * spd * (Math.random() > 0.5 ? 1 : -1) * 0.8 + (Math.random() - 0.5) * 100,
          vy: -Math.abs(Math.sin(ang) * spd) * 0.35 + Math.random() * 75,
          life: 0.38 + Math.random() * 0.48,
          maxLife: 0.86,
          size: 1.5 + Math.random() * 2.5,
          color: Math.random() > 0.35 ? '#fef08a' : '#fb923c',
        });
      }
      for (let i = 0; i < 20; i++) {
        this.smoke.push({
          x: this.rocket.x + (Math.random() - 0.5) * 28,
          y: 16 + Math.random() * 20,
          vx: (Math.random() - 0.5) * 62,
          vy: 16 + Math.random() * 42,
          r: 16 + Math.random() * 18,
          grow: 28 + Math.random() * 20,
          alpha: 0.42 + Math.random() * 0.22,
          life: 1.0 + Math.random() * 0.85,
          maxLife: 1.85,
          warm: 0.9,
          rot: Math.random() * Math.PI * 2,
        });
      }

      const absDeg = Math.abs(lockedDeg);
      let praise = `偏角 ${absDeg.toFixed(2)}°`, col = '#fde68a';
      if (absDeg <= 0.25) { praise = `神级垂直！${absDeg.toFixed(2)}°`; col = '#fef08a'; }
      else if (absDeg <= 0.8) { praise = `极准！${absDeg.toFixed(2)}°`; col = '#fbbf24'; }
      else if (absDeg <= 2.2) { praise = `还行 · ${absDeg.toFixed(2)}°`; col = '#fed7aa'; }
      else { praise = `歪啦！${absDeg.toFixed(2)}°`; col = '#fca5a5'; }
      this._spawnFloatingText(this.rocket.x, this.rocket.y + 78, praise, col, 18);

      this.audio.playLaunch();
      if (this.ui.onLaunch) this.ui.onLaunch(lockedDeg);
      if (this.ui.onHudUpdate) {
        this.ui.onHudUpdate({ floor: 0, angleDeg: lockedDeg, bestFloor: this.stats.bestFloor, state: this.state });
      }
    }

    _launchFromRelay() {
      const lockedDeg = Math.round(this.angleDeg * 100) / 100;
      this.rocket.angleDeg = lockedDeg;
      this.rocket.angleRad = (lockedDeg * Math.PI) / 180;
      this.rocket.speed = Math.max(this.rocket.speed, 950);
      this.state = 'flying';
      this.slowMo = 1;
      this.relayCount++;
      this.nextRelayFloor += RELAY_STEP;
      this.shaftShrink = Math.min(22, this.relayCount * 3.0);

      this.shakeTime = 0.16;
      this.shakeIntensity = 3.5;
      this.flashAlpha = 0.24;
      this.flashColor = '#fde047';

      this._spawnFloatingText(this.rocket.x, this.rocket.y + 62, `稳姿成功！${Math.abs(lockedDeg).toFixed(2)}°`, '#fde047', 17);
      this.audio.playLaunch();
    }

    _spawnFloatingText(x, y, text, color, size = 16) {
      this.floatingTexts.push({ x, y, text, color, size, life: 1.25, maxLife: 1.25, vy: 58 });
    }

    _spawnConfetti(x, y, count) {
      const colors = ['#ef4444', '#facc15', '#fb923c', '#fde047', '#f43f5e', '#ffffff'];
      for (let i = 0; i < count; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = 80 + Math.random() * 240;
        this.confetti.push({
          x, y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd + 120,
          w: 5 + Math.random() * 5, h: 3 + Math.random() * 3,
          rot: Math.random() * Math.PI * 2, vrot: (Math.random() - 0.5) * 12,
          color: colors[Math.floor(Math.random() * colors.length)],
          life: 1.6 + Math.random() * 1.2, maxLife: 2.8,
        });
      }
    }

    _triggerImpact(side) {
      this.state = 'exploding';
      this.slowMo = 1;
      this.impactSide = side;
      this.explodeTimer = 0;
      this.resultShown = false;

      const finalFloor = Math.max(1, Math.min(MAX_FLOOR_CAP, Math.floor(this.rocket.y / FLOOR_H)));
      this.rocket.floor = finalFloor;
      const absDeg = Math.abs(this.rocket.angleDeg);
      const fortune = getFortune(finalFloor, absDeg);

      this.stats.launches += 1;
      const isNewRecord = finalFloor > this.stats.bestFloor;
      if (isNewRecord) this.stats.bestFloor = finalFloor;
      if (this.stats.bestAngle === null || absDeg < this.stats.bestAngle) this.stats.bestAngle = absDeg;
      this._saveStats();

      if (side !== 0) {
        this.scorchMark = {
          x: side < 0 ? SHAFT_LEFT + this.shaftShrink : SHAFT_RIGHT - this.shaftShrink,
          y: this.rocket.y,
          side,
          r: 22 + fortune.tier * 9,
        };
      }

      this.shakeTime = 0.45 + fortune.tier * 0.14;
      this.shakeIntensity = 6.5 + fortune.tier * 3.5;
      this.flashAlpha = 0.52 + fortune.tier * 0.14;
      this.flashColor = fortune.tier >= 2 ? '#ffe9a8' : '#ffa466';

      this.audio.playFireworkExplosion(fortune.tier);
      this._spawnFireworkBurst(this.rocket.x, this.rocket.y, fortune.tier);

      if (fortune.tier >= 2) {
        setTimeout(() => {
          if (this.state === 'exploding' || this.state === 'result') {
            this._spawnFireworkBurst(
              clamp(this.rocket.x + (Math.random() - 0.5) * 90, SHAFT_LEFT + 28, SHAFT_RIGHT - 28),
              this.rocket.y + 44 + Math.random() * 60,
              fortune.tier - 1
            );
            this.audio.playFireworkExplosion(Math.max(0, fortune.tier - 1));
          }
        }, 320);
      }
      if (fortune.tier >= 3) {
        this._spawnConfetti(this.rocket.x, this.rocket.y + 20, 72);
        setTimeout(() => {
          if (this.state === 'exploding' || this.state === 'result') {
            this._spawnFireworkBurst(SHAFT_CENTER, this.rocket.y + 100, 3);
            this.audio.playFireworkExplosion(2);
          }
        }, 620);
      }

      const impactSub = side === 0
        ? '★ 直达 2027 巅峰神迹 · 2027 层 ★'
        : `冲破 ${finalFloor} 层 · 偏角 ${absDeg.toFixed(2)}°`;
      const blessingText = finalFloor >= 2027
        ? '2027 扶摇直上 · 万事胜意'
        : EXPLOSION_BLESSINGS[(finalFloor + this.stats.launches) % EXPLOSION_BLESSINGS.length];
      this.explosionBlessing = {
        text: blessingText,
        sub: impactSub,
        x: SHAFT_CENTER,
        y: this.rocket.y + 32,
        age: 0,
        tier: fortune.tier,
      };

      this._pendingResult = {
        floor: finalFloor,
        angleDeg: absDeg,
        signedAngleDeg: this.rocket.angleDeg,
        isNewRecord,
        beatPercent: calcBeatPercent(finalFloor),
        fortune,
        mode: this.mode,
        bestFloor: this.stats.bestFloor,
        reviveUsed: this.reviveUsed,
      };

      if (this.ui.onHudUpdate) {
        this.ui.onHudUpdate({ floor: finalFloor, angleDeg: this.rocket.angleDeg, bestFloor: this.stats.bestFloor, state: this.state });
      }
    }

    /** 电影级前景多段弯曲拖尾礼花爆炸 */
    _spawnFireworkBurst(cx, cy, tier) {
      const pal = FW_PALETTES[tier === 0 ? 2 : (tier >= 3 ? 0 : Math.floor(Math.random() * 4))];
      const count = 52 + tier * 46;
      const baseSpeed = 135 + tier * 72;

      // 爆心受光黑火药烟团
      for (let i = 0; i < 10 + tier * 4; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = 16 + Math.random() * 54;
        this.smoke.push({
          x: cx + Math.cos(ang) * 8,
          y: cy + Math.sin(ang) * 8,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd + 12,
          r: 22 + Math.random() * 20,
          grow: 26 + Math.random() * 18,
          alpha: 0.45,
          life: 1.6 + Math.random() * 0.9,
          maxLife: 2.5,
          warm: 1.0,
          rot: Math.random() * Math.PI * 2,
        });
      }

      // 冲击波光环 + 多段弯曲星线
      for (let i = 0; i < count; i++) {
        const ang = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.12;
        const isInner = tier >= 2 && i % 3 === 0;
        const spd = baseSpeed * (isInner ? 0.52 : (0.74 + Math.random() * 0.44));
        const subPal = tier >= 2 && i % 5 === 0 ? FW_PALETTES[(i + 2) % FW_PALETTES.length] : pal;
        this.fireworks.push({
          x: cx,
          y: cy,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          drag: 0.964 - Math.random() * 0.012,
          gravity: 118 + Math.random() * 45,
          pal: subPal,
          isInner,
          size: 2.2 + Math.random() * (1.4 + tier * 0.45),
          life: 1.15 + Math.random() * (0.75 + tier * 0.3),
          maxLife: 2.1,
          strobe: tier >= 1 && Math.random() > 0.48,
          hist: [{ x: cx, y: cy }],
        });
      }
    }

    _update(dt) {
      if (this.shakeTime > 0) this.shakeTime = Math.max(0, this.shakeTime - dt);
      if (this.flashAlpha > 0) this.flashAlpha = Math.max(0, this.flashAlpha - dt * 1.45);

      // 背景连续跨年烟花秀调度
      this.bgSpawnTimer -= dt;
      if (this.bgSpawnTimer <= 0 && this.rocket.floor < 180) {
        this._spawnBgShell();
        if (Math.random() < 0.4) {
          setTimeout(() => this._spawnBgShell(), 240);
        }
        this.bgSpawnTimer = 0.78 + Math.random() * 1.05;
      }

      for (let i = this.bgShells.length - 1; i >= 0; i--) {
        const s = this.bgShells[i];
        s.hist.push({ x: s.x, y: s.y });
        if (s.hist.length > 7) s.hist.shift();
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.vy += 125 * dt;
        if (s.y <= s.targetY || s.vy >= -20) {
          this._burstBgShell(s);
          this.bgShells.splice(i, 1);
        }
      }

      for (let i = this.bgSparks.length - 1; i >= 0; i--) {
        const p = this.bgSparks[i];
        p.life -= dt;
        if (p.life <= 0) {
          this.bgSparks.splice(i, 1);
          continue;
        }
        // 二次裂变彩星
        if (p.splitAt > 0 && p.life / p.maxLife < p.splitAt) {
          p.splitAt = -1;
          for (let k = 0; k < 5; k++) {
            const a = (Math.PI * 2 * k) / 5 + Math.random() * 0.4;
            this.bgSparks.push({
              x: p.x, y: p.y, vx: Math.cos(a) * 42, vy: Math.sin(a) * 42,
              drag: 0.95, gravity: 55, pal: p.pal, isInner: true, size: 1.4,
              life: 0.55, maxLife: 0.55, strobe: true, hist: [{ x: p.x, y: p.y }], splitAt: -1,
            });
          }
        }
        p.hist.push({ x: p.x, y: p.y });
        if (p.hist.length > 7) p.hist.shift();
        p.vx *= Math.pow(p.drag, dt * 60);
        p.vy *= Math.pow(p.drag, dt * 60);
        p.vy += p.gravity * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
      }

      for (let i = this.bgGlows.length - 1; i >= 0; i--) {
        const g = this.bgGlows[i];
        g.alpha -= dt * 0.72;
        g.r += dt * 42;
        if (g.alpha <= 0) this.bgGlows.splice(i, 1);
      }

      for (const c of this.clouds) {
        c.x += c.speed * dt;
        if (c.x > WORLD_W + c.w) c.x = -c.w;
        if (c.x < -c.w) c.x = WORLD_W + c.w;
      }

      const now = performance.now() * 0.001;
      for (const m of this.motes) {
        m.y += m.vy * dt;
        m.x += Math.sin(now * 1.4 + m.phase) * 7 * dt;
        if (m.y < -10) m.y = this.viewH + 10;
      }

      // 1. 摆钟瞄准
      if (this.state === 'aim' || this.state === 'relay_aim') {
        const speedMult = this.state === 'relay_aim' ? (1 + this.relayCount * 0.22) : 1;
        this.pendulumPhase += dt * this.pendulumSpeed * speedMult;
        this.angleDeg = Math.sin(this.pendulumPhase) * MAX_ANGLE_DEG;

        const curSign = Math.sign(this.angleDeg);
        if (curSign !== 0 && this.prevAngleSign !== 0 && curSign !== this.prevAngleSign) {
          this.audio.playTick(true);
        }
        if (curSign !== 0) this.prevAngleSign = curSign;

        if (this.state === 'aim' && Math.random() < dt * 38) {
          const rad = (this.angleDeg * Math.PI) / 180;
          const tailX = this.rocket.x - Math.sin(rad) * 28;
          const tailY = this.rocket.y - Math.cos(rad) * 28;
          this.sparks.push({
            x: tailX, y: tailY,
            vx: (Math.random() - 0.5) * 72,
            vy: -16 + Math.random() * 62,
            life: 0.16 + Math.random() * 0.2,
            maxLife: 0.36,
            size: 1.2 + Math.random() * 1.6,
            color: Math.random() > 0.35 ? '#fef08a' : '#fb923c',
          });
        }
      }

      // 2. 冲天炮飞行
      if (this.state === 'flying') {
        const leftWall = SHAFT_LEFT + this.shaftShrink;
        const rightWall = SHAFT_RIGHT - this.shaftShrink;
        const distLeft = (this.rocket.x - ROCKET_RADIUS) - leftWall;
        const distRight = rightWall - (this.rocket.x + ROCKET_RADIUS);
        const minWallDist = Math.min(distLeft, distRight);

        if (minWallDist < 24) {
          this.slowMo = lerp(this.slowMo, 0.45, dt * 10);
          this.audio.startScrape();
          const wallX = distLeft < distRight ? leftWall : rightWall;
          if (Math.random() < dt * 65) {
            this.sparks.push({
              x: wallX + (distLeft < distRight ? 2 : -2),
              y: this.rocket.y + (Math.random() - 0.5) * 12,
              vx: (distLeft < distRight ? 1 : -1) * (45 + Math.random() * 125),
              vy: -60 - Math.random() * 175,
              life: 0.25 + Math.random() * 0.28,
              maxLife: 0.53,
              size: 1.5 + Math.random() * 2.0,
              color: '#ffcf6b',
            });
          }
        } else {
          this.slowMo = lerp(this.slowMo, 1, dt * 8);
          this.audio.stopScrape();
        }

        const simDt = dt * this.slowMo;
        const targetSpeed = this.rocket.floor < 40
          ? 920
          : (this.rocket.floor < 120 ? 1550 : (this.rocket.floor < 400 ? 2500 : 4200));
        this.rocket.speed = lerp(this.rocket.speed, targetSpeed, simDt * 1.9);

        const subSteps = 4;
        const subDt = simDt / subSteps;
        let hit = false;

        for (let s = 0; s < subSteps; s++) {
          this.rocket.x += Math.sin(this.rocket.angleRad) * this.rocket.speed * subDt;
          this.rocket.y += Math.cos(this.rocket.angleRad) * this.rocket.speed * subDt;
          const curFloorFloat = this.rocket.y / FLOOR_H;

          if (this.mode === 'relay' && curFloorFloat >= this.nextRelayFloor) {
            this.rocket.y = this.nextRelayFloor * FLOOR_H;
            this.rocket.floor = this.nextRelayFloor;
            this.state = 'relay_aim';
            this.pendulumPhase = Math.random() > 0.5 ? 0.45 : -0.45;
            this.audio.stopFlightLoop();
            this.audio.stopScrape();
            this.audio.playRelayRing();
            this._spawnFloatingText(SHAFT_CENTER, this.rocket.y + 74, '⚡ 空中稳姿校准 · 点击继续冲！', '#fde047', 16);
            hit = true;
            break;
          }
          if (curFloorFloat >= MAX_FLOOR_CAP) {
            this.rocket.y = MAX_FLOOR_CAP * FLOOR_H;
            this._triggerImpact(0);
            hit = true;
            break;
          }
          if (this.rocket.x - ROCKET_RADIUS <= leftWall) {
            this.rocket.x = leftWall + ROCKET_RADIUS;
            this._triggerImpact(-1);
            hit = true;
            break;
          }
          if (this.rocket.x + ROCKET_RADIUS >= rightWall) {
            this.rocket.x = rightWall - ROCKET_RADIUS;
            this._triggerImpact(1);
            hit = true;
            break;
          }
        }

        if (!hit && this.state === 'flying') {
          const lastPt = this.rocket.trail[this.rocket.trail.length - 1];
          if (!lastPt || Math.hypot(this.rocket.x - lastPt.x, this.rocket.y - lastPt.y) > 9) {
            this.rocket.trail.push({ x: this.rocket.x, y: this.rocket.y });
            if (this.rocket.trail.length > 95) this.rocket.trail.shift();
          }

          const tailX = this.rocket.x - Math.sin(this.rocket.angleRad) * 26;
          const tailY = this.rocket.y - Math.cos(this.rocket.angleRad) * 26;

          if (Math.random() < simDt * 75) {
            this.smoke.push({
              x: tailX + (Math.random() - 0.5) * 7,
              y: tailY + (Math.random() - 0.5) * 7,
              vx: (Math.random() - 0.5) * 30 - Math.sin(this.rocket.angleRad) * 26,
              vy: -36 - Math.random() * 48,
              r: 12 + Math.random() * 10,
              grow: 24 + Math.random() * 16,
              alpha: 0.34 + Math.random() * 0.16,
              life: 0.72 + Math.random() * 0.55,
              maxLife: 1.28,
              warm: 0.85,
              rot: Math.random() * Math.PI * 2,
            });
          }
          for (let i = 0; i < 3; i++) {
            this.sparks.push({
              x: tailX + (Math.random() - 0.5) * 6,
              y: tailY,
              vx: -Math.sin(this.rocket.angleRad) * 148 + (Math.random() - 0.5) * 92,
              vy: -Math.cos(this.rocket.angleRad) * 190 - Math.random() * 96,
              life: 0.18 + Math.random() * 0.24,
              maxLife: 0.42,
              size: 1.4 + Math.random() * 2.2,
              color: Math.random() > 0.32 ? '#fef08a' : '#ff7a18',
            });
          }

          const curFloor = Math.floor(this.rocket.y / FLOOR_H);
          if (curFloor > this.rocket.lastFloorPassed) {
            const prevFloor = this.rocket.lastFloorPassed;
            this.rocket.lastFloorPassed = curFloor;
            this.rocket.floor = curFloor;
            this.audio.playFloorPass(curFloor);

            for (const key of Object.keys(MILESTONE_BANNERS)) {
              const m = Number(key);
              if (prevFloor < m && curFloor >= m) {
                this._spawnConfetti(SHAFT_CENTER, m * FLOOR_H, m === 100 ? 60 : 24);
                if (m === 100) {
                  this.flashAlpha = 0.4;
                  this.flashColor = '#fde047';
                  this._spawnFloatingText(SHAFT_CENTER, this.rocket.y + 72, '★ 冲破 2027 黄金百层！★', '#fef08a', 19);
                }
              }
            }

            if (this.ui.onHudUpdate) {
              this.ui.onHudUpdate({ floor: curFloor, angleDeg: this.rocket.angleDeg, bestFloor: Math.max(this.stats.bestFloor, curFloor), state: this.state });
            }
          }

          this.audio.updateFlight(this.rocket.floor, clamp(this.rocket.speed / 1800, 0, 1));
        }
      }

      if (this.explosionBlessing) {
        this.explosionBlessing.age += dt;
      }

      if (this.state === 'exploding') {
        this.explodeTimer += dt;
        if (!this.resultShown && this.explodeTimer >= 1.9) {
          this.resultShown = true;
          this.state = 'result';
          if (this.ui.onResult && this._pendingResult) {
            this.ui.onResult(this._pendingResult);
          }
        }
      }

      const targetCamY = Math.max(0, this.rocket.y - this.viewH * 0.34);
      this.cameraY = lerp(this.cameraY, targetCamY, clamp(dt * 12, 0, 1));
      this._updateParticles(dt);
    }

    _updateParticles(dt) {
      for (let i = this.smoke.length - 1; i >= 0; i--) {
        const p = this.smoke[i]; p.life -= dt; if (p.life <= 0) { this.smoke.splice(i, 1); continue; }
        p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= 0.96; p.vy *= 0.96; p.r += p.grow * dt; p.warm = Math.max(0, p.warm - dt * 1.05);
      }
      for (let i = this.sparks.length - 1; i >= 0; i--) {
        const p = this.sparks[i]; p.life -= dt; if (p.life <= 0) { this.sparks.splice(i, 1); continue; }
        p.x += p.vx * dt; p.y += p.vy * dt; p.vy -= 260 * dt; p.vx *= 0.97;
      }
      for (let i = this.fireworks.length - 1; i >= 0; i--) {
        const p = this.fireworks[i]; p.life -= dt; if (p.life <= 0) { this.fireworks.splice(i, 1); continue; }
        p.hist.push({ x: p.x, y: p.y });
        if (p.hist.length > 8) p.hist.shift();
        p.vx *= Math.pow(p.drag, dt * 60); p.vy *= Math.pow(p.drag, dt * 60);
        p.vy -= p.gravity * dt; p.x += p.vx * dt; p.y += p.vy * dt;
      }
      for (let i = this.confetti.length - 1; i >= 0; i--) {
        const c = this.confetti[i]; c.life -= dt; if (c.life <= 0) { this.confetti.splice(i, 1); continue; }
        c.x += c.vx * dt; c.y += c.vy * dt; c.vy -= 210 * dt; c.vx *= 0.97; c.rot += c.vrot * dt;
      }
      for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
        const ft = this.floatingTexts[i]; ft.life -= dt; if (ft.life <= 0) { this.floatingTexts.splice(i, 1); continue; }
        ft.y += ft.vy * dt; ft.vy *= 0.93;
      }
    }

    wy(worldY) {
      return this.viewH - 78 - (worldY - this.cameraY);
    }

    _render() {
      const ctx = this.ctx;
      ctx.save();
      ctx.scale(this.dpr * this.scale, this.dpr * this.scale);

      if (this.shakeTime > 0) {
        const mag = this.shakeIntensity * (this.shakeTime / 0.45);
        ctx.translate((Math.random() - 0.5) * mag * 2, (Math.random() - 0.5) * mag * 2);
      }

      this._drawSkyAndBackdrop(ctx);
      this._drawBackgroundFireworks(ctx);
      this._drawBuildings(ctx);
      this._drawGroundCourtyard(ctx);
      this._drawBannersAndGuides(ctx);
      this._drawTrajectoryAndSmoke(ctx);
      this._drawRocketOrLauncher(ctx);
      this._drawParticles(ctx);
      this._drawAtmosphereOverlay(ctx);

      if (this.flashAlpha > 0.005) {
        ctx.fillStyle = this.flashColor;
        ctx.globalAlpha = this.flashAlpha;
        ctx.fillRect(0, 0, this.viewW, this.viewH);
        ctx.globalAlpha = 1;
      }

      ctx.restore();
    }

    _drawSkyAndBackdrop(ctx) {
      const alt = clamp(this.cameraY / (160 * FLOOR_H), 0, 1);
      const topCol = lerpColor([7, 10, 24], [2, 3, 10], alt);
      const midCol = lerpColor([18, 22, 46], [5, 11, 26], alt);
      const botCol = lerpColor([66, 26, 36], [12, 22, 48], alt);

      const grad = ctx.createLinearGradient(0, 0, 0, this.viewH);
      grad.addColorStop(0, rgbStr(topCol));
      grad.addColorStop(0.55, rgbStr(midCol));
      grad.addColorStop(1, rgbStr(botCol));
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, this.viewW, this.viewH);

      // 星空
      const starVis = clamp((this.cameraY / (35 * FLOOR_H)) * 0.85 + 0.22, 0.22, 1);
      const now = performance.now() * 0.002;
      for (const s of this.stars) {
        const sy = ((s.y + this.cameraY * 0.07) % (this.viewH + 40));
        ctx.globalAlpha = starVis * (0.5 + 0.5 * Math.sin(now + s.phase));
        ctx.fillStyle = s.tint;
        ctx.beginPath();
        ctx.arc(s.x, sy, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // 城市探照灯体积光束
      if (alt < 0.65) {
        const beamAlpha = (1 - alt / 0.65) * 0.08;
        for (let i = 0; i < 2; i++) {
          ctx.save();
          const swing = Math.sin(now * 0.4 + i * 2.2) * 0.28;
          ctx.translate(i === 0 ? 128 : 272, this.viewH);
          ctx.rotate(swing);
          const bGrad = ctx.createLinearGradient(0, 0, 0, -this.viewH * 0.92);
          bGrad.addColorStop(0, `rgba(255, 220, 140, ${beamAlpha})`);
          bGrad.addColorStop(1, 'rgba(255, 220, 140, 0)');
          ctx.fillStyle = bGrad;
          ctx.beginPath();
          ctx.moveTo(-6, 0); ctx.lineTo(-54, -this.viewH * 0.92); ctx.lineTo(54, -this.viewH * 0.92); ctx.lineTo(6, 0);
          ctx.closePath(); ctx.fill();
          ctx.restore();
        }
      }

      // 远景双层城市天际线（CBD 摩天楼 + 2027 霓虹地标）
      const farBaseY = this.wy(0) + this.cameraY * 0.78;
      if (farBaseY < this.viewH + 260) {
        for (const b of this.skylineFar) {
          const topY = farBaseY - b.h;
          const bGrad = ctx.createLinearGradient(b.x, topY, b.x, farBaseY);
          bGrad.addColorStop(0, '#161b34');
          bGrad.addColorStop(1, '#0b0e1d');
          ctx.fillStyle = bGrad;
          ctx.fillRect(b.x, topY, b.w, b.h + 120);

          if (b.spire) {
            ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.moveTo(b.x + b.w / 2, topY);
            ctx.lineTo(b.x + b.w / 2, topY - 18);
            ctx.stroke();
            if (Math.sin(now * 2.5 + b.seed) > 0) {
              ctx.fillStyle = '#ef4444';
              ctx.beginPath();
              ctx.arc(b.x + b.w / 2, topY - 18, 1.5, 0, Math.PI * 2);
              ctx.fill();
            }
          }

          for (let wy = topY + 8; wy < farBaseY - 12; wy += 8) {
            for (let wx = b.x + 4; wx < b.x + b.w - 4; wx += 5) {
              const r = hash2D(wx + b.seed, wy);
              if (r > 0.68) {
                ctx.fillStyle = r > 0.9 ? 'rgba(251, 113, 133, 0.38)' : 'rgba(253, 224, 140, 0.25)';
                ctx.fillRect(wx, wy, 2.2, 3.5);
              }
            }
          }

          if (b.neonText) {
            ctx.save();
            ctx.font = '900 9.5px -apple-system, sans-serif';
            ctx.textAlign = 'center';
            ctx.shadowColor = '#f43f5e';
            ctx.shadowBlur = 10;
            ctx.fillStyle = '#fef08a';
            ctx.fillText(b.neonText, b.x + b.w / 2, topY - 5);
            ctx.restore();
          }
        }
      }

      const nearBaseY = this.wy(0) + this.cameraY * 0.66;
      if (nearBaseY < this.viewH + 180) {
        for (const b of this.skylineNear) {
          const topY = nearBaseY - b.h;
          ctx.fillStyle = '#0c0f1c';
          ctx.fillRect(b.x, topY, b.w, b.h + 120);
          for (let wy = topY + 7; wy < nearBaseY - 8; wy += 9) {
            for (let wx = b.x + 4; wx < b.x + b.w - 4; wx += 6) {
              if (hash2D(wx + b.seed, wy) > 0.62) {
                ctx.fillStyle = 'rgba(255, 200, 115, 0.32)';
                ctx.fillRect(wx, wy, 2.5, 4);
              }
            }
          }
        }
      }

      // 城市地平线暖色薄雾层
      if (alt < 0.55) {
        const haze = ctx.createLinearGradient(0, this.viewH * 0.58, 0, this.viewH);
        haze.addColorStop(0, 'rgba(180, 65, 55, 0)');
        haze.addColorStop(1, `rgba(180, 65, 55, ${(1 - alt / 0.55) * 0.2})`);
        ctx.fillStyle = haze;
        ctx.fillRect(0, this.viewH * 0.58, this.viewW, this.viewH * 0.42);
      }

      // 高空云层
      for (const c of this.clouds) {
        const sy = this.wy(c.y);
        if (sy < -80 || sy > this.viewH + 80) continue;
        const cg = ctx.createRadialGradient(c.x, sy, 4, c.x, sy, c.w * 0.55);
        cg.addColorStop(0, `rgba(195, 215, 255, ${c.alpha})`);
        cg.addColorStop(1, 'rgba(195, 215, 255, 0)');
        ctx.fillStyle = cg;
        ctx.beginPath();
        ctx.ellipse(c.x, sy, c.w * 0.55, c.h, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    /** 电影级多段弯曲拖尾背景烟花渲染 */
    _drawBackgroundFireworks(ctx) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';

      // 夜空氛围辉光
      for (const g of this.bgGlows) {
        const rad = ctx.createRadialGradient(g.x, g.y, 2, g.x, g.y, g.r);
        rad.addColorStop(0, g.color);
        rad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.globalAlpha = clamp(g.alpha, 0, 1);
        ctx.fillStyle = rad;
        ctx.beginPath();
        ctx.arc(g.x, g.y, g.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 升空礼花弹多段柔尾
      for (const s of this.bgShells) {
        const h = s.hist;
        for (let j = 1; j < h.length; j++) {
          ctx.globalAlpha = (j / h.length) * 0.78;
          ctx.strokeStyle = '#fde68a';
          ctx.lineWidth = (j / h.length) * 2.0;
          ctx.beginPath();
          ctx.moveTo(h[j - 1].x, h[j - 1].y);
          ctx.lineTo(h[j].x, h[j].y);
          ctx.stroke();
        }
        ctx.globalAlpha = 0.95;
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(s.x, s.y, 2.0, 0, Math.PI * 2);
        ctx.fill();
      }

      // 多段弯曲礼花拖尾 + 炽白发光星头
      for (const p of this.bgSparks) {
        const ratio = clamp(p.life / p.maxLife, 0, 1);
        let a = ratio * 0.9;
        if (p.strobe && Math.random() > 0.58) a *= 0.28;
        const h = p.hist;
        const col = ratio > 0.65 ? p.pal.mid : p.pal.outer;
        ctx.lineCap = 'round';
        for (let j = 1; j < h.length; j++) {
          const segRatio = j / h.length;
          ctx.globalAlpha = a * segRatio * 0.85;
          ctx.strokeStyle = col;
          ctx.lineWidth = p.size * segRatio;
          ctx.beginPath();
          ctx.moveTo(h[j - 1].x, h[j - 1].y);
          ctx.lineTo(h[j].x, h[j].y);
          ctx.stroke();
        }
        // 星点炽热头部
        ctx.globalAlpha = a;
        ctx.fillStyle = p.pal.core;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 0.65, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    }

    _drawBuildings(ctx) {
      const leftWall = SHAFT_LEFT + this.shaftShrink;
      const rightWall = SHAFT_RIGHT - this.shaftShrink;
      const minFloor = Math.max(0, Math.floor((this.cameraY - 120) / FLOOR_H));
      const maxFloor = Math.ceil((this.cameraY + this.viewH + 120) / FLOOR_H);

      // 左右外墙基底立体渐变
      const leftGrad = ctx.createLinearGradient(0, 0, leftWall, 0);
      leftGrad.addColorStop(0, '#090b12');
      leftGrad.addColorStop(0.55, '#191d2b');
      leftGrad.addColorStop(0.88, '#282d40');
      leftGrad.addColorStop(0.97, '#3f455c');
      leftGrad.addColorStop(1, '#585f7a');
      ctx.fillStyle = leftGrad;
      ctx.fillRect(0, 0, leftWall, this.viewH);

      const rightGrad = ctx.createLinearGradient(rightWall, 0, WORLD_W, 0);
      rightGrad.addColorStop(0, '#585f7a');
      rightGrad.addColorStop(0.03, '#3f455c');
      rightGrad.addColorStop(0.12, '#282d40');
      rightGrad.addColorStop(0.45, '#191d2b');
      rightGrad.addColorStop(1, '#090b12');
      ctx.fillStyle = rightGrad;
      ctx.fillRect(rightWall, 0, WORLD_W - rightWall, this.viewH);

      // 叠加程序化外墙微砖石颗粒贴图（跟随镜头平滑滚动！）
      const texH = this.wallTex.height;
      const yOffset = ((this.cameraY % texH) + texH) % texH;
      for (let ty = -texH; ty < this.viewH + texH; ty += texH) {
        const dy = ty + yOffset;
        ctx.drawImage(this.wallTex, 0, dy, leftWall, texH);
        ctx.drawImage(this.wallTex, rightWall, dy, WORLD_W - rightWall, texH);
      }

      // 建筑竖向承重壁柱与金属落水管（极大增强真实建筑结构感）
      const drawPipe = (px) => {
        ctx.fillStyle = '#0c0f18';
        ctx.fillRect(px - 2, 0, 4.5, this.viewH);
        ctx.fillStyle = 'rgba(148, 163, 184, 0.28)';
        ctx.fillRect(px - 1, 0, 1.3, this.viewH);
      };
      // 靠内侧的竖向装饰立柱高光边
      ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
      ctx.fillRect(leftWall - 6, 0, 5, this.viewH);
      ctx.fillRect(rightWall + 1, 0, 5, this.viewH);
      ctx.fillStyle = 'rgba(0, 0, 0, 0.48)';
      ctx.fillRect(leftWall - 7, 0, 1.5, this.viewH);
      ctx.fillRect(rightWall + 6, 0, 1.5, this.viewH);
      // 外墙落水管
      drawPipe(leftWall - 10);
      drawPipe(rightWall + 10);

      // 冲天炮尾焰实时照亮左右楼墙
      if (this.state === 'flying' || this.state === 'aim' || this.state === 'relay_aim') {
        const ry = this.wy(this.rocket.y);
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        const glowL = ctx.createRadialGradient(leftWall, ry, 2, leftWall, ry, 145);
        glowL.addColorStop(0, 'rgba(255, 175, 82, 0.4)');
        glowL.addColorStop(1, 'rgba(255, 175, 82, 0)');
        ctx.fillStyle = glowL;
        ctx.fillRect(leftWall - 34, ry - 145, 34, 290);

        const glowR = ctx.createRadialGradient(rightWall, ry, 2, rightWall, ry, 145);
        glowR.addColorStop(0, 'rgba(255, 175, 82, 0.4)');
        glowR.addColorStop(1, 'rgba(255, 175, 82, 0)');
        ctx.fillStyle = glowR;
        ctx.fillRect(rightWall, ry - 145, 34, 290);
        ctx.restore();
      }

      const now = performance.now() * 0.0024;
      for (let f = minFloor; f <= maxFloor; f++) {
        const yBot = this.wy(f * FLOOR_H);
        const yTop = yBot - FLOOR_H;

        // 精致楼层挑檐（带顶面高光 + 混凝土厚板 + 下沿环境光遮蔽阴影）
        ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
        ctx.fillRect(0, yBot - 5.5, leftWall, 1);
        ctx.fillRect(rightWall, yBot - 5.5, WORLD_W - rightWall, 1);
        ctx.fillStyle = '#33394d';
        ctx.fillRect(0, yBot - 4.5, leftWall, 3.5);
        ctx.fillRect(rightWall, yBot - 4.5, WORLD_W - rightWall, 3.5);
        const slabAo = ctx.createLinearGradient(0, yBot - 1, 0, yBot + 8);
        slabAo.addColorStop(0, 'rgba(0, 0, 0, 0.62)');
        slabAo.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = slabAo;
        ctx.fillRect(0, yBot - 1, leftWall, 9);
        ctx.fillRect(rightWall, yBot - 1, WORLD_W - rightWall, 9);

        // 落水管抱箍卡扣
        ctx.fillStyle = '#475569';
        ctx.fillRect(leftWall - 13, yTop + 18, 6, 2);
        ctx.fillRect(rightWall + 7, yTop + 18, 6, 2);

        // 36F–95F 商圈楼宇外缘动态流光 LED 跨年灯带
        if (f >= 36 && f <= 95) {
          const pulse = 0.45 + 0.55 * Math.sin(now * 2.2 - f * 0.45);
          ctx.fillStyle = `rgba(250, 204, 21, ${0.25 + pulse * 0.5})`;
          ctx.fillRect(leftWall - 2.5, yTop + 4, 2, FLOOR_H - 10);
          ctx.fillRect(rightWall + 0.5, yTop + 4, 2, FLOOR_H - 10);
        }

        this._drawFacadeSide(ctx, f, 0, leftWall, yTop, true, now);
        this._drawFacadeSide(ctx, f, rightWall, WORLD_W - rightWall, yTop, false, now);

        // 楼层铭牌
        if (f > 0 && f % 5 === 0) {
          ctx.save();
          ctx.fillStyle = 'rgba(8, 10, 18, 0.72)';
          ctx.beginPath();
          ctx.roundRect(leftWall - 34, yBot - 18, 30, 13, 3);
          ctx.roundRect(rightWall + 4, yBot - 18, 30, 13, 3);
          ctx.fill();
          ctx.strokeStyle = f === 100 ? 'rgba(253, 224, 71, 0.7)' : 'rgba(255, 255, 255, 0.14)';
          ctx.lineWidth = 0.8;
          ctx.stroke();
          ctx.font = '800 9.5px ui-monospace, SFMono-Regular, Menlo, monospace';
          ctx.fillStyle = f === 100 ? '#fde047' : '#fde68a';
          ctx.textAlign = 'center';
          ctx.fillText(`${f}F`, leftWall - 19, yBot - 8.5);
          ctx.fillText(`${f}F`, rightWall + 19, yBot - 8.5);
          ctx.restore();
        }
      }

      // 低层（2F / 6F）横跨街道的温馨元旦红灯笼串灯
      [2, 6].forEach((sf) => {
        const sy = this.wy(sf * FLOOR_H + 14);
        if (sy > -40 && sy < this.viewH + 40) {
          ctx.save();
          ctx.strokeStyle = 'rgba(120, 113, 108, 0.55)';
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.moveTo(leftWall, sy);
          ctx.quadraticCurveTo(SHAFT_CENTER, sy + 18, rightWall, sy);
          ctx.stroke();

          const bulbs = 9;
          for (let i = 1; i < bulbs; i++) {
            const t = i / bulbs;
            const bx = lerp(leftWall, rightWall, t);
            const by = sy + Math.sin(t * Math.PI) * 9;
            const isRed = i % 2 === 0;
            const glow = ctx.createRadialGradient(bx, by, 0.5, bx, by, 9);
            glow.addColorStop(0, isRed ? 'rgba(255, 80, 60, 0.7)' : 'rgba(254, 240, 138, 0.75)');
            glow.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.fillStyle = glow;
            ctx.beginPath();
            ctx.arc(bx, by, 9, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = isRed ? '#ef4444' : '#fef08a';
            ctx.beginPath();
            ctx.arc(bx, by, isRed ? 2.6 : 1.8, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }
      });

      if (this.scorchMark) {
        const sy = this.wy(this.scorchMark.y);
        const sg = ctx.createRadialGradient(this.scorchMark.x, sy, 2, this.scorchMark.x, sy, this.scorchMark.r);
        sg.addColorStop(0, 'rgba(8, 6, 6, 0.95)');
        sg.addColorStop(0.55, 'rgba(42, 20, 12, 0.65)');
        sg.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = sg;
        ctx.beginPath();
        ctx.arc(this.scorchMark.x, sy, this.scorchMark.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    _drawFacadeSide(ctx, floor, xStart, width, yTop, isLeft, now) {
      const seedBase = isLeft ? 1 : 2;
      const litRoll = hash2D(floor, seedBase * 13);
      const layoutRoll = hash2D(floor, seedBase * 17);
      const isCommercial = floor >= 36 && floor <= 95;
      const isSkyTower = floor > 95;
      const edgeX = isLeft ? xStart + width : xStart;

      // === 高空云端天际塔 (96F+)：钢结构斜撑 + 冷蓝金科技灯槽 + 航空警示灯 ===
      if (isSkyTower) {
        const winW = Math.max(36, width - 22);
        const winH = 44;
        const winX = isLeft ? (xStart + width - winW - 14) : (xStart + 14);
        const winY = yTop + 9;

        // 玻璃幕墙底色
        const gGrad = ctx.createLinearGradient(winX, winY, winX + winW, winY + winH);
        gGrad.addColorStop(0, litRoll > 0.35 ? '#38bdf8' : '#0f172a');
        gGrad.addColorStop(0.5, litRoll > 0.35 ? '#1d4ed8' : '#1e293b');
        gGrad.addColorStop(1, '#090d16');
        ctx.fillStyle = gGrad;
        ctx.fillRect(winX, winY, winW, winH);

        // 建筑外部钢结构 X 形斜撑
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.34)';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(winX, winY);
        ctx.lineTo(winX + winW, winY + winH);
        ctx.moveTo(winX + winW, winY);
        ctx.lineTo(winX, winY + winH);
        ctx.stroke();

        // 顶部柔和灯带
        if (litRoll > 0.35) {
          ctx.fillStyle = 'rgba(224, 242, 254, 0.65)';
          ctx.fillRect(winX + 2, winY + 2, winW - 4, 2.2);
        }

        // 每 10 层外侧闪烁红色航空警示灯
        if (floor % 10 === 0 && Math.sin(now * 3 + floor) > 0) {
          const bx = isLeft ? edgeX + 3 : edgeX - 3;
          const by = yTop + 14;
          const bg = ctx.createRadialGradient(bx, by, 0.5, bx, by, 10);
          bg.addColorStop(0, 'rgba(239, 68, 68, 0.95)');
          bg.addColorStop(1, 'rgba(239, 68, 68, 0)');
          ctx.fillStyle = bg;
          ctx.beginPath();
          ctx.arc(bx, by, 10, 0, Math.PI * 2);
          ctx.fill();
        }
        return;
      }

      // === 繁华跨年商圈写字楼 (36F–95F)：精细玻璃幕墙竖框 + 室内顶灯条 + 跨年霓虹窗贴 ===
      if (isCommercial) {
        const winW = Math.max(42, width - 20);
        const winH = 44;
        const winX = isLeft ? (xStart + width - winW - 14) : (xStart + 14);
        const winY = yTop + 9;

        ctx.fillStyle = '#070912';
        ctx.fillRect(winX - 2, winY - 2, winW + 4, winH + 4);

        if (litRoll > 0.28) {
          const warmOffice = hash2D(floor, seedBase * 29) > 0.52;
          const oGrad = ctx.createLinearGradient(winX, winY, winX, winY + winH);
          if (warmOffice) {
            oGrad.addColorStop(0, '#fef3c7');
            oGrad.addColorStop(0.35, '#f59e0b');
            oGrad.addColorStop(1, '#451a03');
          } else {
            oGrad.addColorStop(0, '#e0f2fe');
            oGrad.addColorStop(0.45, '#3b82f6');
            oGrad.addColorStop(1, '#172554');
          }
          ctx.fillStyle = oGrad;
          ctx.fillRect(winX, winY, winW, winH);

          // 室内天花板日光灯管条 + 百叶窗微纹理
          ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
          ctx.fillRect(winX + 4, winY + 3, winW * 0.36, 2);
          ctx.fillRect(winX + winW * 0.55, winY + 3, winW * 0.36, 2);
          ctx.fillStyle = 'rgba(15, 23, 42, 0.28)';
          ctx.fillRect(winX, winY + winH - 9, winW, 9);
        } else {
          const dGrad = ctx.createLinearGradient(winX, winY, winX + winW, winY + winH);
          dGrad.addColorStop(0, '#1e293b');
          dGrad.addColorStop(1, '#090d16');
          ctx.fillStyle = dGrad;
          ctx.fillRect(winX, winY, winW, winH);
        }

        // 铝合金玻璃幕墙三等分竖框 + 斜向玻璃反光
        ctx.fillStyle = 'rgba(12, 16, 26, 0.72)';
        ctx.fillRect(winX + winW * 0.33, winY, 1.8, winH);
        ctx.fillRect(winX + winW * 0.66, winY, 1.8, winH);
        ctx.fillRect(winX, winY + winH * 0.72, winW, 1.5);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
        ctx.beginPath();
        ctx.moveTo(winX + 6, winY);
        ctx.lineTo(winX + 18, winY);
        ctx.lineTo(winX + 4, winY + winH);
        ctx.lineTo(winX, winY + winH);
        ctx.closePath();
        ctx.fill();
        return;
      }

      // === 烟火老城/居民区 (0F–35F)：双窗/落地阳台门 + 雨棚 + 春联 + 盆栽 + 霓虹招牌 + 宫灯 ===
      const mainW = Math.min(46, width - 20);
      const mainH = layoutRoll > 0.45 ? 40 : 32; // 落地阳台门 vs 常规窗
      const winX = isLeft ? (xStart + width - mainW - 14) : (xStart + 14);
      const winY = layoutRoll > 0.45 ? (yTop + 14) : (yTop + 15);
      const isBalconyDoor = layoutRoll > 0.45;

      // 窗顶混凝土小雨棚 + 斜向投影
      if (hash2D(floor, seedBase * 61) > 0.42) {
        ctx.fillStyle = '#474f68';
        ctx.fillRect(winX - 4, winY - 5, mainW + 8, 3.5);
        ctx.fillStyle = 'rgba(255,255,255,0.14)';
        ctx.fillRect(winX - 4, winY - 5, mainW + 8, 1);
        ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
        ctx.fillRect(winX - 3, winY - 1.5, mainW + 6, 3);
      }

      // 窗洞凹槽阴影 + 突出石窗台
      ctx.fillStyle = '#07080e';
      ctx.fillRect(winX - 2, winY - 2, mainW + 4, mainH + 4);
      ctx.fillStyle = '#4b526b';
      ctx.fillRect(winX - 4, winY + mainH + 1.5, mainW + 8, 3);

      // 窗户内容绘制（支持主窗 + 侧边小窗的错落双窗布局）
      const drawPane = (px, py, pw, ph, isLit, toneSeed) => {
        if (isLit) {
          const tone = hash2D(floor, toneSeed);
          const wGrad = ctx.createLinearGradient(px, py, px, py + ph);
          if (tone > 0.87) {
            wGrad.addColorStop(0, '#fecaca');
            wGrad.addColorStop(0.5, '#ef4444');
            wGrad.addColorStop(1, '#7f1d1d');
          } else if (tone > 0.72) {
            wGrad.addColorStop(0, '#dbeafe');
            wGrad.addColorStop(0.6, '#60a5fa');
            wGrad.addColorStop(1, '#1e3a8a');
          } else {
            wGrad.addColorStop(0, '#fffbeb');
            wGrad.addColorStop(0.32, '#fde047');
            wGrad.addColorStop(0.78, '#d97706');
            wGrad.addColorStop(1, '#78350f');
          }
          ctx.fillStyle = wGrad;
          ctx.fillRect(px, py, pw, ph);

          // 暖光溢出
          ctx.fillStyle = 'rgba(254, 240, 138, 0.08)';
          ctx.fillRect(px - 3, py - 3, pw + 6, ph + 6);

          // 飘逸双侧窗帘
          if (pw >= 22 && hash2D(floor, toneSeed + 7) > 0.35) {
            ctx.fillStyle = 'rgba(28, 16, 10, 0.38)';
            ctx.beginPath();
            ctx.moveTo(px, py); ctx.lineTo(px + 6.5, py);
            ctx.quadraticCurveTo(px + 4, py + ph * 0.55, px + 7.5, py + ph);
            ctx.lineTo(px, py + ph); ctx.closePath(); ctx.fill();
            ctx.beginPath();
            ctx.moveTo(px + pw, py); ctx.lineTo(px + pw - 6.5, py);
            ctx.quadraticCurveTo(px + pw - 4, py + ph * 0.55, px + pw - 7.5, py + ph);
            ctx.lineTo(px + pw, py + ph); ctx.closePath(); ctx.fill();
          }

          // 偶尔在窗边出现看跨年烟花的人物剪影
          if (pw >= 24 && hash2D(floor, toneSeed + 19) > 0.78) {
            const hx = px + pw * 0.44;
            const hy = py + ph - 2;
            ctx.fillStyle = 'rgba(22, 12, 8, 0.65)';
            ctx.beginPath(); ctx.arc(hx, hy - 11, 3.1, 0, Math.PI * 2); ctx.fill();
            ctx.beginPath(); ctx.roundRect(hx - 4.2, hy - 8, 8.4, 9, 3); ctx.fill();
          }

          // 窗格线与上气窗横梁
          ctx.fillStyle = 'rgba(14, 17, 26, 0.62)';
          ctx.fillRect(px + pw * 0.5 - 0.9, py, 1.8, ph);
          ctx.fillRect(px, py + ph * 0.28, pw, 1.3);
          ctx.fillRect(px, py + ph * 0.65, pw, 1.3);

          // 红金菱形“福”字窗花
          if (pw >= 24 && hash2D(floor, toneSeed + 31) > 0.54) {
            ctx.save();
            ctx.translate(px + pw * 0.5, py + ph * 0.47);
            ctx.rotate(Math.PI / 4);
            ctx.fillStyle = '#dc2626';
            ctx.fillRect(-4.6, -4.6, 9.2, 9.2);
            ctx.strokeStyle = '#fde047';
            ctx.lineWidth = 0.8;
            ctx.strokeRect(-3.1, -3.1, 6.2, 6.2);
            ctx.restore();
          }
        } else {
          const dGrad = ctx.createLinearGradient(px, py, px + pw, py + ph);
          dGrad.addColorStop(0, '#1e273d');
          dGrad.addColorStop(1, '#0b0f1a');
          ctx.fillStyle = dGrad;
          ctx.fillRect(px, py, pw, ph);
          ctx.fillStyle = 'rgba(255, 255, 255, 0.065)';
          ctx.beginPath();
          ctx.moveTo(px + 4, py); ctx.lineTo(px + 11, py);
          ctx.lineTo(px + 2, py + ph); ctx.lineTo(px, py + ph);
          ctx.closePath(); ctx.fill();
        }
      };

      if (!isBalconyDoor && mainW >= 40) {
        // 错落双窗（大主窗 + 侧边小次卧窗）
        const w1 = Math.floor(mainW * 0.62);
        const w2 = mainW - w1 - 4;
        drawPane(winX, winY, w1, mainH, litRoll > 0.3, seedBase * 29);
        drawPane(winX + w1 + 4, winY + 4, w2, mainH - 6, hash2D(floor, seedBase * 33) > 0.45, seedBase * 43);
      } else {
        drawPane(winX, winY, mainW, mainH, litRoll > 0.28, seedBase * 29);
      }

      // 落地阳台门两侧贴喜庆大红春联 + 横批！
      if (isBalconyDoor && hash2D(floor, seedBase * 77) > 0.48) {
        ctx.fillStyle = '#dc2626';
        ctx.fillRect(winX - 4.5, winY + 4, 2.6, mainH - 12);
        ctx.fillRect(winX + mainW + 1.8, winY + 4, 2.6, mainH - 12);
        ctx.fillRect(winX + mainW * 0.3, winY - 4.5, mainW * 0.4, 2.4);
        ctx.fillStyle = '#fde047';
        ctx.fillRect(winX - 3.8, winY + 8, 1.2, mainH - 20);
        ctx.fillRect(winX + mainW + 2.5, winY + 8, 1.2, mainH - 20);
      }

      // 阳台铁艺护栏 + 年桔小盆栽
      if (isBalconyDoor || hash2D(floor, seedBase * 47) > 0.45) {
        const railY = winY + mainH - 11;
        ctx.strokeStyle = 'rgba(136, 148, 174, 0.62)';
        ctx.lineWidth = 1.1;
        ctx.strokeRect(winX - 3, railY, mainW + 6, 12);
        for (let rx = winX + 2; rx < winX + mainW + 1; rx += 5) {
          ctx.beginPath();
          ctx.moveTo(rx, railY);
          ctx.lineTo(rx, railY + 12);
          ctx.stroke();
        }
        // 阳台角落绿植/年桔盆栽
        if (hash2D(floor, seedBase * 89) > 0.52) {
          const px = isLeft ? winX + 5 : winX + mainW - 6;
          const py = winY + mainH - 2;
          ctx.fillStyle = '#9a3412';
          ctx.fillRect(px - 3, py - 4, 6, 5);
          ctx.fillStyle = '#15803d';
          ctx.beginPath();
          ctx.arc(px, py - 7, 4.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#facc15';
          ctx.fillRect(px - 2, py - 9, 1.5, 1.5);
          ctx.fillRect(px + 1, py - 7, 1.5, 1.5);
        }
      }

      // 空调外机（带百叶与风扇圆栅）
      if (hash2D(floor, seedBase * 53) > 0.58) {
        const acX = isLeft ? edgeX - 11 : edgeX + 1;
        ctx.fillStyle = '#3d4459';
        ctx.fillRect(acX, winY + mainH - 11, 10, 14);
        ctx.fillStyle = '#1b1f2c';
        ctx.beginPath();
        ctx.arc(acX + 5, winY + mainH - 4, 3.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(148,163,184,0.35)';
        ctx.lineWidth = 0.7;
        ctx.stroke();
      }

      // 挑出外墙的复古竖排霓虹小招牌（每隔几层出现一个，极具烟火都市味！）
      if (floor > 1 && floor <= 32 && (floor % 7 === (isLeft ? 3 : 5))) {
        const signs = ['福', '喜', '旺', '顺', '茶', '满'];
        const ch = signs[(floor + seedBase) % signs.length];
        const sx = isLeft ? edgeX + 2 : edgeX - 15;
        const sy = yTop + 18;
        ctx.save();
        ctx.fillStyle = 'rgba(127, 29, 29, 0.92)';
        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.roundRect(sx, sy, 13, 22, 3);
        ctx.fill();
        ctx.stroke();
        ctx.shadowColor = '#f43f5e';
        ctx.shadowBlur = 7;
        ctx.fillStyle = '#fef08a';
        ctx.font = '900 9px "PingFang SC", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(ch, sx + 6.5, sy + 14.5);
        ctx.restore();
      } else if (floor > 0 && hash2D(floor, seedBase * 71) > 0.56) {
        // 精细丝绸红宫灯（带雕花金帽、灯骨弧线、强暖光晕与摇曳金穗流苏）
        const sway = Math.sin(now + floor * 0.72 + seedBase) * 2.6;
        const lx = (isLeft ? edgeX + 9 : edgeX - 9) + sway;
        const ly = yTop + 24;

        ctx.strokeStyle = '#64748b';
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(edgeX, yTop + 13);
        ctx.lineTo(lx, yTop + 13);
        ctx.lineTo(lx, ly - 7);
        ctx.stroke();

        const lg = ctx.createRadialGradient(lx, ly, 1, lx, ly, 26);
        lg.addColorStop(0, 'rgba(255, 85, 45, 0.65)');
        lg.addColorStop(0.45, 'rgba(239, 68, 68, 0.22)');
        lg.addColorStop(1, 'rgba(239, 68, 68, 0)');
        ctx.fillStyle = lg;
        ctx.beginPath();
        ctx.arc(lx, ly, 26, 0, Math.PI * 2);
        ctx.fill();

        const lBody = ctx.createRadialGradient(lx - 1.5, ly - 1.5, 1, lx, ly, 7.8);
        lBody.addColorStop(0, '#fef08a');
        lBody.addColorStop(0.32, '#f87171');
        lBody.addColorStop(0.75, '#dc2626');
        lBody.addColorStop(1, '#7f1d1d');
        ctx.fillStyle = lBody;
        ctx.beginPath();
        ctx.ellipse(lx, ly, 6.2, 7.4, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = 'rgba(127, 29, 29, 0.45)';
        ctx.lineWidth = 0.7;
        ctx.beginPath();
        ctx.ellipse(lx, ly, 2.8, 7.2, 0, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = '#fde047';
        ctx.fillRect(lx - 3.2, ly - 8.2, 6.4, 2);
        ctx.fillRect(lx - 3.2, ly + 6.4, 6.4, 2);
        ctx.strokeStyle = '#fbbf24';
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(lx, ly + 8.4);
        ctx.lineTo(lx + sway * 0.5, ly + 15.5);
        ctx.stroke();
      }
    }

    _drawGroundCourtyard(ctx) {
      const groundY = this.wy(0);
      if (groundY > this.viewH + 110) return;

      // 湿润青石板广场地面
      const gGrad = ctx.createLinearGradient(0, groundY, 0, this.viewH);
      gGrad.addColorStop(0, '#261e2a');
      gGrad.addColorStop(0.28, '#16121c');
      gGrad.addColorStop(1, '#08070c');
      ctx.fillStyle = gGrad;
      ctx.fillRect(0, groundY, this.viewW, this.viewH - groundY + 40);

      // 广场青石板透视接缝
      ctx.strokeStyle = 'rgba(255, 215, 165, 0.08)';
      ctx.lineWidth = 1;
      for (let r = 0; r < 5; r++) {
        const y = groundY + r * 16;
        ctx.beginPath();
        ctx.moveTo(SHAFT_LEFT, y);
        ctx.lineTo(SHAFT_RIGHT, y);
        ctx.stroke();
      }
      for (let c = -3; c <= 3; c++) {
        ctx.beginPath();
        ctx.moveTo(SHAFT_CENTER + c * 32, groundY);
        ctx.lineTo(SHAFT_CENTER + c * 52, groundY + 80);
        ctx.stroke();
      }

      // 湿润石板上的红金灯笼 + 烟花镜像倒影
      const refG = ctx.createRadialGradient(SHAFT_CENTER, groundY + 14, 8, SHAFT_CENTER, groundY + 18, 145);
      refG.addColorStop(0, 'rgba(255, 160, 75, 0.28)');
      refG.addColorStop(0.55, 'rgba(220, 38, 38, 0.14)');
      refG.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = refG;
      ctx.fillRect(SHAFT_LEFT, groundY, SHAFT_RIGHT - SHAFT_LEFT, 85);

      // 地面高光边缘线
      ctx.strokeStyle = 'rgba(253, 224, 140, 0.28)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(SHAFT_LEFT, groundY);
      ctx.lineTo(SHAFT_RIGHT, groundY);
      ctx.stroke();

      // 散落鞭炮红纸屑
      for (const s of this.groundScraps) {
        ctx.save();
        ctx.translate(s.x, groundY + s.dy);
        ctx.rotate(s.rot);
        ctx.fillStyle = s.col;
        ctx.globalAlpha = 0.78;
        ctx.fillRect(-s.w / 2, -s.h / 2, s.w, s.h);
        ctx.restore();
      }

      // 精致红金黄铜机械发射台（带底座阴影、双层台阶、黄铜转轴与 2027 铭牌）
      ctx.fillStyle = 'rgba(0, 0, 0, 0.58)';
      ctx.beginPath();
      ctx.ellipse(SHAFT_CENTER, groundY + 12, 54, 7, 0, 0, Math.PI * 2);
      ctx.fill();

      // 下层厚重暗红底座
      const base1 = ctx.createLinearGradient(SHAFT_CENTER - 48, 0, SHAFT_CENTER + 48, 0);
      base1.addColorStop(0, '#3b0707');
      base1.addColorStop(0.3, '#881337');
      base1.addColorStop(0.55, '#b91c1c');
      base1.addColorStop(1, '#3b0707');
      ctx.fillStyle = base1;
      ctx.beginPath();
      ctx.roundRect(SHAFT_CENTER - 48, groundY - 8, 96, 18, 5);
      ctx.fill();
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // 上层黄铜云台支座
      const brass = ctx.createLinearGradient(SHAFT_CENTER - 22, 0, SHAFT_CENTER + 22, 0);
      brass.addColorStop(0, '#78350f');
      brass.addColorStop(0.35, '#fde047');
      brass.addColorStop(0.7, '#d97706');
      brass.addColorStop(1, '#451a03');
      ctx.fillStyle = brass;
      ctx.beginPath();
      ctx.roundRect(SHAFT_CENTER - 20, groundY - 19, 40, 12, 4);
      ctx.fill();

      // 中心黄铜铆钉转轴
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.arc(SHAFT_CENTER, groundY - 14, 3.6, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#fef08a';
      ctx.font = '900 9.5px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText('★ 2027 元旦礼炮台 ★', SHAFT_CENTER, groundY + 4);
    }

    _drawBannersAndGuides(ctx) {
      const leftWall = SHAFT_LEFT + this.shaftShrink;
      const rightWall = SHAFT_RIGHT - this.shaftShrink;

      if (this.stats.bestFloor > 0) {
        const by = this.wy(this.stats.bestFloor * FLOOR_H);
        if (by > -20 && by < this.viewH + 20) {
          ctx.save();
          ctx.setLineDash([5, 5]);
          ctx.strokeStyle = 'rgba(56, 189, 248, 0.78)';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(leftWall, by);
          ctx.lineTo(rightWall, by);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.fillStyle = 'rgba(14, 116, 144, 0.9)';
          ctx.beginPath();
          ctx.roundRect(SHAFT_CENTER - 54, by - 11, 108, 19, 9);
          ctx.fill();
          ctx.fillStyle = '#e0f2fe';
          ctx.font = '700 10px -apple-system, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(`历史纪录 · ${this.stats.bestFloor}F`, SHAFT_CENTER, by + 2);
          ctx.restore();
        }
      }

      if (this.mode === 'relay') {
        const ry = this.wy(this.nextRelayFloor * FLOOR_H);
        if (ry > -30 && ry < this.viewH + 30) {
          ctx.save();
          ctx.strokeStyle = '#facc15';
          ctx.lineWidth = 2.5;
          ctx.setLineDash([8, 4]);
          ctx.beginPath();
          ctx.moveTo(leftWall, ry);
          ctx.lineTo(rightWall, ry);
          ctx.stroke();
          ctx.setLineDash([]);
          ctx.fillStyle = 'rgba(180, 83, 9, 0.92)';
          ctx.beginPath();
          ctx.roundRect(SHAFT_CENTER - 68, ry - 11, 136, 20, 10);
          ctx.fill();
          ctx.fillStyle = '#fef08a';
          ctx.font = '800 10px -apple-system, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(`⚡ ${this.nextRelayFloor}F 空中稳姿校准环`, SHAFT_CENTER, ry + 2.5);
          ctx.restore();
        }
      }

      for (const key of Object.keys(MILESTONE_BANNERS)) {
        const m = Number(key), by = this.wy(m * FLOOR_H);
        if (by < -30 || by > this.viewH + 30) continue;
        const is100 = m === 100 || m === 2027;
        ctx.save();
        ctx.globalAlpha = this.rocket.floor >= m ? 0.25 : 0.94;
        ctx.strokeStyle = is100 ? '#fde047' : 'rgba(248, 113, 113, 0.68)';
        ctx.lineWidth = is100 ? 2 : 1.2;
        ctx.beginPath();
        ctx.moveTo(leftWall, by);
        ctx.lineTo(rightWall, by);
        ctx.stroke();

        const text = MILESTONE_BANNERS[key];
        ctx.font = is100 ? '800 12px -apple-system, sans-serif' : '700 11px -apple-system, sans-serif';
        const tw = ctx.measureText(text).width + 24;
        ctx.fillStyle = is100 ? 'rgba(185, 28, 28, 0.96)' : 'rgba(127, 29, 29, 0.88)';
        ctx.beginPath();
        ctx.roundRect(SHAFT_CENTER - tw / 2, by - 12, tw, 22, 6);
        ctx.fill();
        ctx.strokeStyle = is100 ? '#fde047' : '#f59e0b';
        ctx.lineWidth = is100 ? 1.8 : 1;
        ctx.stroke();
        ctx.fillStyle = is100 ? '#fef08a' : '#fde68a';
        ctx.textAlign = 'center';
        ctx.fillText(text, SHAFT_CENTER, by + 3);
        ctx.restore();
      }
    }

    _drawTrajectoryAndSmoke(ctx) {
      if (this.rocket.trail.length > 1) {
        ctx.save();
        ctx.strokeStyle = 'rgba(255, 222, 145, 0.36)';
        ctx.lineWidth = 1.6;
        ctx.setLineDash([4, 6]);
        ctx.beginPath();
        for (let i = 0; i < this.rocket.trail.length; i++) {
          const pt = this.rocket.trail[i], sy = this.wy(pt.y);
          if (i === 0) ctx.moveTo(pt.x, sy); else ctx.lineTo(pt.x, sy);
        }
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();
      }

      // 预渲染体积感柔云烟雾（受尾焰橙光染暖）
      for (const p of this.smoke) {
        const sy = this.wy(p.y);
        if (sy < -80 || sy > this.viewH + 80) continue;
        const lifeRatio = clamp(p.life / p.maxLife, 0, 1);
        ctx.save();
        ctx.translate(p.x, sy);
        ctx.rotate(p.rot);
        ctx.globalAlpha = p.alpha * lifeRatio;
        ctx.drawImage(this.smokeTex, -p.r, -p.r, p.r * 2, p.r * 2);
        if (p.warm > 0.1) {
          ctx.globalCompositeOperation = 'lighter';
          ctx.globalAlpha = p.alpha * lifeRatio * p.warm * 0.45;
          const wg = ctx.createRadialGradient(0, 0, 1, 0, 0, p.r * 0.85);
          wg.addColorStop(0, 'rgba(255, 175, 85, 0.85)');
          wg.addColorStop(1, 'rgba(255, 120, 40, 0)');
          ctx.fillStyle = wg;
          ctx.beginPath();
          ctx.arc(0, 0, p.r * 0.85, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
    }

    _drawRocketOrLauncher(ctx) {
      const rx = this.rocket.x;
      const ry = this.wy(this.rocket.y);

      if (this.state === 'aim' || this.state === 'relay_aim') {
        const rad = (this.angleDeg * Math.PI) / 180;
        const arcR = 92;
        const nearCenter = Math.abs(this.angleDeg) < 0.9;

        ctx.save();
        ctx.translate(rx, ry);

        // 精密双环黄铜倾角仪刻度盘
        ctx.strokeStyle = 'rgba(253, 224, 71, 0.34)';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(0, 0, arcR, -Math.PI / 2 - 0.36, -Math.PI / 2 + 0.36);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(253, 224, 71, 0.14)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(0, 0, arcR - 10, -Math.PI / 2 - 0.36, -Math.PI / 2 + 0.36);
        ctx.stroke();

        // 细密 1° 小刻度 + 5° 主刻度
        for (let deg = -18; deg <= 18; deg += 1) {
          const a = -Math.PI / 2 + (deg * Math.PI) / 180;
          const isZero = deg === 0;
          const isMajor = deg % 5 === 0;
          if (!isMajor && deg % 2 !== 0) continue;
          const r1 = isZero ? arcR - 13 : (isMajor ? arcR - 7 : arcR - 3);
          const r2 = isZero ? arcR + 12 : (isMajor ? arcR + 5 : arcR + 2);
          ctx.strokeStyle = isZero ? (nearCenter ? '#ffffff' : '#fde047') : (isMajor ? 'rgba(255,255,255,0.55)' : 'rgba(255,255,255,0.22)');
          ctx.lineWidth = isZero ? 2.8 : (isMajor ? 1.4 : 0.9);
          ctx.beginPath();
          ctx.moveTo(Math.cos(a) * r1, Math.sin(a) * r1);
          ctx.lineTo(Math.cos(a) * r2, Math.sin(a) * r2);
          ctx.stroke();
        }

        // 0° 中心锁死微光点
        if (nearCenter) {
          ctx.save();
          ctx.globalCompositeOperation = 'lighter';
          const cg = ctx.createRadialGradient(0, -arcR, 1, 0, -arcR, 14);
          cg.addColorStop(0, 'rgba(254, 240, 138, 0.9)');
          cg.addColorStop(1, 'rgba(254, 240, 138, 0)');
          ctx.fillStyle = cg;
          ctx.beginPath();
          ctx.arc(0, -arcR, 14, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // 0° 微弱垂直参考线
        ctx.strokeStyle = 'rgba(253, 224, 71, 0.16)';
        ctx.setLineDash([3, 5]);
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, -arcR - 14);
        ctx.lineTo(0, -arcR - 86);
        ctx.stroke();
        ctx.setLineDash([]);

        // 随摆钟转动的短程光学准星
        const beamLen = 170;
        const beamGrad = ctx.createLinearGradient(0, -34, Math.sin(rad) * beamLen, -Math.cos(rad) * beamLen);
        beamGrad.addColorStop(0, nearCenter ? 'rgba(254, 240, 138, 0.9)' : 'rgba(248, 113, 113, 0.68)');
        beamGrad.addColorStop(1, 'rgba(248, 113, 113, 0)');
        ctx.strokeStyle = beamGrad;
        ctx.lineWidth = nearCenter ? 2.6 : 1.8;
        ctx.beginPath();
        ctx.moveTo(Math.sin(rad) * 34, -Math.cos(rad) * 34);
        ctx.lineTo(Math.sin(rad) * beamLen, -Math.cos(rad) * beamLen);
        ctx.stroke();

        ctx.restore();
      }

      if (this.state === 'exploding' || this.state === 'result') return;

      const drawRad = (this.state === 'aim' || this.state === 'relay_aim')
        ? (this.angleDeg * Math.PI) / 180
        : this.rocket.angleRad;

      ctx.save();
      ctx.translate(rx, ry);
      ctx.rotate(drawRad);

      // 飞行多层次炽热马赫环喷射尾焰
      if (this.state === 'flying') {
        const flicker = 0.86 + Math.random() * 0.34;
        const flameH = (56 + Math.min(this.rocket.speed * 0.024, 44)) * flicker;
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        // 外层橙红焰
        const fOuter = ctx.createLinearGradient(0, 18, 0, 18 + flameH);
        fOuter.addColorStop(0, '#fef08a');
        fOuter.addColorStop(0.42, '#f97316');
        fOuter.addColorStop(1, 'rgba(239, 68, 68, 0)');
        ctx.fillStyle = fOuter;
        ctx.beginPath();
        ctx.moveTo(-8.5, 18);
        ctx.quadraticCurveTo(0, 18 + flameH * 1.15, 8.5, 18);
        ctx.closePath();
        ctx.fill();
        // 内层炽白核心焰
        const fInner = ctx.createLinearGradient(0, 18, 0, 18 + flameH * 0.58);
        fInner.addColorStop(0, '#ffffff');
        fInner.addColorStop(0.6, '#fef9c3');
        fInner.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = fInner;
        ctx.beginPath();
        ctx.moveTo(-4.2, 18);
        ctx.quadraticCurveTo(0, 18 + flameH * 0.65, 4.2, 18);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      // 1. 精细天然竹签尾杆（明暗立体 + 竹节）
      ctx.fillStyle = '#d6b076';
      ctx.fillRect(-1.8, 17, 3.6, 36);
      ctx.fillStyle = '#8b6836';
      ctx.fillRect(0.2, 17, 1.6, 36);
      ctx.fillStyle = '#6b4d22';
      ctx.fillRect(-2.1, 30, 4.2, 1.8);
      ctx.fillRect(-2.1, 44, 4.2, 1.6);

      // 2. 主角级 3D 圆柱质感冲天炮身（支持解锁「2027 鎏金限定炮身」）
      const bodyGrad = ctx.createLinearGradient(-10, 0, 10, 0);
      if (this.goldenSkin) {
        bodyGrad.addColorStop(0, '#78350f');
        bodyGrad.addColorStop(0.24, '#f59e0b');
        bodyGrad.addColorStop(0.44, '#fef9c3');
        bodyGrad.addColorStop(0.66, '#d97706');
        bodyGrad.addColorStop(1, '#451a03');
      } else {
        bodyGrad.addColorStop(0, '#5c0c0c');
        bodyGrad.addColorStop(0.22, '#dc2626');
        bodyGrad.addColorStop(0.42, '#ff7b7b');
        bodyGrad.addColorStop(0.62, '#b91c1c');
        bodyGrad.addColorStop(1, '#360606');
      }
      ctx.fillStyle = bodyGrad;
      ctx.beginPath();
      ctx.roundRect(-9.5, -18, 19, 36, 3);
      ctx.fill();

      // 螺旋烫金丝带纹理
      ctx.strokeStyle = 'rgba(254, 240, 138, 0.52)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(-9.5, -5);
      ctx.lineTo(9.5, -11);
      ctx.moveTo(-9.5, 7);
      ctx.lineTo(9.5, 1);
      ctx.stroke();

      // 金属反光双层祥云金箍
      const goldRing = ctx.createLinearGradient(-10, 0, 10, 0);
      goldRing.addColorStop(0, '#78350f');
      goldRing.addColorStop(0.35, '#fef9c3');
      goldRing.addColorStop(0.68, '#f59e0b');
      goldRing.addColorStop(1, '#5c280a');
      ctx.fillStyle = goldRing;
      ctx.fillRect(-9.5, -15, 19, 3.2);
      ctx.fillRect(-9.5, 13, 19, 3.2);

      // 炮身菱形金框 “27” 徽章
      ctx.fillStyle = '#7f1d1d';
      ctx.beginPath();
      ctx.arc(0, 0, 6.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillStyle = '#fef08a';
      ctx.font = '900 7.8px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('27', 0, 2.8);

      // 3. 金属抛光尖锥炮头（带高光棱线）
      const noseGrad = ctx.createLinearGradient(-11.5, -28, 11.5, -28);
      noseGrad.addColorStop(0, '#6b2f0b');
      noseGrad.addColorStop(0.28, '#fef9c3');
      noseGrad.addColorStop(0.52, '#f59e0b');
      noseGrad.addColorStop(0.85, '#b45309');
      noseGrad.addColorStop(1, '#451a03');
      ctx.fillStyle = noseGrad;
      ctx.beginPath();
      ctx.moveTo(0, -39);
      ctx.lineTo(11.5, -17);
      ctx.lineTo(-11.5, -17);
      ctx.closePath();
      ctx.fill();

      // 4. 瞄准时尾部引信明火火星
      if (this.state === 'aim') {
        ctx.strokeStyle = '#a8a29e';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(3, 17);
        ctx.quadraticCurveTo(6, 22, 4, 26);
        ctx.stroke();

        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        const fg = ctx.createRadialGradient(4, 26, 0.5, 4, 26, 10 + Math.random() * 4);
        fg.addColorStop(0, '#ffffff');
        fg.addColorStop(0.42, '#fde047');
        fg.addColorStop(1, 'rgba(251, 146, 60, 0)');
        ctx.fillStyle = fg;
        ctx.beginPath();
        ctx.arc(4, 26, 13, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      ctx.restore();
    }

    _drawParticles(ctx) {
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';

      for (const p of this.sparks) {
        const sy = this.wy(p.y);
        if (sy < -40 || sy > this.viewH + 40) continue;
        ctx.globalAlpha = clamp(p.life / p.maxLife, 0, 1);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, sy, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      // 前景电影级多段弯曲拖尾礼花
      for (const p of this.fireworks) {
        const sy = this.wy(p.y);
        if (sy < -80 || sy > this.viewH + 80) continue;
        const ratio = clamp(p.life / p.maxLife, 0, 1);
        let a = ratio;
        if (p.strobe && Math.random() > 0.6) a *= 0.28;
        const col = ratio > 0.62 ? p.pal.mid : p.pal.outer;
        const h = p.hist;
        ctx.lineCap = 'round';
        for (let j = 1; j < h.length; j++) {
          const sr = j / h.length;
          ctx.globalAlpha = a * sr * 0.88;
          ctx.strokeStyle = col;
          ctx.lineWidth = p.size * sr;
          ctx.beginPath();
          ctx.moveTo(h[j - 1].x, this.wy(h[j - 1].y));
          ctx.lineTo(h[j].x, this.wy(h[j].y));
          ctx.stroke();
        }
        ctx.globalAlpha = a;
        ctx.fillStyle = p.pal.core;
        ctx.beginPath();
        ctx.arc(p.x, sy, p.size * 0.68, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      for (const c of this.confetti) {
        const sy = this.wy(c.y);
        if (sy < -30 || sy > this.viewH + 30) continue;
        ctx.save();
        ctx.globalAlpha = clamp(c.life / c.maxLife, 0, 1);
        ctx.translate(c.x, sy);
        ctx.rotate(c.rot);
        ctx.fillStyle = c.color;
        ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
        ctx.restore();
      }

      for (const ft of this.floatingTexts) {
        const sy = this.wy(ft.y);
        ctx.save();
        ctx.globalAlpha = clamp(ft.life / ft.maxLife, 0, 1);
        ctx.font = `900 ${ft.size}px -apple-system, "PingFang SC", sans-serif`;
        ctx.textAlign = 'center';
        ctx.lineWidth = 4;
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.8)';
        ctx.strokeText(ft.text, ft.x, sy);
        ctx.fillStyle = ft.color;
        ctx.fillText(ft.text, ft.x, sy);
        ctx.restore();
      }

      // 烟花炸开瞬间在夜空中央绽放的流金新年祝福语
      if (this.explosionBlessing) {
        const eb = this.explosionBlessing;
        const t = eb.age;
        const easeOut = 1 - Math.pow(1 - clamp(t / 0.42, 0, 1), 3);
        const fadeOut = t > 1.75 ? clamp(1 - (t - 1.75) / 0.45, 0, 1) : 1;
        const alpha = easeOut * fadeOut;
        if (alpha > 0.01) {
          const sy = clamp(this.wy(eb.y) - easeOut * 18, 125, this.viewH - 180);
          const scale = 0.72 + easeOut * 0.28;
          ctx.save();
          ctx.translate(eb.x, sy);
          ctx.scale(scale, scale);

          // 背后暖红鎏金烟花光晕
          ctx.save();
          ctx.globalCompositeOperation = 'lighter';
          ctx.globalAlpha = alpha * 0.7;
          const halo = ctx.createRadialGradient(0, 0, 8, 0, 0, 118);
          halo.addColorStop(0, 'rgba(254, 240, 138, 0.52)');
          halo.addColorStop(0.5, 'rgba(239, 68, 68, 0.26)');
          halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.ellipse(0, 0, 128, 46, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();

          // 祝福主标题（鎏金渐变 + 深红描边 + 发光投影）
          ctx.globalAlpha = alpha;
          ctx.textAlign = 'center';
          ctx.font = '900 22px "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", serif';
          ctx.shadowColor = 'rgba(250, 204, 21, 0.85)';
          ctx.shadowBlur = 14;
          ctx.lineWidth = 5;
          ctx.strokeStyle = 'rgba(92, 12, 12, 0.92)';
          ctx.strokeText(eb.text, 0, 0);

          const textGrad = ctx.createLinearGradient(0, -18, 0, 8);
          textGrad.addColorStop(0, '#ffffff');
          textGrad.addColorStop(0.45, '#fef08a');
          textGrad.addColorStop(1, '#f59e0b');
          ctx.fillStyle = textGrad;
          ctx.fillText(eb.text, 0, 0);

          // 副标题：冲破层数与偏角
          ctx.shadowBlur = 6;
          ctx.font = '800 12.5px -apple-system, "PingFang SC", sans-serif';
          ctx.lineWidth = 3.5;
          ctx.strokeStyle = 'rgba(0, 0, 0, 0.85)';
          ctx.strokeText(eb.sub, 0, 24);
          ctx.fillStyle = '#ffedd5';
          ctx.fillText(eb.sub, 0, 24);

          ctx.restore();
        }
      }
    }

    /** 漂浮暖金微尘 + 电影感四角柔暗角 + 高速冲刺流光速度线 */
    _drawAtmosphereOverlay(ctx) {
      // 漂浮冬夜暖光微尘/余烬
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (const m of this.motes) {
        ctx.globalAlpha = 0.28;
        ctx.fillStyle = m.warm ? '#fde68a' : '#bae6fd';
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // 高速攀升时的动感流光速度线
      if (this.state === 'flying' && this.rocket.speed > 1200) {
        const intensity = clamp((this.rocket.speed - 1200) / 1800, 0, 1) * 0.22;
        ctx.strokeStyle = `rgba(254, 240, 138, ${intensity})`;
        ctx.lineWidth = 1.2;
        const t = performance.now() * 0.01;
        for (let i = 0; i < 8; i++) {
          const sx = SHAFT_LEFT + 14 + hash2D(i, Math.floor(t)) * (SHAFT_RIGHT - SHAFT_LEFT - 28);
          const sy = hash2D(i + 19, Math.floor(t)) * this.viewH;
          ctx.beginPath();
          ctx.moveTo(sx, sy);
          ctx.lineTo(sx, sy + 45 + intensity * 120);
          ctx.stroke();
        }
      }
      ctx.restore();

      // 柔和电影暗角 (Vignette)
      const vig = ctx.createRadialGradient(
        this.viewW / 2, this.viewH * 0.48, this.viewW * 0.36,
        this.viewW / 2, this.viewH * 0.48, this.viewH * 0.72
      );
      vig.addColorStop(0, 'rgba(0,0,0,0)');
      vig.addColorStop(1, 'rgba(0,0,0,0.42)');
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, this.viewW, this.viewH);
    }

    generateShareCard(result) {
      const W = 750, H = 1080;
      const off = document.createElement('canvas');
      off.width = W; off.height = H;
      const c = off.getContext('2d');

      const bg = c.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, '#7f1d1d');
      bg.addColorStop(0.5, '#991b1b');
      bg.addColorStop(1, '#450a0a');
      c.fillStyle = bg;
      c.fillRect(0, 0, W, H);

      c.strokeStyle = '#facc15'; c.lineWidth = 6; c.strokeRect(32, 32, W - 64, H - 64);
      c.strokeStyle = 'rgba(254, 240, 138, 0.45)'; c.lineWidth = 2; c.strokeRect(46, 46, W - 92, H - 92);

      c.fillStyle = '#fde047'; c.font = '700 26px -apple-system, "PingFang SC", sans-serif'; c.textAlign = 'center';
      c.fillText('2027 元旦跨年限定 · 一飞冲天开运签', W / 2, 118);

      c.fillStyle = '#facc15'; c.beginPath(); c.roundRect(W / 2 - 96, 146, 192, 46, 23); c.fill();
      c.fillStyle = '#7f1d1d'; c.font = '900 24px -apple-system, "PingFang SC", sans-serif'; c.fillText(result.fortune.badge, W / 2, 178);

      c.fillStyle = '#ffffff'; c.font = '900 132px ui-monospace, SFMono-Regular, sans-serif'; c.fillText(`${result.floor}`, W / 2, 342);
      c.fillStyle = '#fde68a'; c.font = '800 32px -apple-system, "PingFang SC", sans-serif'; c.fillText('冲破楼层 (F)', W / 2, 392);

      const drawStatBox = (x, label, val) => {
        c.fillStyle = 'rgba(0, 0, 0, 0.3)'; c.beginPath(); c.roundRect(x, 434, 290, 118, 18); c.fill();
        c.strokeStyle = 'rgba(250, 204, 21, 0.48)'; c.lineWidth = 2; c.stroke();
        c.fillStyle = '#fca5a5'; c.font = '600 22px -apple-system, "PingFang SC", sans-serif'; c.fillText(label, x + 145, 476);
        c.fillStyle = '#fef08a'; c.font = '900 40px ui-monospace, monospace'; c.fillText(val, x + 145, 528);
      };
      drawStatBox(72, '出手偏角', `${result.angleDeg.toFixed(2)}°`);
      drawStatBox(388, '击败全网放炮手', `${result.beatPercent}%`);

      c.fillStyle = '#fef08a'; c.font = '900 42px -apple-system, "PingFang SC", sans-serif'; c.fillText(result.fortune.title, W / 2, 646);
      c.fillStyle = '#ffedd5'; c.font = '600 26px -apple-system, "PingFang SC", sans-serif'; c.fillText(result.fortune.poem, W / 2, 712);

      c.fillStyle = 'rgba(254, 240, 138, 0.14)'; c.beginPath(); c.roundRect(72, 760, W - 144, 128, 18); c.fill();
      c.fillStyle = '#fde047'; c.font = '800 28px -apple-system, "PingFang SC", sans-serif'; c.fillText('2027 新年寄语', W / 2, 808);
      c.fillStyle = '#ffffff'; c.font = '600 25px -apple-system, "PingFang SC", sans-serif'; c.fillText(result.fortune.blessing, W / 2, 856);

      c.fillStyle = 'rgba(254, 215, 170, 0.88)'; c.font = '600 22px -apple-system, "PingFang SC", sans-serif'; c.fillText(`解锁烟花：${result.fortune.fireworkName}`, W / 2, 956);
      c.fillStyle = 'rgba(253, 224, 71, 0.72)'; c.font = '600 20px -apple-system, "PingFang SC", sans-serif'; c.fillText('《2027一飞冲天》· 跨年放一发烟花，看你能冲几层', W / 2, 1006);
      return off.toDataURL('image/png');
    }

    _loop(ts) {
      const parent = this.canvas.parentElement;
      if (parent && parent.clientWidth > 10 && parent.clientHeight > 10) {
        if (Math.abs(parent.clientWidth - (this._lastCw || 0)) > 2 || Math.abs(parent.clientHeight - (this._lastCh || 0)) > 2) {
          this._resize();
        }
      }
      const dt = Math.min(0.05, Math.max(0.001, (ts - this.lastTs) / 1000));
      this.lastTs = ts;
      try {
        this._update(dt);
        this._render();
      } catch (err) {
        if (!this._errShown) {
          this._errShown = true;
          console.error('[2027一飞冲天] render error:', err);
        }
      }
      requestAnimationFrame(this._loop);
    }
  }

  global.NewYearRocketGame = NewYearRocketGame;
})(window);
