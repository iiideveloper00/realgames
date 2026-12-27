import { clamp, smooth } from './math'
import { frame, Job, run, slice } from './slice'

/** 聲音：風、浪、雨、雷、鳥鳴與打擊全部即時合成；配樂是四段音檔交叉淡接 */
export type Track = 'soar' | 'hunt' | 'storm' | 'home' | 'chase' | 'dusk' | 'south' | 'lights'
const ALL: Track[] = ['soar', 'hunt', 'storm', 'home', 'chase', 'dusk', 'south', 'lights']
const RATE = 48000
export class GameAudio {
  ctx: AudioContext | null = null
  music = .7; sfx = 1
  private out!: GainNode; private sBus!: GainNode; private mBus!: GainNode; private aBus!: GainNode; private rev!: ConvolverNode
  private wh!: AudioBuffer; private pk!: AudioBuffer; private L: Record<string, { g: GainNode; f?: BiquadFilterNode; f2?: BiquadFilterNode; o?: OscillatorNode }> = {}
  private tracks: Partial<Record<Track, { el: HTMLAudioElement; g: GainNode }>> = {}; cur: Track | null = null; private next = { gull: 4, chirp: 2, kak: 0, thunder: 6 }
  get on() { return !!this.ctx && this.ctx.state === 'running' }

