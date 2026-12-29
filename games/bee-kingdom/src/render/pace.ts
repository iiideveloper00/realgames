// 節奏：高刷新率螢幕上也只畫 60 格而且間隔平均；撐不住時先降立體畫面的解析度，再降一檔，最後鎖在穩定的 30 格。
// 手機玩久變熱、越跑越慢，走的是同一條路：慢慢往下找到穩得住的地方就停在那裡。
// 顯示晶片會自己升降時脈，慢一兩秒才跟上，所以：連續幾秒都不順才動手；降了沒有比較順，就代表不是解析度的問題，調回來，不再白白變糊
export class Pace {
  /** 測試用：不設上限、不調解析度 */ free = false; /** 省電：30 格＋低解析度 */ eco = false; /** 撐不住 60，鎖 30 */ slow = false
  /** 螢幕更新一次幾毫秒 */ period = 1000 / 60; /** 立體畫面用這一檔的幾成 */ scale = 1; /** 最近做過的調整，除錯用 */ log: string[] = []
  private last = 0; private drawn = 0; private next = 0; private lo = 1e9; private seen = 0
  private n = 0; private late = 0; private js = 0; private sum = 0; private age = 0; private calm = 0; private hits = 0
  /** 上次撐不住的解析度，與多久之後才准再試一次 */ private wall = 9; private wait = 90; private held = 0
  /** 剛降過解析度：降之前多不順、原本幾成 */ private was = 0; private back = 1; /** 幾秒內不再試降解析度（試過沒用） */ private deaf = 0
  /** 鎖 30 之後，順多久才再試 60 */ private rest = 12
  get cap() { return this.eco || this.slow ? 30 : 60 }
  private get top() { return this.eco ? 0.72 : 1 }
  /** 螢幕每次更新都問一次：這一次要不要畫。每一格都趕不上時會量到 33 毫秒，那是我們慢、不是螢幕慢，不能當成螢幕的週期 */
  due(t: number) {
    const d = t - this.last; this.last = t; if (d > 1.5 && d < 60) { if (this.seen === 0 && d < this.period * .9 && d >= 4) this.period = d; if (d < this.lo) this.lo = d; if (++this.seen >= 40) { if (this.lo < 18) this.period = this.lo < this.period * 0.9 || this.lo > this.period * 1.1 ? this.lo : this.period + (this.lo - this.period) * 0.2; this.lo = 1e9; this.seen = 0 } }
    if (this.free) { this.drawn = t; return true } const T = 1000 / this.cap, P = this.period, k = T / P, n = Math.round(k); if (k < 1.12) { this.drawn = t; return true }
    if (n < 5 && Math.abs(k - n) < n * 0.12) { if (t - this.drawn < (n - 0.5) * P) return false; this.drawn = t; return true } // 剛好整除：固定每 n 次畫一次；300 赫茲以上的訊號會成批來，改走下面會補回時間的算法，才不漏拍
    if (t < this.next - P * 0.5) return false; this.next = Math.max(this.next + T, t); this.drawn = t; return true
  }
  /** 間隔的小抖動抹平：動作才會勻 */
  smooth(ms: number) { const P = this.period, n = Math.round(ms / P); return n > 0 && Math.abs(ms - n * P) < P * 0.3 ? n * P : ms }
  private did(what: string, bad: number, cpu: number) { this.log.push(`${Math.round(this.age)}s ${what} 慢${Math.round(bad * 100)}% 程式${cpu.toFixed(1)}`); if (this.log.length > 24) this.log.shift(); this.hits = 0; this.calm = this.held = 0; this.mute = Math.max(this.mute, 1.4) }
  /** 暫停與載入沒有完整繪製，丟掉未滿一秒的樣本，保留已決定的解析度與幀率。 */
  suspend() { this.n = this.late = this.js = this.sum = this.calm = this.hits = 0 }
  /** 畫完一格：花了多久、程式佔多少。drop＝再降一檔，沒得降就回 false */
  note(ms: number, js: number, drop: () => boolean) {
    if (this.free || ms > 250) return; this.age += ms / 1000; if (this.scale > this.top) this.scale = this.top; if (this.mute > 0) { this.mute -= ms / 1000; return }
    const T = Math.max(1000 / this.cap, this.period); this.n++; this.sum += ms; this.js += js; if (ms > T * 1.45) this.late++; if (this.sum < 1000) return
    /* 90 赫茲的手機每兩次更新才畫一格，每格只有 22 毫秒，算不上慢格，但一秒只剩 45 格：所以也看實際畫了幾格 */ const got = (1000 * this.n) / this.sum / (1000 / T), bad = Math.max(this.late / this.n, got < 0.92 ? (1 - got) * 1.5 : 0), cpu = this.js / this.n, sec = this.sum / 1000, q = this.scale; this.n = this.late = this.js = this.sum = 0; if (this.deaf > 0) this.deaf -= sec
    if (bad > 0.2) {
      this.calm = 0; if (++this.hits < (bad > 0.5 ? 2 : 3)) return
      const far = bad > 0.85 // 每一格都趕不上：降一點看不出差別，繼續降到底再說
      if (this.was > 0 && !far && bad > this.was * 0.7) { this.scale = Math.min(this.top, this.back); this.was = 0; this.deaf = 45; this.did(`降了沒用，調回 ${this.scale.toFixed(2)}`, bad, cpu); return }
      if (q > 0.62 && this.deaf <= 0) { if (!this.was) this.back = q; this.was = bad; this.wall = q; this.scale = Math.max(0.6, q * (far ? 0.8 : 0.86)); this.did(`解析度 ${this.scale.toFixed(2)}`, bad, cpu); return }
      if ((cpu > T * 0.6 || bad > 0.4) && drop()) { this.was = 0; this.wall = 9; this.scale = this.top; this.did('降一檔', bad, cpu); return }
      if (bad > 0.4 && !this.slow && !this.eco) { this.slow = true; this.was = 0; this.wall = 9; this.scale = this.top; this.did('鎖 30', bad, cpu); this.rest = Math.min(240, this.rest * 2) } return
    }
    this.hits = 0; if (this.was && (this.held += sec) > 4) this.was = 0; else if (!this.was) this.held += sec
    if (this.held > this.wait) { this.wall = 9; this.wait = Math.min(900, this.wait * 2); this.held = 0 } this.calm = bad < 0.05 ? this.calm + sec : 0
    if (this.slow && !this.eco && this.calm > this.rest && cpu < 11) { this.slow = false; this.did('再試 60', bad, cpu); return }
    const to = Math.min(this.top, this.wall - 0.05); if (this.calm > 8 && q < to - 0.005) { this.calm = 0; this.scale = Math.min(to, q + 0.07) }
  }
  private mute = 0
  /** 背景正在補東西（解壓貼圖、編著色器）：這時候的停頓不是畫面太重，先不要據此調低；最多等 sec 秒 */
  ignore(sec: number) { this.mute = sec; this.n = this.late = this.js = this.sum = 0 }
  /** 開新的一局：剛載入完的停頓不算，也再給它試一次 60 的機會。回傳要不要把降過的檔調回來（一直很順才調，最多兩次） */
  fresh() { this.mute = Math.max(this.mute, 2.5); this.hits = this.was = 0; this.n = this.late = this.js = this.sum = 0; if (this.slow) { if (this.rest < 100) this.slow = false; return false } return this.scale >= this.top && this.held > 40 && this.ups++ < 2 }
  private ups = 0
}
export const pace = new Pace()

