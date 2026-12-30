(function () {
      'use strict';

      // ==========================================
      // 1. 小红书小工具 SDK 桥接 (window.xhs.miniTool)
      // ==========================================
      var RANK_BOARD_ID = 1;
      var FOLLOW_SEEN_KEY = 'ny_rocket_2027_follow_seen_v1';
      var activeRankTab = 'day';
      var lastSubmittedScore = 0;
      var rankCache = { day: null, all: null };
      var RANK_CACHE_TTL = 15000;

      function getMiniTool() {
        return (typeof window !== 'undefined' && window.xhs && window.xhs.miniTool) ? window.xhs.miniTool : null;
      }

      function applyWindowInfoRects(info) {
        if (!info) return false;
        var safeTop = (info.safeArea && typeof info.safeArea.top === 'number')
          ? info.safeArea.top
          : (typeof info.statusBarHeight === 'number' ? info.statusBarHeight : 0);
        var menuButtons = info.menuButtons || {};
        var isVis = function (r) { return r && typeof r.bottom === 'number' && r.bottom > 0; };
        var rects = Array.isArray(menuButtons)
          ? menuButtons.filter(isVis)
          : [menuButtons.back, menuButtons.me, menuButtons.share].filter(isVis);
        var contentTop = safeTop;
        for (var i = 0; i < rects.length; i++) {
          if (rects[i].bottom > contentTop) contentTop = rects[i].bottom;
        }
        if (contentTop <= 0) return false;
        document.documentElement.style.setProperty('--xhs-safe-top', Math.max(12, Math.ceil(contentTop + 6)) + 'px');
        return true;
      }

      function applySafeTop() {
        var xhsObj = typeof window !== 'undefined' ? window.xhs : null;
        if (!xhsObj) {
          document.documentElement.style.setProperty('--xhs-safe-top', '12px');
          return;
        }
        var syncInfo = xhsObj.launchOptions && xhsObj.launchOptions.miniToolEnv && xhsObj.launchOptions.miniToolEnv.windowInfo;
        if (!applyWindowInfoRects(syncInfo)) {
          document.documentElement.style.setProperty('--xhs-safe-top', '44px');
        }
        var mt = getMiniTool();
        if (mt && typeof mt.getWindowInfo === 'function') {
          try {
            var p = mt.getWindowInfo();
            if (p && typeof p.then === 'function') {
              p.then(function (info) { applyWindowInfoRects(info); }).catch(function () {});
            } else if (p) {
              applyWindowInfoRects(p);
            }
          } catch (_) {}
        }
      }
      applySafeTop();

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

      var resultModal = document.getElementById('resultModal');
      var resBadge = document.getElementById('resBadge');
      var resNewRecord = document.getElementById('resNewRecord');
      var resFloor = document.getElementById('resFloor');
      var resAngle = document.getElementById('resAngle');
      var resBeat = document.getElementById('resBeat');
      var resTitle = document.getElementById('resTitle');
      var resPoem = document.getElementById('resPoem');
      var resBlessing = document.getElementById('resBlessing');
      var resFirework = document.getElementById('resFirework');
      var btnComment = document.getElementById('btnComment');
      var btnModalReward = document.getElementById('btnModalReward');
      var btnModalFollow = document.getElementById('btnModalFollow');

      var rankModal = document.getElementById('rankModal');
      var tabRankDay = document.getElementById('tabRankDay');
      var tabRankAll = document.getElementById('tabRankAll');
      var myRankVal = document.getElementById('myRankVal');
      var myBestVal = document.getElementById('myBestVal');
      var rankListEl = document.getElementById('rankListEl');

      var followModal = document.getElementById('followModal');
      var followPerkTag = document.getElementById('followPerkTag');
      var btnFollowClaim = document.getElementById('btnFollowClaim');

      var posterMask = document.getElementById('posterMask');
      var posterImg = document.getElementById('posterImg');
      var btnDownloadPoster = document.getElementById('btnDownloadPoster');

      var lastResult = null;
      var muted = false;
      var sessionFailCount = 0;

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
            aimHint.textContent = '⚡ 稳姿校准 · 趁 0° 垂直点击继续冲！';
            aimHint.classList.remove('hidden');
          } else if (info.state === 'flying') {
            aimHint.classList.add('hidden');
          }
        },
        onResult: function (res) {
          lastResult = res;
          sessionFailCount += 1;
          resBadge.textContent = res.fortune.badge;
          resNewRecord.classList.toggle('show', !!res.isNewRecord);
          resFloor.textContent = String(res.floor);
          resAngle.textContent = res.angleDeg.toFixed(2) + '°';
          resBeat.textContent = res.beatPercent + '%';
          resTitle.textContent = res.fortune.title;
          resPoem.textContent = res.fortune.poem;
          resBlessing.textContent = res.fortune.blessing;
          resFirework.textContent = '解锁烟花：' + res.fortune.fireworkName;

          var canRevive = !res.reviveUsed && res.floor < 2027;
          if (btnModalFollow) {
            btnModalFollow.textContent = canRevive
              ? '🔔 关注作者 · 扶正再冲'
              : (game.goldenSkin ? '🔔 关注作者 · 追更小游戏' : '🔔 关注作者 · 领鎏金炮');
          }
          btnComment.style.display = '';
          btnComment.textContent = '💬 晒评论战绩';
          btnModalReward.style.gridColumn = '';
          btnModalReward.textContent = canRevive ? '🧧 赞赏·扶正' : '🧧 赞赏';

          resultModal.classList.add('show');
          submitCloudScore(res.floor);
        },
      });
      game.reset();

      // ==========================================
      // 4. 全服排行榜 (submitScore / getRankList / getMyRank)
      // ==========================================
      var lastSubmitDiag = '';

      function extractSdkErr(err) {
        if (!err) return { code: '', msg: '未知错误' };
        var code = err.errCode != null ? err.errCode : (err.code != null ? err.code : (err.errorCode != null ? err.errorCode : ''));
        var msg = err.errMsg || err.message || err.msg || (typeof err === 'string' ? err : '');
        if (!msg) {
          try { msg = JSON.stringify(err); } catch (_) { msg = String(err); }
        }
        return { code: code, msg: String(msg).slice(0, 120) };
      }

      function extractRankArray(res) {
        if (!res) return [];
        if (Array.isArray(res)) return res;
        if (Array.isArray(res.data)) return res.data;
        if (Array.isArray(res.list)) return res.list;
        if (Array.isArray(res.items)) return res.items;
        if (res.data && Array.isArray(res.data.list)) return res.data.list;
        if (res.data && Array.isArray(res.data.items)) return res.data.items;
        return [];
      }

      function escHtml(s) {
        return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      }

      function submitCloudScore(floorInt) {
        var val = Math.max(0, Math.min(2027, Math.floor(Number(floorInt) || 0)));
        if (val < 1) return Promise.resolve(null);
        var mt = getMiniTool();
        if (!mt || typeof mt.submitScore !== 'function') return Promise.resolve(null);
        if (val <= lastSubmittedScore) return Promise.resolve(null);
        try {
          return Promise.resolve(mt.submitScore({ board: RANK_BOARD_ID, score: val }))
            .then(function (res) {
              lastSubmittedScore = Math.max(lastSubmittedScore, val);
              lastSubmitDiag = '';
              rankCache.day = null;
              rankCache.all = null;
              return res;
            })
            .catch(function (err) {
              var info = extractSdkErr(err);
              lastSubmitDiag = 'submit:' + (info.code !== '' ? info.code : 'err') + ' ' + info.msg;
              return null;
            });
        } catch (err) {
          var info = extractSdkErr(err);
          lastSubmitDiag = 'submit:' + (info.code !== '' ? info.code : 'err') + ' ' + info.msg;
          return Promise.resolve(null);
        }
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
        if (!myRes || myRes.status === 'NOT_PARTICIPATING' || myRes.status === 'NO_SCORE') {
          myRankVal.textContent = '暂未上榜';
          myBestVal.textContent = bestFloor + ' 层';
          return;
        }
        if (myRes.status === 'OVER_LIMIT') {
          myRankVal.textContent = '500+ 名';
          myBestVal.textContent = bestFloor + ' 层';
          return;
        }
        myRankVal.textContent = myRes.rank ? ('第 ' + myRes.rank + ' 名') : '暂未上榜';
        var cloudVal = (typeof myRes.score === 'number' && myRes.score > 0) ? myRes.score : bestFloor;
        myBestVal.textContent = Math.max(bestFloor, cloudVal) + ' 层';
      }

      function wrapSettle(p) {
        try {
          return Promise.resolve(p).then(
            function (v) { return { ok: true, value: v }; },
            function (e) { return { ok: false, error: e }; }
          );
        } catch (e) {
          return Promise.resolve({ ok: false, error: e });
        }
      }

      function loadLeaderboard(forceRefresh, retryCount) {
        var period = activeRankTab === 'all' ? 'all' : 'day';
        var tries = typeof retryCount === 'number' ? retryCount : 0;
        myBestVal.textContent = (game.stats.bestFloor || 0) + ' 层';

        var mt = getMiniTool();
        if (!mt || typeof mt.getRankList !== 'function') {
          myRankVal.textContent = '小红书内可用';
          rankListEl.innerHTML = '<div class="rank-empty">🏆 2027 全服冲天榜在小红书小工具内自动开启！<br/>在小红书 App 内打开即可与全服玩家 PK 谁的跨年烟花飞得更高~</div>';
          return;
        }

        var cached = rankCache[period];
        if (!forceRefresh && cached && (Date.now() - cached.at < RANK_CACHE_TTL)) {
          renderMyRankInfo(cached.my);
          renderRankRows(cached.list);
          return;
        }

        myRankVal.textContent = tries > 0 ? '同步中…' : '读取中…';
        rankListEl.innerHTML = '<div class="rank-empty">' + (tries > 0 ? '榜单正在同步，马上就好…' : '正在读取全服榜单…') + '</div>';

        var listPromise = wrapSettle(mt.getRankList({ board: RANK_BOARD_ID, period: period }));
        var myPromise = typeof mt.getMyRank === 'function'
          ? wrapSettle(mt.getMyRank({ board: RANK_BOARD_ID, period: period }))
          : Promise.resolve({ ok: true, value: null });

        Promise.all([listPromise, myPromise]).then(function (results) {
          if (activeRankTab !== period) return;
          var listOutcome = results[0];
          var myOutcome = results[1];

          if (listOutcome.ok) {
            var listData = extractRankArray(listOutcome.value);
            var myVal = myOutcome.ok ? myOutcome.value : null;
            rankCache[period] = { at: Date.now(), list: listData, my: myVal };
            renderRankRows(listData);
            if (myOutcome.ok) {
              renderMyRankInfo(myVal);
            } else {
              var myErr = extractSdkErr(myOutcome.error);
              myRankVal.textContent = Number(myErr.code) === 1005 ? '待授权' : '暂未上榜';
            }
            return;
          }

          var errInfo = extractSdkErr(listOutcome.error);
          var codeNum = Number(errInfo.code);
          if (codeNum === 1005) {
            myRankVal.textContent = '待授权/上线';
            rankListEl.innerHTML = '<div class="rank-empty">🏆 全服榜单需要「用户头像和昵称」权限。<br/>• 预览模式下暂未开放云端榜单，上线后自动生效。<br/>• 若已上线，请允许头像昵称授权后点击「刷新榜单」。</div>';
            return;
          }
          if (codeNum === 2002 && tries < 3) {
            setTimeout(function () {
              if (rankModal.classList.contains('show') && activeRankTab === period) {
                loadLeaderboard(true, tries + 1);
              }
            }, 500 * Math.pow(2, tries));
            return;
          }
          myRankVal.textContent = '读取失败';
          var diag = (errInfo.code !== '' ? ('code=' + errInfo.code + ' · ') : '') + errInfo.msg + (lastSubmitDiag ? (' | ' + lastSubmitDiag) : '');
          rankListEl.innerHTML = '<div class="rank-empty">榜单加载失败，请点击「刷新榜单」重试<div style="margin-top:8px;font-size:10.5px;color:#94a3b8;word-break:break-all;">诊断：' + escHtml(diag) + '</div></div>';
        });
      }

      function openRankModal() {
        resultModal.classList.remove('show');
        followModal.classList.remove('show');
        rankModal.classList.add('show');
        var bestToUpload = game.stats.bestFloor || 0;
        if (bestToUpload >= 1) {
          submitCloudScore(bestToUpload).then(function () { loadLeaderboard(true, 0); });
        } else {
          loadLeaderboard(false, 0);
        }
      }

      // ==========================================
      // 5. 评论晒战绩 + 赞赏作者 + 关注引导回流
      // ==========================================
      function triggerCommentShare() {
        var floor = lastResult ? lastResult.floor : (game.stats.bestFloor || 0);
        var deg = lastResult ? lastResult.angleDeg.toFixed(2) : '0.00';
        var title = lastResult ? lastResult.fortune.title : '一飞冲天';
        var text = '我在【2027一飞冲天】以 ' + deg + '° 偏角一发冲破 ' + floor + ' 层，抽中「' + title + '」签！🧨 跨年放一发烟花，看你能冲几层？';

        var mt = getMiniTool();
        if (mt && typeof mt.interactionOpenApi === 'function') {
          try {
            Promise.resolve(mt.interactionOpenApi({
              payload: { action: 'post_comment', content: text },
              saveToAlbum: false
            })).then(function () {
              showToast('💬 已拉起评论并填入 2027 战绩，去评论区炫耀一下吧！');
            }).catch(function () {
              showToast('💬 评论框未打开，已为你准备好战绩文案');
            });
            return;
          } catch (_) {}
        }

        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          navigator.clipboard.writeText(text).then(function () {
            showToast('💬 战绩文案已复制，快去小红书评论区粘贴炫耀！');
          }).catch(function () {
            showToast('💬 在小红书 App 内打开即可一键发评论炫耀战绩！');
          });
        } else {
          showToast('💬 在小红书 App 内打开即可一键发评论炫耀战绩！');
        }
      }

      function triggerRewardAuthor(allowRevive) {
        var canRevive = Boolean(allowRevive) && lastResult && !lastResult.reviveUsed && lastResult.floor < 2027;
        var mt = getMiniTool();
        if (mt && typeof mt.rewardAuthor === 'function') {
          try {
            var ret = mt.rewardAuthor();
            if (ret && typeof ret.then === 'function') {
              ret.then(function () {
                game.unlockGoldenSkin();
                if (canRevive && game.reviveCurrentRun('赞赏')) {
                  resultModal.classList.remove('show');
                  showToast('🧧 感谢赞赏！已解锁鎏金炮身并扶正再冲！');
                } else {
                  showToast('🧧 感谢赞赏支持，已为你解锁「2027 鎏金限定炮身」✨');
                }
              }).catch(function () {
                showToast('❤️ 谢谢你的喜欢，祝你 2027 一飞冲天！');
              });
            } else if (canRevive) {
              game.unlockGoldenSkin();
              game.reviveCurrentRun('赞赏');
              resultModal.classList.remove('show');
            }
            return;
          } catch (_) {
            showToast('🧧 赞赏面板暂未调起，请稍后再试');
            return;
          }
        }
        showToast('🧧 请在小红书 App 小工具内打开即可赞赏作者~');
      }

      var followBlurAt = 0;
      var followFromSettlement = false;
      function openFollowModal(fromSettlement) {
        followBlurAt = 0;
        followFromSettlement = Boolean(fromSettlement);
        var canRevive = followFromSettlement && lastResult && !lastResult.reviveUsed && lastResult.floor < 2027;
        if (canRevive) {
          followPerkTag.textContent = '✨ 关注返回立即「扶正再冲」+ 解锁 2027 鎏金炮！';
          if (btnFollowClaim) btnFollowClaim.textContent = '已关注 · 扶正再冲 ✨';
        } else {
          followPerkTag.textContent = game.goldenSkin
            ? '✨ 你已解锁「2027 鎏金限定炮身」，祝 2027 直线起飞！'
            : '✨ 关注返回即可解锁「2027 鎏金限定炮身」';
          if (btnFollowClaim) btnFollowClaim.textContent = '已关注 · 领鎏金炮 ✨';
        }
        followModal.classList.add('show');
      }

      function claimFollowPerk() {
        var canRevive = followFromSettlement && lastResult && !lastResult.reviveUsed && lastResult.floor < 2027;
        game.unlockGoldenSkin();
        followModal.classList.remove('show');
        if (canRevive && game.reviveCurrentRun('关注')) {
          resultModal.classList.remove('show');
          showToast('🔔 感谢关注！已换上鎏金炮并扶正再冲！');
        } else {
          showToast('✨ 感谢关注！已为你换上「2027 鎏金限定炮身」🧨');
        }
      }

      document.addEventListener('visibilitychange', function () {
        if (!followModal.classList.contains('show')) return;
        if (document.hidden) {
          followBlurAt = Date.now();
        } else if (followBlurAt > 0 && Date.now() - followBlurAt > 1200) {
          claimFollowPerk();
        }
      });

      // 首次打开弹出作者元旦寄语（仅弹一次，不打扰复玩）
      try {
        if (!localStorage.getItem(FOLLOW_SEEN_KEY)) {
          localStorage.setItem(FOLLOW_SEEN_KEY, '1');
          setTimeout(function () {
            if (game.state === 'aim') openFollowModal(false);
          }, 900);
        }
      } catch (_) {}

      // ==========================================
      // 6. 按钮事件绑定
      // ==========================================
      document.querySelectorAll('.mode-btn').forEach(function (btn) {
        btn.addEventListener('click', function (e) {
          e.stopPropagation();
          document.querySelectorAll('.mode-btn').forEach(function (b) { b.classList.remove('active'); });
          btn.classList.add('active');
          game.setMode(btn.getAttribute('data-mode'));
        });
      });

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
      document.getElementById('btnRefreshRank').addEventListener('click', function (e) { e.stopPropagation(); loadLeaderboard(true, 0); });
      tabRankDay.addEventListener('click', function (e) {
        e.stopPropagation();
        activeRankTab = 'day';
        tabRankDay.classList.add('active');
        tabRankAll.classList.remove('active');
        loadLeaderboard(false, 0);
      });
      tabRankAll.addEventListener('click', function (e) {
        e.stopPropagation();
        activeRankTab = 'all';
        tabRankAll.classList.add('active');
        tabRankDay.classList.remove('active');
        loadLeaderboard(false, 0);
      });

      btnComment.addEventListener('click', function (e) { e.stopPropagation(); triggerCommentShare(); });
      document.getElementById('btnRewardTop').addEventListener('click', function (e) { e.stopPropagation(); triggerRewardAuthor(false); });
      btnModalReward.addEventListener('click', function (e) { e.stopPropagation(); triggerRewardAuthor(true); });
      document.getElementById('btnFollowTop').addEventListener('click', function (e) { e.stopPropagation(); openFollowModal(false); });
      if (btnModalFollow) {
        btnModalFollow.addEventListener('click', function (e) { e.stopPropagation(); openFollowModal(true); });
      }
      document.getElementById('btnFollowClose').addEventListener('click', function (e) { e.stopPropagation(); followModal.classList.remove('show'); });
      if (btnFollowClaim) {
        btnFollowClaim.addEventListener('click', function (e) { e.stopPropagation(); claimFollowPerk(); });
      }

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
