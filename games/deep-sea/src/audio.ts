import * as THREE from 'three'
import { clamp } from './config'
export const START_SFX = ['tap','tick','splash','scanok']
const SFX = ['ping', 'creak1', 'creak2', 'creak3', 'crack', 'hit', 'blow', 'alarm', 'tick', 'scanok', 'tap', 'grab', 'servo', 'splash', 'eruption', 'whaleclick', 'whalebuzz', 'whalemoan', 'squidhit', 'glow', 'powerdown', 'beep', 'upgrade']
const BIG = new Set(['alarm', 'hit', 'crack', 'upgrade', 'powerdown'])
export type Track = 'm_reef' | 'm_twilight' | 'm_abyss' | 'm_climax' | 'm_home' | 'm_ice' | 'm_fall' | ''
export class Sound {
  c: AudioContext | null = null; buf: Record<string, AudioBuffer> = {}; raw: Record<string, Promise<ArrayBuffer>> = {}; master!: GainNode; mus!: GainNode; fx!: GainNode; lp!: BiquadFilterNode; track: Track = ''; private cur: { g: GainNode; stop: () => void } | null = null; private eng: { g: GainNode; o: OscillatorNode; o2: OscillatorNode; f: BiquadFilterNode; ng: GainNode } | null = null; private amb!: GainNode; private surf!: GainNode; private ambF!: BiquadFilterNode; vol = { music: 1, sfx: 1, voice: 1 }; loaded = false; private vg!: GainNode; private vs: AudioBufferSourceNode | null = null; private lines: Record<string, number> = {}; have: string[] = []
  constructor() { for (const n of START_SFX) { this.raw[n] = fetch(`audio/${n}.m4a`).then((r) => r.arrayBuffer()); this.raw[n].catch(() => {}) /* 少一個音效不影響遊戲 */ } void fetch('audio/index.json').then((r) => r.json()).then((j) => { this.lines = j.voice ?? {}; this.have = j.music ?? [] }).catch(() => {}) }
  /** 播一句台詞，回傳秒數；沒有錄音檔時回傳 0，只靠字幕 */
  get hasVoice() { return Object.keys(this.lines).length > 0 }
  private vq = 0
  voice(id: string) { const d = this.lines[id]; if (!d || this.vol.voice <= 0) return 0; const c = this.c, q = ++this.vq; if (c && this.vol.voice > 0) void this.decode('v/' + id).then((b) => { if (q !== this.vq) return /* 已經離開或換句了 */; this.stopVoice(); const s = c.createBufferSource(); s.buffer = b; s.connect(this.vg); s.start(); this.vs = s; const t = c.currentTime; this.duck.gain.setTargetAtTime(.42, t, .12); this.duck.gain.setTargetAtTime(1, t + b.duration, .5) }).catch(() => {}); return d }
  stopVoice() { this.vq++; try { this.vs?.stop() } catch { /* 已停 */ } this.vs = null; if (this.c) { this.duck.gain.cancelScheduledValues(this.c.currentTime); this.duck.gain.setTargetAtTime(1, this.c.currentTime, .2) } }
  private duck!: GainNode
  /** 必須在第一次觸控裡呼叫（iOS / Android 規定） */
  unlock() { this.prepare(); this.want = true; if (this.c!.state !== 'running') this.c!.resume().catch(() => {}) }
  /** 想不想要有聲音。剛按繼續又馬上暫停時，恢復那個動作會晚到，看到不一致就再停一次 */ private want = false
  /** 載入時先把音訊節點建好、音效解碼好（暫停狀態），第一次觸控就不會卡一下 */
  prepare() {
    if (this.c) return; const c = (this.c = new AudioContext()); void c.suspend(); c.onstatechange = () => { if (c.state === 'running' && !this.want) c.suspend().catch(() => {}) }; const comp = c.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 5; comp.connect(c.destination); this.master = c.createGain(); this.master.connect(comp); this.lp = c.createBiquadFilter(); this.lp.type = 'lowpass'; this.lp.frequency.value = 9000; this.lp.connect(this.master); this.fx = c.createGain(); this.fx.connect(this.lp); this.mus = c.createGain(); this.duck = c.createGain(); this.mus.connect(this.duck); this.duck.connect(this.master); this.vg = c.createGain(); this.vg.connect(this.master); this.setVol(this.vol.music, this.vol.sfx, this.vol.voice)
    // 雜訊底：水聲、推進器、海面
    const n = c.createBuffer(1, 24000 * 4, 24000), d = n.getChannelData(0); let b = 0; for (let i = 0; i < d.length; i++) { b = b * .970 + (Math.random() * 2 - 1) * .18; d[i] = b } for (let i = 0; i < 4000; i++) { const k = i / 4000; d[i] = d[i] * k + d[d.length - 4000 + i] * (1 - k) }
    const src = (f: number, type: BiquadFilterType) => { const s = c.createBufferSource(); s.buffer = n; s.loop = true; s.loopEnd = 4 - 4000 / 24000; const q = c.createBiquadFilter(); q.type = type; q.frequency.value = f; const g = c.createGain(); g.gain.value = 0; s.connect(q); q.connect(g); g.connect(this.fx); s.start(0, Math.random() * 3); return { g, q } }
    const a = src(320, 'lowpass'); this.amb = a.g; this.ambF = a.q; this.surf = src(900, 'bandpass').g; const en = src(260, 'bandpass'); const g = c.createGain(); g.gain.value = 0; const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 240; f.connect(g); g.connect(this.fx); const o = c.createOscillator(), o2 = c.createOscillator(); o.type = 'sawtooth'; o2.type = 'triangle'; o.frequency.value = 44; o2.frequency.value = 67; o.connect(f); o2.connect(f); o.start(); o2.start(); this.eng = { g, o, o2, f, ng: en.g }
    void Promise.all(START_SFX.map(async (k) => { try { this.buf[k] = await c.decodeAudioData(await this.raw[k]) } catch { /* 個別音效壞掉不影響遊戲 */ } })).then(() => { this.loaded = true })
    const t = this.track; this.track = ''; if (t) this.music(t)
  }
  async effects(){
    for(const n of SFX)if(!START_SFX.includes(n)){
      await this.decode(n).catch(()=>{})
    }
  }
  setVol(m: number, s: number, v = this.vol.voice) { this.vol = { music: m, sfx: s, voice: v }; if (this.c) { this.mus.gain.value = m * .75; this.fx.gain.value = s; this.vg.gain.value = v } }
  get wants() { return this.want }
  pause(p: boolean) { this.want = !p; if (this.c) (p ? this.c.suspend() : this.c.resume()).catch(() => {}) /* 失敗了下次觸控會再試 */ }
  /** 銅鐘一次敲擊，幾個非整數倍泛音各自衰減，沿用音效音量與暫停。 */
  bell() {
    const c = this.c
    if (!c) return
    for (const [hz,level,decay] of [[293,.33,3],[593,.18,2.4],[799,.11,1.6],[1244,.09,1.1],[1871,.05,.5]]) {
      const o = c.createOscillator(), amp = c.createGain(), now = c.currentTime
      o.frequency.value = hz
      amp.gain.setValueAtTime(.001,now)
      amp.gain.exponentialRampToValueAtTime(level,now+.009)
      amp.gain.exponentialRampToValueAtTime(.0001,now+decay)
      o.connect(amp); amp.connect(this.fx); o.start(now); o.stop(now+decay)
    }
  }
  private on = 0
  play(n: string, v = 1, rate = 1, pan = 0) { const c = this.c, b = this.buf[n]; if (!c || !b || (this.on > 11 && !BIG.has(n))) return /* 同時太多聲音會糊成一團 */; const s = c.createBufferSource(); this.on++; s.onended = () => { this.on-- }; s.buffer = b; s.playbackRate.value = rate; const g = c.createGain(); g.gain.value = v; const p = c.createStereoPanner(); p.pan.value = clamp(pan, -1, 1); s.connect(g); g.connect(p); p.connect(this.fx); s.start(); return s }
  private delta = new THREE.Vector3(); private right = new THREE.Vector3()
  at(n: string, p: THREE.Vector3 | undefined, cam: THREE.Camera, v = 1, rate = 1) { if (!p) return this.play(n, v, rate); const d = this.delta.subVectors(p, cam.position), l = d.length(), r = this.right.set(1, 0, 0).applyQuaternion(cam.quaternion); this.play(n, v / (1 + l * .045), rate, d.dot(r) / Math.max(l, 1) * .8) }
  // 載入畫面與實際播放共用解碼，失敗時允許下次再抓。
  private pending = new Map<string, Promise<AudioBuffer>>()
  private decode(n: string) {
    if (this.buf[n]) return Promise.resolve(this.buf[n])
    const existing = this.pending.get(n)
    if (existing) return existing
    const p = fetch(`audio/${n}.m4a`).then(r => r.arrayBuffer()).then(a => this.c!.decodeAudioData(a))
      .then(b => {
        if (n.startsWith('v/')) {
          if (this.vol.voice <= 0) return b
          const voices = Object.keys(this.buf).filter(k => k.startsWith('v/'))
          if (voices.length >= 8) delete this.buf[voices[0]]
        } else if(n.startsWith('m_')){
          const tracks=Object.keys(this.buf).filter(k=>k.startsWith('m_')&&k!==this.track)
          if(tracks.length>=3)delete this.buf[tracks[0]]
        }
        return this.buf[n] = b
      }).finally(() => this.pending.delete(n))
    this.pending.set(n, p)
    return p
  }
  warm(n: string) { if (this.c && !this.buf[n] && (!n.startsWith('v/') || (this.vol.voice > 0 && this.lines[n.slice(2)]))) void this.decode(n).catch(() => {}) }
  /** 音樂：兩份交疊循環，避開 AAC 開頭的空隙 */
  music(n: Track) {
    if (n && this.have.length && !this.have.includes(n)) n = n === 'm_home' ? 'm_reef' : 'm_twilight'
    if (n === this.track) return; this.track = n; const c = this.c; if (!c) return; if (this.cur) { const o = this.cur; o.g.gain.cancelScheduledValues(c.currentTime); o.g.gain.setTargetAtTime(0, c.currentTime, 1.1); setTimeout(() => o.stop(), 6000); this.cur = null } if (!n) return
    const g = c.createGain(); g.gain.value = 0; g.connect(this.mus); let alive = true; const nodes: AudioBufferSourceNode[] = []; const me = { g, stop: () => { alive = false; nodes.forEach((s) => { try { s.stop() } catch { /* 已停 */ } }); g.disconnect() } }; this.cur = me
    void this.decode(n).then((b) => { if (!alive || this.cur !== me) return; g.gain.setTargetAtTime(1, c.currentTime, 1.6); const X = .6; const go = (t: number) => { if (!alive) return; const s = c.createBufferSource(), e = c.createGain(); s.buffer = b; e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(1, t + X); e.gain.setValueAtTime(1, t + b.duration - X); e.gain.linearRampToValueAtTime(0, t + b.duration); s.connect(e); e.connect(g); s.start(t); nodes.push(s); if (nodes.length > 3) nodes.shift(); const next = t + b.duration - X; const w = () => { if (!alive) return; if (c.currentTime > next - 2) go(next); else setTimeout(w, 500) }; w() }; go(c.currentTime + .05) }).catch(() => { if (this.cur === me) setTimeout(() => { if (this.cur === me && this.track === n) { this.cur = null; me.stop(); this.track = ''; this.music(n) } }, 8000) /* 沒載到：等一下再試 */ })
  }
  frame(thrust: number, bal: number, depth: number, above: boolean, pw: number) { const c = this.c, e = this.eng; if (!c || !e) return; const t = c.currentTime, k = .12, a = Math.abs(thrust) * pw; e.g.gain.setTargetAtTime((.012 + a * .055 + Math.abs(bal) * .02) * (pw > 0 ? 1 : 0), t, k); e.o.frequency.setTargetAtTime(38 + a * 46, t, .25); e.o2.frequency.setTargetAtTime(57 + a * 71 + Math.abs(bal) * 22, t, .25); e.f.frequency.setTargetAtTime(170 + a * 420, t, .2); e.ng.gain.setTargetAtTime(a * .16, t, k); this.amb.gain.setTargetAtTime(above ? .05 : .20 + Math.min(.16, depth / 3000), t, .3); this.ambF.frequency.setTargetAtTime(above ? 700 : 380 - Math.min(230, depth * .25), t, .3); this.surf.gain.setTargetAtTime(above ? .28 : Math.max(0, .10 - depth * .005), t, .3); this.lp.frequency.setTargetAtTime(above ? 15000 : 7500, t, .2) }
}
