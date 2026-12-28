// Offline 44.1 kHz MP3 audio manager for Douyin Xiaozhan container (no runtime Web Audio synthesis)

const SFX_PATHS = {
  insert: 'assets/audio/insert.mp3',
  clink: 'assets/audio/clink.mp3',
  win: 'assets/audio/win.mp3',
  eat: 'assets/audio/eat.mp3',
  slap: 'assets/audio/slap.mp3',
  jackpot: 'assets/audio/jackpot.mp3',
};

const BGM_PATH = 'assets/audio/bgm.mp3';

export function createAudioManager() {
  let muted = false;
  let visible = true;
  let bgm = null;
  let bgmStarted = false;
  let lastClinkAt = 0;
  const pools = {};

  function createPlayer(src, loop, volume) {
    if (typeof dy !== 'undefined' && typeof dy.createInnerAudioContext === 'function') {
      const ctx = dy.createInnerAudioContext();
      ctx.src = src;
      ctx.loop = Boolean(loop);
      ctx.volume = volume;
      if (typeof ctx.onError === 'function') {
        ctx.onError(function () {});
      }
      return {
        play: function () {
          try {
            if (!loop && typeof ctx.seek === 'function') ctx.seek(0);
            ctx.play();
          } catch (_) {}
        },
        pause: function () {
          try { ctx.pause(); } catch (_) {}
        },
        stop: function () {
          try { ctx.stop(); } catch (_) {}
        },
        destroy: function () {
          try { ctx.destroy(); } catch (_) {}
        },
      };
    }
    if (typeof Audio !== 'undefined') {
      const a = new Audio(src);
      a.loop = Boolean(loop);
      a.volume = volume;
      return {
        play: function () {
          try {
            if (!loop) a.currentTime = 0;
            const p = a.play();
            if (p && typeof p.catch === 'function') p.catch(function () {});
          } catch (_) {}
        },
        pause: function () {
          try { a.pause(); } catch (_) {}
        },
        stop: function () {
          try { a.pause(); } catch (_) {}
        },
        destroy: function () {
          try { a.pause(); } catch (_) {}
        },
      };
    }
    return { play: function () {}, pause: function () {}, stop: function () {}, destroy: function () {} };
  }

  function ensureBgm() {
    if (!bgm) {
      bgm = createPlayer(BGM_PATH, true, 0.28);
    }
    return bgm;
  }

  function startBgm() {
    if (muted || !visible) return;
    bgmStarted = true;
    ensureBgm().play();
  }

  function play(name) {
    if (muted || !visible) return;
    const src = SFX_PATHS[name];
    if (!src) return;
    const now = Date.now();
    if (name === 'clink') {
      if (now - lastClinkAt < 85) return;
      lastClinkAt = now;
    }
    if (!pools[name]) {
      pools[name] = [
        createPlayer(src, false, name === 'clink' ? 0.45 : 0.72),
        createPlayer(src, false, name === 'clink' ? 0.45 : 0.72),
      ];
      pools[name].idx = 0;
    }
    const list = pools[name];
    const p = list[list.idx % list.length];
    list.idx += 1;
    p.play();
  }

  function setVisible(isVis) {
    visible = Boolean(isVis);
    if (!visible) {
      if (bgm) bgm.pause();
    } else if (!muted && bgmStarted) {
      ensureBgm().play();
    }
  }

  function toggleMute() {
    muted = !muted;
    if (muted) {
      if (bgm) bgm.pause();
    } else if (visible) {
      startBgm();
    }
    return muted;
  }

  return {
    get muted() { return muted; },
    startBgm,
    play,
    setVisible,
    toggleMute,
  };
}
