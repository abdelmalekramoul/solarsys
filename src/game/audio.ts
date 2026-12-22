import { clamp } from '../core/constants.ts';

/** All sound is made on the spot: filtered noise for engines and wind, a few tones for the instruments, slow chords for music. */
export class Sound {
  private ctx: AudioContext | null = null;
  private out!: GainNode; private musicOut!: GainNode; private noise!: AudioBuffer;
  private loops: Record<string, { gain: GainNode; filter: BiquadFilterNode; osc?: OscillatorNode }> = {};
  private next = 0; private chord = 0;
  volume = 0.7; music = true;

  /** Browsers allow sound only after the first click or key. */
  start() {
    if (this.ctx) { void this.ctx.resume(); return; }
    try { this.ctx = new AudioContext(); } catch { return; }
    const c = this.ctx, lim = c.createDynamicsCompressor();
    this.out = c.createGain(); this.out.connect(lim); lim.connect(c.destination);
    this.musicOut = c.createGain(); this.musicOut.gain.value = 0; this.musicOut.connect(this.out);
    this.noise = c.createBuffer(1, c.sampleRate * 3, c.sampleRate);
    const d = this.noise.getChannelData(0);
    for (let i = 0, b = 0; i < d.length; i++) { const w = Math.random() * 2 - 1; b = 0.985 * b + 0.12 * w; d[i] = b + w * 0.12; }
    const loop = (id: string, type: BiquadFilterType, f: number, q: number, tone?: [OscillatorType, number]) => {
      const gain = c.createGain(), filter = c.createBiquadFilter(), src = c.createBufferSource();
      gain.gain.value = 0; filter.type = type; filter.frequency.value = f; filter.Q.value = q;
      src.buffer = this.noise; src.loop = true; src.connect(filter); filter.connect(gain); gain.connect(this.out); src.start(0, Math.random() * 2);
      let osc: OscillatorNode | undefined;
      if (tone) { osc = c.createOscillator(); osc.type = tone[0]; osc.frequency.value = tone[1]; const g = c.createGain(); g.gain.value = 0.16; osc.connect(g); g.connect(filter); osc.start(); }
      this.loops[id] = { gain, filter, osc };
    };
    loop('main', 'lowpass', 260, 0.6, ['sawtooth', 42]);
    loop('lift', 'bandpass', 620, 0.7, ['sawtooth', 96]);
    loop('rcs', 'highpass', 2600, 0.5);
    loop('wind', 'bandpass', 480, 0.5);
    loop('drive', 'lowpass', 420, 6, ['triangle', 58]);
    loop('cabin', 'lowpass', 180, 0.4);
  }
  suspend(on: boolean) { if (this.ctx) void (on ? this.ctx.suspend() : this.ctx.resume()); }

  /** Called every frame with how hard everything is working. */
  update(s: { main: number; lift: number; rcs: number; wind: number; drive: number; pitch: number; inside: boolean; air: number; quiet: boolean }) {
    const c = this.ctx;
    if (!c) return;
    const t = c.currentTime, set = (id: string, g: number, f?: number, o?: number) => { const l = this.loops[id]; l.gain.gain.setTargetAtTime(s.quiet ? 0 : g, t, 0.06); if (f) l.filter.frequency.setTargetAtTime(f, t, 0.08); if (o) l.osc?.frequency.setTargetAtTime(o, t, 0.1); };
    this.out.gain.setTargetAtTime(this.volume, t, 0.05);
    // outside in space there is no air to carry sound: what is left comes through the hull
    const body = s.inside ? 0.75 : 0.45 + 0.55 * s.air;
    set('main', s.main * 0.85 * body, 90 + s.main * (140 + 520 * s.air), 34 + s.main * 20);
    set('lift', s.lift * 0.3 * body, 380 + s.lift * 420, 82 + s.lift * 40);
    set('rcs', s.rcs * 0.05 * body);
    set('wind', s.wind * 0.55, 300 + s.wind * 900);
    set('drive', s.drive * 0.4, 260 + s.pitch * 900, 44 + s.pitch * 90);
    set('cabin', 0.07 * (s.inside ? 1 : 0.35));
    this.musicOut.gain.setTargetAtTime(this.music ? 0.12 : 0, t, 1.5);
    if (this.music && t > this.next) this.pad(t);
  }
  private pad(t: number) {
    const c = this.ctx!, chords = [[110, 164.8, 246.9, 329.6], [98, 146.8, 220, 370], [82.4, 164.8, 207.7, 311.1], [123.5, 185, 246.9, 293.7], [73.4, 146.8, 220, 329.6]], notes = chords[this.chord++ % chords.length];
    this.next = t + 9;
    notes.forEach((f, i) => {
      const o = c.createOscillator(), o2 = c.createOscillator(), g = c.createGain(), lp = c.createBiquadFilter();
      o.type = 'triangle'; o2.type = 'sine'; o.frequency.value = f; o2.frequency.value = f * 1.004; lp.type = 'lowpass'; lp.frequency.value = 700;
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.16 / (1 + i * 0.35), t + 3.5 + i * 0.4); g.gain.linearRampToValueAtTime(0, t + 12.5);
      o.connect(lp); o2.connect(lp); lp.connect(g); g.connect(this.musicOut); o.start(t); o2.start(t); o.stop(t + 13); o2.stop(t + 13);
    });
  }
  tone(f: number, len = 0.09, vol = 0.12, type: OscillatorType = 'sine', slide = 1) {
    const c = this.ctx;
    if (!c) return;
    const o = c.createOscillator(), g = c.createGain(), t = c.currentTime;
    o.type = type; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * slide, t + len);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0008, t + len);
    o.connect(g); g.connect(this.out); o.start(t); o.stop(t + len + 0.02);
  }
  click() { this.tone(1150, 0.04, 0.06); }
  good() { this.tone(660, 0.16, 0.1); setTimeout(() => this.tone(990, 0.3, 0.1), 120); }
  bad() { this.tone(220, 0.22, 0.14, 'square'); }
  alarm() { this.tone(880, 0.12, 0.1, 'square'); setTimeout(() => this.tone(660, 0.12, 0.1, 'square'), 140); }
  thump(k: number) { this.burst(0.25 + clamp(k, 0, 1) * 0.5, 160, clamp(0.15 + k * 0.7, 0, 1)); this.tone(70, 0.3, 0.3 * clamp(k + 0.3, 0, 1), 'sine', 0.5); }
  boom() { this.burst(2.6, 420, 1); this.tone(60, 1.6, 0.6, 'sine', 0.35); }
  private burst(len: number, f: number, vol: number) {
    const c = this.ctx;
    if (!c) return;
    const s = c.createBufferSource(), g = c.createGain(), lp = c.createBiquadFilter(), t = c.currentTime;
    s.buffer = this.noise; lp.type = 'lowpass'; lp.frequency.setValueAtTime(f * 3, t); lp.frequency.exponentialRampToValueAtTime(f * 0.5, t + len);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + len);
    s.connect(lp); lp.connect(g); g.connect(this.out); s.start(t); s.stop(t + len);
  }
}
