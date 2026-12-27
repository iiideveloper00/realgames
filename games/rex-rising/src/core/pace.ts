/** 出圖節奏：上限 60、依實際格時間調 3D 解析度、撐不住就穩定 30。只管時間不碰畫面，才能單獨測（tools/pace.mjs） */
export const LV = [1, 0.92, 0.84, 0.76, 0.68, 0.6]
export class Pace {
  /** 解析度第幾級（0＝原尺寸） */ lv = 0; /** 撐不住 60，改成穩定 30 */ half = false; /** 省電：30 格＋較低解析度 */ eco = false; /** 不限格、不調解析度（量餘裕用） */ off = false
  /** 解析度變了 */ onRes?: (k: number) => void; /** 解析度降到底還是慢：要不要再降一檔畫質（回傳 false＝已經最低） */ onLow?: () => boolean
  private exp = 0; /* 這個螢幕上「準時」是幾毫秒 */ private raf = 0; private tick = 1000 / 60; private drawn = -1e9; private due = 0; private sum = 0; private wrk = 0; private n = 0; private bad = 0; private good = 0; private hold = 12; private clock = 0; private raised = -1e9; private back = 60
  get target() { return this.half || this.eco ? 1000 / 30 : 1000 / 60 }
  get res() { return LV[this.eco ? Math.max(3, this.lv) : this.lv] }
  /** 螢幕每更新一次問一次：這次要不要畫。t 是毫秒 */
  go(t: number) {
    const d = t - this.raf; this.raf = t; if (this.off) return true
    if (d > 0 && d < 60) { const e = Math.max(1, d); this.tick += (e - this.tick) * (e < this.tick ? 0.3 : 0.004) }
    const I = this.target, n = Math.max(1, Math.round(I / this.tick))
    // 螢幕更新率剛好是整數倍（60、120、165）：每 n 次畫一次，間隔完全平均。寧可 55 格平均，也不超過 60。看實際過了多久而不是數次數：有的螢幕會一口氣連發好幾次更新
    const e = n * this.tick; if (e > I * 0.97 && e < I * 1.12) { this.exp = e; if (t - this.drawn < e - this.tick * 0.5) return false; this.drawn = t; this.due = t + I; return true }
    // 不是整數倍（90、135、144）：照時間表畫，平均還是 60
    this.exp = I; if (t < this.due - this.tick * 0.5) return false; this.due = Math.max(this.due + I, t - I * 0.5); this.drawn = t; return true
  }
  /** 停過（暫停、切出去）：前面量的不算 */
  reset() { this.sum = this.wrk = this.n = 0; this.bad = this.good = 0; this.raf = 0 }
  /** 每畫一格回報：離上一格多久、這一格程式花多久（毫秒） */
  fed(dt: number, work: number) {
    if (this.off || dt > 200 || dt <= 0) return; this.clock += dt / 1000; this.sum += dt; this.wrk += work; this.n++; if (this.sum < 600) return
    const I = Math.max(this.target, this.exp), avg = this.sum / this.n, w = this.wrk / this.n, sec = this.sum / 1000; this.sum = this.wrk = this.n = 0
    if (avg > I * 1.1) { this.good = 0; if (++this.bad >= 2) { this.bad = 0; this.down(avg / I, w / I) } } else { this.bad = 0; this.good += sec; if (this.good > (this.lv ? this.hold : this.back)) { this.good = 0; this.up() } }
  }
  private set(l: number) { if (l === this.lv) return; this.lv = l; this.onRes?.(this.res) }
  private down(over: number, cpu: number) {
    /* 剛調高就又慢：調高太早，下次等久一點 */ if (this.clock - this.raised < 9) this.hold = Math.min(240, this.hold * 2); const top = LV.length - 1
    // 慢在程式而不是像素時，再降解析度也沒用
    if (this.lv < top && !(cpu > 0.85 && this.lv >= 2)) return this.set(Math.min(top, this.lv + (over > 1.6 ? 2 : 1)))
    if (this.onLow?.()) { this.set(1); return } if (!this.half && !this.eco) { this.half = true; this.back = Math.min(960, this.back * 2); this.set(1) }
  }
  private up() { if (this.lv) { this.raised = this.clock; this.set(this.lv - 1) } else if (this.half) { this.half = false; this.raised = this.clock; this.set(2) } }
  setEco(on: boolean) { this.eco = on; this.reset(); this.onRes?.(this.res) }
}
