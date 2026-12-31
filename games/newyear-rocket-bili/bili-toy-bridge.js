// ───────────────────────── B站 Toy 官方 SDK 桥接模块（通用自包含版） ─────────────────────────
// 支持：
// 1. window.toy.getAuthorRelation() 真实检测是否已关注 UP 主
// 2. window.toy.getVideoUserActions({ videos: [{ bvid }] }) 真实检测是否已给关联视频一键三连（精准提示缺点赞/投币/收藏哪一项）
// 3. window.toy.navigate() 站内跳转 UP 主个人空间 / 关联视频页 + 切回自动复检
// 4. window.toy.getContainerState() / onContainerChange() 顶部安全区自适应
// 5. window.toy.submitScore / getRankList / getMyRank 排行榜（含 307044 限流保护与本地兜底）
// 6. 非 B 站容器环境（本地 Chrome 预览）自动挂载可折叠调试浮标，方便测试未关注/已关注/缺投币/已三连全流程
(function () {
  var cfg = window.BILI_TOY_CONFIG || {};
  var GAME_KEY = cfg.gameKey || 'bili_toy_game';
  var CACHE_FOLLOW_KEY = GAME_KEY + '_bili_followed_v1';
  var CACHE_TRIPLE_KEY = GAME_KEY + '_bili_tripled_v1';
  var MOCK_STATE_KEY = GAME_KEY + '_bili_mock_v1';

  var lastRateLimitAt = 0;
  var returnListeners = [];
  var hiddenAt = 0;

  function getConfig() {
    return window.BILI_TOY_CONFIG || cfg || {};
  }

  function getToySdk() {
    if (typeof window === 'undefined' || !window.toy) return null;
    if (typeof window.toy.available === 'function') {
      try {
        if (!window.toy.available()) return null;
      } catch (_) {
        return null;
      }
    }
    return window.toy;
  }

  function isHostedOnBili() {
    try {
      return /(^|\.)(bilibili\.com|bilibilitoy\.com|bebox\.net)$/i.test(window.location.hostname || '');
    } catch (_) {
      return false;
    }
  }

  function isInToy() {
    return Boolean(getToySdk());
  }

  function truthy(v) {
    return v === true || v === 1 || v === '1' || v === 'true';
  }

  function unwrap(r) {
    if (r && typeof r === 'object' && r.data && typeof r.data === 'object') return r.data;
    if (r && typeof r === 'object' && r.result && typeof r.result === 'object') return r.result;
    return r || {};
  }

  function statusKind(st) {
    st = String(st || '').toLowerCase();
    if (!st || st === 'ok' || st === 'success' || st === 'partial') return '';
    if (st.indexOf('unsupported') >= 0) return 'unsupported';
    if (st.indexOf('login') >= 0) return 'not_logged_in';
    return 'error';
  }

  function errKind(e) {
    var s = String((e && (e.type || e.code || e.message)) || '') + ' ' + String((e && e.message) || '');
    if (/307044|频繁|rate.?limit/i.test(s)) return 'rate_limited';
    if (/unsupported/i.test(s)) return 'unsupported';
    if (/login|未登录|not.?logged/i.test(s)) return 'not_logged_in';
    return 'error';
  }

  function isSupport(toy, ability) {
    if (!toy) return Promise.resolve(false);
    if (typeof toy.isSupport !== 'function') {
      return Promise.resolve(typeof toy[ability] === 'function');
    }
    return Promise.resolve()
      .then(function () { return toy.isSupport(ability); })
      .then(function (ok) { return Boolean(ok); }, function () { return typeof toy[ability] === 'function'; });
  }

  // ── 本地缓存 & 调试桩状态 ──
  function readFlag(key) {
    try { return localStorage.getItem(key) === '1'; } catch (_) { return false; }
  }
  function writeFlag(key, val) {
    try {
      if (val) localStorage.setItem(key, '1');
      else localStorage.removeItem(key);
    } catch (_) {}
  }

  function readMock() {
    try {
      var raw = localStorage.getItem(MOCK_STATE_KEY);
      if (raw) {
        var o = JSON.parse(raw);
        return {
          follow: Boolean(o.follow),
          like: Boolean(o.like),
          coin: Boolean(o.coin),
          fav: Boolean(o.fav),
        };
      }
    } catch (_) {}
    return { follow: false, like: false, coin: false, fav: false };
  }
  function writeMock(st) {
    try { localStorage.setItem(MOCK_STATE_KEY, JSON.stringify(st)); } catch (_) {}
  }

  function getCachedFollow() {
    return readFlag(CACHE_FOLLOW_KEY);
  }
  function getCachedTriple() {
    return readFlag(CACHE_TRIPLE_KEY);
  }

  // ── 安全区顶部适配 ──
  function applyContainerSafeTop(state) {
    if (!state || !state.safeArea) return;
    var top = Number(state.safeArea.top || 0);
    if (top > 0) {
      var pad = Math.max(12, Math.ceil(top + 6));
      document.documentElement.style.setProperty('--bili-safe-top', pad + 'px');
      document.documentElement.style.setProperty('--xhs-safe-top', pad + 'px');
    }
  }

  function initSafeArea() {
    document.documentElement.style.setProperty('--bili-safe-top', '12px');
    document.documentElement.style.setProperty('--xhs-safe-top', '12px');
    var toy = getToySdk();
    if (!toy) return;
    if (typeof toy.getContainerState === 'function') {
      Promise.resolve().then(function () { return toy.getContainerState(); })
        .then(applyContainerSafeTop)
        .catch(function () {});
    }
    if (typeof toy.onContainerChange === 'function') {
      try {
        toy.onContainerChange(applyContainerSafeTop);
      } catch (_) {}
    }
  }

  // ── 关注 UP 主真实检测 ──
  function parseFollowStatus(d) {
    if (!d || typeof d !== 'object') return null;
    if (truthy(d.isAuthor) && getConfig().autoUnlockForAuthor !== false) {
      return { isFollowing: true, isAuthor: true };
    }
    var keys = ['isFollowing', 'isFollow', 'is_follow', 'following', 'follow', 'followed', 'attention', 'attentioned'];
    for (var i = 0; i < keys.length; i++) {
      if (d[keys[i]] !== undefined) {
        return { isFollowing: truthy(d[keys[i]]), isAuthor: truthy(d.isAuthor) };
      }
    }
    if (d.relation && typeof d.relation === 'object') {
      return parseFollowStatus(d.relation);
    }
    return null;
  }

  function checkFollow() {
    var toy = getToySdk();
    if (!toy) {
      if (isHostedOnBili()) {
        return Promise.resolve({
          ok: false,
          isFollowing: getCachedFollow(),
          isAuthor: false,
          status: 'unsupported',
          message: '请在 B 站 App 内打开体验关注检测~',
        });
      }
      var m = readMock();
      writeFlag(CACHE_FOLLOW_KEY, m.follow);
      return Promise.resolve({
        ok: true,
        isFollowing: m.follow,
        isAuthor: false,
        status: 'mock',
        message: m.follow ? '本地预览：已模拟关注 UP 主' : '本地预览：未关注（可点左下角「Toy调试」切换）',
      });
    }

    return isSupport(toy, 'getAuthorRelation').then(function (supported) {
      if (!supported || typeof toy.getAuthorRelation !== 'function') {
        return {
          ok: false,
          isFollowing: getCachedFollow(),
          isAuthor: false,
          status: 'unsupported',
          message: '当前客户端版本暂不支持关注检测，请升级 B 站 App~',
        };
      }
      return Promise.resolve()
        .then(function () { return toy.getAuthorRelation(); })
        .then(function (res) {
          var sk = statusKind(res && res.status);
          if (sk) {
            return {
              ok: false,
              isFollowing: getCachedFollow(),
              isAuthor: false,
              status: sk,
              message: sk === 'not_logged_in' ? '请先登录 B 站账号后再验证关注哦~' : '关注状态查询失败，请稍后再试',
            };
          }
          var parsed = parseFollowStatus(unwrap(res));
          if (!parsed) {
            return {
              ok: false,
              isFollowing: getCachedFollow(),
              isAuthor: false,
              status: 'error',
              message: '暂未读取到关注状态，请稍后再试',
            };
          }
          if (parsed.isFollowing) writeFlag(CACHE_FOLLOW_KEY, true);
          return {
            ok: true,
            isFollowing: parsed.isFollowing,
            isAuthor: parsed.isAuthor,
            status: 'ok',
            message: parsed.isFollowing ? '已关注 UP 主！' : '尚未检测到关注，去点个关注再回来验证吧~',
          };
        })
        .catch(function (err) {
          var ek = errKind(err);
          return {
            ok: false,
            isFollowing: getCachedFollow(),
            isAuthor: false,
            status: ek,
            message: ek === 'not_logged_in' ? '请先登录 B 站账号~' : '关注检测暂时不可用，请稍后再试',
          };
        });
    });
  }

  // ── 一键三连（点赞 + 投币 + 收藏）真实检测 ──
  function checkTriple(customBvid) {
    var c = getConfig();
    var bvid = String(customBvid || c.videoBvid || '').trim();
    var toy = getToySdk();

    if (!toy) {
      if (isHostedOnBili()) {
        return Promise.resolve({
          ok: false,
          isTriple: getCachedTriple(),
          liked: false,
          coined: false,
          favorited: false,
          missing: ['点赞', '投币', '收藏'],
          status: 'unsupported',
          message: '请在 B 站 App 内打开体验三连检测~',
        });
      }
      var m = readMock();
      var missing = [];
      if (!m.like) missing.push('点赞');
      if (!m.coin) missing.push('投币');
      if (!m.fav) missing.push('收藏');
      var isTriple = missing.length === 0;
      writeFlag(CACHE_TRIPLE_KEY, isTriple);
      return Promise.resolve({
        ok: true,
        isTriple: isTriple,
        liked: m.like,
        coined: m.coin,
        favorited: m.fav,
        missing: missing,
        status: 'mock',
        message: isTriple
          ? '本地预览：已模拟一键三连！'
          : ('本地预览：还差 ' + missing.join('、') + '（可点左下角「Toy调试」切换）'),
      });
    }

    if (!/^BV[0-9A-Za-z]{10}$/.test(bvid)) {
      return Promise.resolve({
        ok: false,
        isTriple: getCachedTriple(),
        liked: false,
        coined: false,
        favorited: false,
        missing: ['点赞', '投币', '收藏'],
        status: 'error',
        message: '尚未配置有效的配套视频 BV 号',
      });
    }

    // 若作者本人访问且允许作者自动解锁
    var authorBypassPromise = (c.autoUnlockForAuthor !== false && typeof toy.getAuthorRelation === 'function')
      ? Promise.resolve().then(function () { return toy.getAuthorRelation(); })
          .then(function (r) {
            var d = unwrap(r);
            return Boolean(d && truthy(d.isAuthor));
          }, function () { return false; })
      : Promise.resolve(false);

    return authorBypassPromise.then(function (isAuthor) {
      if (isAuthor) {
        writeFlag(CACHE_TRIPLE_KEY, true);
        return {
          ok: true,
          isTriple: true,
          liked: true,
          coined: true,
          favorited: true,
          missing: [],
          status: 'ok',
          message: '作者本人已自动解锁三连权益~',
        };
      }

      return isSupport(toy, 'getVideoUserActions').then(function (supported) {
        if (!supported || typeof toy.getVideoUserActions !== 'function') {
          return {
            ok: false,
            isTriple: getCachedTriple(),
            liked: false,
            coined: false,
            favorited: false,
            missing: ['点赞', '投币', '收藏'],
            status: 'unsupported',
            message: '当前客户端版本暂不支持三连检测，请升级 B 站 App~',
          };
        }

        return Promise.resolve()
          .then(function () { return toy.getVideoUserActions({ videos: [{ bvid: bvid }] }); })
          .then(function (res) {
            var sk = statusKind(res && res.status);
            if (sk) {
              return {
                ok: false,
                isTriple: getCachedTriple(),
                liked: false,
                coined: false,
                favorited: false,
                missing: ['点赞', '投币', '收藏'],
                status: sk,
                message: sk === 'not_logged_in' ? '请先登录 B 站账号后再验证三连哦~' : '三连状态查询失败，请稍后再试',
              };
            }
            var d = unwrap(res);
            var items = (d && d.items) || (res && res.items) || [];
            var it = null;
            for (var i = 0; i < items.length; i++) {
              var x = items[i] || {};
              if (String(x.bvid || (x.ref && x.ref.bvid) || '') === bvid) {
                it = x;
                break;
              }
            }
            if (!it) it = items[0];
            if (!it) {
              return {
                ok: false,
                isTriple: getCachedTriple(),
                liked: false,
                coined: false,
                favorited: false,
                missing: ['点赞', '投币', '收藏'],
                status: 'error',
                message: '未获取到该视频的互动记录，请先去视频页三连~',
              };
            }
            var ik = statusKind(it.status);
            if (ik) {
              return {
                ok: false,
                isTriple: getCachedTriple(),
                liked: false,
                coined: false,
                favorited: false,
                missing: ['点赞', '投币', '收藏'],
                status: ik,
                message: ik === 'not_logged_in' ? '请先登录 B 站账号~' : '视频互动状态读取失败',
              };
            }
            var liked = truthy(it.liked) || truthy(it.like);
            var coined = Number(it.coinCount || it.coin_count || 0) > 0;
            var favorited = truthy(it.favorited) || truthy(it.favoured) || truthy(it.favorite);
            var missing = [];
            if (!liked) missing.push('点赞');
            if (!coined) missing.push('投币');
            if (!favorited) missing.push('收藏');
            var isTriple = missing.length === 0;
            if (isTriple) writeFlag(CACHE_TRIPLE_KEY, true);

            var doneParts = [];
            if (liked) doneParts.push('点赞✓');
            if (coined) doneParts.push('投币✓');
            if (favorited) doneParts.push('收藏✓');

            var msg = isTriple
              ? '🎉 一键三连验证通过！'
              : ((doneParts.length ? ('已完成 ' + doneParts.join(' ') + '，') : '') + '还差「' + missing.join('、') + '」哦~');

            return {
              ok: true,
              isTriple: isTriple,
              liked: liked,
              coined: coined,
              favorited: favorited,
              missing: missing,
              status: 'ok',
              message: msg,
            };
          })
          .catch(function (err) {
            var ek = errKind(err);
            return {
              ok: false,
              isTriple: getCachedTriple(),
              liked: false,
              coined: false,
              favorited: false,
              missing: ['点赞', '投币', '收藏'],
              status: ek,
              message: ek === 'not_logged_in'
                ? '请先登录 B 站账号~'
                : (ek === 'rate_limited' ? '请求有点频繁，请稍等几秒再验证~' : '三连检测暂时不可用，请稍后再试'),
            };
          });
      });
    });
  }

  // ── 站内跳转 UP 主空间 / 关联视频页 ──
  function openAuthorSpace() {
    var uid = String(getConfig().authorUid || '').trim();
    var toy = getToySdk();
    if (toy && typeof toy.navigate === 'function' && uid) {
      return Promise.resolve()
        .then(function () { return toy.navigate({ type: 'space', id: uid }); })
        .catch(function () {
          try { window.open('https://space.bilibili.com/' + uid, '_blank', 'noopener'); } catch (_) {}
        });
    }
    if (uid) {
      try { window.open('https://space.bilibili.com/' + uid, '_blank', 'noopener'); } catch (_) {}
    }
    return Promise.resolve();
  }

  function openVideoPage(customBvid) {
    var bvid = String(customBvid || getConfig().videoBvid || '').trim();
    var toy = getToySdk();
    if (toy && typeof toy.navigate === 'function' && bvid) {
      return Promise.resolve()
        .then(function () { return toy.navigate({ type: 'video', id: bvid }); })
        .catch(function () {
          try { window.open('https://www.bilibili.com/video/' + bvid, '_blank', 'noopener'); } catch (_) {}
        });
    }
    if (bvid) {
      try { window.open('https://www.bilibili.com/video/' + bvid, '_blank', 'noopener'); } catch (_) {}
    }
    return Promise.resolve();
  }

  function shareToy() {
    var toy = getToySdk();
    if (toy && typeof toy.share === 'function') {
      return Promise.resolve().then(function () { return toy.share(); }).catch(function () {});
    }
    return Promise.resolve(false);
  }

  // ── 排行榜封装（含 307044 限流保护） ──
  function submitScore(board, score) {
    var toy = getToySdk();
    if (!toy || typeof toy.submitScore !== 'function') return Promise.resolve({ ok: false, unsupported: true });
    if (Date.now() - lastRateLimitAt < 8000) return Promise.resolve({ ok: false, rateLimited: true });
    var intScore = Math.max(0, Math.round(Number(score) || 0));
    var boardId = board || getConfig().rankBoard || 'board_1';
    return Promise.resolve()
      .then(function () { return toy.submitScore(boardId, intScore); })
      .then(function (r) { return { ok: true, data: r }; })
      .catch(function (err) {
        if (errKind(err) === 'rate_limited') lastRateLimitAt = Date.now();
        return { ok: false, error: err };
      });
  }

  function getRankList(board, period, limit) {
    var toy = getToySdk();
    if (!toy || typeof toy.getRankList !== 'function') return Promise.resolve({ ok: false, unsupported: true, list: [] });
    var boardId = board || getConfig().rankBoard || 'board_1';
    return Promise.resolve()
      .then(function () { return toy.getRankList(boardId, period || 'total', limit || 30); })
      .then(function (res) {
        var d = unwrap(res);
        var list = (d && (d.list || d.items || d.ranks)) || (Array.isArray(d) ? d : []);
        return { ok: true, list: list };
      })
      .catch(function (err) {
        if (errKind(err) === 'rate_limited') lastRateLimitAt = Date.now();
        return { ok: false, error: err, list: [] };
      });
  }

  function getMyRank(board, period) {
    var toy = getToySdk();
    if (!toy || typeof toy.getMyRank !== 'function') return Promise.resolve({ ok: false, unsupported: true, data: null });
    var boardId = board || getConfig().rankBoard || 'board_1';
    return Promise.resolve()
      .then(function () { return toy.getMyRank(boardId, period || 'total'); })
      .then(function (res) { return { ok: true, data: unwrap(res) }; })
      .catch(function (err) {
        if (errKind(err) === 'rate_limited') lastRateLimitAt = Date.now();
        return { ok: false, error: err, data: null };
      });
  }

  // ── 页面切回自动触发复检 ──
  function handleLeave() {
    if (!hiddenAt) hiddenAt = Date.now();
  }
  function handleReturn() {
    if (!hiddenAt) return;
    var awayMs = Date.now() - hiddenAt;
    hiddenAt = 0;
    if (awayMs < 350) return;
    for (var i = 0; i < returnListeners.length; i++) {
      try { returnListeners[i](); } catch (_) {}
    }
  }
  window.addEventListener('blur', handleLeave);
  window.addEventListener('focus', handleReturn);
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) handleLeave();
    else handleReturn();
  });

  function onReturnFromExternal(fn) {
    if (typeof fn === 'function') returnListeners.push(fn);
  }

  // ── 非 B 站环境本地调试面板（线上 B 站 Toy 环境自动隐藏） ──
  function mountDevToolbar(onStateChange) {
    if (isInToy() || isHostedOnBili()) return;
    if (document.getElementById('biliToyDevBar')) return;

    var wrap = document.createElement('div');
    wrap.id = 'biliToyDevBar';
    wrap.style.cssText = 'position:fixed;left:10px;bottom:10px;z-index:99999;font-family:-apple-system,BlinkMacSystemFont,"PingFang SC",sans-serif;font-size:12px;';

    var toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.textContent = '🧪 Toy调试';
    toggle.style.cssText = 'background:rgba(251,114,153,0.92);color:#fff;border:1.5px solid #fff;border-radius:999px;padding:5px 11px;font-weight:800;font-size:11px;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,0.35);';

    var panel = document.createElement('div');
    panel.style.cssText = 'display:none;margin-bottom:6px;background:rgba(20,24,36,0.95);color:#fff;border:1px solid rgba(251,114,153,0.6);border-radius:12px;padding:10px 12px;min-width:210px;box-shadow:0 10px 28px rgba(0,0,0,0.5);';

    function renderPanel() {
      var m = readMock();
      panel.innerHTML =
        '<div style="font-weight:800;color:#fb7299;margin-bottom:6px;">B站 Toy 本地模拟（仅本地可见）</div>' +
        '<label style="display:flex;align-items:center;gap:6px;margin:4px 0;cursor:pointer;"><input type="checkbox" data-k="follow" ' + (m.follow ? 'checked' : '') + '> 已关注 UP主 (' + (getConfig().authorName || '') + ')</label>' +
        '<label style="display:flex;align-items:center;gap:6px;margin:4px 0;cursor:pointer;"><input type="checkbox" data-k="like" ' + (m.like ? 'checked' : '') + '> 已点赞视频</label>' +
        '<label style="display:flex;align-items:center;gap:6px;margin:4px 0;cursor:pointer;"><input type="checkbox" data-k="coin" ' + (m.coin ? 'checked' : '') + '> 已投币视频</label>' +
        '<label style="display:flex;align-items:center;gap:6px;margin:4px 0;cursor:pointer;"><input type="checkbox" data-k="fav" ' + (m.fav ? 'checked' : '') + '> 已收藏视频</label>' +
        '<div style="display:flex;gap:6px;margin-top:8px;">' +
        '<button type="button" data-act="triple" style="flex:1;background:#fb7299;color:#fff;border:none;border-radius:6px;padding:4px 6px;font-size:11px;font-weight:800;cursor:pointer;">一键三连+关注</button>' +
        '<button type="button" data-act="reset" style="flex:1;background:#334155;color:#e2e8f0;border:none;border-radius:6px;padding:4px 6px;font-size:11px;font-weight:700;cursor:pointer;">重置</button>' +
        '</div>';

      panel.querySelectorAll('input[data-k]').forEach(function (inp) {
        inp.onchange = function () {
          var cur = readMock();
          cur[inp.dataset.k] = inp.checked;
          writeMock(cur);
          writeFlag(CACHE_FOLLOW_KEY, cur.follow);
          writeFlag(CACHE_TRIPLE_KEY, cur.like && cur.coin && cur.fav);
          if (typeof onStateChange === 'function') onStateChange(cur);
        };
      });
      var btnTriple = panel.querySelector('[data-act="triple"]');
      if (btnTriple) {
        btnTriple.onclick = function () {
          var cur = { follow: true, like: true, coin: true, fav: true };
          writeMock(cur);
          writeFlag(CACHE_FOLLOW_KEY, true);
          writeFlag(CACHE_TRIPLE_KEY, true);
          renderPanel();
          if (typeof onStateChange === 'function') onStateChange(cur);
        };
      }
      var btnReset = panel.querySelector('[data-act="reset"]');
      if (btnReset) {
        btnReset.onclick = function () {
          var cur = { follow: false, like: false, coin: false, fav: false };
          writeMock(cur);
          writeFlag(CACHE_FOLLOW_KEY, false);
          writeFlag(CACHE_TRIPLE_KEY, false);
          renderPanel();
          if (typeof onStateChange === 'function') onStateChange(cur);
        };
      }
    }

    toggle.onclick = function () {
      var open = panel.style.display === 'block';
      panel.style.display = open ? 'none' : 'block';
      if (!open) renderPanel();
    };

    wrap.appendChild(panel);
    wrap.appendChild(toggle);
    document.body.appendChild(wrap);
  }

  initSafeArea();

  window.BiliToyBridge = {
    getConfig: getConfig,
    isInToy: isInToy,
    getCachedFollow: getCachedFollow,
    getCachedTriple: getCachedTriple,
    checkFollow: checkFollow,
    checkTriple: checkTriple,
    openAuthorSpace: openAuthorSpace,
    openVideoPage: openVideoPage,
    shareToy: shareToy,
    submitScore: submitScore,
    getRankList: getRankList,
    getMyRank: getMyRank,
    onReturnFromExternal: onReturnFromExternal,
    mountDevToolbar: mountDevToolbar,
  };
})();