  private assembling?: Promise<void>
  private sleeping = false
  start() {   // 必須在觸控事件裡呼叫（iOS 規定）
    if (this.sleeping) return
    if (this.cx) { if (!document.hidden && (this.cx.state !== 'running' || this.muted())) this.resume(); return }
    const C = this.cx = new (window.AudioContext || (window as any).webkitAudioContext)(); void C.resume().catch(() => { }); const t0 = performance.now()
    // 只在這裡喚醒，其餘一小段一小段組起來，不擠在按下去那一刻
    this.assembling = frame().then(() => slice(this.assemble(C), () => 2)).then(() => { this.volume(this.music, this.sfx); if (document.hidden || this.sleeping) void C.suspend(); if (this.want) this.play(this.want); if (this.late && performance.now() - t0 < 300) this.tick() })
  }
  private cx: AudioContext | null = null; private want: Track | null = null; private late = false
  /** 在換場黑幕裡接好播放器。第一章只會用到首頁和飛行兩首。 */
  async prime(first: boolean) {
    await this.assembling
    if (!this.ctx) return
    for (const k of ALL) {
      if (this.tracks[k] || first && k !== 'soar' && k !== 'home') continue
      this.track(k)
      await frame()
    }
  }
  private track(k: Track) {
    if (this.tracks[k]) return this.tracks[k]!; const C = this.ctx!
    const el = new Audio(`./audio/${k}.m4a`); el.loop = true; el.preload = k === 'soar' || k === 'home' ? 'auto' : 'metadata'; if (k === 'south' || k === 'lights') el.addEventListener('error', () => { el.src = `./audio/${k === 'south' ? 'soar' : 'dusk'}.m4a`; if (this.cur === k && !document.hidden && !this.sleeping) void el.play().catch(() => { }) }, { once: true }); const g = C.createGain(); g.gain.value = 0; C.createMediaElementSource(el).connect(g).connect(this.mBus); return this.tracks[k] = { el, g }
  }
  /** 風、浪、雨的底噪和山谷殘響，停在首頁時一小段一小段先算好 */
  private raw: Float32Array[] = []; private job?: Job<void>
  prep() { return this.job ??= this.grind() }
  private *grind(): Job<void> {
    const S = RATE, N = 6000, wh = new Float32Array(S * 3), pk = new Float32Array(S * 6), R = [0, 1].map(() => new Float32Array(Math.floor(S * 1.5)))
    for (let i = 0; i < wh.length; i++) { wh[i] = Math.random() * 2 - 1; if (i % N === 0) yield }
    let a = 0, b = 0, c = 0; for (let i = 0; i < pk.length; i++) { const w = Math.random() * 2 - 1; a = .997 * a + w * .03; b = .97 * b + w * .06; c = .8 * c + w * .12; pk[i] = (a * 2.2 + b + c + w * .04) * .9; if (i % N === 0) yield }
    for (let i = 0, n = 4000; i < n; i++) { const k = i / n; pk[i] = pk[i] * k + pk[pk.length - n + i] * (1 - k) }
    for (const r of R) for (let i = 0; i < r.length; i++) { const t = i / S; r[i] = (Math.random() * 2 - 1) * Math.exp(-t * 2.6) * .5; if (i % N === 0) yield }
    this.raw = [wh, pk, ...R]
  }
  /** 也給離線測量用 */
  build(C: BaseAudioContext) { run(this.assemble(C)) }
  private *assemble(C: BaseAudioContext): Job<void> {
    yield* this.prep(); yield
    const cp = C.createDynamicsCompressor(); cp.threshold.value = -14; cp.ratio.value = 5; const lim = C.createDynamicsCompressor(); lim.threshold.value = -5; lim.knee.value = 0; lim.ratio.value = 20; lim.attack.value = .001; lim.release.value = .08; const mk0 = C.createGain(); mk0.gain.value = .8; cp.connect(lim).connect(mk0).connect(C.destination)
    this.out = C.createGain(); this.out.connect(cp); const bus = (v: number) => { const g = C.createGain(); g.gain.value = v; g.connect(this.out); return g }
    this.sBus = bus(this.sfx * 1.7); this.aBus = bus(this.sfx * .42); this.mBus = bus(this.music * .8)
    const mk = (rate: number, ...d: Float32Array[]) => { const b = C.createBuffer(d.length, d[0].length, rate); d.forEach((x, c) => b.getChannelData(c).set(x)); return b }
    this.wh = mk(RATE, this.raw[0]); yield; this.pk = mk(RATE, this.raw[1]); yield
    this.rev = C.createConvolver(); this.rev.buffer = mk(C.sampleRate, this.raw[2], this.raw[3]); yield; const rg = C.createGain(); rg.gain.value = .28 / 1.7; this.rev.connect(rg).connect(this.sBus)
    const loop = (b: AudioBuffer, type: BiquadFilterType, f: number, q: number, rate = 1) => { const s = C.createBufferSource(); s.buffer = b; s.loop = true; s.playbackRate.value = rate; const fl = C.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q; const g = C.createGain(); g.gain.value = 0; s.connect(fl).connect(g).connect(this.aBus); s.start(0, Math.random() * 2); return { g, f: fl } }
    this.L.wind = loop(this.pk, 'bandpass', 420, .55); this.L.body = loop(this.pk, 'lowpass', 220, .3, .7); yield; this.L.hiss = loop(this.wh, 'highpass', 3200, .4); this.L.whistle = loop(this.wh, 'bandpass', 1500, 9); yield; this.L.sea = loop(this.pk, 'lowpass', 620, .3, .8); this.L.rain = loop(this.wh, 'highpass', 1700, .2, .8); yield; this.L.leaf = loop(this.wh, 'bandpass', 4200, .5)
    // 羽毛顫動：高速時以 30 Hz 左右調幅的噗噗聲
    const fl = loop(this.pk, 'bandpass', 700, .8), am = C.createGain(); am.gain.value = 0; const o = C.createOscillator(); o.type = 'sawtooth'; o.frequency.value = 31; o.connect(am).connect(fl.g.gain); o.start(); this.L.flut = { g: am, f: fl.f, o }; this.ctx = C as AudioContext
  }
  volume(m: number, s: number) { this.music = m; this.sfx = s; if (!this.ctx) return; const t = this.ctx.currentTime; this.mBus.gain.setTargetAtTime(m * .8, t, .1); this.sBus.gain.setTargetAtTime(s * 1.7, t, .1); this.aBus.gain.setTargetAtTime(s * .42, t, .1) }
  suspend() { this.sleeping = true; void this.cx?.suspend?.(); for (const k in this.tracks) this.tracks[k as Track]!.el.pause() }
  /** 該放的那一首沒有在放（第一次被瀏覽器擋下來） */ private muted() { const e = this.cur && this.tracks[this.cur]?.el; return !!e && e.paused }
  resume() { this.sleeping = false; void this.cx?.resume?.().catch(() => { }); if (this.cur) void this.tracks[this.cur]?.el.play().catch(() => { }) }

