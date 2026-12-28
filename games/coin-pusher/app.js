(() => {
  // =========================================================
  // 1. High-Impact Arcade Metallic Audio + Haptics
  // =========================================================
  let lastHapticAt = 0;
  function haptic(ms) {
    if (ms === undefined) ms = 12;
    const now = Date.now();
    if (now - lastHapticAt < 65) return;
    lastHapticAt = now;

    const miniTool = window.xhs && window.xhs.miniTool;
    if (miniTool) {
      try {
        if (Array.isArray(ms) || ms >= 60) {
          if (typeof miniTool.vibrateLong === 'function') {
            miniTool.vibrateLong().catch(function () {});
            return;
          }
          if (typeof miniTool.vibrateShort === 'function') {
            miniTool.vibrateShort({ type: 'heavy' }).catch(function () {});
            return;
          }
        } else if (typeof miniTool.vibrateShort === 'function') {
          const type = ms >= 20 ? 'medium' : 'light';
          miniTool.vibrateShort({ type: type }).catch(function () {});
          return;
        }
      } catch (_) {}
    }

    if (navigator.vibrate) {
      try { navigator.vibrate(ms); } catch (_) {}
    }
  }

  class SoundFX {
    constructor() { this.ctx = null; this.on = true; this.lastClink = 0; }
    ensure() {
      if (!this.ctx) {
        const C = window.AudioContext || window.webkitAudioContext;
        if (C) this.ctx = new C();
      }
      if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
    }
    playInsert() {
      if (!this.on) return; this.ensure(); if (!this.ctx) return;
      const t = this.ctx.currentTime;
      [1750, 2650].forEach((f, idx) => {
        const o = this.ctx.createOscillator(), g = this.ctx.createGain();
        o.type = idx === 0 ? 'triangle' : 'sine';
        o.frequency.setValueAtTime(f, t);
        o.frequency.exponentialRampToValueAtTime(f * 1.18, t + 0.04);
        g.gain.setValueAtTime(idx === 0 ? 0.12 : 0.06, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.075);
        o.connect(g); g.connect(this.ctx.destination); o.start(t); o.stop(t + 0.08);
      });
    }
    playPeg() {
      if (!this.on) return; this.ensure(); if (!this.ctx) return;
      const t = this.ctx.currentTime, o = this.ctx.createOscillator(), g = this.ctx.createGain();
      o.type = 'sine'; o.frequency.setValueAtTime(2300 + Math.random() * 650, t);
      g.gain.setValueAtTime(0.045, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.035);
      o.connect(g); g.connect(this.ctx.destination); o.start(t); o.stop(t + 0.04);
    }
    // Rising harmonic cascade chime — gets MORE euphoric as combo climbs!
    playWin(combo = 1) {
      if (!this.on) return; this.ensure(); if (!this.ctx) return;
      const t = this.ctx.currentTime; if (t - this.lastClink < 0.024) return; this.lastClink = t;
      const scale = [1318, 1480, 1661, 1760, 1975, 2217, 2489, 2637, 2960, 3136];
      const base = scale[Math.min(combo - 1, scale.length - 1)] + (Math.random() - 0.5) * 40;
      [1, 1.5, 2.02].forEach((m, i) => {
        const o = this.ctx.createOscillator(), g = this.ctx.createGain();
        o.type = i === 0 ? 'sine' : 'triangle';
        o.frequency.setValueAtTime(base * m, t);
        o.frequency.exponentialRampToValueAtTime(base * m * 1.04, t + 0.14);
        g.gain.setValueAtTime(i === 0 ? 0.15 : 0.055, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.19);
        o.connect(g); g.connect(this.ctx.destination); o.start(t); o.stop(t + 0.2);
      });
    }
    playTowerCrash() {
      if (!this.on) return; this.ensure(); if (!this.ctx) return;
      const t = this.ctx.currentTime;
      // Rapid metallic avalanche shimmer!
      [880, 1174, 1396, 1760, 2093, 2637].forEach((f, idx) => {
        const o = this.ctx.createOscillator(), g = this.ctx.createGain();
        o.type = 'triangle';
        o.frequency.setValueAtTime(f, t + idx * 0.038);
        g.gain.setValueAtTime(0.14, t + idx * 0.038);
        g.gain.exponentialRampToValueAtTime(0.001, t + idx * 0.038 + 0.22);
        o.connect(g); g.connect(this.ctx.destination);
        o.start(t + idx * 0.038); o.stop(t + idx * 0.038 + 0.23);
      });
    }
    playEat() {
      if (!this.on) return; this.ensure(); if (!this.ctx) return;
      const t = this.ctx.currentTime, o = this.ctx.createOscillator(), g = this.ctx.createGain();
      o.type = 'sine'; o.frequency.setValueAtTime(300, t); o.frequency.exponentialRampToValueAtTime(120, t + 0.11);
      g.gain.setValueAtTime(0.08, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.12);
      o.connect(g); g.connect(this.ctx.destination); o.start(t); o.stop(t + 0.13);
    }
    playSlotTick() {
      if (!this.on) return; this.ensure(); if (!this.ctx) return;
      const t = this.ctx.currentTime, o = this.ctx.createOscillator(), g = this.ctx.createGain();
      o.type = 'square'; o.frequency.setValueAtTime(720, t);
      g.gain.setValueAtTime(0.035, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.028);
      o.connect(g); g.connect(this.ctx.destination); o.start(t); o.stop(t + 0.03);
    }
    playJackpot() {
      if (!this.on) return; this.ensure(); if (!this.ctx) return;
      const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98], t = this.ctx.currentTime;
      notes.forEach((f, idx) => {
        const o = this.ctx.createOscillator(), g = this.ctx.createGain();
        o.type = 'triangle'; o.frequency.setValueAtTime(f, t + idx * 0.055);
        g.gain.setValueAtTime(0.13, t + idx * 0.055);
        g.gain.exponentialRampToValueAtTime(0.001, t + idx * 0.055 + 0.24);
        o.connect(g); g.connect(this.ctx.destination);
        o.start(t + idx * 0.055); o.stop(t + idx * 0.055 + 0.25);
      });
    }
    playThud() {
      if (!this.on) return; this.ensure(); if (!this.ctx) return;
      const t = this.ctx.currentTime, o = this.ctx.createOscillator(), g = this.ctx.createGain();
      o.type = 'sawtooth'; o.frequency.setValueAtTime(120, t); o.frequency.exponentialRampToValueAtTime(32, t + 0.24);
      g.gain.setValueAtTime(0.26, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.26);
      o.connect(g); g.connect(this.ctx.destination); o.start(t); o.stop(t + 0.27);
    }
    playSlapMachine() {
      if (!this.on) return; this.ensure(); if (!this.ctx) return;
      const t = this.ctx.currentTime;
      // 1) Crisp palm slap noise burst ("啪!")
      const bufLen = Math.floor(this.ctx.sampleRate * 0.08);
      const buf = this.ctx.createBuffer(1, bufLen, this.ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < bufLen; i++) data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufLen * 0.28));
      const noise = this.ctx.createBufferSource();
      noise.buffer = buf;
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass'; filter.frequency.setValueAtTime(1200, t); filter.Q.setValueAtTime(0.9, t);
      const ng = this.ctx.createGain();
      ng.gain.setValueAtTime(0.42, t); ng.gain.exponentialRampToValueAtTime(0.001, t + 0.085);
      noise.connect(filter); filter.connect(ng); ng.connect(this.ctx.destination);
      noise.start(t);

      // 2) Hollow cabinet heavy boom ("咚——!")
      const boom = this.ctx.createOscillator(), bg = this.ctx.createGain();
      boom.type = 'triangle';
      boom.frequency.setValueAtTime(135, t); boom.frequency.exponentialRampToValueAtTime(38, t + 0.28);
      bg.gain.setValueAtTime(0.38, t); bg.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
      boom.connect(bg); bg.connect(this.ctx.destination); boom.start(t); boom.stop(t + 0.31);

      // 3) Metallic coin bed rattle inside the machine ("哗啦!")
      for (let k = 0; k < 5; k++) {
        const ct = t + 0.04 + k * 0.028;
        const co = this.ctx.createOscillator(), cg = this.ctx.createGain();
        co.type = 'sine'; co.frequency.setValueAtTime(1600 + Math.random() * 1100, ct);
        cg.gain.setValueAtTime(0.06, ct); cg.gain.exponentialRampToValueAtTime(0.001, ct + 0.07);
        co.connect(cg); cg.connect(this.ctx.destination); co.start(ct); co.stop(ct + 0.075);
      }
    }
  }

  const sfx = new SoundFX();

  // =========================================================
  // 2. DOM Setup
  // =========================================================
  const cabinetEl = document.getElementById('cabinetEl');
  const slapHandFx = document.getElementById('slapHandFx');
  const slapImpact = document.getElementById('slapImpact');
  const canvas = document.getElementById('gameCanvas');
  const ctx = canvas.getContext('2d');
  const stageWrap = document.getElementById('stageWrap');
  const valCoins = document.getElementById('valCoins');
  const valWon = document.getElementById('valWon');
  const valLost = document.getElementById('valLost');
  const toastEl = document.getElementById('toastEl');
  const guidePill = document.getElementById('guidePill');
  const comboBanner = document.getElementById('comboBanner');
  const comboBig = document.getElementById('comboBig');
  const comboSub = document.getElementById('comboSub');

  const btnSound = document.getElementById('btnSound');
  const btnReceipt = document.getElementById('btnReceipt');
  const btnShake = document.getElementById('btnShake');
  const shakeSub = document.getElementById('shakeSub');
  const btnDrop = document.getElementById('btnDrop');
  const btnBurst = document.getElementById('btnBurst');
  const btnWall = document.getElementById('btnWall');
  const wallSub = document.getElementById('wallSub');

  const receiptModal = document.getElementById('receiptModal');
  const btnClose = document.getElementById('btnClose');
  const btnReset = document.getElementById('btnReset');

  const bulbRow = document.getElementById('bulbRow');
  const bulbs = [];
  for (let i = 0; i < 16; i++) {
    const b = document.createElement('span');
    b.className = 'bulb';
    bulbRow.appendChild(b);
    bulbs.push(b);
  }

  let toastTimer = null;
  function showToast(msg, ms = 2100) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), ms);
  }

  const bossEggFx = document.getElementById('bossEggFx');
  const bossEggBubble = document.getElementById('bossEggBubble');
  const bossEggImg = document.getElementById('bossEggImg');
  const BOSS_EGG_CFG = {
    heart: {
      src: './assets/boss-heartattack.png',
      cls: 'egg-heart',
      lines: [
        '💔 老板心梗了！别推了求你了！',
        '💔 老板捂胸口：我房租还没交啊！',
        '💔 老板快晕过去了：这波血亏！！'
      ]
    },
    unplug: {
      src: './assets/boss-unplug.png',
      cls: 'egg-unplug',
      lines: [
        '🔌 老板偷偷摸到后面准备拔电源了！',
        '⚡ 老板：再喷币我就拉电闸了啊！'
      ]
    },
    angry: {
      src: './assets/boss-angry.png',
      cls: 'egg-angry',
      lines: [
        '📢 监控拍着呢！别拍我机器！',
        '📢 再拍一下赔修机费啊喂！',
        '🚨 保安！有人在暴力拍机子！'
      ]
    },
    laugh: {
      src: './assets/boss-laugh.png',
      cls: 'egg-laugh',
      lines: [
        '🤑 吃币口吃饱啦！谢谢老板大气~',
        '🤑 老板数钱偷笑：今天又赚翻了！',
        '🤑 老板：多投点多投点，机子饿着呢~'
      ]
    }
  };
  // Preload boss easter-egg stickers so first popup has zero lag
  Object.keys(BOSS_EGG_CFG).forEach(function (k) {
    const img = new Image();
    img.src = BOSS_EGG_CFG[k].src;
  });

  let bossEggTimer = null;
  let lastBossEggAt = 0;
  const lastBossTypeAt = { heart: 0, unplug: 0, angry: 0, laugh: 0 };
  function triggerBossEgg(type, customText, force) {
    if (!bossEggFx || !bossEggImg || !bossEggBubble) return;
    const cfg = BOSS_EGG_CFG[type];
    if (!cfg) return;
    const now = Date.now();
    if (!force) {
      if (now - lastBossEggAt < 8000) return;
      if (now - (lastBossTypeAt[type] || 0) < 18000) return;
    }
    lastBossEggAt = now;
    lastBossTypeAt[type] = now;

    bossEggImg.src = cfg.src;
    bossEggBubble.textContent = customText || cfg.lines[Math.floor(Math.random() * cfg.lines.length)];
    bossEggFx.classList.remove('egg-heart', 'egg-unplug', 'egg-angry', 'egg-laugh');
    void bossEggFx.offsetWidth;
    bossEggFx.classList.add(cfg.cls);

    clearTimeout(bossEggTimer);
    bossEggTimer = setTimeout(function () {
      bossEggFx.classList.remove('egg-heart', 'egg-unplug', 'egg-angry', 'egg-laugh');
    }, 2400);
  }

  let comboBannerTimer = null;
  function showComboBanner(combo) {
    if (combo < 3) return;
    let title = `爽！×${combo}`;
    let sub = '连落爆币！';
    if (combo >= 12) {
      title = `老板心梗！×${combo}`; sub = '🔥 超级金币瀑布！！';
      triggerBossEgg('heart', `💔 老板心梗发作！×${combo} 连爆币！！`, false);
    } else if (combo >= 8) {
      title = `金币雪崩！×${combo}`; sub = '哗啦啦停不下来！';
    } else if (combo >= 5) {
      title = `哗啦啦！×${combo}`; sub = '推爽了！！';
    }

    comboBig.textContent = title;
    comboSub.textContent = sub;
    comboBanner.classList.add('show');
    clearTimeout(comboBannerTimer);
    comboBannerTimer = setTimeout(() => comboBanner.classList.remove('show'), 950);
  }

  // =========================================================
  // 3. 3D Cabinet Perspective Geometry
  // =========================================================
  const W = 360;
  const H = 600;
  const DECK_BACK_Y = 196;
  const DECK_FRONT_Y = 486;
  const TRAY_BOTTOM_Y = 584;
  const DECK_HALF_W_BACK = 110;
  const DECK_HALF_W_FRONT = 150;

  const SHELF_Z = 22;
  const PUSHER_MIN_V = 0.16;
  const PUSHER_MAX_V = 0.43;

  function project(u, v, z = 0) {
    const cv = Math.max(-0.2, Math.min(1.4, v));
    const pv = Math.pow(Math.max(0, cv), 1.1);
    const halfW = DECK_HALF_W_BACK + (DECK_HALF_W_FRONT - DECK_HALF_W_BACK) * pv;
    return {
      x: W / 2 + u * halfW,
      y: DECK_BACK_Y + (DECK_FRONT_Y - DECK_BACK_Y) * pv - z,
      s: 0.76 + 0.36 * pv,
      halfW,
    };
  }

  // Pegboard pins (30px side clearance so coins never wedge!)
  const PEGS = [];
  [
    { y: 118, xs: [-66, -33, 0, 33, 66] },
    { y: 142, xs: [-50, -17, 17, 50] },
  ].forEach(r => r.xs.forEach(dx => PEGS.push({ x: W / 2 + dx, y: r.y, r: 4.2, flash: 0 })));

  const SLOT_SYMBOLS = ['🪙', '⭐', '🎁', '🛡️', '7️⃣'];
  const TOKEN_STAMPS = ['游', '★', '兴', 'PLAY', '旺'];

  // =========================================================
  // 4. Game State (High-Volatility: Big Dopamine Spikes + Real Loss!)
  // =========================================================
  const START_COINS = 30;
  const WIN_GOAL = 80;

  const state = {
    coins: START_COINS,
    dropped: 0,
    won: 0,
    eaten: 0,
    slotsWon: 0,
    shakesUsed: 0,
    combo: 0,
    maxCombo: 0,
    comboTimer: 0,

    gameOver: false,
    wonGoalReached: false,
    settleIdleTime: 0,

    feverTime: 0,
    feverTick: 0,
    flashAlpha: 0,        // Golden screen-edge flash on big hits!

    wallTime: 0,
    wallLift: 0,          // 0..1 smooth mechanical guardrail extension
    shakeCD: 0,

    pusherPhase: -Math.PI / 2,
    pusherV: PUSHER_MIN_V,
    prevPusherV: PUSHER_MIN_V,

    basketX: W / 2,
    basketDir: 1,
    basketW: 44,
    basketY: 170,

    aimX: W / 2,
    hasPlayed: false,
    screenShake: 0,

    slot: {
      spinning: false, timer: 0,
      reels: ['🪙', '7️⃣', '🪙'], targets: ['🪙', '⭐', '🎁'],
      spinTick: 0, bannerText: '投币进摇奖口 · 777狂暴币雨', bannerFlash: 0,
    },

    backboardCoins: [],
    tableItems: [],
    chuteItems: [],
    trayPile: [],
    particles: [],
    popups: [],
  };

  let uid = 1;

  function makeCoin(u, v, tier = 0, variant = 'silver', stackCount = 1) {
    const isTower = variant === 'tower';
    const isGold = variant === 'gold';
    const isEgg = variant === 'egg';
    return {
      id: uid++,
      kind: variant, // 'silver' | 'gold' | 'tower' | 'egg'
      u, v, vu: 0, vv: 0,
      tier,
      stackCount,    // Visually stacked height (tower = 4-coin stack that explodes into avalanche!)
      z: tier === 1 ? SHELF_Z : 0,
      vz: 0,
      r: isEgg ? 0.125 : (isTower ? 0.112 : (isGold ? 0.098 : 0.088)),
      value: isEgg ? 6 : (isTower ? 6 : (isGold ? 3 : 1)),
      weight: isEgg ? 1.8 : (isTower ? 1.7 : (isGold ? 1.3 : 1.0)),
      stamp: isTower ? '塔' : (isGold ? '3×' : TOKEN_STAMPS[Math.floor(Math.random() * TOKEN_STAMPS.length)]),
      wobble: 0,
    };
  }

  function seedBoard() {
    state.backboardCoins = [];
    state.tableItems = [];
    state.chuteItems = [];
    state.trayPile = [];
    state.particles = [];
    state.popups = [];

    // Upper shelf: 6 coins resting in equilibrium
    for (let i = 0; i < 6; i++) {
      const u = -0.66 + (i / 5) * 1.32 + (Math.random() - 0.5) * 0.04;
      state.tableItems.push(makeCoin(u, 0.092, 1, 'silver', 1));
    }

    // Lower main deck: packed right up to the edge with TEMPTING COIN TOWERS & GOLDEN EGG!
    const rows = [
      { v: 0.54, n: 7 },
      { v: 0.66, n: 7 },
      { v: 0.78, n: 7 },
      { v: 0.90, n: 6 },
    ];
    rows.forEach((row, rIdx) => {
      for (let i = 0; i < row.n; i++) {
        const frac = row.n === 1 ? 0.5 : i / (row.n - 1);
        const u = -0.64 + frac * 1.28 + (Math.random() - 0.5) * 0.03;
        const v = row.v + (Math.random() - 0.5) * 0.012;
        const isGold = (rIdx === 2 && i === 2) || (rIdx === 3 && i === 4);
        state.tableItems.push(makeCoin(u, v, 0, isGold ? 'gold' : 'silver', 1));
      }
    });

    // Tempting front-row 4-high Coin Tower & Golden Fever Egg hanging near the cliff!
    state.tableItems.push(makeCoin(-0.28, 0.88, 0, 'tower', 4));
    state.tableItems.push(makeCoin(0.28, 0.84, 0, 'egg', 1));

    // Settle in true equilibrium against PUSHER_MAX_V -> 0 coins fall while idle!
    state.pusherV = PUSHER_MAX_V;
    state.prevPusherV = PUSHER_MAX_V;
    for (let k = 0; k < 42; k++) solveTablePhysics(true);

    state.tableItems = state.tableItems.filter(it => it.tier === 1 || it.v <= 0.945);
    for (const it of state.tableItems) { it.vu = 0; it.vv = 0; }

    state.pusherPhase = -Math.PI / 2;
    state.pusherV = PUSHER_MIN_V;
    state.prevPusherV = PUSHER_MIN_V;
  }

  // =========================================================
  // 5. Actions: Fast Drop, 5x Burst, Fever, Slot Machine
  // =========================================================
  function dropCoin(screenX, free = false, variant = 'silver') {
    if (state.gameOver && !free) return false;
    if (!free) {
      if (state.coins < 1) {
        showToast('没游戏币了！等待台面最后落币...');
        return false;
      }
      state.coins -= 1;
      state.dropped += 1;
      state.settleIdleTime = 0;
    }

    if (!state.hasPlayed) {
      state.hasPlayed = true;
      guidePill.style.display = 'none';
    }

    const clampedX = Math.max(W / 2 - 90, Math.min(W / 2 + 90, screenX));
    state.aimX = clampedX;

    // Snappy high-speed drop down the backboard!
    state.backboardCoins.push({
      id: uid++,
      x: clampedX,
      y: 100,
      vx: (Math.random() - 0.5) * 42,
      vy: 145, // Fast, punchy drop!
      r: variant === 'gold' ? 10 : 8.8,
      variant,
      stamp: variant === 'gold' ? '3×' : TOKEN_STAMPS[Math.floor(Math.random() * TOKEN_STAMPS.length)],
      hitBasket: false,
    });

    sfx.playInsert();
    haptic(8);
    updateHUD();
    return true;
  }

  function triggerFever(seconds = 4.5, reason = '🔥 狂暴币雨！') {
    state.feverTime = Math.max(state.feverTime, seconds);
    state.feverTick = 0;
    state.wallTime = Math.max(state.wallTime, seconds + 2);
    state.flashAlpha = 0.55;
    state.screenShake = 11;
    sfx.playJackpot();
    haptic([30, 30, 60]);
    showToast(`${reason} 护栏开启 + 免费喷币！`, 2600);
    if (reason && reason.indexOf('777') !== -1) {
      triggerBossEgg('heart', '💔 777狂暴币雨！老板当场心梗！', true);
    } else {
      triggerBossEgg('unplug', '🔌 老板偷偷摸到后面准备拔电源了！', true);
    }
  }

  function triggerSlotMachine() {
    if (state.slot.spinning) return;
    state.slot.spinning = true;
    state.slot.timer = 1.25; // Snappier spin!
    state.slot.spinTick = 0;
    state.slot.bannerText = '🎰 老虎机狂转中...';

    const roll = Math.random();
    if (roll < 0.16) state.slot.targets = ['🪙', '🪙', '🪙'];
    else if (roll < 0.25) state.slot.targets = ['🎁', '🎁', '🎁'];
    else if (roll < 0.31) state.slot.targets = ['🛡️', '🛡️', '🛡️'];
    else if (roll < 0.36) state.slot.targets = ['7️⃣', '7️⃣', '7️⃣'];
    else {
      const a = SLOT_SYMBOLS[Math.floor(Math.random() * SLOT_SYMBOLS.length)];
      let b = SLOT_SYMBOLS[Math.floor(Math.random() * SLOT_SYMBOLS.length)];
      if (b === a) b = SLOT_SYMBOLS[(SLOT_SYMBOLS.indexOf(a) + 1) % SLOT_SYMBOLS.length];
      state.slot.targets = [a, a, b];
    }
  }

  function resolveSlotOutcome() {
    const [a, b, c] = state.slot.targets;
    state.slot.reels = [a, b, c];
    state.slot.bannerFlash = 2.4;

    if (a === b && b === c) {
      state.slotsWon += 1;
      state.flashAlpha = 0.45;
      if (a === '🪙') {
        state.slot.bannerText = '🎉 三连币！喷出 6 枚！';
        sfx.playJackpot();
        showToast('🎰 中奖！连喷 6 枚游戏币！');
        for (let i = 0; i < 6; i++) setTimeout(() => dropCoin(W / 2 + (Math.random() - 0.5) * 110, true, 'silver'), i * 75);
      } else if (a === '🎁') {
        state.slot.bannerText = '🗼 空投前排金币塔！';
        sfx.playJackpot();
        showToast('🎰 中奖！空投一座 4 层金币塔！');
        const t = makeCoin((Math.random() - 0.5) * 0.6, 0.58, 0, 'tower', 4);
        t.z = 55; t.vz = -140;
        state.tableItems.push(t);
      } else if (a === '🛡️') {
        state.slot.bannerText = '🛡️ 护栏开启 12 秒！';
        state.wallTime = Math.max(state.wallTime, 12);
        sfx.playJackpot();
        showToast('🎰 中奖！吃币口关闭 12 秒，趁现在猛推！');
      } else if (a === '7️⃣') {
        state.slot.bannerText = '🔥 777 狂暴币雨！！';
        triggerFever(5.0, '🔥 777 SUPER JACKPOT！');
      }
    } else {
      state.slot.bannerText = '😅 差一格！差点出 777！';
    }
  }

  function addPopup(x, y, text, color = '#fde047', big = false) {
    state.popups.push({ x, y, text, color, life: 1.0, vy: big ? -56 : -44, big });
  }

  function addSparkles(x, y, color = '#fde047', count = 10) {
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const spd = 55 + Math.random() * 110;
      state.particles.push({
        x, y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd - 45,
        r: 2.2 + Math.random() * 3.2, color, life: 0.65 + Math.random() * 0.35,
      });
    }
  }

  function popScoreUI() {
    valCoins.classList.add('pop');
    setTimeout(() => valCoins.classList.remove('pop'), 110);
  }

  // =========================================================
  // 6. Physics Engine (Crisp Avalanche Chains + Real Side Eat-Chutes)
  // =========================================================
  function solveTablePhysics(isSeeding = false) {
    const items = state.tableItems;
    const n = items.length;

    for (let i = 0; i < n; i++) {
      const a = items[i];
      const baseZA = a.tier === 1 ? SHELF_Z : 0;
      if (a.z > baseZA + 7) continue;

      for (let j = i + 1; j < n; j++) {
        const b = items[j];
        if (a.tier !== b.tier) continue;
        const baseZB = b.tier === 1 ? SHELF_Z : 0;
        if (b.z > baseZB + 7) continue;

        let du = b.u - a.u;
        let dv = (b.v - a.v) * 1.02;
        const minD = (a.r + b.r) * 0.95;
        const dSq = du * du + dv * dv;

        if (dSq < minD * minD) {
          let dist = Math.sqrt(dSq);
          if (dist < 0.0005) { du = (Math.random() - 0.5) * 0.01; dv = 0.01; dist = Math.hypot(du, dv); }
          const nu = du / dist, nv = dv / dist, overlap = minD - dist;
          const tw = a.weight + b.weight, rA = b.weight / tw, rB = a.weight / tw;

          // Natural lateral spread toward side eat-chutes + crisp forward push!
          a.u -= nu * overlap * 1.18 * rA;
          a.v -= (nv * overlap * 0.96 * rA) / 1.02;
          b.u += nu * overlap * 1.18 * rB;
          b.v += (nv * overlap * 0.96 * rB) / 1.02;

          if (!isSeeding) {
            const vn = (b.vu - a.vu) * nu + (b.vv - a.vv) * nv;
            if (vn < 0) {
              const imp = -1.12 * vn;
              a.vu -= imp * nu * rA; a.vv -= imp * nv * rA;
              b.vu += imp * nu * rB; b.vv += imp * nv * rB;
            }
          }
        }
      }
    }

    const wallsOn = state.wallTime > 0;
    const pusherSpeedV = Math.max(0, (state.pusherV - state.prevPusherV) * 60);

    for (let i = 0; i < n; i++) {
      const it = items[i];
      const baseZ = it.tier === 1 ? SHELF_Z : 0;
      if (it.z > baseZ + 7) continue;

      if (it.tier === 1) {
        if (it.v < 0.04 + it.r * 0.45) { it.v = 0.04 + it.r * 0.45; if (it.vv < 0) it.vv = 0; }
        if (it.u - it.r < -0.90) { it.u = -0.90 + it.r; it.vu = Math.abs(it.vu) * 0.25; }
        if (it.u + it.r > 0.90) { it.u = 0.90 - it.r; it.vu = -Math.abs(it.vu) * 0.25; }
        if (!isSeeding && it.v > state.pusherV - 0.012) {
          it.tier = 0;
          it.vv = Math.max(it.vv, 0.2);
          it.vz = -50;
        }
      } else {
        const minV = state.pusherV + it.r * 0.72;
        if (it.v < minV) {
          it.v = minV;
          if (!isSeeding && it.vv < pusherSpeedV * 0.85) it.vv = pusherSpeedV * 0.85;
        }

        const inEatChute = it.v > 0.45 && it.v < 0.99;
        if (wallsOn || !inEatChute || isSeeding) {
          if (it.u - it.r < -0.92) { it.u = -0.92 + it.r; if (it.vu < 0) it.vu *= -0.3; }
          if (it.u + it.r > 0.92) { it.u = 0.92 - it.r; if (it.vu > 0) it.vu *= -0.3; }
        } else {
          if (it.u < -0.75) it.vu -= 0.36 * (Math.abs(it.u) - 0.73);
          if (it.u > 0.75) it.vu += 0.36 * (Math.abs(it.u) - 0.73);
        }
      }
    }
  }

  function update(dt) {
    dt = Math.min(dt, 0.04);

    if (state.comboTimer > 0) {
      state.comboTimer -= dt;
      if (state.comboTimer <= 0) state.combo = 0;
    }
    if (state.wallTime > 0) state.wallTime = Math.max(0, state.wallTime - dt);
    state.wallLift += ((state.wallTime > 0 ? 1 : 0) - state.wallLift) * Math.min(1, dt * 11);
    if (state.shakeCD > 0) state.shakeCD = Math.max(0, state.shakeCD - dt);
    if (state.screenShake > 0) state.screenShake = Math.max(0, state.screenShake - dt * 34);
    if (state.flashAlpha > 0) state.flashAlpha = Math.max(0, state.flashAlpha - dt * 1.4);
    if (state.slot.bannerFlash > 0) state.slot.bannerFlash = Math.max(0, state.slot.bannerFlash - dt);

    cabinetEl.classList.toggle('fever-glow', state.feverTime > 0);

    if (state.feverTime > 0) {
      state.feverTime = Math.max(0, state.feverTime - dt);
      state.feverTick += dt;
      if (state.feverTick >= 0.36) {
        state.feverTick = 0;
        dropCoin(W / 2 + (Math.random() - 0.5) * 130, true, Math.random() < 0.2 ? 'gold' : 'silver');
      }
    }

    if (state.slot.spinning) {
      state.slot.timer -= dt; state.slot.spinTick += dt;
      if (state.slot.spinTick >= 0.065) {
        state.slot.spinTick = 0; sfx.playSlotTick();
        for (let r = 0; r < 3; r++) {
          state.slot.reels[r] = state.slot.timer > (2 - r) * 0.32
            ? SLOT_SYMBOLS[Math.floor(Math.random() * SLOT_SYMBOLS.length)]
            : state.slot.targets[r];
        }
      }
      if (state.slot.timer <= 0) { state.slot.spinning = false; resolveSlotOutcome(); }
    }

    // Pusher oscillation (faster & punchier during Fever!)
    state.prevPusherV = state.pusherV;
    state.pusherPhase += dt * (state.feverTime > 0 ? 2.6 : 1.85);
    state.pusherV = PUSHER_MIN_V + ((Math.sin(state.pusherPhase) + 1) * 0.5) * (PUSHER_MAX_V - PUSHER_MIN_V);
    const deltaPusherV = state.pusherV - state.prevPusherV;

    // Moving SPIN basket
    state.basketX += state.basketDir * (state.feverTime > 0 ? 115 : 80) * dt;
    const bLim = 92 - state.basketW / 2;
    if (state.basketX < W / 2 - bLim) { state.basketX = W / 2 - bLim; state.basketDir = 1; }
    if (state.basketX > W / 2 + bLim) { state.basketX = W / 2 + bLim; state.basketDir = -1; }
    PEGS.forEach(p => { if (p.flash > 0) p.flash = Math.max(0, p.flash - dt * 6); });

    // 1) Backboard pegboard coins (snappy gravity 640!)
    for (let i = state.backboardCoins.length - 1; i >= 0; i--) {
      const c = state.backboardCoins[i];
      c.vy += 640 * dt; c.x += c.vx * dt; c.y += c.vy * dt;

      if (c.x - c.r < W / 2 - 98) { c.x = W / 2 - 98 + c.r; c.vx = Math.abs(c.vx) * 0.6; }
      if (c.x + c.r > W / 2 + 98) { c.x = W / 2 + 98 - c.r; c.vx = -Math.abs(c.vx) * 0.6; }

      for (const peg of PEGS) {
        const dx = c.x - peg.x, dy = c.y - peg.y, dist = Math.hypot(dx, dy), minD = c.r + peg.r;
        if (dist < minD && dist > 0.01) {
          const nx = dx / dist, ny = dy / dist;
          c.x = peg.x + nx * minD; c.y = peg.y + ny * minD;
          const dot = c.vx * nx + c.vy * ny;
          if (dot < 0) {
            c.vx -= 1.5 * dot * nx; c.vy -= 1.5 * dot * ny;
            c.vx += (Math.abs(nx) < 0.2 ? (Math.random() < 0.5 ? -80 : 80) : (Math.random() - 0.5) * 45);
            peg.flash = 1; sfx.playPeg();
          }
        }
      }

      if (!c.hitBasket && c.y >= state.basketY - 8 && c.y <= state.basketY + 14 && Math.abs(c.x - state.basketX) <= state.basketW / 2) {
        c.hitBasket = true;
        addSparkles(c.x, state.basketY, '#38bdf8', 12);
        addPopup(c.x, state.basketY - 12, '🎰 摇奖!', '#38bdf8');
        triggerSlotMachine();
      }

      if (c.y >= DECK_BACK_Y + 6) {
        state.backboardCoins.splice(i, 1);
        const u = Math.max(-0.82, Math.min(0.82, (c.x - W / 2) / DECK_HALF_W_BACK));
        const landV = Math.max(0.06, Math.min(state.pusherV - 0.05, 0.095));
        const tc = makeCoin(u, landV, 1, c.variant, 1);
        tc.stamp = c.stamp; tc.z = SHELF_Z + 16; tc.vz = -140; tc.vv = 0.18;
        state.tableItems.push(tc);
      }
    }

    // 2) Table items
    const friction = Math.pow(0.05, dt);
    for (let i = state.tableItems.length - 1; i >= 0; i--) {
      const it = state.tableItems[i];
      const baseZ = it.tier === 1 ? SHELF_Z : 0;
      if (it.z > baseZ) {
        it.vz -= 480 * dt; it.z += it.vz * dt;
        if (it.z <= baseZ) { it.z = baseZ; it.vz = 0; }
      }
      if (it.tier === 1) it.v += deltaPusherV;

      it.u += it.vu * dt; it.v += it.vv * dt;
      it.vu *= friction; it.vv *= friction;

      // Cliff-hanger visual wobble when hanging near the edge!
      if (it.tier === 0 && it.v > 0.91 && (it.vv > 0.01 || deltaPusherV > 0.002)) {
        it.wobble = Math.sin(performance.now() * 0.04 + it.id) * 2.2;
      } else {
        it.wobble *= 0.85;
      }

      if (it.tier === 0 && it.v > 0.985) it.vv += 1.2 * dt;
    }

    for (let k = 0; k < 6; k++) solveTablePhysics(false);

    // 3) Check Cliff Wins (AVALANCHE JUICE!) & Side Eat-Chutes
    for (let i = state.tableItems.length - 1; i >= 0; i--) {
      const it = state.tableItems[i];
      if (it.tier !== 0) continue;

      if (it.v > 1.015) {
        state.tableItems.splice(i, 1);
        const p = project(it.u, 1.0, 0);

        if (it.kind === 'tower') {
          // COIN TOWER COLLAPSE! Explodes into 6 tumbling coins in the chute!
          sfx.playTowerCrash();
          haptic([25, 20, 40]);
          state.screenShake = 12;
          state.flashAlpha = 0.5;
          state.coins += it.value;
          state.won += it.value;
          state.combo += 4;
          state.comboTimer = 1.8;
          if (state.combo > state.maxCombo) state.maxCombo = state.combo;
          addSparkles(p.x, p.y, '#fde047', 24);
          addPopup(p.x, p.y - 16, `🗼 金币塔崩塌 +${it.value}!!`, '#fde047', true);
          showComboBanner(state.combo);
          popScoreUI();
          for (let k = 0; k < 6; k++) {
            state.chuteItems.push({
              kind: k === 0 ? 'gold' : 'silver', stamp: '★',
              sx: p.x + (Math.random() - 0.5) * 28, sy: p.y - k * 5,
              vx: (Math.random() - 0.5) * 90, vy: 60 + Math.random() * 70,
              spin: Math.random() * 6, rotSpd: (Math.random() - 0.5) * 20, won: true,
            });
          }
        } else if (it.kind === 'egg') {
          // GOLDEN FEVER EGG! Triggers instant Fever Coin Rain!
          state.coins += it.value;
          state.won += it.value;
          state.combo += 3;
          state.comboTimer = 1.8;
          if (state.combo > state.maxCombo) state.maxCombo = state.combo;
          addSparkles(p.x, p.y, '#fde047', 26);
          addPopup(p.x, p.y - 16, `👑 金蛋狂欢 +${it.value}!`, '#fde047', true);
          triggerFever(4.0, '👑 推下金蛋！狂暴金币雨！');
          popScoreUI();
          state.chuteItems.push({ ...it, sx: p.x, sy: p.y, vx: 0, vy: 90, spin: 0, rotSpd: 10, won: true });
        } else {
          state.chuteItems.push({
            ...it, sx: p.x, sy: p.y,
            vx: it.vu * 85 + (Math.random() - 0.5) * 35,
            vy: 90 + Math.random() * 55,
            spin: Math.random() * 6, rotSpd: (Math.random() - 0.5) * 18, won: true,
          });
          state.coins += it.value;
          state.won += it.value;
          state.combo += 1;
          state.comboTimer = 1.7;
          if (state.combo > state.maxCombo) state.maxCombo = state.combo;

          sfx.playWin(state.combo);
          haptic(state.combo >= 4 ? 20 : 10);
          addSparkles(p.x, p.y, it.kind === 'gold' ? '#fde047' : '#e5e7eb', it.kind === 'gold' ? 14 : 7);
          addPopup(p.x, p.y - 10, `+${it.value}`, it.kind === 'gold' ? '#fde047' : '#4ade80', it.kind === 'gold');
          popScoreUI();

          if (state.combo >= 3) {
            showComboBanner(state.combo);
            state.screenShake = Math.min(10, 3 + state.combo * 0.65);
            if (state.combo >= 6) state.flashAlpha = Math.max(state.flashAlpha, 0.3);
          }
        }

        state.settleIdleTime = 0;

        if (!state.wonGoalReached && state.coins >= WIN_GOAL) {
          state.wonGoalReached = true;
          sfx.playJackpot();
          showToast(`🏆 赢麻了！突破 ${WIN_GOAL} 枚游戏币！`, 3500);
          triggerBossEgg('heart', '💔 老板心梗倒地！快打 120！！', true);
          setTimeout(() => openModal('win'), 850);
        }
        continue;
      }

      // Side Eat-Chute Drain
      if (state.wallTime <= 0 && (it.u < -0.88 || it.u > 0.88) && it.v > 0.45) {
        state.tableItems.splice(i, 1);
        const p = project(it.u, it.v, 0);
        state.chuteItems.push({ ...it, sx: p.x, sy: p.y, vx: it.u < 0 ? -55 : 55, vy: 140, spin: 0, rotSpd: 10, won: false });
        const prevBucket = Math.floor(state.eaten / 10);
        state.eaten += it.value;
        sfx.playEat();
        addPopup(it.u < 0 ? p.x + 18 : p.x - 18, p.y, '被吃了!', '#f87171');
        if (Math.floor(state.eaten / 10) > prevBucket) {
          triggerBossEgg('laugh', null, false);
        }
      }
    }

    // 4) Tumbling chute coins -> pile in return hopper
    for (let i = state.chuteItems.length - 1; i >= 0; i--) {
      const f = state.chuteItems[i];
      f.vy += 740 * dt; f.sx += f.vx * dt; f.sy += f.vy * dt; f.spin += f.rotSpd * dt;
      if (f.won && f.sy >= TRAY_BOTTOM_Y - 12) {
        state.chuteItems.splice(i, 1);
        state.trayPile.push({
          x: Math.max(48, Math.min(W - 48, f.sx)),
          y: TRAY_BOTTOM_Y - 10 - Math.random() * 16,
          kind: f.kind, life: 4.0,
        });
        if (state.trayPile.length > 34) state.trayPile.shift();
      } else if (f.sy > H + 35) state.chuteItems.splice(i, 1);
    }

    for (let i = state.trayPile.length - 1; i >= 0; i--) { state.trayPile[i].life -= dt; if (state.trayPile[i].life <= 0) state.trayPile.splice(i, 1); }
    for (let i = state.particles.length - 1; i >= 0; i--) { const p = state.particles[i]; p.vy += 290 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.life -= dt; if (p.life <= 0) state.particles.splice(i, 1); }
    for (let i = state.popups.length - 1; i >= 0; i--) { const pop = state.popups[i]; pop.y += pop.vy * dt; pop.life -= dt * 1.15; if (pop.life <= 0) state.popups.splice(i, 1); }

    // 5) Real Bankruptcy Check
    if (!state.gameOver && state.coins <= 0 && state.backboardCoins.length === 0 && !state.slot.spinning && state.feverTime <= 0) {
      state.settleIdleTime += dt;
      if (state.settleIdleTime >= 1.6) {
        state.gameOver = true;
        sfx.playThud();
        triggerBossEgg('laugh', '🤑 欢迎下次再来光顾兴旺电玩城~', true);
        setTimeout(() => openModal('lose'), 450);
      }
    } else {
      state.settleIdleTime = 0;
    }

    updateHUD();
  }

  // =========================================================
  // 7. Renderer (Bespoke AI-Generated Arcade Art + 3D Compositing)
  // =========================================================
  const ART = {};
  function loadArt(key, src) {
    if (typeof Image === 'undefined') return;
    const img = new Image();
    img.onload = () => { ART[key] = img; };
    img.src = src;
  }
  loadArt('bg', './assets/cabinet-bg.jpg');
  loadArt('silver', './assets/token-silver.png');
  loadArt('gold', './assets/token-gold.png');
  loadArt('egg', './assets/golden-egg.png');
  loadArt('slotFrame', './assets/slot-frame.png');
  loadArt('spinGate', './assets/spin-gate.png');
  loadArt('coinTray', './assets/coin-tray.png');

  function drawGuardrail3D(side) {
    // side: -1 (left) or +1 (right)
    const u = side * 0.88;
    const liftH = 24 * state.wallLift;
    if (liftH < 0.8) return;

    const p0b = project(u, 0.45, 0), p0t = project(u, 0.45, liftH);
    const p1b = project(u, 0.72, 0), p1t = project(u, 0.72, liftH);
    const p2b = project(u, 1.0, 0),  p2t = project(u, 1.0, liftH);

    const expiring = state.wallTime > 0 && state.wallTime < 2.5;
    const blinkWarn = expiring && Math.floor(performance.now() / 160) % 2 === 0;

    ctx.save();
    // 1) Translucent frosted acrylic shield panel
    const glassGrad = ctx.createLinearGradient(p0t.x, p0t.y, p2b.x, p2b.y);
    if (blinkWarn) {
      glassGrad.addColorStop(0, 'rgba(251, 191, 36, 0.42)');
      glassGrad.addColorStop(0.5, 'rgba(254, 243, 199, 0.28)');
      glassGrad.addColorStop(1, 'rgba(245, 158, 11, 0.42)');
    } else {
      glassGrad.addColorStop(0, 'rgba(186, 230, 253, 0.42)');
      glassGrad.addColorStop(0.5, 'rgba(224, 242, 254, 0.24)');
      glassGrad.addColorStop(1, 'rgba(56, 189, 248, 0.38)');
    }
    ctx.fillStyle = glassGrad;
    ctx.beginPath();
    ctx.moveTo(p0b.x, p0b.y); ctx.lineTo(p2b.x, p2b.y);
    ctx.lineTo(p2t.x, p2t.y); ctx.lineTo(p0t.x, p0t.y);
    ctx.closePath();
    ctx.fill();

    // Diagonal specular reflection streaks on the acrylic glass
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';
    ctx.lineWidth = 1.5;
    [0.54, 0.68, 0.84].forEach(v => {
      const a = project(u, v, liftH * 0.15);
      const b = project(u, v + 0.06, liftH * 0.88);
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
    });

    // 2) Brushed steel base track + 3 vertical chrome mounting posts with brass sockets
    ctx.strokeStyle = '#71717a'; ctx.lineWidth = 3.2;
    ctx.beginPath(); ctx.moveTo(p0b.x, p0b.y); ctx.lineTo(p2b.x, p2b.y); ctx.stroke();

    [[p0b, p0t], [p1b, p1t], [p2b, p2t]].forEach(([pb, pt]) => {
      // Brass socket base
      ctx.fillStyle = '#b45309';
      ctx.beginPath(); ctx.ellipse(pb.x, pb.y, 4.2, 2.6, 0, 0, Math.PI * 2); ctx.fill();
      // Vertical chrome cylinder post
      ctx.strokeStyle = '#d4d4d8'; ctx.lineWidth = 4.2; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(pb.x, pb.y); ctx.lineTo(pt.x, pt.y); ctx.stroke();
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(pb.x - 0.8, pb.y); ctx.lineTo(pt.x - 0.8, pt.y); ctx.stroke();
    });

    // 3) Polished chrome & LED top handrail bar
    ctx.shadowColor = blinkWarn ? '#f59e0b' : '#38bdf8';
    ctx.shadowBlur = 8;
    ctx.strokeStyle = blinkWarn ? '#fde047' : '#e0f2fe';
    ctx.lineWidth = 3.8;
    ctx.beginPath(); ctx.moveTo(p0t.x, p0t.y); ctx.lineTo(p2t.x, p2t.y); ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.restore();
  }

  function drawToken(x, y, rx, ry, thickness, variant, stamp, tilt = 1) {
    const isSilver = variant === 'silver';
    const sprite = isSilver ? ART.silver : ART.gold;
    ctx.save();
    ctx.translate(x, y);

    // Soft ambient drop shadow
    ctx.beginPath(); ctx.ellipse(1.5, thickness + 2.6, rx * 1.04, ry * 0.96, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(0, 0, 0, 0.52)'; ctx.fill();

    // 3D Cylindrical Metal Rim Bottom
    ctx.beginPath(); ctx.ellipse(0, thickness, rx, ry * tilt, 0, 0, Math.PI * 2);
    ctx.fillStyle = isSilver ? '#3f3f46' : '#78350f'; ctx.fill();

    // Rim Side Wall with brushed metallic shading
    const sideGrad = ctx.createLinearGradient(-rx, 0, rx, 0);
    if (isSilver) { sideGrad.addColorStop(0, '#52525b'); sideGrad.addColorStop(0.32, '#e4e4e7'); sideGrad.addColorStop(0.7, '#71717a'); sideGrad.addColorStop(1, '#3f3f46'); }
    else { sideGrad.addColorStop(0, '#92400e'); sideGrad.addColorStop(0.35, '#fde047'); sideGrad.addColorStop(0.7, '#b45309'); sideGrad.addColorStop(1, '#78350f'); }
    ctx.fillStyle = sideGrad;
    ctx.fillRect(-rx, 0, rx * 2, thickness);

    // Top Face: Photorealistic generated metallic token sprite (with procedural fallback)
    if (sprite) {
      ctx.drawImage(sprite, -rx, -ry * tilt, rx * 2, ry * 2 * tilt);
    } else {
      const grad = ctx.createRadialGradient(-rx * 0.3, -ry * 0.35, 1, 0, 0, rx * 1.05);
      if (isSilver) { grad.addColorStop(0, '#ffffff'); grad.addColorStop(0.32, '#e4e4e7'); grad.addColorStop(0.75, '#a1a1aa'); grad.addColorStop(1, '#52525b'); }
      else { grad.addColorStop(0, '#fef9c3'); grad.addColorStop(0.38, '#fde047'); grad.addColorStop(0.8, '#d97706'); grad.addColorStop(1, '#78350f'); }
      ctx.beginPath(); ctx.ellipse(0, 0, rx, ry * tilt, 0, 0, Math.PI * 2); ctx.fillStyle = grad; ctx.fill();
    }
    ctx.restore();
  }

  function drawTower(x, y, rx, count, wobble) {
    for (let k = 0; k < count; k++) {
      const offsetX = Math.sin(k * 1.4) * 1.6 + wobble * (k / count);
      drawToken(x + offsetX, y - k * 4.8, rx, rx * 0.65, 3.8, k === count - 1 ? 'gold' : 'silver', k === count - 1 ? '塔' : '★', 1);
    }
  }

  function drawGoldenEgg(x, y, r, wobble) {
    ctx.save(); ctx.translate(x + wobble, y - 6);
    ctx.beginPath(); ctx.ellipse(2, 10, r * 1.05, r * 0.62, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(0,0,0,0.55)'; ctx.fill();

    if (ART.egg) {
      ctx.shadowColor = '#fde047';
      ctx.shadowBlur = 14;
      const sz = r * 2.55;
      ctx.drawImage(ART.egg, -sz / 2, -sz * 0.58, sz, sz);
      ctx.shadowBlur = 0;
    } else {
      const g = ctx.createRadialGradient(-r * 0.3, -r * 0.4, 2, 0, 0, r * 1.1);
      g.addColorStop(0, '#ffffff'); g.addColorStop(0.35, '#fde047'); g.addColorStop(0.8, '#f59e0b'); g.addColorStop(1, '#92400e');
      ctx.shadowColor = '#fde047'; ctx.shadowBlur = 12;
      ctx.beginPath(); ctx.ellipse(0, 0, r * 0.92, r * 1.1, 0, 0, Math.PI * 2); ctx.fillStyle = g; ctx.fill();
      ctx.shadowBlur = 0; ctx.lineWidth = 2; ctx.strokeStyle = '#fef9c3'; ctx.stroke();
      ctx.font = `${Math.round(r * 1.1)}px sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('👑', 0, 0);
    }
    ctx.restore();
  }

  function render() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = stageWrap.getBoundingClientRect();
    if (canvas.width !== Math.floor(rect.width * dpr) || canvas.height !== Math.floor(rect.height * dpr)) {
      canvas.width = Math.floor(rect.width * dpr); canvas.height = Math.floor(rect.height * dpr);
    }
    ctx.save(); ctx.scale(dpr, dpr);
    const scale = Math.min(rect.width / W, rect.height / H);
    const ox = (rect.width - W * scale) / 2, oy = (rect.height - H * scale) / 2;
    ctx.fillStyle = '#0d0a09'; ctx.fillRect(0, 0, rect.width, rect.height);

    let sx = 0, sy = 0;
    if (state.screenShake > 0.2) { sx = (Math.random() - 0.5) * state.screenShake; sy = (Math.random() - 0.5) * state.screenShake; }
    ctx.translate(ox + sx, oy + sy); ctx.scale(scale, scale);

    const backL = W / 2 - DECK_HALF_W_BACK, backR = W / 2 + DECK_HALF_W_BACK, backW = DECK_HALF_W_BACK * 2;

    // 1) Full-bleed Generated Nostalgic Arcade Cabinet Artwork!
    if (ART.bg) {
      ctx.drawImage(ART.bg, 0, 0, W, H);
      if (state.feverTime > 0) {
        ctx.fillStyle = `rgba(250, 204, 21, ${0.12 + Math.sin(performance.now() * 0.02) * 0.06})`;
        ctx.fillRect(0, 0, W, DECK_FRONT_Y);
      }
    } else {
      const bbGrad = ctx.createLinearGradient(0, 0, 0, DECK_BACK_Y);
      bbGrad.addColorStop(0, '#3b0909'); bbGrad.addColorStop(0.6, '#6e1616'); bbGrad.addColorStop(1, '#241414');
      ctx.fillStyle = bbGrad; ctx.fillRect(backL, 0, backW, DECK_BACK_Y);
    }

    // 2) Bespoke Generated Ornate Brass 3-Reel Slot Machine (pixel-exact reel alignment!)
    const slotW = 140, slotH = Math.round(slotW * (305 / 480)); // 140 x 89
    const slotX = W / 2 - slotW / 2, slotY = 2;
    if (ART.slotFrame) {
      ctx.save();
      ctx.shadowColor = state.feverTime > 0 ? '#fde047' : 'rgba(0,0,0,0.75)';
      ctx.shadowBlur = state.feverTime > 0 ? 16 : 10;
      ctx.drawImage(ART.slotFrame, slotX, slotY, slotW, slotH);
      ctx.restore();
      // Exact measured centers of the 3 ivory drum windows (0.246, 0.500, 0.752; y = 0.535)
      const reelXs = [slotX + slotW * 0.246, slotX + slotW * 0.500, slotX + slotW * 0.752];
      const reelY = slotY + slotH * 0.535;
      ctx.font = '19px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      for (let r = 0; r < 3; r++) {
        ctx.fillText(state.slot.reels[r], reelXs[r], reelY);
      }
    } else {
      ctx.fillStyle = 'rgba(24, 16, 12, 0.92)'; ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.roundRect(slotX, slotY + 10, slotW, 56, 9); ctx.fill(); ctx.stroke();
      for (let r = 0; r < 3; r++) {
        ctx.fillStyle = '#fffbeb'; ctx.fillRect(slotX + 12 + r * 44, slotY + 18, 36, 30);
        ctx.font = '19px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(state.slot.reels[r], slotX + 30 + r * 44, slotY + 33);
      }
    }
    // Compact status badge tucked cleanly under the slot frame
    ctx.save();
    ctx.fillStyle = 'rgba(18, 10, 8, 0.82)';
    ctx.beginPath(); ctx.roundRect(W / 2 - 72, slotY + slotH - 11, 144, 14, 7); ctx.fill();
    ctx.fillStyle = state.slot.bannerFlash > 0 ? '#fde047' : '#fef3c7';
    ctx.font = '800 8.8px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(state.slot.bannerText, W / 2, slotY + slotH - 4);
    ctx.restore();

    // 3) Top Coin Rail & Brass Sliding Dropper
    ctx.fillStyle = 'rgba(24, 20, 18, 0.85)'; ctx.fillRect(backL + 6, 95, backW - 12, 7);
    ctx.strokeStyle = '#d97706'; ctx.lineWidth = 1.4; ctx.strokeRect(backL + 6, 95, backW - 12, 7);
    ctx.save(); ctx.translate(state.aimX, 99);
    ctx.fillStyle = '#fde047'; ctx.strokeStyle = '#78350f'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(-10, -6); ctx.lineTo(10, -6); ctx.lineTo(6, 9); ctx.lineTo(-6, 9); ctx.closePath();
    ctx.fill(); ctx.stroke(); ctx.restore();

    // 4) Chrome Pegboard Pins with glow
    for (const peg of PEGS) {
      ctx.beginPath(); ctx.arc(peg.x, peg.y, peg.r, 0, Math.PI * 2);
      ctx.fillStyle = peg.flash > 0 ? '#fde047' : '#f4f4f5'; ctx.fill();
      ctx.strokeStyle = '#78350f'; ctx.lineWidth = 1.4; ctx.stroke();
    }

    // 5) Sleek Generated Ruby-Red & Gold Moving Coin-Catcher Trough!
    ctx.save();
    if (ART.spinGate) {
      const gw = 68, gh = Math.round(gw * (70 / 260)); // 68 x 18 sleek horizontal trough!
      ctx.shadowColor = state.feverTime > 0 ? '#fde047' : 'rgba(0,0,0,0.75)';
      ctx.shadowBlur = state.feverTime > 0 ? 14 : 6;
      ctx.drawImage(ART.spinGate, state.basketX - gw / 2, state.basketY - gh / 2, gw, gh);
      ctx.shadowBlur = 0;
    } else {
      const bx = state.basketX - state.basketW / 2;
      ctx.fillStyle = '#b91c1c'; ctx.strokeStyle = '#fde047'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.roundRect(bx, state.basketY - 9, state.basketW, 18, 6); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#fff'; ctx.font = '900 9.5px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('摇奖', state.basketX, state.basketY + 0.5);
    }
    ctx.restore();

    for (const c of state.backboardCoins) drawToken(c.x, c.y, c.r, c.r * 0.92, 2.4, c.variant, c.stamp, 1);

    // 6) Translucent Brushed-Steel Main Playfield + Realistic Recessed Side Eat-Chutes
    const pBL = project(-1, 0, 0), pBR = project(1, 0, 0), pFL = project(-1, 1, 0), pFR = project(1, 1, 0);
    const eStartL = project(-0.88, 0.45, 0), eEndL = project(-0.88, 1, 0);
    const eStartR = project(0.88, 0.45, 0), eEndR = project(0.88, 1, 0);

    const deckGrad = ctx.createLinearGradient(0, DECK_BACK_Y, 0, DECK_FRONT_Y);
    deckGrad.addColorStop(0, 'rgba(26, 22, 20, 0.72)');
    deckGrad.addColorStop(0.5, 'rgba(42, 34, 30, 0.68)');
    deckGrad.addColorStop(1, 'rgba(58, 46, 40, 0.76)');
    ctx.beginPath(); ctx.moveTo(pBL.x, pBL.y); ctx.lineTo(pBR.x, pBR.y); ctx.lineTo(pFR.x, pFR.y); ctx.lineTo(pFL.x, pFL.y); ctx.closePath();
    ctx.fillStyle = deckGrad; ctx.fill();

    // Recessed Metallic Side Eat-Chutes ("吃币口") with inner chute wall & beveled brass lip!
    [[-1, pBL, pFL, eStartL, eEndL], [1, pBR, pFR, eStartR, eEndR]].forEach(([side, pBack, pFront, eS, eE]) => {
      // Deep dark pit gradient
      const pitG = ctx.createLinearGradient(eS.x, eS.y, pFront.x, pFront.y);
      pitG.addColorStop(0, '#090505'); pitG.addColorStop(0.55, '#1c1110'); pitG.addColorStop(1, '#040202');
      ctx.fillStyle = pitG;
      ctx.beginPath();
      ctx.moveTo(pBack.x, eS.y); ctx.lineTo(eS.x, eS.y); ctx.lineTo(eE.x, eE.y); ctx.lineTo(pFront.x, pFront.y);
      ctx.closePath(); ctx.fill();

      // Inner recessed metallic rim lip along the pit drop-off
      ctx.strokeStyle = '#78350f'; ctx.lineWidth = 3.2;
      ctx.beginPath(); ctx.moveTo(eS.x, eS.y); ctx.lineTo(eE.x, eE.y); ctx.stroke();
      ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 1.1;
      ctx.beginPath(); ctx.moveTo(eS.x - side * 1.2, eS.y); ctx.lineTo(eE.x - side * 1.2, eE.y); ctx.stroke();

      // Caution stripes along the inner pit edge
      ctx.strokeStyle = 'rgba(239, 68, 68, 0.55)'; ctx.lineWidth = 1.6; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(eS.x + side * 2.5, eS.y + 4); ctx.lineTo(eE.x + side * 2.5, eE.y - 4); ctx.stroke();
      ctx.setLineDash([]);
    });

    ctx.fillStyle = 'rgba(252, 165, 165, 0.65)'; ctx.font = '800 8.5px sans-serif'; ctx.textAlign = 'center';
    const lMid = project(-0.955, 0.76, 0), rMid = project(0.955, 0.76, 0);
    ctx.fillText('吃', lMid.x, lMid.y - 10); ctx.fillText('币', lMid.x, lMid.y + 2); ctx.fillText('口', lMid.x, lMid.y + 14);
    ctx.fillText('吃', rMid.x, rMid.y - 10); ctx.fillText('币', rMid.x, rMid.y + 2); ctx.fillText('口', rMid.x, rMid.y + 14);

    // Front Brass Cliff Lip
    const lipGrad = ctx.createLinearGradient(0, DECK_FRONT_Y, 0, DECK_FRONT_Y + 18);
    lipGrad.addColorStop(0, '#fde047'); lipGrad.addColorStop(0.45, '#b45309'); lipGrad.addColorStop(1, '#27272a');
    ctx.fillStyle = lipGrad;
    ctx.beginPath(); ctx.moveTo(eEndL.x, DECK_FRONT_Y); ctx.lineTo(eEndR.x, DECK_FRONT_Y); ctx.lineTo(eEndR.x + 2, DECK_FRONT_Y + 15); ctx.lineTo(eEndL.x - 2, DECK_FRONT_Y + 15); ctx.closePath(); ctx.fill();

    // 7) 3D Sliding Brushed-Steel Pusher Box
    const sBL = project(-0.94, 0, SHELF_Z), sBR = project(0.94, 0, SHELF_Z);
    const sFL = project(-0.94, state.pusherV, SHELF_Z), sFR = project(0.94, state.pusherV, SHELF_Z);
    const sFL_bot = project(-0.94, state.pusherV, 0), sFR_bot = project(0.94, state.pusherV, 0);

    ctx.fillStyle = 'rgba(0, 0, 0, 0.55)';
    ctx.beginPath(); ctx.moveTo(sFL_bot.x, sFL_bot.y); ctx.lineTo(sFR_bot.x, sFR_bot.y); ctx.lineTo(sFR_bot.x + 2, sFR_bot.y + 13); ctx.lineTo(sFL_bot.x - 2, sFL_bot.y + 13); ctx.closePath(); ctx.fill();

    const topShelf = ctx.createLinearGradient(0, sBL.y, 0, sFL.y);
    topShelf.addColorStop(0, '#3f3f46'); topShelf.addColorStop(0.55, '#a1a1aa'); topShelf.addColorStop(0.9, '#e4e4e7'); topShelf.addColorStop(1, '#a1a1aa');
    ctx.fillStyle = topShelf;
    ctx.beginPath(); ctx.moveTo(sBL.x, sBL.y); ctx.lineTo(sBR.x, sBR.y); ctx.lineTo(sFR.x, sFR.y); ctx.lineTo(sFL.x, sFL.y); ctx.closePath(); ctx.fill();

    const pushFace = ctx.createLinearGradient(0, sFL.y, 0, sFL_bot.y);
    pushFace.addColorStop(0, '#fef08a'); pushFace.addColorStop(0.45, '#d97706'); pushFace.addColorStop(1, '#78350f');
    ctx.fillStyle = pushFace;
    ctx.beginPath(); ctx.moveTo(sFL.x, sFL.y); ctx.lineTo(sFR.x, sFR.y); ctx.lineTo(sFR_bot.x, sFR_bot.y); ctx.lineTo(sFL_bot.x, sFL_bot.y); ctx.closePath(); ctx.fill();

    // 8) Draw Photorealistic Coins, Coin Towers & Golden Fever Egg
    const sorted = [...state.tableItems].sort((a, b) => (a.v - b.v) || (a.z - b.z));
    for (const it of sorted) {
      const p = project(it.u, it.v, it.z);
      const rx = it.r * p.halfW;
      if (it.kind === 'tower') drawTower(p.x, p.y, rx * 0.94, it.stackCount, it.wobble);
      else if (it.kind === 'egg') drawGoldenEgg(p.x, p.y, rx * 0.94, it.wobble);
      else {
        const overhang = it.tier === 0 ? Math.max(0, (it.v - 0.92) / 0.1) : 0;
        drawToken(p.x + it.wobble, p.y, rx, rx * 0.65, 3.3, it.kind, it.stamp, Math.max(0.72, 1 - overhang * 0.25));
      }
    }

    // 8b) 3D Mechanical Retractable Chrome & Frosted-Acrylic Guardrails!
    drawGuardrail3D(-1);
    drawGuardrail3D(1);

    // 9) Bottom Return Hopper (Generated Brushed-Steel & Antique-Brass Basin!)
    const chuteGrad = ctx.createLinearGradient(0, DECK_FRONT_Y + 15, 0, H);
    chuteGrad.addColorStop(0, 'rgba(9, 6, 5, 0.92)'); chuteGrad.addColorStop(1, 'rgba(20, 14, 12, 0.98)');
    ctx.fillStyle = chuteGrad; ctx.fillRect(0, DECK_FRONT_Y + 15, W, H - (DECK_FRONT_Y + 15));

    if (ART.coinTray) {
      const tw = 270, th = 96;
      ctx.drawImage(ART.coinTray, W / 2 - tw / 2, DECK_FRONT_Y + 18, tw, th);
    } else {
      ctx.fillStyle = '#201c1a'; ctx.strokeStyle = '#d97706'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.roundRect(26, TRAY_BOTTOM_Y - 34, W - 52, 38, 10); ctx.fill(); ctx.stroke();
    }

    for (const tp of state.trayPile) {
      ctx.globalAlpha = Math.min(1, tp.life);
      const tx = Math.max(82, Math.min(W - 82, tp.x));
      const ty = Math.min(TRAY_BOTTOM_Y - 12, Math.max(DECK_FRONT_Y + 46, tp.y - 12));
      if (tp.kind === 'egg') drawGoldenEgg(tx, ty + 4, 11, 0);
      else drawToken(tx, ty, 9.8, 6.2, 2.4, tp.kind === 'gold' ? 'gold' : 'silver', '★', 1);
    }
    ctx.globalAlpha = 1;

    for (const f of state.chuteItems) {
      if (f.kind === 'egg') drawGoldenEgg(f.sx, f.sy, 14, 0);
      else drawToken(f.sx, f.sy, 12.8, 9.2, 3, f.kind === 'gold' ? 'gold' : 'silver', f.stamp || '★', Math.max(0.28, Math.abs(Math.cos(f.spin))));
    }

    // Golden Screen-Edge Flash on Big Cascades / Fever!
    if (state.flashAlpha > 0.01) {
      ctx.save();
      ctx.strokeStyle = `rgba(253, 224, 71, ${state.flashAlpha})`;
      ctx.lineWidth = 18;
      ctx.strokeRect(0, 0, W, H);
      ctx.restore();
    }

    for (const p of state.particles) { ctx.globalAlpha = Math.max(0, p.life); ctx.fillStyle = p.color; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill(); }
    ctx.globalAlpha = 1;

    for (const pop of state.popups) {
      ctx.save(); ctx.globalAlpha = Math.max(0, pop.life);
      ctx.font = `900 ${pop.big ? 17 : 14}px sans-serif`; ctx.textAlign = 'center';
      ctx.lineWidth = 3.5; ctx.strokeStyle = 'rgba(0,0,0,0.9)';
      ctx.strokeText(pop.text, pop.x, pop.y);
      ctx.fillStyle = pop.color; ctx.fillText(pop.text, pop.x, pop.y); ctx.restore();
    }

    ctx.restore();
  }

  // =========================================================
  // 8. Controls & Modals
  // =========================================================
  function updateHUD() {
    valCoins.textContent = state.coins;
    valWon.textContent = state.won;
    valLost.textContent = state.eaten;

    btnDrop.disabled = state.gameOver || state.coins < 1;
    btnBurst.disabled = state.gameOver || state.coins < 5;

    if (state.shakeCD > 0) { btnShake.disabled = true; shakeSub.textContent = `冷却 ${Math.ceil(state.shakeCD)}s`; }
    else { btnShake.disabled = state.gameOver; shakeSub.textContent = state.shakesUsed === 0 ? '玄学拍一下' : `冷却 ${Math.min(30, (state.shakesUsed + 1) * 6)}s`; }

    if (state.wallTime > 0) { btnWall.disabled = true; wallSub.textContent = `护栏 ${Math.ceil(state.wallTime)}s`; }
    else { btnWall.disabled = state.gameOver || state.coins < 3; wallSub.textContent = '3币防吃币'; }
  }

  function openModal(mode = 'stats') {
    const net = state.won - state.dropped;
    const mTitle = document.getElementById('mTitle');
    document.getElementById('rDropped').textContent = `${state.dropped} 枚`;
    document.getElementById('rWon').textContent = `${state.won} 枚`;
    document.getElementById('rEaten').textContent = `${state.eaten} 枚`;
    const netEl = document.getElementById('rNet');
    netEl.textContent = `${net >= 0 ? '+' : ''}${net} 枚`;
    netEl.style.color = net >= 0 ? '#15803d' : '#dc2626';
    document.getElementById('rCombo').textContent = `${state.maxCombo} 连`;
    document.getElementById('rSlots').textContent = `${state.slotsWon} 次`;

    let rank = '🕹️ 电玩城玩家';
    let note = '诀窍：先开 3 币护栏再按「🔥 5连发」，把前排金币塔一波推塌最爽！';
    mTitle.classList.remove('win');

    if (mode === 'lose') {
      mTitle.textContent = '💸 输光了！彻底破产';
      rank = '😭 老板最爱VIP';
      note = `30 枚游戏币全部阵亡，其中 ${state.eaten} 枚被两侧吃币口吞掉了！敢不敢再来一局把老板推哭？`;
      btnClose.style.display = 'none';
    } else if (mode === 'win') {
      mTitle.textContent = `🏆 赢麻了！冲破 ${WIN_GOAL} 币！`;
      mTitle.classList.add('win');
      rank = '👑 推币机雪崩战神';
      note = `最高打出 ${state.maxCombo} 连雪崩！老板已经在后台偷偷拔电源了！`;
      btnClose.style.display = '';
    } else {
      mTitle.textContent = '推币机当前战报';
      if (state.maxCombo >= 8) { rank = '⚡ 币瀑制造机'; note = `单波 ${state.maxCombo} 连落！继续冲 ${WIN_GOAL} 币目标！`; }
      btnClose.style.display = '';
    }

    state.lastRankTitle = rank;
    document.getElementById('rRank').textContent = rank;
    document.getElementById('rNote').textContent = note;
    const rankHintEl = document.getElementById('btnRankHint');
    if (rankHintEl) {
      if (mode === 'win' || mode === 'lose') {
        rankHintEl.style.display = 'flex';
        rankHintEl.textContent = state.won > 0
          ? `🏆 本局推落 ${state.won} 枚已自动冲榜！点我看看全服排第几 ↗`
          : '🏆 这局结束啦！点我看看全服推币大佬排行榜 ↗';
      } else {
        rankHintEl.style.display = 'none';
      }
    }
    receiptModal.classList.add('open');
    if ((mode === 'win' || mode === 'lose') && state.won > 0) {
      submitScoreToXhs(state.won, true).then(function () {
        const mt = getMiniTool();
        if (!rankHintEl || !mt || typeof mt.getMyRank !== 'function') return;
        mt.getMyRank({ board: RANK_BOARD_ID, period: 'day' }).then(function (my) {
          if (my && my.status === 'EXACT' && my.rank) {
            rankHintEl.textContent = `🏆 已自动上榜！今日全服第 ${my.rank} 名 · 点我看榜单 ↗`;
          }
        }).catch(function () {});
      });
    }
  }

  function resetGame() {
    state.coins = START_COINS; state.dropped = 0; state.won = 0; state.eaten = 0;
    state.slotsWon = 0; state.shakesUsed = 0; state.combo = 0; state.maxCombo = 0;
    state.gameOver = false; state.wonGoalReached = false; state.settleIdleTime = 0;
    state.feverTime = 0; state.wallTime = 0; state.wallLift = 0; state.shakeCD = 0; state.flashAlpha = 0;
    state.slot.spinning = false; state.slot.bannerText = '投币进摇奖口 · 777狂暴币雨';
    seedBoard(); updateHUD(); receiptModal.classList.remove('open');
    showToast('满血新机！30 币挑战推到 80 币！');
  }

  function clientToStageX(clientX) {
    const rect = stageWrap.getBoundingClientRect();
    const scale = Math.min(rect.width / W, rect.height / H);
    return (clientX - rect.left - (rect.width - W * scale) / 2) / scale;
  }

  // Hold-to-rapid-fire on canvas!
  let holding = false, holdIv = null;
  stageWrap.addEventListener('pointerdown', (e) => {
    if (state.gameOver) return;
    holding = true;
    state.aimX = Math.max(W / 2 - 90, Math.min(W / 2 + 90, clientToStageX(e.clientX)));
    dropCoin(state.aimX, false, 'silver');
    clearInterval(holdIv);
    holdIv = setInterval(() => { if (holding && !state.gameOver) dropCoin(state.aimX, false, 'silver'); }, 145);
  });
  stageWrap.addEventListener('pointermove', (e) => {
    state.aimX = Math.max(W / 2 - 90, Math.min(W / 2 + 90, clientToStageX(e.clientX)));
  });
  const stopHold = () => { holding = false; clearInterval(holdIv); };
  window.addEventListener('pointerup', stopHold);
  window.addEventListener('pointercancel', stopHold);

  // Hold-to-fire on Drop button
  let btnIv = null;
  btnDrop.addEventListener('pointerdown', () => {
    dropCoin(state.aimX + (Math.random() - 0.5) * 20, false, 'silver');
    clearInterval(btnIv);
    btnIv = setInterval(() => dropCoin(state.aimX + (Math.random() - 0.5) * 26, false, 'silver'), 140);
  });
  const stopBtn = () => clearInterval(btnIv);
  btnDrop.addEventListener('pointerup', stopBtn);
  btnDrop.addEventListener('pointerleave', stopBtn);
  btnDrop.addEventListener('pointercancel', stopBtn);

  // 5x Rapid Burst!
  btnBurst.addEventListener('click', () => {
    if (state.gameOver || state.coins < 5) return;
    const spread = [-48, -24, 0, 24, 48];
    spread.forEach((dx, idx) => {
      setTimeout(() => dropCoin(W / 2 + dx, false, 'silver'), idx * 55);
    });
  });

  // Shake machine: unlimited uses, escalating cooldown 6s -> 12s -> 18s -> 24s -> 30s max!
  btnShake.addEventListener('click', () => {
    if (state.gameOver || state.shakeCD > 0) return;
    state.shakesUsed += 1;
    const nextCD = Math.min(30, state.shakesUsed * 6);
    state.shakeCD = nextCD;
    updateHUD();

    // 1) Start the 3D hand swinging in from the right!
    slapHandFx.classList.remove('slap');
    slapImpact.classList.remove('bang');
    cabinetEl.classList.remove('slapped');
    void slapHandFx.offsetWidth; // force reflow so animation replays cleanly
    slapHandFx.classList.add('slap');

    // 2) At exact palm contact (~110ms): WHACK cabinet, vibrate phone, rattle coins!
    setTimeout(() => {
      cabinetEl.classList.add('slapped');
      slapImpact.classList.add('bang');
      state.screenShake = 20;
      state.flashAlpha = 0.25;
      sfx.playSlapMachine();
      haptic([60, 25, 100, 25, 50]);

      for (const it of state.tableItems) {
        it.vv += 0.34 + Math.random() * 0.2;
        it.vu += -0.16 + (Math.random() - 0.5) * 0.22; // directional slap from right!
        it.vz = Math.max(it.vz, 70 + Math.random() * 55); // coins visibly hop off the steel deck!
        it.z += 2;
      }
      const lines = [
        `👋 啪！整台机子被你拍晃了！（冷却 ${nextCD}s）`,
        `老板：别拍机器！监控高清拍着呢！（冷却 ${nextCD}s）`,
        `老板：再拍一下赔修机费！（冷却 ${nextCD}s）`,
        `🚨 保安走过来了，缓 ${nextCD} 秒再拍！`,
      ];
      showToast(lines[Math.min(state.shakesUsed - 1, lines.length - 1)]);
      const eggLines = [
        '📢 喂！不许拍机器！！',
        '📢 监控高清拍着呢！别拍了！',
        '📢 再拍一下赔修机费！！',
        '🚨 保安！快来把这人架走！'
      ];
      setTimeout(function () {
        triggerBossEgg('angry', eggLines[Math.min(state.shakesUsed - 1, eggLines.length - 1)], true);
      }, 180);
    }, 110);

    setTimeout(() => {
      cabinetEl.classList.remove('slapped');
      slapHandFx.classList.remove('slap');
      slapImpact.classList.remove('bang');
    }, 760);
  });

  // Wall Shield (costs 3 coins)
  btnWall.addEventListener('click', () => {
    if (state.gameOver || state.wallTime > 0 || state.coins < 3) return;
    state.coins -= 3; state.dropped += 3; state.wallTime = 10;
    sfx.playJackpot();
    showToast('🛡️ 花 3 币封闭吃币口 10 秒！趁现在按 5 连发！');
    updateHUD();
  });

  btnSound.addEventListener('click', () => { sfx.on = !sfx.on; btnSound.textContent = sfx.on ? '🔊' : '🔇'; });

  // =========================================================
  // 8.5 Xiaohongshu MiniTool Platform Integration
  //     (Leaderboard, Reward + Close Retention, Comment Share, Follow Guide)
  // =========================================================
  const RANK_BOARD_ID = 1;
  const RANK_CACHE_TTL = 30000;
  let currentRankPeriod = 'day';
  let rankUnauthorized = false;
  let lastSubmittedScore = 0;
  const rankCache = { day: null, all: null };

  const rankModal = document.getElementById('rankModal');
  const followModal = document.getElementById('followModal');
  const btnRank = document.getElementById('btnRank');
  const btnModalRank = document.getElementById('btnModalRank');
  const btnRankClose = document.getElementById('btnRankClose');
  const tabRankDay = document.getElementById('tabRankDay');
  const tabRankAll = document.getElementById('tabRankAll');
  const myRankVal = document.getElementById('myRankVal');
  const myBestVal = document.getElementById('myBestVal');
  const btnSubmitNow = document.getElementById('btnSubmitNow');
  const rankListEl = document.getElementById('rankListEl');

  const btnFollow = document.getElementById('btnFollow');
  const btnModalFollow = document.getElementById('btnModalFollow');
  const btnFollowClose = document.getElementById('btnFollowClose');
  const btnFollowReward = document.getElementById('btnFollowReward');
  const btnComment = document.getElementById('btnComment');
  const btnReward = document.getElementById('btnReward');
  const btnModalReward = document.getElementById('btnModalReward');

  function getMiniTool() {
    return (window.xhs && window.xhs.miniTool) ? window.xhs.miniTool : null;
  }

  function applyWindowInfoRects(info) {
    if (!info) return false;
    const safeTop = (info.safeArea && typeof info.safeArea.top === 'number')
      ? info.safeArea.top
      : (typeof info.statusBarHeight === 'number' ? info.statusBarHeight : 0);
    const menuButtons = info.menuButtons || {};
    const capsule = menuButtons.capsule;
    const isVisibleRect = function (rect) {
      return rect && typeof rect.width === 'number' && rect.width > 0 &&
        typeof rect.height === 'number' && rect.height > 0 &&
        typeof rect.bottom === 'number';
    };
    const buttonRects = isVisibleRect(capsule)
      ? [capsule]
      : [menuButtons.back, menuButtons.me, menuButtons.share].filter(isVisibleRect);

    let contentTop = safeTop;
    for (let i = 0; i < buttonRects.length; i++) {
      if (buttonRects[i].bottom > contentTop) contentTop = buttonRects[i].bottom;
    }
    if (contentTop <= 0) return false;

    const rootStyle = document.documentElement.style;
    rootStyle.setProperty('--content-top', Math.ceil(contentTop + 8) + 'px');
    rootStyle.setProperty('--capsule-bottom', Math.ceil(contentTop + 4) + 'px');

    if (isVisibleRect(capsule) && typeof info.windowWidth === 'number' && info.windowWidth > 0) {
      // Point directly under the left half ('···') of the top-right capsule
      const dotsCenterX = capsule.left + capsule.width * 0.25;
      const rightOffset = Math.max(12, Math.round(info.windowWidth - dotsCenterX - 52));
      rootStyle.setProperty('--capsule-right', rightOffset + 'px');
    }
    return true;
  }

  function applyWindowSafeArea() {
    const xhs = window.xhs;
    if (!xhs) return;

    // 1) Immediate fallback for XHS full-screen container before async rect arrives
    const syncInfo = xhs.launchOptions && xhs.launchOptions.miniToolEnv && xhs.launchOptions.miniToolEnv.windowInfo;
    if (!applyWindowInfoRects(syncInfo)) {
      document.documentElement.style.setProperty('--content-top', 'max(calc(env(safe-area-inset-top, 0px) + 46px), 88px)');
    }

    // 2) Measured rect from getWindowInfo() (client 9.49+; capsule 9.55+)
    const mt = xhs.miniTool;
    if (mt && typeof mt.getWindowInfo === 'function') {
      mt.getWindowInfo().then(function (info) {
        applyWindowInfoRects(info);
      }).catch(function () {});
    }
  }

  function initXhsPlatform() {
    applyWindowSafeArea();
    window.addEventListener('resize', applyWindowSafeArea);
    const mt = getMiniTool();
    if (!mt) return;
    if (typeof mt.setCloseRetentionEnabled === 'function') {
      try { mt.setCloseRetentionEnabled({ enabled: true }).catch(function () {}); } catch (_) {}
    }
    if (typeof mt.setKeepScreenOn === 'function') {
      try { mt.setKeepScreenOn({ keepScreenOn: true }).catch(function () {}); } catch (_) {}
    }
  }

  function triggerRewardAuthor() {
    const mt = getMiniTool();
    if (mt && typeof mt.rewardAuthor === 'function') {
      try {
        const ret = mt.rewardAuthor();
        if (ret && typeof ret.catch === 'function') {
          ret.catch(function () { showToast('❤️ 感谢支持！赞赏暂未调起'); });
        }
      } catch (_) {
        showToast('❤️ 感谢支持！');
      }
    } else {
      showToast('❤️ 请在小红书小工具内打开即可赞赏作者！');
    }
  }

  function buildCommentDraft() {
    const rankTitle = state.lastRankTitle || '🕹️ 电玩城玩家';
    if (state.wonGoalReached) {
      return `我在【童年电玩城推币机】冲破80币通关啦！累计推落 ${state.won} 枚，最高打出 ${state.maxCombo} 连金币雪崩（${rankTitle}），老板都要拔电源了，有本事来比比！🕹️🪙`;
    }
    if (state.gameOver) {
      return `我在【童年电玩城推币机】被吃币口吞了 ${state.eaten} 枚直接破产😭 累计推落 ${state.won} 枚（${rankTitle}），谁能帮我把老板推哭！🕹️`;
    }
    return `正在玩【童年电玩城推币机】！已推落 ${state.won} 枚游戏币，最高 ${state.maxCombo} 连雪崩，太上头了根本停不下来！🕹️🪙`;
  }

  async function openCommentWithScore() {
    const content = buildCommentDraft();
    const mt = getMiniTool();
    if (mt && typeof mt.interactionOpenApi === 'function') {
      try {
        await mt.interactionOpenApi({
          payload: {
            action: 'post_comment',
            content: content
          },
          saveToAlbum: false
        });
        return;
      } catch (err) {
        showToast('评论框拉起失败，已为你复制战绩文案');
      }
    }
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(content).then(function () {
        showToast('💬 战绩文案已复制，快去小红书评论区粘贴晒分！');
      }).catch(function () {
        showToast('💬 请在小红书小工具内一键发评论晒战绩！');
      });
    } else {
      showToast('💬 请在小红书小工具内一键发评论晒战绩！');
    }
  }

  let sessionBestWon = 0;

  async function submitScoreToXhs(score, silent) {
    const val = Math.max(0, Math.min(1000000, Math.floor(Number(score) || 0)));
    if (val > sessionBestWon) sessionBestWon = val;
    if (val <= 0) {
      if (!silent) showToast('先推落几枚游戏币再冲榜吧！🪙');
      return null;
    }
    const mt = getMiniTool();
    if (!mt || typeof mt.submitScore !== 'function') {
      if (!silent) showToast('🏆 全服排行榜仅在小红书小工具内可用');
      return null;
    }
    if (silent && val <= lastSubmittedScore) return null;
    try {
      const res = await mt.submitScore({ board: RANK_BOARD_ID, score: val });
      lastSubmittedScore = Math.max(lastSubmittedScore, val);
      rankCache.day = null;
      rankCache.all = null;
      if (!silent) {
        const best = (res && typeof res.score === 'number') ? res.score : val;
        showToast(`🏆 成绩已上榜！历史最高推落 ${best} 枚`);
      }
      return res;
    } catch (err) {
      if (err && err.errCode === 1005) {
        if (!silent) showToast('预览环境暂未开放云端榜单权限，上线后自动生效');
      } else if (!silent) {
        showToast('成绩上传失败，请稍后重试');
      }
      return null;
    }
  }

  function renderRankEmpty(msg) {
    rankListEl.innerHTML = '';
    const div = document.createElement('div');
    div.className = 'rank-empty';
    div.style.whiteSpace = 'pre-line';
    div.textContent = msg;
    rankListEl.appendChild(div);
  }

  function renderRankList(items) {
    if (!items || items.length === 0) {
      renderRankEmpty('目前还没有玩家上榜，快来抢占全服第 1 名！👑');
      return;
    }
    rankListEl.innerHTML = '';
    const medals = ['🥇', '🥈', '🥉'];
    for (let i = 0; i < items.length; i++) {
      const entry = items[i];
      const row = document.createElement('div');
      row.className = 'rank-item' + (entry.rank <= 3 ? ' top3' : '');

      const left = document.createElement('div');
      left.className = 'rank-left';

      const pos = document.createElement('span');
      pos.className = 'rank-pos';
      pos.textContent = entry.rank <= 3 ? medals[entry.rank - 1] : String(entry.rank);

      const name = document.createElement('span');
      name.className = 'rank-name';
      name.textContent = entry.nickname ? String(entry.nickname) : '匿名电玩玩家';

      const scoreEl = document.createElement('span');
      scoreEl.className = 'rank-score';
      scoreEl.textContent = `${Math.floor(Number(entry.score) || 0)} 枚`;

      left.appendChild(pos);
      left.appendChild(name);
      row.appendChild(left);
      row.appendChild(scoreEl);
      rankListEl.appendChild(row);
    }
  }

  function renderMyRank(my) {
    if (state.won > sessionBestWon) sessionBestWon = state.won;
    if (!my || my.status === 'NOT_PARTICIPATING' || my.status === 'NO_SCORE') {
      myRankVal.textContent = '暂未上榜';
      myBestVal.textContent = `${sessionBestWon} 枚（本次最高）`;
      return;
    }
    if (my.status === 'OVER_LIMIT') {
      myRankVal.textContent = '500+ 名';
      myBestVal.textContent = `${sessionBestWon} 枚（本次最高）`;
      return;
    }
    myRankVal.textContent = `第 ${my.rank} 名`;
    myBestVal.textContent = `${Math.floor(Number(my.score) || 0)} 枚`;
  }

  async function loadLeaderboard(period, retryCount) {
    if (retryCount === undefined) retryCount = 0;
    if (state.won > sessionBestWon) sessionBestWon = state.won;
    currentRankPeriod = period;
    tabRankDay.classList.toggle('active', period === 'day');
    tabRankAll.classList.toggle('active', period === 'all');

    const mt = getMiniTool();
    if (!mt || typeof mt.getRankList !== 'function' || typeof mt.getMyRank !== 'function') {
      myRankVal.textContent = '小红书内可用';
      myBestVal.textContent = `${sessionBestWon} 枚（本次最高）`;
      renderRankEmpty('🏆 全服排行榜仅在小红书小工具内可用。\n扫码在小红书 App 打开即可与全服玩家 PK 推币战绩！');
      return;
    }

    const cached = rankCache[period];
    if (cached && (Date.now() - cached.at < RANK_CACHE_TTL)) {
      renderMyRank(cached.my);
      renderRankList(cached.list);
      return;
    }

    renderRankEmpty(retryCount > 0 ? '榜单正在同步，马上就好…' : '正在读取全服榜单…');
    try {
      const results = await Promise.all([
        mt.getRankList({ board: RANK_BOARD_ID, period: period }),
        mt.getMyRank({ board: RANK_BOARD_ID, period: period })
      ]);
      const listRes = results[0];
      const myRes = results[1];
      const listData = (listRes && Array.isArray(listRes.data)) ? listRes.data : [];
      rankCache[period] = { at: Date.now(), list: listData, my: myRes };
      if (currentRankPeriod === period) {
        renderMyRank(myRes);
        renderRankList(listData);
      }
    } catch (err) {
      if (err && err.errCode === 1005) {
        myRankVal.textContent = '待授权/上线';
        myBestVal.textContent = `${sessionBestWon} 枚（本次最高）`;
        renderRankEmpty('🏆 全服榜单需要「头像和昵称」权限。\n\n• 预览模式暂未开启云端榜单权限，送审发布后会自动生效。\n• 若已上线，请允许头像昵称授权后点击「刷新榜单」重试。');
        return;
      }
      if (err && err.errCode === 2002 && retryCount < 3) {
        const delay = 500 * Math.pow(2, retryCount);
        setTimeout(function () {
          if (rankModal.classList.contains('open') && currentRankPeriod === period) {
            loadLeaderboard(period, retryCount + 1);
          }
        }, delay);
        return;
      }
      myRankVal.textContent = '读取失败';
      myBestVal.textContent = `${sessionBestWon} 枚（本次最高）`;
      renderRankEmpty('全服榜单加载失败，请稍后重试。');
    }
  }

  function openRankModal() {
    receiptModal.classList.remove('open');
    followModal.classList.remove('open');
    rankModal.classList.add('open');
    if (state.won > 0) {
      submitScoreToXhs(state.won, true).then(function () {
        loadLeaderboard(currentRankPeriod, 0);
      });
    } else {
      loadLeaderboard(currentRankPeriod, 0);
    }
  }

  function openFollowGuide() {
    receiptModal.classList.remove('open');
    rankModal.classList.remove('open');
    followModal.classList.add('open');
  }

  if (btnReward) btnReward.addEventListener('click', triggerRewardAuthor);
  if (btnModalReward) btnModalReward.addEventListener('click', triggerRewardAuthor);
  if (btnFollowReward) btnFollowReward.addEventListener('click', triggerRewardAuthor);
  const btnRankHint = document.getElementById('btnRankHint');
  if (btnRank) btnRank.addEventListener('click', openRankModal);
  if (btnModalRank) btnModalRank.addEventListener('click', openRankModal);
  if (btnRankHint) btnRankHint.addEventListener('click', openRankModal);
  if (btnRankClose) btnRankClose.addEventListener('click', () => rankModal.classList.remove('open'));
  if (tabRankDay) tabRankDay.addEventListener('click', () => loadLeaderboard('day', 0));
  if (tabRankAll) tabRankAll.addEventListener('click', () => loadLeaderboard('all', 0));
  if (btnSubmitNow) {
    btnSubmitNow.addEventListener('click', function () {
      rankCache.day = null;
      rankCache.all = null;
      if (state.won > 0) {
        submitScoreToXhs(state.won, true).then(function () {
          loadLeaderboard(currentRankPeriod, 0);
        });
      } else {
        loadLeaderboard(currentRankPeriod, 0);
      }
    });
  }
  if (btnFollow) btnFollow.addEventListener('click', openFollowGuide);
  if (btnModalFollow) btnModalFollow.addEventListener('click', openFollowGuide);
  if (btnFollowClose) btnFollowClose.addEventListener('click', () => followModal.classList.remove('open'));
  if (btnComment) btnComment.addEventListener('click', openCommentWithScore);

  btnReceipt.addEventListener('click', () => openModal('stats'));
  btnClose.addEventListener('click', () => receiptModal.classList.remove('open'));
  btnReset.addEventListener('click', resetGame);

  initXhsPlatform();

  // =========================================================
  // 9. Main Loop
  // =========================================================
  seedBoard();
  updateHUD();

  let last = performance.now(), bulbTick = 0;
  function frame(now) {
    const dt = (now - last) / 1000; last = now;
    bulbTick += dt * (state.feverTime > 0 ? 18 : 5);
    const phase = Math.floor(bulbTick) % 2;
    bulbs.forEach((b, i) => { b.classList.toggle('on', i % 2 === phase); b.classList.toggle('fever', state.feverTime > 0); });
    update(dt); render(); requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
