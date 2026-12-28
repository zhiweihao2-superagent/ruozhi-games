// Detail Scene: Full playable Retro Arcade Coin Pusher with hold-to-rapid-fire,
// 5x burst, retractable guardrails, 3D slap hand, boss easter eggs & settlement card.
// Pure Canvas 2D, zero DOM, safe-area compliant.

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

function hitRect(p, r) {
  return Boolean(r && p.x >= r.x && p.x <= r.x + r.w && p.y >= r.y && p.y <= r.y + r.h);
}

export async function prepareScene() {
  // Keep lightweight detail subpackage entry ready immediately
}

export function createScene() {
  let app = null;
  let cachedBox = null;
  let cachedMetrics = null;
  let holdPointerId = null;
  let holdTimer = 0;
  let holdAimStageX = 190;
  let pressedBtn = null;

  function metrics() {
    const box = app.box;
    const safe = app.safe || box;
    if (cachedBox === box && cachedMetrics) return cachedMetrics;

    const topY = safe.top + 8;
    const hudH = 112;
    const topBand = app.centeredBand(topY, topY + hudH);
    const hudW = Math.min(topBand.width, 640);
    const hudX = topBand.cx - hudW / 2;

    // Sound toggle button in top-right of HUD band
    const soundBtn = { x: hudX + hudW - 88, y: topY + 6, w: 82, h: 42 };

    // Bottom 4-button arcade console deck safely inside safe area
    const deckH = 104;
    const deckY = safe.bottom - deckH - 22;
    const deckBand = app.centeredBand(deckY, deckY + deckH);
    const deckW = Math.min(deckBand.width, 616);
    const deckX = deckBand.cx - deckW / 2;
    const gap = 10;
    const btnW = (deckW - gap * 3) / 4;

    const buttons = {
      shake: { x: deckX, y: deckY, w: btnW, h: deckH },
      drop: { x: deckX + (btnW + gap), y: deckY, w: btnW, h: deckH },
      burst: { x: deckX + (btnW + gap) * 2, y: deckY, w: btnW, h: deckH },
      wall: { x: deckX + (btnW + gap) * 3, y: deckY, w: btnW, h: deckH },
    };

    // Main 3D pusher stage between HUD and bottom deck
    const stageTop = topY + hudH + 6;
    const stageBottom = deckY - 10;
    const availW = app.W - 16;
    const availH = Math.max(300, stageBottom - stageTop);
    const eng = app.engine;
    const stageScale = Math.min(availW / eng.STAGE_W, availH / eng.STAGE_H);
    const stageW = eng.STAGE_W * stageScale;
    const stageH = eng.STAGE_H * stageScale;
    const stageX = (app.W - stageW) / 2;
    const stageY = stageTop + (availH - stageH) / 2;

    // Settlement modal card & buttons (pure Canvas)
    const modalW = Math.min(540, deckW);
    const modalH = 440;
    const modalX = (app.W - modalW) / 2;
    const modalY = (app.H - modalH) / 2;
    const modalResetBtn = { x: modalX + modalW / 2 + 8, y: modalY + modalH - 104, w: modalW / 2 - 28, h: 88 };
    const modalKeepBtn = { x: modalX + 20, y: modalY + modalH - 104, w: modalW / 2 - 28, h: 88 };

    cachedBox = box;
    cachedMetrics = {
      topY, hudH, hudX, hudW, soundBtn,
      buttons, deckX, deckY, deckW, deckH,
      stageX, stageY, stageW, stageH, stageScale,
      modalX, modalY, modalW, modalH, modalResetBtn, modalKeepBtn,
    };
    return cachedMetrics;
  }

  function stopHold() {
    holdPointerId = null;
    holdTimer = 0;
    pressedBtn = null;
  }

  return {
    mount(hostApp) {
      app = hostApp;
      cachedBox = null;
      cachedMetrics = null;
      stopHold();
      app.audio.startBgm();
    },

    unmount() {
      stopHold();
      cachedBox = null;
      cachedMetrics = null;
      app = null;
    },

    onLayout(sizeChanged) {
      if (sizeChanged) stopHold();
      cachedBox = null;
      cachedMetrics = null;
    },

    cancelPress() {
      stopHold();
    },

    update(dt) {
      if (!app) return false;
      const eng = app.engine;
      if (holdPointerId !== null && !eng.state.gameOver && !eng.state.modalMode) {
        holdTimer += dt;
        if (holdTimer >= 0.145) {
          holdTimer = 0;
          eng.dropCoin(holdAimStageX + (Math.random() - 0.5) * 16, false, 'silver');
        }
      }
      eng.update(dt);
      return true;
    },

    onPointer(type, p, e) {
      if (!app || !app.box) return;
      const eng = app.engine;
      const st = eng.state;
      const m = metrics();

      if (type === 'pointerdown') {
        app.audio.startBgm();
        // Settlement overlay interaction
        if (st.modalMode) {
          if (hitRect(p, m.modalResetBtn)) {
            eng.resetGame();
          } else if (st.modalMode === 'win' && hitRect(p, m.modalKeepBtn)) {
            st.modalMode = null;
          }
          app.invalidate();
          return;
        }

        if (hitRect(p, m.soundBtn)) {
          app.audio.toggleMute();
          app.invalidate();
          return;
        }
        if (hitRect(p, m.buttons.shake)) {
          pressedBtn = 'shake';
          eng.slapMachine();
          app.invalidate();
          return;
        }
        if (hitRect(p, m.buttons.burst)) {
          pressedBtn = 'burst';
          eng.burstFive();
          app.invalidate();
          return;
        }
        if (hitRect(p, m.buttons.wall)) {
          pressedBtn = 'wall';
          eng.activateWall();
          app.invalidate();
          return;
        }
        if (hitRect(p, m.buttons.drop)) {
          pressedBtn = 'drop';
          holdPointerId = e.pointerId;
          holdTimer = 0;
          holdAimStageX = st.aimX;
          eng.dropCoin(st.aimX + (Math.random() - 0.5) * 16, false, 'silver');
          app.invalidate();
          return;
        }

        // Direct tap / hold-drag on stage inside safe interactive area
        if (app.isPointInteractive(p) && p.y >= m.stageY && p.y <= m.stageY + m.stageH) {
          holdPointerId = e.pointerId;
          holdTimer = 0;
          holdAimStageX = Math.max(94, Math.min(eng.STAGE_W - 94, (p.x - m.stageX) / m.stageScale));
          st.aimX = holdAimStageX;
          eng.dropCoin(holdAimStageX, false, 'silver');
          app.invalidate();
        }
        return;
      }

      if (type === 'pointermove' && holdPointerId === e.pointerId) {
        if (pressedBtn !== 'drop') {
          holdAimStageX = Math.max(94, Math.min(eng.STAGE_W - 94, (p.x - m.stageX) / m.stageScale));
          st.aimX = holdAimStageX;
          app.invalidate();
        }
        return;
      }

      if ((type === 'pointerup' || type === 'pointercancel')) {
        if (holdPointerId === e.pointerId) holdPointerId = null;
        pressedBtn = null;
        app.invalidate();
      }
    },

    render(ctx) {
      if (!app) return;
      const eng = app.engine;
      const st = eng.state;

      eng.renderFullBleedBg(ctx, app.canvas.width, app.canvas.height);
      if (!app.box) return;

      const m = metrics();
      const font = app.font;
      app.applyDesignTransform(ctx);

      // 1) Top Retro Arcade Marquee + Blinking Bulbs + LED Counters
      ctx.fillStyle = '#450a0a';
      roundedRect(ctx, m.hudX, m.topY + 4, m.hudW, m.hudH, 16);
      ctx.fill();
      ctx.fillStyle = '#991b1b';
      roundedRect(ctx, m.hudX, m.topY, m.hudW, m.hudH - 2, 16);
      ctx.fill();
      ctx.fillStyle = 'rgba(255, 255, 255, 0.11)';
      roundedRect(ctx, m.hudX + 6, m.topY + 3, m.hudW - 12, 18, 10);
      ctx.fill();
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 3;
      roundedRect(ctx, m.hudX, m.topY, m.hudW, m.hudH - 2, 16);
      ctx.stroke();

      // Blinking arcade bulbs along top rim
      const bulbPhase = Math.floor(st.time * (st.feverTime > 0 ? 12 : 4)) % 2;
      const bulbCount = 15;
      for (let i = 0; i < bulbCount; i++) {
        const bx = m.hudX + 20 + (i / (bulbCount - 1)) * (m.hudW - 40);
        const by = m.topY + 9;
        const on = i % 2 === bulbPhase;
        ctx.fillStyle = on ? (st.feverTime > 0 ? '#38bdf8' : '#fef08a') : 'rgba(253, 224, 71, 0.24)';
        ctx.beginPath();
        ctx.arc(bx, by, on ? 4.4 : 3.4, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#fef08a';
      ctx.font = 'bold 24px ' + font;
      ctx.fillText('兴旺童年电玩城 · 推币机', m.hudX + 16, m.topY + 31);

      // Sound button
      ctx.fillStyle = 'rgba(0, 0, 0, 0.48)';
      roundedRect(ctx, m.soundBtn.x, m.soundBtn.y + 8, m.soundBtn.w, m.soundBtn.h - 6, 14);
      ctx.fill();
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 1.8;
      ctx.stroke();
      ctx.textAlign = 'center';
      ctx.fillStyle = '#fef3c7';
      ctx.font = 'bold 18px ' + font;
      ctx.fillText(app.audio.muted ? '静音' : '音效', m.soundBtn.x + m.soundBtn.w / 2, m.soundBtn.y + 8 + (m.soundBtn.h - 6) / 2);

      // 4 LED stat boxes
      const cellW = (m.hudW - 40) / 4;
      const stats = [
        { label: '手头币(目标80)', val: String(st.coins), color: '#fbbf24' },
        { label: '推落收获', val: String(st.won), color: '#4ade80' },
        { label: '老板吃掉', val: String(st.eaten), color: '#f87171' },
        { label: '历史最高', val: String(app.store.best), color: '#38bdf8' },
      ];
      for (let i = 0; i < stats.length; i++) {
        const cx = m.hudX + 10 + i * (cellW + 6);
        const cy = m.topY + 52;
        ctx.fillStyle = '#090807';
        roundedRect(ctx, cx, cy, cellW, 52, 8);
        ctx.fill();
        ctx.strokeStyle = '#57534e';
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.textAlign = 'center';
        ctx.fillStyle = '#a8a29e';
        ctx.font = 'bold 14px ' + font;
        ctx.fillText(stats[i].label, cx + cellW / 2, cy + 15);
        ctx.fillStyle = stats[i].color;
        ctx.font = 'bold 24px ' + font;
        ctx.fillText(stats[i].val, cx + cellW / 2, cy + 38);
      }

      // 2) Full 3D Coin Pusher stage with slap hand & boss easter eggs
      eng.renderStage(ctx, font, m.stageX, m.stageY, m.stageScale, true);

      // 3) Bottom 3D Tactile Arcade Console Deck
      const btnSpecs = [
        {
          key: 'shake',
          rect: m.buttons.shake,
          base: st.shakeCD > 0 ? '#292524' : '#92400e',
          bg: st.shakeCD > 0 ? '#44403c' : '#d97706',
          rim: st.shakeCD > 0 ? '#78716c' : '#fde047',
          title: '拍机器',
          sub: st.shakeCD > 0 ? '冷却 ' + Math.ceil(st.shakeCD) + 's' : '玄学拍一下',
        },
        {
          key: 'drop',
          rect: m.buttons.drop,
          base: '#7f1d1d',
          bg: '#dc2626',
          rim: '#fde047',
          title: '投 1 币',
          sub: '按住连射',
        },
        {
          key: 'burst',
          rect: m.buttons.burst,
          base: st.coins < 5 ? '#292524' : '#9a3412',
          bg: st.coins < 5 ? '#44403c' : '#ea580c',
          rim: st.coins < 5 ? '#78716c' : '#fed7aa',
          title: '5 连发',
          sub: '横扫金币塔',
        },
        {
          key: 'wall',
          rect: m.buttons.wall,
          base: st.coins < 3 && st.wallTime <= 0 ? '#292524' : '#0c4a6e',
          bg: st.wallTime > 0 ? '#0284c7' : (st.coins < 3 ? '#44403c' : '#0369a1'),
          rim: st.wallTime > 0 ? '#7dd3fc' : '#bae6fd',
          title: '升护栏',
          sub: st.wallTime > 0 ? '护栏 ' + Math.ceil(st.wallTime) + 's' : '3币防吃币',
        },
      ];

      for (let i = 0; i < btnSpecs.length; i++) {
        const b = btnSpecs[i];
        const isDown = pressedBtn === b.key;
        const dy = isDown ? 5 : 0;
        // 3D button physical base
        ctx.fillStyle = b.base;
        roundedRect(ctx, b.rect.x, b.rect.y + 7, b.rect.w, b.rect.h - 7, 16);
        ctx.fill();
        // Button cap
        ctx.fillStyle = b.bg;
        roundedRect(ctx, b.rect.x, b.rect.y + dy, b.rect.w, b.rect.h - 8, 16);
        ctx.fill();
        // Top glossy acrylic sheen
        ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
        roundedRect(ctx, b.rect.x + 6, b.rect.y + dy + 4, b.rect.w - 12, 22, 10);
        ctx.fill();
        // Crisp rim
        ctx.strokeStyle = b.rim;
        ctx.lineWidth = 2.4;
        roundedRect(ctx, b.rect.x, b.rect.y + dy, b.rect.w, b.rect.h - 8, 16);
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        app.drawFittedText(ctx, b.title, b.rect.x + b.rect.w / 2, b.rect.y + dy + 35, b.rect.w - 14, 32, {
          fontFamily: font,
          fontWeight: 'bold',
          maxFontSize: 25,
          minFontSize: 16,
          maxLines: 1,
        });
        ctx.fillStyle = '#fef3c7';
        app.drawFittedText(ctx, b.sub, b.rect.x + b.rect.w / 2, b.rect.y + dy + 70, b.rect.w - 14, 22, {
          fontFamily: font,
          fontWeight: 'bold',
          maxFontSize: 16,
          minFontSize: 12,
          maxLines: 1,
        });
      }

      // 4) Pure-Canvas Settlement Card (Win / Bankruptcy)
      if (st.modalMode) {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.72)';
        ctx.fillRect(0, 0, app.W, app.H);

        ctx.fillStyle = '#fffbeb';
        roundedRect(ctx, m.modalX, m.modalY, m.modalW, m.modalH, 22);
        ctx.fill();
        ctx.strokeStyle = '#b45309';
        ctx.lineWidth = 4;
        ctx.stroke();

        const isWin = st.modalMode === 'win';
        ctx.fillStyle = isWin ? '#15803d' : '#991b1b';
        app.drawFittedText(
          ctx,
          isWin ? '赢麻了！冲破 80 币！' : '输光了！彻底破产',
          m.modalX + m.modalW / 2,
          m.modalY + 56,
          m.modalW - 40,
          44,
          { fontFamily: font, fontWeight: 'bold', maxFontSize: 34, minFontSize: 22, maxLines: 1 }
        );

        const rows = [
          '累计投入：' + st.dropped + ' 枚',
          '推落收获：' + st.won + ' 枚（历史最高 ' + app.store.best + ' 枚）',
          '被老板吃掉：' + st.eaten + ' 枚',
          '最高雪崩连落：' + st.maxCombo + ' 连',
        ];
        ctx.textAlign = 'center';
        ctx.fillStyle = '#292524';
        ctx.font = 'bold 24px ' + font;
        for (let i = 0; i < rows.length; i++) {
          ctx.fillText(rows[i], m.modalX + m.modalW / 2, m.modalY + 132 + i * 44);
        }

        if (isWin) {
          ctx.fillStyle = '#e7e5e4';
          roundedRect(ctx, m.modalKeepBtn.x, m.modalKeepBtn.y, m.modalKeepBtn.w, m.modalKeepBtn.h, 16);
          ctx.fill();
          ctx.fillStyle = '#292524';
          app.drawFittedText(ctx, '继续狂推', m.modalKeepBtn.x + m.modalKeepBtn.w / 2, m.modalKeepBtn.y + m.modalKeepBtn.h / 2, m.modalKeepBtn.w - 16, 40, {
            fontFamily: font, fontWeight: 'bold', maxFontSize: 26, minFontSize: 18, maxLines: 1,
          });
        }

        const rBtn = isWin ? m.modalResetBtn : { x: m.modalX + 40, y: m.modalResetBtn.y, w: m.modalW - 80, h: m.modalResetBtn.h };
        ctx.fillStyle = '#dc2626';
        roundedRect(ctx, rBtn.x, rBtn.y, rBtn.w, rBtn.h, 16);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        app.drawFittedText(ctx, '再来一局', rBtn.x + rBtn.w / 2, rBtn.y + rBtn.h / 2, rBtn.w - 20, 40, {
          fontFamily: font, fontWeight: 'bold', maxFontSize: 28, minFontSize: 18, maxLines: 1,
        });
      }
    },
  };
}
