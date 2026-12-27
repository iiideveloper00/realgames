// 把重的準備工作切成小段：載入時一段接一段、中間讓畫面喘口氣；開始玩之後一格最多做一段
export const rest = () => new Promise<void>((r) => { const c = new MessageChannel(); c.port1.onmessage = () => { c.port1.close(); r() }; c.port2.postMessage(0) })
type Go = () => void
export const later = {
  /** 載入畫面開著：不必等，全部趕工 */ rush: true, first: [] as Go[], line: [] as Go[],
  /** 等到可以做下一段；now＝趕著要用 */
  slot(now = false) { if (this.rush) return rest(); return new Promise<void>((ok) => (now ? this.first : this.line).push(ok)) },
  /** 主迴圈每畫完一格叫一次 */
  tick() { (this.first.shift() ?? this.line.shift())?.() },
  hurry(v: boolean) { this.rush = v; if (v) { for (const f of [...this.first.splice(0), ...this.line.splice(0)]) f() } },
  get left() { return this.first.length + this.line.length },
}
