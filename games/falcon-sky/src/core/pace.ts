/** 畫面節奏：高刷新率螢幕也只畫 60 格而且每格間隔一樣；撐不住時先降解析度、再降細節、最後穩穩鎖在 30 格。
 *  遊戲時間一律用真實時間，和畫幾格無關。 */
const UNCAP = /[?&]uncap=1/.test(typeof location === 'undefined' ? '' : location.search)
/** 由好到差：[檔位, 解析度倍率] */
const LADDER: [number, number][] = [[2, 1], [2, .84], [1, 1], [1, .86], [1, .74], [0, 1], [0, .86], [0, .72]]
export class Pace {
  uncap = UNCAP; /** 目標一格幾毫秒 */ goal = 1000 / 60; /** 螢幕一格幾毫秒 */ vs = 1000 / 60
  private prev = 0; private due = 0; private drawn = 0; private win = new Float64Array(31); private n = 0
  private i = 2; private top = 2; private end = LADDER.length - 1; private auto = true; /** 省電：固定 30 格、低解析度 */ eco = false; lock30 = false
  private sum = 0; private cnt = 0; private bad = 0; private good = 0; private hold = 30e3; private since = 0; private rest = 1500
  /** 平均一格幾毫秒（除錯用） */ ft = 16.7
  constructor(private apply: (tier: number, scale: number) => void) { }
  get tier() { return LADDER[this.i][0] } get scale() { return LADDER[this.i][1] }
  /** auto：可以連檔位一起降；不然只在這一檔裡降解析度 */
  start(tier: number, auto: boolean, eco: boolean) {
    const L = LADDER, last = (t: number) => L.length - 1 - [...L].reverse().findIndex(q => q[0] === t), a = L.findIndex(q => q[0] === tier); this.top = this.i = a; this.auto = auto; this.end = auto ? L.length - 1 : last(tier); this.eco = eco; this.lock30 = false; this.hold = 30e3; if (eco) { const m = Math.min(tier, 1); this.i = last(m); }
    this.goal = eco ? 1000 / 30 : 1000 / 60; this.reset(); this.apply(this.tier, this.scale)
  }
  /** 上次玩的時候撐得住的那一級 */
  from(tier: number, scale: number) { const i = LADDER.findIndex(q => q[0] === tier && q[1] === scale); if (i > this.top && i <= this.end && !this.uncap) this.go(i) }
  reset() { this.sum = this.cnt = this.bad = this.good = 0; this.rest = 1500; this.prev = this.drawn = 0 }
  /** 這一次螢幕更新要不要畫；要畫就回傳距離上一格幾毫秒，不畫回傳 0 */
  tick(now: number, paused = false) {
    const d = this.prev ? now - this.prev : 0; this.prev = now
    if (d > .05 && d < 60) { this.win[this.n++] = d; if (this.n === this.win.length) { this.win.sort(); this.vs = this.win[15]; this.n = 0 } }   // 中位數＝螢幕真正的間隔
    if (this.uncap) { const ms = this.drawn ? now - this.drawn : 16.7; this.drawn = now; return ms }
    // 螢幕是目標的整數倍（120、180、240）就固定隔幾次畫一次；不是整數倍（90、144）用累積的
    const R = this.goal / this.vs, k = Math.max(1, Math.round(R)), even = R < 1.12 || Math.abs(R - k) / R < .12
    if (now < this.due - this.vs * .5) return 0
    this.due = even ? now + k * this.vs : Math.max(this.due + this.goal, now + this.goal * .5)
    const ms = this.drawn ? now - this.drawn : 16.7; this.drawn = now; if (!paused && ms < 250) this.judge(ms); return ms
  }
  private go(i: number) { this.i = i; this.sum = this.cnt = this.bad = this.good = 0; this.rest = 900; this.since = 0; this.apply(this.tier, this.scale) }
  private judge(ms: number) {
    this.ft += (ms - this.ft) * .05; if (this.eco) return; if (this.rest > 0) { this.rest -= ms; return }
    this.since += ms; this.sum += ms; this.cnt++; if (this.sum < 1200) return
    const a = this.sum / this.cnt; this.sum = this.cnt = 0
    if (this.lock30) { this.good = a < 35 ? this.good + 1200 : 0; if (this.good > this.hold * 2) { this.lock30 = false; this.goal = 1000 / 60; this.since = 0; this.good = 0; this.hold = Math.min(this.hold * 3, 9e5) } return }
    if (a > 18.8) { this.good = 0; if (++this.bad < 2) return; if (this.since < 12e3) this.hold = Math.min(this.hold * 3, 9e5)   // 剛升回來就又撐不住：下次等久一點，不來回跳
      if (this.i < this.end) this.go(this.i + 1); else if (a > 21) { this.lock30 = true; this.goal = 1000 / 30; this.bad = this.good = 0; this.rest = 900 } }
    else { this.bad = 0; this.good = a < 17.4 ? this.good + 1200 : 0; if (this.good > this.hold && this.i > this.top) this.go(this.i - 1) }
  }
}
