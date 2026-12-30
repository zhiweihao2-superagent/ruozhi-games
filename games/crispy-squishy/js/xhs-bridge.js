// ───────────────────────── 小红书小工具 SDK 桥接（零权限版：评论/关注/赞赏解锁限定捏捏） ─────────────────────────
// 支持：安全区顶部适配、常亮与关闭挽留、原生震动、评论解锁单款、关注/赞赏解锁全部 5 款限定、每日首次关注引导卡（含切出返回识别）

const TOTAL_CRUSHED_KEY = 'crispy_squishy_total_crushed_v1';
const UNLOCKED_KEY = 'crispy_squishy_unlocked_v1';
const WELCOME_FOLLOW_DAY_KEY = 'crispy_squishy_welcome_follow_day';

export const BONUS_TOY_IDS = ['pineapple', 'peach', 'dubai_choc', 'guava', 'catpaw'];

function getMiniTool() {
  return (typeof window !== 'undefined' && window.xhs && window.xhs.miniTool) ? window.xhs.miniTool : null;
}

function applyWindowInfoRects(info) {
  if (!info) return false;
  const safeTop = (info.safeArea && typeof info.safeArea.top === 'number')
    ? info.safeArea.top
    : (typeof info.statusBarHeight === 'number' ? info.statusBarHeight : 0);
  const menuButtons = info.menuButtons || {};
  const capsule = menuButtons.capsule;
  const isVisibleRect = (rect) =>
    rect && typeof rect.width === 'number' && rect.width > 0 &&
    typeof rect.height === 'number' && rect.height > 0 &&
    typeof rect.bottom === 'number';
  const buttonRects = isVisibleRect(capsule)
    ? [capsule]
    : [menuButtons.back, menuButtons.me, menuButtons.share].filter(isVisibleRect);

  let contentTop = safeTop;
  for (let i = 0; i < buttonRects.length; i++) {
    if (buttonRects[i].bottom > contentTop) contentTop = buttonRects[i].bottom;
  }
  if (contentTop <= 0) return false;
  const topPad = Math.max(12, Math.ceil(contentTop + 6));
  document.documentElement.style.setProperty('--xhs-safe-top', topPad + 'px');
  return true;
}

function applySafeTop() {
  const xhsObj = typeof window !== 'undefined' ? window.xhs : null;
  if (!xhsObj) {
    document.documentElement.style.setProperty('--xhs-safe-top', '12px');
    return;
  }
  const syncInfo = xhsObj.launchOptions && xhsObj.launchOptions.miniToolEnv && xhsObj.launchOptions.miniToolEnv.windowInfo;
  if (!applyWindowInfoRects(syncInfo)) {
    document.documentElement.style.setProperty('--xhs-safe-top', '44px');
  }
  const mt = getMiniTool();
  if (mt && typeof mt.getWindowInfo === 'function') {
    try {
      const p = mt.getWindowInfo();
      if (p && typeof p.then === 'function') {
        p.then((info) => { applyWindowInfoRects(info); }).catch(() => {});
      } else if (p) {
        applyWindowInfoRects(p);
      }
    } catch (_) {}
  }
}

function initMiniToolEnv() {
  const mt = getMiniTool();
  if (!mt) return;
  if (typeof mt.setKeepScreenOn === 'function') {
    try {
      const r1 = mt.setKeepScreenOn({ keepScreenOn: true });
      if (r1 && typeof r1.catch === 'function') r1.catch(() => {});
    } catch (_) {}
  }
  if (typeof mt.setCloseRetentionEnabled === 'function') {
    try {
      const r2 = mt.setCloseRetentionEnabled({ enabled: true });
      if (r2 && typeof r2.catch === 'function') r2.catch(() => {});
    } catch (_) {}
  }
}

