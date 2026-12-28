(function (tt) {
var __douyinInteractBridgeEnv = require('./dy-web-env.js').env;
if (!__douyinInteractBridgeEnv) throw new Error('[dy] 请通过互动内容入口加载此模块');
var __douyinInteractBridgeRun = function (__douyinInteractBridgeWin) {
(() => {
  var SFX_PATHS = {
    insert: "assets/audio/insert.mp3",
    clink: "assets/audio/clink.mp3",
    win: "assets/audio/win.mp3",
    eat: "assets/audio/eat.mp3",
    slap: "assets/audio/slap.mp3",
    jackpot: "assets/audio/jackpot.mp3"
  };
  var BGM_PATH = "assets/audio/bgm.mp3";
  function createAudioManager() {
    let muted = false;
    let visible = true;
    let bgm = null;
    let bgmStarted = false;
    let lastClinkAt = 0;
    const pools = {};
    function createPlayer(src, loop2, volume) {
      if (typeof __douyinInteractBridgeWin.dy !== "undefined" && typeof __douyinInteractBridgeWin.dy.createInnerAudioContext === "function") {
        const ctx2 = __douyinInteractBridgeWin.dy.createInnerAudioContext();
        ctx2.src = src;
        ctx2.loop = Boolean(loop2);
        ctx2.volume = volume;
        if (typeof ctx2.onError === "function") {
          ctx2.onError(function() {
          });
        }
        return {
          play: function() {
            try {
              if (!loop2 && typeof ctx2.seek === "function") ctx2.seek(0);
              ctx2.play();
            } catch (_) {
            }
          },
          pause: function() {
            try {
              ctx2.pause();
            } catch (_) {
            }
          },
          stop: function() {
            try {
              ctx2.stop();
            } catch (_) {
            }
          },
          destroy: function() {
            try {
              ctx2.destroy();
            } catch (_) {
            }
          }
        };
      }
      if (typeof __douyinInteractBridgeWin.Audio !== "undefined") {
        const a = new __douyinInteractBridgeWin.Audio(src);
        a.loop = Boolean(loop2);
        a.volume = volume;
        return {
          play: function() {
            try {
              if (!loop2) a.currentTime = 0;
              const p = a.play();
              if (p && typeof p.catch === "function") p.catch(function() {
              });
            } catch (_) {
            }
          },
          pause: function() {
            try {
              a.pause();
            } catch (_) {
            }
          },
          stop: function() {
            try {
              a.pause();
            } catch (_) {
            }
          },
          destroy: function() {
            try {
              a.pause();
            } catch (_) {
            }
          }
        };
      }
      return { play: function() {
      }, pause: function() {
      }, stop: function() {
      }, destroy: function() {
      } };
    }
    function ensureBgm() {
      if (!bgm) {
        bgm = createPlayer(BGM_PATH, true, 0.28);
      }
      return bgm;
    }
    function startBgm() {
      if (muted || !visible) return;
      bgmStarted = true;
      ensureBgm().play();
    }
    function play(name) {
      if (muted || !visible) return;
      const src = SFX_PATHS[name];
      if (!src) return;
      const now = Date.now();
      if (name === "clink") {
        if (now - lastClinkAt < 85) return;
        lastClinkAt = now;
      }
      if (!pools[name]) {
        pools[name] = [
          createPlayer(src, false, name === "clink" ? 0.45 : 0.72),
          createPlayer(src, false, name === "clink" ? 0.45 : 0.72)
        ];
        pools[name].idx = 0;
      }
      const list = pools[name];
      const p = list[list.idx % list.length];
      list.idx += 1;
      p.play();
    }
    function setVisible(isVis) {
      visible = Boolean(isVis);
      if (!visible) {
        if (bgm) bgm.pause();
      } else if (!muted && bgmStarted) {
        ensureBgm().play();
      }
    }
    function toggleMute() {
      muted = !muted;
      if (muted) {
        if (bgm) bgm.pause();
      } else if (visible) {
        startBgm();
      }
      return muted;
    }
    return {
      get muted() {
        return muted;
      },
      startBgm,
      play,
      setVisible,
      toggleMute
    };
  }
  function createCloudProgress(snapshot, restore) {
    const interval = 3e3;
    let loaded = false;
    let loading = false;
    let saving = false;
    let dirty = false;
    let nextRead = 0;
    let nextWrite = 0;
    let timer = null;
    let retryDelay = interval;
    let savedText = null;
    function schedule() {
      if (!loaded || !dirty || saving || timer !== null) return;
      timer = (0, __douyinInteractBridgeWin.setTimeout)(save, Math.max(0, nextWrite - __douyinInteractBridgeWin.performance.now()));
    }
    async function save() {
      timer = null;
      saving = true;
      try {
        const text = JSON.stringify(snapshot());
        if (text !== savedText) {
          const result = await __douyinInteractBridgeWin.dy.saveArchive(text);
          if (!result.ok) throw new Error(result.message);
          savedText = text;
          nextWrite = __douyinInteractBridgeWin.performance.now() + interval;
        }
        dirty = JSON.stringify(snapshot()) !== savedText;
        retryDelay = interval;
      } catch (error) {
        __douyinInteractBridgeWin.console.warn("[\u4E91\u5B58\u6863] \u4FDD\u5B58\u5931\u8D25\uFF0C\u5C06\u91CD\u8BD5", error);
        nextWrite = __douyinInteractBridgeWin.performance.now() + retryDelay;
        retryDelay = Math.min(6e4, retryDelay * 2);
      } finally {
        saving = false;
        schedule();
      }
    }
    async function start() {
      if (loaded || loading || __douyinInteractBridgeWin.performance.now() < nextRead) return;
      loading = true;
      try {
        const result = await __douyinInteractBridgeWin.dy.loadArchive();
        if (!result.ok) throw new Error(result.message);
        if (result.exist) {
          restore(JSON.parse(result.archive));
          savedText = result.archive;
        }
        loaded = true;
        schedule();
      } catch (error) {
        __douyinInteractBridgeWin.console.warn("[\u4E91\u5B58\u6863] \u6682\u65F6\u65E0\u6CD5\u6062\u590D\u8FDB\u5EA6", error);
      } finally {
        nextRead = __douyinInteractBridgeWin.performance.now() + interval;
        loading = false;
      }
    }
    function changed() {
      dirty = true;
      if (loaded) schedule();
      else void start();
    }
    return { start, changed };
  }
  function createBestScore(onRestore) {
    let best = 0;
    const cloud = createCloudProgress(() => ({ best }), (record) => {
      if (!Number.isSafeInteger(record == null ? void 0 : record.best) || record.best < 0) throw new Error("\u65E0\u6548\u7684\u6700\u9AD8\u5206");
      if (record.best > best) {
        best = record.best;
        onRestore == null ? void 0 : onRestore();
      }
    });
    return {
      get best() {
        return best;
      },
      start: cloud.start,
      record(score) {
        if (!Number.isSafeInteger(score) || score <= best) return;
        best = score;
        cloud.changed();
      }
    };
  }
  var STAGE_W = 380;
  var STAGE_H = 650;
  var START_COINS = 30;
  var WIN_GOAL = 80;
  var DECK_TOP_Y = 236;
  var DECK_BOT_Y = 540;
  var DECK_TOP_HALF_W = 132;
  var DECK_BOT_HALF_W = 178;
  var PUSHER_MIN_V = 0.04;
  var PUSHER_MAX_V = 0.35;
  var PUSHER_SPEED = 1.65;
  var TRAY_BOTTOM_Y = 636;
  var PEG_ROWS = [
    [112, 162, 218, 268],
    [136, 190, 244]
  ];
  var PEG_Y = [172, 198];
  var ASSET_LIST = {
    bg: "assets/cabinet-bg.jpg",
    silver: "assets/token-silver.png",
    gold: "assets/token-gold.png",
    egg: "assets/golden-egg.png",
    slapHand: "assets/slap-hand.png",
    slotFrame: "assets/slot-frame.png",
    spinGate: "assets/spin-gate.png",
    coinTray: "assets/coin-tray.png",
    bossHeart: "assets/boss-heartattack.png",
    bossUnplug: "assets/boss-unplug.png",
    bossAngry: "assets/boss-angry.png",
    bossLaugh: "assets/boss-laugh.png"
  };
  var BOSS_CFG = {
    heart: {
      imgKey: "bossHeart",
      color: "#ef4444",
      lines: [
        "\u8001\u677F\u5FC3\u6897\u4E86\uFF01\u522B\u63A8\u4E86\u6C42\u4F60\u4E86\uFF01",
        "\u8001\u677F\u6342\u80F8\u53E3\uFF1A\u6211\u623F\u79DF\u8FD8\u6CA1\u4EA4\u554A\uFF01",
        "\u8001\u677F\u5FEB\u6655\u8FC7\u53BB\u4E86\uFF1A\u8FD9\u6CE2\u8840\u4E8F\uFF01\uFF01"
      ]
    },
    unplug: {
      imgKey: "bossUnplug",
      color: "#facc15",
      lines: [
        "\u8001\u677F\u5077\u5077\u6478\u5230\u540E\u9762\u51C6\u5907\u62D4\u7535\u6E90\u4E86\uFF01",
        "\u8001\u677F\uFF1A\u518D\u55B7\u5E01\u6211\u5C31\u62C9\u7535\u95F8\u4E86\u554A\uFF01"
      ]
    },
    angry: {
      imgKey: "bossAngry",
      color: "#ef4444",
      lines: [
        "\u76D1\u63A7\u9AD8\u6E05\u62CD\u7740\u5462\uFF01\u522B\u62CD\u6211\u673A\u5668\uFF01",
        "\u518D\u62CD\u4E00\u4E0B\u8D54\u4FEE\u673A\u8D39\u554A\u5582\uFF01",
        "\u4FDD\u5B89\uFF01\u5FEB\u6765\u628A\u8FD9\u4EBA\u67B6\u8D70\uFF01"
      ]
    },
    laugh: {
      imgKey: "bossLaugh",
      color: "#f59e0b",
      lines: [
        "\u5403\u5E01\u53E3\u5403\u9971\u5566\uFF01\u8C22\u8C22\u8001\u677F\u5927\u6C14~",
        "\u8001\u677F\u6570\u94B1\u5077\u7B11\uFF1A\u4ECA\u5929\u53C8\u8D5A\u7FFB\u4E86\uFF01",
        "\u8001\u677F\uFF1A\u591A\u6295\u70B9\uFF0C\u673A\u5B50\u997F\u7740\u5462~"
      ]
    }
  };
  function loadSprite(src, onReady) {
    const img = new __douyinInteractBridgeWin.Image();
    img.onload = function() {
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
    const scale2 = 0.72 + 0.4 * persp;
    return { x, y, scale: scale2, halfW };
  }
  function roundedRectPath(ctx2, x, y, w, h, r) {
    const rad = Math.min(r, w / 2, h / 2);
    ctx2.beginPath();
    ctx2.moveTo(x + rad, y);
    ctx2.arcTo(x + w, y, x + w, y + h, rad);
    ctx2.arcTo(x + w, y + h, x, y + h, rad);
    ctx2.arcTo(x, y + h, x, y, rad);
    ctx2.arcTo(x, y, x + w, y, rad);
    ctx2.closePath();
  }
  function createPusherEngine(audio2, hooks) {
    const onScoreWon = hooks && hooks.onScoreWon ? hooks.onScoreWon : function() {
    };
    const onVibrate = hooks && hooks.onVibrate ? hooks.onVibrate : function() {
    };
    const onDirty = hooks && hooks.onDirty ? hooks.onDirty : function() {
    };
    const sprites = {};
    Object.keys(ASSET_LIST).forEach(function(k) {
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
      comboBannerText: "",
      comboBannerSub: "",
      comboBannerTimer: 0,
      gameOver: false,
      wonGoalReached: false,
      modalMode: null,
      // null | 'win' | 'lose'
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
      toastText: "",
      toastTimer: 0,
      bossEgg: null,
      // { type, text, t, duration }
      lastBossEggAt: 0,
      lastBossTypeAt: { heart: 0, unplug: 0, angry: 0, laugh: 0 },
      slot: {
        reels: ["7\uFE0F\u20E3", "7\uFE0F\u20E3", "7\uFE0F\u20E3"],
        targets: ["7\uFE0F\u20E3", "7\uFE0F\u20E3", "7\uFE0F\u20E3"],
        spinning: false,
        timer: 0,
        spinTick: 0,
        bannerText: "\u6295\u5E01\u8FDB\u6447\u5956\u53E3 \xB7 777\u72C2\u66B4\u5E01\u96E8"
      },
      backboardCoins: [],
      tableItems: [],
      chuteItems: [],
      trayPile: [],
      particles: [],
      popups: [],
      time: 0
    };
    function showToast(text, dur) {
      state.toastText = text;
      state.toastTimer = dur || 2;
    }
    function addPopup(x, y, text, color) {
      if (state.popups.length > 18) state.popups.shift();
      state.popups.push({ x, y, text, color: color || "#fde047", vy: -48, life: 1 });
    }
    function spawnSpark(x, y, color, count) {
      const n = count || 8;
      for (let i = 0; i < n; i++) {
        if (state.particles.length > 48) state.particles.shift();
        const ang = Math.random() * Math.PI * 2;
        const spd = 45 + Math.random() * 145;
        state.particles.push({
          x,
          y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 55,
          r: 2 + Math.random() * 2.5,
          color,
          life: 0.55 + Math.random() * 0.35
        });
      }
    }
    function triggerBossEgg(type, customText, force) {
      const cfg = BOSS_CFG[type];
      if (!cfg) return;
      const now = Date.now();
      if (!force) {
        if (now - state.lastBossEggAt < 8e3) return;
        if (now - (state.lastBossTypeAt[type] || 0) < 18e3) return;
      }
      state.lastBossEggAt = now;
      state.lastBossTypeAt[type] = now;
      const text = customText || cfg.lines[Math.floor(Math.random() * cfg.lines.length)];
      state.bossEgg = { type, text, t: 0, duration: 2.35 };
    }
    function showComboBanner(combo) {
      if (combo < 3) return;
      let title = "\u723D\uFF01\xD7" + combo;
      let sub = "\u8FDE\u843D\u7206\u5E01\uFF01";
      if (combo >= 12) {
        title = "\u8001\u677F\u5FC3\u6897\uFF01\xD7" + combo;
        sub = "\u8D85\u7EA7\u91D1\u5E01\u7011\u5E03\uFF01\uFF01";
        triggerBossEgg("heart", "\u8001\u677F\u5FC3\u6897\u53D1\u4F5C\uFF01\xD7" + combo + " \u8FDE\u7206\u5E01\uFF01\uFF01", false);
      } else if (combo >= 8) {
        title = "\u91D1\u5E01\u96EA\u5D29\uFF01\xD7" + combo;
        sub = "\u54D7\u5566\u5566\u505C\u4E0D\u4E0B\u6765\uFF01";
      } else if (combo >= 5) {
        title = "\u54D7\u5566\u5566\uFF01\xD7" + combo;
        sub = "\u63A8\u723D\u4E86\uFF01\uFF01";
      }
      state.comboBannerText = title;
      state.comboBannerSub = sub;
      state.comboBannerTimer = 1.05;
    }
    function makeItem(u, v, kind, layer) {
      const isEgg = kind === "egg";
      const isGold = kind === "gold";
      const isSilver = !isEgg && !isGold;
      return {
        u,
        v,
        z: (layer || 0) * 5.2,
        vz: 0,
        vu: 0,
        vv: 0,
        rU: isEgg ? 0.125 : 0.088,
        rV: isEgg ? 0.072 : 0.052,
        kind: isSilver ? "silver" : kind,
        value: isEgg ? 12 : isGold ? 4 : 1,
        mass: isEgg ? 1.55 : isGold ? 1.12 : 1,
        shelf: v < PUSHER_MIN_V + 0.01 ? "upper" : "lower",
        layer: layer || 0,
        sparkle: Math.random() * 6.28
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
      for (let i = 0; i < 6; i++) {
        const u = -0.62 + i * 0.25 + (Math.random() - 0.5) * 0.04;
        const it = makeItem(u, 0.05 + i % 2 * 0.045, i % 3 === 0 ? "gold" : "silver", 0);
        it.shelf = "upper";
        state.tableItems.push(it);
      }
      const rows = [
        { v: 0.46, count: 6, span: 0.72 },
        { v: 0.58, count: 7, span: 0.76 },
        { v: 0.71, count: 7, span: 0.76 },
        { v: 0.84, count: 7, span: 0.72 }
      ];
      for (let r = 0; r < rows.length; r++) {
        const row = rows[r];
        for (let i = 0; i < row.count; i++) {
          const t = row.count === 1 ? 0 : i / (row.count - 1) * 2 - 1;
          const u = t * row.span + (Math.random() - 0.5) * 0.04;
          const v = row.v + (Math.random() - 0.5) * 0.025;
          const kind = row.v > 0.72 && i % 3 === 1 ? "gold" : "silver";
          const it = makeItem(u, v, kind, 0);
          it.shelf = "lower";
          state.tableItems.push(it);
        }
      }
      const towers = [
        { u: -0.44, v: 0.86, h: 3 },
        { u: 0, v: 0.88, h: 4 },
        { u: 0.44, v: 0.86, h: 3 }
      ];
      for (let ti = 0; ti < towers.length; ti++) {
        const tw = towers[ti];
        for (let lv = 1; lv < tw.h; lv++) {
          const it = makeItem(
            tw.u + (Math.random() - 0.5) * 0.02,
            tw.v + (Math.random() - 0.5) * 0.015,
            lv === tw.h - 1 ? "gold" : "silver",
            lv
          );
          it.shelf = "lower";
          state.tableItems.push(it);
        }
      }
      const egg = makeItem(0, 0.76, "egg", 1);
      egg.shelf = "lower";
      state.tableItems.push(egg);
      for (let step = 0; step < 30; step++) {
        resolveTableCollisions(PUSHER_MAX_V);
      }
      for (let i = 0; i < state.tableItems.length; i++) {
        const it = state.tableItems[i];
        if (it.shelf === "lower") {
          it.v = Math.min(0.91, Math.max(PUSHER_MAX_V + it.rV + 5e-3, it.v));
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
            const pushU = nu / d * overlap * minU;
            const pushV = nv / d * overlap * minV;
            if (a.shelf === "upper") {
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
        if (it.shelf === "upper") {
          if (it.v < 0.015) it.v = 0.015;
          if (it.u < -0.78) it.u = -0.78;
          if (it.u > 0.78) it.u = 0.78;
          if (it.v > pusherV - 5e-3) {
            it.shelf = "lower";
            it.z = 11;
            it.vz = 15;
            it.v = pusherV + it.rV + 6e-3;
            it.vv += 0.12;
          }
        } else {
          if (it.v < pusherV + it.rV) {
            it.v = pusherV + it.rV;
          }
          const sideLimit = state.wallTime > 0 ? 0.8 : 0.98;
          if (it.u < -sideLimit) {
            it.u = -sideLimit;
            it.vu = Math.abs(it.vu) * 0.3;
          }
          if (it.u > sideLimit) {
            it.u = sideLimit;
            it.vu = -Math.abs(it.vu) * 0.3;
          }
        }
      }
    }
    function dropCoin(stageX, isFree, kind) {
      if (state.gameOver && !isFree) return false;
      if (!isFree && state.coins <= 0) {
        showToast("\u6E38\u620F\u5E01\u7528\u5149\u4E86\uFF01\u7B49\u53F0\u9762\u7ED3\u7B97\u4E2D\u2026");
        return false;
      }
      const clampedX = Math.max(STAGE_W / 2 - 96, Math.min(STAGE_W / 2 + 96, stageX));
      if (!isFree) {
        state.coins -= 1;
        state.dropped += 1;
        state.settleIdleTime = 0;
        audio2.play("insert");
        onVibrate();
      }
      state.backboardCoins.push({
        x: clampedX + (Math.random() - 0.5) * 4,
        y: 152,
        vx: (Math.random() - 0.5) * 28,
        vy: 45,
        r: 13.5,
        kind: kind || (Math.random() < 0.15 ? "gold" : "silver"),
        spin: Math.random() * 6.28,
        passedGate: false
      });
      return true;
    }
    function burstFive() {
      if (state.gameOver || state.coins < 5) return false;
      const spread = [-48, -24, 0, 24, 48];
      for (let i = 0; i < spread.length; i++) {
        const dx = spread[i];
        (0, __douyinInteractBridgeWin.setTimeout)(function() {
          dropCoin(STAGE_W / 2 + dx, false, "silver");
        }, i * 55);
      }
      return true;
    }
    function activateWall() {
      if (state.gameOver || state.wallTime > 0 || state.coins < 3) return false;
      state.coins -= 3;
      state.dropped += 3;
      state.wallTime = 10;
      audio2.play("jackpot");
      onVibrate();
      showToast("\u82B1 3 \u5E01\u5C01\u95ED\u5403\u5E01\u53E3 10 \u79D2\uFF01\u8D81\u73B0\u5728\u6309 5 \u8FDE\u53D1\uFF01", 2.4);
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
      audio2.play("slap");
      onVibrate();
      for (let i = 0; i < state.tableItems.length; i++) {
        const it = state.tableItems[i];
        it.vv += 0.34 + Math.random() * 0.2;
        it.vu += -0.16 + (Math.random() - 0.5) * 0.22;
        it.vz = Math.max(it.vz, 70 + Math.random() * 55);
        it.z += 2;
      }
      const lines = [
        "\u556A\uFF01\u6574\u53F0\u673A\u5B50\u88AB\u4F60\u62CD\u6643\u4E86\uFF01\uFF08\u51B7\u5374 " + nextCD + "s\uFF09",
        "\u8001\u677F\uFF1A\u522B\u62CD\u673A\u5668\uFF01\u76D1\u63A7\u9AD8\u6E05\u62CD\u7740\u5462\uFF01\uFF08\u51B7\u5374 " + nextCD + "s\uFF09",
        "\u8001\u677F\uFF1A\u518D\u62CD\u4E00\u4E0B\u8D54\u4FEE\u673A\u8D39\uFF01\uFF08\u51B7\u5374 " + nextCD + "s\uFF09",
        "\u4FDD\u5B89\u8D70\u8FC7\u6765\u4E86\uFF0C\u7F13 " + nextCD + " \u79D2\u518D\u62CD\uFF01"
      ];
      showToast(lines[Math.min(state.shakesUsed - 1, lines.length - 1)], 2.2);
      const eggLines = [
        "\u5582\uFF01\u4E0D\u8BB8\u62CD\u673A\u5668\uFF01\uFF01",
        "\u76D1\u63A7\u9AD8\u6E05\u62CD\u7740\u5462\uFF01\u522B\u62CD\u4E86\uFF01",
        "\u518D\u62CD\u4E00\u4E0B\u8D54\u4FEE\u673A\u8D39\uFF01\uFF01",
        "\u4FDD\u5B89\uFF01\u5FEB\u6765\u628A\u8FD9\u4EBA\u67B6\u8D70\uFF01"
      ];
      triggerBossEgg("angry", eggLines[Math.min(state.shakesUsed - 1, eggLines.length - 1)], true);
      return true;
    }
    function triggerFever(seconds, reason) {
      state.feverTime = Math.max(state.feverTime, seconds || 4.5);
      state.feverTick = 0;
      state.wallTime = Math.max(state.wallTime, (seconds || 4.5) + 2);
      state.flashAlpha = 0.55;
      state.screenShake = 11;
      audio2.play("jackpot");
      onVibrate();
      showToast((reason || "\u72C2\u66B4\u5E01\u96E8\uFF01") + " \u62A4\u680F\u5F00\u542F + \u514D\u8D39\u55B7\u5E01\uFF01", 2.6);
      if (reason && reason.indexOf("777") !== -1) {
        triggerBossEgg("heart", "777\u72C2\u66B4\u5E01\u96E8\uFF01\u8001\u677F\u5F53\u573A\u5FC3\u6897\uFF01", true);
      } else {
        triggerBossEgg("unplug", "\u8001\u677F\u5077\u5077\u6478\u5230\u540E\u9762\u51C6\u5907\u62D4\u7535\u6E90\u4E86\uFF01", true);
      }
    }
    function triggerSlotMachine() {
      if (state.slot.spinning) return;
      state.slot.spinning = true;
      state.slot.timer = 1.25;
      state.slot.spinTick = 0;
      state.slot.bannerText = "\u8001\u864E\u673A\u72C2\u8F6C\u4E2D...";
      const roll = Math.random();
      if (roll < 0.16) state.slot.targets = ["\u{1FA99}", "\u{1FA99}", "\u{1FA99}"];
      else if (roll < 0.25) state.slot.targets = ["\u{1F381}", "\u{1F381}", "\u{1F381}"];
      else if (roll < 0.34) state.slot.targets = ["7\uFE0F\u20E3", "7\uFE0F\u20E3", "7\uFE0F\u20E3"];
      else {
        const syms = ["\u{1F352}", "\u{1F514}", "\u{1FA99}", "7\uFE0F\u20E3", "\u{1F381}", "\u2B50"];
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
        if (r[0] === "7\uFE0F\u20E3") {
          state.slot.bannerText = "777 \u72C2\u66B4\u5E01\u96E8\uFF01\uFF01";
          triggerFever(5, "777 SUPER JACKPOT\uFF01");
        } else if (r[0] === "\u{1F381}") {
          state.slot.bannerText = "\u5927\u5956\uFF01\u7A7A\u964D\u72C2\u70ED\u91D1\u86CB\uFF01";
          audio2.play("jackpot");
          const egg = makeItem((Math.random() - 0.5) * 0.4, 0.12, "egg", 1);
          egg.shelf = "upper";
          state.tableItems.push(egg);
          showToast("\u7A7A\u964D\u4E00\u9897 12 \u5E01\u72C2\u70ED\u91D1\u86CB\uFF01", 2.4);
        } else {
          state.slot.bannerText = "\u8FDE\u4E2D\uFF01\u9001 8 \u679A\u96E8\u70B9\u5E01\uFF01";
          audio2.play("jackpot");
          for (let i = 0; i < 8; i++) {
            (0, __douyinInteractBridgeWin.setTimeout)(function() {
              dropCoin(STAGE_W / 2 + (Math.random() - 0.5) * 140, true, i % 3 === 0 ? "gold" : "silver");
            }, i * 65);
          }
        }
      } else {
        state.slot.bannerText = "\u5DEE\u4E00\u70B9\uFF01\u7EE7\u7EED\u6295\u5E01\u8FDB\u6447\u5956\u53E3";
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
      state.slot.bannerText = "\u6295\u5E01\u8FDB\u6447\u5956\u53E3 \xB7 777\u72C2\u66B4\u5E01\u96E8";
      seedBoard();
      showToast("\u6EE1\u8840\u65B0\u673A\uFF0130 \u5E01\u6311\u6218\u63A8\u5230 80 \u5E01\uFF01", 2.2);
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
      if (state.feverTime > 0) {
        state.feverTime = Math.max(0, state.feverTime - stepDt);
        state.feverTick += stepDt;
        if (state.feverTick >= 0.14) {
          state.feverTick = 0;
          dropCoin(STAGE_W / 2 + (Math.random() - 0.5) * 145, true, Math.random() < 0.45 ? "gold" : "silver");
        }
      }
      state.gateX += state.gateDir * 68 * stepDt;
      if (state.gateX > STAGE_W / 2 + 64) {
        state.gateX = STAGE_W / 2 + 64;
        state.gateDir = -1;
      }
      if (state.gateX < STAGE_W / 2 - 64) {
        state.gateX = STAGE_W / 2 - 64;
        state.gateDir = 1;
      }
      if (state.slot.spinning) {
        state.slot.timer -= stepDt;
        state.slot.spinTick += stepDt;
        if (state.slot.spinTick >= 0.065) {
          state.slot.spinTick = 0;
          const syms = ["7\uFE0F\u20E3", "\u{1FA99}", "\u{1F381}", "\u{1F352}", "\u{1F514}", "\u2B50"];
          state.slot.reels = [
            syms[Math.floor(Math.random() * syms.length)],
            syms[Math.floor(Math.random() * syms.length)],
            syms[Math.floor(Math.random() * syms.length)]
          ];
        }
        if (state.slot.timer <= 0) {
          state.slot.spinning = false;
          resolveSlotReward();
        }
      }
      for (let i = state.backboardCoins.length - 1; i >= 0; i--) {
        const c = state.backboardCoins[i];
        c.vy += 680 * stepDt;
        c.x += c.vx * stepDt;
        c.y += c.vy * stepDt;
        c.spin += stepDt * 12;
        if (c.x < 86) {
          c.x = 86;
          c.vx = Math.abs(c.vx) * 0.65;
        }
        if (c.x > STAGE_W - 86) {
          c.x = STAGE_W - 86;
          c.vx = -Math.abs(c.vx) * 0.65;
        }
        for (let r = 0; r < PEG_ROWS.length; r++) {
          const py = PEG_Y[r];
          for (let pi = 0; pi < PEG_ROWS[r].length; pi++) {
            const px = PEG_ROWS[r][pi];
            const dx = c.x - px;
            const dy2 = c.y - py;
            const dist = Math.hypot(dx, dy2);
            const minD = c.r + 5.5;
            if (dist < minD && dist > 0.01) {
              const nx = dx / dist;
              const ny = dy2 / dist;
              c.x = px + nx * minD;
              c.y = py + ny * minD;
              const dot = c.vx * nx + c.vy * ny;
              c.vx = c.vx - 1.5 * dot * nx + (Math.random() - 0.5) * 45;
              c.vy = (c.vy - 1.5 * dot * ny) * 0.72;
              audio2.play("clink");
            }
          }
        }
        if (!c.passedGate && c.y >= 220 && c.y <= 246 && Math.abs(c.x - state.gateX) < 34) {
          c.passedGate = true;
          spawnSpark(c.x, c.y, "#fde047", 10);
          addPopup(c.x, c.y - 12, "\u6447\u5956!", "#fde047");
          triggerSlotMachine();
        }
        if (c.y >= DECK_TOP_Y + 8) {
          state.backboardCoins.splice(i, 1);
          const u = Math.max(-0.74, Math.min(0.74, (c.x - STAGE_W / 2) / DECK_TOP_HALF_W));
          const it = makeItem(u, 0.04 + Math.random() * 0.03, c.kind, 0);
          it.shelf = "upper";
          it.z = 8;
          it.vz = 18;
          it.vv = 0.09;
          state.tableItems.push(it);
          audio2.play("clink");
        }
      }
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
          if (it.z <= 0) {
            it.z = 0;
            it.vz = 0;
          }
        }
        if (it.shelf === "upper") {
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
      for (let i = state.tableItems.length - 1; i >= 0; i--) {
        const it = state.tableItems[i];
        if (it.shelf === "lower" && it.v > 0.99) {
          state.tableItems.splice(i, 1);
          const p = project(it.u, 1, 0);
          state.chuteItems.push({
            kind: it.kind,
            sx: p.x,
            sy: p.y,
            vx: (Math.random() - 0.5) * 55,
            vy: 120 + Math.random() * 55,
            spin: 0,
            rotSpd: 9,
            won: true
          });
          state.coins += it.value;
          state.won += it.value;
          state.combo += 1;
          state.comboTimer = 1.45;
          if (state.combo > state.maxCombo) state.maxCombo = state.combo;
          onScoreWon(state.won);
          if (it.kind === "egg") {
            spawnSpark(p.x, p.y, "#fde047", 16);
            addPopup(p.x, p.y - 16, "\u91D1\u86CB +" + it.value + "!", "#fde047");
            triggerFever(4, "\u63A8\u4E0B\u91D1\u86CB\uFF01\u72C2\u66B4\u91D1\u5E01\u96E8\uFF01");
          } else {
            audio2.play("win");
            onVibrate();
            spawnSpark(p.x, p.y, it.kind === "gold" ? "#fde047" : "#e2e8f0", 7);
            addPopup(p.x, p.y - 10, "+" + it.value, it.kind === "gold" ? "#fde047" : "#4ade80");
            if (state.combo >= 3) {
              showComboBanner(state.combo);
              if (state.combo >= 6) state.flashAlpha = Math.max(state.flashAlpha, 0.28);
            }
          }
          state.settleIdleTime = 0;
          if (!state.wonGoalReached && state.coins >= WIN_GOAL) {
            state.wonGoalReached = true;
            audio2.play("jackpot");
            showToast("\u8D62\u9EBB\u4E86\uFF01\u7A81\u7834 " + WIN_GOAL + " \u679A\u6E38\u620F\u5E01\uFF01", 3.2);
            triggerBossEgg("heart", "\u8001\u677F\u5FC3\u6897\u5012\u5730\uFF01\u5FEB\u6253 120\uFF01\uFF01", true);
            state.modalMode = "win";
          }
          continue;
        }
        if (state.wallTime <= 0 && (it.u < -0.88 || it.u > 0.88) && it.v > 0.45) {
          state.tableItems.splice(i, 1);
          const p = project(it.u, it.v, 0);
          state.chuteItems.push({
            kind: it.kind,
            sx: p.x,
            sy: p.y,
            vx: it.u < 0 ? -55 : 55,
            vy: 140,
            spin: 0,
            rotSpd: 10,
            won: false
          });
          const prevBucket = Math.floor(state.eaten / 10);
          state.eaten += it.value;
          audio2.play("eat");
          addPopup(it.u < 0 ? p.x + 18 : p.x - 18, p.y, "\u88AB\u5403\u4E86!", "#f87171");
          if (Math.floor(state.eaten / 10) > prevBucket) {
            triggerBossEgg("laugh", null, false);
          }
        }
      }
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
            life: 4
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
      if (!state.gameOver && state.coins <= 0 && state.backboardCoins.length === 0 && !state.slot.spinning && state.feverTime <= 0) {
        state.settleIdleTime += stepDt;
        if (state.settleIdleTime >= 1.6) {
          state.gameOver = true;
          audio2.play("eat");
          triggerBossEgg("laugh", "\u6B22\u8FCE\u4E0B\u6B21\u518D\u6765\u5149\u987E\u5174\u65FA\u7535\u73A9\u57CE~", true);
          state.modalMode = "lose";
        }
      } else {
        state.settleIdleTime = 0;
      }
    }
    function drawItem(ctx2, it) {
      const p = project(it.u, it.v, it.z);
      const rx = (it.kind === "egg" ? 25 : 19) * p.scale;
      const ry = rx * (it.kind === "egg" ? 1.15 : 0.64);
      const thick = (it.kind === "egg" ? 5 : 4.5) * p.scale;
      ctx2.fillStyle = "rgba(0,0,0,0.42)";
      ctx2.beginPath();
      ctx2.ellipse(p.x, p.y + thick + 2, rx * 0.96, ry * 0.85, 0, 0, Math.PI * 2);
      ctx2.fill();
      if (it.kind === "egg") {
        if (imgReady(sprites.egg)) {
          const ew = rx * 2.15;
          const eh = ew * (sprites.egg.naturalHeight / sprites.egg.naturalWidth);
          ctx2.drawImage(sprites.egg, p.x - ew / 2, p.y - eh * 0.72, ew, eh);
        } else {
          ctx2.fillStyle = "#facc15";
          ctx2.beginPath();
          ctx2.ellipse(p.x, p.y - rx * 0.4, rx * 0.85, rx * 1.1, 0, 0, Math.PI * 2);
          ctx2.fill();
        }
        return;
      }
      const sp = it.kind === "gold" ? sprites.gold : sprites.silver;
      ctx2.fillStyle = it.kind === "gold" ? "#b45309" : "#64748b";
      ctx2.beginPath();
      ctx2.ellipse(p.x, p.y + thick, rx, ry, 0, 0, Math.PI * 2);
      ctx2.fill();
      if (imgReady(sp)) {
        ctx2.drawImage(sp, p.x - rx, p.y - ry, rx * 2, ry * 2);
      } else {
        ctx2.fillStyle = it.kind === "gold" ? "#facc15" : "#e2e8f0";
        ctx2.beginPath();
        ctx2.ellipse(p.x, p.y, rx, ry, 0, 0, Math.PI * 2);
        ctx2.fill();
      }
      ctx2.strokeStyle = it.kind === "gold" ? "#fef08a" : "#f8fafc";
      ctx2.lineWidth = 1.2;
      ctx2.beginPath();
      ctx2.ellipse(p.x, p.y, rx, ry, 0, 0, Math.PI * 2);
      ctx2.stroke();
    }
    let staticStageCanvas = null;
    function buildStaticStageCanvas() {
      if (typeof __douyinInteractBridgeWin.document === "undefined") return null;
      const c = __douyinInteractBridgeWin.document.createElement("canvas");
      c.width = STAGE_W * 2;
      c.height = STAGE_H * 2;
      const g = c.getContext("2d");
      if (!g) return null;
      g.scale(2, 2);
      const bbGrad = g.createLinearGradient(0, 12, 0, DECK_TOP_Y + 8);
      bbGrad.addColorStop(0, "rgba(69, 10, 10, 0.72)");
      bbGrad.addColorStop(0.55, "rgba(38, 12, 10, 0.80)");
      bbGrad.addColorStop(1, "rgba(20, 8, 7, 0.88)");
      g.fillStyle = bbGrad;
      roundedRectPath(g, 18, 12, STAGE_W - 36, DECK_TOP_Y + 4, 16);
      g.fill();
      g.strokeStyle = "#d97706";
      g.lineWidth = 3;
      g.stroke();
      g.strokeStyle = "rgba(254, 240, 138, 0.45)";
      g.lineWidth = 1;
      roundedRectPath(g, 22, 16, STAGE_W - 44, DECK_TOP_Y - 4, 13);
      g.stroke();
      const rivets = [[30, 24], [STAGE_W - 30, 24], [30, DECK_TOP_Y + 2], [STAGE_W - 30, DECK_TOP_Y + 2]];
      for (let i = 0; i < rivets.length; i++) {
        g.fillStyle = "#92400e";
        g.beginPath();
        g.arc(rivets[i][0], rivets[i][1] + 1, 4, 0, Math.PI * 2);
        g.fill();
        g.fillStyle = "#fde047";
        g.beginPath();
        g.arc(rivets[i][0], rivets[i][1], 3.2, 0, Math.PI * 2);
        g.fill();
      }
      const tl = project(-1, 0, 0);
      const tr = project(1, 0, 0);
      const bl = project(-1, 1, 0);
      const br = project(1, 1, 0);
      g.fillStyle = "#78350f";
      g.beginPath();
      g.moveTo(tl.x - 10, tl.y - 4);
      g.lineTo(tr.x + 10, tr.y - 4);
      g.lineTo(br.x + 12, br.y + 14);
      g.lineTo(bl.x - 12, bl.y + 14);
      g.closePath();
      g.fill();
      g.strokeStyle = "#f59e0b";
      g.lineWidth = 2.5;
      g.stroke();
      const deckGrad = g.createLinearGradient(0, tl.y, 0, bl.y);
      deckGrad.addColorStop(0, "#1e293b");
      deckGrad.addColorStop(0.28, "#334155");
      deckGrad.addColorStop(0.65, "#475569");
      deckGrad.addColorStop(0.9, "#64748b");
      deckGrad.addColorStop(1, "#334155");
      g.fillStyle = deckGrad;
      g.beginPath();
      g.moveTo(tl.x, tl.y);
      g.lineTo(tr.x, tr.y);
      g.lineTo(br.x, br.y);
      g.lineTo(bl.x, bl.y);
      g.closePath();
      g.fill();
      const sheenGrad = g.createLinearGradient(bl.x, 0, br.x, 0);
      sheenGrad.addColorStop(0, "rgba(15, 23, 42, 0.45)");
      sheenGrad.addColorStop(0.25, "rgba(255, 255, 255, 0.06)");
      sheenGrad.addColorStop(0.5, "rgba(255, 255, 255, 0.16)");
      sheenGrad.addColorStop(0.75, "rgba(255, 255, 255, 0.06)");
      sheenGrad.addColorStop(1, "rgba(15, 23, 42, 0.45)");
      g.fillStyle = sheenGrad;
      g.beginPath();
      g.moveTo(tl.x, tl.y);
      g.lineTo(tr.x, tr.y);
      g.lineTo(br.x, br.y);
      g.lineTo(bl.x, bl.y);
      g.closePath();
      g.fill();
      g.strokeStyle = "rgba(255, 255, 255, 0.07)";
      g.lineWidth = 1;
      for (let v = 0.25; v < 0.98; v += 0.12) {
        const rl = project(-0.84, v, 0);
        const rr = project(0.84, v, 0);
        g.beginPath();
        g.moveTo(rl.x, rl.y);
        g.lineTo(rr.x, rr.y);
        g.stroke();
      }
      function drawEatChute(side) {
        const s = side;
        const oTop = project(s * 0.99, 0.42, 0);
        const iTop = project(s * 0.84, 0.42, 0);
        const oBot = project(s * 1.01, 0.99, 0);
        const iBot = project(s * 0.85, 0.99, 0);
        g.fillStyle = "#090707";
        g.beginPath();
        g.moveTo(oTop.x, oTop.y);
        g.lineTo(iTop.x, iTop.y);
        g.lineTo(iBot.x, iBot.y);
        g.lineTo(oBot.x, oBot.y);
        g.closePath();
        g.fill();
        g.strokeStyle = "#991b1b";
        g.lineWidth = 2;
        g.beginPath();
        g.moveTo(iTop.x, iTop.y);
        g.lineTo(iBot.x, iBot.y);
        g.stroke();
        for (let k = 0; k < 5; k++) {
          const v0 = 0.46 + k * 0.105;
          const p0 = project(s * 0.85, v0, 0);
          const p1 = project(s * 0.85, v0 + 0.05, 0);
          g.strokeStyle = k % 2 === 0 ? "#facc15" : "#ef4444";
          g.lineWidth = 2.5;
          g.beginPath();
          g.moveTo(p0.x, p0.y);
          g.lineTo(p1.x, p1.y);
          g.stroke();
        }
      }
      drawEatChute(-1);
      drawEatChute(1);
      const lipGrad = g.createLinearGradient(0, bl.y, 0, bl.y + 14);
      lipGrad.addColorStop(0, "#fde047");
      lipGrad.addColorStop(0.35, "#d97706");
      lipGrad.addColorStop(1, "#78350f");
      g.fillStyle = lipGrad;
      g.fillRect(bl.x - 4, bl.y, br.x - bl.x + 8, 14);
      g.strokeStyle = "#fef08a";
      g.lineWidth = 1.2;
      g.beginPath();
      g.moveTo(bl.x - 4, bl.y + 1);
      g.lineTo(br.x + 4, bl.y + 1);
      g.stroke();
      const chuteGrad = g.createLinearGradient(0, bl.y + 14, 0, STAGE_H);
      chuteGrad.addColorStop(0, "rgba(10, 6, 5, 0.94)");
      chuteGrad.addColorStop(1, "rgba(24, 14, 11, 0.98)");
      g.fillStyle = chuteGrad;
      roundedRectPath(g, 14, bl.y + 14, STAGE_W - 28, STAGE_H - (bl.y + 14), 14);
      g.fill();
      g.strokeStyle = "#92400e";
      g.lineWidth = 2;
      g.stroke();
      g.fillStyle = "rgba(20, 12, 10, 0.88)";
      g.fillRect(36, 148, STAGE_W - 72, 7);
      g.strokeStyle = "#d97706";
      g.lineWidth = 1.4;
      g.strokeRect(36, 148, STAGE_W - 72, 7);
      for (let r = 0; r < PEG_ROWS.length; r++) {
        for (let pi = 0; pi < PEG_ROWS[r].length; pi++) {
          const px = PEG_ROWS[r][pi];
          const py = PEG_Y[r];
          g.fillStyle = "rgba(0,0,0,0.55)";
          g.beginPath();
          g.arc(px, py + 3, 6.5, 0, Math.PI * 2);
          g.fill();
          g.fillStyle = "#b45309";
          g.beginPath();
          g.arc(px, py + 1, 6, 0, Math.PI * 2);
          g.fill();
          g.fillStyle = "#fde047";
          g.beginPath();
          g.arc(px, py, 5, 0, Math.PI * 2);
          g.fill();
          g.fillStyle = "#ffffff";
          g.beginPath();
          g.arc(px - 1.6, py - 1.6, 1.6, 0, Math.PI * 2);
          g.fill();
        }
      }
      return c;
    }
    function drawSlotSymbol(ctx2, font, sym, x, y) {
      ctx2.textAlign = "center";
      ctx2.textBaseline = "middle";
      if (sym === "7\uFE0F\u20E3") {
        ctx2.font = "bold 34px " + font;
        ctx2.fillStyle = "#7f1d1d";
        ctx2.fillText("7", x + 1.5, y + 2);
        ctx2.fillStyle = "#dc2626";
        ctx2.fillText("7", x, y);
        ctx2.strokeStyle = "#fde047";
        ctx2.lineWidth = 1.6;
        ctx2.strokeText("7", x, y);
        return;
      }
      if (sym === "\u{1FA99}") {
        if (imgReady(sprites.gold)) {
          ctx2.drawImage(sprites.gold, x - 14, y - 14, 28, 28);
          return;
        }
        ctx2.fillStyle = "#f59e0b";
        ctx2.beginPath();
        ctx2.arc(x, y, 12, 0, Math.PI * 2);
        ctx2.fill();
        return;
      }
      if (sym === "\u{1F381}") {
        ctx2.font = "bold 26px " + font;
        ctx2.fillStyle = "#b45309";
        ctx2.fillText("\u2605", x + 1, y + 1.5);
        ctx2.fillStyle = "#facc15";
        ctx2.fillText("\u2605", x, y);
        return;
      }
      ctx2.font = "bold 24px " + font;
      ctx2.fillStyle = "#b91c1c";
      ctx2.fillText(sym === "\u{1F352}" ? "\u2666" : sym === "\u{1F514}" ? "\u25CF" : "\u2605", x, y);
    }
    function renderFullBleedBg(ctx2, cw, ch) {
      ctx2.setTransform(1, 0, 0, 1, 0, 0);
      if (imgReady(sprites.bg)) {
        const iw = sprites.bg.naturalWidth;
        const ih = sprites.bg.naturalHeight;
        const scale2 = Math.max(cw / iw, ch / ih);
        const dw = iw * scale2;
        const dh = ih * scale2;
        ctx2.drawImage(sprites.bg, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
        ctx2.fillStyle = "rgba(18, 8, 6, 0.28)";
        ctx2.fillRect(0, 0, cw, ch);
      } else {
        ctx2.fillStyle = "#240c09";
        ctx2.fillRect(0, 0, cw, ch);
      }
    }
    function renderStage(ctx2, font, stageX, stageY, stageScale, showBossAndSlap) {
      if (!staticStageCanvas) staticStageCanvas = buildStaticStageCanvas();
      ctx2.save();
      let rockAngle = 0;
      let rockOx = 0;
      if (state.cabinetRockTimer > 0) {
        const p = state.cabinetRockTimer / 0.62;
        rockAngle = Math.sin(p * Math.PI * 4) * 0.045 * p;
        rockOx = Math.sin(p * Math.PI * 4) * 10 * p;
      }
      const sx = state.screenShake > 0 ? (Math.random() - 0.5) * state.screenShake * 0.7 : 0;
      const sy = state.screenShake > 0 ? (Math.random() - 0.5) * state.screenShake * 0.7 : 0;
      ctx2.translate(stageX + STAGE_W * stageScale / 2 + rockOx + sx, stageY + STAGE_H * stageScale / 2 + sy);
      ctx2.rotate(rockAngle);
      ctx2.scale(stageScale, stageScale);
      ctx2.translate(-STAGE_W / 2, -STAGE_H / 2);
      if (staticStageCanvas) {
        ctx2.drawImage(staticStageCanvas, 0, 0, STAGE_W, STAGE_H);
      }
      const slotW = 190;
      const slotH = 121;
      const slotX = (STAGE_W - slotW) / 2;
      const slotY = 6;
      if (imgReady(sprites.slotFrame)) {
        ctx2.drawImage(sprites.slotFrame, slotX, slotY, slotW, slotH);
      } else {
        ctx2.fillStyle = "#7f1d1d";
        roundedRectPath(ctx2, slotX, slotY, slotW, slotH, 12);
        ctx2.fill();
      }
      const reelXs = [slotX + slotW * 0.246, slotX + slotW * 0.5, slotX + slotW * 0.752];
      const reelY = slotY + slotH * 0.535;
      for (let i = 0; i < 3; i++) {
        drawSlotSymbol(ctx2, font, state.slot.reels[i], reelXs[i], reelY);
      }
      ctx2.fillStyle = "rgba(20, 8, 6, 0.88)";
      roundedRectPath(ctx2, 76, 122, STAGE_W - 152, 20, 10);
      ctx2.fill();
      ctx2.strokeStyle = "rgba(245, 158, 11, 0.65)";
      ctx2.lineWidth = 1;
      ctx2.stroke();
      ctx2.textAlign = "center";
      ctx2.textBaseline = "middle";
      ctx2.fillStyle = state.feverTime > 0 ? "#fde047" : "#fed7aa";
      ctx2.font = "bold 11px " + font;
      ctx2.fillText(state.slot.bannerText, STAGE_W / 2, 132);
      ctx2.save();
      ctx2.strokeStyle = "rgba(253, 224, 71, 0.42)";
      ctx2.lineWidth = 2;
      for (let gy = 160; gy < 226; gy += 10) {
        ctx2.beginPath();
        ctx2.moveTo(state.aimX, gy);
        ctx2.lineTo(state.aimX, gy + 5);
        ctx2.stroke();
      }
      ctx2.translate(state.aimX, 151);
      ctx2.fillStyle = "#fde047";
      ctx2.strokeStyle = "#78350f";
      ctx2.lineWidth = 1.8;
      ctx2.beginPath();
      ctx2.moveTo(-12, -6);
      ctx2.lineTo(12, -6);
      ctx2.lineTo(7, 9);
      ctx2.lineTo(-7, 9);
      ctx2.closePath();
      ctx2.fill();
      ctx2.stroke();
      ctx2.fillStyle = "#ffffff";
      ctx2.beginPath();
      ctx2.arc(0, 1, 2.6, 0, Math.PI * 2);
      ctx2.fill();
      ctx2.restore();
      const gw = 80;
      const gh = 22;
      if (imgReady(sprites.spinGate)) {
        ctx2.drawImage(sprites.spinGate, state.gateX - gw / 2, 203, gw, gh);
      } else {
        ctx2.fillStyle = "#eab308";
        roundedRectPath(ctx2, state.gateX - 36, 205, 72, 18, 6);
        ctx2.fill();
      }
      for (let i = 0; i < state.backboardCoins.length; i++) {
        const c = state.backboardCoins[i];
        const sp = c.kind === "gold" ? sprites.gold : sprites.silver;
        if (imgReady(sp)) {
          ctx2.drawImage(sp, c.x - c.r, c.y - c.r, c.r * 2, c.r * 2);
        } else {
          ctx2.fillStyle = c.kind === "gold" ? "#facc15" : "#e2e8f0";
          ctx2.beginPath();
          ctx2.arc(c.x, c.y, c.r, 0, Math.PI * 2);
          ctx2.fill();
        }
      }
      if (state.wallLift > 0.02) {
        const liftH = 20 * state.wallLift;
        const eatInTopL = project(-0.84, 0.42, 0);
        const eatInBotL = project(-0.85, 0.99, 0);
        const eatInTopR = project(0.84, 0.42, 0);
        const eatInBotR = project(0.85, 0.99, 0);
        ctx2.fillStyle = "rgba(56, 189, 248, 0.72)";
        ctx2.strokeStyle = "#e0f2fe";
        ctx2.lineWidth = 2;
        ctx2.beginPath();
        ctx2.moveTo(eatInTopL.x, eatInTopL.y - liftH);
        ctx2.lineTo(eatInBotL.x, eatInBotL.y - liftH);
        ctx2.lineTo(eatInBotL.x, eatInBotL.y);
        ctx2.lineTo(eatInTopL.x, eatInTopL.y);
        ctx2.closePath();
        ctx2.fill();
        ctx2.stroke();
        ctx2.beginPath();
        ctx2.moveTo(eatInTopR.x, eatInTopR.y - liftH);
        ctx2.lineTo(eatInBotR.x, eatInBotR.y - liftH);
        ctx2.lineTo(eatInBotR.x, eatInBotR.y);
        ctx2.lineTo(eatInTopR.x, eatInTopR.y);
        ctx2.closePath();
        ctx2.fill();
        ctx2.stroke();
      }
      const pl = project(-0.92, state.pusherV, 0);
      const pr = project(0.92, state.pusherV, 0);
      const pTopL = project(-0.92, 0, 0);
      const pTopR = project(0.92, 0, 0);
      ctx2.fillStyle = "rgba(0, 0, 0, 0.42)";
      ctx2.beginPath();
      ctx2.moveTo(pl.x, pl.y + 4);
      ctx2.lineTo(pr.x, pr.y + 4);
      ctx2.lineTo(pr.x + 4, pr.y + 14);
      ctx2.lineTo(pl.x - 4, pl.y + 14);
      ctx2.closePath();
      ctx2.fill();
      ctx2.fillStyle = "#64748b";
      ctx2.beginPath();
      ctx2.moveTo(pTopL.x, pTopL.y - 14);
      ctx2.lineTo(pTopR.x, pTopR.y - 14);
      ctx2.lineTo(pr.x, pr.y - 14);
      ctx2.lineTo(pl.x, pl.y - 14);
      ctx2.closePath();
      ctx2.fill();
      const pMidL = project(-0.48, state.pusherV, 0);
      const pMidR = project(0.48, state.pusherV, 0);
      const pTopMidL = project(-0.48, 0, 0);
      const pTopMidR = project(0.48, 0, 0);
      ctx2.fillStyle = "#94a3b8";
      ctx2.beginPath();
      ctx2.moveTo(pTopMidL.x, pTopMidL.y - 14);
      ctx2.lineTo(pTopMidR.x, pTopMidR.y - 14);
      ctx2.lineTo(pMidR.x, pMidR.y - 14);
      ctx2.lineTo(pMidL.x, pMidL.y - 14);
      ctx2.closePath();
      ctx2.fill();
      ctx2.fillStyle = state.feverTime > 0 ? "#fde047" : "#f59e0b";
      ctx2.beginPath();
      ctx2.moveTo(pl.x, pl.y - 14);
      ctx2.lineTo(pr.x, pr.y - 14);
      ctx2.lineTo(pr.x, pr.y - 4);
      ctx2.lineTo(pl.x, pl.y - 4);
      ctx2.closePath();
      ctx2.fill();
      ctx2.fillStyle = state.feverTime > 0 ? "#eab308" : "#b45309";
      ctx2.beginPath();
      ctx2.moveTo(pl.x, pl.y - 4);
      ctx2.lineTo(pr.x, pr.y - 4);
      ctx2.lineTo(pr.x, pr.y + 6);
      ctx2.lineTo(pl.x, pl.y + 6);
      ctx2.closePath();
      ctx2.fill();
      ctx2.strokeStyle = "#fef08a";
      ctx2.lineWidth = 1.6;
      ctx2.beginPath();
      ctx2.moveTo(pl.x, pl.y - 13);
      ctx2.lineTo(pr.x, pr.y - 13);
      ctx2.stroke();
      const sorted = state.tableItems.slice().sort(function(a, b) {
        if (a.shelf !== b.shelf) return a.shelf === "upper" ? -1 : 1;
        if (Math.abs(a.v - b.v) > 0.015) return a.v - b.v;
        return a.z - b.z;
      });
      for (let i = 0; i < sorted.length; i++) {
        drawItem(ctx2, sorted[i]);
      }
      if (imgReady(sprites.coinTray)) {
        const tw = 264;
        const th = 92;
        ctx2.drawImage(sprites.coinTray, (STAGE_W - tw) / 2, 556, tw, th);
      } else {
        ctx2.fillStyle = "#44403c";
        roundedRectPath(ctx2, 58, 560, STAGE_W - 116, 86, 14);
        ctx2.fill();
      }
      for (let i = 0; i < state.trayPile.length; i++) {
        const tp = state.trayPile[i];
        const sp = tp.kind === "gold" ? sprites.gold : sprites.silver;
        if (imgReady(sp)) {
          const tx = Math.max(88, Math.min(STAGE_W - 88, tp.x));
          const ty = Math.max(594, Math.min(632, tp.y));
          ctx2.drawImage(sp, tx - 11, ty - 7, 22, 14);
        }
      }
      for (let i = 0; i < state.chuteItems.length; i++) {
        const f = state.chuteItems[i];
        const sp = f.kind === "gold" ? sprites.gold : sprites.silver;
        if (imgReady(sp)) {
          ctx2.drawImage(sp, f.sx - 13, f.sy - 13, 26, 26);
        }
      }
      for (let i = 0; i < state.particles.length; i++) {
        const pt = state.particles[i];
        ctx2.fillStyle = pt.color;
        ctx2.beginPath();
        ctx2.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
        ctx2.fill();
      }
      ctx2.textAlign = "center";
      ctx2.textBaseline = "middle";
      ctx2.font = "bold 16px " + font;
      for (let i = 0; i < state.popups.length; i++) {
        const pop = state.popups[i];
        ctx2.fillStyle = pop.color;
        ctx2.fillText(pop.text, pop.x, pop.y);
      }
      if (state.comboBannerTimer > 0) {
        ctx2.fillStyle = "rgba(153, 27, 27, 0.92)";
        roundedRectPath(ctx2, 62, 266, STAGE_W - 124, 62, 16);
        ctx2.fill();
        ctx2.strokeStyle = "#fde047";
        ctx2.lineWidth = 2.5;
        ctx2.stroke();
        ctx2.fillStyle = "#fde047";
        ctx2.font = "bold 26px " + font;
        ctx2.fillText(state.comboBannerText, STAGE_W / 2, 289);
        ctx2.fillStyle = "#ffffff";
        ctx2.font = "bold 13px " + font;
        ctx2.fillText(state.comboBannerSub, STAGE_W / 2, 314);
      }
      if (state.toastTimer > 0 && state.toastText) {
        ctx2.fillStyle = "rgba(20, 14, 12, 0.92)";
        roundedRectPath(ctx2, 26, 180, STAGE_W - 52, 30, 15);
        ctx2.fill();
        ctx2.strokeStyle = "#f59e0b";
        ctx2.lineWidth = 1.5;
        ctx2.stroke();
        ctx2.fillStyle = "#fef08a";
        ctx2.font = "bold 12px " + font;
        ctx2.fillText(state.toastText, STAGE_W / 2, 195);
      }
      if (showBossAndSlap) {
        if (state.slapHandTimer > 0 && imgReady(sprites.slapHand)) {
          const p = 1 - state.slapHandTimer / 0.56;
          const hx = p < 0.35 ? STAGE_W + 40 - p / 0.35 * 190 : STAGE_W - 150 + (p - 0.35) / 0.65 * 190;
          ctx2.drawImage(sprites.slapHand, hx, 250, 175, 175);
          if (p > 0.25 && p < 0.72) {
            ctx2.fillStyle = "#fde047";
            ctx2.font = "bold 34px " + font;
            ctx2.fillText("\u556A!!", STAGE_W - 86, 286);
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
          const blink = Math.sin(egg.t * 22) > 0;
          const shakeX = (egg.type === "heart" || egg.type === "angry") && prog < 0.5 ? Math.sin(egg.t * 36) * 5 : 0;
          const bounceY = egg.type === "laugh" ? -Math.abs(Math.sin(egg.t * 14)) * 8 : 0;
          ctx2.save();
          ctx2.globalAlpha = alpha;
          const bx = STAGE_W - 134 + shakeX;
          const by = 468 + bounceY;
          if (imgReady(sp)) {
            const ih = 132;
            const iw = ih * (sp.naturalWidth / sp.naturalHeight);
            if (blink) {
              ctx2.fillStyle = cfg.color;
              ctx2.globalAlpha = alpha * 0.28;
              ctx2.beginPath();
              ctx2.arc(bx + iw / 2, by + ih / 2, 62, 0, Math.PI * 2);
              ctx2.fill();
              ctx2.globalAlpha = alpha;
            }
            ctx2.drawImage(sp, STAGE_W - iw - 8 + shakeX, by, iw, ih);
          }
          const bw = Math.min(256, Math.max(150, egg.text.length * 13 + 22));
          const bubbleX = STAGE_W - bw - 10 + shakeX;
          const bubbleY = by - 34;
          ctx2.fillStyle = "#fffbeb";
          roundedRectPath(ctx2, bubbleX, bubbleY, bw, 28, 12);
          ctx2.fill();
          ctx2.strokeStyle = cfg.color;
          ctx2.lineWidth = 2.2;
          ctx2.stroke();
          ctx2.fillStyle = "#991b1b";
          ctx2.font = "bold 12px " + font;
          ctx2.fillText(egg.text, bubbleX + bw / 2, bubbleY + 14);
          ctx2.restore();
        }
      }
      if (state.flashAlpha > 0.01) {
        ctx2.fillStyle = "rgba(254, 240, 138, " + Math.min(0.45, state.flashAlpha).toFixed(2) + ")";
        ctx2.fillRect(0, 0, STAGE_W, STAGE_H);
      }
      ctx2.restore();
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
      renderStage
    };
  }
  var DESIGN_W = 1280;
  var DESIGN_H = 720;
  var FONT_FAMILY = '"ArcadeCJK", "PingFang SC", "Microsoft YaHei", "Noto Sans CJK SC", sans-serif';
  var canvas = __douyinInteractBridgeWin.document.getElementById("game");
  var ctx = canvas.getContext("2d", { alpha: false });
  var dyRef = typeof __douyinInteractBridgeWin.dy !== "undefined" ? __douyinInteractBridgeWin.dy : null;
  var finishFeedReady = dyRef && typeof dyRef.deferFeedReady === "function" ? dyRef.deferFeedReady() : null;
  var feedReadyDone = false;
  var audio = createAudioManager();
  var needsRender = true;
  function invalidate() {
    needsRender = true;
  }
  var bestScore = createBestScore(() => {
    invalidate();
  });
  var engine = createPusherEngine(audio, {
    onScoreWon(score) {
      bestScore.record(score);
      invalidate();
    },
    onVibrate() {
    },
    onDirty() {
      invalidate();
    }
  });
  if (dyRef && typeof dyRef.loadArchive === "function") {
    bestScore.start();
  }
  var viewW = __douyinInteractBridgeWin.window.innerWidth || DESIGN_W;
  var viewH = __douyinInteractBridgeWin.window.innerHeight || DESIGN_H;
  var dpr = Math.min(2, __douyinInteractBridgeWin.window.devicePixelRatio || 1);
  var scale = 1;
  var offsetX = 0;
  var offsetY = 0;
  var hostSafeTopCss = 96;
  var isVisible = true;
  var currentScene = "detail";
  var isHidden = false;
  var rafId = null;
  var lastFrameAt = 0;
  var holdPointerId = null;
  var holdPointerSource = null;
  var holdTimer = 0;
  var spaceHeld = false;
  var pressedBtn = null;
  var hoverBtn = null;
  var hoverStage = false;
  function readHostSafeTop() {
    let top = 96;
    try {
      if (dyRef && typeof dyRef.getSafeArea === "function") {
        const sa = dyRef.getSafeArea();
        if (sa && typeof sa.top === "number") top = Math.max(top, sa.top);
      }
      if (dyRef && typeof dyRef.getHostSafeArea === "function") {
        const hsa = dyRef.getHostSafeArea();
        if (hsa && typeof hsa.top === "number") top = Math.max(top, hsa.top);
      }
    } catch (_) {
    }
    return top;
  }
  function resizeCanvas() {
    viewW = Math.max(320, __douyinInteractBridgeWin.window.innerWidth || DESIGN_W);
    viewH = Math.max(240, __douyinInteractBridgeWin.window.innerHeight || DESIGN_H);
    dpr = Math.min(2, __douyinInteractBridgeWin.window.devicePixelRatio || 1);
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
      y: (cy - offsetY) / scale
    };
  }
  function getLayout() {
    const safeTopInDesign = Math.max(96, Math.ceil((hostSafeTopCss - offsetY) / Math.max(0.2, scale)));
    const topY = Math.min(118, Math.max(96, safeTopInDesign));
    const botY = DESIGN_H - 16;
    const bodyH = botY - topY;
    const stageScale = Math.min(410 / engine.STAGE_W, (bodyH - 14) / engine.STAGE_H);
    const stageW = engine.STAGE_W * stageScale;
    const stageH = engine.STAGE_H * stageScale;
    const stageX = (DESIGN_W - stageW) / 2;
    const stageY = topY + (bodyH - stageH) / 2;
    const panelGap = 28;
    const leftX = 36;
    const leftW = Math.floor(stageX - panelGap - leftX);
    const rightX = Math.ceil(stageX + stageW + panelGap);
    const rightW = DESIGN_W - 36 - rightX;
    const btnGap = 14;
    const btnH = 88;
    const btnStartY = topY + 4;
    const buttons = {
      drop: { x: rightX, y: btnStartY, w: rightW, h: btnH },
      burst: { x: rightX, y: btnStartY + (btnH + btnGap), w: rightW, h: btnH },
      wall: { x: rightX, y: btnStartY + (btnH + btnGap) * 2, w: rightW, h: btnH },
      shake: { x: rightX, y: btnStartY + (btnH + btnGap) * 3, w: rightW, h: btnH }
    };
    const utilY = btnStartY + (btnH + btnGap) * 4 + 6;
    const utilW = (rightW - 12) / 2;
    const utilH = 56;
    buttons.sound = { x: rightX, y: utilY, w: utilW, h: utilH };
    buttons.reset = { x: rightX + utilW + 12, y: utilY, w: utilW, h: utilH };
    const modalW = 500;
    const modalH = 340;
    const modalX = (DESIGN_W - modalW) / 2;
    const modalY = (DESIGN_H - modalH) / 2;
    const modalKeepBtn = { x: modalX + 26, y: modalY + modalH - 86, w: 214, h: 64 };
    const modalResetBtn = { x: modalX + modalW - 240, y: modalY + modalH - 86, w: 214, h: 64 };
    return {
      topY,
      botY,
      bodyH,
      stageX,
      stageY,
      stageW,
      stageH,
      stageScale,
      leftX,
      leftW,
      rightX,
      rightW,
      buttons,
      utilY,
      utilH,
      modalX,
      modalY,
      modalW,
      modalH,
      modalKeepBtn,
      modalResetBtn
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
  canvas.addEventListener("pointerdown", (e) => {
    if (!isInteractiveNow()) return;
    audio.startBgm();
    const p = clientToDesign(e.clientX, e.clientY);
    const L = getLayout();
    const st = engine.state;
    if (st.modalMode) {
      if (hitRect(p, L.modalResetBtn)) {
        engine.resetGame();
      } else if (st.modalMode === "win" && hitRect(p, L.modalKeepBtn)) {
        st.modalMode = null;
      } else if (st.modalMode === "lose" && hitRect(p, L.modalKeepBtn)) {
        engine.resetGame();
      }
      invalidate();
      return;
    }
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
      pressedBtn = "shake";
      engine.slapMachine();
      invalidate();
      return;
    }
    if (hitRect(p, L.buttons.burst)) {
      pressedBtn = "burst";
      engine.burstFive();
      invalidate();
      return;
    }
    if (hitRect(p, L.buttons.wall)) {
      pressedBtn = "wall";
      engine.activateWall();
      invalidate();
      return;
    }
    if (hitRect(p, L.buttons.drop)) {
      pressedBtn = "drop";
      holdPointerId = e.pointerId;
      holdPointerSource = "drop";
      holdTimer = 0;
      engine.dropCoin(st.aimX + (Math.random() - 0.5) * 14, false, "silver");
      invalidate();
      return;
    }
    if (p.x >= L.stageX && p.x <= L.stageX + L.stageW && p.y >= L.stageY && p.y <= L.stageY + L.stageH) {
      holdPointerId = e.pointerId;
      holdPointerSource = "stage";
      holdTimer = 0;
      st.aimX = stageXFromDesignX(p.x, L);
      engine.dropCoin(st.aimX, false, "silver");
      invalidate();
    }
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!isInteractiveNow()) return;
    const p = clientToDesign(e.clientX, e.clientY);
    const L = getLayout();
    const st = engine.state;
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
      canvas.style.cursor = hoverBtn || hoverStage || st.modalMode ? "pointer" : "default";
      invalidate();
    }
    if (inStage || holdPointerId === e.pointerId && holdPointerSource === "stage") {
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
  canvas.addEventListener("pointerup", onPointerEnd);
  canvas.addEventListener("pointercancel", onPointerEnd);
  canvas.addEventListener("pointerleave", () => {
    hoverBtn = null;
    hoverStage = false;
    if (holdPointerId === null) pressedBtn = null;
    invalidate();
  });
  __douyinInteractBridgeWin.window.addEventListener("keydown", (e) => {
    if (!isInteractiveNow() || currentScene === "feed") return;
    const code = e.code;
    const st = engine.state;
    if (code === "Space" || code === "ArrowLeft" || code === "ArrowRight") {
      e.preventDefault();
    }
    audio.startBgm();
    if (st.modalMode) {
      if (code === "Enter" || code === "Space") {
        if (st.modalMode === "win") st.modalMode = null;
        else engine.resetGame();
        invalidate();
      } else if (code === "KeyR") {
        engine.resetGame();
        invalidate();
      }
      return;
    }
    if (code === "Space") {
      if (!spaceHeld) {
        spaceHeld = true;
        holdTimer = 0;
        pressedBtn = "drop";
        engine.dropCoin(st.aimX + (Math.random() - 0.5) * 14, false, "silver");
        invalidate();
      }
      return;
    }
    if (e.repeat) return;
    if (code === "KeyF") {
      pressedBtn = "burst";
      engine.burstFive();
      invalidate();
    } else if (code === "KeyS") {
      pressedBtn = "wall";
      engine.activateWall();
      invalidate();
    } else if (code === "KeyE") {
      pressedBtn = "shake";
      engine.slapMachine();
      invalidate();
    } else if (code === "KeyM") {
      audio.toggleMute();
      invalidate();
    } else if (code === "KeyR") {
      engine.resetGame();
      invalidate();
    } else if (code === "ArrowLeft" || code === "KeyA") {
      st.aimX = Math.max(94, st.aimX - 24);
      invalidate();
    } else if (code === "ArrowRight" || code === "KeyD") {
      st.aimX = Math.min(engine.STAGE_W - 94, st.aimX + 24);
      invalidate();
    }
  });
  __douyinInteractBridgeWin.window.addEventListener("keyup", (e) => {
    if (e.code === "Space") {
      spaceHeld = false;
      holdTimer = 0;
    }
    pressedBtn = null;
    invalidate();
  });
  function applyVisibility(vis) {
    isVisible = Boolean(vis);
    audio.setVisible(isVisible);
    if (!isVisible) {
      clearHeldInputs();
      if (rafId !== null) {
        (0, __douyinInteractBridgeWin.cancelAnimationFrame)(rafId);
        rafId = null;
      }
    } else {
      lastFrameAt = __douyinInteractBridgeWin.performance.now();
      if (rafId === null) rafId = (0, __douyinInteractBridgeWin.requestAnimationFrame)(loop);
    }
  }
  __douyinInteractBridgeWin.window.addEventListener("blur", clearHeldInputs);
  __douyinInteractBridgeWin.window.addEventListener("resize", resizeCanvas);
  __douyinInteractBridgeWin.document.addEventListener("visibilitychange", () => {
    applyVisibility(!__douyinInteractBridgeWin.document.hidden && !isHidden);
  });
  if (dyRef && typeof dyRef.onLifecycleChange === "function") {
    dyRef.onLifecycleChange((ev) => {
      if (!ev) return;
      if (ev.scene) currentScene = ev.scene;
      if (ev.type === "hide" || ev.visible === false) {
        isHidden = true;
        clearHeldInputs();
        applyVisibility(false);
      } else if (ev.type === "show" || ev.visible === true) {
        isHidden = false;
        applyVisibility(!__douyinInteractBridgeWin.document.hidden);
        resizeCanvas();
      } else {
        clearHeldInputs();
        resizeCanvas();
      }
    });
  }
  function drawArcadePanel(x, y, w, h, radius) {
    ctx.fillStyle = "rgba(18, 2, 2, 0.72)";
    roundedRect(ctx, x + 2, y + 6, w, h, radius);
    ctx.fill();
    const grad = ctx.createLinearGradient(x, y, x, y + h);
    grad.addColorStop(0, "rgba(92, 12, 14, 0.92)");
    grad.addColorStop(1, "rgba(42, 6, 8, 0.94)");
    ctx.fillStyle = grad;
    roundedRect(ctx, x, y, w, h, radius);
    ctx.fill();
    ctx.strokeStyle = "#d97706";
    ctx.lineWidth = 2.5;
    roundedRect(ctx, x, y, w, h, radius);
    ctx.stroke();
    ctx.strokeStyle = "rgba(254, 240, 138, 0.25)";
    ctx.lineWidth = 1;
    roundedRect(ctx, x + 3, y + 3, w - 6, h - 6, Math.max(4, radius - 3));
    ctx.stroke();
  }
  function drawStatBox(x, y, w, h, label, valueText, valueColor, subText) {
    ctx.fillStyle = "#140505";
    roundedRect(ctx, x, y, w, h, 12);
    ctx.fill();
    ctx.strokeStyle = "rgba(245, 158, 11, 0.55)";
    ctx.lineWidth = 1.6;
    roundedRect(ctx, x, y, w, h, 12);
    ctx.stroke();
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#fcd34d";
    ctx.font = "bold 13px " + FONT_FAMILY;
    ctx.fillText(label, x + 14, y + 21);
    ctx.fillStyle = valueColor;
    ctx.font = "bold 30px " + FONT_FAMILY;
    ctx.fillText(valueText, x + 14, y + 54);
    if (subText) {
      ctx.textAlign = "right";
      ctx.fillStyle = "rgba(254, 243, 199, 0.72)";
      ctx.font = "bold 12px " + FONT_FAMILY;
      ctx.fillText(subText, x + w - 12, y + 58);
    }
  }
  function drawTactileButton(rect, title, subtitle, keyBadge, colors, isPressed, isHovered, isDisabled) {
    const dyOffset = isPressed ? 4 : 0;
    const x = rect.x;
    const y = rect.y + dyOffset;
    const w = rect.w;
    const h = rect.h - dyOffset;
    ctx.fillStyle = isDisabled ? "#292524" : colors.base;
    roundedRect(ctx, rect.x, rect.y + 5, rect.w, rect.h - 2, 16);
    ctx.fill();
    const grad = ctx.createLinearGradient(x, y, x, y + h);
    if (isDisabled) {
      grad.addColorStop(0, "#57534e");
      grad.addColorStop(1, "#44403c");
    } else {
      grad.addColorStop(0, isHovered ? colors.topHover : colors.top);
      grad.addColorStop(1, colors.bot);
    }
    ctx.fillStyle = grad;
    roundedRect(ctx, x, y, w, h, 16);
    ctx.fill();
    ctx.fillStyle = "rgba(255, 255, 255, 0.22)";
    roundedRect(ctx, x + 6, y + 4, w - 12, Math.min(22, h * 0.34), 10);
    ctx.fill();
    ctx.strokeStyle = isDisabled ? "#78716c" : isHovered ? "#fef08a" : colors.border;
    ctx.lineWidth = isHovered ? 3 : 2.2;
    roundedRect(ctx, x, y, w, h, 16);
    ctx.stroke();
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillStyle = isDisabled ? "#d6d3d1" : colors.text;
    ctx.font = "bold 24px " + FONT_FAMILY;
    ctx.fillText(title, x + 20, y + (subtitle ? h * 0.38 : h * 0.52));
    if (subtitle) {
      ctx.fillStyle = isDisabled ? "#a8a29e" : colors.subText;
      ctx.font = "bold 14px " + FONT_FAMILY;
      ctx.fillText(subtitle, x + 20, y + h * 0.72);
    }
    if (keyBadge) {
      ctx.font = "bold 14px " + FONT_FAMILY;
      const kw = Math.max(44, ctx.measureText(keyBadge).width + 18);
      const kh = 32;
      const kx = x + w - kw - 16;
      const ky = y + (h - kh) / 2;
      ctx.fillStyle = "rgba(0, 0, 0, 0.34)";
      roundedRect(ctx, kx, ky, kw, kh, 8);
      ctx.fill();
      ctx.strokeStyle = "rgba(255, 255, 255, 0.38)";
      ctx.lineWidth = 1.5;
      roundedRect(ctx, kx, ky, kw, kh, 8);
      ctx.stroke();
      ctx.textAlign = "center";
      ctx.fillStyle = "#fffbeb";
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
    const mh = 86;
    const mx = x + 14;
    const my = y + 14;
    const mw = w - 28;
    const mGrad = ctx.createLinearGradient(mx, my, mx, my + mh);
    mGrad.addColorStop(0, "#b91c1c");
    mGrad.addColorStop(1, "#7f1d1d");
    ctx.fillStyle = mGrad;
    roundedRect(ctx, mx, my, mw, mh, 14);
    ctx.fill();
    ctx.strokeStyle = "#fbbf24";
    ctx.lineWidth = 2.5;
    roundedRect(ctx, mx, my, mw, mh, 14);
    ctx.stroke();
    const bulbPhase = Math.floor(st.time * (st.feverTime > 0 ? 12 : 4)) % 2;
    const bulbN = 11;
    for (let i = 0; i < bulbN; i++) {
      const bx = mx + 18 + i / (bulbN - 1) * (mw - 36);
      const by = my + 11;
      const on = i % 2 === bulbPhase;
      ctx.fillStyle = on ? st.feverTime > 0 ? "#38bdf8" : "#fef08a" : "rgba(254, 240, 138, 0.25)";
      ctx.beginPath();
      ctx.arc(bx, by, on ? 4.2 : 3.2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#fef08a";
    ctx.font = "bold 26px " + FONT_FAMILY;
    ctx.fillText("\u7AE5\u5E74\u7535\u73A9\u57CE\u63A8\u5E01\u673A", mx + mw / 2, my + 44);
    ctx.fillStyle = "#fed7aa";
    ctx.font = "bold 13px " + FONT_FAMILY;
    ctx.fillText("\u7535\u8111\u5927\u5C4F\u7248 \xB7 \u7784\u51C6\u6295\u5E01 \xB7 \u903C\u75AF\u8001\u677F", mx + mw / 2, my + 70);
    const gx = mx;
    const gy = my + mh + 16;
    const gap = 12;
    const sw = (mw - gap) / 2;
    const sh = 80;
    const bestVal = Math.max(bestScore.best, st.won);
    drawStatBox(gx, gy, sw, sh, "\u624B\u5934\u6E38\u620F\u5E01", String(st.coins), "#fde047", "\u679A");
    drawStatBox(gx + sw + gap, gy, sw, sh, "\u63A8\u843D\u6536\u83B7", String(st.won), "#4ade80", "/ " + engine.WIN_GOAL);
    drawStatBox(gx, gy + sh + gap, sw, sh, "\u8001\u677F\u5403\u6389", String(st.eaten), "#f87171", "\u679A");
    drawStatBox(gx + sw + gap, gy + sh + gap, sw, sh, "\u5386\u53F2\u6700\u9AD8", String(bestVal), "#fbbf24", "\u679A");
    const py = gy + (sh + gap) * 2 + 4;
    const ph = 30;
    ctx.fillStyle = "#1c0707";
    roundedRect(ctx, gx, py, mw, ph, 10);
    ctx.fill();
    const ratio = Math.max(0, Math.min(1, st.won / engine.WIN_GOAL));
    if (ratio > 0) {
      const pGrad = ctx.createLinearGradient(gx, py, gx + mw * ratio, py);
      pGrad.addColorStop(0, "#f59e0b");
      pGrad.addColorStop(1, "#22c55e");
      ctx.fillStyle = pGrad;
      roundedRect(ctx, gx + 2, py + 2, Math.max(12, (mw - 4) * ratio), ph - 4, 8);
      ctx.fill();
    }
    ctx.strokeStyle = "rgba(251, 191, 36, 0.5)";
    ctx.lineWidth = 1.5;
    roundedRect(ctx, gx, py, mw, ph, 10);
    ctx.stroke();
    ctx.textAlign = "center";
    ctx.fillStyle = "#fffbeb";
    ctx.font = "bold 13px " + FONT_FAMILY;
    const goalText = st.feverTime > 0 ? "777 \u72C2\u66B4\u5E01\u96E8\u4E2D\uFF01\u5269\u4F59 " + Math.ceil(st.feverTime) + "s" : "\u672C\u5C40\u901A\u5173\u76EE\u6807\uFF1A\u63A8\u843D " + st.won + " / " + engine.WIN_GOAL + " \u679A";
    ctx.fillText(goalText, gx + mw / 2, py + ph / 2 + 1);
    const cy = py + ph + 16;
    const ch = y + h - 16 - cy;
    ctx.fillStyle = "rgba(20, 4, 5, 0.72)";
    roundedRect(ctx, gx, cy, mw, ch, 14);
    ctx.fill();
    ctx.strokeStyle = "rgba(217, 119, 6, 0.45)";
    ctx.lineWidth = 1.5;
    roundedRect(ctx, gx, cy, mw, ch, 14);
    ctx.stroke();
    ctx.textAlign = "left";
    ctx.fillStyle = "#fbbf24";
    ctx.font = "bold 16px " + FONT_FAMILY;
    ctx.fillText("\u952E\u9F20\u5FEB\u6377\u64CD\u4F5C", gx + 16, cy + 24);
    const tips = [
      ["\u9F20\u6807\u79FB\u52A8", "\u5B9E\u65F6\u7784\u51C6\u843D\u5E01\u4F4D\u7F6E"],
      ["\u5DE6\u952E / Space", "\u5355\u53D1\u6295\u5E01\uFF08\u6309\u4F4F\u8FDE\u5C04\uFF09"],
      ["F \u952E", "5\u8FDE\u53D1\u72C2\u63A8\uFF08\u5FEB\u901F\u5806\u5E01\uFF09"],
      ["S \u952E", "\u82B13\u5E01\u5347\u8D77\u4E24\u4FA7\u62A4\u680F\u9632\u5403\u5E01"],
      ["E \u952E", "\u5927\u529B\u62CD\u673A\u5668\uFF08\u9707\u843D\u8FB9\u7F18\u5E01\uFF09"],
      ["M / R \u952E", "\u9759\u97F3\u5207\u6362 / \u91CD\u5F00\u65B0\u5C40"]
    ];
    const rowStart = cy + 52;
    const rowStep = Math.min(26, (ch - 60) / tips.length);
    for (let i = 0; i < tips.length; i++) {
      const ry = rowStart + i * rowStep;
      ctx.fillStyle = "#fde68a";
      ctx.font = "bold 13px " + FONT_FAMILY;
      ctx.fillText(tips[i][0], gx + 16, ry);
      ctx.fillStyle = "#e7e5e4";
      ctx.font = "13px " + FONT_FAMILY;
      ctx.fillText(tips[i][1], gx + 124, ry);
    }
  }
  function drawRightPanel(L) {
    const st = engine.state;
    const b = L.buttons;
    drawTactileButton(
      b.drop,
      "\u6295 1 \u5E01",
      "\u6309\u4F4F\u8FDE\u53D1 \xB7 \u9F20\u6807\u7784\u51C6\u843D\u70B9",
      "Space",
      { top: "#fbbf24", topHover: "#fde047", bot: "#d97706", base: "#78350f", border: "#fef08a", text: "#451a03", subText: "#78350f" },
      pressedBtn === "drop",
      hoverBtn === "drop",
      st.coins < 1
    );
    drawTactileButton(
      b.burst,
      "5 \u8FDE \u53D1",
      "\u8FDE\u5C045\u679A \xB7 \u77AC\u95F4\u51B2\u5F00\u5E01\u5899",
      "F",
      { top: "#ef4444", topHover: "#f87171", bot: "#b91c1c", base: "#450a0a", border: "#fca5a5", text: "#fffbeb", subText: "#fecaca" },
      pressedBtn === "burst",
      hoverBtn === "burst",
      st.coins < 5
    );
    const wallActive = st.wallTime > 0;
    drawTactileButton(
      b.wall,
      wallActive ? "\u62A4\u680F\u5347\u8D77 " + Math.ceil(st.wallTime) + "s" : "\u5347 \u62A4 \u680F",
      wallActive ? "\u4E24\u4FA7\u5403\u5E01\u53E3\u5DF2\u5C01\u6B7B\uFF01" : "\u82B1\u8D393\u5E01 \xB7 10\u79D2\u9632\u4FA7\u9762\u5403\u5E01",
      "S",
      { top: "#10b981", topHover: "#34d399", bot: "#047857", base: "#064e3b", border: "#6ee7b7", text: "#ecfdf5", subText: "#a7f3d0" },
      pressedBtn === "wall",
      hoverBtn === "wall",
      !wallActive && st.coins < 3
    );
    const slapCooling = st.shakeCD > 0;
    drawTactileButton(
      b.shake,
      slapCooling ? "\u62CD\u673A\u51B7\u5374 " + Math.ceil(st.shakeCD) + "s" : "\u62CD \u673A \u5668",
      slapCooling ? "\u8001\u677F\u6B63\u76EF\u7740\u76D1\u63A7\u5462..." : "\u9707\u52A8\u63A8\u76D8 \xB7 \u5F3A\u9707\u8FB9\u7F18\u786C\u5E01",
      "E",
      { top: "#8b5cf6", topHover: "#a78bfa", bot: "#6d28d9", base: "#2e1065", border: "#ddd6fe", text: "#f5f3ff", subText: "#ddd6fe" },
      pressedBtn === "shake",
      hoverBtn === "shake",
      slapCooling
    );
    drawTactileButton(
      b.sound,
      audio.muted ? "\u5DF2\u9759\u97F3" : "\u97F3\u6548\u5F00",
      null,
      "M",
      { top: "#44403c", topHover: "#57534e", bot: "#292524", base: "#1c1917", border: "#a8a29e", text: "#fafaf9", subText: "#d6d3d1" },
      false,
      hoverBtn === "sound",
      false
    );
    drawTactileButton(
      b.reset,
      "\u91CD\u5F00\u4E00\u5C40",
      null,
      "R",
      { top: "#7f1d1d", topHover: "#991b1b", bot: "#450a0a", base: "#2a0606", border: "#f59e0b", text: "#fef3c7", subText: "#fde68a" },
      false,
      hoverBtn === "reset",
      false
    );
    const hintY = L.utilY + L.utilH + 14;
    const hintH = L.botY - hintY;
    if (hintH >= 60) {
      drawArcadePanel(L.rightX, hintY, L.rightW, hintH, 14);
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "#fde047";
      ctx.font = "bold 15px " + FONT_FAMILY;
      ctx.fillText("\u9690\u85CF\u5F69\u86CB\u63D0\u793A", L.rightX + 18, hintY + 24);
      ctx.fillStyle = "#fef3c7";
      ctx.font = "13px " + FONT_FAMILY;
      ctx.fillText("\u2022 \u8FDE\u51FB\u843D\u5E01 \u2265 12 \u6216\u6447\u51FA 777 \u89E6\u53D1\u300C\u8001\u677F\u5FC3\u6897\u300D", L.rightX + 18, hintY + 50);
      if (hintH >= 90) {
        ctx.fillText("\u2022 \u75AF\u72C2\u62CD\u673A\u5668\u6216\u5927\u7206\u5E01\uFF0C\u5C0F\u5FC3\u8001\u677F\u6765\u62D4\u7535\u6E90\uFF01", L.rightX + 18, hintY + 74);
      }
    }
  }
  function drawModal(L) {
    const st = engine.state;
    if (!st.modalMode) return;
    const isWin = st.modalMode === "win";
    ctx.fillStyle = "rgba(0, 0, 0, 0.72)";
    ctx.fillRect(0, 0, DESIGN_W, DESIGN_H);
    drawArcadePanel(L.modalX, L.modalY, L.modalW, L.modalH, 22);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = isWin ? "#fde047" : "#f87171";
    ctx.font = "bold 38px " + FONT_FAMILY;
    ctx.fillText(isWin ? "\u5927\u7206\u5E01\uFF01\u8001\u677F\u5FC3\u6897\u5566\uFF01" : "\u5E01\u6295\u5149\u5566\uFF01\u88AB\u8001\u677F\u5403\u5149", L.modalX + L.modalW / 2, L.modalY + 62);
    ctx.fillStyle = "#fef3c7";
    ctx.font = "bold 20px " + FONT_FAMILY;
    ctx.fillText(
      "\u672C\u5C40\u63A8\u843D " + st.won + " \u679A  \xB7  \u8001\u677F\u5403\u6389 " + st.eaten + " \u679A",
      L.modalX + L.modalW / 2,
      L.modalY + 130
    );
    ctx.fillStyle = "#fbbf24";
    ctx.font = "bold 18px " + FONT_FAMILY;
    ctx.fillText(
      "\u5386\u53F2\u6700\u9AD8\u7EAA\u5F55\uFF1A" + Math.max(bestScore.best, st.won) + " \u679A",
      L.modalX + L.modalW / 2,
      L.modalY + 174
    );
    if (isWin) {
      drawTactileButton(
        L.modalKeepBtn,
        "\u7EE7\u7EED\u72C2\u63A8",
        null,
        "Enter",
        { top: "#10b981", topHover: "#34d399", bot: "#047857", base: "#064e3b", border: "#6ee7b7", text: "#ecfdf5", subText: "#a7f3d0" },
        false,
        false,
        false
      );
      drawTactileButton(
        L.modalResetBtn,
        "\u518D\u6765\u4E00\u5C40",
        null,
        "R",
        { top: "#fbbf24", topHover: "#fde047", bot: "#d97706", base: "#78350f", border: "#fef08a", text: "#451a03", subText: "#78350f" },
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
        "\u4E0D\u670D\u518D\u6765\u4E00\u5C40",
        null,
        "Space",
        { top: "#fbbf24", topHover: "#fde047", bot: "#d97706", base: "#78350f", border: "#fef08a", text: "#451a03", subText: "#78350f" },
        false,
        false,
        false
      );
    }
  }
  function render() {
    const L = getLayout();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    engine.renderFullBleedBg(ctx, canvas.width, canvas.height);
    ctx.setTransform(dpr * scale, 0, 0, dpr * scale, dpr * offsetX, dpr * offsetY);
    ctx.fillStyle = "rgba(18, 3, 4, 0.36)";
    ctx.fillRect(0, 0, DESIGN_W, DESIGN_H);
    ctx.fillStyle = "#3b0707";
    roundedRect(ctx, L.stageX - 8, L.stageY - 8, L.stageW + 16, L.stageH + 16, 20);
    ctx.fill();
    ctx.strokeStyle = "#f59e0b";
    ctx.lineWidth = 3.5;
    roundedRect(ctx, L.stageX - 8, L.stageY - 8, L.stageW + 16, L.stageH + 16, 20);
    ctx.stroke();
    engine.renderStage(ctx, FONT_FAMILY, L.stageX, L.stageY, L.stageScale, true);
    drawLeftPanel(L);
    drawRightPanel(L);
    drawModal(L);
    if (!feedReadyDone) {
      feedReadyDone = true;
      if (finishFeedReady) {
        try {
          finishFeedReady();
        } catch (_) {
        }
      }
    }
  }
  function loop(now) {
    if (!isVisible) {
      rafId = null;
      return;
    }
    const dt = Math.min(0.05, Math.max(1e-3, (now - lastFrameAt) / 1e3));
    lastFrameAt = now;
    const st = engine.state;
    if ((holdPointerId !== null || spaceHeld) && !st.gameOver && !st.modalMode) {
      holdTimer += dt;
      if (holdTimer >= 0.14) {
        holdTimer = 0;
        engine.dropCoin(st.aimX + (Math.random() - 0.5) * 14, false, "silver");
      }
    }
    engine.update(dt);
    render();
    needsRender = false;
    rafId = (0, __douyinInteractBridgeWin.requestAnimationFrame)(loop);
  }
  resizeCanvas();
  lastFrameAt = __douyinInteractBridgeWin.performance.now();
  render();
  rafId = (0, __douyinInteractBridgeWin.requestAnimationFrame)(loop);
})();

};
try {
__douyinInteractBridgeRun.call(__douyinInteractBridgeEnv.win, __douyinInteractBridgeEnv.win);
} catch (error) { __douyinInteractBridgeEnv.reportError(error); }
})();
