// ───────────────────────── 小红书小工具 SDK 桥接（对齐 apple-peel 路数） ─────────────────────────
// 支持：安全区顶部适配、常亮与关闭挽留、原生震动、全服捏碎榜(日榜/总榜)、赞赏作者、一键评论晒战绩、首次打开关注作者引导卡（含切出返回识别）

const RANK_BOARD_ID = 'crispy_squishy_count';
const TOTAL_CRUSHED_KEY = 'crispy_squishy_total_crushed_v1';
const WELCOME_FOLLOW_DAY_KEY = 'crispy_squishy_welcome_follow_day';
const RANK_CACHE_TTL = 15000;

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

export function createXhsBridge({ showToast, getStats, isVibeEnabled }) {
  applySafeTop();
  initMiniToolEnv();

  let totalCrushed = 0;
  try { totalCrushed = Math.max(0, parseInt(localStorage.getItem(TOTAL_CRUSHED_KEY) || '0', 10) || 0); } catch (_) {}

  let activeRankTab = 'day';
  let lastSubmittedScore = 0;
  const rankCache = { day: null, all: null };

  const rankModal = document.getElementById('xhsRankModal');
  const rankListEl = document.getElementById('xhsRankList');
  const myRankVal = document.getElementById('xhsMyRankVal');
  const myBestVal = document.getElementById('xhsMyBestVal');
  const tabRankDay = document.getElementById('xhsTabDay');
  const tabRankAll = document.getElementById('xhsTabAll');
  const followModal = document.getElementById('xhsFollowModal');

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

  function submitCloudScore(scoreInt) {
    const val = Math.max(0, Math.min(1000000, Math.floor(Number(scoreInt) || 0)));
    if (val < 1) return Promise.resolve(null);
    const mt = getMiniTool();
    if (!mt || typeof mt.submitScore !== 'function') return Promise.resolve(null);
    if (val <= lastSubmittedScore) return Promise.resolve(null);
    try {
      return Promise.resolve(mt.submitScore({ board: RANK_BOARD_ID, score: val }))
        .then((res) => {
          lastSubmittedScore = Math.max(lastSubmittedScore, val);
          rankCache.day = null;
          rankCache.all = null;
          return res;
        })
        .catch(() => null);
    } catch (_) {
      return Promise.resolve(null);
    }
  }

  function onToyCrushed() {
    totalCrushed++;
    try { localStorage.setItem(TOTAL_CRUSHED_KEY, String(totalCrushed)); } catch (_) {}
    hapticSnap();
    submitCloudScore(totalCrushed);
  }

  function renderRankRows(list) {
    if (!rankListEl) return;
    if (!list || !list.length) {
      rankListEl.innerHTML = '<div class="xhs-rank-empty">榜单暂时空着，快捏碎几颗脆皮霸榜吧！🥚</div>';
      return;
    }
    let html = '';
    for (let i = 0; i < list.length; i++) {
      const item = list[i];
      const rankNo = item.rank || (i + 1);
      const medal = rankNo === 1 ? '🥇' : (rankNo === 2 ? '🥈' : (rankNo === 3 ? '🥉' : String(rankNo)));
      const name = item.nickname || item.nickName || item.name || ('解压达人#' + rankNo);
      const scoreStr = (Number(item.score) || 0) + ' 颗';
      const avatar = item.avatar || item.avatarUrl || '';
      html += '<div class="xhs-rank-item"><div class="xhs-rank-left">' +
        '<span class="xhs-rank-num">' + medal + '</span>' +
        (avatar ? '<img class="xhs-rank-avatar" src="' + String(avatar).replace(/"/g, '&quot;') + '" alt="" />' : '<span class="xhs-rank-avatar emoji">🥚</span>') +
        '<span class="xhs-rank-name">' + String(name).replace(/</g, '&lt;') + '</span>' +
        '</div><span class="xhs-rank-score">' + scoreStr + '</span></div>';
    }
    rankListEl.innerHTML = html;
  }

  function renderMyRankInfo(myRes) {
    if (!myRankVal || !myBestVal) return;
    if (!myRes || myRes.status === 'NOT_PARTICIPATING' || myRes.status === 'NO_SCORE') {
      myRankVal.textContent = '暂未上榜';
      myBestVal.textContent = totalCrushed + ' 颗';
      return;
    }
    if (myRes.status === 'OVER_LIMIT') {
      myRankVal.textContent = '500+ 名';
      myBestVal.textContent = totalCrushed + ' 颗';
      return;
    }
    myRankVal.textContent = myRes.rank ? ('第 ' + myRes.rank + ' 名') : '暂未上榜';
    const cloudVal = (typeof myRes.score === 'number' && myRes.score > 0) ? myRes.score : totalCrushed;
    myBestVal.textContent = Math.max(totalCrushed, cloudVal) + ' 颗';
  }

  function loadLeaderboard(forceRefresh, retryCount) {
    const period = activeRankTab === 'all' ? 'all' : 'day';
    const tries = typeof retryCount === 'number' ? retryCount : 0;
    if (myBestVal) myBestVal.textContent = totalCrushed + ' 颗';

    const mt = getMiniTool();
    if (!mt || typeof mt.getRankList !== 'function' || typeof mt.getMyRank !== 'function') {
      if (myRankVal) myRankVal.textContent = '小红书内可用';
      if (rankListEl) {
        rankListEl.innerHTML = '<div class="xhs-rank-empty">🏆 全服捏碎榜在小红书小工具内自动开启！<br/>在小红书 App 内打开即可与全服玩家 PK 谁捏碎的脆皮最多~</div>';
      }
      return;
    }

    const cached = rankCache[period];
    if (!forceRefresh && cached && (Date.now() - cached.at < RANK_CACHE_TTL)) {
      renderMyRankInfo(cached.my);
      renderRankRows(cached.list);
      return;
    }

    if (myRankVal) myRankVal.textContent = tries > 0 ? '同步中…' : '读取中…';
    if (rankListEl) {
      rankListEl.innerHTML = '<div class="xhs-rank-empty">' + (tries > 0 ? '榜单正在同步，马上就好…' : '正在读取全服榜单…') + '</div>';
    }

    Promise.all([
      mt.getRankList({ board: RANK_BOARD_ID, period }),
      mt.getMyRank({ board: RANK_BOARD_ID, period })
    ]).then(([listRes, myRes]) => {
      const listData = (listRes && Array.isArray(listRes.data)) ? listRes.data : ((listRes && Array.isArray(listRes.list)) ? listRes.list : []);
      rankCache[period] = { at: Date.now(), list: listData, my: myRes };
      if (activeRankTab === period) {
        renderMyRankInfo(myRes);
        renderRankRows(listData);
      }
    }).catch((err) => {
      const code = err && (err.errCode || err.code);
      if (code === 1005) {
        if (myRankVal) myRankVal.textContent = '待授权/上线';
        if (rankListEl) {
          rankListEl.innerHTML = '<div class="xhs-rank-empty">🏆 全服榜单需要「用户头像和昵称」权限。<br/>• 预览模式下暂未开放云端榜单，上线后自动生效。<br/>• 若已上线，请允许头像昵称授权后点击「刷新」重试。</div>';
        }
        return;
      }
      if (code === 2002 && tries < 3) {
        setTimeout(() => {
          if (rankModal && rankModal.classList.contains('open') && activeRankTab === period) {
            loadLeaderboard(true, tries + 1);
          }
        }, 500 * Math.pow(2, tries));
        return;
      }
      if (myRankVal) myRankVal.textContent = '读取失败';
      if (rankListEl) rankListEl.innerHTML = '<div class="xhs-rank-empty">榜单加载失败，请点「刷新」重试</div>';
    });
  }

  function openRankModal() {
    if (followModal) followModal.classList.remove('open');
    document.getElementById('catalogModal')?.classList.remove('open');
    if (rankModal) rankModal.classList.add('open');
    if (totalCrushed >= 1) {
      submitCloudScore(totalCrushed).then(() => loadLeaderboard(true, 0));
    } else {
      loadLeaderboard(false, 0);
    }
  }

  function triggerRewardAuthor() {
    const mt = getMiniTool();
    if (mt && typeof mt.rewardAuthor === 'function') {
      try {
        const ret = mt.rewardAuthor();
        if (ret && typeof ret.then === 'function') {
          ret.then(() => {
            showToast('❤️ 感谢赞赏支持，祝你天天好心情！', 2400);
          }).catch(() => {
            showToast('❤️ 谢谢你的喜欢~', 1800);
          });
        }
        return;
      } catch (_) {
        showToast('❤️ 赞赏面板暂未调起，请稍后再试', 2000);
        return;
      }
    }
    showToast('❤️ 请在小红书 App 小工具内打开即可赞赏作者~', 2200);
  }

  function triggerCommentShare() {
    const st = getStats ? getStats() : { toyName: '流心咸鸭蛋', collected: 0, totalToys: 10 };
    const text = `我在【脆皮捏捏】捏碎了 ${Math.max(1, totalCrushed)} 颗脆皮（已收集 ${st.collected}/${st.totalToys} 款，刚捏完「${st.toyName}」）咔嚓超解压！你们最爱捏哪一款？🥚✨`;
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
          showToast('💬 已拉起评论并填入战绩，去晒图鉴吧！', 2200);
        }).catch(() => {
          showToast('💬 评论框未打开，已为你准备战绩文案', 2000);
        });
        return;
      } catch (_) {}
    }
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(text).then(() => {
        showToast('💬 战绩文案已复制，请在小红书评论区粘贴！', 2200);
      }).catch(() => {
        showToast('💬 请在小红书 App 内打开一键发评论晒战绩！', 2200);
      });
    } else {
      showToast('💬 请在小红书 App 内打开一键发评论晒战绩！', 2200);
    }
  }

  // 关注作者引导卡（含切出关注后返回识别 + 每日首次打开轻弹窗）
  let followBlurAt = 0;
  function openFollowModal() {
    followBlurAt = 0;
    if (rankModal) rankModal.classList.remove('open');
    document.getElementById('catalogModal')?.classList.remove('open');
    if (followModal) followModal.classList.add('open');
  }
  function closeFollowModal() {
    followBlurAt = 0;
    if (followModal) followModal.classList.remove('open');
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
    closeFollowModal();
    showToast('❤️ 感谢支持！祝你颗颗捏得超解压~', 2400);
  }
  window.addEventListener('blur', handleFollowLeave);
  window.addEventListener('focus', handleFollowReturn);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) handleFollowLeave();
    else handleFollowReturn();
  });

  // 绑定按钮事件
  document.getElementById('btnXhsRank')?.addEventListener('click', openRankModal);
  document.getElementById('btnXhsRankClose')?.addEventListener('click', () => rankModal?.classList.remove('open'));
  document.getElementById('btnXhsRankRefresh')?.addEventListener('click', () => loadLeaderboard(true, 0));
  rankModal?.addEventListener('click', (e) => { if (e.target === rankModal) rankModal.classList.remove('open'); });
  tabRankDay?.addEventListener('click', () => {
    activeRankTab = 'day';
    tabRankDay.classList.add('active');
    tabRankAll?.classList.remove('active');
    loadLeaderboard(false, 0);
  });
  tabRankAll?.addEventListener('click', () => {
    activeRankTab = 'all';
    tabRankAll.classList.add('active');
    tabRankDay?.classList.remove('active');
    loadLeaderboard(false, 0);
  });

  document.getElementById('btnXhsReward')?.addEventListener('click', triggerRewardAuthor);
  document.getElementById('btnXhsComment')?.addEventListener('click', triggerCommentShare);
  document.getElementById('btnXhsFollow')?.addEventListener('click', openFollowModal);
  document.getElementById('btnXhsFollowClose')?.addEventListener('click', closeFollowModal);
  followModal?.addEventListener('click', (e) => { if (e.target === followModal) closeFollowModal(); });

  // 每日首次打开轻柔弹出关注作者引导卡（随时可一键关闭）
  (function scheduleFirstOpenFollowCard() {
    const d = new Date();
    const todayKey = d.getFullYear() + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0');
    let seenDay = '';
    try { seenDay = localStorage.getItem(WELCOME_FOLLOW_DAY_KEY) || ''; } catch (_) {}
    if (seenDay === todayKey) return;
    try { localStorage.setItem(WELCOME_FOLLOW_DAY_KEY, todayKey); } catch (_) {}
    setTimeout(() => {
      if ((!rankModal || !rankModal.classList.contains('open')) &&
          !document.getElementById('catalogModal')?.classList.contains('open')) {
        openFollowModal();
      }
    }, 550);
  })();

  return {
    onToyCrushed,
    hapticShort,
    hapticSnap,
    openRankModal,
    openFollowModal,
    triggerRewardAuthor,
    triggerCommentShare,
    get totalCrushed() { return totalCrushed; },
  };
}
