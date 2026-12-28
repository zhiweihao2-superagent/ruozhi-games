// Pure-Canvas 2D Retro Arcade Coin Pusher Engine (Shared across Feed & Detail)
// Zero DOM dependencies, zero per-frame shadowBlur, zero opacity-bleed gradients.

export const STAGE_W = 380;
export const STAGE_H = 650;
export const START_COINS = 30;
export const WIN_GOAL = 80;

const DECK_TOP_Y = 236;
const DECK_BOT_Y = 540;
const DECK_TOP_HALF_W = 132;
const DECK_BOT_HALF_W = 178;
const PUSHER_MIN_V = 0.04;
const PUSHER_MAX_V = 0.35;
const PUSHER_SPEED = 1.65;
const TRAY_BOTTOM_Y = 636;

const PEG_ROWS = [
  [112, 162, 218, 268],
  [136, 190, 244],
];
const PEG_Y = [172, 198];

const ASSET_LIST = {
  bg: 'assets/cabinet-bg.jpg',
  silver: 'assets/token-silver.png',
  gold: 'assets/token-gold.png',
  egg: 'assets/golden-egg.png',
  slapHand: 'assets/slap-hand.png',
  slotFrame: 'assets/slot-frame.png',
  spinGate: 'assets/spin-gate.png',
  coinTray: 'assets/coin-tray.png',
  bossHeart: 'assets/boss-heartattack.png',
  bossUnplug: 'assets/boss-unplug.png',
  bossAngry: 'assets/boss-angry.png',
  bossLaugh: 'assets/boss-laugh.png',
};

const BOSS_CFG = {
  heart: {
    imgKey: 'bossHeart',
    color: '#ef4444',
    lines: [
      '老板心梗了！别推了求你了！',
      '老板捂胸口：我房租还没交啊！',
      '老板快晕过去了：这波血亏！！',
    ],
  },
  unplug: {
    imgKey: 'bossUnplug',
    color: '#facc15',
    lines: [
      '老板偷偷摸到后面准备拔电源了！',
      '老板：再喷币我就拉电闸了啊！',
    ],
  },
  angry: {
    imgKey: 'bossAngry',
    color: '#ef4444',
    lines: [
      '监控高清拍着呢！别拍我机器！',
      '再拍一下赔修机费啊喂！',
      '保安！快来把这人架走！',
    ],
  },
  laugh: {
    imgKey: 'bossLaugh',
    color: '#f59e0b',
    lines: [
      '吃币口吃饱啦！谢谢老板大气~',
      '老板数钱偷笑：今天又赚翻了！',
      '老板：多投点，机子饿着呢~',
    ],
  },
};

function loadSprite(src, onReady) {
  const img = new Image();
  img.onload = function () {
    if (onReady) onReady();
  };
  img.src = src;
  return img;
}

function imgReady(img) {
  return img && img.complete && img.naturalWidth > 0;
}

function project(u, v, z) {
  const zz = z || 0;
  const persp = Math.pow(Math.max(0, Math.min(1.2, v)), 1.08);
  const halfW = DECK_TOP_HALF_W + (DECK_BOT_HALF_W - DECK_TOP_HALF_W) * persp;
  const y = DECK_TOP_Y + (DECK_BOT_Y - DECK_TOP_Y) * persp - zz;
  const x = STAGE_W / 2 + u * halfW;
  const scale = 0.72 + 0.40 * persp;
  return { x, y, scale, halfW };
}

