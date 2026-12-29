/** 聲音：全部即時合成（排氣、汽笛、鋼軌、煞車、雨、鳥…），配樂與語音為檔案 */
import { clamp, damp } from './util.ts'
import { early, job } from './jobs.ts'
import type { Hiss } from './ops.ts'
type Loop = { g: GainNode, f: BiquadFilterNode, v: number }
interface Deck { el: HTMLAudioElement, g: GainNode, n: string, /** 淡完的時間 */ off: number, end: boolean }
export class Sound {
  ctx: AudioContext | null = null; private an!: AnalyserNode; master!: GainNode; sfx!: GainNode; amb!: GainNode; mus!: GainNode; voi!: GainNode; verb!: GainNode; private nb!: AudioBuffer; private loops: Record<string, Loop> = {}; private wh!: { g: GainNode, o: OscillatorNode[], n: Loop }; private music = new Map<string, Promise<string>>(); private cur?: Deck; wantMusic = ''; vol = { music: .7, sfx: .9, voice: 1 }; private sq!: { g: GainNode, o: OscillatorNode[] }; private die!: { g: GainNode, o: OscillatorNode[] }; private t = { bird: 3, drip: 2, bug: 1 }; duck = 0; onVoice?: (id: string) => void
  /** 第一次觸控後呼叫；噪音在背景算好了才接線 */
  private readonly dieselHz = [38, 57, 76.5]
  private raw: AudioContext | null = null; private hs: Hiss | null = null
  constructor() { void early.hiss.then(h => { this.hs = h }, () => 0) }
  /** 首頁先準備暫停的音訊圖。部分 WebView 必須等觸控才允許建立。 */
  prime() {
    if (this.raw) return
    try { this.start(); if (this.raw) this.suspend() } catch { this.raw = null }
  }
  start() {
    if (this.raw) { this.resume(); return } const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext; if (!AC) return
    const c = this.raw = new AC({ latencyHint: 'interactive' }); const go = (h: Hiss) => { const it = this.wire(c, h), step = () => { if (!it.next().done) requestAnimationFrame(step) }; requestAnimationFrame(step) }; /* 分好幾格接線，按下去那一格不卡 */ if (this.hs?.rate === c.sampleRate) go(this.hs); else void (c.sampleRate === 48000 ? early.hiss : job(1, 'hiss', c.sampleRate)).then(go, () => 0)
  }
  private *wire(c: AudioContext, h: Hiss) {
    this.nb = c.createBuffer(1, h.n.length, h.rate); this.nb.copyToChannel(h.n, 0)
    const comp = c.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 5; comp.release.value = .18; comp.connect(c.destination); this.an = c.createAnalyser(); this.an.fftSize = 2048; comp.connect(this.an); const G = (v: number, to: AudioNode) => { const g = c.createGain(); g.gain.value = v; g.connect(to); return g }
    this.master = G(this.all, comp); this.sfx = G(this.vol.sfx, this.master); this.amb = G(.8, this.sfx); this.mus = G(this.vol.music * .6, this.master); this.voi = G(this.vol.voice, this.master); yield
    const ir = c.createBuffer(2, h.ir[0].length, h.rate); h.ir.forEach((x, i) => ir.copyToChannel(x, i)); yield; const cv = c.createConvolver(); cv.buffer = ir; cv.connect(this.sfx) /* 回音也歸音效管，音效關掉就沒有 */; this.verb = G(.12, cv); yield
    const loop = (n: string, type: BiquadFilterType, f: number, q: number, to: AudioNode, rate = 1) => { const s = c.createBufferSource(); s.buffer = this.nb; s.loop = true; s.playbackRate.value = rate; const fl = c.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q; const g = c.createGain(); g.gain.value = 0; s.connect(fl).connect(g).connect(to); s.start(0, Math.random() * 2); return this.loops[n] = { g, f: fl, v: 0 } }
    loop('roll', 'lowpass', 160, .4, this.sfx, .5); loop('rail', 'bandpass', 900, .8, this.sfx); loop('hiss', 'highpass', 3200, .3, this.sfx); yield; loop('valve', 'bandpass', 2600, .5, this.sfx); loop('fire', 'lowpass', 420, .5, this.sfx, .7); loop('inj', 'bandpass', 1500, 3, this.sfx); yield; loop('grind', 'bandpass', 2900, 5, this.sfx); loop('rotor', 'bandpass', 300, 1.1, this.sfx, .8); loop('jet', 'bandpass', 1500, .5, this.sfx); yield; loop('ava', 'lowpass', 130, .6, this.sfx, .5); loop('rain', 'highpass', 1400, .2, this.amb); loop('rain2', 'bandpass', 500, .4, this.amb, .8); yield; loop('wind', 'bandpass', 260, .7, this.amb, .4); loop('bug', 'bandpass', 5200, 14, this.amb); loop('river', 'bandpass', 750, .5, this.amb); yield
    const wg = c.createGain(); wg.gain.value = 0; wg.connect(this.sfx); wg.connect(this.verb); const wn = loop('whn', 'bandpass', 1900, .9, wg); const wf = c.createBiquadFilter(); wf.type = 'lowpass'; wf.frequency.value = 2600; wf.connect(wg); this.wh = { g: wg, n: wn, o: [392, 493.9, 587.3, 784].flatMap((f, i) => [0, 1].map(k => { const o = c.createOscillator(); o.type = k ? 'triangle' : 'sawtooth'; o.frequency.value = f; o.detune.value = (k ? 5 : -4) + i; const g = c.createGain(); g.gain.value = k ? .13 : .035; o.connect(g).connect(wf); o.start(); return o })) }; yield
    const sg = c.createGain(); sg.gain.value = 0; const sf = c.createBiquadFilter(); sf.type = 'bandpass'; sf.frequency.value = 2300; sf.Q.value = 2; sg.connect(this.sfx); sg.connect(this.verb); sf.connect(sg); this.sq = { g: sg, o: [2140, 2213, 3370].map((f, i) => { const o = c.createOscillator(); o.type = i ? 'sine' : 'sawtooth'; o.frequency.value = f; const g = c.createGain(); g.gain.value = [.05, .1, .04][i]; o.connect(g).connect(sf); o.start(); return o }) }
    yield; const dg = c.createGain(); dg.gain.value = 0; const df = c.createBiquadFilter(); df.type = 'lowpass'; df.frequency.value = 480; df.connect(dg); dg.connect(this.sfx); this.die = { g: dg, o: [38, 57, 76.5].map((f, i) => { const o = c.createOscillator(); o.type = i === 1 ? 'square' : 'sawtooth'; o.frequency.value = f; const g = c.createGain(); g.gain.value = [.3, .14, .12][i]; o.connect(g).connect(df); o.start(); return o }) }
    yield; /* 全部接好才算開聲 */ this.ctx = c; for (const k of ['music', 'sfx', 'voice'] as const) this.setVol(k, this.vol[k]); if (this.hf) this.horn(this.hf); if (this.wantMusic) this.play(this.wantMusic)
  }
  /** 汽笛音色 */
  horn(f: number[]) { this.hf = f; this.wh?.o.forEach((o, i) => { o.frequency.value = f[i >> 1] * (i % 2 ? 1.003 : 1) }) } private hf: number[] | null = null
  /** 總音量 */ all = 1; setAll(v: number) { this.all = v; if (this.ctx) this.master.gain.setTargetAtTime(v, this.ctx.currentTime, .05) }
  setVol(k: 'music' | 'sfx' | 'voice', v: number) { this.vol[k] = v; if (!this.ctx) return; const t = this.ctx.currentTime; if (k === 'music') this.mus.gain.setTargetAtTime(v * .6, t, .1); if (k === 'sfx') this.sfx.gain.setTargetAtTime(v, t, .1); if (k === 'voice') this.voi.gain.setTargetAtTime(v, t, .1) }
  private still = false; suspend() { this.still = true; void this.raw?.suspend(); for (const d of this.decks) d.el.pause() } resume() { this.still = false; if (this.raw?.state !== 'running') void this.raw?.resume().catch(() => 0); if (this.cur?.el.paused) void this.cur.el.play().catch(() => 0) }
  /** 該有配樂卻沒在放（瀏覽器擋下來）：下一次碰畫面再試 */ get deaf() { return !this.still && !!this.cur?.el.paused }
  /** 快轉測試時不出聲 */ skip = false; private uw = false; private ud = 0; private sent = new Map<AudioParam, number>()
  /** 數值沒變就不送：每送一次，瀏覽器都要排進時間表再清掉 */ private to(p: AudioParam, v: number, k: number) { const o = this.sent.get(p); if (o !== undefined && Math.abs(v - o) <= Math.max(1e-4, Math.abs(o) * .008)) return; this.sent.set(p, v); p.setTargetAtTime(v, this.ctx!.currentTime, k) }
  private set(n: string, v: number, f?: number) { const l = this.loops[n]; if (!l) return; l.v = v; this.to(l.g.gain, v, .06); if (f && v > .0005) this.to(l.f.frequency, f, .08) }
  /** 短噪音 */
  /** 同時響的短音最多幾個；聲音停著時不排，免得一恢復全部擠在一起 */ private live = 0; private room(c: AudioContext) { if (c.state !== 'running' || this.live >= 56) return false; this.live++; return true }
  burst(f: number, q: number, dur: number, v: number, type: BiquadFilterType = 'bandpass', atk = .004, wet = 0, f2 = 0, at = 0) {
    const c = this.ctx; if (!c || v < .002 || this.skip || !this.room(c)) return; const t = c.currentTime + at, s = c.createBufferSource(); s.buffer = this.nb; const fl = c.createBiquadFilter(); fl.type = type; fl.frequency.setValueAtTime(f, t); if (f2) fl.frequency.exponentialRampToValueAtTime(f2, t + dur); fl.Q.value = q; const g = c.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + atk); g.gain.exponentialRampToValueAtTime(.0008, t + dur); s.connect(fl).connect(g).connect(this.sfx); if (wet) { const w = c.createGain(); w.gain.value = wet; g.connect(w).connect(this.verb) } s.start(t, Math.random() * 2, dur + .05); s.onended = () => { this.live--; g.disconnect() }
  }
  tone(f: number, dur: number, v: number, type: OscillatorType = 'sine', f2 = 0, wet = 0, at = 0, atk = .003) {
    const c = this.ctx; if (!c || this.skip || !this.room(c)) return; const t = c.currentTime + at, o = c.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur); const g = c.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + atk); g.gain.exponentialRampToValueAtTime(.0006, t + dur); o.connect(g).connect(this.sfx); if (wet) { const w = c.createGain(); w.gain.value = wet; g.connect(w).connect(this.verb) } o.start(t); o.stop(t + dur + .05); o.onended = () => { this.live--; g.disconnect() }
  }
  /** 一次排氣。p＝力道 0–1，k＝第幾拍，v＝車速 */
  chuff(p: number, k: number, v: number, tunnel: number) { const s = clamp(v / 12), acc = [1, .82, .94, .78][k & 3], L = (.1 + p * .62) * acc * (1 - s * .35), d = .34 - s * .2; this.burst(340 + p * 420 + s * 200, .75, d, L, 'bandpass', .006, .25 + tunnel * 2, 230); this.burst(95, 1.1, d * .8, L * 1.25, 'lowpass', .005, tunnel); if (p > .5) this.burst(2400, .5, d * .5, L * .13, 'highpass') }
  /** 三維還沒好時先響一聲汽笛 */ toot(d: number) { if (!this.wh || !this.ctx) return; const t = this.ctx.currentTime, g = this.wh.g.gain; g.setTargetAtTime(.62, t, .05); g.setTargetAtTime(0, t + d, .1) }
  clack(v: number, near: number) { const a = clamp(v / 10) * near; for (const at of [0, clamp(.95 / Math.max(v, 2), .05, .3)]) { this.burst(1500, 1.2, .045, .1 * a, 'bandpass', .001, .1, 0, at); this.tone(92, .09, .22 * a, 'sine', 52, 0, at) } }
  clank(v: number) { const a = clamp(v * 1.6, .08, .8); this.burst(2200, 3, .12, .3 * a, 'bandpass', .001, .4); this.tone(410, .22, .1 * a, 'triangle', 395, .4); this.tone(1130, .16, .05 * a, 'square', 1100, .4); this.tone(70, .2, .35 * a, 'sine', 45) }
  click() { this.burst(2600, 2, .03, .16, 'bandpass', .001); this.tone(240, .04, .08, 'triangle', 160) }
  ratchet() { this.burst(3400, 4, .025, .12, 'bandpass', .001) }
  shovel() { this.burst(1700, .9, .22, .22, 'bandpass', .05, .1, 900); this.burst(700, .8, .3, .32, 'bandpass', .01, .1, 300, .28); this.tone(520, .12, .06, 'square', 480, .2, .3); for (let i = 0; i < 6; i++) this.burst(1200 + Math.random() * 1600, 3, .05, .08, 'bandpass', .001, 0, 0, .3 + Math.random() * .25) }
  bell(f = 1180, v = .16, at = 0) { for (const [m, a, d] of [[1, 1, 1.5], [2.02, .5, 1], [2.76, .4, .7], [5.1, .18, .3]]) this.tone(f * m, d, v * a, 'sine', 0, .5, at) }
  thunder(d = 1) { for (let i = 0; i < 5; i++) this.burst(180 - i * 18, .5, 1.6 + Math.random() * 1.8, .75 * d, 'lowpass', .02 + i * .1, .7, 40, i * .22 + Math.random() * .12); this.burst(1400, .4, .35, .35 * d, 'bandpass', .002, .5, 300) }
  crash() { this.burst(300, .4, 1.4, .9, 'lowpass', .003, .8, 60); this.burst(1800, .8, .9, .5, 'bandpass', .002, .6, 500); for (let i = 0; i < 9; i++) this.clankAt(.05 + Math.random() * 1.1) } private clankAt(t: number) { this.tone(300 + Math.random() * 1100, .3, .1, 'square', 0, .5, t); this.burst(2400, 3, .1, .22, 'bandpass', .001, .4, 0, t) }
  /** 齒輪咬一齒 */ cog(v: number) { const a = clamp(v / 5); this.burst(2300, 3, .03, .07 * a, 'bandpass', .001, .15); this.tone(210, .05, .06 * a, 'triangle', 140) }
  rock(v = .6) { this.tone(66, .3, .7 * v, 'sine', 34, .3); this.burst(520, .8, .28, .55 * v, 'bandpass', .002, .3, 180) }
  bark() { this.tone(720, .16, .16, 'sawtooth', 420, .5); this.burst(1300, 2, .14, .12, 'bandpass', .01, .5) }
  bleat() { for (let i = 0; i < 6; i++) this.tone(560 + (i % 2) * 40, .07, .07, 'sawtooth', 520, .3, i * .065) }
  /** 嗓音：基頻加兩個共振峰。f＝一串 [時間, 頻率] */
  private vox(f: [number, number][], v: number, F: [number, number], at = 0, vib = 0, wet = .3) {
    const c = this.ctx; if (!c || this.skip || !this.room(c)) return; const t = c.currentTime + at, end = f[f.length - 1][0], o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(f[0][1], t); for (const [q, h] of f.slice(1)) o.frequency.linearRampToValueAtTime(h, t + q); const g = c.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + Math.min(.12, end * .25)); g.gain.setValueAtTime(v, t + end * .6); g.gain.exponentialRampToValueAtTime(.0008, t + end); if (vib) { const l = c.createOscillator(), a = c.createGain(); l.frequency.value = 6 + Math.random() * 2; a.gain.value = vib; l.connect(a).connect(o.frequency); l.start(t); l.stop(t + end) }
    for (const [i, h] of F.entries()) { const b = c.createBiquadFilter(); b.type = 'bandpass'; b.frequency.value = h; b.Q.value = i ? 5 : 3; const q = c.createGain(); q.gain.value = i ? .6 : 1; o.connect(b).connect(q).connect(g) } g.connect(this.sfx); const w = c.createGain(); w.gain.value = wet; g.connect(w).connect(this.verb); o.start(t); o.stop(t + end + .05); o.onended = () => { this.live--; g.disconnect(); w.disconnect() }
  }
  /** 水牛叫 */
  moo(v = 1, k = 1) { const d = 1.1 + Math.random() * .4; this.vox([[0, 98 * k], [.25, 132 * k], [d * .7, 118 * k], [d, 84 * k]], .9 * v, [330, 820], 0, 2) }
  /** 乘客又怕又開心的尖叫 */
  scream() { for (let i = 0; i < 5; i++) { const b = 520 + Math.random() * 420 + i * 40, d = .7 + Math.random() * .5; this.vox([[0, b], [.14, b * 1.45], [d * .7, b * 1.3], [d, b * .8]], .16, [1050, 2700], i * .07 + Math.random() * .08, 22, .4) } }
  coin(i = 0) { this.tone(1320 * Math.pow(1.122, i), .3, .1, 'triangle', 0, .3); this.tone(2640 * Math.pow(1.122, i), .18, .05, 'sine', 0, .2) }
  stamp() { this.tone(110, .12, .5, 'sine', 60); this.burst(900, .8, .08, .3, 'bandpass', .001) }
  /** 更新持續音：每秒 20 次就夠（漸變本來就要 0.05 秒以上），只有汽笛拉下、放開立刻反應 */
  update(dt: number, s: { v: number, reg: number, P: number, brake: number, whistle: number, popping: boolean, inj: boolean, bed: number, slip: number, over: number, rain: number, wind: number, bugs: number, river: number, near: number, tunnel: number, hand: number, diesel: boolean, birds: number, train: number, /** 雪犁：葉輪轉多快、噴多大、雪崩多近 */ rotor?: number, jet?: number, ava?: number }) {
    const c = this.ctx; if (!c || c.state !== 'running' || this.skip) return; const wh = s.whistle > .05; this.ud += dt; if (this.ud < .046 && wh === this.uw) return; dt = this.ud; this.ud = 0; this.uw = wh; this.seam(); const v = Math.abs(s.v), q = clamp(v / 14), t = c.currentTime, T = s.train
    this.set('roll', (q * .55 + s.tunnel * q * .4) * T, 110 + q * 190); this.set('rail', q * q * .085 * s.near * T, 700 + q * 900); this.set('hiss', s.diesel ? 0 : (.012 + s.reg * .02 + s.P * .0012) * s.near * T); this.set('valve', s.popping ? .24 * T : 0); this.set('fire', s.diesel ? 0 : (.05 + s.bed * .1 * (.4 + s.reg)) * s.near * T); this.set('inj', s.inj ? .1 * T : 0, 1500 + Math.sin(t * 9) * 160); this.set('grind', (s.slip > .3 ? .16 : 0) + clamp((s.over - 1.05) * .5, 0, .2)); this.set('rain', s.rain * .13 * (1 - s.tunnel * .95)); this.set('rain2', s.rain * .16 * (1 - s.tunnel * .9)); this.set('wind', (s.wind * .3 + q * .1) * (1 - s.tunnel * .6), 220 + Math.sin(t * .7) * 70 + s.wind * 120); this.set('bug', s.bugs * (.05 + .035 * Math.sin(t * .9)) * (1 - s.tunnel)); this.set('river', s.river * .2); this.set('rotor', (s.rotor ?? 0) * (.1 + .05 * Math.sin(t * 37)) + (s.jet ?? 0) * .1, 190 + (s.rotor ?? 0) * 190); this.set('jet', (s.jet ?? 0) * .13 * (1 - s.tunnel * .5), 1300 + Math.sin(t * 5) * 240); this.set('ava', (s.ava ?? 0) * .9, 90 + (s.ava ?? 0) * 90)
    const bk = Math.max(s.brake * .8, s.hand); this.to(this.sq.g.gain, bk * clamp(v / 2.5) * (1 - clamp((v - 5) / 12) * .75) * .22 * T, .08); if (bk > .01) this.sq.o.forEach((o, i) => this.to(o.detune, -120 + v * 12 + Math.sin(t * (3 + i)) * 25, .1))
    this.to(this.wh.g.gain, s.whistle > .05 ? .3 + s.whistle * .4 : 0, s.whistle > .05 ? .05 : .09); this.set('whn', s.whistle * .25); const bend = s.whistle > .05 ? -140 * (1 - s.whistle) - 20 : -260; this.wh.o.forEach((o, i) => this.to(o.detune, bend + (i % 2 ? 5 : -4) + (wh ? Math.sin(t * 5.2) * 4 : 0), .07))
    this.to(this.die.g.gain, s.diesel ? (.12 + s.reg * .2) * T : 0, .15); const rp = 1 + s.reg * .75 + q * .35; if (s.diesel) for (let i = 0; i < this.die.o.length; i++) this.to(this.die.o[i].frequency, this.dieselHz[i] * rp, .35)
    this.to(this.verb.gain, .12 + s.tunnel * .5, .3)
    if (s.birds > .05 && (this.t.bird -= dt) < 0) { this.t.bird = .7 + Math.random() * 4 / s.birds; const f = 2400 + Math.random() * 2400, n = 1 + (Math.random() * 5 | 0), L = .022 * s.birds * (1 - q * .4); for (let i = 0; i < n; i++) this.tone(f * (1 + Math.random() * .2), .07 + Math.random() * .08, L, 'sine', f * (.75 + Math.random() * .6), .8, i * .12, .015) }
    this.duck = damp(this.duck, 0, 1.2, dt)
  }
  /* ── 配樂與語音 ── */
  private async load(url: string) { try { const r = await fetch(url); if (!r.ok || !(r.headers.get('content-type') ?? 'audio').match(/audio|octet|mp4/)) return null; return await this.ctx!.decodeAudioData(await r.arrayBuffer()) } catch { return null } }
  /** 配樂邊播邊解：整首先解開要 35 MB，搬進記憶體那一下會卡住畫面。歌檔只抓一次 */
  private primed?: HTMLAudioElement
  async preload(n: string) {
    if (!n) return
    // 讓瀏覽器先讀開頭，首播沿用同一個元素。省流量模式下不等媒體也能進場。
    const el = new Audio()
    el.preload = 'auto'
    const ready = this.song(n).then(url => {
      if (!url || this.cur?.n === n) return
      this.primed = el
      return new Promise<void>(resolve => {
        el.oncanplay = el.onerror = () => { el.oncanplay = el.onerror = null; resolve() }
        el.src = url
      })
    })
    await Promise.race([ready, new Promise<void>(resolve => setTimeout(resolve, 3000))])
  }
  private song(n: string) { let u = this.music.get(n); if (!u) this.music.set(n, u = fetch(`audio/${n}.m4a`).then(async r => r.ok && /audio|octet|mp4/.test(r.headers.get('content-type') ?? 'audio') ? URL.createObjectURL(await r.blob()) : '').catch(() => '').then(q => { /* 沒抓到就忘掉，下次再抓 */ if (!q) this.music.delete(n); return q })); return u }
  /** 三台唱盤輪流用：換歌、接回開頭都是兩台疊著淡過去 */ private decks: Deck[] = []
  private musicOn=false
  enableMusic(){ this.musicOn=true; void this.play(this.wantMusic) }
  async play(n: string, fade = 1.8, again?: Deck) {
    this.wantMusic = n; if (!this.musicOn || !this.ctx || (this.cur?.n === n && !again)) return; const u = n ? await this.song(n) : ''; if (this.wantMusic !== n || (again ? this.cur !== again : this.cur?.n === n)) return
    const c = this.ctx, t = c.currentTime, o = this.cur; if (o) { o.g.gain.setTargetAtTime(0, t, fade / 3); o.off = t + fade + .5; this.cur = undefined; setTimeout(() => { if (o !== this.cur && o.off <= c.currentTime + .1) o.el.pause() }, fade * 1000 + 600) } if (!u) return
    let d = this.decks.filter(d => d !== o).sort((a, b) => a.off - b.off)[0]; if (!d || (d.off > t && this.decks.length < 3)) { const el = this.primed?.src === u ? this.primed : new Audio(), g = c.createGain(); if (el === this.primed) this.primed = undefined; el.loop = true; el.preload = 'auto'; el.addEventListener('error', () => { /* 放不出來：丟掉重抓 */ if (!d) return; this.music.delete(d.n); if (this.cur === d) this.cur = undefined }); c.createMediaElementSource(el).connect(g).connect(this.mus); this.decks.push(d = { el, g, n, off: 0, end: false }) }
    d.n = n; d.off = Infinity; d.end = false; if (d.el.src !== u) d.el.src = u; else d.el.currentTime = 0; d.g.gain.cancelScheduledValues(t); d.g.gain.setValueAtTime(0, t); d.g.gain.setTargetAtTime(1, t, fade / 3); this.cur = d; if (!this.still) void d.el.play().catch(() => 0)
  }
  /** 快到結尾：另一台準時從頭接上（沒趕上就靠 loop 自己接） */
  private lost = 0; private seam() { const d = this.cur; if (!d && this.wantMusic && this.ctx!.currentTime > this.lost) { /* 這首沒放成：隔一陣子再試 */ this.lost = this.ctx!.currentTime + 15; void this.play(this.wantMusic) } if (!d || d.end || !(d.el.duration - d.el.currentTime < .4)) return; d.end = true; setTimeout(() => { if (this.cur === d && !d.el.paused) void this.play(d.n, .12, d) }, Math.max(0, (d.el.duration - d.el.currentTime) * 1000 - 40)) }
  private vb = new Map<string, AudioBuffer | null>(); private vs?: AudioBufferSourceNode
  async say(id: string) { if (!this.ctx) return; if (!this.vb.has(id)) { this.vb.set(id, null); this.vb.set(id, await this.load(`voice/${id}.m4a`)) } const b = this.vb.get(id); if (!b) return; try { this.vs?.stop() } catch { /* 已停 */ } const s = this.ctx.createBufferSource(); s.buffer = b; s.connect(this.voi); s.start(); this.vs = s; const t = this.ctx.currentTime; this.mus.gain.setTargetAtTime(this.vol.music * .22, t, .15); this.mus.gain.setTargetAtTime(this.vol.music * .6, t + b.duration, .5) }
  /** 目前輸出音量 dBFS（測試用） */
  level() { if (!this.ctx) return -99; const d = new Float32Array(2048); this.an.getFloatTimeDomainData(d); let s = 0; for (const x of d) s += x * x; return +(10 * Math.log10(s / 2048 + 1e-10)).toFixed(1) }
  get state() { return { ctx: this.ctx?.state ?? 'none', music: this.cur?.n ?? '', files: this.decks.map(d => `${d.n}:${d.el.duration.toFixed(0)}s${d.el.paused ? '停' : ''}@${d.el.currentTime.toFixed(1)}`) } }
}
