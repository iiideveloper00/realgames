/** 配樂檔串流播放：每首用兩個播放器輪流，在剪好的循環點交叉淡接；不整首解碼，手機才不會多吃幾十 MB。 */
export type Track = 'home' | 'flight' | 'storm' | 'climax'
interface Deck { el: HTMLAudioElement; g: GainNode }
const FADE = 1.6
let got: Partial<Record<Track, { a: number; b: number }>> | null = null
/** 曲目表一進遊戲就先抓，第一次觸控時已經知道有沒有配樂檔 */
const list = fetch('audio/music.json').then((r) => (r.ok ? r.json() : {})).catch(() => ({})).then((j) => (got = j as NonNullable<typeof got>))
export class Tape {
  ok = false; /** 曲目表讀到了沒：還不知道之前先安靜，不要急著用備用配樂 */ known = false; now: Track | null = null; private J: Partial<Record<Track, { a: number; b: number }>> = {}; private T = new Map<Track, { d: [Deck, Deck]; i: number; g: GainNode; swap: boolean; off: number }>(); private held = 0; private paused = false; /** 瀏覽器不讓它播的那一個：下次碰螢幕再試 */ private pend: HTMLAudioElement | null = null
  private go(el: HTMLAudioElement) { void el.play().then(() => { if (this.pend === el) this.pend = null }).catch((e) => { if (e?.name === 'NotAllowedError') this.pend = el }) }
  /** 每次碰螢幕都叫一次 */ kick() { const el = this.pend; if (!el || this.paused) return; this.pend = null; if (this.now && this.T.get(this.now)!.d.some((d) => d.el === el)) this.go(el) }
  constructor(private c: AudioContext, private out: AudioNode) { const f = (j: Partial<Record<Track, { a: number; b: number }>>) => { this.J = j; this.ok = Object.keys(j).length > 0; this.known = true }; if (got) f(got); else void list.then(f) }
  /** 換場就接好下一組串流節點。播放仍等使用者觸控及原本的切歌時間。 */
  prime(n: Track) {
    if (!this.known) { void list.then(() => this.prime(n)); return }
    if (this.ok && this.J[n]) this.track(n)
  }
  private track(n: Track) {
    let t = this.T.get(n); if (t) return t; const g = this.c.createGain(); g.gain.value = 0; g.connect(this.out); const mk = (): Deck => { const el = new Audio(`audio/${n}.m4a`); el.preload = 'auto'; el.onerror = () => { this.ok = false }; const k = this.c.createGain(); k.gain.value = 0; this.c.createMediaElementSource(el).connect(k).connect(g); return { el, g: k } }; t = { d: [mk(), mk()], i: 0, g, swap: false, off: 0 }; this.T.set(n, t); return t
  }
  private ramp(g: GainNode, v: number, s: number) { const t = this.c.currentTime; g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(g.gain.value, t); g.gain.linearRampToValueAtTime(v, t + s) }
  /** 每幀呼叫：want 是現在該放哪一首，vol 0–1 */
  tick(want: Track, vol: number, urgent = false) {
    if (!this.ok || this.paused || this.c.state !== 'running') return; const t = this.c.currentTime
    if (want !== this.now && (urgent || !this.now || t > this.held)) { if (this.now) { const o = this.T.get(this.now)!; this.ramp(o.g, 0, 2.2); o.off = t + 2.4 } this.now = want; this.held = t + 9; const n = this.track(want), d = n.d[n.i]; n.off = 0; if (d.el.paused) { d.el.currentTime = 0; d.g.gain.value = 1; this.go(d.el) } this.ramp(n.g, vol, 1.8) }
    for (const [k, x] of this.T) { if (x.off && t > x.off) { x.off = 0; for (const d of x.d) { d.el.pause(); d.g.gain.cancelScheduledValues(t); d.g.gain.value = 0 } x.swap = false; continue } if (k !== this.now) continue; const L = this.J[k]!, d = x.d[x.i], o = x.d[1 - x.i]; if (!x.swap && L.b - d.el.currentTime < 2) { x.swap = true; o.el.currentTime = L.a } if (x.swap && d.el.currentTime >= L.b) { x.swap = false; this.go(o.el); o.g.gain.value = 0; this.ramp(o.g, 1, FADE * 0.6); this.ramp(d.g, 0, FADE); x.i = 1 - x.i; setTimeout(() => { if (x.d[x.i] !== d) d.el.pause() }, FADE * 1000 + 200) } if (t > this.held - 7) x.g.gain.setTargetAtTime(vol, t, 0.8) }
  }
  hold(on: boolean) { if (on === this.paused) return; this.paused = on; for (const x of this.T.values()) for (const d of x.d) if (on) { (d as any).was = !d.el.paused; d.el.pause() } else if ((d as any).was) this.go(d.el) }
  get info() { const x = this.now && this.T.get(this.now); return { now: this.now, ok: this.ok, at: x ? x.d.map((d) => +d.el.currentTime.toFixed(1)) : [], gain: x ? +x.g.gain.value.toFixed(2) : 0, playing: x ? x.d.map((d) => !d.el.paused) : [] } }
}
/** 無線電語音：voice/manifest.json 是「台詞 → 檔名」；沒有檔案的台詞就只有字幕 */
export class Voice {
  map: Record<string, string> = {}; private el: HTMLAudioElement | null = null; private g: GainNode | null = null; talking = 0
  constructor() { fetch('voice/manifest.json').then((r) => (r.ok ? r.json() : {})).then((j) => (this.map = j)).catch(() => {}) }
  get any() { return Object.keys(this.map).length > 0 }
  say(c: AudioContext, out: AudioNode, text: string) { const f = this.map[text]; if (!f) return 0; if (!this.el) { this.el = new Audio(); this.g = c.createGain(); c.createMediaElementSource(this.el).connect(this.g).connect(out) } this.el.src = 'voice/' + f; void this.el.play().catch(() => {}); return 1 }
  stop() { this.el?.pause() }
}
