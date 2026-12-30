/**
 * 2027 冲天炮 · 拟真烟花声学 Web Audio 引擎
 * 零外部音频依赖，纯程序化物理建模合成：
 * - 真实黑火药起爆瞬态 + 高楼峡谷多反射回声 (Convolver Reverb)
 * - 真实远处跨年背景烟花闷响与碎星噼啪声
 * - 冲天炮引信嘶嘶声、喷射推力低吼与空气哨音
 * - 擦墙火花滋滋声与元旦五声音阶庆贺钟鸣
 */
(function (global) {
  'use strict';

  class RocketAudio {
    constructor() {
      this.ctx = null;
      this.muted = false;
      this.noiseBuffer = null;
      this.reverbNode = null;
      this.masterGain = null;
      this.flightNodes = null;
      this.scrapeNodes = null;
    }

    init() {
      if (this.ctx) {
        if (this.ctx.state === 'suspended') {
          this.ctx.resume().catch(() => {});
        }
        return true;
      }
      const AC = global.AudioContext || global.webkitAudioContext;
      if (!AC) return false;
      this.ctx = new AC();

      // 总线 + 轻度压缩防爆音，让大型礼花既震撼又不破音
      const comp = this.ctx.createDynamicsCompressor();
      comp.threshold.value = -10;
      comp.knee.value = 18;
      comp.ratio.value = 6;
      comp.attack.value = 0.004;
      comp.release.value = 0.18;

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.muted ? 0 : 0.92;
      this.masterGain.connect(comp);
      comp.connect(this.ctx.destination);

      this._buildNoiseBuffer();
      this._buildCityReverb();
      return true;
    }

    setMuted(flag) {
      this.muted = !!flag;
      if (this.masterGain && this.ctx) {
        this.masterGain.gain.setTargetAtTime(this.muted ? 0 : 0.92, this.ctx.currentTime, 0.03);
      }
      if (this.muted) {
        this.stopFlightLoop();
        this.stopScrape();
      }
    }

    _buildNoiseBuffer() {
      const sr = this.ctx.sampleRate;
      const len = sr * 3.0;
      const buf = this.ctx.createBuffer(1, len, sr);
      const data = buf.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0;
      for (let i = 0; i < len; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.996 * b0 + white * 0.032;
        b1 = 0.982 * b1 + white * 0.036;
        b2 = 0.942 * b2 + white * 0.052;
        data[i] = Math.max(-1, Math.min(1, (b0 + b1 + b2 + white * 0.48) * 0.72));
      }
      this.noiseBuffer = buf;
    }

    /** 合成高楼夜空峡谷混响脉冲，让烟花爆炸有真实的空间回荡感 */
    _buildCityReverb() {
      const sr = this.ctx.sampleRate;
      const duration = 2.1;
      const len = Math.floor(sr * duration);
      const impulse = this.ctx.createBuffer(2, len, sr);
      for (let ch = 0; ch < 2; ch++) {
        const d = impulse.getChannelData(ch);
        let lp = 0;
        for (let i = 0; i < len; i++) {
          const t = i / len;
          const decay = Math.pow(1 - t, 2.7);
          const raw = (Math.random() * 2 - 1) * decay;
          // 空气吸收高频：越往后的回声越低沉
          lp = lp * 0.76 + raw * 0.24;
          d[i] = lp * 0.65;
        }
        // 模拟两次左右高楼墙面早期反射
        const tap1 = Math.floor(sr * (0.065 + ch * 0.012));
        const tap2 = Math.floor(sr * (0.145 + ch * 0.018));
        if (tap1 < len) d[tap1] += 0.32;
        if (tap2 < len) d[tap2] += 0.18;
      }
      this.reverbNode = this.ctx.createConvolver();
      this.reverbNode.buffer = impulse;
      const revGain = this.ctx.createGain();
      revGain.gain.value = 0.42;
      this.reverbNode.connect(revGain);
      revGain.connect(this.masterGain);
    }

    _createNoiseSource(loop = false) {
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      src.loop = loop;
      return src;
    }

    /** 摆钟经过 0° 中心线时的清脆黄铜机械咔哒 */
    playTick(isCenter) {
      if (this.muted || !this.init()) return;
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(isCenter ? 1380 : 720, t);
      osc.frequency.exponentialRampToValueAtTime(isCenter ? 540 : 320, t + 0.028);
      gain.gain.setValueAtTime(isCenter ? 0.045 : 0.018, t);
      gain.gain.exponentialRampToValueAtTime(0.0008, t + 0.032);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(t);
      osc.stop(t + 0.04);
    }

    /** 真实远处背景烟花声（夜空远距离低通闷响 + 轻微高空噼啪回声） */
    playDistantFirework(intensity = 0.6) {
      if (this.muted || !this.ctx || this.ctx.state !== 'running') return;
      const t = this.ctx.currentTime;
      const vol = Math.min(0.28, Math.max(0.06, intensity * 0.22));

      // 1. 远处低沉空气冲击闷响（空气衰减掉高频）
      const boom = this.ctx.createOscillator();
      const bg = this.ctx.createGain();
      boom.type = 'sine';
      boom.frequency.setValueAtTime(86 + Math.random() * 24, t);
      boom.frequency.exponentialRampToValueAtTime(28, t + 0.32);
      bg.gain.setValueAtTime(vol * 0.65, t);
      bg.gain.exponentialRampToValueAtTime(0.0008, t + 0.38);
      boom.connect(bg);
      bg.connect(this.masterGain);
      bg.connect(this.reverbNode);
      boom.start(t);
      boom.stop(t + 0.42);

      // 2. 远处炸开的气浪噪声
      const puff = this._createNoiseSource(false);
      const lp = this.ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(620 + Math.random() * 380, t);
      lp.frequency.exponentialRampToValueAtTime(140, t + 0.52);
      const pg = this.ctx.createGain();
      pg.gain.setValueAtTime(vol * 0.72, t);
      pg.gain.exponentialRampToValueAtTime(0.0008, t + 0.62);
      puff.connect(lp);
      lp.connect(pg);
      pg.connect(this.masterGain);
      pg.connect(this.reverbNode);
      puff.start(t);
      puff.stop(t + 0.66);

      // 3. 几颗若隐若现的远空碎星微响
      const sparks = 3 + Math.floor(Math.random() * 4);
      for (let i = 0; i < sparks; i++) {
        const delay = 0.16 + Math.random() * 0.42;
        const cSrc = this._createNoiseSource(false);
        const bp = this.ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(1400 + Math.random() * 1400, t + delay);
        bp.Q.value = 3.0;
        const cg = this.ctx.createGain();
        cg.gain.setValueAtTime(vol * 0.18, t + delay);
        cg.gain.exponentialRampToValueAtTime(0.0006, t + delay + 0.035);
        cSrc.connect(bp);
        bp.connect(cg);
        cg.connect(this.reverbNode);
        cSrc.start(t + delay);
        cSrc.stop(t + delay + 0.045);
      }
    }

    /** 点火发射：黑火药爆燃推力 + 低频冲击 + 窜天猴空气哨音 */
    playLaunch() {
      if (this.muted || !this.init()) return;
      const t = this.ctx.currentTime;

      // 1. 点火瞬间气浪低频冲击
      const thump = this.ctx.createOscillator();
      const thumpGain = this.ctx.createGain();
      thump.type = 'sine';
      thump.frequency.setValueAtTime(175, t);
      thump.frequency.exponentialRampToValueAtTime(36, t + 0.25);
      thumpGain.gain.setValueAtTime(0.45, t);
      thumpGain.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
      thump.connect(thumpGain);
      thumpGain.connect(this.masterGain);
      thump.start(t);
      thump.stop(t + 0.3);

      // 2. 猛烈火药喷射爆燃声（带城市空间回声）
      const blast = this._createNoiseSource(false);
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(880, t);
      bp.frequency.exponentialRampToValueAtTime(3200, t + 0.18);
      bp.Q.value = 1.05;
      const bGain = this.ctx.createGain();
      bGain.gain.setValueAtTime(0.42, t);
      bGain.gain.exponentialRampToValueAtTime(0.001, t + 0.36);
      blast.connect(bp);
      bp.connect(bGain);
      bGain.connect(this.masterGain);
      bGain.connect(this.reverbNode);
      blast.start(t);
      blast.stop(t + 0.4);

      this.startFlightLoop();
    }

    startFlightLoop() {
      if (this.muted || !this.ctx) return;
      this.stopFlightLoop();
      const t = this.ctx.currentTime;

      const jetSrc = this._createNoiseSource(true);
      const jetFilter = this.ctx.createBiquadFilter();
      jetFilter.type = 'bandpass';
      jetFilter.frequency.setValueAtTime(1250, t);
      jetFilter.Q.value = 1.4;
      const jetGain = this.ctx.createGain();
      jetGain.gain.setValueAtTime(0.001, t);
      jetGain.gain.linearRampToValueAtTime(0.18, t + 0.08);
      jetSrc.connect(jetFilter);
      jetFilter.connect(jetGain);
      jetGain.connect(this.masterGain);
      jetSrc.start(t);

      // 窜天猴真实高频啸叫 (带轻度泛音)
      const whistle = this.ctx.createOscillator();
      whistle.type = 'sine';
      whistle.frequency.setValueAtTime(560, t);
      const wGain = this.ctx.createGain();
      wGain.gain.setValueAtTime(0.001, t);
      wGain.gain.linearRampToValueAtTime(0.048, t + 0.12);
      whistle.connect(wGain);
      wGain.connect(this.masterGain);
      wGain.connect(this.reverbNode);
      whistle.start(t);

      this.flightNodes = { jetSrc, jetFilter, jetGain, whistle, wGain };
    }

    updateFlight(floor, speedRatio) {
      if (!this.flightNodes || !this.ctx || this.muted) return;
      const t = this.ctx.currentTime;
      const pitch = 560 + Math.min(floor, 220) * 4.0 + speedRatio * 160;
      const filterFreq = 1200 + Math.min(floor, 200) * 10 + speedRatio * 600;
      this.flightNodes.whistle.frequency.setTargetAtTime(pitch, t, 0.05);
      this.flightNodes.jetFilter.frequency.setTargetAtTime(filterFreq, t, 0.05);
    }

    stopFlightLoop() {
      if (!this.flightNodes || !this.ctx) return;
      const t = this.ctx.currentTime;
      const { jetSrc, jetGain, whistle, wGain } = this.flightNodes;
      try {
        jetGain.gain.cancelScheduledValues(t);
        jetGain.gain.setTargetAtTime(0.0001, t, 0.03);
        wGain.gain.cancelScheduledValues(t);
        wGain.gain.setTargetAtTime(0.0001, t, 0.03);
        jetSrc.stop(t + 0.12);
        whistle.stop(t + 0.12);
      } catch (_) {}
      this.flightNodes = null;
    }

    playFloorPass(floor) {
      if (this.muted || !this.ctx) return;
      const t = this.ctx.currentTime;

      if (floor === 100 || floor === 200 || floor === 500 || floor === 2027) {
        // 冲破百层：中国五声大调钟鸣和弦 + 一声喜庆礼花助兴
        [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((freq, idx) => {
          const osc = this.ctx.createOscillator();
          const g = this.ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, t + idx * 0.045);
          g.gain.setValueAtTime(0.095, t + idx * 0.045);
          g.gain.exponentialRampToValueAtTime(0.001, t + idx * 0.045 + 0.65);
          osc.connect(g);
          g.connect(this.masterGain);
          g.connect(this.reverbNode);
          osc.start(t + idx * 0.045);
          osc.stop(t + idx * 0.045 + 0.7);
        });
        return;
      }

      if (floor % 10 === 0) {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'sine';
        const scale = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
        osc.frequency.setValueAtTime(scale[Math.floor((floor / 10 - 1) % scale.length)], t);
        g.gain.setValueAtTime(0.072, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
        osc.connect(g);
        g.connect(this.masterGain);
        g.connect(this.reverbNode);
        osc.start(t);
        osc.stop(t + 0.26);
      } else {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(210 + Math.min(floor, 150) * 3.4, t);
        osc.frequency.exponentialRampToValueAtTime(115, t + 0.032);
        g.gain.setValueAtTime(0.018, t);
        g.gain.exponentialRampToValueAtTime(0.0008, t + 0.038);
        osc.connect(g);
        g.connect(this.masterGain);
        osc.start(t);
        osc.stop(t + 0.042);
      }
    }

    startScrape() {
      if (this.muted || !this.ctx || this.scrapeNodes) return;
      const t = this.ctx.currentTime;
      const src = this._createNoiseSource(true);
      const hp = this.ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.setValueAtTime(2900, t);
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(0.1, t);
      src.connect(hp);
      hp.connect(g);
      g.connect(this.masterGain);
      src.start(t);
      this.scrapeNodes = { src, g };
    }

    stopScrape() {
      if (!this.scrapeNodes || !this.ctx) return;
      const t = this.ctx.currentTime;
      try {
        this.scrapeNodes.g.gain.setTargetAtTime(0.0001, t, 0.02);
        this.scrapeNodes.src.stop(t + 0.08);
      } catch (_) {}
      this.scrapeNodes = null;
    }

    playRelayRing() {
      if (this.muted || !this.ctx) return;
      const t = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(660, t);
      osc.frequency.exponentialRampToValueAtTime(990, t + 0.14);
      g.gain.setValueAtTime(0.09, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
      osc.connect(g);
      g.connect(this.masterGain);
      g.connect(this.reverbNode);
      osc.start(t);
      osc.stop(t + 0.25);
    }

    /**
     * 超拟真多层次礼花炸裂声：
     * 起爆炮声（胸腔震感低频 + 瞬态爆裂音）+ 高楼峡谷回声 + 真实密集噼里啪啦碎星声
     */
    playFireworkExplosion(tier) {
      if (this.muted || !this.ctx) return;
      this.stopFlightLoop();
      this.stopScrape();

      const t = this.ctx.currentTime;
      const power = [0.52, 0.78, 1.0, 1.2][Math.min(3, tier)] || 0.75;

      // 1. 起爆瞬间清脆破空裂响 (sharp black-powder crack)
      const crack = this._createNoiseSource(false);
      const crackHp = this.ctx.createBiquadFilter();
      crackHp.type = 'bandpass';
      crackHp.frequency.setValueAtTime(1600, t);
      crackHp.Q.value = 0.7;
      const crackGain = this.ctx.createGain();
      crackGain.gain.setValueAtTime(0.55 * power, t);
      crackGain.gain.exponentialRampToValueAtTime(0.001, t + 0.09);
      crack.connect(crackHp);
      crackHp.connect(crackGain);
      crackGain.connect(this.masterGain);
      crackGain.connect(this.reverbNode);
      crack.start(t);
      crack.stop(t + 0.11);

      // 2. 低频礼花弹冲击波 (Sub-bass chest thump)
      const boom = this.ctx.createOscillator();
      const boomGain = this.ctx.createGain();
      boom.type = 'sine';
      boom.frequency.setValueAtTime(118 + tier * 14, t);
      boom.frequency.exponentialRampToValueAtTime(24, t + 0.45 + tier * 0.12);
      boomGain.gain.setValueAtTime(0.56 * power, t);
      boomGain.gain.exponentialRampToValueAtTime(0.001, t + 0.58 + tier * 0.15);
      boom.connect(boomGain);
      boomGain.connect(this.masterGain);
      boomGain.connect(this.reverbNode);
      boom.start(t);
      boom.stop(t + 0.76);

      // 3. 礼花球扩散气浪与峡谷回荡
      const burst = this._createNoiseSource(false);
      const lp = this.ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(2100 + tier * 520, t);
      lp.frequency.exponentialRampToValueAtTime(160, t + 0.8 + tier * 0.25);
      const burstGain = this.ctx.createGain();
      burstGain.gain.setValueAtTime(0.46 * power, t);
      burstGain.gain.exponentialRampToValueAtTime(0.001, t + 0.92 + tier * 0.28);
      burst.connect(lp);
      lp.connect(burstGain);
      burstGain.connect(this.masterGain);
      burstGain.connect(this.reverbNode);
      burst.start(t);
      burst.stop(t + 1.3);

      // 4. 真实密集“噼里啪啦”菊花/柳树碎星微爆群 (clustered crackle stars)
      const crackleCount = 12 + tier * 16;
      for (let i = 0; i < crackleCount; i++) {
        // 真实烟花的碎星在起爆后 0.22s ~ 1.4s 呈波次噼啪炸开
        const wave = i < crackleCount * 0.4 ? 0.18 + Math.random() * 0.35 : 0.48 + Math.random() * (0.65 + tier * 0.25);
        const cSrc = this._createNoiseSource(false);
        const bp = this.ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(2200 + Math.random() * 4200, t + wave);
        bp.Q.value = 2.8 + Math.random() * 2.0;
        const cg = this.ctx.createGain();
        const amp = (0.055 + Math.random() * 0.11) * power;
        cg.gain.setValueAtTime(amp, t + wave);
        cg.gain.exponentialRampToValueAtTime(0.0006, t + wave + 0.028 + Math.random() * 0.025);
        cSrc.connect(bp);
        bp.connect(cg);
        cg.connect(this.masterGain);
        cg.connect(this.reverbNode);
        cSrc.start(t + wave);
        cSrc.stop(t + wave + 0.06);
      }
    }
  }

  global.RocketAudio = RocketAudio;
})(window);
