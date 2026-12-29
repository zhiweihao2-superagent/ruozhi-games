// Douyin Xiaozhan Feed Scene (Single-tap only, zero popups/drag, themed custom detail entry button)
import {
  FRUITS,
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
  spawnConfetti,
  spawnJuice,
  stepCommonParticles,
} from '../peel-core.js';

export function createScene() {
  let app = null;
  let detailBtn = null;
  let pressed = false;
  let pressedDetail = false;
  let downPoint = null;
  let spinBoost = 0;

  function computeLayout() {
    if (!app) return;
    const safe = app.safe;
    const prefY = Math.min(safe.bottom - 72, app.H * 0.80);
    const placed = app.placeCenteredHitbox({
      width: 440,
      height: 96,
      preferredY: prefY,
      minWidth: 240,
      minHeight: 88,
    });
    detailBtn = placed
      ? { left: placed.x, top: placed.y, right: placed.x + placed.width, bottom: placed.y + placed.height }
      : null;
  }

  function inRect(pt, rect) {
    return Boolean(rect && pt.x >= rect.left && pt.x <= rect.right && pt.y >= rect.top && pt.y <= rect.bottom);
  }

  function performTapPeel(pt) {
    const cx = app.W * 0.5;
    const cy = app.H * 0.51;
    const fruit = FRUITS[gameState.fruitKey] || FRUITS.red;

    gameState.phase = 'peeling';
    gameState.lengthCm += 6.5;
    gameState.appleProgress += 0.14;
    spinBoost = 1.6;
    app.store.recordBest(Math.round(gameState.lengthCm * 10));
    app.vibrate();
    playSfx('peel');
    spawnJuice(cx + 68, cy - 20 + gameState.appleProgress * 120, fruit.juice, 5);
    addPopup(pt.x, pt.y - 36, '+6.5 cm 丝滑一刀！', '#15803d');

    if (gameState.appleProgress >= 1.0) {
      archiveCompletedFruit();
      app.store.recordBest(Math.round(gameState.lengthCm * 10));
      spawnConfetti(cx, cy);
      playSfx('milestone');
      addPopup(cx, cy - 110, '整颗不断皮！+12 cm', '#dc2626');
    }
  }

  return {
    mount(hostApp) {
      app = hostApp;
      bindInvalidate(() => app.invalidate());
      if (gameState.phase === 'snapped') {
        gameState.phase = 'ready';
        gameState.snapFallY = 0;
        gameState.snapAngle = 0;
      }
      computeLayout();
    },
    unmount() {
      pressed = false;
      pressedDetail = false;
      downPoint = null;
    },
    cancelPress() {
      pressed = false;
      pressedDetail = false;
      downPoint = null;
    },
    onLayout() {
      computeLayout();
    },
    update(dt) {
      stepCommonParticles(dt);
      const rotSpeed = 0.08 + spinBoost * 0.72;
      gameState.rotPhase = (gameState.rotPhase + rotSpeed * dt) % 1;
      spinBoost = Math.max(0, spinBoost - dt * 2.8);
      gameState.glideSpeed = spinBoost * 0.35;
      return true;
    },
    onPointer(type, point) {
      if (type === 'pointerdown') {
        if (detailBtn && inRect(point, detailBtn)) {
          pressedDetail = true;
          downPoint = point;
          return null;
        }
        if (app.isPointInteractive(point)) {
          pressed = true;
          downPoint = point;
        }
        return null;
      }
      if (type === 'pointerup') {
        if (pressedDetail) {
          pressedDetail = false;
          const hit = detailBtn && inRect(point, detailBtn);
          downPoint = null;
          if (hit) {
            app.vibrate();
            return 'enter-detail';
          }
          return null;
        }
        if (pressed) {
          pressed = false;
          const dist = downPoint ? Math.hypot(point.x - downPoint.x, point.y - downPoint.y) : 0;
          downPoint = null;
          if (dist < 48 && app.isPointInteractive(point)) {
            performTapPeel(point);
          }
        }
        return null;
      }
      if (type === 'pointercancel') {
        pressed = false;
        pressedDetail = false;
        downPoint = null;
      }
      return null;
    },
    render(ctx) {
      if (!app) return;
      drawKitchenBackground(ctx, app);
      app.applyDesignTransform(ctx);

      const safe = app.safe;
      const cx = app.W * 0.50;
      const cy = app.H * 0.51;
      const r = 220;
      const tableY = app.H * 0.76;

      drawTabletopPeelPiles(ctx, app.W, app.H);
      drawActiveFruitAndPeel(ctx, cx, cy, r, tableY);
      drawParticlesAndPopups(ctx, app.font);

      // Top HUD Banner (centered inside symmetric safe band)
      const hudTop = Math.max(safe.top + 18, 120);
      const band = app.centeredBand(hudTop, hudTop + 170);
      const bw = Math.min(580, Math.max(300, band.width - 16));
      const bx = band.cx - bw * 0.5;

      ctx.save();
      drawRoundRect(ctx, bx, hudTop, bw, 156, 26);
      ctx.fillStyle = 'rgba(255, 251, 243, 0.90)';
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = 'rgba(180, 83, 9, 0.25)';
      ctx.stroke();

      drawLabel(ctx, app, '削苹果不断皮', band.cx, hudTop + 34, {
        maxWidth: bw - 40,
        fontSize: 30,
        weight: 'bold',
        color: '#7c2d12',
      });
      const lenStr = gameState.lengthCm.toFixed(1) + ' cm';
      drawLabel(ctx, app, lenStr, band.cx, hudTop + 86, {
        maxWidth: bw - 40,
        fontSize: 48,
        weight: '900',
        color: '#dc2626',
      });
      const bestCm = (Math.max(app.store.best, Math.round(gameState.lengthCm * 10)) / 10).toFixed(1);
      const subText = gameState.lengthCm > 0
        ? `${getComparison(gameState.lengthCm)} · 最高 ${bestCm} cm`
        : `轻点苹果削一刀 · 最高 ${bestCm} cm`;
      drawLabel(ctx, app, subText, band.cx, hudTop + 130, {
        maxWidth: bw - 36,
        fontSize: 22,
        weight: 'bold',
        color: '#9a3412',
      });
      ctx.restore();

      // Themed Custom Detail Entry Button (safe-area centered, single tap)
      if (detailBtn) {
        ctx.save();
        const scale = pressedDetail ? 0.96 : 1.0;
        const bcx = (detailBtn.left + detailBtn.right) * 0.5;
        const bcy = (detailBtn.top + detailBtn.bottom) * 0.5;
        const dw = detailBtn.right - detailBtn.left;
        const dh = detailBtn.bottom - detailBtn.top;
        ctx.translate(bcx, bcy);
        ctx.scale(scale, scale);

        const grad = ctx.createLinearGradient(0, -dh * 0.5, 0, dh * 0.5);
        grad.addColorStop(0, '#ef4444');
        grad.addColorStop(1, '#b91c1c');
        drawRoundRect(ctx, -dw * 0.5, -dh * 0.5, dw, dh, 28);
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.lineWidth = 4;
        ctx.strokeStyle = '#fef08a';
        ctx.stroke();

        drawLabel(ctx, app, '进入完整削皮挑战', 0, 0, {
          maxWidth: dw - 36,
          fontSize: 32,
          weight: '900',
          color: '#fffbeb',
        });
        ctx.restore();
      }
    },
  };
}
