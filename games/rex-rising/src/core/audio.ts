import { grab } from './net'
import DUR from './sounds.json'
import { clamp } from './g'
type Opt = { x?: number; z?: number; y?: number; vol?: number; rate?: number; ref?: number; delay?: number }
/** WebAudio：第一次觸控後才啟動；背景時整個暫停 */
export class Audio_ {
  ctx: AudioContext | null = null; private raw = new Map<string, ArrayBuffer>(); private buf = new Map<string, AudioBuffer>(); private sfx!: GainNode; private mus!: GainNode; private master!: GainNode
  private loops: Record<string, { name: string; g: GainNode; s: AudioBufferSourceNode } | null> = { music: null, amb: null }; private want: Record<string, [string, number] | null> = { music: null, amb: null }
  lx = 0; lz = 0; rx = 1; rz = 0; vol = { sfx: 1, music: 0.8, voice: 1 }; private voc!: GainNode; private vset: Record<string, string> = {}; private vs: AudioBufferSourceNode | null = null; paused = false
  /** 先載短音效；配樂和環境音又大又長，用到才下載、解碼，換掉就釋放（六首全解開要一百多 MB 記憶體） */
  private big = (n: string) => n.startsWith('m_') || n.startsWith('amb_')
  private fetching = new Map<string, Promise<void>>()
  private decoder?: OfflineAudioContext
  private grab(n: string) {
    const pending = this.fetching.get(n)
    if (pending) return pending
    const task = this.fetchSound(n).finally(() => this.fetching.delete(n))
    this.fetching.set(n, task)
    return task
  }
  private async fetchSound(n: string) { if (this.raw.has(n) || this.buf.has(n)) return; try { const b = await grab(`audio/${n}.m4a`, 1); /* 已經開玩才到的短音效直接解碼 */ const decoder = this.ctx ?? this.decoder
      if (!decoder || this.big(n)) this.raw.set(n, b)
      else try { this.buf.set(n, await decoder.decodeAudioData(b.slice(0))) } catch { if (!this.ctx) this.raw.set(n, b); else if (decoder !== this.ctx) this.buf.set(n, await this.ctx.decodeAudioData(b)) } } catch { /* 缺音效不擋遊戲 */ } }
  async load(onp: () => void, names = this.names) {
    // 離線解碼不啟動喇叭。舊 WebView 不支援時仍在首次觸控分批解碼。
    try { if (!this.ctx) this.decoder = new OfflineAudioContext(2, 1, 48000) } catch { /* fallback */ }
    await Promise.all(names.map((n) => this.grab(n).then(onp)))
    this.decoder = undefined
  }
  // 真正能操作以後才開始播首頁選定的長音檔。其他配樂依場景按需取得。
  private deferred = false
  deferLoops() { this.deferred = true }
  async rest() {
    this.deferred = false
    for (const [ch,w] of Object.entries(this.want)) if (w && this.ctx) void this.open(ch,w[0])
    for (const n of this.names) await this.grab(n)
    await this.voices()
    document.body.classList.toggle('voice',this.hasVoice)
  }
  private async open(ch: string, n: string) { await this.grab(n); const c = this.ctx, d = this.raw.get(n); if (!c || !d || this.want[ch]?.[0] !== n) return; if (!this.buf.has(n)) try { this.buf.set(n, await c.decodeAudioData(d.slice(0))) } catch { return } const w = this.want[ch]; if (w?.[0] === n && !this.loops[ch]) this.loop(ch, n, w[1]); else if (w?.[0] !== n) this.drop(n) }
  private drop(n: string) { if (this.big(n) && !Object.values(this.want).some((w) => w?.[0] === n)) this.buf.delete(n) }
  /** 旁白：字幕當鑰匙，檔案用到才下載；沒有配音的句子就只有字幕 */
  async voices() { try { const r = await fetch('voice/index.json'); if (r.ok && /json/.test(r.headers.get('content-type') ?? 'json')) this.vset = await r.json() } catch { /* 沒有配音 */ } }
  get hasVoice() { return Object.keys(this.vset).length > 0 }
  async say(text: string) { const f = this.vset[text], c = this.ctx; if (!f || !c || this.vol.voice <= 0) return; try { const d = await c.decodeAudioData(await (await fetch(`voice/${f}`)).arrayBuffer()); this.vs?.stop(); const s = c.createBufferSource(); s.buffer = d; s.connect(this.voc); this.mus.gain.setTargetAtTime(this.vol.music * 0.45, c.currentTime, 0.15); s.onended = () => { if (this.vs === s) { this.vs = null; this.mus.gain.setTargetAtTime(this.vol.music, c.currentTime, 0.5) } }; s.start(); this.vs = s } catch { /* 播不出來就看字幕 */ } }
  get names() { return Object.keys(DUR).filter((n) => !this.big(n)) }
  unlock() {
    if (this.ctx) { if (this.ctx.state !== 'running' && !this.paused) this.wake(); return }
    const C = window.AudioContext ?? (window as any).webkitAudioContext; if (!C) return
    const c = (this.ctx = new C({ latencyHint: 'interactive' })), comp = c.createDynamicsCompressor(); comp.threshold.value = -12; comp.ratio.value = 4; this.master = c.createGain(); this.master.connect(comp); comp.connect(c.destination)
    this.sfx = c.createGain(); this.mus = c.createGain(); this.sfx.connect(this.master); this.mus.connect(this.master); this.voc = c.createGain(); this.voc.connect(this.master); this.levels(); c.onstatechange = () => { if (c.state === 'running') this.ran = true }; this.wake()
    /* 開場馬上要用的先解碼，其餘一次六個分批：全部一起送會讓按下開始那一格卡 40 毫秒以上 */
    const first = ['tap', 'crack', 'chirp1', 'chirp2', 'growl'], q = [...this.raw.keys()].filter((n) => !this.big(n)).sort((a, b) => +first.includes(b) - +first.includes(a)), go = () => { for (const n of q.splice(0, 6)) { const b = this.raw.get(n); if (!b) continue; this.raw.delete(n); c.decodeAudioData(b).then((d) => { this.buf.set(n, d) }).catch(() => {}) } if (q.length) setTimeout(go, 40) }; go()
    for (const [k, w] of Object.entries(this.want)) if (w && !this.deferred) void this.open(k, w[0])
  }
  levels() { if (this.ctx) { this.sfx.gain.value = this.vol.sfx; this.mus.gain.value = this.vol.music; this.voc.gain.value = this.vol.voice } }
  /** 醒不過來就等下一次手指按下再試 */ private wake() { void this.ctx?.resume().catch(() => {}) }
  setPaused(p: boolean) { this.paused = p; if (p) void this.ctx?.suspend().catch(() => {}); else this.wake() }
  private ran = false; private act = new Set<AudioBufferSourceNode>()
  play(n: string, o: Opt = {}) {
    const c = this.ctx, b = this.buf.get(n); if (!c || !b || this.paused || this.vol.sfx <= 0 || this.ran && c.state !== 'running' /* 來電時系統會把聲音停掉：不要排隊，免得回來一起響 */) return
    let g = o.vol ?? 1, pan = 0; if (o.x !== undefined) { const dx = o.x - this.lx, dz = o.z! - this.lz, d = Math.hypot(dx, dz), ref = o.ref ?? 12; g *= ref / (ref + Math.max(0, d - ref * 0.3)); if (d > ref * 14) return; pan = d > 0.5 ? clamp((dx * this.rx + dz * this.rz) / d, -1, 1) * 0.7 : 0 }
    /* 同時最多 32 個；超過 22 個就只留近的、大聲的，獸群的腳步不會蓋掉咬中的聲音 */ if (g < 0.012 || this.act.size >= (g > 0.4 ? 32 : 22)) return; const s = c.createBufferSource(); s.buffer = b; s.playbackRate.value = o.rate ?? 1; const a = c.createGain(); a.gain.value = g; const p = c.createStereoPanner(); p.pan.value = pan; s.connect(a); a.connect(p); p.connect(this.sfx); s.start(c.currentTime + (o.delay ?? 0)); this.act.add(s); s.onended = () => { this.act.delete(s); s.disconnect(); a.disconnect(); p.disconnect() }
  }
  loop(ch: 'music' | 'amb' | string, n: string | null, vol = 1, fade = 2.5) {
    this.want[ch] = n ? [n, vol] : null; if (this.deferred) return; const c = this.ctx; if (!c) return; const cur = this.loops[ch], t = c.currentTime
    if (cur && cur.name === n) { cur.g.gain.linearRampToValueAtTime(vol, t + fade); return }
    if (cur) { cur.g.gain.setValueAtTime(cur.g.gain.value, t); cur.g.gain.linearRampToValueAtTime(0, t + fade); cur.s.stop(t + fade + 0.1); this.loops[ch] = null; this.drop(cur.name) }
    if (!n) return; const b = this.buf.get(n); if (!b) { void this.open(ch, n); return } const s = c.createBufferSource(), g = c.createGain(); s.buffer = b; s.loop = true; s.loopStart = 0.12; s.loopEnd = Math.min(b.duration, 0.12 + (DUR as Record<string, number>)[n]); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + fade); s.connect(g); g.connect(ch === 'music' ? this.mus : this.sfx); s.start(t, 0.12); this.loops[ch] = { name: n, g, s }
  }
}
export const audio = new Audio_()
