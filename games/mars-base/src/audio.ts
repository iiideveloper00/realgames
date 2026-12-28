// 聲音：環境與音效即時合成，配樂用檔案。火星空氣稀薄，高頻傳不遠，所以艙外聲音都悶悶的；腳步與機具是從太空衣傳進來的。
type Loop = 'rotor' | 'jet2' | 'drill' | 'brush' | 'valve' | 'laser' | 'jet'
import { have } from './env'
export class Sound {
  ctx: AudioContext | null = null; private lim!: DynamicsCompressorNode; private live = 0; private out!: GainNode; private sfx!: GainNode; private suit!: BiquadFilterNode; private noise!: AudioBuffer; private brown!: AudioBuffer; private breathG!: GainNode; private breathF!: BiquadFilterNode; private windG!: GainNode; private windF!: BiquadFilterNode; private motG!: GainNode; private mot: OscillatorNode[] = []; private rumG!: GainNode; private motF!: BiquadFilterNode; private fan!: GainNode; private nextB = 0; private loops = new Map<Loop, { g: GainNode; stop: () => void }>()
  vol = 1; mus = .55; voc = 1; private voiceG!: GainNode; private voices: Record<string, string> | null = null; private vsrc: AudioBufferSourceNode | null = null; private vb = new Map<string, Promise<AudioBuffer>>(); private music = new Map<string, { b: AudioBuffer | null; g: GainNode; s: AudioBufferSourceNode | null; off: number; bad: number }>(); private cur = ''; private alarmT = 0
  /** 兩段雜訊（十幾萬個亂數）趁載入畫面先算好：以前是按下「開始」那一刻才算，手機上會卡一格 */
  prep(c?: AudioContext) {
    const R = c?.sampleRate ?? 48000, n = R * 3, mk = () => c ? c.createBuffer(1, n, R) : new AudioBuffer({ length: n, sampleRate: R, numberOfChannels: 1 }); try { this.noise = mk(); this.brown = mk() } catch { return /* 舊瀏覽器不能先做：按下去再算 */ }
    const a = this.noise.getChannelData(0), b = this.brown.getChannelData(0); let l = 0; for (let i = 0; i < n; i++) { a[i] = Math.random() * 2 - 1; l = (l + a[i] * .02) / 1.02; b[i] = l * 3.4 } for (let i = 0; i < 4000; i++) { const k = i / 4000; a[i] = a[i] * k + a[n - 4000 + i] * (1 - k); b[i] = b[i] * k + b[n - 4000 + i] * (1 - k) }
  }
  private unlocked = false
  // 載入中也能碰首頁。觸控回呼只解鎖，建立音效節點留給預熱工作。
  unlock() {
    this.unlocked = true
    if (this.ctx && this.ctx.state !== 'running') this.pause(false)
  }
  start(warm = false) {
    if (!warm) this.unlocked = true
    if (this.ctx) { if (!warm && this.ctx.state !== 'running') this.pause(false); return }
    const C = window.AudioContext ?? (window as any).webkitAudioContext; if (!C) return; let c: AudioContext
    try { c = this.ctx = new C() } catch { return }
    this.pause(!this.unlocked)
    const lim = this.lim = c.createDynamicsCompressor(); lim.threshold.value = -12; lim.ratio.value = 5; lim.connect(c.destination); this.out = c.createGain(); this.out.gain.value = this.vol; this.out.connect(lim); this.sfx = c.createGain(); this.sfx.gain.value = .9; this.sfx.connect(this.out); this.voiceG = c.createGain(); this.voiceG.gain.value = this.voc; this.voiceG.connect(lim); this.suit = c.createBiquadFilter(); this.suit.type = 'lowpass'; this.suit.frequency.value = 1500; this.suit.connect(this.sfx)
    if (!this.noise) this.prep(c)
    const loop = (buf: AudioBuffer, f: number, type: BiquadFilterType, q = .6) => { const s = c.createBufferSource(); s.buffer = buf; s.loop = true; s.loopEnd = 3 - 4000 / buf.sampleRate; const F = c.createBiquadFilter(); F.type = type; F.frequency.value = f; F.Q.value = q; const g = c.createGain(); g.gain.value = 0; s.connect(F); F.connect(g); s.start(0, Math.random() * 2); return { F, g } }
    const br = loop(this.noise, 700, 'bandpass', .9); this.breathF = br.F; this.breathG = br.g; br.g.connect(this.sfx); const w = loop(this.brown, 260, 'lowpass'); this.windF = w.F; this.windG = w.g; w.g.connect(this.sfx); const r = loop(this.brown, 170, 'lowpass'); this.rumG = r.g; r.g.connect(this.sfx); const f = loop(this.noise, 210, 'bandpass', 2); this.fan = f.g; f.g.gain.value = .012; f.g.connect(this.sfx)
    this.motG = c.createGain(); this.motG.gain.value = 0; this.motF = c.createBiquadFilter(); this.motF.type = 'lowpass'; this.motF.frequency.value = 500; this.motF.connect(this.motG); this.motG.connect(this.sfx); for (const [t, d] of [['sawtooth', 0], ['triangle', 7], ['sawtooth', -9]] as const) { const o = c.createOscillator(); o.type = t; o.detune.value = d; o.frequency.value = 50; o.connect(this.motF); o.start(); this.mot.push(o) }
    this.nextB = c.currentTime + .5; if (this.cur) { const k = this.cur; this.cur = ''; this.play(k) }
  }
  pause(p: boolean) { if (!this.ctx || (!p && !this.unlocked)) return; (p ? this.ctx.suspend() : this.ctx.resume()).catch(() => { /* 系統還不給開：下一次碰螢幕會再試 */ }) }
  /** 停掉所有連續音：暫停、換地方時用；還在做的那件事下一格會自己再開 */
  calm() { for (const k of [...this.loops.keys()]) this.loop(k, false) }
  volume(v: number, m: number, k = this.voc) { this.vol = v; this.mus = m; this.voc = k; if (!this.ctx) return; this.voiceG.gain.setTargetAtTime(k, this.ctx.currentTime, .05); this.out.gain.setTargetAtTime(v, this.ctx.currentTime, .05); const x = this.music.get(this.cur); if (x) x.g.gain.setTargetAtTime(m, this.ctx.currentTime, .2) }
  /** 配音清單：{ "說話者|台詞": 檔名 }。沒有檔案就只有字幕 */
  // 只解碼遊戲自帶的開場素材。播放仍等第一次操作，沒有離線解碼時走原有路徑。
  private opening: Promise<AudioBuffer> | null = null
  async primeOpening() {
    if (typeof OfflineAudioContext === 'undefined') return this.loadVoices()
    try {
      const c = new OfflineAudioContext(1, 1, 48000)
      const decode = async (url: string) => {
        const r = await fetch(url)
        if (!r.ok) throw Error(String(r.status))
        return c.decodeAudioData(await r.arrayBuffer())
      }
      if (!this.ctx) {
        this.opening = decode('./audio/explore.m4a')
        this.opening.catch(() => { this.opening = null })
      }
      await this.loadVoices()
      const f = this.voices?.['阿塔|早安。我是阿塔。']
      if (f && !this.vb.has(f)) {
        const v = decode('./voice/' + f)
        this.vb.set(f, v)
        v.catch(() => this.vb.delete(f))
      }
    } catch { await this.loadVoices() }
  }
  async loadVoices() { if (have('voice/index.json')) try { const r = await fetch('./voice/index.json'); if (r.ok && (r.headers.get('content-type') ?? '').includes('json')) this.voices = await r.json() } catch { /* 沒有配音 */ } }
  get hasVoice() { return !!this.voices && Object.keys(this.voices).length > 0 }
  hush() { try { this.vsrc?.stop() } catch { /* 已停 */ } this.vsrc = null }
  voice(who: string, t: string) { this.hush(); const c = this.ctx, f = this.voices?.[`${who}|${t}`]; if (!c || !f || !this.voc) return; let b = this.vb.get(f); if (!b) { b = fetch(`./voice/${f}`).then(r => r.arrayBuffer()).then(a => c.decodeAudioData(a)); this.vb.set(f, b); if (this.vb.size > 10) this.vb.delete(this.vb.keys().next().value!) } b.then(b => { this.hush(); const s = this.vsrc = c.createBufferSource(); s.buffer = b; s.connect(this.voiceG); s.start() }).catch(() => this.vb.delete(f)) }
  play(name: string) {
    name = ALT[name] && !HAVE.has(name) ? ALT[name] : name; if (name === this.cur) return; const c = this.ctx, was = this.cur, old = this.music.get(was); this.cur = name; if (!c) return
    if (old) { old.g.gain.cancelScheduledValues(c.currentTime); old.g.gain.setTargetAtTime(0, c.currentTime, 1.2); clearTimeout(old.off); old.off = window.setTimeout(() => { if (this.cur === was) return; try { old.s?.stop() } catch { /* 已停 */ } old.s = old.b = null }, 6000) } /* 解壓後一段約 30 MB，換歌就放掉；六秒內又換回來就接著同一份，不會疊播 */ if (!name) return
    let m = this.music.get(name); if (!m) { m = { b: null, g: c.createGain(), s: null, off: 0, bad: 0 }; m.g.gain.value = 0; m.g.connect(this.lim) /* 不經過音效的總音量：把音效關掉，配樂還在 */; this.music.set(name, m) }
    const go = () => { if (this.cur !== name || !m!.b) return; if (!m!.s) { const s = c.createBufferSource(); s.buffer = m!.b; s.loop = true; s.connect(m!.g); s.start(); m!.s = s } m!.g.gain.cancelScheduledValues(c.currentTime); m!.g.gain.setTargetAtTime(this.mus, c.currentTime, 1.6) }
    const opening = name === 'explore' ? this.opening : null
    if (opening) this.opening = null
    if (m.b) go(); else (opening ?? fetch(`./audio/${name}.m4a`).then(r => r.ok ? r.arrayBuffer() : Promise.reject(r.status)).then(b => c.decodeAudioData(b))).then(b => { m!.b = b; go() }).catch(e => { console.warn('music', name, e); if (++m!.bad < 3) setTimeout(() => { if (this.cur === name && !m!.s) { this.cur = ''; this.play(name) } }, 4000 * m!.bad) })
  }
  /** 每影格更新連續音 */
  update(o: { exert: number; o2: number; storm: number; speed: number; power: number; air: number; driving: boolean; helmet: boolean; inside: boolean; quiet: boolean }) {
    const c = this.ctx; if (!c || c.state !== 'running') return; const t = c.currentTime, S = (p: AudioParam, v: number, k = .12) => p.setTargetAtTime(v, t, k)
    if (t > this.nextB) {
      const low = o.o2 < .15 ? 1 : 0, ex = Math.min(1, o.exert + low * .6), per = 4.3 - 2.3 * ex, L = (o.quiet ? .35 : 1) * (o.helmet ? .115 : .062) * (1 + ex * .8), i = per * .38, q = per * .46, g = this.breathG.gain, f = this.breathF.frequency
      g.cancelScheduledValues(t); g.setValueAtTime(.0001, t); g.linearRampToValueAtTime(L * .8, t + i * .55); g.linearRampToValueAtTime(.0001, t + i); f.setValueAtTime(820, t); f.linearRampToValueAtTime(1350, t + i); const e = t + i + per * .06; g.setValueAtTime(.0001, e); g.linearRampToValueAtTime(L, e + q * .22); g.exponentialRampToValueAtTime(.0004, e + q); f.setValueAtTime(760, e); f.linearRampToValueAtTime(430, e + q); this.nextB = t + per * (.95 + Math.random() * .12)
    }
    const gu = .75 + .25 * Math.sin(t * .37) * Math.sin(t * .83 + 1); S(this.windG.gain, (o.inside ? .3 : 1) * (.10 + o.storm * .85) * gu, .4); S(this.windF.frequency, 190 + 90 * gu + o.storm * 520 * gu, .4); S(this.fan.gain, o.inside ? .03 : .012, .5)
    const d = o.driving ? 1 : 0, sp = Math.min(1, Math.abs(o.speed) / 10); S(this.motG.gain, d * (.035 + .075 * Math.min(1, o.power) + sp * .03)); S(this.motF.frequency, 240 + sp * 900 + o.power * 300); this.mot.forEach((m, i) => S(m.frequency, (42 + sp * 150) * [1, 2.01, 3.02][i], .08)); S(this.rumG.gain, sp * (1 - o.air / 6) * .95 * (o.driving ? 1 : .3), .06)
  }
  private env(g: GainNode, v: number, a: number, d: number, t: number) { g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + a + d) }
  private ns(v: number, f: number, d: number, type: BiquadFilterType = 'lowpass', q = .7, dst: AudioNode = this.suit, when = 0, f2 = 0) { const c = this.ctx; if (!c || this.live > 47) return; const t = c.currentTime + when, s = c.createBufferSource(), F = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.noise; F.type = type; F.frequency.setValueAtTime(f, t); if (f2) F.frequency.exponentialRampToValueAtTime(f2, t + d); F.Q.value = q; s.connect(F); F.connect(g); g.connect(dst); this.env(g, v, .006, d, t); this.live++; s.onended = () => { this.live-- }; s.start(t, Math.random() * 2, d + .1) }
  private tone(f: number, v: number, d: number, type: OscillatorType = 'sine', when = 0, f2 = 0, dst: AudioNode = this.sfx, a = .008) { const c = this.ctx; if (!c || this.live > 47) return; const t = c.currentTime + when, o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d); o.connect(g); g.connect(dst); this.env(g, v, a, d, t); this.live++; o.onended = () => { this.live-- }; o.start(t); o.stop(t + a + d + .05) }
  /** 連跳與過門：音階一階一階往上 */
  chain(n: number) { const f = 330 * 2 ** ([0, 2, 4, 7, 9, 12][Math.min(5, n - 1)] / 12); this.tone(f, .07, .22, 'triangle', 0, 0, this.sfx, .01); this.tone(f * 2, .03, .3, 'sine', .02) }
  gate(n: number) { const f = 392 * 2 ** ([0, 2, 4, 5, 7, 9, 11, 12, 14, 16][Math.min(9, n - 1)] / 12); this.tone(f, .08, .35, 'triangle', 0, 0, this.sfx, .01); this.tone(f * 1.5, .06, .5, 'triangle', .08, 0, this.sfx, .01) }
  pick() { this.tone(880, .07, .12, 'triangle'); this.tone(1320, .06, .25, 'triangle', .07) }
  crack(v: number) { this.ns(.3 * v, 1400, .12, 'bandpass', 1.2); this.ns(.35 * v, 260, .5, 'lowpass', .7, this.suit, .05); for (let i = 0; i < 5; i++) this.ns(.12 * v, 700 + Math.random() * 1600, .05, 'bandpass', 2, this.suit, .05 + Math.random() * .4) }
  boom(d: number) { const v = 1 / (1 + d * d / 900), t = Math.min(1.2, d / 240); this.ns(.55 * v, 240, 1.1, 'lowpass', .7, this.sfx, t); this.tone(52, .6 * v, .7, 'sine', t, 22, this.sfx); if (d < 40) { this.ns(.4 * v, 1500, .16, 'bandpass', .8, this.sfx, t); for (let i = 0; i < 6; i++) this.ns(.09 * v, 900 + Math.random() * 1800, .05, 'bandpass', 2, this.sfx, t + .25 + Math.random() * .7) } }
  /** 一陣強風撲過來：由遠到近再過去 */
  gust(v: number) { const c = this.ctx; if (!c || v < .05) return; const t = c.currentTime, s = c.createBufferSource(), F = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.noise; s.loop = true; F.type = 'bandpass'; F.Q.value = .9; F.frequency.setValueAtTime(260, t); F.frequency.linearRampToValueAtTime(980, t + 1.1); F.frequency.linearRampToValueAtTime(320, t + 3.4); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.55 * v, t + .9); g.gain.linearRampToValueAtTime(.42 * v, t + 1.9); g.gain.linearRampToValueAtTime(.0001, t + 3.6); s.connect(F); F.connect(g); g.connect(this.suit); s.start(t, Math.random() * 2); s.stop(t + 3.7) }
  whistle() { this.tone(1500, .035, .9, 'sine', 0, 420, this.sfx, .2) }
  medal() { [392, 523, 659, 784, 1047, 1319].forEach((f, i) => this.tone(f, .07, .5, 'triangle', i * .075, 0, this.sfx, .01)) }
  step(k: number) { this.ns(.16 + k * .13, 420 + k * 200, .10 + k * .05); this.tone(62, .13 * k + .05, .09, 'sine', 0, 38); if (k > .4) this.ns(.05, 2400, .05, 'bandpass', 1, this.suit, .02) }
  land(v: number) { this.ns(.35 * Math.min(1, v / 3), 500, .22); this.tone(58, .4 * Math.min(1, v / 3), .2, 'sine', 0, 30); this.tone(190, .02, .16, 'triangle', .02, 120) }
  thud(v: number) { this.ns(.3 * v, 300, .3); this.tone(48, .45 * v, .28, 'sine', 0, 28); this.tone(310, .05 * v, .2, 'square', 0, 180, this.suit) }
  click() { this.tone(1250, .05, .035, 'square'); this.tone(820, .035, .05, 'square', .03) }
  beep(n = 1) { for (let i = 0; i < n; i++) this.tone(980, .06, .08, 'sine', i * .14) }
  radio() { this.ns(.05, 1900, .09, 'bandpass', 3, this.sfx); this.tone(1480, .025, .05, 'square', .02) }
  ok() { [523, 659, 784, 1047].forEach((f, i) => this.tone(f, .075, .65 + i * .1, 'triangle', i * .09, 0, this.sfx, .02)) }
  big() { [262, 392, 523, 659, 784, 1047].forEach((f, i) => this.tone(f, .075, 1.8, 'triangle', i * .13, 0, this.sfx, .05)); this.tone(131, .12, 2.6, 'sine', 0, 0, this.sfx, .2) }
  bad() { this.tone(220, .12, .3, 'sawtooth', 0, 130, this.suit); this.tone(165, .12, .4, 'sawtooth', .16, 90, this.suit) }
  hiss(d = .8) { this.ns(.16, 3200, d, 'highpass', .5, this.sfx, 0, 900); this.tone(90, .08, .2, 'sine', d) }
  clunk() { this.tone(140, .2, .12, 'square', 0, 70, this.suit); this.ns(.2, 900, .08); this.ns(.12, 600, .1, 'lowpass', 1, this.suit, .09) }
  powerUp() { this.tone(70, .15, 1.5, 'sawtooth', 0, 210, this.suit, .1); this.tone(440, .05, 1.2, 'sine', .5, 880); this.clunk() }
  powerDown() { this.tone(210, .16, 1.6, 'sawtooth', 0, 45, this.suit); this.clunk() }
  alarm(dt: number, on: boolean) { if (!on) { this.alarmT = 0; return } this.alarmT -= dt; if (this.alarmT <= 0) { this.alarmT = 2.6; this.tone(740, .07, .16, 'square', 0, 0, this.suit); this.tone(560, .07, .22, 'square', .2, 0, this.suit) } }
  loop(k: Loop, on: boolean, v = 1, p = 1) {
    const c = this.ctx; if (!c) return; let l = this.loops.get(k)
    if (on && !l) {
      const g = c.createGain(); g.gain.value = 0; g.connect(k === 'laser' ? this.sfx : this.suit); const ss: AudioScheduledSourceNode[] = [], N = (f: number, t: BiquadFilterType, q: number, a: number) => { const s = c.createBufferSource(); s.buffer = this.noise; s.loop = true; const F = c.createBiquadFilter(); F.type = t; F.frequency.value = f; F.Q.value = q; const G = c.createGain(); G.gain.value = a; s.connect(F); F.connect(G); G.connect(g); s.start(); ss.push(s) }, O = (f: number, t: OscillatorType, a: number) => { const o = c.createOscillator(); o.type = t; o.frequency.value = f; const G = c.createGain(); G.gain.value = a; o.connect(G); G.connect(g); o.start(); ss.push(o) }
      if (k === 'drill') { O(74, 'sawtooth', .20); O(149, 'square', .08); O(11, 'square', .06); N(600, 'bandpass', 1, .55) } if (k === 'jet') { N(180, 'lowpass', .6, 1.5); N(900, 'bandpass', .6, .5); O(41, 'sawtooth', .22) } if (k === 'jet2') { N(2600, 'bandpass', .5, .34); N(420, 'lowpass', .7, .9) } if (k === 'rotor') { N(310, 'bandpass', 1.6, .5); O(62, 'sawtooth', .05); O(27, 'triangle', .10) } if (k === 'brush') N(1500, 'bandpass', .7, .32); if (k === 'valve') { N(420, 'bandpass', 5, .5); O(96, 'triangle', .1) } if (k === 'laser') { O(1900, 'sine', .015); O(31, 'square', .05); N(5200, 'bandpass', 3, .08) }
      l = { g, stop: () => { g.gain.setTargetAtTime(0, c.currentTime, .06); setTimeout(() => { ss.forEach(s => s.stop()); g.disconnect() }, 500) } }; this.loops.set(k, l)
    }
    if (l) { if (!on) { l.stop(); this.loops.delete(k) } else l.g.gain.setTargetAtTime(v * p, c.currentTime, .05) }
  }
}
/** 已經做好的配樂；還沒做的先用風格接近的頂替 */
const HAVE = new Set(['base', 'explore', 'storm', 'cave', 'land', 'rally', 'home']), ALT: Record<string, string> = { cave: 'storm', land: 'explore', rally: 'explore', home: 'base' }
