import * as THREE from 'three'
import { VOICE } from './voice'
import TUNES from './tunes.json'
import { hyp } from './num'
import { limit } from './limit'
export type Mood = '' | 'calm' | 'tense' | 'storm' | 'hunt' | 'den' | 'tundra' | 'gorge' | 'bear' | 'chase' | 'spring'
const SCORE: Record<Exclude<Mood, ''>, string[]> = { calm: ['m_calm'], tense: ['m_tundra', 'm_hunt'], hunt: ['m_hunt'], storm: ['m_storm'], den: ['m_den', 'm_calm'], tundra: ['m_tundra'], gorge: ['m_gorge', 'm_storm'], bear: ['m_storm'], chase: ['m_gorge', 'm_hunt'], spring: ['m_spring', 'm_calm'] }
type C = { pos: THREE.Vector3; kind: string; rig: { scale: number }; voice: number }
/** 循環音的實際週期（秒）；檔案後面多接了 0.2 秒開頭 */
const PERIOD: Record<string, number> = { wind: 19.5, blizzard: 19.5, forest: 24, river: 12.5, birds: 21 }
/** 配樂：檔名 → 循環長度（秒），由 tools/loop_music.py 產生 */
const TUNE: Record<string, number> = TUNES
/** 聲音：第一次觸控後才啟動；切到背景暫停 */
export class Sound {
  ctx: AudioContext | null = null; private buf = new Map<string, AudioBuffer>(); private master!: GainNode; private music!: GainNode; private fx!: GainNode; private loops = new Map<string, { g: GainNode; s: AudioBufferSourceNode; v: number }>(); private want = new Map<string, number>(); vol = { music: .7, fx: .9, voice: .9 }; hasVoice = Object.keys(VOICE).length > 0; private voice!: GainNode; private talk: AudioBufferSourceNode | null = null; private vbuf = new Map<string, Promise<AudioBuffer | null>>(); ear = new THREE.Vector3(); right = new THREE.Vector3(1, 0, 0); private lastStep = 0; ready = false; played: Record<string, number> = {}; private raw = new Map<string, Promise<ArrayBuffer>>()
  static NAMES = ['step1', 'step2', 'step3', 'deep1', 'deep2', 'ice1', 'ice2', 'howl1', 'howl2', 'howl3', 'howl4', 'growl', 'roar', 'yelp', 'pupcry', 'snort', 'icecrack', 'icebreak', 'thump', 'whoosh', 'sniff', 'chime', 'bark', 'caw', 'flap', 'wind', 'blizzard', 'forest', 'river', 'pant', 'splash', 'birds']
  preload() { for (const n of Sound.NAMES) void this.bytes(n).catch(() => 0) }
  /** 載入時就把聲音裝置開好（還沒出聲）：第一次開要 10–35 ms，不能等到按「開始」那一刻 */
  open() {
    if (this.ctx) return; const X = window.AudioContext || (window as any).webkitAudioContext; this.ctx = ((window as any).__ac || new X()) as AudioContext; this.master = this.ctx.createGain(); const cp = this.ctx.createDynamicsCompressor(); cp.threshold.value = -14; cp.ratio.value = 3; this.master.connect(cp); cp.connect(this.ctx.destination); this.music = this.ctx.createGain(); this.fx = this.ctx.createGain(); this.music.connect(this.master); this.fx.connect(this.master); this.voice = this.ctx.createGain(); this.voice.connect(this.master); this.setVol()
  }
  /** 一次解兩個，中間讓一下：三十個一起解完會擠在同一格 */ private dec: Promise<void> | null = null
  decode() {
    return (this.dec ||= (async () => { this.open(); const q = Sound.NAMES.slice(), again: string[] = [], one = async () => { for (let n = q.shift(); n; n = q.shift()) { try { await this.sfx(n) } catch (e) { console.warn('audio', n, e); again.push(n) } await new Promise((r) => setTimeout(r, 12)) } }; await Promise.all([one(), one()]); this.ready = true; for (const [n, v] of this.want) this.loop(n, v, .1); if (again.length) void this.retry(again); void this.swap(1.2); setTimeout(async () => { for (const n in TUNE) { await this.bytes(n).catch(() => 0); await new Promise((r) => setTimeout(r, 900)) } }, 8000) })())   // 其餘曲子先抓檔案、不解碼；一首一首來，五首一起抓會頓一格
  }
  private async sfx(n: string) { const b = await this.bytes(n); try { this.buf.set(n, await this.ctx!.decodeAudioData(b.slice(0))) } catch (e) { this.raw.delete(n); throw e } }
  /** 剛才沒抓到的音效：隔 5、15、45 秒各再試一次 */ private async retry(l: string[]) { for (const s of [5, 15, 45]) { await new Promise((r) => setTimeout(r, s * 1000)); const left: string[] = []; for (const n of l) try { await this.sfx(n); if (this.want.has(n)) this.loop(n, this.want.get(n)!, 1) } catch { left.push(n) } if (!(l = left).length) return } }
  /** 手指碰到畫面：接上聲音 */
  async start() { this.open(); void this.decode(); if (this.ctx!.state !== 'running' && this.ctx!.state !== 'closed') await this.ctx!.resume().catch(() => 0) }
  setVol() { if (!this.ctx) return; this.music.gain.value = this.vol.music * .8; this.fx.gain.value = this.vol.fx; this.voice.gain.value = this.vol.voice * 1.1 }
  /** 把這句字幕念出來（有錄音才念）：配樂自動讓一點，新的一句會接手舊的 */
  async speak(text: string) {
    const id = VOICE[text]; if (!this.ctx || !id || this.vol.voice <= 0) return; if (!this.vbuf.has(id)) this.vbuf.set(id, fetch(`audio/v/${id}.mp3`).then((r) => r.arrayBuffer()).then((b) => this.ctx!.decodeAudioData(b)).catch(() => null)); const t0 = performance.now(), b = await this.vbuf.get(id)!; if (!b || performance.now() - t0 > 900 || this.ctx.state !== 'running') return
    try { this.talk?.stop() } catch { /* 已經停了 */ } const s = (this.talk = this.ctx.createBufferSource()); s.buffer = b; s.connect(this.voice); s.start(); this.played['v:' + id] = 1; const g = this.music.gain, t = this.ctx.currentTime, v = this.vol.music * .8; g.cancelScheduledValues(t); g.setTargetAtTime(v * .45, t, .15); g.setTargetAtTime(v, t + b.duration + .2, .5)
  }
  suspend(on: boolean) { if (!this.ctx) return; if (on) void this.ctx.suspend(); else void this.ctx.resume() }
  /** 同時在響的短音效：最多 16 個，小聲的先讓；求救、提示這種大聲的多留 6 個 */ private live = 0
  play(n: string, v = 1, rate = 1, pan = 0, lp = 0) { this.played[n] = (this.played[n] || 0) + 1; const b = this.buf.get(n); if (!this.ctx || !b || this.ctx.state !== 'running' || this.live >= (n === 'chime' || n === 'pupcry' || v >= .5 ? 22 : 16)) return; this.live++; const s = this.ctx.createBufferSource(); s.buffer = b; s.playbackRate.value = rate; const g = this.ctx.createGain(); g.gain.value = v; let o: AudioNode = s; if (lp) { const f = this.ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = lp; o.connect(f); o = f } o.connect(g); const p = this.ctx.createStereoPanner?.(); if (p) { p.pan.value = Math.max(-1, Math.min(1, pan)); g.connect(p); p.connect(this.fx) } else g.connect(this.fx); s.onended = () => { this.live-- }; s.start() }
  /** 有方位與距離的聲音；遠處變小變悶 */
  at(n: string, p: { x: number; z: number }, v = 1, rate = 1, reach = 26) { const dx = p.x - this.ear.x, dz = p.z - this.ear.z, d = hyp(dx, dz); const k = v / (1 + Math.pow(d / reach, 1.6) * 3); if (k < .012) return; this.play(n, k, rate, d > .5 ? (dx * this.right.x + dz * this.right.z) / d * Math.min(1, d / 6) * .8 : 0, d > 20 ? Math.max(900, 9000 - d * 70) : 0) }
  loop(n: string, v: number, sec = 1.5) { this.want.set(n, v); if (!this.ctx || !this.ready) return; let l = this.loops.get(n); if (!l) { if (v <= 0) return; const b = this.buf.get(n); if (!b) return; const s = this.ctx.createBufferSource(), g = this.ctx.createGain(); s.buffer = b; s.loop = true; s.loopStart = .08; s.loopEnd = .08 + PERIOD[n]; g.gain.value = 0; s.connect(g); g.connect(this.fx); s.start(0, Math.random() * PERIOD[n]); l = { g, s, v: 0 }; this.loops.set(n, l) } if (Math.abs(l.v - v) < .01) return; l.v = v; const t = this.ctx.currentTime; l.g.gain.cancelScheduledValues(t); l.g.gain.setValueAtTime(l.g.gain.value, t); l.g.gain.linearRampToValueAtTime(v, t + sec) }
  /** 配樂情境；還沒有專屬曲子的先用相近的。用到才解碼，換曲淡出後就丟掉（一首解開約 30 MB） */
  mood(m: Mood) { this.now = m; const pick = m ? SCORE[m].find((n) => n in TUNE) || '' : ''; if (pick === this.tune && (this.cue?.n === pick || !this.ready)) return; this.tune = pick; if (this.ready) void this.swap(m === 'calm' || m === 'den' ? 3.2 : 1.6) }
  now: Mood = ''; private tune = ''; private cue: { n: string; g: GainNode; s: AudioBufferSourceNode } | null = null
  /** 抓不到就忘掉，下次要用時重新抓 */ private bytes(n: string) { let p = this.raw.get(n); if (!p) { p = limit(fetch(`audio/${n}.mp3`).then((r) => { if (!r.ok) throw new Error(n); return r.arrayBuffer() }), 15000); p.catch(() => this.raw.delete(n)); this.raw.set(n, p) } return p }
  private async swap(sec: number) {
    const n = this.tune, C = this.ctx!, old = this.cue; if (old?.n === n) return; const out = () => { if (!old || this.cue === old) return; const t = C.currentTime; old.g.gain.cancelScheduledValues(t); old.g.gain.setValueAtTime(old.g.gain.value, t); old.g.gain.linearRampToValueAtTime(0, t + sec); old.s.stop(t + sec + .1); old.s.onended = () => old.g.disconnect() }
    if (!n) { this.cue = null; out(); return } let b: AudioBuffer; try { b = await new OfflineAudioContext(2, 1, 32000).decodeAudioData((await this.bytes(n)).slice(0)) /* 32 kHz：解完交回主執行緒要整首複製，48 kHz 的一首在慢手機上是 50 ms、30 MB */ } catch (e) { console.warn('music', n, e); this.raw.delete(n); return } if (this.tune !== n || this.cue !== old) return
    const s = C.createBufferSource(), g = C.createGain(); s.buffer = b; s.loop = true; s.loopStart = .15; s.loopEnd = .15 + TUNE[n]; g.gain.value = 0; s.connect(g); g.connect(this.music); s.start(0, .15); g.gain.linearRampToValueAtTime(.82, C.currentTime + sec); this.cue = { n, g, s }; this.played[n] = 1; out()
  }
  step(c: C, p: THREE.Vector3, v: number, kind: 'snow' | 'deep' | 'ice' | 'grass') { const t = performance.now(); if (t - this.lastStep < 28) return; this.lastStep = t; const big = c.kind === 'bear' ? 2 : c.kind === 'musk' ? 1.7 : c.kind === 'hare' ? .22 : c.kind === 'pup' ? .3 : c.kind === 'wolf' ? .7 : 1.1; this.at(kind === 'ice' ? 'ice' + (1 + (Math.random() * 2 | 0)) : kind === 'deep' ? 'deep' + (1 + (Math.random() * 2 | 0)) : 'step' + (1 + (Math.random() * 3 | 0)), p, (.16 + Math.min(.3, v * .03)) * big * (kind === 'grass' ? .45 : 1), (.9 + Math.random() * .25) / Math.sqrt(big) * (kind === 'grass' ? .62 : 1), 9) }
  howl(c: C, v = 1) { this.at('howl' + (1 + (Math.random() * 4 | 0)), c.pos, v, c.voice * (.96 + Math.random() * .08), 70) }
}