  play(k: Track | null, fade = 1.8) {
    if (!this.ctx) { this.want = k; return } if (k === this.cur) return
    const t = this.ctx.currentTime, a = this.cur && this.tracks[this.cur], b = k && this.track(k)
    if (a) { a.g.gain.cancelScheduledValues(t); a.g.gain.setTargetAtTime(0, t, fade / 3); const el = a.el; setTimeout(() => { if (this.tracks[this.cur!]?.el !== el) el.pause() }, fade * 1600) }
    if (b) { if (!document.hidden && !this.sleeping) void b.el.play().catch(() => { }); b.g.gain.cancelScheduledValues(t); b.g.gain.setTargetAtTime(1, t, fade / 2.5) }
    this.cur = k
  }
  /** 每幀更新環境聲 */
  frame(s: { v: number; tuck: number; load: number; flap: number; seaAlt: number; coast: number; forest: number; storm: number; lift: number; slow: number; leaves: number; quiet: boolean; /** 城市低低的車聲 */ city: number }, dt: number) {
    const C = this.ctx; if (!C) return; const t = C.currentTime, set = (k: string, g: number, f?: number, tc = .09) => { const l = this.L[k]; l.g.gain.setTargetAtTime(g, t, tc); if (f && l.f) l.f.frequency.setTargetAtTime(f, t, tc) }
    const v = clamp(s.v / 90), T = clamp(s.tuck), q = s.quiet ? .35 : 1, sl = 1 - s.slow * .55, gust = 1 + .25 * Math.sin(t * .9) * Math.sin(t * .37 + 1)
    set('wind', (.10 + .95 * Math.pow(v, 1.15)) * (1 + .45 * T) * gust * q * sl, (320 + 1500 * v + 420 * T) * (1 - s.slow * .5)); set('body', (.12 * s.storm + .9 * v * v + clamp((s.load - 2) / 7) * .55) * q, 120 + 260 * v); set('hiss', (Math.pow(clamp((s.v - 28) / 60), 1.5) * .16 + T * clamp((s.v - 18) / 40) * .07) * sl, 3600 - 1500 * v); set('whistle', (Math.pow(clamp((s.v - 38) / 50), 1.6) * .20 + T * clamp((s.v - 26) / 40) * .06) * sl, 900 + 1500 * v)
    set('flut', (clamp((s.v - 32) / 50) * .22 + clamp((s.load - 3) / 6) * .22) * sl); this.L.flut.o!.frequency.setTargetAtTime((22 + 24 * v) * (1 - s.slow * .6), t, .1)
    if (s.city > .02) set('sea', s.city * clamp(1 - s.seaAlt / 420) * (.17 + .03 * Math.sin(t * .4)), 190, .5); else set('sea', s.coast * clamp(1 - s.seaAlt / 260) ** 1.6 * (.42 + .16 * Math.sin(t * .55)) * (1 + s.storm * .7), 380 + 500 * clamp(1 - s.seaAlt / 80), .4); set('rain', s.storm * .13, 1700, .5); set('leaf', s.leaves * .3, 4200, .04)
    const n = this.next; for (const k in n) (n as any)[k] -= dt
    if (n.gull < 0) { n.gull = 5 + Math.random() * 9; if (s.coast > .3 && s.storm < .5) this.gull(.05 + .08 * clamp(1 - s.seaAlt / 300)) }
    if (n.chirp < 0) { n.chirp = 1.2 + Math.random() * 3; if (s.forest > .3 && s.storm < .4) this.chirp(.035 * s.forest) }
    if (n.thunder < 0) n.thunder = 0
  }
  // ---------- 合成工具 ----------
  /** 同時發聲的上限：一堆事件擠在一起時，多的就不響，不拖慢手機 */
  private voices = 0; private voice<T extends AudioScheduledSourceNode>(s: T) { this.voices++; s.onended = () => { this.voices-- }; return s }
  private noise(dur: number, g: number, type: BiquadFilterType, f0: number, f1: number, q = .7, at = 0, a = .004, wet = .15) { if (this.voices >= 40) return; const C = this.ctx!; const t = C.currentTime + at, s = this.voice(C.createBufferSource()); s.buffer = this.wh; const f = C.createBiquadFilter(); f.type = type; f.Q.value = q; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(Math.max(f1, 20), t + dur); const e = C.createGain(); e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(g, t + a); e.gain.exponentialRampToValueAtTime(.0004, t + dur); s.connect(f).connect(e); e.connect(this.sBus); if (wet) { const w = C.createGain(); w.gain.value = wet; e.connect(w).connect(this.rev) } s.start(t, Math.random() * 2); s.stop(t + dur + .05) }
  private tone(f: number[], dur: number, g: number, type: OscillatorType = 'sine', at = 0, o: { a?: number; lp?: number; wet?: number; vib?: number; am?: number } = {}) {
    if (this.voices >= 40) return; const C = this.ctx!, t = C.currentTime + at, s = this.voice(C.createOscillator()), e = C.createGain(); s.type = type; f.forEach((x, i) => i ? s.frequency.exponentialRampToValueAtTime(x, t + dur * i / (f.length - 1)) : s.frequency.setValueAtTime(x, t))
    if (o.vib) { const l = C.createOscillator(), lg = C.createGain(); l.frequency.value = o.vib; lg.gain.value = f[0] * .03; l.connect(lg).connect(s.frequency); l.start(t); l.stop(t + dur) }
    e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(g, t + (o.a ?? .008)); e.gain.exponentialRampToValueAtTime(.0004, t + dur); let n: AudioNode = s; if (o.lp) { const p = C.createBiquadFilter(); p.type = 'lowpass'; p.frequency.value = o.lp; n = n.connect(p) }
    n.connect(e); e.connect(this.sBus); const w = C.createGain(); w.gain.value = o.wet ?? .3; e.connect(w).connect(this.rev); s.start(t); s.stop(t + dur + .05)
  }
  // ---------- 事件音效 ----------
  flap(k = 1) { if (!this.ctx) return; this.noise(.20, .34 * k, 'lowpass', 900, 160, .5, 0, .03, 0); this.noise(.08, .05 * k, 'highpass', 2200, 1600, .4, .02, .01, 0) }
  tuck() { if (this.ctx) { this.noise(.45, .24, 'bandpass', 500, 2400, .8, 0, .12, .1) } }
  open() { if (this.ctx) { this.noise(.32, .55, 'lowpass', 1500, 130, .6, 0, .015, .15); this.noise(.12, .12, 'bandpass', 2600, 1200, .7, 0, .004, 0) } }
  hit() { if (!this.ctx) return; this.tone([150, 42], .42, .95, 'sine', 0, { wet: .25 }); this.noise(.10, .9, 'lowpass', 3800, 500, .6, 0, .001, .35); this.noise(.6, .20, 'highpass', 1800, 900, .3, .03, .02, .3) }
  thud(k = .6) { if (this.ctx) { this.tone([110, 45], .25, .7 * k); this.noise(.16, .4 * k, 'lowpass', 1200, 200) } }
  splash() { if (this.ctx) { this.noise(.9, .55, 'bandpass', 1800, 500, .5, 0, .01, .3); this.noise(.3, .3, 'lowpass', 700, 200) } }
  rustle() { if (this.ctx) this.noise(.5, .35, 'bandpass', 3600, 2200, .5, 0, .05) }
  grab() { if (this.ctx) { this.thud(.5); this.noise(.25, .25, 'bandpass', 1400, 700, .8, .02) } }
  lock() { if (this.ctx) { this.tone([880, 880], .5, .10, 'triangle', 0, { wet: .6 }); this.tone([1318, 1318], .7, .08, 'triangle', .09, { wet: .7 }) } }
  tick() { if (!this.ctx) this.late = true; else this.tone([1050, 990], .07, .05, 'triangle', 0, { wet: .2 }) }
  slowmo() { if (this.ctx) { this.tone([220, 48], 1.1, .5, 'sine', 0, { a: .02, wet: .5 }); this.noise(1.0, .22, 'bandpass', 2600, 240, 1.2, 0, .02, .4); this.tone([62, 44], .16, .7, 'sine', .28); this.tone([60, 42], .16, .55, 'sine', .46) } }
  step() { if (this.ctx) { [587, 880].forEach((f, i) => this.tone([f, f], 1.4, .07, 'triangle', i * .11, { wet: .9 })) } }
  win() { if (this.ctx) [294, 440, 587, 740, 880].forEach((f, i) => { this.tone([f, f], 2.8, .08, 'triangle', i * .13, { wet: 1, a: .02 }); this.tone([f / 2, f / 2], 2.8, .05, 'sine', i * .13, { wet: .6, a: .1 }) }) }
  lose() { if (this.ctx) [392, 349, 262].forEach((f, i) => this.tone([f, f * .985], 2.0, .09, 'triangle', i * .28, { wet: .9, a: .03 })) }
  /** 遊隼急促的 kak-kak-kak */
  kak(n = 6, g = .13) { if (!this.ctx) return; for (let i = 0; i < n; i++) { const t = i * .155, k = 1 + Math.random() * .04; this.tone([1500 * k, 2250 * k, 1650 * k], .11, g, 'sawtooth', t, { lp: 5200, wet: .5, a: .012 }); this.noise(.09, g * .7, 'bandpass', 2600, 2000, 3, t, .01, .3) } }
  beg(g = .10) { if (!this.ctx) return; const n = 3 + (Math.random() * 3 | 0), b = 2700 + Math.random() * 700; for (let i = 0; i < n; i++) this.tone([b, b * 1.28, b * .92], .13, g, 'sawtooth', i * .19 + Math.random() * .03, { lp: 6500, wet: .25, a: .02 }) }
  caw(g = .22) { if (!this.ctx) return; const n = 1 + (Math.random() * 3 | 0); for (let i = 0; i < n; i++) { this.tone([540, 620, 430], .24, g, 'sawtooth', i * .32, { lp: 2600, wet: .4, a: .02, vib: 70 }); this.noise(.22, g * .8, 'bandpass', 1500, 1100, 1.6, i * .32, .02, .3) } }
  eagle(g = .15) { if (!this.ctx) return; for (let i = 0; i < 4; i++) this.tone([2300 - i * 60, 2650 - i * 90, 1750], .26, g * (1 - i * .15), 'triangle', i * .27, { wet: .9, a: .03, vib: 24 }) }
  quack(g = .2) { if (!this.ctx) return; const n = 2 + (Math.random() * 3 | 0); for (let i = 0; i < n; i++) { this.tone([330, 400, 270], .17, g, 'sawtooth', i * .21, { lp: 1900, wet: .5, a: .012 }); this.noise(.12, g * .5, 'bandpass', 1250, 950, 5, i * .21, .01, .3) } }
  scape(g = .16) { if (this.ctx) { this.tone([1900, 2500, 1500], .13, g, 'sawtooth', 0, { lp: 5200, wet: .5, a: .01, vib: 90 }); this.noise(.12, g, 'bandpass', 3000, 2300, 4, 0, .008, .3) } }
  /** 幾百雙翅膀同時轉向 */
  whoosh(g = .6) { if (this.ctx) { this.noise(1.3, g, 'bandpass', 480, 1500, .6, 0, .35, .4); this.noise(1.1, g * .5, 'highpass', 2600, 4200, .4, .1, .4, .3); this.next.chirp = .1 } }
  murmur(g = .1) { if (!this.ctx) return; for (let i = 0; i < 5; i++) { const b = 2400 + Math.random() * 2600; this.tone([b, b * (.8 + Math.random() * .6), b * .9], .08 + Math.random() * .1, g * (.4 + Math.random() * .6), 'triangle', Math.random() * .5, { wet: .9, vib: 30 }) } }
  /** 花式得分：連著做，音越疊越高 */
  spark(n = 1) { if (this.ctx) { const f = [587, 659, 784, 880, 988][Math.min(n, 5) - 1]; this.tone([f, f], .7, .10, 'triangle', 0, { wet: .8 }); this.tone([f * 1.5, f * 1.5], .9, .06, 'triangle', .07, { wet: .9 }) } }
  boom() { if (this.ctx) { this.tone([70, 34], .9, .8, 'sine', 0, { a: .03 }); this.noise(.8, .4, 'lowpass', 900, 90, .5, 0, .02, .3) } }
  gull(g = .1) { if (!this.ctx) return; const n = 2 + (Math.random() * 4 | 0), b = 900 + Math.random() * 200; for (let i = 0; i < n; i++) this.tone([b, b * 1.55, b * 1.1], .30 - i * .02, g, 'sawtooth', i * .34, { lp: 2800, wet: 1, a: .04, vib: 9 }) }
  chirp(g = .06) { if (!this.ctx) return; const b = 3200 + Math.random() * 1800, n = 2 + (Math.random() * 5 | 0); for (let i = 0; i < n; i++) this.tone([b * (1 + Math.random() * .2), b * (.8 + Math.random() * .5)], .07 + Math.random() * .06, g, 'sine', i * (.09 + Math.random() * .05), { wet: 1 }) }
  clatter(g = .2) { if (!this.ctx) return; for (let i = 0; i < 9; i++) this.noise(.035, g * (1 - i * .08), 'bandpass', 1900, 1200, 1.2, i * .055, .002, .2) }
  thunder(near = .6) { if (!this.ctx) return; const d = (1 - near) * 1.6; this.noise(3.6, .85 * near, 'lowpass', 420, 50, .4, d, .05, .6); this.noise(.5, .55 * near, 'lowpass', 2600, 300, .4, d, .004, .5); this.noise(2.4, .4, 'lowpass', 160, 40, .4, d + .6, .3, .5) }
}
void smooth
