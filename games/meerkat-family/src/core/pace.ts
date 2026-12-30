/** 只控制送幀頻率。降低解析度由 Post 的連續送幀統計決定。 */
export class Pace {
  free = new URLSearchParams(location.search).get('uncap')==='1'
  eco = false
  private last = 0; private lastRaf = 0; private due = 0; private gap = new Float32Array(24); private gi = 0; private hz = 16.7
  private get T(){return 1000/(this.eco?30:60)}
  /** 螢幕更新一次叫一次：這次要畫就回傳離上一張幾秒，不用畫回傳 -1 */
  tick(now: number): number {
    const g = now - this.lastRaf; this.lastRaf = now; if (g > 0 && g < 100) { this.gap[this.gi++ % 24] = g; if (this.gi % 24 === 0) this.hz = this.mid() }
    if (!this.free) { const T = this.T; if (now < this.due - this.hz * .45) return -1; const off = now - this.due; this.due = Math.abs(off) < this.hz * .3 || off > T ? now + T : this.due + T }   // 剛好對得上螢幕節拍就跟著走；對不上（90、144 赫茲）就照平均補
    const d = this.last ? now - this.last : 1000 / 60; this.last = now; return d / 1000
  }
  /** 螢幕多久更新一次：最近 24 次的中間值 */
  private mid() { const G = this.gap; for (let i = 0; i < 24; i++) { let a = 0; for (let j = 0; j < 24; j++) if (G[j] < G[i] || (G[j] === G[i] && j < i)) a++; if (a === 11) return G[i] } return this.hz }
  rest(){this.last=this.lastRaf=this.due=0}
}
