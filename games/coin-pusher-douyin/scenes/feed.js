// Feed Scene: Live animated 3D arcade coin pusher with single-tap coin drop + themed Detail entry button
// Follows Douyin Feed contract: single tap only, >= 88x88 hitboxes, no modals/toasts/hold/drag.

const TAP_SLOP = 22;
const TAP_TIME = 750;
const ENTRY_MIN_WIDTH = 140;

function roundedRect(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

export function createScene() {
  let app = null;
  let press = null;
  let cachedBox = null;
  let cachedMetrics = null;

  function metrics() {
    const box = app.box;
    const safe = app.safe || box;
    if (cachedBox === box && cachedMetrics) return cachedMetrics;

    const safeW = safe.right - safe.left;
    const safeH = safe.bottom - safe.top;
    const headerTop = safe.top + 8;
    const headerH = 94;
    const headerBand = app.centeredBand(headerTop, headerTop + headerH);

    const entry = app.selfDrawnDetail ? (() => {
      const eBox = app.placeCenteredHitbox({
        width: Math.min(350, safeW - 24),
        height: 88,
        preferredY: safe.bottom - 44 - 30,
        hardMinWidth: ENTRY_MIN_WIDTH,
        minHeight: 88,
        bottomGap: 30,
      });
      return { left: eBox.x, top: eBox.y, width: eBox.width, height: eBox.height };
    })() : null;

    const stageTop = headerTop + headerH + 8;
    const stageBottom = entry ? entry.top - 14 : safe.bottom - 20;
    const availW = Math.min(app.W - 12, safeW + 120);
    const availH = Math.max(260, stageBottom - stageTop);
    const eng = app.engine;
    const stageScale = Math.min(availW / eng.STAGE_W, availH / eng.STAGE_H);
    const stageW = eng.STAGE_W * stageScale;
    const stageH = eng.STAGE_H * stageScale;
    const stageX = (app.W - stageW) / 2;
    const stageY = stageTop + (availH - stageH) / 2;

    cachedBox = box;
    cachedMetrics = {
      headerBand,
      headerTop,
      headerH,
      entry,
      stageX,
      stageY,
      stageW,
      stageH,
      stageScale,
    };
    return cachedMetrics;
  }

  function hitEntry(p, entry) {
    return Boolean(entry && p.x >= entry.left && p.x <= entry.left + entry.width &&
      p.y >= entry.top && p.y <= entry.top + entry.height);
  }

  return {
    mount(hostApp) {
      app = hostApp;
      press = null;
      cachedBox = null;
      cachedMetrics = null;
      app.audio.startBgm();
    },

    unmount() {
      press = null;
      cachedBox = null;
      cachedMetrics = null;
      app = null;
    },

    onLayout(sizeChanged) {
      if (sizeChanged) press = null;
      cachedBox = null;
      cachedMetrics = null;
    },

    cancelPress() {
      press = null;
    },

    update(dt) {
      if (!app) return false;
      app.engine.update(dt);
      return true;
    },

    onPointer(type, p, e) {
      if (!app || !app.box) return;
      if (type === 'pointerdown') {
        if (!press || e.timeStamp - press.time > TAP_TIME) {
          const m = metrics();
          if (hitEntry(p, m.entry)) {
            press = { id: e.pointerId, x: e.clientX, y: e.clientY, time: e.timeStamp, moved: false, hit: 'entry', entry: m.entry, m };
            app.invalidate();
          } else if (app.isPointInteractive(p)) {
            press = { id: e.pointerId, x: e.clientX, y: e.clientY, time: e.timeStamp, moved: false, hit: 'stage', stageX: p.x, m };
            app.invalidate();
          }
        }
        return;
      }

      if (!press || e.pointerId !== press.id) return;
      if (!press.moved && Math.hypot(e.clientX - press.x, e.clientY - press.y) > TAP_SLOP) {
        press.moved = true;
        app.invalidate();
      }

      let action;
      if (type === 'pointerup' && !press.moved && e.timeStamp - press.time <= TAP_TIME) {
        app.audio.startBgm();
        if (press.hit === 'entry' && hitEntry(p, press.entry)) {
          action = 'enter-detail';
        } else if (press.hit === 'stage') {
          const localX = Math.max(94, Math.min(app.engine.STAGE_W - 94, (p.x - press.m.stageX) / press.m.stageScale));
          app.engine.state.aimX = localX;
          if (app.engine.state.gameOver || app.engine.state.coins <= 0) {
            app.engine.resetGame();
          }
          app.engine.dropCoin(localX, false, 'silver');
        }
      }
      if (type === 'pointerup' || type === 'pointercancel') {
        press = null;
        app.invalidate();
      }
      return action;
    },

    render(ctx) {
      if (!app) return;
      const eng = app.engine;
      const st = eng.state;

      // Full-bleed arcade cabinet background (100% viewport)
      eng.renderFullBleedBg(ctx, app.canvas.width, app.canvas.height);
      if (!app.box) return;

      const m = metrics();
      const font = app.font;
      app.applyDesignTransform(ctx);

      // 1) Top centered retro arcade marquee with blinking bulbs
      const hb = m.headerBand;
      const pillW = Math.min(hb.width, 540);
      const pillX = hb.cx - pillW / 2;
      // 3D outer bezel
      ctx.fillStyle = '#450a0a';
      roundedRect(ctx, pillX, m.headerTop + 4, pillW, m.headerH, 20);
      ctx.fill();
      ctx.fillStyle = '#991b1b';
      roundedRect(ctx, pillX, m.headerTop, pillW, m.headerH - 2, 20);
      ctx.fill();
      ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
      roundedRect(ctx, pillX + 6, m.headerTop + 4, pillW - 12, 20, 12);
      ctx.fill();
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 3.5;
      roundedRect(ctx, pillX, m.headerTop, pillW, m.headerH - 2, 20);
      ctx.stroke();

      // Blinking marquee bulbs along top rim
      const bulbPhase = Math.floor(st.time * (st.feverTime > 0 ? 12 : 4)) % 2;
      const bulbCount = 13;
      for (let i = 0; i < bulbCount; i++) {
        const bx = pillX + 24 + (i / (bulbCount - 1)) * (pillW - 48);
        const by = m.headerTop + 12;
        const on = i % 2 === bulbPhase;
        ctx.fillStyle = on ? (st.feverTime > 0 ? '#38bdf8' : '#fef08a') : 'rgba(253, 224, 71, 0.25)';
        ctx.beginPath();
        ctx.arc(bx, by, on ? 5.2 : 4, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = '#fef08a';
      app.drawFittedText(ctx, '兴旺童年电玩城 · 爆爽推币机', hb.cx, m.headerTop + 44, pillW - 28, 34, {
        fontFamily: font,
        fontWeight: 'bold',
        maxFontSize: 32,
        minFontSize: 20,
        maxLines: 1,
      });

      ctx.fillStyle = '#fde68a';
      app.drawFittedText(
        ctx,
        '点击台面投币！手头 ' + st.coins + ' 币 · 推落 ' + st.won + ' 枚',
        hb.cx,
        m.headerTop + 76,
        pillW - 24,
        24,
        {
          fontFamily: font,
          fontWeight: 'bold',
          maxFontSize: 21,
          minFontSize: 15,
          maxLines: 1,
        }
      );

      // 2) Live 3D Coin Pusher stage (clean, no modals/toasts in Feed)
      eng.renderStage(ctx, font, m.stageX, m.stageY, m.stageScale, false);

      // 3) 3D Ruby-Gold Arcade Detail entry button
      if (m.entry) {
        const e = m.entry;
        const pressed = press && press.hit === 'entry' && !press.moved;
        const dy = pressed ? 4 : 0;
        // 3D dark base thickness
        ctx.fillStyle = '#7f1d1d';
        roundedRect(ctx, e.left, e.top + 6, e.width, e.height - 2, 22);
        ctx.fill();
        // Main glossy red face
        ctx.fillStyle = pressed ? '#b91c1c' : '#dc2626';
        roundedRect(ctx, e.left, e.top + dy, e.width, e.height - 6, 22);
        ctx.fill();
        // Top glass specular shine
        ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
        roundedRect(ctx, e.left + 10, e.top + dy + 5, e.width - 20, 22, 12);
        ctx.fill();
        // Gold arcade rim
        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = 3.5;
        roundedRect(ctx, e.left, e.top + dy, e.width, e.height - 6, 22);
        ctx.stroke();

        ctx.fillStyle = '#fef08a';
        app.drawFittedText(
          ctx,
          '开启完整推币机 · 拍机/5连发',
          e.left + e.width / 2,
          e.top + dy + (e.height - 6) / 2,
          e.width - 28,
          e.height - 18,
          {
            fontFamily: font,
            fontWeight: 'bold',
            maxFontSize: 26,
            minFontSize: 16,
            maxLines: 2,
          }
        );
      }
    },
  };
}
