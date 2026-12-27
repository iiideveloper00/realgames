// 三檔畫質＋格數節拍＋動態解析度。手機上最貴的是像素：所以掉格時先降 3D 解析度（介面不變），再省煙，再降檔，最後鎖穩定的 30。
export interface Tier { name: string; dpr: number; samples: number; fx: number; steps: number; flames: number; drops: number; lights: number; shadow: number; aniso: number }
export const TIERS: Tier[] = [
  { name: '流暢', dpr: 1, samples: 0, fx: 0.34, steps: 7, flames: 44, drops: 70, lights: 1, shadow: 0, aniso: 1 },
  { name: '平衡', dpr: 1.35, samples: 2, fx: 0.42, steps: 11, flames: 80, drops: 110, lights: 2, shadow: 512, aniso: 4 },
  { name: '精緻', dpr: 1.8, samples: 4, fx: 0.5, steps: 18, flames: 140, drops: 160, lights: 3, shadow: 1024, aniso: 8 },
]
/** 畫面節拍：高刷新率螢幕（90／120／144 Hz）也只畫 60 格，間隔盡量平均。遊戲照真實時間走，速度不受影響 */
export class Pacer {
  fps = 60; off = false; /** 螢幕一格幾毫秒（估計） */ p = 16.7; private best = 99; /** 這塊螢幕一秒最多畫幾格（看過最快的一次） */ get hz() { return this.best < 99 ? 1000 / this.best : 60 } private d = new Float32Array(32); private s = new Float32Array(32); private i = 0; private prev = 0; private last = -1e9; private next = 0
  /** 每次瀏覽器要畫的時候問一次：這一格該不該畫 */
  tick(now: number): boolean {
    if (this.off) return true
    const q = now - this.prev; this.prev = now; if (q > 0.2 && q < 60) { this.d[this.i++ & 31] = q; if ((this.i & 15) === 0) { const n = Math.min(32, this.i); this.s.set(this.d); const a = this.s.subarray(0, n).sort(); this.p = a[n >> 2]; this.best = Math.min(this.best, this.p) } }
    const T = 1000 / this.fps, P = this.p, n = Math.max(1, Math.ceil((T * 0.93) / P)), even = n * P < T * 1.11
    if (now - this.last > 250) { this.last = now; this.next = now + T; return true }
    if (even ? now - this.last < (n - 0.5) * P : now < this.next - P * 0.5) return false
    this.next = Math.max(this.next + T, now + T * 0.5); this.last = now; return true
  }
}
const MIN = 0.62
/** 自動調整：只看「有沒有趕上節拍」。降得快、升得慢；升了又掉就記住天花板，愈試愈久，不會來回跳 */
export class AutoQuality {
  tier: number; /** 3D 解析度倍率 */ scale = 1; /** 省煙：煙減半、火焰片減量 */ lite = false; /** 撐不住 60：鎖 30 */ half = false; /** 省電：30 格＋低解析度 */ eco = false
  private n = 0; private miss = 0; private t = 0; private busy = 0; private good = 0; private bad = 0; private top = 1; private hold = 0; private wait = 20; grace = 4
  auto: boolean; /** 可以自己降檔（玩家手動選了檔位就只調解析度） */ free = true; onChange: () => void
  constructor(tier: number, auto: boolean, onChange: () => void) { this.tier = tier; this.auto = auto; this.onChange = onChange }
  /** 自己降過幾檔；降下來之後順了多久；第幾次回升失敗 */ private low = 0; private fine = 0; private need = 25
  /** 玩家自己選檔：之前自動降過的帳一筆勾銷，不然切回自動會升過頭 */
  pick(tier: number) { this.tier = tier; this.scale = this.top = 1; this.lite = this.half = false; this.low = this.fine = 0; this.need = 25 }
  /** 換關（黑幕裡）時問一次：降檔之後一直很順，就回升一檔；又掉就等更久，不會一直來回 */
  relax() { this.grace = Math.max(this.grace, 1); if (!this.auto || !this.free || this.fine < this.need) return; this.fine = 0; this.need = Math.min(400, this.need * 2.2); if (this.half) this.half = false; else if (this.low > 0 && this.tier < TIERS.length - 1) { this.low--; this.tier++; this.scale = this.top = 0.86; this.hold = this.wait } else return; this.lite = false; this.onChange() }
  get fps() { return this.eco || this.half ? 30 : 60 }
  /** 螢幕最多幾格（節拍器量的） */ hz = 60; private late = 0
  /** 真正拿去畫的倍率 */
  get res() { return this.eco ? Math.min(0.75, this.scale) : this.scale }
  /** dt＝這一格隔了多久（秒）；cpu＝主執行緒算這一格花幾毫秒 */
  frame(dt: number, cpu = 0) {
    if (!this.auto) return
    if (this.grace > 0) { this.grace -= dt; return }
    if (dt > 0.25) return
    const T = 1 / this.fps; this.t += dt; this.n++; this.busy += cpu; if (dt > T * 1.4) this.miss++; if (dt > T * 1.12) this.late++
    if (this.t < 0.8) return
    const m = this.miss / this.n, w = this.t, cb = this.busy / this.n > T * 700; /* 每格都只慢一點點（90 Hz 螢幕穩定跑 45 格）不會有哪一格特別慢，要看平均；螢幕本身就不到 60 格的不算 */ const lag = this.n / w < Math.min(this.fps, this.hz) * 0.95 && (this.late / this.n > 0.5 || m > 0.04); this.t = this.n = this.miss = this.busy = this.late = 0
    if (m > 0.1 || lag) {
      this.fine = 0; this.good = 0; this.bad++; if (this.bad < 2 && m < 0.4) return // 偶爾一次不算
      this.bad = 0; this.grace = 0.4; const s = this.scale
      if (cb && !this.lite) this.lite = true
      else if (!cb && s > MIN) { this.scale = Math.max(MIN, s - (m > 0.45 ? 0.14 : 0.07)); this.top = this.scale; this.hold = this.wait; this.wait = Math.min(240, this.wait * 1.6) }
      else if (!this.lite) this.lite = true
      else if (this.tier > 0 && this.free) { this.tier--; this.low++; this.scale = this.top = 0.86; this.grace = 1.5 }
      else if (!this.half) { this.half = true; this.scale = Math.max(this.scale, 0.8); this.top = this.scale; this.grace = 1.5 }
      else return
      this.onChange(); return
    }
    this.bad = Math.max(0, this.bad - 0.34); if (m > 0.03) return; this.fine += w
    if (this.hold > 0) { this.hold -= w; if (this.hold <= 0) this.top = Math.min(1, this.top + 0.07) }
    this.good += w; if (this.good > 4 && this.scale < this.top - 0.001) { this.good = 2.5; this.scale = Math.min(this.top, this.scale + 0.035); if (this.scale >= this.top - 0.001 && this.top < 1) this.hold = this.wait; this.onChange() }
  }
}
