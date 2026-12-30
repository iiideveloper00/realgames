/** 只限制出圖節奏。RAF 間隔與 JS 工作時間都不拿來推估 GPU。 */
export class Pace {
  off = false
  private raf = 0; private tick = 1000 / 60; private drawn = -1e9; private due = 0
  private target = 1000 / 60
  /** 螢幕每更新一次問一次：這次要不要畫。t 是毫秒 */
  go(t: number) {
    const d = t - this.raf; this.raf = t; if (this.off) return true
    if (d > 0 && d < 60) { const e = Math.max(1, d); this.tick += (e - this.tick) * (e < this.tick ? 0.3 : 0.004) }
    const I = this.target, n = Math.max(1, Math.round(I / this.tick))
    // 螢幕更新率剛好是整數倍（60、120、165）：每 n 次畫一次，間隔完全平均。寧可 55 格平均，也不超過 60。看實際過了多久而不是數次數：有的螢幕會一口氣連發好幾次更新
    const e = n * this.tick; if (e > I * 0.97 && e < I * 1.12) { if (t - this.drawn < e - this.tick * 0.5) return false; this.drawn = t; this.due = t + I; return true }
    // 不是整數倍（90、135、144）：照時間表畫，平均還是 60
    if (t < this.due - this.tick * 0.5) return false; this.due = Math.max(this.due + I, t - I * 0.5); this.drawn = t; return true
  }
  reset() { this.raf = this.due = 0; this.drawn = -1e9 }
}
