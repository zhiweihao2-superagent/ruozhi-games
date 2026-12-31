(function () {
  'use strict';

  // ==========================================
  // 1. B站 Toy SDK 状态与权益管理
  // ==========================================
  var biliSdk = typeof window !== 'undefined' ? window.BiliToyBridge : null;
  var biliFollowed = biliSdk ? biliSdk.getCachedFollow() : false;
  var biliTripled = biliSdk ? biliSdk.getCachedTriple() : false;

  var activeRankTab = 'week';
  var lastSubmittedScore = 0;
  var rankCache = { week: null, total: null };
  var RANK_CACHE_TTL = 15000;

  function getMaxRevives() {
    if (biliTripled) return 2;
    if (biliFollowed) return 1;
    return 0;
  }

  // ==========================================
  // 2. DOM 引用与轻提示
  // ==========================================
  var canvas = document.getElementById('gameCanvas');
  var toastEl = document.getElementById('toastEl');
  var toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 2600);
  }

  var hudFloor = document.getElementById('hudFloor');
  var hudBest = document.getElementById('hudBest');
  var hudAngleWrap = document.getElementById('hudAngleWrap');
  var hudAngle = document.getElementById('hudAngle');
  var aimHint = document.getElementById('aimHint');

  var btnModeClassic = document.getElementById('btnModeClassic');
  var btnModeRelay = document.getElementById('btnModeRelay');
  var btnFollowTop = document.getElementById('btnFollowTop');
  var btnTripleTop = document.getElementById('btnTripleTop');

  var resultModal = document.getElementById('resultModal');
  var resKicker = document.getElementById('resKicker');
  var resBadge = document.getElementById('resBadge');
  var resNewRecord = document.getElementById('resNewRecord');
  var resFloor = document.getElementById('resFloor');
  var resAngle = document.getElementById('resAngle');
  var resBeat = document.getElementById('resBeat');
  var resTitle = document.getElementById('resTitle');
  var resPoem = document.getElementById('resPoem');
  var resBlessing = document.getElementById('resBlessing');
  var resFirework = document.getElementById('resFirework');
  var btnModalFollow = document.getElementById('btnModalFollow');
  var btnModalTriple = document.getElementById('btnModalTriple');

  var rankModal = document.getElementById('rankModal');
  var tabRankDay = document.getElementById('tabRankDay');
  var tabRankAll = document.getElementById('tabRankAll');
  var myRankVal = document.getElementById('myRankVal');
  var myBestVal = document.getElementById('myBestVal');
  var rankListEl = document.getElementById('rankListEl');

  var followModal = document.getElementById('followModal');
  var followPerkTag = document.getElementById('followPerkTag');
  var followVerifyStatus = document.getElementById('followVerifyStatus');

  var tripleModal = document.getElementById('tripleModal');
  var tripleVerifyStatus = document.getElementById('tripleVerifyStatus');

  var posterMask = document.getElementById('posterMask');
  var posterImg = document.getElementById('posterImg');
  var btnDownloadPoster = document.getElementById('btnDownloadPoster');

  var lastResult = null;
  var muted = false;
  var pendingAction = null; // { type: 'revive' | 'relay' } | null

  // ==========================================
  // 3. 游戏实例初始化
  // ==========================================
  var game = new window.NewYearRocketGame(canvas, {
    onReset: function (stats) {
      resultModal.classList.remove('show');
      posterMask.classList.remove('show');
      aimHint.classList.remove('hidden');
      aimHint.textContent = '🧨 瞄准 0° 垂直 · 点击屏幕点火发射！';
      hudBest.textContent = stats.bestFloor + 'F';
      hudFloor.textContent = '0';
      hudAngleWrap.style.display = 'none';
    },
    onLaunch: function (angleDeg) {
      aimHint.classList.add('hidden');
      hudAngleWrap.style.display = 'inline';
      hudAngle.textContent = Math.abs(angleDeg).toFixed(2) + '°';
    },
    onHudUpdate: function (info) {
      hudFloor.textContent = String(info.floor);
      hudBest.textContent = info.bestFloor + 'F';
      if (info.angleDeg !== null) {
        hudAngleWrap.style.display = 'inline';
        hudAngle.textContent = Math.abs(info.angleDeg).toFixed(2) + '°';
      }
      if (info.state === 'relay_aim') {
        resultModal.classList.remove('show');
        followModal.classList.remove('show');
        tripleModal.classList.remove('show');
        aimHint.textContent = '⚡ 稳姿校准 · 趁 0° 垂直点击继续冲！';
        aimHint.classList.remove('hidden');
      } else if (info.state === 'flying') {
        aimHint.classList.add('hidden');
      }
    },
    onResult: function (res) {
      lastResult = res;
      if (resKicker) {
        resKicker.textContent = biliTripled
          ? '⭐ 三连尊享 · 2027一飞冲天开运签'
          : '2027一飞冲天 · 跨年开运签';
      }
      resBadge.textContent = biliTripled ? ('🐉 ' + res.fortune.badge) : res.fortune.badge;
      resNewRecord.classList.toggle('show', !!res.isNewRecord);
      resFloor.textContent = String(res.floor);
      resAngle.textContent = res.angleDeg.toFixed(2) + '°';
      resBeat.textContent = res.beatPercent + '%';
      resTitle.textContent = res.fortune.title;
      resPoem.textContent = res.fortune.poem;
      resBlessing.textContent = res.fortune.blessing;
      resFirework.textContent = biliTripled
        ? ('解锁烟花：' + res.fortune.fireworkName + ' + 金龙彩蛋')
        : ('解锁烟花：' + res.fortune.fireworkName);

      if (biliTripled) {
        game.triggerTripleFireworkShow();
      }

      var maxRev = getMaxRevives();
      var remainRev = Math.max(0, maxRev - (game.revivesUsed || 0));
      var canRevive = res.floor < 2027 && remainRev > 0;

      if (btnModalFollow) {
        if (biliFollowed && canRevive) {
          btnModalFollow.textContent = '🧧 立即扶正再冲（剩余 ' + remainRev + ' 次）';
        } else if (biliFollowed) {
          btnModalFollow.textContent = '✓ 已关注 UP 主 · 鎏金炮已装备';
        } else {
          btnModalFollow.textContent = '🔔 关注 UP 主 · 扶正再冲 + 领鎏金炮';
        }
      }
      if (btnModalTriple) {
        if (biliTripled && canRevive) {
          btnModalTriple.textContent = '🐉 三连尊享扶正再冲（剩余 ' + remainRev + ' 次）';
        } else if (biliTripled) {
          btnModalTriple.textContent = '✓ 已三连 · 接力模式 & 金龙烟花已解锁';
        } else {
          btnModalTriple.textContent = '👍 一键三连 · 解锁接力模式 + 金龙烟花 + 2次扶正';
        }
      }

      resultModal.classList.add('show');
      submitCloudScore(res.floor);
    },
  });

  function refreshUnlockUI() {
    game.setGoldenSkin(biliFollowed || biliTripled);
    if (btnModeRelay) {
      btnModeRelay.textContent = biliTripled ? '跨年接力' : '跨年接力🔒';
    }
    if (btnFollowTop) {
      btnFollowTop.title = biliFollowed ? '已关注 UP 主（鎏金炮已解锁）' : '关注领鎏金炮';
      btnFollowTop.style.borderColor = biliFollowed ? '#34d399' : '';
    }
    if (btnTripleTop) {
      btnTripleTop.title = biliTripled ? '已一键三连（全权益已解锁）' : '三连接力与金龙烟花';
      btnTripleTop.style.borderColor = biliTripled ? '#34d399' : 'rgba(251,114,153,0.85)';
    }
    if (!biliTripled && game.mode === 'relay') {
      game.setMode('classic');
      btnModeClassic?.classList.add('active');
      btnModeRelay?.classList.remove('active');
    }
  }

  refreshUnlockUI();
  game.reset();

  // ==========================================
  // 4. B站 Toy 全服排行榜
  // ==========================================
  function escHtml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function submitCloudScore(floorInt) {
    var val = Math.max(0, Math.min(2027, Math.floor(Number(floorInt) || 0)));
    if (val < 1 || val <= lastSubmittedScore) return Promise.resolve(null);
    if (!biliSdk || !biliSdk.isInToy()) return Promise.resolve(null);
    return biliSdk.submitScore(null, val).then(function (r) {
      if (r && r.ok) {
        lastSubmittedScore = Math.max(lastSubmittedScore, val);
        rankCache.week = null;
        rankCache.total = null;
      }
      return r;
    });
  }

  function renderRankRows(list) {
    if (!list || !list.length) {
      rankListEl.innerHTML = '<div class="rank-empty">🏆 榜单暂时虚位以待，快来放一发 2027 冲天烟花霸榜吧！🧨</div>';
      return;
    }
    var html = '';
    for (var i = 0; i < list.length; i++) {
      var item = list[i];
      var rankNo = item.rank || (i + 1);
      var medal = rankNo === 1 ? '🥇' : (rankNo === 2 ? '🥈' : (rankNo === 3 ? '🥉' : String(rankNo)));
      var name = item.nickname || item.nickName || item.name || ('放炮达人#' + rankNo);
      var scoreStr = (Number(item.score) || 0) + ' 层';
      var avatar = item.avatar || item.avatarUrl || '';
      html += '<div class="rank-item"><div class="rank-left">' +
        '<span class="rank-num">' + medal + '</span>' +
        (avatar ? '<img class="rank-avatar" src="' + String(avatar).replace(/"/g, '&quot;') + '" alt="" />' : '<span class="rank-avatar" style="display:inline-flex;align-items:center;justify-content:center;font-size:13px;">🧨</span>') +
        '<span class="rank-name">' + escHtml(name) + '</span>' +
        '</div><span class="rank-score">' + scoreStr + '</span></div>';
    }
    rankListEl.innerHTML = html;
  }

  function renderMyRankInfo(myRes) {
    var bestFloor = game.stats.bestFloor || 0;
    if (!myRes || (!myRes.rank && myRes.rank !== 0)) {
      myRankVal.textContent = '暂未上榜';
      myBestVal.textContent = bestFloor + ' 层';
      return;
    }
    myRankVal.textContent = myRes.rank > 0 ? ('第 ' + myRes.rank + ' 名') : '暂未上榜';
    var cloudVal = (typeof myRes.score === 'number' && myRes.score > 0) ? myRes.score : bestFloor;
    myBestVal.textContent = Math.max(bestFloor, cloudVal) + ' 层';
  }

  function loadLeaderboard(forceRefresh) {
    var period = activeRankTab === 'total' ? 'total' : 'week';
    myBestVal.textContent = (game.stats.bestFloor || 0) + ' 层';

    if (!biliSdk || !biliSdk.isInToy()) {
      myRankVal.textContent = 'B站 Toy 内可用';
      rankListEl.innerHTML = '<div class="rank-empty">🏆 B站 2027 全服冲天榜在 B 站 Toy 内自动开启！<br/>发布到 B 站 Toy 后即可与全站玩家 PK 谁的烟花飞得更高~</div>';
      return;
    }

    var cached = rankCache[period];
    if (!forceRefresh && cached && (Date.now() - cached.at < RANK_CACHE_TTL)) {
      renderMyRankInfo(cached.my);
      renderRankRows(cached.list);
      return;
    }

    myRankVal.textContent = '读取中…';
    rankListEl.innerHTML = '<div class="rank-empty">正在读取 B 站全服榜单…</div>';

    Promise.all([
      biliSdk.getRankList(null, period, 30),
      biliSdk.getMyRank(null, period)
    ]).then(function (results) {
      if (activeRankTab !== period) return;
      var listRes = results[0];
      var myRes = results[1];
      if (listRes && listRes.ok) {
        var listData = listRes.list || [];
        var myVal = (myRes && myRes.ok) ? myRes.data : null;
        rankCache[period] = { at: Date.now(), list: listData, my: myVal };
        renderRankRows(listData);
        renderMyRankInfo(myVal);
      } else {
        myRankVal.textContent = '暂未开启';
        rankListEl.innerHTML = '<div class="rank-empty">榜单读取中或暂未在 Toy 后台开通排行榜，请稍后刷新~</div>';
      }
    });
  }

  function openRankModal() {
    resultModal.classList.remove('show');
    followModal.classList.remove('show');
    tripleModal.classList.remove('show');
    rankModal.classList.add('show');
    var bestToUpload = game.stats.bestFloor || 0;
    if (bestToUpload >= 1) {
      submitCloudScore(bestToUpload).then(function () { loadLeaderboard(true); });
    } else {
      loadLeaderboard(false);
    }
  }

  // ==========================================
  // 5. B站关注 / 一键三连真实校验与权益发放
  // ==========================================
  function openFollowModal(action) {
    pendingAction = action || null;
    tripleModal.classList.remove('show');
    if (followVerifyStatus) followVerifyStatus.textContent = '';
    if (followPerkTag) {
      followPerkTag.textContent = (action && action.type === 'revive')
        ? '✨ 关注返回立即「扶正再冲」+ 解锁 2027 鎏金炮！'
        : '✨ 关注返回即可永久解锁「2027 鎏金限定炮身」+ 每局扶正再冲！';
    }
    followModal.classList.add('show');
  }

  function openTripleModal(action) {
    pendingAction = action || null;
    followModal.classList.remove('show');
    if (tripleVerifyStatus) tripleVerifyStatus.textContent = '';
    tripleModal.classList.add('show');
  }

  function applyFollowSuccess(silent) {
    biliFollowed = true;
    refreshUnlockUI();
    if (!silent) {
      followModal.classList.remove('show');
      var act = pendingAction;
      pendingAction = null;
      if (act && act.type === 'revive' && game.reviveCurrentRun('关注', getMaxRevives())) {
        resultModal.classList.remove('show');
        showToast('🔔 感谢关注 UP 主！已换上鎏金炮并扶正再冲！');
      } else {
        showToast('✨ 感谢关注 UP 主！已永久换上「2027 鎏金限定炮身」🧨');
      }
    }
  }

  function applyTripleSuccess(silent) {
    biliTripled = true;
    refreshUnlockUI();
    if (!silent) {
      tripleModal.classList.remove('show');
      var act = pendingAction;
      pendingAction = null;
      game.triggerTripleFireworkShow();
      if (act && act.type === 'relay') {
        btnModeClassic?.classList.remove('active');
        btnModeRelay?.classList.add('active');
        game.setMode('relay');
        showToast('🚀 感谢一键三连！已切换「跨年接力模式」并解锁金龙彩蛋烟花！');
      } else if (act && act.type === 'revive' && game.reviveCurrentRun('一键三连', getMaxRevives())) {
        resultModal.classList.remove('show');
        showToast('🐉 感谢一键三连！已扶正再冲并解锁接力模式与金龙烟花！');
      } else {
        showToast('🎉 感谢一键三连！已解锁跨年接力模式 + 金龙大烟花 + 每局 2 次扶正！');
      }
    }
  }

  function verifyFollow(silent) {
    if (!biliSdk) return;
    if (!silent && followVerifyStatus) followVerifyStatus.textContent = '正在验证关注状态…';
    biliSdk.checkFollow().then(function (res) {
      if (res && res.isFollowing) {
        applyFollowSuccess(silent);
      } else if (!silent) {
        var msg = (res && res.message) || '尚未检测到关注，去点个关注再回来验证哦~';
        if (followVerifyStatus) followVerifyStatus.textContent = msg;
        showToast(msg);
      }
    });
  }

  function verifyTriple(silent) {
    if (!biliSdk) return;
    if (!silent && tripleVerifyStatus) tripleVerifyStatus.textContent = '正在验证视频三连状态…';
    biliSdk.checkTriple().then(function (res) {
      if (res && res.isTriple) {
        applyTripleSuccess(silent);
      } else if (!silent) {
        var msg = (res && res.message) || '尚未完成一键三连哦~';
        if (tripleVerifyStatus) tripleVerifyStatus.textContent = msg;
        showToast(msg);
      }
    });
  }

  if (biliSdk) {
    biliSdk.onReturnFromExternal(function () {
      if (followModal.classList.contains('show')) verifyFollow(false);
      else if (tripleModal.classList.contains('show')) verifyTriple(false);
    });
    if (biliSdk.isInToy()) {
      verifyFollow(true);
      verifyTriple(true);
    }
    biliSdk.mountDevToolbar(function (mock) {
      biliFollowed = Boolean(mock.follow);
      biliTripled = Boolean(mock.like && mock.coin && mock.fav);
      refreshUnlockUI();
    });
  }

  // ==========================================
  // 6. 按钮事件绑定
  // ==========================================
  if (btnModeClassic) {
    btnModeClassic.addEventListener('click', function (e) {
      e.stopPropagation();
      btnModeClassic.classList.add('active');
      btnModeRelay?.classList.remove('active');
      game.setMode('classic');
    });
  }
  if (btnModeRelay) {
    btnModeRelay.addEventListener('click', function (e) {
      e.stopPropagation();
      if (!biliTripled) {
        openTripleModal({ type: 'relay' });
        return;
      }
      btnModeClassic?.classList.remove('active');
      btnModeRelay.classList.add('active');
      game.setMode('relay');
      showToast('🚀 已进入「跨年接力模式」，冲破 2027 层！');
    });
  }

  var btnSound = document.getElementById('btnSound');
  btnSound.addEventListener('click', function (e) {
    e.stopPropagation();
    muted = !muted;
    game.setMuted(muted);
    btnSound.textContent = muted ? '🔇' : '🔊';
  });

  document.getElementById('btnQuickReset').addEventListener('click', function (e) { e.stopPropagation(); game.reset(); });
  document.getElementById('btnRetry').addEventListener('click', function (e) { e.stopPropagation(); game.reset(); });
  document.getElementById('btnRank').addEventListener('click', function (e) { e.stopPropagation(); openRankModal(); });
  document.getElementById('btnModalRank').addEventListener('click', function (e) { e.stopPropagation(); openRankModal(); });
  document.getElementById('btnRankClose').addEventListener('click', function (e) { e.stopPropagation(); rankModal.classList.remove('show'); });
  document.getElementById('btnRefreshRank').addEventListener('click', function (e) { e.stopPropagation(); loadLeaderboard(true); });

  tabRankDay.addEventListener('click', function (e) {
    e.stopPropagation();
    activeRankTab = 'week';
    tabRankDay.classList.add('active');
    tabRankAll.classList.remove('active');
    loadLeaderboard(false);
  });
  tabRankAll.addEventListener('click', function (e) {
    e.stopPropagation();
    activeRankTab = 'total';
    tabRankAll.classList.add('active');
    tabRankDay.classList.remove('active');
    loadLeaderboard(false);
  });

  btnFollowTop?.addEventListener('click', function (e) {
    e.stopPropagation();
    if (biliFollowed) showToast('❤️ 已关注 UP 主，2027 鎏金炮身与扶正再冲已解锁！');
    else openFollowModal(null);
  });
  btnTripleTop?.addEventListener('click', function (e) {
    e.stopPropagation();
    if (biliTripled) {
      game.triggerTripleFireworkShow();
      showToast('⭐ 已一键三连，跨年接力模式 + 金龙大烟花全解锁！');
    } else {
      openTripleModal(null);
    }
  });

  btnModalFollow?.addEventListener('click', function (e) {
    e.stopPropagation();
    if (biliFollowed) {
      if (lastResult && lastResult.floor < 2027 && game.reviveCurrentRun('关注', getMaxRevives())) {
        resultModal.classList.remove('show');
        showToast('🧧 扶正成功！瞄准 0° 垂直继续冲！');
      } else {
        showToast('❤️ 本局扶正次数已用完，点「再来一发」重新冲天！');
      }
    } else {
      openFollowModal({ type: 'revive' });
    }
  });

  btnModalTriple?.addEventListener('click', function (e) {
    e.stopPropagation();
    if (biliTripled) {
      if (lastResult && lastResult.floor < 2027 && game.reviveCurrentRun('一键三连', getMaxRevives())) {
        resultModal.classList.remove('show');
        showToast('🐉 三连尊享扶正成功！继续冲破 2027 层！');
      } else {
        showToast('⭐ 已三连解锁全权益！点「再来一发」重新冲天！');
      }
    } else {
      openTripleModal({ type: 'revive' });
    }
  });

  document.getElementById('btnGoFollow')?.addEventListener('click', function (e) { e.stopPropagation(); biliSdk && biliSdk.openAuthorSpace(); });
  document.getElementById('btnVerifyFollow')?.addEventListener('click', function (e) { e.stopPropagation(); verifyFollow(false); });
  document.getElementById('btnFollowClose')?.addEventListener('click', function (e) { e.stopPropagation(); followModal.classList.remove('show'); });

  document.getElementById('btnGoTriple')?.addEventListener('click', function (e) { e.stopPropagation(); biliSdk && biliSdk.openVideoPage(); });
  document.getElementById('btnVerifyTriple')?.addEventListener('click', function (e) { e.stopPropagation(); verifyTriple(false); });
  document.getElementById('btnTripleClose')?.addEventListener('click', function (e) { e.stopPropagation(); tripleModal.classList.remove('show'); });

  document.getElementById('btnShare').addEventListener('click', function (e) {
    e.stopPropagation();
    if (!lastResult) return;
    var dataUrl = game.generateShareCard(lastResult);
    posterImg.src = dataUrl;
    btnDownloadPoster.href = dataUrl;
    posterMask.classList.add('show');
  });

  document.getElementById('btnClosePoster').addEventListener('click', function (e) {
    e.stopPropagation();
    posterMask.classList.remove('show');
  });
})();
