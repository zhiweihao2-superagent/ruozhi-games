// ───────────────────────── 脆皮捏捏 Pro · B站 Toy 适配桥接 ─────────────────────────
// 免费基础（4款）：boiledegg, tanghulu, mochi, goldbar
// 关注 UP 主解锁（2款 + 隐藏手感）：sweetpotato, pineapple +「-18°C 极脆冰冻模式」
// 一键三连解锁（4款顶流限定）：peach, dubai_choc, guava, catpaw

export const FOLLOW_TOY_IDS = ['sweetpotato', 'pineapple'];
export const TRIPLE_TOY_IDS = ['peach', 'dubai_choc', 'guava', 'catpaw'];

const TOTAL_CRUSHED_KEY = 'crispy_squishy_bili_crushed_v1';

export function createBiliBridge({ showToast, isVibeEnabled, onStateChanged, onToggleIce }) {
  const sdk = typeof window !== 'undefined' ? window.BiliToyBridge : null;

  let totalCrushed = 0;
  try { totalCrushed = Math.max(0, parseInt(localStorage.getItem(TOTAL_CRUSHED_KEY) || '0', 10) || 0); } catch (_) {}

  let isFollowed = sdk ? sdk.getCachedFollow() : false;
  let isTripled = sdk ? sdk.getCachedTriple() : false;
  let iceModeOn = false;
  let pendingMeta = null;
  let pendingType = null; // 'follow' | 'triple' | 'ice'

  const followModal = document.getElementById('biliFollowModal');
  const followTitleEl = document.getElementById('biliFollowTitle');
  const followDescEl = document.getElementById('biliFollowDesc');
  const followStatusEl = document.getElementById('biliFollowStatus');

  const tripleModal = document.getElementById('biliTripleModal');
  const tripleTitleEl = document.getElementById('biliTripleTitle');
  const tripleDescEl = document.getElementById('biliTripleDesc');
  const tripleStatusEl = document.getElementById('biliTripleStatus');

  const btnBarFollow = document.getElementById('btnBiliFollow');
  const btnBarTriple = document.getElementById('btnBiliTriple');
  const btnBarIce = document.getElementById('btnBiliIce');

  function getUnlockRequirement(id) {
    if (FOLLOW_TOY_IDS.includes(id)) return 'follow';
    if (TRIPLE_TOY_IDS.includes(id)) return 'triple';
    return 'free';
  }

  function isUnlocked(id) {
    const req = getUnlockRequirement(id);
    if (req === 'free') return true;
    if (req === 'follow') return isFollowed || isTripled;
    if (req === 'triple') return isTripled;
    return true;
  }

  function updateTopBar() {
    if (btnBarFollow) {
      btnBarFollow.textContent = isFollowed ? '✓ 已关注UP' : '🔔 关注解锁';
      btnBarFollow.classList.toggle('bili-done', isFollowed);
    }
    if (btnBarTriple) {
      btnBarTriple.textContent = isTripled ? '✓ 三连全解锁' : '👍 三连限定';
      btnBarTriple.classList.toggle('bili-done', isTripled);
    }
    if (btnBarIce) {
      if (!isFollowed && !isTripled) {
        btnBarIce.textContent = '❄️ 极脆🔒';
        btnBarIce.classList.remove('bili-ice-on');
      } else {
        btnBarIce.textContent = iceModeOn ? '❄️ -18°C 极脆' : '🌡️ 切换极脆';
        btnBarIce.classList.toggle('bili-ice-on', iceModeOn);
      }
    }
  }

  function closeAllModals() {
    followModal?.classList.remove('open');
    tripleModal?.classList.remove('open');
    pendingType = null;
  }

  function openFollowModal(meta = null, forIce = false) {
    pendingMeta = meta;
    pendingType = forIce ? 'ice' : 'follow';
    tripleModal?.classList.remove('open');
    document.getElementById('catalogModal')?.classList.remove('open');
    const cfg = sdk ? sdk.getConfig() : { authorName: '田园猫小八' };
    if (followTitleEl) {
      followTitleEl.textContent = forIce
        ? '解锁「-18°C 极脆冰冻模式」'
        : (meta ? `关注解锁「${meta.name}」` : `关注 UP 主 @${cfg.authorName}`);
    }
    if (followDescEl) {
      followDescEl.textContent = forIce
        ? '关注 UP 主后立刻解锁极脆冰冻手感（脆壳更硬、咔嚓声更清脆），同时解锁「烤红薯」「菠萝包」2 款脆皮！'
        : '关注 UP 主即可免费解锁「焦糖烤红薯」「酥皮菠萝包」+ 隐藏「-18°C 极脆冰冻模式」！';
    }
    if (followStatusEl) followStatusEl.textContent = '';
    followModal?.classList.add('open');
  }

  function openTripleModal(meta = null) {
    pendingMeta = meta;
    pendingType = 'triple';
    followModal?.classList.remove('open');
    document.getElementById('catalogModal')?.classList.remove('open');
    if (tripleTitleEl) {
      tripleTitleEl.textContent = meta
        ? `一键三连解锁「${meta.name}」`
        : '一键三连 · 解锁 4 款顶流限定';
    }
    if (tripleDescEl) {
      tripleDescEl.textContent = '给配套视频「点赞 + 投币 + 收藏」一键三连，立刻永久解锁「爆浆水蜜桃」「脆皮迪拜黑巧」「爆浆红心芭乐」「脆皮粉嫩猫爪」全部顶流款！';
    }
    if (tripleStatusEl) tripleStatusEl.textContent = '';
    tripleModal?.classList.add('open');
  }

  function openUnlockModal(meta) {
    const req = getUnlockRequirement(meta.id);
    if (req === 'follow') openFollowModal(meta, false);
    else openTripleModal(meta);
  }

  async function verifyFollow(silent = false) {
    if (!sdk) return false;
    if (!silent && followStatusEl) followStatusEl.textContent = '正在验证关注状态…';
    const res = await sdk.checkFollow();
    if (res.isFollowing) {
      const wasFollowed = isFollowed;
      isFollowed = true;
      updateTopBar();
      const targetMeta = pendingMeta;
      const wasIce = pendingType === 'ice';
      if (!silent) {
        closeAllModals();
        if (wasIce) {
          iceModeOn = true;
          updateTopBar();
          if (onToggleIce) onToggleIce(true);
          showToast('❄️ 感谢关注！已开启 -18°C 极脆模式并解锁 2 款限定脆皮！', 2800);
        } else {
          showToast('🔔 感谢关注 UP 主！已解锁「烤红薯」「菠萝包」+ 极脆冰冻模式！', 2800);
        }
      }
      if (!wasFollowed || !silent) {
        if (onStateChanged) onStateChanged(targetMeta ? targetMeta.id : null);
      }
      return true;
    }
    if (!silent) {
      if (followStatusEl) followStatusEl.textContent = res.message || '尚未检测到关注，去点个关注再回来验证哦~';
      showToast(res.message || '尚未检测到关注哦~', 2200);
    }
    return false;
  }

  async function verifyTriple(silent = false) {
    if (!sdk) return false;
    if (!silent && tripleStatusEl) tripleStatusEl.textContent = '正在验证视频三连状态…';
    const res = await sdk.checkTriple();
    if (res.isTriple) {
      const wasTripled = isTripled;
      isTripled = true;
      updateTopBar();
      const targetMeta = pendingMeta;
      if (!silent) {
        closeAllModals();
        showToast('🎉 感谢一键三连！全部 4 款顶流限定脆皮已解锁，快开捏吧！', 2800);
      }
      if (!wasTripled || !silent) {
        if (onStateChanged) onStateChanged(targetMeta ? targetMeta.id : null);
      }
      return true;
    }
    if (!silent) {
      if (tripleStatusEl) tripleStatusEl.textContent = res.message || '尚未完成一键三连哦~';
      showToast(res.message || '尚未完成一键三连哦~', 2400);
    }
    return false;
  }

  function hapticShort() {
    if (isVibeEnabled && !isVibeEnabled()) return;
    try { navigator?.vibrate?.(8); } catch (_) {}
  }

  function hapticSnap() {
    if (isVibeEnabled && !isVibeEnabled()) return;
    try { navigator?.vibrate?.([35, 25, 50]); } catch (_) {}
  }

  function onToyCrushed() {
    totalCrushed++;
    try { localStorage.setItem(TOTAL_CRUSHED_KEY, String(totalCrushed)); } catch (_) {}
    hapticSnap();
  }

  // 顶部互动条事件
  btnBarFollow?.addEventListener('click', () => {
    if (isFollowed) {
      showToast('❤️ 已关注 UP 主，已解锁烤红薯、菠萝包与极脆模式！', 2200);
      return;
    }
    openFollowModal(null, false);
  });

  btnBarTriple?.addEventListener('click', () => {
    if (isTripled) {
      showToast('⭐ 已完成一键三连，全图鉴 10 款脆皮已全部解锁！', 2200);
      return;
    }
    openTripleModal(null);
  });

  btnBarIce?.addEventListener('click', () => {
    if (!isFollowed && !isTripled) {
      openFollowModal(null, true);
      return;
    }
    iceModeOn = !iceModeOn;
    updateTopBar();
    if (onToggleIce) onToggleIce(iceModeOn);
    showToast(iceModeOn ? '❄️ 已开启 -18°C 极脆冰冻模式，咔嚓更响！' : '🌡️ 已切回 22°C 常温脆皮手感', 1800);
  });

  // 关注弹窗按钮
  document.getElementById('btnBiliGoFollow')?.addEventListener('click', () => {
    sdk?.openAuthorSpace();
  });
  document.getElementById('btnBiliVerifyFollow')?.addEventListener('click', () => {
    verifyFollow(false);
  });
  document.getElementById('btnBiliFollowClose')?.addEventListener('click', closeAllModals);
  followModal?.addEventListener('click', (e) => { if (e.target === followModal) closeAllModals(); });

  // 三连弹窗按钮
  document.getElementById('btnBiliGoTriple')?.addEventListener('click', () => {
    sdk?.openVideoPage();
  });
  document.getElementById('btnBiliVerifyTriple')?.addEventListener('click', () => {
    verifyTriple(false);
  });
  document.getElementById('btnBiliTripleClose')?.addEventListener('click', closeAllModals);
  tripleModal?.addEventListener('click', (e) => { if (e.target === tripleModal) closeAllModals(); });

  // 切回页面自动复检
  sdk?.onReturnFromExternal(() => {
    if (followModal?.classList.contains('open')) {
      verifyFollow(false);
    } else if (tripleModal?.classList.contains('open')) {
      verifyTriple(false);
    }
  });

  // 启动时静默同步一次真实状态（不弹窗打扰）
  if (sdk?.isInToy()) {
    verifyFollow(true);
    verifyTriple(true);
  }

  // 非 B 站环境挂载本地调试浮标
  sdk?.mountDevToolbar((mock) => {
    isFollowed = Boolean(mock.follow);
    isTripled = Boolean(mock.like && mock.coin && mock.fav);
    if (!isFollowed && !isTripled && iceModeOn) {
      iceModeOn = false;
      if (onToggleIce) onToggleIce(false);
    }
    updateTopBar();
    if (onStateChanged) onStateChanged(null);
  });

  updateTopBar();

  return {
    getUnlockRequirement,
    isUnlocked,
    openUnlockModal,
    openFollowModal,
    openTripleModal,
    onToyCrushed,
    hapticShort,
    hapticSnap,
    get isFollowed() { return isFollowed; },
    get isTripled() { return isTripled; },
    get totalCrushed() { return totalCrushed; },
  };
}
