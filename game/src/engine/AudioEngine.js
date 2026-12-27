export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.volume = 0.7;
    this.enabled = false;
    this.paused = false;

    this.windGain = null;
    this.rainGain = null;
    this.caveGain = null;
    this.noiseBuffer = null;
    this.ambientTimer = 0;
  }

  unlock() {
    if (this.enabled && this.ctx) {
      if (this.ctx.state === 'suspended' && !this.paused) {
        this.ctx.resume().catch(() => {});
      }
      return;
    }
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.volume;
      this.masterGain.connect(this.ctx.destination);

      this.noiseBuffer = this._createPinkNoiseBuffer(3.0);
      this._startAmbientBeds();
      this.enabled = true;
    } catch {
      this.enabled = false;
    }
  }

  setVolume(val) {
    this.volume = Math.max(0, Math.min(1, val));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.05);
    }
  }

  setPaused(paused) {
    this.paused = paused;
    if (!this.ctx) return;
    if (paused) {
      this.ctx.suspend().catch(() => {});
    } else if (this.enabled) {
      this.ctx.resume().catch(() => {});
    }
  }

  _createPinkNoiseBuffer(seconds) {
    const sr = this.ctx.sampleRate;
    const len = Math.floor(sr * seconds);
    const buffer = this.ctx.createBuffer(1, len, sr);
    const data = buffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.08;
      b6 = white * 0.115926;
    }
    return buffer;
  }

  _startAmbientBeds() {
    const makeLoop = (freq, type, Q, initialGain) => {
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      src.loop = true;
      const filter = this.ctx.createBiquadFilter();
      filter.type = type;
      filter.frequency.value = freq;
      filter.Q.value = Q;
      const gain = this.ctx.createGain();
      gain.gain.value = initialGain;
      src.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);
      src.start();
      return gain;
    };

    this.windGain = makeLoop(320, 'bandpass', 0.8, 0.14);
    this.rainGain = makeLoop(1800, 'highpass', 0.5, 0.0);

    // Ominous low cave drone
    const osc = this.ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.value = 46;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 110;
    this.caveGain = this.ctx.createGain();
    this.caveGain.gain.value = 0.0;
    osc.connect(filter);
    filter.connect(this.caveGain);
    this.caveGain.connect(this.masterGain);
    osc.start();
  }

  updateAmbience(dt, { isCave, isNight, rainIntensity }) {
    if (!this.enabled || !this.ctx || this.paused) return;
    const t = this.ctx.currentTime;
    this.windGain.gain.setTargetAtTime(isCave ? 0.02 : (0.14 + rainIntensity * 0.18 + (isNight ? 0.04 : 0)), t, 0.4);
    this.rainGain.gain.setTargetAtTime(isCave ? 0.0 : rainIntensity * 0.25, t, 0.35);
    this.caveGain.gain.setTargetAtTime(isCave ? 0.16 : 0.0, t, 0.45);

    this.ambientTimer -= dt;
    if (this.ambientTimer <= 0) {
      if (isCave) {
        this._playWaterDrip();
        this.ambientTimer = 3.5 + Math.random() * 5;
      } else if (!isNight && rainIntensity < 0.4) {
        this._playBirdChirp();
        this.ambientTimer = 4 + Math.random() * 7;
      } else if (isNight) {
        if (Math.random() < 0.22) this.playCannibalScream(0.16);
        else this._playCricketChirp();
        this.ambientTimer = 3 + Math.random() * 6;
      } else {
        this.ambientTimer = 5;
      }
    }
  }

  _playBirdChirp() {
    if (!this.enabled) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    const base = 1800 + Math.random() * 1400;
    osc.frequency.setValueAtTime(base, t);
    osc.frequency.exponentialRampToValueAtTime(base * 1.4, t + 0.08);
    osc.frequency.exponentialRampToValueAtTime(base * 0.9, t + 0.16);
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(0.035, t + 0.03);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(t);
    osc.stop(t + 0.22);
  }

  _playCricketChirp() {
    if (!this.enabled) return;
    const t = this.ctx.currentTime;
    for (let i = 0; i < 3; i++) {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.value = 3900 + Math.random() * 300;
      const st = t + i * 0.09;
      g.gain.setValueAtTime(0.001, st);
      g.gain.linearRampToValueAtTime(0.02, st + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, st + 0.06);
      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(st);
      osc.stop(st + 0.07);
    }
  }

  _playWaterDrip() {
    if (!this.enabled) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(900 + Math.random() * 500, t);
    osc.frequency.exponentialRampToValueAtTime(2200, t + 0.07);
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(0.08, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.14);
    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(t);
    osc.stop(t + 0.15);
  }

  _playNoiseBurst(freq, duration, volume, filterType = 'bandpass', Q = 1.2) {
    if (!this.enabled || !this.noiseBuffer) return;
    const t = this.ctx.currentTime;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = filterType;
    filter.frequency.value = freq;
    filter.Q.value = Q;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(volume, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + duration);
    src.connect(filter);
    filter.connect(g);
    g.connect(this.masterGain);
    src.start(t, Math.random() * 1.5, duration);
  }

  _playTone(freqStart, freqEnd, duration, type = 'sine', volume = 0.18) {
    if (!this.enabled) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freqStart, t);
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), t + duration);
    g.gain.setValueAtTime(volume, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + duration);
    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(t);
    osc.stop(t + duration + 0.02);
  }

  playChop() {
    this._playTone(155, 58, 0.11, 'triangle', 0.34);
    this._playNoiseBurst(620, 0.09, 0.28, 'bandpass', 1.4);
  }

  playTreeFall() {
    this._playTone(95, 32, 0.85, 'sawtooth', 0.14);
    setTimeout(() => {
      this._playTone(72, 26, 0.45, 'triangle', 0.42);
      this._playNoiseBurst(180, 0.55, 0.42, 'lowpass', 1.0);
    }, 650);
  }

  playSwing() {
    this._playNoiseBurst(420, 0.14, 0.18, 'bandpass', 1.8);
  }

  playHitFlesh() {
    this._playTone(190, 52, 0.14, 'sawtooth', 0.24);
    this._playNoiseBurst(900, 0.12, 0.26, 'bandpass', 1.1);
  }

  playBlock() {
    this._playTone(540, 260, 0.12, 'square', 0.16);
    this._playNoiseBurst(1400, 0.08, 0.18, 'highpass', 1.0);
  }

  playFootstep(surface = 'grass') {
    const freq = surface === 'sand' ? 950 : surface === 'rock' ? 420 : surface === 'water' ? 1300 : 280;
    this._playNoiseBurst(freq + Math.random() * 120, 0.08, surface === 'water' ? 0.18 : 0.09, 'bandpass', 1.2);
  }

  playLighterFlick() {
    this._playTone(1950, 980, 0.04, 'square', 0.12);
    setTimeout(() => this._playNoiseBurst(2600, 0.11, 0.16, 'bandpass', 1.5), 40);
  }

  playSuitcaseSmash() {
    this._playTone(220, 75, 0.16, 'square', 0.2);
    this._playNoiseBurst(1100, 0.22, 0.3, 'bandpass', 0.9);
  }

  playBuildPlace() {
    this._playTone(300, 140, 0.14, 'triangle', 0.24);
    this._playNoiseBurst(500, 0.12, 0.2, 'bandpass', 1.0);
  }

  playBuildComplete() {
    this._playTone(320, 480, 0.18, 'triangle', 0.22);
    setTimeout(() => this._playTone(480, 640, 0.24, 'triangle', 0.22), 110);
  }

  playCraft() {
    this._playTone(420, 560, 0.14, 'triangle', 0.18);
    setTimeout(() => this._playNoiseBurst(800, 0.12, 0.16, 'bandpass', 1.4), 70);
  }

  playEat() {
    this._playNoiseBurst(750, 0.14, 0.18, 'bandpass', 1.6);
    setTimeout(() => this._playNoiseBurst(680, 0.12, 0.16, 'bandpass', 1.6), 140);
  }

  playDrink() {
    this._playTone(340, 580, 0.14, 'sine', 0.14);
    setTimeout(() => this._playTone(360, 520, 0.12, 'sine', 0.12), 140);
  }

  playCookSizzle() {
    this._playNoiseBurst(3200, 0.45, 0.14, 'highpass', 0.8);
  }

  playCannibalScream(vol = 0.28) {
    if (!this.enabled) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    const g = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(520 + Math.random() * 140, t);
    osc.frequency.exponentialRampToValueAtTime(920, t + 0.18);
    osc.frequency.exponentialRampToValueAtTime(240, t + 0.65);
    lfo.frequency.value = 18;
    lfoGain.gain.value = 45;
    lfo.connect(lfoGain);
    lfoGain.connect(osc.frequency);
    const filt = this.ctx.createBiquadFilter();
    filt.type = 'bandpass';
    filt.frequency.value = 950;
    filt.Q.value = 1.6;
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.06);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.72);
    osc.connect(filt);
    filt.connect(g);
    g.connect(this.masterGain);
    osc.start(t);
    lfo.start(t);
    osc.stop(t + 0.74);
    lfo.stop(t + 0.74);
  }

  playPlayerHurt() {
    this._playTone(130, 42, 0.22, 'sawtooth', 0.34);
    this._playNoiseBurst(360, 0.18, 0.24, 'lowpass', 1.0);
  }

  playThunder() {
    this._playNoiseBurst(120, 1.5, 0.42, 'lowpass', 0.6);
    this._playTone(68, 28, 1.2, 'triangle', 0.28);
  }

  playMolotovExplode() {
    this._playNoiseBurst(260, 0.9, 0.48, 'lowpass', 0.7);
    this._playTone(120, 34, 0.45, 'sawtooth', 0.32);
  }

  playBowShoot() {
    this._playTone(260, 95, 0.16, 'triangle', 0.24);
    this._playNoiseBurst(1900, 0.14, 0.16, 'bandpass', 2.0);
  }

  playUiClick() {
    this._playTone(580, 420, 0.05, 'sine', 0.1);
  }

  playBookPage() {
    this._playNoiseBurst(1700, 0.11, 0.14, 'bandpass', 1.4);
  }
}
