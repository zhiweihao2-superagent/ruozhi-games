// Douyin Xiaozhan Detail Scene (Full finger-glide peeling, 4 3D fruits, speed meter, bruises, tabletop piles, cloud best)
import {
  FRUITS,
  FRUIT_ORDER,
  COMPARISONS,
  addPopup,
  archiveCompletedFruit,
  bindInvalidate,
  drawActiveFruitAndPeel,
  drawKitchenBackground,
  drawLabel,
  drawParticlesAndPopups,
  drawRoundRect,
  drawTabletopPeelPiles,
  gameState,
  getComparison,
  playSfx,
  resetRun,
  showToast,
  spawnConfetti,
  spawnJuice,
  stepCommonParticles,
} from '../peel-core.js';

export function createScene() {
  let app = null;
  let dragging = false;
  let pointerId = null;
  let lastPx = 0;
  let lastPy = 0;

  let fruitBtns = [];
  let resetBtn = null;
  let soundBtn = null;
  let playAgainBtn = null;

  function computeLayout() {
    if (!app) return;
    const safe = app.safe;
    const hudTop = Math.max(safe.top + 14, 110);

    // 4 fruit selector chips centered safely below HUD
    const chipY = hudTop + 178;
    const chipBand = app.centeredBand(chipY, chipY + 90);
    const gap = 10;
    const totalW = Math.min(620, chipBand.width - 12);
    const chipW = Math.max(92, Math.floor((totalW - gap * 3) / 4));
    const startX = chipBand.cx - (chipW * 4 + gap * 3) * 0.5;
    fruitBtns = FRUIT_ORDER.map((fk, idx) => ({
      key: fk,
      left: startX + idx * (chipW + gap),
      top: chipY,
      right: startX + idx * (chipW + gap) + chipW,
      bottom: chipY + 88,
    }));

    // Bottom action row: Reset & Sound buttons safely above bottom edge
    const botY = Math.min(safe.bottom - 110, app.H - 130);
    const botBand = app.centeredBand(botY, botY + 92);
    const rW = Math.min(220, Math.max(130, botBand.width * 0.36));
    const sW = 108;
    resetBtn = {
      left: botBand.cx + 12,
      top: botY,
      right: botBand.cx + 12 + rW,
      bottom: botY + 90,
    };
    soundBtn = {
      left: botBand.cx - 12 - sW,
      top: botY,
      right: botBand.cx - 12,
      bottom: botY + 90,
    };

    // Settlement play-again button
    const placedPlay = app.placeCenteredHitbox({
      width: 360,
      height: 96,
      preferredY: app.H * 0.65,
      minWidth: 220,
      minHeight: 88,
    });
    playAgainBtn = placedPlay
      ? { left: placedPlay.x, top: placedPlay.y, right: placedPlay.x + placedPlay.width, bottom: placedPlay.y + placedPlay.height }
      : null;
  }

  function inRect(pt, rect) {
    return Boolean(rect && pt.x >= rect.left && pt.x <= rect.right && pt.y >= rect.top && pt.y <= rect.bottom);
  }

  function snapPeel(reason) {
    if (gameState.phase === 'snapped') return;
    gameState.phase = 'snapped';
    gameState.snapReason = reason;
    dragging = false;
    pointerId = null;
    gameState.glideSpeed = 0;
    gameState.snapFallY = 0;
    gameState.snapFallVy = 90;
    gameState.shakeTimer = 0.36;
    playSfx('snap');
    app.vibrate();
    app.store.recordBest(Math.round(gameState.lengthCm * 10));
  }

  return {
    mount(hostApp) {
      app = hostApp;
      bindInvalidate(() => app.invalidate());
      if (gameState.phase === 'peeling') {
        // Coming from Feed: wait calmly in ready state so idle doesn't snap before finger touches
        gameState.phase = 'ready';
        gameState.idleTimer = 0;
      }
      computeLayout();
    },
    unmount() {
      dragging = false;
      pointerId = null;
    },
    cancelPress() {
      dragging = false;
      pointerId = null;
    },
    onLayout() {
      computeLayout();
    },
    update(dt) {
      stepCommonParticles(dt);

      if (gameState.phase === 'snapped') {
        gameState.snapFallVy += 1100 * dt;
        gameState.snapFallY += gameState.snapFallVy * dt;
        gameState.snapAngle += 1.4 * dt;
        return true;
      }

      if (gameState.phase === 'ready') {
        gameState.rotPhase = (gameState.rotPhase + 0.06 * dt) % 1;
        return true;
      }

      const instSpeed = Math.min(1.3, (gameState.rawSpeedAccum / Math.max(0.012, dt)) / 780);
      gameState.rawSpeedAccum = 0;

      const smooth = dragging ? 0.28 : 0.16;
      gameState.glideSpeed += (instSpeed - gameState.glideSpeed) * smooth;
      if (!dragging) gameState.glideSpeed *= Math.pow(0.06, dt);

      const spd = gameState.glideSpeed;
      const inSweet = spd >= 0.24 && spd <= 0.70;
      const tooFast = spd > 0.86;
      const diff = 1 + gameState.applesDone * 0.14;
      const cx = app.W * 0.50;
      const cy = app.H * 0.51;
      const r = 215;

      if (spd > 0.05) {
        gameState.idleTimer = 0;
        gameState.totalPeelTime += dt;
        if (inSweet) gameState.sweetTime += dt;

        gameState.appleProgress += (0.065 + spd * 0.14) * diff * dt;
        gameState.lengthCm += (inSweet ? 18.5 : 11.5) * spd * dt;
        gameState.rotPhase = (gameState.rotPhase + (0.28 + spd * 0.62) * dt) % 1;
        app.store.recordBest(Math.round(gameState.lengthCm * 10));

        playSfx('peel');
        if (Math.random() < (inSweet ? 0.35 : 0.18)) {
          const seamY = cy - r * 0.76 + gameState.appleProgress * (r * 1.52);
          spawnJuice(cx + r * 0.34 + gameState.knifeOffsetX * 36, seamY, (FRUITS[gameState.fruitKey] || FRUITS.red).juice, 1);
        }
      } else {
        gameState.idleTimer += dt;
        if (gameState.idleTimer >= 1.95) {
          snapPeel('停刀太久，果皮拉断啦！');
          return true;
        }
      }

      if (tooFast) {
        gameState.overSpeedTimer += dt * 1.7 * diff;
        if (gameState.overSpeedTimer >= 0.44) {
          snapPeel('划刀太快太猛，果皮崩断啦！');
          return true;
        }
      } else {
        gameState.overSpeedTimer = Math.max(0, gameState.overSpeedTimer - dt * 2.2);
      }

      if (!gameState.bumpActive && gameState.appleProgress >= gameState.nextBumpAt - 0.10) {
        gameState.bumpActive = true;
        showToast('前方褐色小疙瘩！放慢滑刀速度！');
      }
      if (gameState.bumpActive && gameState.appleProgress >= gameState.nextBumpAt) {
        gameState.bumpActive = false;
        if (spd > 0.64) {
          snapPeel('遇褐斑没减速，一刀卡断啦！');
          return true;
        }
        gameState.lengthCm += 6.0;
        addPopup(cx, cy - 60, '+6.0 cm 丝滑过疙瘩！', '#15803d');
        playSfx('milestone');
        app.vibrate();
        gameState.nextBumpAt = gameState.appleProgress + 0.25 + Math.random() * 0.16;
      }

      for (let m = COMPARISONS.length - 1; m > gameState.lastMilestoneIdx; m--) {
        if (gameState.lengthCm >= COMPARISONS[m].cm) {
          gameState.lastMilestoneIdx = m;
          showToast(COMPARISONS[m].text);
          playSfx('milestone');
          break;
        }
      }

      if (gameState.appleProgress >= 1.0) {
        archiveCompletedFruit();
        app.store.recordBest(Math.round(gameState.lengthCm * 10));
        spawnConfetti(cx, cy);
        addPopup(cx, cy - 90, '整颗完美不断皮！+12 cm', '#dc2626');
        showToast(`削完第 ${gameState.applesDone} 颗！无缝接下一颗！`);
        playSfx('milestone');
        app.vibrate();
      }
      return true;
    },
    onPointer(type, point, e) {
      if (gameState.phase === 'snapped') {
        if (type === 'pointerup' && playAgainBtn && inRect(point, playAgainBtn)) {
          resetRun();
          app.vibrate();
        }
        return null;
      }

      if (type === 'pointerdown') {
        for (let i = 0; i < fruitBtns.length; i++) {
          if (inRect(point, fruitBtns[i])) {
            gameState.fruitKey = fruitBtns[i].key;
            gameState.appleSeed = Math.floor(Math.random() * 1e9);
            showToast('已切换为「' + FRUITS[fruitBtns[i].key].name + '」');
            app.vibrate();
            return null;
          }
        }
        if (resetBtn && inRect(point, resetBtn)) {
          resetRun();
          app.vibrate();
          return null;
        }
        if (soundBtn && inRect(point, soundBtn)) {
          gameState.muted = !gameState.muted;
          showToast(gameState.muted ? '已静音' : '已开启音效');
          app.vibrate();
          return null;
        }
        if (app.isPointInteractive(point)) {
          if (gameState.phase === 'ready') {
            gameState.phase = 'peeling';
            gameState.idleTimer = 0;
          }
          dragging = true;
          pointerId = e?.pointerId ?? 0;
          lastPx = point.x;
          lastPy = point.y;
        }
        return null;
      }

      if (type === 'pointermove') {
        if (!dragging || (e && e.pointerId !== undefined && e.pointerId !== pointerId) || gameState.phase !== 'peeling') return null;
        const dx = point.x - lastPx;
        const dy = point.y - lastPy;
        lastPx = point.x;
        lastPy = point.y;
        gameState.rawSpeedAccum += Math.hypot(dx, dy * 0.5);
        gameState.knifeOffsetX = Math.max(-1, Math.min(1, (point.x - app.W * 0.5) / 220));
        return null;
      }

      if (type === 'pointerup' || type === 'pointercancel') {
        dragging = false;
        pointerId = null;
      }
      return null;
    },
    render(ctx) {
      if (!app) return;
      drawKitchenBackground(ctx, app);
      app.applyDesignTransform(ctx);

      ctx.save();
      if (gameState.shakeTimer > 0) {
        const mag = gameState.shakeTimer * 44;
        ctx.translate((Math.random() - 0.5) * mag, (Math.random() - 0.5) * mag);
      }

      const safe = app.safe;
      const cx = app.W * 0.50;
      const cy = app.H * 0.51;
      const r = 215;
      const tableY = app.H * 0.74;

      drawTabletopPeelPiles(ctx, app.W, app.H);
      drawActiveFruitAndPeel(ctx, cx, cy, r, tableY);
      drawParticlesAndPopups(ctx, app.font);
      ctx.restore();

      // Top HUD Strip (Length + Completed Apples)
      const hudTop = Math.max(safe.top + 14, 110);
      const band = app.centeredBand(hudTop, hudTop + 162);
      const totalW = Math.min(620, band.width - 12);
      const leftW = Math.round(totalW * 0.62);
      const rightW = totalW - leftW - 14;
      const leftX = band.cx - totalW * 0.5;
      const rightX = leftX + leftW + 14;

      // Left Length Card
      drawRoundRect(ctx, leftX, hudTop, leftW, 154, 24);
      ctx.fillStyle = 'rgba(255, 251, 243, 0.90)';
      ctx.fill();
      drawLabel(ctx, app, '不断皮长度', leftX + 24, hudTop + 30, { maxWidth: leftW - 48, fontSize: 22, weight: 'bold', color: '#9a3412', align: 'left', fontFamily: app.font });
      drawLabel(ctx, app, gameState.lengthCm.toFixed(1) + ' cm', leftX + 24, hudTop + 82, { maxWidth: leftW - 40, fontSize: 46, weight: '900', color: '#dc2626', align: 'left', fontFamily: app.font });
      drawLabel(ctx, app, getComparison(gameState.lengthCm), leftX + 24, hudTop + 128, { maxWidth: leftW - 40, fontSize: 20, weight: 'bold', color: '#7c2d12', align: 'left', fontFamily: app.font });

      // Right Apples Card
      const bestCm = (Math.max(app.store.best, Math.round(gameState.lengthCm * 10)) / 10).toFixed(1);
      drawRoundRect(ctx, rightX, hudTop, rightW, 154, 24);
      ctx.fillStyle = 'rgba(255, 251, 243, 0.90)';
      ctx.fill();
      drawLabel(ctx, app, '完整削完', rightX + 20, hudTop + 30, { maxWidth: rightW - 32, fontSize: 22, weight: 'bold', color: '#9a3412', align: 'left', fontFamily: app.font });
      drawLabel(ctx, app, gameState.applesDone + ' 颗', rightX + 20, hudTop + 82, { maxWidth: rightW - 32, fontSize: 42, weight: '900', color: '#15803d', align: 'left', fontFamily: app.font });
      drawLabel(ctx, app, '最高 ' + bestCm + ' cm', rightX + 20, hudTop + 128, { maxWidth: rightW - 32, fontSize: 19, weight: 'bold', color: '#7c2d12', align: 'left', fontFamily: app.font });

      // 4 Fruit Selector Chips
      for (let i = 0; i < fruitBtns.length; i++) {
        const fb = fruitBtns[i];
        const active = gameState.fruitKey === fb.key;
        const bw = fb.right - fb.left;
        const bh = fb.bottom - fb.top;
        drawRoundRect(ctx, fb.left, fb.top, bw, bh, 24);
        ctx.fillStyle = active ? '#dc2626' : 'rgba(45, 22, 10, 0.62)';
        ctx.fill();
        ctx.lineWidth = 3;
        ctx.strokeStyle = active ? '#fef08a' : 'rgba(255, 245, 225, 0.40)';
        ctx.stroke();
        drawLabel(ctx, app, FRUITS[fb.key].chip, fb.left + bw * 0.5, fb.top + bh * 0.5, {
          maxWidth: bw - 16,
          fontSize: 24,
          weight: 'bold',
          color: '#fffbeb',
          fontFamily: app.font,
        });
      }

      // Toast Banner
      if (gameState.toastTimer > 0 && gameState.toastText) {
        const ty = hudTop + 286;
        const tb = app.centeredBand(ty, ty + 62);
        const tw = Math.min(540, tb.width - 24);
        drawRoundRect(ctx, tb.cx - tw * 0.5, ty, tw, 58, 29);
        ctx.fillStyle = 'rgba(42, 18, 6, 0.86)';
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = 'rgba(254, 240, 138, 0.6)';
        ctx.stroke();
        drawLabel(ctx, app, gameState.toastText, tb.cx, ty + 29, { maxWidth: tw - 32, fontSize: 24, weight: 'bold', color: '#fef08a', fontFamily: app.font });
      }

      // Bottom Speed Meter Panel
      const meterY = (resetBtn ? resetBtn.top : app.H - 130) - 122;
      const mb = app.centeredBand(meterY, meterY + 106);
      const mw = Math.min(620, mb.width - 12);
      const mx = mb.cx - mw * 0.5;
      drawRoundRect(ctx, mx, meterY, mw, 104, 24);
      ctx.fillStyle = 'rgba(45, 22, 10, 0.78)';
      ctx.fill();
      drawLabel(ctx, app, '滑刀速度（绿区丝滑）', mx + 24, meterY + 30, { maxWidth: mw * 0.55, fontSize: 22, weight: 'bold', color: '#fffbeb', align: 'left', fontFamily: app.font });
      const stLabel = gameState.phase === 'ready'
        ? '手指左右滑动开削'
        : (gameState.glideSpeed > 0.82 ? '太快了！快放慢！' : (gameState.glideSpeed >= 0.24 && gameState.glideSpeed <= 0.70 ? '完美匀速 · 极度丝滑' : '保持滑动节奏'));
      drawLabel(ctx, app, stLabel, mx + mw - 24, meterY + 30, { maxWidth: mw * 0.46, fontSize: 22, weight: 'bold', color: gameState.glideSpeed > 0.82 ? '#fca5a5' : '#86efac', align: 'right', fontFamily: app.font });

      const barX = mx + 24;
      const barY = meterY + 58;
      const barW = mw - 48;
      const barH = 26;
      const barGrad = ctx.createLinearGradient(barX, 0, barX + barW, 0);
      barGrad.addColorStop(0, '#38bdf8');
      barGrad.addColorStop(0.24, '#22c55e');
      barGrad.addColorStop(0.70, '#22c55e');
      barGrad.addColorStop(0.84, '#f59e0b');
      barGrad.addColorStop(1, '#ef4444');
      drawRoundRect(ctx, barX, barY, barW, barH, 13);
      ctx.fillStyle = barGrad;
      ctx.fill();

      // Sweet zone outline
      drawRoundRect(ctx, barX + barW * 0.24, barY - 2, barW * 0.46, barH + 4, 14);
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 3;
      ctx.stroke();

      // Speed dot
      const dotX = barX + Math.max(0.03, Math.min(0.97, gameState.glideSpeed)) * barW;
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(dotX, barY + barH * 0.5, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = 4;
      ctx.strokeStyle = '#7c2d12';
      ctx.stroke();

      // Bottom Reset & Sound Buttons
      if (soundBtn) {
        const sw = soundBtn.right - soundBtn.left;
        const sh = soundBtn.bottom - soundBtn.top;
        drawRoundRect(ctx, soundBtn.left, soundBtn.top, sw, sh, 24);
        ctx.fillStyle = 'rgba(45, 22, 10, 0.72)';
        ctx.fill();
        ctx.lineWidth = 2.5;
        ctx.strokeStyle = 'rgba(255, 245, 225, 0.45)';
        ctx.stroke();
        drawLabel(ctx, app, gameState.muted ? '静音' : '音效', soundBtn.left + sw * 0.5, soundBtn.top + sh * 0.5, { maxWidth: sw - 16, fontSize: 24, weight: 'bold', color: '#fffbeb', fontFamily: app.font });
      }
      if (resetBtn) {
        const rw = resetBtn.right - resetBtn.left;
        const rh = resetBtn.bottom - resetBtn.top;
        drawRoundRect(ctx, resetBtn.left, resetBtn.top, rw, rh, 24);
        ctx.fillStyle = '#d97706';
        ctx.fill();
        ctx.lineWidth = 3;
        ctx.strokeStyle = '#fef08a';
        ctx.stroke();
        drawLabel(ctx, app, '重新削', resetBtn.left + rw * 0.5, resetBtn.top + rh * 0.5, { maxWidth: rw - 20, fontSize: 26, weight: '900', color: '#fffbeb', fontFamily: app.font });
      }

      // Settlement Overlay on Snap
      if (gameState.phase === 'snapped') {
        ctx.fillStyle = 'rgba(24, 10, 4, 0.62)';
        ctx.fillRect(0, 0, app.W, app.H);
        const cardW = 560;
        const cardH = 540;
        const cardX = (app.W - cardW) * 0.5;
        const cardY = app.H * 0.30;
        drawRoundRect(ctx, cardX, cardY, cardW, cardH, 36);
        ctx.fillStyle = '#fffbeb';
        ctx.fill();
        ctx.lineWidth = 5;
        ctx.strokeStyle = '#f59e0b';
        ctx.stroke();

        drawLabel(ctx, app, '咔嚓！果皮断了', app.W * 0.5, cardY + 64, { maxWidth: cardW - 60, fontSize: 34, weight: '900', color: '#9a3412', fontFamily: app.font });
        drawLabel(ctx, app, gameState.lengthCm.toFixed(1) + ' cm', app.W * 0.5, cardY + 150, { maxWidth: cardW - 60, fontSize: 72, weight: '900', color: '#dc2626', fontFamily: app.font });
        drawLabel(ctx, app, getComparison(gameState.lengthCm), app.W * 0.5, cardY + 220, { maxWidth: cardW - 60, fontSize: 28, weight: 'bold', color: '#15803d', fontFamily: app.font });
        drawLabel(ctx, app, `完整削完 ${gameState.applesDone} 颗 · 历史最高 ${bestCm} cm`, app.W * 0.5, cardY + 286, { maxWidth: cardW - 60, fontSize: 25, weight: 'bold', color: '#7c2d12', fontFamily: app.font });
        drawLabel(ctx, app, gameState.snapReason || '再接再厉！', app.W * 0.5, cardY + 340, { maxWidth: cardW - 60, fontSize: 24, weight: 'bold', color: '#b45309', fontFamily: app.font });

        if (playAgainBtn) {
          const pw = playAgainBtn.right - playAgainBtn.left;
          const ph = playAgainBtn.bottom - playAgainBtn.top;
          drawRoundRect(ctx, playAgainBtn.left, playAgainBtn.top, pw, ph, 26);
          ctx.fillStyle = '#dc2626';
          ctx.fill();
          drawLabel(ctx, app, '再削一颗', playAgainBtn.left + pw * 0.5, playAgainBtn.top + ph * 0.5, { maxWidth: pw - 32, fontSize: 32, weight: '900', color: '#fffbeb', fontFamily: app.font });
        }
      }
    },
  };
}
