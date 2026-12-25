/* ------------------------------------------------------------------ *
 *  EMBERWOOD — procedural soundscape
 *  Everything is synthesised with Web Audio: no external samples.
 * ------------------------------------------------------------------ */

export class Soundscape {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.reverb = null;
    this.reverbSend = null;
    this.started = false;
    this.muted = false;
    this.paused = false;
    this.volume = 0.62;
    this.layers = {};
    this.crackleTimer = 0;
    this.heartTimer = 1;
    this.stepFlip = false;
    this.lastWhisper = 0;
  }

  init() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {}); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      const ctx = new AC();
      this.ctx = ctx;
      const master = ctx.createGain(); master.gain.value = this.muted ? 0 : this.volume;
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -16; comp.knee.value = 22; comp.ratio.value = 4; comp.attack.value = 0.01; comp.release.value = 0.28;
      master.connect(comp); comp.connect(ctx.destination);
      this.master = master;

      // reverb from a synthesised impulse
      const len = Math.floor(ctx.sampleRate * 3.0);
      const ir = ctx.createBuffer(2, len, ctx.sampleRate);
      for (let ch = 0; ch < 2; ch++) {
        const d = ir.getChannelData(ch);
        for (let i = 0; i < len; i++) {
          const t = i / len;
          d[i] = (Math.random() * 2 - 1) * Math.pow(1 - t, 2.6) * (1 - Math.exp(-i / 400));
        }
      }
      const conv = ctx.createConvolver(); conv.buffer = ir;
      const wet = ctx.createGain(); wet.gain.value = 0.5;
      conv.connect(wet); wet.connect(master);
      this.reverb = conv;

      // white-noise buffer
      const nb = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
      const nd = nb.getChannelData(0);
      for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
      this.noiseBuf = nb;
    } catch (e) {
      this.ctx = null;
    }
  }

  _now() { return this.ctx ? this.ctx.currentTime : 0; }

  _send(node, wet = 0.28) {
    if (!this.ctx || !this.reverb) return;
    const g = this.ctx.createGain(); g.gain.value = wet;
    node.connect(g); g.connect(this.reverb);
  }

  _noiseSource() {
    const src = this.ctx.createBufferSource(); src.buffer = this.noiseBuf; src.loop = true;
    return src;
  }

  startAmbience() {
    if (!this.ctx || this.started) return;
    this.started = true;
    const ctx = this.ctx;
    const bus = ctx.createGain(); bus.gain.value = 0.0001; bus.connect(this.master);
    bus.gain.exponentialRampToValueAtTime(0.9, ctx.currentTime + 2.2);
    this.ambientBus = bus;

    // low breathy drone
    const droneGain = ctx.createGain(); droneGain.gain.value = 0.085; droneGain.connect(bus);
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 180; lp.Q.value = 0.7; lp.connect(droneGain);
    for (const [f, g, type] of [[42.5, 0.36, 'sine'], [63.8, 0.2, 'sine'], [85.4, 0.13, 'triangle'], [127.1, 0.055, 'sine']]) {
      const o = ctx.createOscillator(); o.type = type; o.frequency.value = f;
      const og = ctx.createGain(); og.gain.value = g; o.connect(og); og.connect(lp); o.start();
      // slow uneasy detune
      const lfo = ctx.createOscillator(); lfo.frequency.value = 0.04 + Math.random() * 0.06;
      const lg = ctx.createGain(); lg.gain.value = 0.35 + Math.random() * 0.4; lfo.connect(lg); lg.connect(o.detune); lfo.start();
    }

    // wind through broken panes
    const wind = this._noiseSource();
    const wf = ctx.createBiquadFilter(); wf.type = 'bandpass'; wf.frequency.value = 340; wf.Q.value = 1.1;
    const wg = ctx.createGain(); wg.gain.value = 0.035;
    wind.connect(wf); wf.connect(wg); wg.connect(bus); wind.start();
    const wl = ctx.createOscillator(); wl.frequency.value = 0.07;
    const wlg = ctx.createGain(); wlg.gain.value = 140; wl.connect(wlg); wlg.connect(wf.frequency); wl.start();
    const wl2 = ctx.createOscillator(); wl2.frequency.value = 0.11;
    const wlg2 = ctx.createGain(); wlg2.gain.value = 0.018; wl2.connect(wlg2); wlg2.connect(wg.gain); wl2.start();
    this.layers.windGain = wg;

    // candle hiss
    const hiss = this._noiseSource();
    const hf = ctx.createBiquadFilter(); hf.type = 'highpass'; hf.frequency.value = 4200; hf.Q.value = 0.5;
    const hg = ctx.createGain(); hg.gain.value = 0.0;
    hiss.connect(hf); hf.connect(hg); hg.connect(bus); hiss.start();
    this.layers.hissGain = hg;

    // ghost whisper bed
    const whisper = this._noiseSource();
    const wpf = ctx.createBiquadFilter(); wpf.type = 'bandpass'; wpf.frequency.value = 1150; wpf.Q.value = 5.5;
    const wpg = ctx.createGain(); wpg.gain.value = 0.0;
    whisper.connect(wpf); wpf.connect(wpg); wpg.connect(bus); whisper.start();
    const wlfo = ctx.createOscillator(); wlfo.frequency.value = 0.7;
    const wlfog = ctx.createGain(); wlfog.gain.value = 420; wlfo.connect(wlfog); wlfog.connect(wpf.frequency); wlfo.start();
    const wlfo2 = ctx.createOscillator(); wlfo2.frequency.value = 4.3;
    const wlfog2 = ctx.createGain(); wlfog2.gain.value = 0.015; wlfo2.connect(wlfog2); wlfog2.connect(wpg.gain); wlfo2.start();
    this.layers.whisperGain = wpg;
    this.layers.whisperFilter = wpf;

    // sub dread
    const sub = ctx.createOscillator(); sub.type = 'sine'; sub.frequency.value = 33.5;
    const subG = ctx.createGain(); subG.gain.value = 0.0; sub.connect(subG); subG.connect(bus); sub.start();
    this.layers.subGain = subG;

    // warding flame roar
    const ward = this._noiseSource();
    const wdf = ctx.createBiquadFilter(); wdf.type = 'bandpass'; wdf.frequency.value = 820; wdf.Q.value = 0.65;
    const wdg = ctx.createGain(); wdg.gain.value = 0.0;
    ward.connect(wdf); wdf.connect(wdg); wdg.connect(bus); ward.start();
    const wdL = ctx.createOscillator(); wdL.frequency.value = 6.2;
    const wdLg = ctx.createGain(); wdLg.gain.value = 0.018; wdL.connect(wdLg); wdLg.connect(wdg.gain); wdL.start();
    const throb = ctx.createOscillator(); throb.type = 'triangle'; throb.frequency.value = 92;
    const throbG = ctx.createGain(); throbG.gain.value = 0; throb.connect(throbG); throbG.connect(bus); throb.start();
    this.layers.wardGain = wdg; this.layers.throbGain = throbG;
  }

  setMuted(m) {
    this.muted = m;
    if (this.master) this.master.gain.setTargetAtTime(m ? 0 : (this.paused ? 0.12 : this.volume), this.ctx.currentTime, 0.08);
  }

  setPaused(p) {
    this.paused = p;
    if (this.master) this.master.gain.setTargetAtTime(this.muted ? 0 : (p ? 0.1 : this.volume), this.ctx.currentTime, 0.12);
  }

  /* ---------------------------- one-shots ---------------------------- */

  _tone({ freq = 440, to = null, type = 'sine', dur = 0.4, gain = 0.12, attack = 0.008, when = 0, wet = 0.25, pan = 0 }) {
    if (!this.ctx) return;
    const ctx = this.ctx, t0 = ctx.currentTime + when;
    const o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(freq, t0);
    if (to) o.frequency.exponentialRampToValueAtTime(Math.max(20, to), t0 + dur);
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, gain), t0 + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + Math.max(attack + 0.02, dur));
    o.connect(g); g.connect(this.master);
    if (pan && ctx.createStereoPanner) { const p = ctx.createStereoPanner(); p.pan.value = pan; g.disconnect(); g.connect(p); p.connect(this.master); if (wet) this._send(p, wet); }
    else if (wet) this._send(g, wet);
    o.start(t0); o.stop(t0 + dur + 0.06);
  }

  _noise({ dur = 0.2, gain = 0.15, type = 'bandpass', freq = 1200, to = null, Q = 1, attack = 0.005, when = 0, wet = 0.22 }) {
    if (!this.ctx) return;
    const ctx = this.ctx, t0 = ctx.currentTime + when;
    const src = this._noiseSource();
    const f = ctx.createBiquadFilter(); f.type = type; f.frequency.setValueAtTime(freq, t0); f.Q.value = Q;
    if (to) f.frequency.exponentialRampToValueAtTime(Math.max(30, to), t0 + dur);
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, gain), t0 + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(f); f.connect(g); g.connect(this.master); if (wet) this._send(g, wet);
    src.start(t0, Math.random() * 1.5); src.stop(t0 + dur + 0.05);
  }

  footstep(surface = 'wood') {
    if (!this.ctx) return;
    this.stepFlip = !this.stepFlip;
    const base = surface === 'marble' ? 96 : surface === 'tile' ? 82 : 68;
    const f = base * (this.stepFlip ? 1.0 : 0.9);
    this._tone({ freq: f, to: f * 0.55, type: 'sine', dur: 0.16, gain: 0.2, attack: 0.004, wet: 0.12 });
    this._noise({ dur: surface === 'marble' || surface === 'tile' ? 0.11 : 0.14, gain: surface === 'marble' ? 0.075 : 0.055, type: 'lowpass', freq: surface === 'marble' ? 700 : 440, Q: 0.8, wet: 0.14 });
    if (surface === 'marble' || surface === 'tile') this._noise({ dur: 0.045, gain: 0.02, type: 'highpass', freq: 2600, Q: 0.8, when: 0.008, wet: 0.1 });
  }

  pickup() {
    if (!this.ctx) return;
    [587.33, 739.99, 880, 1174.66, 1479.98].forEach((f, i) => {
      this._tone({ freq: f, type: 'triangle', dur: 0.75 + i * 0.1, gain: 0.085 - i * 0.01, attack: 0.01, when: i * 0.075, wet: 0.4 });
      this._tone({ freq: f * 2.004, type: 'sine', dur: 0.45, gain: 0.024, when: i * 0.075 + 0.01, wet: 0.5 });
    });
    this._noise({ dur: 0.6, gain: 0.045, type: 'highpass', freq: 5200, Q: 0.7, when: 0.04, wet: 0.45 });
    this._tone({ freq: 146.83, type: 'sine', dur: 0.9, gain: 0.12, attack: 0.03, wet: 0.3 });
  }

  relight() {
    if (!this.ctx) return;
    this._noise({ dur: 0.2, gain: 0.22, type: 'bandpass', freq: 3800, to: 1700, Q: 0.7, wet: 0.15 });
    this._noise({ dur: 0.1, gain: 0.12, type: 'highpass', freq: 5000, when: 0.1, wet: 0.1 });
    this._noise({ dur: 0.65, gain: 0.18, type: 'bandpass', freq: 320, to: 860, Q: 0.6, when: 0.15, wet: 0.2 });
    this._tone({ freq: 220, to: 329.63, type: 'sine', dur: 0.8, gain: 0.09, attack: 0.12, when: 0.22, wet: 0.4 });
    this._tone({ freq: 659.25, type: 'triangle', dur: 0.9, gain: 0.055, when: 0.3, wet: 0.5 });
  }

  waxLow() {
    if (!this.ctx) return;
    this._tone({ freq: 98, to: 70, type: 'sine', dur: 0.5, gain: 0.09, attack: 0.04, wet: 0.3 });
  }

  wardStart() {
    if (!this.ctx) return;
    this._noise({ dur: 0.42, gain: 0.17, type: 'bandpass', freq: 650, to: 1500, Q: 0.8, wet: 0.2 });
    this._tone({ freq: 392, to: 523.25, type: 'triangle', dur: 0.5, gain: 0.045, attack: 0.05, wet: 0.5 });
  }

  attack() {
    if (!this.ctx) return;
    this._tone({ freq: 62, to: 28, type: 'sine', dur: 0.85, gain: 0.55, attack: 0.005, wet: 0.2 });
    this._noise({ dur: 0.7, gain: 0.3, type: 'lowpass', freq: 900, to: 160, Q: 0.8, wet: 0.35 });
    this._noise({ dur: 0.45, gain: 0.12, type: 'bandpass', freq: 2400, to: 900, Q: 4, wet: 0.4 });
    this._tone({ freq: 310, to: 180, type: 'sawtooth', dur: 0.5, gain: 0.04, wet: 0.5 });
  }

  banish() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    // rising flame swish, then a shriek dissolving into ash
    this._noise({ dur: 0.5, gain: 0.26, type: 'bandpass', freq: 500, to: 3000, Q: 0.8, wet: 0.35 });
    if (this.ctx.createOscillator) {
      const o = this.ctx.createOscillator(); o.type = 'sawtooth';
      o.frequency.setValueAtTime(1040, t + 0.12); o.frequency.exponentialRampToValueAtTime(155, t + 1.05);
      const lfo = this.ctx.createOscillator(); lfo.frequency.value = 21;
      const lg = this.ctx.createGain(); lg.gain.value = 55; lfo.connect(lg); lg.connect(o.frequency); lfo.start(t + 0.12); lfo.stop(t + 1.15);
      const f = this.ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.setValueAtTime(1500, t + 0.12); f.frequency.exponentialRampToValueAtTime(500, t + 1.0); f.Q.value = 5;
      const g = this.ctx.createGain(); g.gain.setValueAtTime(0.0001, t + 0.12); g.gain.exponentialRampToValueAtTime(0.2, t + 0.16); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.08);
      o.connect(f); f.connect(g); g.connect(this.master); this._send(g, 0.55);
      o.start(t + 0.12); o.stop(t + 1.15);
    }
    this._tone({ freq: 146.83, to: 73.42, type: 'sine', dur: 1.1, gain: 0.24, attack: 0.03, wet: 0.3 });
    this._noise({ dur: 1.1, gain: 0.14, type: 'highpass', freq: 3600, when: 0.35, wet: 0.4 });
    [587.33, 880, 1174.66].forEach((f, i) => this._tone({ freq: f, type: 'sine', dur: 1.2, gain: 0.045, when: 0.5 + i * 0.06, wet: 0.6 }));
  }

  sealBreak() {
    if (!this.ctx) return;
    const chord = [73.42, 110, 146.83, 174.61, 220, 293.66];
    chord.forEach((f, i) => {
      this._tone({ freq: f, type: i % 2 ? 'triangle' : 'sine', dur: 4.2, gain: 0.11 - i * 0.01, attack: 0.5, when: i * 0.05, wet: 0.55 });
      this._tone({ freq: f * 2.002, type: 'sine', dur: 2.6, gain: 0.03, attack: 0.7, when: 0.1 + i * 0.05, wet: 0.6 });
    });
    this._noise({ dur: 2.8, gain: 0.09, type: 'bandpass', freq: 500, to: 2400, Q: 0.8, attack: 0.7, wet: 0.5 });
    for (let b = 0; b < 3; b++) this._tone({ freq: 587.33, type: 'sine', dur: 1.4, gain: 0.035, when: 1.0 + b * 0.45, wet: 0.65 });
  }

  doorOpen() {
    if (!this.ctx) return;
    // iron hinges
    const ctx = this.ctx, t = ctx.currentTime;
    const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(58, t); o.frequency.linearRampToValueAtTime(86, t + 0.6); o.frequency.linearRampToValueAtTime(62, t + 1.5);
    const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 360; f.Q.value = 11;
    const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.13, t + 0.25); g.gain.exponentialRampToValueAtTime(0.0001, t + 2.1);
    o.connect(f); f.connect(g); g.connect(this.master); this._send(g, 0.45); o.start(t); o.stop(t + 2.2);
    this._noise({ dur: 2.2, gain: 0.14, type: 'lowpass', freq: 160, to: 420, Q: 0.7, attack: 0.25, wet: 0.3 });
    // dawn swell
    [146.83, 220, 293.66, 369.99, 440].forEach((fq, i) => this._tone({ freq: fq, type: 'sine', dur: 4.8, gain: 0.08, attack: 1.6, when: 0.5 + i * 0.08, wet: 0.6 }));
    this._noise({ dur: 3.5, gain: 0.075, type: 'highpass', freq: 2600, attack: 1.3, when: 0.6, wet: 0.55 });
  }

  win() {
    if (!this.ctx) return;
    const melody = [293.66, 369.99, 440, 587.33, 739.99, 880];
    melody.forEach((f, i) => {
      this._tone({ freq: f, type: 'triangle', dur: 2.6, gain: 0.1, attack: 0.06, when: i * 0.22, wet: 0.55 });
      this._tone({ freq: f / 2, type: 'sine', dur: 3.0, gain: 0.075, attack: 0.2, when: i * 0.22, wet: 0.4 });
    });
    [146.83, 220, 369.99, 440].forEach((f, i) => this._tone({ freq: f, type: 'sine', dur: 5.5, gain: 0.07, attack: 1.0, when: 0.2 + i * 0.08, wet: 0.65 }));
    this._noise({ dur: 4.0, gain: 0.05, type: 'highpass', freq: 5000, attack: 1.4, wet: 0.6 });
  }

  lose() {
    if (!this.ctx) return;
    [110, 103.8, 98, 92.5, 82.4, 61.7].forEach((f, i) => this._tone({ freq: f, to: f * 0.49, type: 'sawtooth', dur: 3.6, gain: 0.075, attack: 0.25, when: i * 0.16, wet: 0.55 }));
    this._tone({ freq: 44, to: 28, type: 'sine', dur: 4.0, gain: 0.4, attack: 0.1, wet: 0.25 });
    this._noise({ dur: 3.2, gain: 0.19, type: 'bandpass', freq: 900, to: 160, Q: 3.2, attack: 0.3, wet: 0.5 });
    this._noise({ dur: 1.4, gain: 0.2, type: 'lowpass', freq: 420, to: 80, when: 0.1, wet: 0.4 });
  }

  uiClick() {
    if (!this.ctx) return;
    this._tone({ freq: 520, to: 700, type: 'triangle', dur: 0.16, gain: 0.07, wet: 0.3 });
    this._noise({ dur: 0.06, gain: 0.04, type: 'highpass', freq: 3000, wet: 0.2 });
  }

  heartbeat(strength = 1) {
    if (!this.ctx) return;
    this._tone({ freq: 54, to: 38, type: 'sine', dur: 0.19, gain: 0.24 * strength, attack: 0.01, wet: 0.08 });
    this._tone({ freq: 48, to: 34, type: 'sine', dur: 0.2, gain: 0.16 * strength, attack: 0.01, when: 0.19, wet: 0.08 });
  }

  /* ---------------------------- per-frame mix ---------------------------- */

  update(dt, s = {}) {
    if (!this.ctx || !this.started) return;
    const ctx = this.ctx, now = ctx.currentTime;
    const lit = !!s.lit, raised = !!s.raised && lit;
    const nearest = s.nearestDist ?? 99;
    const warding = !!s.warding;
    const danger = s.danger ?? 0; // 0..1
    // candle hiss
    if (this.layers.hissGain) this.layers.hissGain.gain.setTargetAtTime(lit ? (raised ? 0.05 : 0.025) : 0, now, 0.15);
    // whispers rise as a ghost approaches
    const prox = Math.max(0, 1 - Math.max(0, nearest - 1.2) / 9.5);
    const wTarget = lit ? prox * 0.085 * (raised ? 0.55 : 1) : Math.min(0.16, 0.03 + prox * 0.12);
    if (this.layers.whisperGain) this.layers.whisperGain.gain.setTargetAtTime(wTarget, now, 0.25);
    if (this.layers.subGain) this.layers.subGain.gain.setTargetAtTime(prox * 0.12 + (danger > 0.4 ? 0.06 : 0) + (s.unlit ? 0.12 : 0), now, 0.35);
    if (this.layers.wardGain) this.layers.wardGain.gain.setTargetAtTime(warding ? 0.12 : 0, now, warding ? 0.08 : 0.22);
    if (this.layers.throbGain) this.layers.throbGain.gain.setTargetAtTime(warding ? 0.06 : 0, now, 0.1);
    if (this.layers.windGain) this.layers.windGain.gain.setTargetAtTime(s.paused ? 0.018 : 0.035, now, 0.6);

    // crackles from the wick
    if (lit) {
      this.crackleTimer -= dt * (raised ? 1.8 : 1);
      if (this.crackleTimer <= 0) {
        this.crackleTimer = 0.08 + Math.random() * 0.34;
        this._noise({ dur: 0.025 + Math.random() * 0.035, gain: 0.035 + Math.random() * 0.045, type: 'highpass', freq: 2200 + Math.random() * 2400, Q: 0.8, wet: 0.1 });
        if (Math.random() < 0.35) this._noise({ dur: 0.04, gain: 0.025, type: 'bandpass', freq: 700 + Math.random() * 600, Q: 1.2, wet: 0.08 });
      }
    }
    // heartbeat under pressure
    const hb = Math.max(danger, s.unlit ? 1 : 0, prox > 0.55 ? (prox - 0.55) / 0.45 * 0.85 : 0);
    if (hb > 0.2 && !s.paused) {
      this.heartTimer -= dt * (0.85 + hb * 0.9);
      if (this.heartTimer <= 0) {
        this.heartTimer = 1.15 - hb * 0.35;
        this.heartbeat(Math.min(1, hb));
      }
    } else this.heartTimer = Math.min(this.heartTimer, 0.6);
  }
}