function roundedRectPath(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

export function createPusherEngine(audio, hooks) {
  const onScoreWon = hooks && hooks.onScoreWon ? hooks.onScoreWon : function () {};
  const onVibrate = hooks && hooks.onVibrate ? hooks.onVibrate : function () {};
  const onDirty = hooks && hooks.onDirty ? hooks.onDirty : function () {};

  const sprites = {};
  Object.keys(ASSET_LIST).forEach(function (k) {
    sprites[k] = loadSprite(ASSET_LIST[k], onDirty);
  });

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
    comboBannerText: '',
    comboBannerSub: '',
    comboBannerTimer: 0,
    gameOver: false,
    wonGoalReached: false,
    modalMode: null, // null | 'win' | 'lose'
    settleIdleTime: 0,

    pusherPhase: 0,
    pusherV: PUSHER_MIN_V,
    prevPusherV: PUSHER_MIN_V,

    aimX: STAGE_W / 2,
    gateX: STAGE_W / 2,
    gateDir: 1,

    feverTime: 0,
    feverTick: 0,
    wallTime: 0,
    wallLift: 0,
    shakeCD: 0,
    screenShake: 0,
    flashAlpha: 0,
    cabinetRockTimer: 0,
    slapHandTimer: 0,

    toastText: '',
    toastTimer: 0,

    bossEgg: null, // { type, text, t, duration }
    lastBossEggAt: 0,
    lastBossTypeAt: { heart: 0, unplug: 0, angry: 0, laugh: 0 },

    slot: {
      reels: ['7️⃣', '7️⃣', '7️⃣'],
      targets: ['7️⃣', '7️⃣', '7️⃣'],
      spinning: false,
      timer: 0,
      spinTick: 0,
      bannerText: '投币进摇奖口 · 777狂暴币雨',
    },

    backboardCoins: [],
    tableItems: [],
    chuteItems: [],
    trayPile: [],
    particles: [],
    popups: [],
    time: 0,
  };

  function showToast(text, dur) {
    state.toastText = text;
    state.toastTimer = dur || 2.0;
  }

  function addPopup(x, y, text, color) {
    if (state.popups.length > 18) state.popups.shift();
    state.popups.push({ x, y, text, color: color || '#fde047', vy: -48, life: 1.0 });
  }

  function spawnSpark(x, y, color, count) {
    const n = count || 8;
    for (let i = 0; i < n; i++) {
      if (state.particles.length > 48) state.particles.shift();
      const ang = Math.random() * Math.PI * 2;
      const spd = 45 + Math.random() * 145;
      state.particles.push({
        x, y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 55,
        r: 2 + Math.random() * 2.5,
        color,
        life: 0.55 + Math.random() * 0.35,
      });
    }
  }

  function triggerBossEgg(type, customText, force) {
    const cfg = BOSS_CFG[type];
    if (!cfg) return;
    const now = Date.now();
    if (!force) {
      if (now - state.lastBossEggAt < 8000) return;
      if (now - (state.lastBossTypeAt[type] || 0) < 18000) return;
    }
    state.lastBossEggAt = now;
    state.lastBossTypeAt[type] = now;
    const text = customText || cfg.lines[Math.floor(Math.random() * cfg.lines.length)];
    state.bossEgg = { type, text, t: 0, duration: 2.35 };
  }

  function showComboBanner(combo) {
    if (combo < 3) return;
    let title = '爽！×' + combo;
    let sub = '连落爆币！';
    if (combo >= 12) {
      title = '老板心梗！×' + combo;
      sub = '超级金币瀑布！！';
      triggerBossEgg('heart', '老板心梗发作！×' + combo + ' 连爆币！！', false);
    } else if (combo >= 8) {
      title = '金币雪崩！×' + combo;
      sub = '哗啦啦停不下来！';
    } else if (combo >= 5) {
      title = '哗啦啦！×' + combo;
      sub = '推爽了！！';
    }
    state.comboBannerText = title;
    state.comboBannerSub = sub;
    state.comboBannerTimer = 1.05;
  }

  function makeItem(u, v, kind, layer) {
    const isEgg = kind === 'egg';
    const isGold = kind === 'gold';
    const isSilver = !isEgg && !isGold;
    return {
      u, v,
      z: (layer || 0) * 5.2,
      vz: 0,
      vu: 0, vv: 0,
      rU: isEgg ? 0.125 : 0.088,
      rV: isEgg ? 0.072 : 0.052,
      kind: isSilver ? 'silver' : kind,
      value: isEgg ? 12 : (isGold ? 4 : 1),
      mass: isEgg ? 1.55 : (isGold ? 1.12 : 1.0),
      shelf: v < PUSHER_MIN_V + 0.01 ? 'upper' : 'lower',
      layer: layer || 0,
      sparkle: Math.random() * 6.28,
    };
  }

  function seedBoard() {
    state.tableItems = [];
    state.backboardCoins = [];
    state.chuteItems = [];
    state.trayPile = [];
    state.particles = [];
    state.popups = [];
    state.bossEgg = null;

    // 1) Upper pusher shelf
    for (let i = 0; i < 6; i++) {
      const u = -0.62 + i * 0.25 + (Math.random() - 0.5) * 0.04;
      const it = makeItem(u, 0.05 + (i % 2) * 0.045, i % 3 === 0 ? 'gold' : 'silver', 0);
      it.shelf = 'upper';
      state.tableItems.push(it);
    }

    // 2) Lower deck mid-field
    const rows = [
      { v: 0.46, count: 6, span: 0.72 },
      { v: 0.58, count: 7, span: 0.76 },
      { v: 0.71, count: 7, span: 0.76 },
      { v: 0.84, count: 7, span: 0.72 },
    ];
    for (let r = 0; r < rows.length; r++) {
      const row = rows[r];
      for (let i = 0; i < row.count; i++) {
        const t = row.count === 1 ? 0 : (i / (row.count - 1)) * 2 - 1;
        const u = t * row.span + (Math.random() - 0.5) * 0.04;
        const v = row.v + (Math.random() - 0.5) * 0.025;
        const kind = (row.v > 0.72 && i % 3 === 1) ? 'gold' : 'silver';
        const it = makeItem(u, v, kind, 0);
        it.shelf = 'lower';
        state.tableItems.push(it);
      }
    }

    // 3) Teetering front coin towers
    const towers = [
      { u: -0.44, v: 0.86, h: 3 },
      { u: 0.00, v: 0.88, h: 4 },
      { u: 0.44, v: 0.86, h: 3 },
    ];
    for (let ti = 0; ti < towers.length; ti++) {
      const tw = towers[ti];
      for (let lv = 1; lv < tw.h; lv++) {
        const it = makeItem(
          tw.u + (Math.random() - 0.5) * 0.02,
          tw.v + (Math.random() - 0.5) * 0.015,
          lv === tw.h - 1 ? 'gold' : 'silver',
          lv
        );
        it.shelf = 'lower';
        state.tableItems.push(it);
      }
    }

    // 4) Golden Fever Egg
    const egg = makeItem(0.0, 0.76, 'egg', 1);
    egg.shelf = 'lower';
    state.tableItems.push(egg);

    // 5) Pre-settle at max pusher extension so idle = 0 drops
    for (let step = 0; step < 30; step++) {
      resolveTableCollisions(PUSHER_MAX_V);
    }
    for (let i = 0; i < state.tableItems.length; i++) {
      const it = state.tableItems[i];
      if (it.shelf === 'lower') {
        it.v = Math.min(0.91, Math.max(PUSHER_MAX_V + it.rV + 0.005, it.v));
        it.u = Math.max(-0.78, Math.min(0.78, it.u));
      }
      it.vu = 0;
      it.vv = 0;
    }
  }

  function resolveTableCollisions(pusherV) {
    const items = state.tableItems;
    for (let i = 0; i < items.length; i++) {
      const a = items[i];
      for (let j = i + 1; j < items.length; j++) {
        const b = items[j];
        if (a.shelf !== b.shelf) continue;
        if (Math.abs(a.z - b.z) > 8) continue;
        const du = b.u - a.u;
        const dv = b.v - a.v;
        const minU = (a.rU + b.rU) * 0.96;
        const minV = (a.rV + b.rV) * 0.96;
        const nu = du / minU;
        const nv = dv / minV;
        const d2 = nu * nu + nv * nv;
        if (d2 < 1 && d2 > 1e-6) {
          const d = Math.sqrt(d2);
          const overlap = (1 - d) * 0.52;
          const totalM = a.mass + b.mass;
          const wa = b.mass / totalM;
          const wb = a.mass / totalM;
          const pushU = (nu / d) * overlap * minU;
          const pushV = (nv / d) * overlap * minV;

          if (a.shelf === 'upper') {
            a.u -= pushU * wa;
            b.u += pushU * wb;
            a.v -= pushV * wa;
            b.v += pushV * wb;
          } else {
            a.u -= pushU * wa * 0.92;
            b.u += pushU * wb * 0.92;
            if (pushV >= 0) {
              b.v += pushV * 0.98;
              a.v -= pushV * 0.16;
            } else {
              a.v -= pushV * 0.98;
              b.v += pushV * 0.16;
            }
          }
        }
      }
    }

    for (let i = 0; i < items.length; i++) {
      const it = items[i];
      if (it.shelf === 'upper') {
        if (it.v < 0.015) it.v = 0.015;
        if (it.u < -0.78) it.u = -0.78;
        if (it.u > 0.78) it.u = 0.78;
        if (it.v > pusherV - 0.005) {
          it.shelf = 'lower';
          it.z = 11;
          it.vz = 15;
          it.v = pusherV + it.rV + 0.006;
          it.vv += 0.12;
        }
      } else {
        if (it.v < pusherV + it.rV) {
          it.v = pusherV + it.rV;
        }
        const sideLimit = state.wallTime > 0 ? 0.80 : 0.98;
        if (it.u < -sideLimit) { it.u = -sideLimit; it.vu = Math.abs(it.vu) * 0.3; }
        if (it.u > sideLimit) { it.u = sideLimit; it.vu = -Math.abs(it.vu) * 0.3; }
      }
    }
  }

  function dropCoin(stageX, isFree, kind) {
    if (state.gameOver && !isFree) return false;
    if (!isFree && state.coins <= 0) {
      showToast('游戏币用光了！等台面结算中…');
      return false;
    }
    const clampedX = Math.max(STAGE_W / 2 - 96, Math.min(STAGE_W / 2 + 96, stageX));
    if (!isFree) {
      state.coins -= 1;
      state.dropped += 1;
      state.settleIdleTime = 0;
      audio.play('insert');
      onVibrate();
    }
    state.backboardCoins.push({
      x: clampedX + (Math.random() - 0.5) * 4,
      y: 152,
      vx: (Math.random() - 0.5) * 28,
      vy: 45,
      r: 13.5,
      kind: kind || (Math.random() < 0.15 ? 'gold' : 'silver'),
      spin: Math.random() * 6.28,
      passedGate: false,
    });
    return true;
  }

  function burstFive() {
    if (state.gameOver || state.coins < 5) return false;
    const spread = [-48, -24, 0, 24, 48];
    for (let i = 0; i < spread.length; i++) {
      const dx = spread[i];
      setTimeout(function () {
        dropCoin(STAGE_W / 2 + dx, false, 'silver');
      }, i * 55);
    }
    return true;
  }

  function activateWall() {
    if (state.gameOver || state.wallTime > 0 || state.coins < 3) return false;
    state.coins -= 3;
    state.dropped += 3;
    state.wallTime = 10;
    audio.play('jackpot');
    onVibrate();
    showToast('花 3 币封闭吃币口 10 秒！趁现在按 5 连发！', 2.4);
    return true;
  }

  function slapMachine() {
    if (state.gameOver || state.shakeCD > 0) return false;
    state.shakesUsed += 1;
    const nextCD = Math.min(30, state.shakesUsed * 6);
    state.shakeCD = nextCD;
    state.slapHandTimer = 0.56;
    state.cabinetRockTimer = 0.62;
    state.screenShake = 18;
    state.flashAlpha = 0.25;
    audio.play('slap');
    onVibrate();

    for (let i = 0; i < state.tableItems.length; i++) {
      const it = state.tableItems[i];
      it.vv += 0.34 + Math.random() * 0.2;
      it.vu += -0.16 + (Math.random() - 0.5) * 0.22;
      it.vz = Math.max(it.vz, 70 + Math.random() * 55);
      it.z += 2;
    }
    const lines = [
      '啪！整台机子被你拍晃了！（冷却 ' + nextCD + 's）',
      '老板：别拍机器！监控高清拍着呢！（冷却 ' + nextCD + 's）',
      '老板：再拍一下赔修机费！（冷却 ' + nextCD + 's）',
      '保安走过来了，缓 ' + nextCD + ' 秒再拍！',
    ];
    showToast(lines[Math.min(state.shakesUsed - 1, lines.length - 1)], 2.2);
    const eggLines = [
      '喂！不许拍机器！！',
      '监控高清拍着呢！别拍了！',
      '再拍一下赔修机费！！',
      '保安！快来把这人架走！',
    ];
    triggerBossEgg('angry', eggLines[Math.min(state.shakesUsed - 1, eggLines.length - 1)], true);
    return true;
  }

  function triggerFever(seconds, reason) {
    state.feverTime = Math.max(state.feverTime, seconds || 4.5);
    state.feverTick = 0;
    state.wallTime = Math.max(state.wallTime, (seconds || 4.5) + 2);
    state.flashAlpha = 0.55;
    state.screenShake = 11;
    audio.play('jackpot');
    onVibrate();
    showToast((reason || '狂暴币雨！') + ' 护栏开启 + 免费喷币！', 2.6);
    if (reason && reason.indexOf('777') !== -1) {
      triggerBossEgg('heart', '777狂暴币雨！老板当场心梗！', true);
    } else {
      triggerBossEgg('unplug', '老板偷偷摸到后面准备拔电源了！', true);
    }
  }

  function triggerSlotMachine() {
    if (state.slot.spinning) return;
    state.slot.spinning = true;
    state.slot.timer = 1.25;
    state.slot.spinTick = 0;
    state.slot.bannerText = '老虎机狂转中...';

    const roll = Math.random();
    if (roll < 0.16) state.slot.targets = ['🪙', '🪙', '🪙'];
    else if (roll < 0.25) state.slot.targets = ['🎁', '🎁', '🎁'];
    else if (roll < 0.34) state.slot.targets = ['7️⃣', '7️⃣', '7️⃣'];
    else {
      const syms = ['🍒', '🔔', '🪙', '7️⃣', '🎁', '⭐'];
      const a = syms[Math.floor(Math.random() * syms.length)];
      let b = syms[Math.floor(Math.random() * syms.length)];
      if (b === a) b = syms[(syms.indexOf(a) + 1) % syms.length];
      state.slot.targets = [a, b, syms[Math.floor(Math.random() * syms.length)]];
    }
  }

  function resolveSlotReward() {
    const r = state.slot.targets;
    state.slot.reels = [r[0], r[1], r[2]];
    if (r[0] === r[1] && r[1] === r[2]) {
      state.slotsWon += 1;
      if (r[0] === '7️⃣') {
        state.slot.bannerText = '777 狂暴币雨！！';
        triggerFever(5.0, '777 SUPER JACKPOT！');
      } else if (r[0] === '🎁') {
        state.slot.bannerText = '大奖！空降狂热金蛋！';
        audio.play('jackpot');
        const egg = makeItem((Math.random() - 0.5) * 0.4, 0.12, 'egg', 1);
        egg.shelf = 'upper';
        state.tableItems.push(egg);
        showToast('空降一颗 12 币狂热金蛋！', 2.4);
      } else {
        state.slot.bannerText = '连中！送 8 枚雨点币！';
        audio.play('jackpot');
        for (let i = 0; i < 8; i++) {
          setTimeout(function () {
            dropCoin(STAGE_W / 2 + (Math.random() - 0.5) * 140, true, i % 3 === 0 ? 'gold' : 'silver');
          }, i * 65);
        }
      }
    } else {
      state.slot.bannerText = '差一点！继续投币进摇奖口';
    }
  }

  function resetGame() {
    state.coins = START_COINS;
    state.dropped = 0;
    state.won = 0;
    state.eaten = 0;
    state.slotsWon = 0;
    state.shakesUsed = 0;
    state.combo = 0;
    state.maxCombo = 0;
    state.comboTimer = 0;
    state.comboBannerTimer = 0;
    state.gameOver = false;
    state.wonGoalReached = false;
    state.modalMode = null;
    state.settleIdleTime = 0;
    state.feverTime = 0;
    state.wallTime = 0;
    state.wallLift = 0;
    state.shakeCD = 0;
    state.flashAlpha = 0;
    state.slapHandTimer = 0;
    state.cabinetRockTimer = 0;
    state.slot.spinning = false;
    state.slot.bannerText = '投币进摇奖口 · 777狂暴币雨';
    seedBoard();
    showToast('满血新机！30 币挑战推到 80 币！', 2.2);
  }

  function update(dt) {
    const stepDt = Math.min(dt, 0.045);
    state.time += stepDt;

    if (state.toastTimer > 0) state.toastTimer = Math.max(0, state.toastTimer - stepDt);
    if (state.comboBannerTimer > 0) state.comboBannerTimer = Math.max(0, state.comboBannerTimer - stepDt);
    if (state.slapHandTimer > 0) state.slapHandTimer = Math.max(0, state.slapHandTimer - stepDt);
    if (state.cabinetRockTimer > 0) state.cabinetRockTimer = Math.max(0, state.cabinetRockTimer - stepDt);
    if (state.shakeCD > 0) state.shakeCD = Math.max(0, state.shakeCD - stepDt);
    if (state.wallTime > 0) {
      state.wallTime = Math.max(0, state.wallTime - stepDt);
      state.wallLift = Math.min(1, state.wallLift + stepDt * 6);
    } else {
      state.wallLift = Math.max(0, state.wallLift - stepDt * 5);
    }
    if (state.screenShake > 0) state.screenShake = Math.max(0, state.screenShake - stepDt * 42);
    if (state.flashAlpha > 0) state.flashAlpha = Math.max(0, state.flashAlpha - stepDt * 1.4);
    if (state.comboTimer > 0) {
      state.comboTimer -= stepDt;
      if (state.comboTimer <= 0) state.combo = 0;
    }
    if (state.bossEgg) {
      state.bossEgg.t += stepDt;
      if (state.bossEgg.t >= state.bossEgg.duration) state.bossEgg = null;
    }

    // Fever mode free coin rain
    if (state.feverTime > 0) {
      state.feverTime = Math.max(0, state.feverTime - stepDt);
      state.feverTick += stepDt;
      if (state.feverTick >= 0.14) {
        state.feverTick = 0;
        dropCoin(STAGE_W / 2 + (Math.random() - 0.5) * 145, true, Math.random() < 0.45 ? 'gold' : 'silver');
      }
    }

    // Moving spin gate
    state.gateX += state.gateDir * 68 * stepDt;
    if (state.gateX > STAGE_W / 2 + 64) { state.gateX = STAGE_W / 2 + 64; state.gateDir = -1; }
    if (state.gateX < STAGE_W / 2 - 64) { state.gateX = STAGE_W / 2 - 64; state.gateDir = 1; }

    // Slot machine reels
    if (state.slot.spinning) {
      state.slot.timer -= stepDt;
      state.slot.spinTick += stepDt;
      if (state.slot.spinTick >= 0.065) {
        state.slot.spinTick = 0;
        const syms = ['7️⃣', '🪙', '🎁', '🍒', '🔔', '⭐'];
        state.slot.reels = [
          syms[Math.floor(Math.random() * syms.length)],
          syms[Math.floor(Math.random() * syms.length)],
          syms[Math.floor(Math.random() * syms.length)],
        ];
      }
      if (state.slot.timer <= 0) {
        state.slot.spinning = false;
        resolveSlotReward();
      }
    }

    // 1) Backboard pegboard coins
    for (let i = state.backboardCoins.length - 1; i >= 0; i--) {
      const c = state.backboardCoins[i];
      c.vy += 680 * stepDt;
      c.x += c.vx * stepDt;
      c.y += c.vy * stepDt;
      c.spin += stepDt * 12;

      if (c.x < 86) { c.x = 86; c.vx = Math.abs(c.vx) * 0.65; }
      if (c.x > STAGE_W - 86) { c.x = STAGE_W - 86; c.vx = -Math.abs(c.vx) * 0.65; }

      for (let r = 0; r < PEG_ROWS.length; r++) {
        const py = PEG_Y[r];
        for (let pi = 0; pi < PEG_ROWS[r].length; pi++) {
          const px = PEG_ROWS[r][pi];
          const dx = c.x - px;
          const dy = c.y - py;
          const dist = Math.hypot(dx, dy);
          const minD = c.r + 5.5;
          if (dist < minD && dist > 0.01) {
            const nx = dx / dist;
            const ny = dy / dist;
            c.x = px + nx * minD;
            c.y = py + ny * minD;
            const dot = c.vx * nx + c.vy * ny;
            c.vx = (c.vx - 1.5 * dot * nx) + (Math.random() - 0.5) * 45;
            c.vy = (c.vy - 1.5 * dot * ny) * 0.72;
            audio.play('clink');
          }
        }
      }

      if (!c.passedGate && c.y >= 220 && c.y <= 246 && Math.abs(c.x - state.gateX) < 34) {
        c.passedGate = true;
        spawnSpark(c.x, c.y, '#fde047', 10);
        addPopup(c.x, c.y - 12, '摇奖!', '#fde047');
        triggerSlotMachine();
      }

      if (c.y >= DECK_TOP_Y + 8) {
        state.backboardCoins.splice(i, 1);
        const u = Math.max(-0.74, Math.min(0.74, (c.x - STAGE_W / 2) / DECK_TOP_HALF_W));
        const it = makeItem(u, 0.04 + Math.random() * 0.03, c.kind, 0);
        it.shelf = 'upper';
        it.z = 8;
        it.vz = 18;
        it.vv = 0.09;
        state.tableItems.push(it);
        audio.play('clink');
      }
    }

    // 2) Pusher bar motion
    state.prevPusherV = state.pusherV;
    const spd = state.feverTime > 0 ? PUSHER_SPEED * 1.4 : PUSHER_SPEED;
    state.pusherPhase += stepDt * spd;
    const t = (Math.sin(state.pusherPhase - Math.PI / 2) + 1) * 0.5;
    state.pusherV = PUSHER_MIN_V + t * (PUSHER_MAX_V - PUSHER_MIN_V);
    const dvPusher = state.pusherV - state.prevPusherV;

    for (let i = 0; i < state.tableItems.length; i++) {
      const it = state.tableItems[i];
      it.sparkle += stepDt * 3;
      if (it.z > 0 || it.vz !== 0) {
        it.vz -= 340 * stepDt;
        it.z += it.vz * stepDt;
        if (it.z <= 0) { it.z = 0; it.vz = 0; }
      }
      if (it.shelf === 'upper') {
        it.v += dvPusher * 0.96 + it.vv * stepDt;
        it.u += it.vu * stepDt;
        it.vu *= Math.pow(0.05, stepDt);
        it.vv *= Math.pow(0.05, stepDt);
      } else {
        if (dvPusher > 0 && it.v < state.pusherV + it.rV + 0.04) {
          it.v = Math.max(it.v, state.pusherV + it.rV);
          it.vv += dvPusher * 3.1;
          it.vu += (it.u * 0.14 + (Math.random() - 0.5) * 0.06) * dvPusher * 4.5;
        }
        it.v += it.vv * stepDt;
        it.u += it.vu * stepDt;
        it.vu *= Math.pow(0.015, stepDt);
        it.vv *= Math.pow(0.015, stepDt);
      }
    }

    for (let pass = 0; pass < 3; pass++) {
      resolveTableCollisions(state.pusherV);
    }

    // 3) Front Drop (WIN) vs Side Eat-Chutes (DRAIN)
    for (let i = state.tableItems.length - 1; i >= 0; i--) {
      const it = state.tableItems[i];
      if (it.shelf === 'lower' && it.v > 0.99) {
        state.tableItems.splice(i, 1);
        const p = project(it.u, 1.0, 0);
        state.chuteItems.push({
          kind: it.kind,
          sx: p.x, sy: p.y,
          vx: (Math.random() - 0.5) * 55,
          vy: 120 + Math.random() * 55,
          spin: 0, rotSpd: 9, won: true,
        });

        state.coins += it.value;
        state.won += it.value;
        state.combo += 1;
        state.comboTimer = 1.45;
        if (state.combo > state.maxCombo) state.maxCombo = state.combo;
        onScoreWon(state.won);

        if (it.kind === 'egg') {
          spawnSpark(p.x, p.y, '#fde047', 16);
          addPopup(p.x, p.y - 16, '金蛋 +' + it.value + '!', '#fde047');
          triggerFever(4.0, '推下金蛋！狂暴金币雨！');
        } else {
          audio.play('win');
          onVibrate();
          spawnSpark(p.x, p.y, it.kind === 'gold' ? '#fde047' : '#e2e8f0', 7);
          addPopup(p.x, p.y - 10, '+' + it.value, it.kind === 'gold' ? '#fde047' : '#4ade80');
          if (state.combo >= 3) {
            showComboBanner(state.combo);
            if (state.combo >= 6) state.flashAlpha = Math.max(state.flashAlpha, 0.28);
          }
        }

        state.settleIdleTime = 0;

        if (!state.wonGoalReached && state.coins >= WIN_GOAL) {
          state.wonGoalReached = true;
          audio.play('jackpot');
          showToast('赢麻了！突破 ' + WIN_GOAL + ' 枚游戏币！', 3.2);
          triggerBossEgg('heart', '老板心梗倒地！快打 120！！', true);
          state.modalMode = 'win';
        }
        continue;
      }

      if (state.wallTime <= 0 && (it.u < -0.88 || it.u > 0.88) && it.v > 0.45) {
        state.tableItems.splice(i, 1);
        const p = project(it.u, it.v, 0);
        state.chuteItems.push({
          kind: it.kind,
          sx: p.x, sy: p.y,
          vx: it.u < 0 ? -55 : 55,
          vy: 140, spin: 0, rotSpd: 10, won: false,
        });
        const prevBucket = Math.floor(state.eaten / 10);
        state.eaten += it.value;
        audio.play('eat');
        addPopup(it.u < 0 ? p.x + 18 : p.x - 18, p.y, '被吃了!', '#f87171');
        if (Math.floor(state.eaten / 10) > prevBucket) {
          triggerBossEgg('laugh', null, false);
        }
      }
    }

    // 4) Chute tumble & return tray pile
    for (let i = state.chuteItems.length - 1; i >= 0; i--) {
      const f = state.chuteItems[i];
      f.vy += 740 * stepDt;
      f.sx += f.vx * stepDt;
      f.sy += f.vy * stepDt;
      f.spin += f.rotSpd * stepDt;
      if (f.won && f.sy >= TRAY_BOTTOM_Y - 12) {
        state.chuteItems.splice(i, 1);
        state.trayPile.push({
          x: Math.max(48, Math.min(STAGE_W - 48, f.sx)),
          y: TRAY_BOTTOM_Y - 10 - Math.random() * 16,
          kind: f.kind,
          life: 4.0,
        });
        if (state.trayPile.length > 30) state.trayPile.shift();
      } else if (f.sy > STAGE_H + 35) {
        state.chuteItems.splice(i, 1);
      }
    }

    for (let i = state.trayPile.length - 1; i >= 0; i--) {
      state.trayPile[i].life -= stepDt;
      if (state.trayPile[i].life <= 0) state.trayPile.splice(i, 1);
    }
    for (let i = state.particles.length - 1; i >= 0; i--) {
      const pt = state.particles[i];
      pt.vy += 290 * stepDt;
      pt.x += pt.vx * stepDt;
      pt.y += pt.vy * stepDt;
      pt.life -= stepDt;
      if (pt.life <= 0) state.particles.splice(i, 1);
    }
    for (let i = state.popups.length - 1; i >= 0; i--) {
      const pop = state.popups[i];
      pop.y += pop.vy * stepDt;
      pop.life -= stepDt * 1.15;
      if (pop.life <= 0) state.popups.splice(i, 1);
    }

    // 5) Bankruptcy check
    if (!state.gameOver && state.coins <= 0 && state.backboardCoins.length === 0 && !state.slot.spinning && state.feverTime <= 0) {
      state.settleIdleTime += stepDt;
      if (state.settleIdleTime >= 1.6) {
        state.gameOver = true;
        audio.play('eat');
        triggerBossEgg('laugh', '欢迎下次再来光顾兴旺电玩城~', true);
        state.modalMode = 'lose';
      }
    } else {
      state.settleIdleTime = 0;
    }
  }

  function drawItem(ctx, it) {
    const p = project(it.u, it.v, it.z);
    const rx = (it.kind === 'egg' ? 25 : 19) * p.scale;
    const ry = rx * (it.kind === 'egg' ? 1.15 : 0.64);
    const thick = (it.kind === 'egg' ? 5 : 4.5) * p.scale;

    ctx.fillStyle = 'rgba(0,0,0,0.42)';
    ctx.beginPath();
    ctx.ellipse(p.x, p.y + thick + 2, rx * 0.96, ry * 0.85, 0, 0, Math.PI * 2);
    ctx.fill();

    if (it.kind === 'egg') {
      if (imgReady(sprites.egg)) {
        const ew = rx * 2.15;
        const eh = ew * (sprites.egg.naturalHeight / sprites.egg.naturalWidth);
        ctx.drawImage(sprites.egg, p.x - ew / 2, p.y - eh * 0.72, ew, eh);
      } else {
        ctx.fillStyle = '#facc15';
        ctx.beginPath();
        ctx.ellipse(p.x, p.y - rx * 0.4, rx * 0.85, rx * 1.1, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      return;
    }

    const sp = it.kind === 'gold' ? sprites.gold : sprites.silver;
    // Metallic rim thickness
    ctx.fillStyle = it.kind === 'gold' ? '#b45309' : '#64748b';
    ctx.beginPath();
    ctx.ellipse(p.x, p.y + thick, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();

    if (imgReady(sp)) {
      ctx.drawImage(sp, p.x - rx, p.y - ry, rx * 2, ry * 2);
    } else {
      ctx.fillStyle = it.kind === 'gold' ? '#facc15' : '#e2e8f0';
      ctx.beginPath();
      ctx.ellipse(p.x, p.y, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.strokeStyle = it.kind === 'gold' ? '#fef08a' : '#f8fafc';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.ellipse(p.x, p.y, rx, ry, 0, 0, Math.PI * 2);
    ctx.stroke();
  }

  // One-time pre-baked static cabinet stage layer (zero per-frame gradient overhead!)
  let staticStageCanvas = null;
  function buildStaticStageCanvas() {
    if (typeof document === 'undefined') return null;
    const c = document.createElement('canvas');
    c.width = STAGE_W * 2;
    c.height = STAGE_H * 2;
    const g = c.getContext('2d');
    if (!g) return null;
    g.scale(2, 2);

    // 1) Warm translucent velvet backboard (lets cabinet-bg.jpg shine through!)
    const bbGrad = g.createLinearGradient(0, 12, 0, DECK_TOP_Y + 8);
    bbGrad.addColorStop(0, 'rgba(69, 10, 10, 0.72)');
    bbGrad.addColorStop(0.55, 'rgba(38, 12, 10, 0.80)');
    bbGrad.addColorStop(1, 'rgba(20, 8, 7, 0.88)');
    g.fillStyle = bbGrad;
    roundedRectPath(g, 18, 12, STAGE_W - 36, DECK_TOP_Y + 4, 16);
    g.fill();
    g.strokeStyle = '#d97706';
    g.lineWidth = 3;
    g.stroke();
    g.strokeStyle = 'rgba(254, 240, 138, 0.45)';
    g.lineWidth = 1;
    roundedRectPath(g, 22, 16, STAGE_W - 44, DECK_TOP_Y - 4, 13);
    g.stroke();

    // Decorative gold rivets on backboard corners
    const rivets = [[30, 24], [STAGE_W - 30, 24], [30, DECK_TOP_Y + 2], [STAGE_W - 30, DECK_TOP_Y + 2]];
    for (let i = 0; i < rivets.length; i++) {
      g.fillStyle = '#92400e';
      g.beginPath(); g.arc(rivets[i][0], rivets[i][1] + 1, 4, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#fde047';
      g.beginPath(); g.arc(rivets[i][0], rivets[i][1], 3.2, 0, Math.PI * 2); g.fill();
    }

    // 2) 3D Trapezoid Brushed Steel Pusher Deck
    const tl = project(-1, 0, 0);
    const tr = project(1, 0, 0);
    const bl = project(-1, 1, 0);
    const br = project(1, 1, 0);

    // Outer brass cabinet side rails
    g.fillStyle = '#78350f';
    g.beginPath();
    g.moveTo(tl.x - 10, tl.y - 4);
    g.lineTo(tr.x + 10, tr.y - 4);
    g.lineTo(br.x + 12, br.y + 14);
    g.lineTo(bl.x - 12, bl.y + 14);
    g.closePath();
    g.fill();
    g.strokeStyle = '#f59e0b';
    g.lineWidth = 2.5;
    g.stroke();

    // Brushed steel deck gradient
    const deckGrad = g.createLinearGradient(0, tl.y, 0, bl.y);
    deckGrad.addColorStop(0, '#1e293b');
    deckGrad.addColorStop(0.28, '#334155');
    deckGrad.addColorStop(0.65, '#475569');
    deckGrad.addColorStop(0.90, '#64748b');
    deckGrad.addColorStop(1, '#334155');
    g.fillStyle = deckGrad;
    g.beginPath();
    g.moveTo(tl.x, tl.y);
    g.lineTo(tr.x, tr.y);
    g.lineTo(br.x, br.y);
    g.lineTo(bl.x, bl.y);
    g.closePath();
    g.fill();

    // Center metallic sheen & perspective guide lines
    const sheenGrad = g.createLinearGradient(bl.x, 0, br.x, 0);
    sheenGrad.addColorStop(0, 'rgba(15, 23, 42, 0.45)');
    sheenGrad.addColorStop(0.25, 'rgba(255, 255, 255, 0.06)');
    sheenGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.16)');
    sheenGrad.addColorStop(0.75, 'rgba(255, 255, 255, 0.06)');
    sheenGrad.addColorStop(1, 'rgba(15, 23, 42, 0.45)');
    g.fillStyle = sheenGrad;
    g.beginPath();
    g.moveTo(tl.x, tl.y);
    g.lineTo(tr.x, tr.y);
    g.lineTo(br.x, br.y);
    g.lineTo(bl.x, bl.y);
    g.closePath();
    g.fill();

    // Subtle horizontal brushed-steel ribs
    g.strokeStyle = 'rgba(255, 255, 255, 0.07)';
    g.lineWidth = 1;
    for (let v = 0.25; v < 0.98; v += 0.12) {
      const rl = project(-0.84, v, 0);
      const rr = project(0.84, v, 0);
      g.beginPath(); g.moveTo(rl.x, rl.y); g.lineTo(rr.x, rr.y); g.stroke();
    }

    // 3) Realistic Recessed Side Eat-Chutes (dark metal pit + hazard bevel)
    function drawEatChute(side) {
      const s = side; // -1 left, +1 right
      const oTop = project(s * 0.99, 0.42, 0);
      const iTop = project(s * 0.84, 0.42, 0);
      const oBot = project(s * 1.01, 0.99, 0);
      const iBot = project(s * 0.85, 0.99, 0);

      // Deep dark pit
      g.fillStyle = '#090707';
      g.beginPath();
      g.moveTo(oTop.x, oTop.y);
      g.lineTo(iTop.x, iTop.y);
      g.lineTo(iBot.x, iBot.y);
      g.lineTo(oBot.x, oBot.y);
      g.closePath();
      g.fill();

      // Inner metallic drop bevel
      g.strokeStyle = '#991b1b';
      g.lineWidth = 2;
      g.beginPath(); g.moveTo(iTop.x, iTop.y); g.lineTo(iBot.x, iBot.y); g.stroke();

      // Yellow/red hazard ticks along inner lip
      for (let k = 0; k < 5; k++) {
        const v0 = 0.46 + k * 0.105;
        const p0 = project(s * 0.85, v0, 0);
        const p1 = project(s * 0.85, v0 + 0.05, 0);
        g.strokeStyle = k % 2 === 0 ? '#facc15' : '#ef4444';
        g.lineWidth = 2.5;
        g.beginPath(); g.moveTo(p0.x, p0.y); g.lineTo(p1.x, p1.y); g.stroke();
      }
    }
    drawEatChute(-1);
    drawEatChute(1);

    // 4) Front golden metallic drop lip with bevel highlight
    const lipGrad = g.createLinearGradient(0, bl.y, 0, bl.y + 14);
    lipGrad.addColorStop(0, '#fde047');
    lipGrad.addColorStop(0.35, '#d97706');
    lipGrad.addColorStop(1, '#78350f');
    g.fillStyle = lipGrad;
    g.fillRect(bl.x - 4, bl.y, (br.x - bl.x) + 8, 14);
    g.strokeStyle = '#fef08a';
    g.lineWidth = 1.2;
    g.beginPath(); g.moveTo(bl.x - 4, bl.y + 1); g.lineTo(br.x + 4, bl.y + 1); g.stroke();

    // 4b) Recessed dark arcade coin-return hopper behind coinTray
    const chuteGrad = g.createLinearGradient(0, bl.y + 14, 0, STAGE_H);
    chuteGrad.addColorStop(0, 'rgba(10, 6, 5, 0.94)');
    chuteGrad.addColorStop(1, 'rgba(24, 14, 11, 0.98)');
    g.fillStyle = chuteGrad;
    roundedRectPath(g, 14, bl.y + 14, STAGE_W - 28, STAGE_H - (bl.y + 14), 14);
    g.fill();
    g.strokeStyle = '#92400e';
    g.lineWidth = 2;
    g.stroke();

    // 4c) Brass sliding coin rail across upper pegboard
    g.fillStyle = 'rgba(20, 12, 10, 0.88)';
    g.fillRect(36, 148, STAGE_W - 72, 7);
    g.strokeStyle = '#d97706';
    g.lineWidth = 1.4;
    g.strokeRect(36, 148, STAGE_W - 72, 7);

    // 5) Pegboard metallic gold pins (pre-baked)
    for (let r = 0; r < PEG_ROWS.length; r++) {
      for (let pi = 0; pi < PEG_ROWS[r].length; pi++) {
        const px = PEG_ROWS[r][pi];
        const py = PEG_Y[r];
        g.fillStyle = 'rgba(0,0,0,0.55)';
        g.beginPath(); g.arc(px, py + 3, 6.5, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#b45309';
        g.beginPath(); g.arc(px, py + 1, 6, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#fde047';
        g.beginPath(); g.arc(px, py, 5, 0, Math.PI * 2); g.fill();
        g.fillStyle = '#ffffff';
        g.beginPath(); g.arc(px - 1.6, py - 1.6, 1.6, 0, Math.PI * 2); g.fill();
      }
    }

    return c;
  }

  function drawSlotSymbol(ctx, font, sym, x, y) {
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    if (sym === '7️⃣') {
      // Crisp retro crimson-and-gold arcade "7" (replaces ugly flat blue emoji box!)
      ctx.font = 'bold 34px ' + font;
      ctx.fillStyle = '#7f1d1d';
      ctx.fillText('7', x + 1.5, y + 2);
      ctx.fillStyle = '#dc2626';
      ctx.fillText('7', x, y);
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 1.6;
      ctx.strokeText('7', x, y);
      return;
    }
    if (sym === '🪙') {
      if (imgReady(sprites.gold)) {
        ctx.drawImage(sprites.gold, x - 14, y - 14, 28, 28);
        return;
      }
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath(); ctx.arc(x, y, 12, 0, Math.PI * 2); ctx.fill();
      return;
    }
    if (sym === '🎁') {
      ctx.font = 'bold 26px ' + font;
      ctx.fillStyle = '#b45309';
      ctx.fillText('★', x + 1, y + 1.5);
      ctx.fillStyle = '#facc15';
      ctx.fillText('★', x, y);
      return;
    }
    ctx.font = 'bold 24px ' + font;
    ctx.fillStyle = '#b91c1c';
    ctx.fillText(sym === '🍒' ? '♦' : (sym === '🔔' ? '●' : '★'), x, y);
  }

  function renderFullBleedBg(ctx, cw, ch) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    if (imgReady(sprites.bg)) {
      const iw = sprites.bg.naturalWidth;
      const ih = sprites.bg.naturalHeight;
      const scale = Math.max(cw / iw, ch / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      ctx.drawImage(sprites.bg, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
      ctx.fillStyle = 'rgba(18, 8, 6, 0.28)';
      ctx.fillRect(0, 0, cw, ch);
    } else {
      ctx.fillStyle = '#240c09';
      ctx.fillRect(0, 0, cw, ch);
    }
  }

  function renderStage(ctx, font, stageX, stageY, stageScale, showBossAndSlap) {
    if (!staticStageCanvas) staticStageCanvas = buildStaticStageCanvas();

    ctx.save();
    let rockAngle = 0;
    let rockOx = 0;
    if (state.cabinetRockTimer > 0) {
      const p = state.cabinetRockTimer / 0.62;
      rockAngle = Math.sin(p * Math.PI * 4) * 0.045 * p;
      rockOx = Math.sin(p * Math.PI * 4) * 10 * p;
    }
    const sx = state.screenShake > 0 ? (Math.random() - 0.5) * state.screenShake * 0.7 : 0;
    const sy = state.screenShake > 0 ? (Math.random() - 0.5) * state.screenShake * 0.7 : 0;

    ctx.translate(stageX + (STAGE_W * stageScale) / 2 + rockOx + sx, stageY + (STAGE_H * stageScale) / 2 + sy);
    ctx.rotate(rockAngle);
    ctx.scale(stageScale, stageScale);
    ctx.translate(-STAGE_W / 2, -STAGE_H / 2);

    // 1) Draw pre-baked rich 3D steel deck, brass rails, eat-chutes, hopper & backboard in 1 drawImage!
    if (staticStageCanvas) {
      ctx.drawImage(staticStageCanvas, 0, 0, STAGE_W, STAGE_H);
    }

    // 2) Sleek Proportioned Brass 3-Reel Slot Machine (190 x 121, exact 480:305 ratio!)
    const slotW = 190;
    const slotH = 121;
    const slotX = (STAGE_W - slotW) / 2;
    const slotY = 6;
    if (imgReady(sprites.slotFrame)) {
      ctx.drawImage(sprites.slotFrame, slotX, slotY, slotW, slotH);
    } else {
      ctx.fillStyle = '#7f1d1d';
      roundedRectPath(ctx, slotX, slotY, slotW, slotH, 12);
      ctx.fill();
    }

    const reelXs = [slotX + slotW * 0.246, slotX + slotW * 0.500, slotX + slotW * 0.752];
    const reelY = slotY + slotH * 0.535;
    for (let i = 0; i < 3; i++) {
      drawSlotSymbol(ctx, font, state.slot.reels[i], reelXs[i], reelY);
    }

    // Compact status banner pill tucked cleanly under slot frame
    ctx.fillStyle = 'rgba(20, 8, 6, 0.88)';
    roundedRectPath(ctx, 76, 122, STAGE_W - 152, 20, 10);
    ctx.fill();
    ctx.strokeStyle = 'rgba(245, 158, 11, 0.65)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = state.feverTime > 0 ? '#fde047' : '#fed7aa';
    ctx.font = 'bold 11px ' + font;
    ctx.fillText(state.slot.bannerText, STAGE_W / 2, 132);

    // Sliding brass dropper nozzle + vertical golden drop-aim guide on coin rail
    ctx.save();
    ctx.strokeStyle = 'rgba(253, 224, 71, 0.42)';
    ctx.lineWidth = 2;
    for (let gy = 160; gy < 226; gy += 10) {
      ctx.beginPath();
      ctx.moveTo(state.aimX, gy);
      ctx.lineTo(state.aimX, gy + 5);
      ctx.stroke();
    }
    ctx.translate(state.aimX, 151);
    ctx.fillStyle = '#fde047';
    ctx.strokeStyle = '#78350f';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-12, -6); ctx.lineTo(12, -6); ctx.lineTo(7, 9); ctx.lineTo(-7, 9);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Bright tip highlight
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(0, 1, 2.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 3) Moving Spin Gate (cleanly visible above upper pusher shelf!)
    const gw = 80;
    const gh = 22;
    if (imgReady(sprites.spinGate)) {
      ctx.drawImage(sprites.spinGate, state.gateX - gw / 2, 203, gw, gh);
    } else {
      ctx.fillStyle = '#eab308';
      roundedRectPath(ctx, state.gateX - 36, 205, 72, 18, 6);
      ctx.fill();
    }

    // 4) Backboard falling coins
    for (let i = 0; i < state.backboardCoins.length; i++) {
      const c = state.backboardCoins[i];
      const sp = c.kind === 'gold' ? sprites.gold : sprites.silver;
      if (imgReady(sp)) {
        ctx.drawImage(sp, c.x - c.r, c.y - c.r, c.r * 2, c.r * 2);
      } else {
        ctx.fillStyle = c.kind === 'gold' ? '#facc15' : '#e2e8f0';
        ctx.beginPath();
        ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // 5) Retractable 3D Chrome + Acrylic Guardrails when active
    if (state.wallLift > 0.02) {
      const liftH = 20 * state.wallLift;
      const eatInTopL = project(-0.84, 0.42, 0);
      const eatInBotL = project(-0.85, 0.99, 0);
      const eatInTopR = project(0.84, 0.42, 0);
      const eatInBotR = project(0.85, 0.99, 0);

      ctx.fillStyle = 'rgba(56, 189, 248, 0.72)';
      ctx.strokeStyle = '#e0f2fe';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(eatInTopL.x, eatInTopL.y - liftH);
      ctx.lineTo(eatInBotL.x, eatInBotL.y - liftH);
      ctx.lineTo(eatInBotL.x, eatInBotL.y);
      ctx.lineTo(eatInTopL.x, eatInTopL.y);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(eatInTopR.x, eatInTopR.y - liftH);
      ctx.lineTo(eatInBotR.x, eatInBotR.y - liftH);
      ctx.lineTo(eatInBotR.x, eatInBotR.y);
      ctx.lineTo(eatInTopR.x, eatInTopR.y);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    // 6) Moving 3D Chrome & Gold Pusher Shelf (layered metallic shading, zero per-frame gradient)
    const pl = project(-0.92, state.pusherV, 0);
    const pr = project(0.92, state.pusherV, 0);
    const pTopL = project(-0.92, 0, 0);
    const pTopR = project(0.92, 0, 0);

    // Drop shadow cast on lower deck
    ctx.fillStyle = 'rgba(0, 0, 0, 0.42)';
    ctx.beginPath();
    ctx.moveTo(pl.x, pl.y + 4);
    ctx.lineTo(pr.x, pr.y + 4);
    ctx.lineTo(pr.x + 4, pr.y + 14);
    ctx.lineTo(pl.x - 4, pl.y + 14);
    ctx.closePath();
    ctx.fill();

    // Chrome top deck base
    ctx.fillStyle = '#64748b';
    ctx.beginPath();
    ctx.moveTo(pTopL.x, pTopL.y - 14);
    ctx.lineTo(pTopR.x, pTopR.y - 14);
    ctx.lineTo(pr.x, pr.y - 14);
    ctx.lineTo(pl.x, pl.y - 14);
    ctx.closePath();
    ctx.fill();

    // Brushed chrome center highlight band
    const pMidL = project(-0.48, state.pusherV, 0);
    const pMidR = project(0.48, state.pusherV, 0);
    const pTopMidL = project(-0.48, 0, 0);
    const pTopMidR = project(0.48, 0, 0);
    ctx.fillStyle = '#94a3b8';
    ctx.beginPath();
    ctx.moveTo(pTopMidL.x, pTopMidL.y - 14);
    ctx.lineTo(pTopMidR.x, pTopMidR.y - 14);
    ctx.lineTo(pMidR.x, pMidR.y - 14);
    ctx.lineTo(pMidL.x, pMidL.y - 14);
    ctx.closePath();
    ctx.fill();

    // Pusher front golden bevel face (two-tone 3D bar)
    ctx.fillStyle = state.feverTime > 0 ? '#fde047' : '#f59e0b';
    ctx.beginPath();
    ctx.moveTo(pl.x, pl.y - 14);
    ctx.lineTo(pr.x, pr.y - 14);
    ctx.lineTo(pr.x, pr.y - 4);
    ctx.lineTo(pl.x, pl.y - 4);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = state.feverTime > 0 ? '#eab308' : '#b45309';
    ctx.beginPath();
    ctx.moveTo(pl.x, pl.y - 4);
    ctx.lineTo(pr.x, pr.y - 4);
    ctx.lineTo(pr.x, pr.y + 6);
    ctx.lineTo(pl.x, pl.y + 6);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = '#fef08a';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(pl.x, pl.y - 13);
    ctx.lineTo(pr.x, pr.y - 13);
    ctx.stroke();

    // 7) Sorted table coins & golden egg
    const sorted = state.tableItems.slice().sort(function (a, b) {
      if (a.shelf !== b.shelf) return a.shelf === 'upper' ? -1 : 1;
      if (Math.abs(a.v - b.v) > 0.015) return a.v - b.v;
      return a.z - b.z;
    });
    for (let i = 0; i < sorted.length; i++) {
      drawItem(ctx, sorted[i]);
    }

    // 9) Return Coin Tray (natural proportion seated cleanly inside recessed dark hopper)
    if (imgReady(sprites.coinTray)) {
      const tw = 264;
      const th = 92;
      ctx.drawImage(sprites.coinTray, (STAGE_W - tw) / 2, 556, tw, th);
    } else {
      ctx.fillStyle = '#44403c';
      roundedRectPath(ctx, 58, 560, STAGE_W - 116, 86, 14);
      ctx.fill();
    }

    // Piled coins neatly inside stainless steel return basin
    for (let i = 0; i < state.trayPile.length; i++) {
      const tp = state.trayPile[i];
      const sp = tp.kind === 'gold' ? sprites.gold : sprites.silver;
      if (imgReady(sp)) {
        const tx = Math.max(88, Math.min(STAGE_W - 88, tp.x));
        const ty = Math.max(594, Math.min(632, tp.y));
        ctx.drawImage(sp, tx - 11, ty - 7, 22, 14);
      }
    }

    // Falling chute coins
    for (let i = 0; i < state.chuteItems.length; i++) {
      const f = state.chuteItems[i];
      const sp = f.kind === 'gold' ? sprites.gold : sprites.silver;
      if (imgReady(sp)) {
        ctx.drawImage(sp, f.sx - 13, f.sy - 13, 26, 26);
      }
    }

    // Sparks & score popups
    for (let i = 0; i < state.particles.length; i++) {
      const pt = state.particles[i];
      ctx.fillStyle = pt.color;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = 'bold 16px ' + font;
    for (let i = 0; i < state.popups.length; i++) {
      const pop = state.popups[i];
      ctx.fillStyle = pop.color;
      ctx.fillText(pop.text, pop.x, pop.y);
    }

    // Combo Banner
    if (state.comboBannerTimer > 0) {
      ctx.fillStyle = 'rgba(153, 27, 27, 0.92)';
      roundedRectPath(ctx, 62, 266, STAGE_W - 124, 62, 16);
      ctx.fill();
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 2.5;
      ctx.stroke();
      ctx.fillStyle = '#fde047';
      ctx.font = 'bold 26px ' + font;
      ctx.fillText(state.comboBannerText, STAGE_W / 2, 289);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 13px ' + font;
      ctx.fillText(state.comboBannerSub, STAGE_W / 2, 314);
    }

    // Toast pill
    if (state.toastTimer > 0 && state.toastText) {
      ctx.fillStyle = 'rgba(20, 14, 12, 0.92)';
      roundedRectPath(ctx, 26, 180, STAGE_W - 52, 30, 15);
      ctx.fill();
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.fillStyle = '#fef08a';
      ctx.font = 'bold 12px ' + font;
      ctx.fillText(state.toastText, STAGE_W / 2, 195);
    }

    // 10) Slap Hand FX + Bottom-Right Boss Easter-Egg Popups (Detail scene)
    if (showBossAndSlap) {
      if (state.slapHandTimer > 0 && imgReady(sprites.slapHand)) {
        const p = 1 - state.slapHandTimer / 0.56;
        const hx = p < 0.35 ? STAGE_W + 40 - (p / 0.35) * 190 : STAGE_W - 150 + ((p - 0.35) / 0.65) * 190;
        ctx.drawImage(sprites.slapHand, hx, 250, 175, 175);
        if (p > 0.25 && p < 0.72) {
          ctx.fillStyle = '#fde047';
          ctx.font = 'bold 34px ' + font;
          ctx.fillText('啪!!', STAGE_W - 86, 286);
        }
      }

      if (state.bossEgg) {
        const egg = state.bossEgg;
        const cfg = BOSS_CFG[egg.type];
        const sp = sprites[cfg.imgKey];
        const prog = egg.t / egg.duration;
        let alpha = 1;
        if (prog < 0.1) alpha = prog / 0.1;
        else if (prog > 0.82) alpha = Math.max(0, (1 - prog) / 0.18);

        // Flash effect for heart attack / angry / unplug / laugh
        const blink = Math.sin(egg.t * 22) > 0;
        const shakeX = (egg.type === 'heart' || egg.type === 'angry') && prog < 0.5
          ? Math.sin(egg.t * 36) * 5
          : 0;
        const bounceY = egg.type === 'laugh' ? -Math.abs(Math.sin(egg.t * 14)) * 8 : 0;

        ctx.save();
        ctx.globalAlpha = alpha;
        const bx = STAGE_W - 134 + shakeX;
        const by = 468 + bounceY;

        if (imgReady(sp)) {
          const ih = 132;
          const iw = ih * (sp.naturalWidth / sp.naturalHeight);
          if (blink) {
            ctx.fillStyle = cfg.color;
            ctx.globalAlpha = alpha * 0.28;
            ctx.beginPath();
            ctx.arc(bx + iw / 2, by + ih / 2, 62, 0, Math.PI * 2);
            ctx.fill();
            ctx.globalAlpha = alpha;
          }
          ctx.drawImage(sp, STAGE_W - iw - 8 + shakeX, by, iw, ih);
        }

        // Comic speech bubble above boss
        const bw = Math.min(256, Math.max(150, egg.text.length * 13 + 22));
        const bubbleX = STAGE_W - bw - 10 + shakeX;
        const bubbleY = by - 34;
        ctx.fillStyle = '#fffbeb';
        roundedRectPath(ctx, bubbleX, bubbleY, bw, 28, 12);
        ctx.fill();
        ctx.strokeStyle = cfg.color;
        ctx.lineWidth = 2.2;
        ctx.stroke();
        ctx.fillStyle = '#991b1b';
        ctx.font = 'bold 12px ' + font;
        ctx.fillText(egg.text, bubbleX + bw / 2, bubbleY + 14);
        ctx.restore();
      }
    }

    // Screen flash overlay
    if (state.flashAlpha > 0.01) {
      ctx.fillStyle = 'rgba(254, 240, 138, ' + Math.min(0.45, state.flashAlpha).toFixed(2) + ')';
      ctx.fillRect(0, 0, STAGE_W, STAGE_H);
    }

    ctx.restore();
  }

  seedBoard();

  return {
    state,
    STAGE_W,
    STAGE_H,
    WIN_GOAL,
    dropCoin,
    burstFive,
    activateWall,
    slapMachine,
    resetGame,
    update,
    renderFullBleedBg,
    renderStage,
  };
}
