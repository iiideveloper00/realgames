import { clamp } from '../core/math'
import { Tape, Voice, type Track } from './tape'
// 音效全部即時合成：旋翼、渦輪、風、浪、雨、雷、絞車、警示。配樂是串流音檔，載不到就用內建的合成配樂。
type Ctx = AudioContext | OfflineAudioContext
/** 只用來裝聲音資料的那一半 */ type Buf = Pick<BaseAudioContext, 'sampleRate' | 'createBuffer'>
const noise = (c: Buf, sec: number, brown = 0) => { const n = Math.floor(c.sampleRate * sec), b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0); let l = 0; for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1; l = brown ? (l + w * 0.05) / 1.02 : w; d[i] = brown ? l * 4 : w } const f = Math.floor(n * 0.05); for (let i = 0; i < f; i++) { const k = i / f; d[i] = d[i] * k + d[n - f + i] * (1 - k) } return b }
/** 旋翼拍擊循環：16 拍／秒，每片槳葉略有差異 */
function slap(c: Buf) { const sr = c.sampleRate, P = 15, n = sr, b = c.createBuffer(1, n, sr), d = b.getChannelData(0); let lp = 0, lp2 = 0; for (let i = 0; i < n; i++) { const t = i / sr * P, k = Math.floor(t), f = t - k, blade = k % 5, a = [1, 0.86, 0.95, 0.82, 0.92][blade], env = Math.exp(-f * 5.5) * Math.min(1, f * 40), th = f / P; lp += ((Math.random() * 2 - 1) - lp) * 0.09; lp2 += (lp - lp2) * 0.16; d[i] = a * env * (Math.sin(2 * Math.PI * (74 * th - 210 * th * th)) * 0.75 + (lp - lp2) * 2.2) + lp2 * 0.5 } return b }
export class Sound {
  c: AudioContext | null = null; master!: GainNode; sfx!: GainNode; mus!: GainNode; music: Music | null = null; tape: Tape | null = null; voice = new Voice(); vox!: GainNode; /** 在主畫面或結算 */ home = true; vol = { sfx: 0.9, music: 0.6, voice: 0.9 }
  private L: Record<string, { g: GainNode; f?: BiquadFilterNode; s: AudioBufferSourceNode | OscillatorNode }> = {}; private nb!: AudioBuffer; private bb!: AudioBuffer; private alarmT = 0
  private pre: [AudioBuffer, AudioBuffer, AudioBuffer] | null = null
  /** 載入時先把雜訊和旋翼聲算好，第一次觸控就不會頓 */
  prep() { if (this.c) return; /* 還在載入就按下去的人：那時已經接好了 */ try { const c: Buf = { sampleRate: 44100, createBuffer: (n, length, sampleRate) => new AudioBuffer({ numberOfChannels: n, length, sampleRate }) }; this.pre = [noise(c, 3), noise(c, 5, 1), slap(c)]; this.raw = this.wire(); void this.raw.suspend() } catch { /* 舊瀏覽器：等第一次觸控再算 */ } }
  private raw: AudioContext | null = null
  /** 必須在第一次觸控裡呼叫（iOS） */
  start() {
    if (this.held) return
    if (this.c) { if (!this.held) { void this.c.resume().catch(() => {}); this.tape?.kick() } return } const c = (this.c = this.raw ?? this.wire()); this.raw = null; void c.resume(); this.music!.start(); this.setVol()
  }
  private wire() {
    const c: AudioContext = new (window.AudioContext || (window as any).webkitAudioContext)(); this.master = c.createGain(); const cp = c.createDynamicsCompressor(); cp.threshold.value = -16; cp.ratio.value = 5; const pre = c.createGain(); pre.gain.value = 0.62; /* 最後一道軟削波：近雷也不會超過 0 dBFS */ const sh = c.createWaveShaper(), cv = new Float32Array(2049); for (let i = 0; i < 2049; i++) { const x = (i - 1024) / 1024 * 4, a = Math.abs(x); cv[i] = Math.sign(x) * (a < 0.6 ? a : 0.6 + 0.3 * Math.tanh((a - 0.6) / 0.3)) } sh.curve = cv; const sc = c.createGain(); sc.gain.value = 0.25; this.master.connect(cp).connect(pre).connect(sc).connect(sh).connect(c.destination); this.sfx = c.createGain(); this.mus = c.createGain(); this.sfx.connect(this.master); this.mus.connect(this.master)
    const [nb, bb, sl] = this.pre ?? [noise(c, 3), noise(c, 5, 1), slap(c)]; this.nb = nb; this.bb = bb; this.pre = null; const L = (n: string, b: AudioBuffer, type: BiquadFilterType, f: number, q = 0.7) => { const s = c.createBufferSource(); s.buffer = b; s.loop = true; const fl = c.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q; const g = c.createGain(); g.gain.value = 0; s.connect(fl).connect(g).connect(this.sfx); s.start(0, Math.random()); this.L[n] = { g, f: fl, s } }
    L('rotor', sl, 'lowpass', 900); L('wash', this.nb, 'bandpass', 420, 0.5); L('wind', this.nb, 'bandpass', 700, 0.8); L('sea', this.bb, 'lowpass', 520); L('rain', this.nb, 'highpass', 3800); L('winch', this.nb, 'bandpass', 1500, 6)
    const O = (n: string, f: number, type: OscillatorType) => { const s = c.createOscillator(); s.type = type; s.frequency.value = f; const fl = c.createBiquadFilter(); fl.type = 'bandpass'; fl.frequency.value = f * 1.6; fl.Q.value = 2; const g = c.createGain(); g.gain.value = 0; s.connect(fl).connect(g).connect(this.sfx); s.start(); this.L[n] = { g, f: fl, s } }; O('turb', 1180, 'sawtooth'); O('turb2', 1772, 'sawtooth'); O('motor', 138, 'sawtooth'); this.music = new Music(c, this.mus); this.tape = new Tape(c, this.mus); this.vox = c.createGain(); this.vox.connect(this.master); return c
  }
  setVol() { if (!this.c) return; this.sfx.gain.value = this.vol.sfx; this.mus.gain.value = this.vol.music * 2.6; if (this.vox) this.vox.gain.value = this.vol.voice * 2 }
  private held = false
  suspend(on: boolean) { this.held = on; this.tape?.hold(on); if (on) this.voice.stop(); if (this.c) void (on ? this.c.suspend() : this.c.resume()).catch(() => {}) }
  /** 短音效最多同時 24 個；停住的時候不排，不然會累積起來一次響 */ private live = 0; private room(n: AudioScheduledSourceNode) { if (this.held || this.live >= 24) return false; this.live++; n.onended = () => { this.live-- }; return true }
  private set(n: string, g: number, f?: number, r?: number) { const l = this.L[n], t = this.c!.currentTime; l.g.gain.setTargetAtTime(g, t, 0.08); if (f && l.f) l.f.frequency.setTargetAtTime(f, t, 0.1); if (r && 'playbackRate' in l.s) l.s.playbackRate.setTargetAtTime(r, t, 0.12) }
  update(dt: number, o: { rpm: number; power: number; speed: number; wind: number; agl: number; hs: number; rain: number; inside: boolean; winch: number; alarm: number; duck: number }) {
    if (!this.c) return; const k = o.duck, ins = o.inside ? 0.6 : 1
    this.set('rotor', o.rpm * (0.34 + 0.34 * o.power) * k, o.inside ? 420 : 750 + 900 * o.power, 0.35 + 0.65 * o.rpm + 0.05 * (o.power - 0.5)); this.set('wash', o.rpm * (0.05 + 0.10 * clamp(1.2 - o.agl / 30)) * ins * k, 420); this.set('turb', o.rpm * 0.010 * k); this.set('turb2', o.rpm * 0.006 * k); for (const [n, f] of [['turb', 1180], ['turb2', 1772]] as const) (this.L[n].s as OscillatorNode).frequency.setTargetAtTime(f * (0.3 + 0.7 * o.rpm) * (0.985 + 0.03 * o.power), this.c.currentTime, 0.2)
    this.set('wind', clamp((o.wind + o.speed * 0.5) / 40) * 0.14 * k, 380 + (o.wind + o.speed) * 16); this.set('sea', clamp(o.hs / 6 + 0.12) * clamp(1.15 - o.agl / 130, 0.15, 1) * 0.75 * ins * k, 320 + 420 * clamp(1 - o.agl / 60)); this.set('rain', o.rain * (o.inside ? 0.09 : 0.05) * k, o.inside ? 2200 : 4200); this.set('winch', Math.abs(o.winch) * 0.05 * k); this.set('motor', Math.abs(o.winch) * 0.055 * k); (this.L.motor.s as OscillatorNode).frequency.setTargetAtTime(o.winch > 0 ? 150 : 118, this.c.currentTime, 0.05)
    if (o.alarm > 0) { this.alarmT -= dt; if (this.alarmT < 0) { this.alarmT = o.alarm > 1 ? 0.28 : 0.75; this.beep(o.alarm > 1 ? 1480 : 990, 0.09, 0.07) } }
    const m = this.music; if (m) { if (this.tape?.ok) { const w: Track = this.home || m.mood === 'win' ? 'home' : m.intensity > 0.9 ? 'climax' : m.mood === 'tense' ? 'storm' : 'flight'; this.tape.tick(w, w === 'home' ? 0.46 : 0.32 + 0.24 * m.intensity, w === 'home' || w === 'climax') } else if (this.tape?.known) m.tick() }
  }
  beep(f: number, d = 0.1, g = 0.1, type: OscillatorType = 'square', at = 0) { if (!this.c) return; const c = this.c, t = c.currentTime + at, o = c.createOscillator(); if (!this.room(o)) return; const a = c.createGain(); o.type = type; o.frequency.value = f; a.gain.setValueAtTime(0, t); a.gain.linearRampToValueAtTime(g, t + 0.008); a.gain.setValueAtTime(g, t + d); a.gain.exponentialRampToValueAtTime(0.0001, t + d + 0.04); o.connect(a).connect(this.sfx); o.start(t); o.stop(t + d + 0.06) }
  private burst(type: BiquadFilterType, f0: number, f1: number, d: number, g: number, at = 0, brown = false) { if (!this.c) return; const c = this.c, t = c.currentTime + at, s = c.createBufferSource(); if (!this.room(s)) return; s.buffer = brown ? this.bb : this.nb; s.loop = true; const f = c.createBiquadFilter(); f.type = type; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(f1, t + d); const a = c.createGain(); a.gain.setValueAtTime(0.0001, t); a.gain.linearRampToValueAtTime(g, t + 0.012); a.gain.exponentialRampToValueAtTime(0.0002, t + d); s.connect(f).connect(a).connect(this.sfx); s.start(t, Math.random() * 2); s.stop(t + d + 0.05) }
  thunder(dist: number) { const at = Math.min(7, dist / 340), k = clamp(1.3 - dist / 3800, 0.2, 1.2); if (dist < 1300) this.burst('highpass', 1800, 500, 0.35, 0.35 * k, at); this.burst('lowpass', 900 - dist * 0.15, 60, 3.4, 1.0 * k, at, true); for (let i = 0; i < 4; i++) this.burst('lowpass', 280, 50, 1.6 + Math.random() * 2, 0.6 * k * Math.random(), at + 0.3 + Math.random() * 2.4, true) }
  splash(p = 1) { this.burst('lowpass', 2600, 300, 0.9, 0.30 * p); this.burst('bandpass', 900, 250, 1.3, 0.22 * p, 0.05) }
  thud(p = 1) { this.burst('lowpass', 420, 60, 0.35, 0.8 * p, 0, true); this.beep(70, 0.06, 0.25 * p, 'sine') }
  crash() { this.burst('lowpass', 3500, 60, 2.2, 1.0); this.burst('bandpass', 2400, 300, 0.7, 0.5); this.thud(1) }
  creak(p = 1) { if (!this.c) return; const c = this.c, t = c.currentTime, o = c.createOscillator(); if (!this.room(o)) return; const f = c.createBiquadFilter(), g = c.createGain(); o.type = 'sawtooth'; o.frequency.setValueAtTime(70 + Math.random() * 40, t); o.frequency.linearRampToValueAtTime(48 + Math.random() * 70, t + 1.8); f.type = 'bandpass'; f.frequency.value = 340; f.Q.value = 9; g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.30 * p, t + 0.4); g.gain.exponentialRampToValueAtTime(0.0002, t + 2.1); o.connect(f).connect(g).connect(this.sfx); o.start(t); o.stop(t + 2.2) }
  radio() { this.burst('bandpass', 1900, 1700, 0.10, 0.10); this.beep(1210, 0.05, 0.035, 'sine', 0.08) }
  say(t: string) { return this.c && !this.held ? this.voice.say(this.c, this.vox, t) : 0 }
  good() { [587, 740, 880].forEach((f, i) => this.beep(f, 0.10, 0.075, 'triangle', i * 0.09)) }
  bad() { [392, 311].forEach((f, i) => this.beep(f, 0.18, 0.08, 'triangle', i * 0.16)) }
  click() { this.beep(520, 0.02, 0.05, 'triangle') }
  clip() { this.beep(2100, 0.015, 0.09, 'square'); this.beep(1500, 0.02, 0.08, 'square', 0.06) }
  /** 扣環、心跳、心電、電擊、蒸氣、落地 */
  hook() { this.beep(3100, 0.02, 0.10, 'square'); this.beep(2300, 0.03, 0.07, 'triangle', 0.05); this.burst('bandpass', 5200, 2600, 0.12, 0.10); this.heart(1) }
  heart(k = 1) { this.beep(58, 0.05, 0.34 * k, 'sine'); this.beep(48, 0.06, 0.24 * k, 'sine', 0.17) }
  ecg(vf: boolean) { this.beep(vf ? 820 : 988, vf ? 0.05 : 0.07, 0.045, 'sine') }
  shock() { this.beep(1600, 0.35, 0.03, 'sine'); this.burst('lowpass', 1800, 80, 0.3, 0.7, 0.42); this.beep(60, 0.1, 0.4, 'sine', 0.42) }
  steam() { this.burst('highpass', 2400, 5200, 1.5, 0.22); this.burst('bandpass', 900, 2400, 0.9, 0.16) }
  /** 山壁邊的陣風：由遠到近掃過來 */ gust(k = 0.5) { this.burst('bandpass', 420, 900, 1.9, 0.30 * k + 0.08, 0, true) }
  touch() { this.burst('lowpass', 500, 90, 0.22, 0.4, 0, true); this.burst('bandpass', 2600, 1400, 0.16, 0.05) }
  flare() { this.burst('bandpass', 700, 2600, 1.1, 0.12); this.burst('lowpass', 900, 200, 0.4, 0.25, 0.9) }
  get level() { return this.c?.state }
}
const hz = (n: number) => 440 * Math.pow(2, (n - 69) / 12)
/** 配樂：D 小調，依緊張程度疊加聲部（襯底 → 低音脈衝 → 弦樂斷奏 → 太鼓），長音旋律隨和弦走 */
export class Music {
  intensity = 0; mood: 'calm' | 'tense' | 'win' = 'calm'; private next = 0; private step = 0; private bus: GainNode; private wet: GainNode; private cv: ConvolverNode; private nb: AudioBuffer | null = null; private cur = 0
  constructor(private c: Ctx, out: AudioNode) { this.bus = c.createGain(); this.bus.gain.value = 0.9; this.bus.connect(out); this.cv = c.createConvolver(); this.wet = c.createGain(); this.wet.gain.value = 0.5; this.wet.connect(this.cv).connect(out) }
  /** 殘響和鼓的雜訊：真的輪到備用配樂時才算 */
  private warm() { const c = this.c, ir = c.createBuffer(2, c.sampleRate * 2.6, c.sampleRate); for (let k = 0; k < 2; k++) { const d = ir.getChannelData(k); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 2.8) } this.cv.buffer = ir; this.nb = noise(c, 1) }
  start(at = this.c.currentTime + 0.1) { this.next = at; this.step = 0 }
  tick(until = this.c.currentTime + 0.35) { if (this.next < this.c.currentTime - 1) this.next = this.c.currentTime + 0.05; while (this.next < until) { this.play(this.step, this.next); this.cur += (this.intensity - this.cur) * 0.08; this.next += 60 / (this.mood === 'calm' ? 84 : 96) / 2; this.step++ } }
  private v(f: number, t: number, d: number, g: number, type: OscillatorType, cut: number, a = 0.02, wet = 0.4, det = 0) { const c = this.c, o = c.createOscillator(), fl = c.createBiquadFilter(), e = c.createGain(); o.type = type; o.frequency.value = f; o.detune.value = det; fl.type = 'lowpass'; fl.frequency.setValueAtTime(cut, t); fl.frequency.linearRampToValueAtTime(cut * 0.55, t + d); e.gain.setValueAtTime(0.0001, t); e.gain.linearRampToValueAtTime(g, t + a); e.gain.setTargetAtTime(0.0001, t + Math.max(a, d * 0.6), d * 0.22); o.connect(fl).connect(e); e.connect(this.bus); if (wet) { const w = c.createGain(); w.gain.value = wet; e.connect(w).connect(this.wet) } o.start(t); o.stop(t + d * 1.6 + 0.1) }
  private drum(t: number, g: number, f = 62) { const c = this.c, o = c.createOscillator(), e = c.createGain(); o.frequency.setValueAtTime(f * 1.9, t); o.frequency.exponentialRampToValueAtTime(f, t + 0.09); e.gain.setValueAtTime(g, t); e.gain.exponentialRampToValueAtTime(0.0001, t + 0.55); o.connect(e); e.connect(this.bus); e.connect(this.wet); o.start(t); o.stop(t + 0.6); const s = c.createBufferSource(), l = c.createBiquadFilter(), h = c.createGain(); s.buffer = this.nb; l.type = 'lowpass'; l.frequency.value = 900; h.gain.setValueAtTime(g * 0.35, t); h.gain.exponentialRampToValueAtTime(0.0001, t + 0.07); s.connect(l).connect(h).connect(this.bus); s.start(t); s.stop(t + 0.1) }
  private play(s: number, t: number) {
    if (!this.nb) this.warm()
    const calm = this.mood !== 'tense', CH = this.mood === 'tense' ? [[38, 62, 65, 69], [34, 58, 62, 65], [31, 55, 58, 62], [33, 57, 61, 64]] : [[38, 62, 66, 69], [35, 59, 62, 66], [31, 55, 59, 62], [33, 57, 61, 64]], bar = Math.floor(s / 8), b = s % 8, ch = CH[bar % 4], I = this.cur, spb = calm ? 60 / 84 : 60 / 96
    if (b === 0) { for (const n of ch.slice(1)) for (const d of [-7, 6]) this.v(hz(n), t, spb * 4.4, 0.020, 'sawtooth', 620 + 900 * I, 0.8, 0.7, d); this.v(hz(ch[0]), t, spb * 4, 0.075, 'triangle', 400, 0.15, 0.1) }
    if (I > 0.25) { const g = Math.min(1, (I - 0.25) * 3); this.v(hz(ch[0] + (b % 4 === 3 ? 12 : 0)), t, 0.24, 0.085 * g * (b % 2 ? 0.7 : 1), 'sawtooth', 300 + 700 * I, 0.006, 0.05) }
    if (I > 0.5) { const g = (I - 0.5) * 2, P = [0, 1, 2, 1, 2, 0, 1, 2]; this.v(hz(ch[1 + P[b]] + 12), t, 0.16, 0.030 * g, 'sawtooth', 2400, 0.004, 0.5); if (b === 0 || b === 3 || b === 6) this.drum(t, 0.34 * g, b === 0 ? 52 : 66) }
    if (I > 0.8 && b % 2 === 1) this.drum(t, 0.10, 95)
    const M = [[0, 74, 3], [4, 73, 1], [6, 69, 2], [8, 71, 4], [14, 69, 2], [16, 67, 3], [20, 71, 2], [24, 69, 6]], M2 = [[0, 69, 4], [6, 70, 2], [8, 65, 4], [14, 67, 2], [16, 70, 3], [20, 69, 3], [24, 64, 3], [28, 69, 3]]
    if (Math.floor(bar / 4) % 2 === (calm ? 0 : 1) || this.mood === 'win') for (const [p, n, l] of calm ? M : M2) if (p === s % 32) { this.v(hz(n), t, spb * l * 0.5 + 0.7, 0.055, 'triangle', 2200, calm ? 0.01 : 0.12, 1); if (calm) this.v(hz(n + 12), t, 0.6, 0.012, 'sine', 5000, 0.004, 1) }
  }
}