export function createXhsBridge({ showToast, getStats, isVibeEnabled, onUnlocked }) {
  applySafeTop();
  initMiniToolEnv();
  window.addEventListener('resize', applySafeTop);

  let totalCrushed = 0;
  try { totalCrushed = Math.max(0, parseInt(localStorage.getItem(TOTAL_CRUSHED_KEY) || '0', 10) || 0); } catch (_) {}

  const unlockedSet = new Set((() => {
    try { return JSON.parse(localStorage.getItem(UNLOCKED_KEY) || '[]'); } catch { return []; }
  })());

  function saveUnlocked() {
    try { localStorage.setItem(UNLOCKED_KEY, JSON.stringify([...unlockedSet])); } catch (_) {}
  }

  function isUnlocked(id) {
    if (!BONUS_TOY_IDS.includes(id)) return true;
    return unlockedSet.has(id);
  }

  function unlockToy(id, reasonText) {
    if (!id) return;
    unlockedSet.add(id);
    saveUnlocked();
    closeUnlockModal();
    closeFollowModal();
    if (reasonText) showToast(reasonText, 2400);
    if (onUnlocked) onUnlocked(id);
  }

  function unlockAllBonus(reasonText) {
    for (const id of BONUS_TOY_IDS) unlockedSet.add(id);
    saveUnlocked();
    const targetId = pendingUnlockMeta ? pendingUnlockMeta.id : null;
    closeUnlockModal();
    closeFollowModal();
    if (reasonText) showToast(reasonText, 2600);
    if (onUnlocked) onUnlocked(targetId);
  }

  function hapticShort() {
    if (isVibeEnabled && !isVibeEnabled()) return;
    try {
      const mt = getMiniTool();
      if (mt && typeof mt.vibrateShort === 'function') {
        const r = mt.vibrateShort({ type: 'light' });
        if (r && typeof r.catch === 'function') r.catch(() => {});
      } else if (navigator && navigator.vibrate) {
        navigator.vibrate(8);
      }
    } catch (_) {}
  }

  function hapticSnap() {
    if (isVibeEnabled && !isVibeEnabled()) return;
    try {
      const mt = getMiniTool();
      if (mt && typeof mt.vibrateLong === 'function') {
        const r = mt.vibrateLong({});
        if (r && typeof r.catch === 'function') r.catch(() => {});
      } else if (navigator && navigator.vibrate) {
        navigator.vibrate([35, 25, 50]);
      }
    } catch (_) {}
  }

  function onToyCrushed() {
    totalCrushed++;
    try { localStorage.setItem(TOTAL_CRUSHED_KEY, String(totalCrushed)); } catch (_) {}
    hapticSnap();
  }

  const followModal = document.getElementById('xhsFollowModal');
  const followUnlockRow = document.getElementById('xhsFollowUnlockRow');
  const unlockModal = document.getElementById('xhsUnlockModal');
  const unlockTitleEl = document.getElementById('xhsUnlockTitle');
  const unlockDescEl = document.getElementById('xhsUnlockDesc');

  let pendingUnlockMeta = null;
  let followBlurAt = 0;
  let followForUnlock = false;

  function openUnlockModal(meta) {
    pendingUnlockMeta = meta;
    if (followModal) followModal.classList.remove('open');
    document.getElementById('catalogModal')?.classList.remove('open');
    if (unlockTitleEl) unlockTitleEl.textContent = `解锁「${meta.name}」`;
    if (unlockDescEl) unlockDescEl.textContent = meta.desc || '2026 热点限定脆皮捏捏';
    if (unlockModal) unlockModal.classList.add('open');
  }

  function closeUnlockModal() {
    if (unlockModal) unlockModal.classList.remove('open');
  }

  function openFollowModal(forUnlock = false) {
    followForUnlock = Boolean(forUnlock);
    followBlurAt = 0;
    if (unlockModal) unlockModal.classList.remove('open');
    document.getElementById('catalogModal')?.classList.remove('open');
    if (followUnlockRow) followUnlockRow.style.display = followForUnlock ? 'block' : 'none';
    if (followModal) followModal.classList.add('open');
  }

  function closeFollowModal() {
    followBlurAt = 0;
    followForUnlock = false;
    if (followModal) followModal.classList.remove('open');
  }

  function triggerRewardAuthor(forUnlock = false) {
    const mt = getMiniTool();
    if (mt && typeof mt.rewardAuthor === 'function') {
      try {
        const ret = mt.rewardAuthor();
        if (ret && typeof ret.then === 'function') {
          ret.then(() => {
            if (forUnlock) unlockAllBonus('❤️ 感谢赞赏！已解锁全部 5 款限定脆皮捏捏');
            else showToast('❤️ 感谢赞赏支持，祝你天天好心情！', 2400);
          }).catch(() => {
            showToast('❤️ 谢谢你的喜欢~', 1800);
          });
        } else if (forUnlock) {
          unlockAllBonus('❤️ 感谢赞赏！已解锁全部 5 款限定脆皮捏捏');
        }
        return;
      } catch (_) {
        showToast('❤️ 赞赏面板暂未调起，请稍后再试', 2000);
        return;
      }
    }
    if (forUnlock) {
      showToast('❤️ 请在小红书 App 内打开即可赞赏解锁~', 2200);
    } else {
      showToast('❤️ 请在小红书 App 小工具内打开即可赞赏作者~', 2200);
    }
  }

  function triggerCommentShare(unlockMeta = null) {
    const st = getStats ? getStats() : { toyName: '流心咸鸭蛋', collected: 0, totalToys: 10 };
    const text = unlockMeta
      ? `刚在【脆皮捏捏】把「${st.toyName}」捏碎了，咔嚓声超解压！来解锁「${unlockMeta.name}」试试 ✨`
      : `我在【脆皮捏捏】捏碎了 ${Math.max(1, totalCrushed)} 颗脆皮（已收集 ${st.collected}/${st.totalToys} 款，刚捏完「${st.toyName}」）咔嚓超解压！你们最爱捏哪一款？🥚✨`;
    const mt = getMiniTool();
    if (mt && typeof mt.interactionOpenApi === 'function') {
      try {
        Promise.resolve(mt.interactionOpenApi({
          payload: {
            action: 'post_comment',
            content: text
          },
          saveToAlbum: false
        })).then(() => {
          if (unlockMeta) {
            unlockToy(unlockMeta.id, `🎉 已解锁「${unlockMeta.name}」，快去捏碎它吧！`);
          } else {
            showToast('💬 已拉起评论并填入文案，去晒图鉴吧！', 2200);
          }
        }).catch(() => {
          showToast('💬 评论框未打开，请再试一次', 2000);
        });
        return;
      } catch (_) {}
    }
    // 非小红书浏览器预览兜底：复制文案，方便网页测试解锁流程
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    if (unlockMeta) {
      unlockToy(unlockMeta.id, `💬 文案已复制，已为你解锁「${unlockMeta.name}」！（小红书内会自动拉起评论框）`);
    } else {
      showToast('💬 战绩文案已复制，请在小红书评论区粘贴！', 2200);
    }
  }

  function handleFollowLeave() {
    if (followModal && followModal.classList.contains('open') && !followBlurAt) {
      followBlurAt = Date.now();
    }
  }
  function handleFollowReturn() {
    if (!followModal || !followModal.classList.contains('open') || !followBlurAt) return;
    const awayMs = Date.now() - followBlurAt;
    followBlurAt = 0;
    if (awayMs < 280) return;
    if (followForUnlock) {
      unlockAllBonus('🎉 感谢关注！已为你解锁全部 5 款限定脆皮捏捏');
    } else {
      closeFollowModal();
      showToast('❤️ 感谢支持！祝你颗颗捏得超解压~', 2400);
    }
  }
  window.addEventListener('blur', handleFollowLeave);
  window.addEventListener('focus', handleFollowReturn);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) handleFollowLeave();
    else handleFollowReturn();
  });

  // 顶部互动条按钮
  document.getElementById('btnXhsReward')?.addEventListener('click', () => triggerRewardAuthor(false));
  document.getElementById('btnXhsComment')?.addEventListener('click', () => triggerCommentShare(null));
  document.getElementById('btnXhsFollow')?.addEventListener('click', () => openFollowModal(false));

  // 关注弹窗按钮
  document.getElementById('btnXhsFollowClose')?.addEventListener('click', closeFollowModal);
  document.getElementById('btnXhsFollowUnlock')?.addEventListener('click', () => {
    unlockAllBonus('🎉 感谢关注！已解锁全部 5 款限定脆皮捏捏');
  });
  followModal?.addEventListener('click', (e) => { if (e.target === followModal) closeFollowModal(); });

  // 限定解锁弹窗按钮
  document.getElementById('btnXhsUnlockComment')?.addEventListener('click', () => {
    if (pendingUnlockMeta) triggerCommentShare(pendingUnlockMeta);
  });
  document.getElementById('btnXhsUnlockFollow')?.addEventListener('click', () => {
    openFollowModal(true);
  });
  document.getElementById('btnXhsUnlockReward')?.addEventListener('click', () => {
    triggerRewardAuthor(true);
  });
  document.getElementById('btnXhsUnlockClose')?.addEventListener('click', closeUnlockModal);
  unlockModal?.addEventListener('click', (e) => { if (e.target === unlockModal) closeUnlockModal(); });

  // 每日首次打开轻柔弹出关注作者引导卡（随时可一键关闭）
  (function scheduleFirstOpenFollowCard() {
    const d = new Date();
    const todayKey = d.getFullYear() + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0');
    let seenDay = '';
    try { seenDay = localStorage.getItem(WELCOME_FOLLOW_DAY_KEY) || ''; } catch (_) {}
    if (seenDay === todayKey) return;
    try { localStorage.setItem(WELCOME_FOLLOW_DAY_KEY, todayKey); } catch (_) {}
    setTimeout(() => {
      if ((!unlockModal || !unlockModal.classList.contains('open')) &&
          !document.getElementById('catalogModal')?.classList.contains('open')) {
        openFollowModal(false);
      }
    }, 550);
  })();

  return {
    isUnlocked,
    openUnlockModal,
    openFollowModal,
    onToyCrushed,
    hapticShort,
    hapticSnap,
    triggerRewardAuthor,
    triggerCommentShare,
    get totalCrushed() { return totalCrushed; },
  };
}
