/** 畫面節奏。螢幕再快也只畫 60 格（省電、不燙、每格間隔一樣）；跟不上時先把 3D 解析度一小階一小階調低，
 *  還是不行才降畫質，最後鎖在穩穩的 30 格，不在中間晃。網址加 ?uncap=1 全部關掉，用來量餘裕。 */
const STEP = [1, .93, .86, .79, .72, .66, .6]
export type Ask = 'res' | 'down' | null
export class Pace {
  free = new URLSearchParams(location.search).has('uncap'); /** 省電：30 格、解析度也低一點 */ eco = false; /** 撐不住 60，鎖 30 */ lock = false; /** 不能降畫質（玩家自己選了檔，或已經最低） */ floor = false; /** 停著選單時慢慢畫就好 */ calm = false
  private at = 0; private last = 0; private lastRaf = 0; private due = 0; private gap = new Float32Array(24); private gi = 0; private hz = 16.7
  private n = 0; private late = 0; private sum = 0; private cpu = 0; private bad = 0; private good = 0; private wait = 14; private tried = false; fps = 60
  /** 目前的解析度倍率 */ get scale() { return this.free ? 1 : STEP[this.at] * (this.eco ? .8 : 1) }
  private get T() { return this.calm ? 50 : this.eco || this.lock ? 1000 / 30 : 1000 / 60 }
  /** 螢幕更新一次叫一次：這次要畫就回傳離上一張幾秒，不用畫回傳 -1 */
  tick(now: number): number {
    const g = now - this.lastRaf; this.lastRaf = now; if (g > 0 && g < 100) { this.gap[this.gi++ % 24] = g; if (this.gi % 24 === 0) this.hz = this.mid() }
    if (!this.free) { const T = this.T; if (now < this.due - this.hz * .45) return -1; const off = now - this.due; this.due = Math.abs(off) < this.hz * .3 || off > T ? now + T : this.due + T }   // 剛好對得上螢幕節拍就跟著走；對不上（90、144 赫茲）就照平均補
    const d = this.last ? now - this.last : 1000 / 60; this.last = now; return d / 1000
  }
  /** 螢幕多久更新一次：最近 24 次的中間值 */
  private mid() { const G = this.gap; for (let i = 0; i < 24; i++) { let a = 0; for (let j = 0; j < 24; j++) if (G[j] < G[i] || (G[j] === G[i] && j < i)) a++; if (a === 11) return G[i] } return this.hz }
  /** 切出去、換場之後從頭算，不把那段空白當成掉格 */ rest() { this.last = this.lastRaf = this.due = 0; this.clear() }
  private clear() { this.n = this.late = this.sum = this.cpu = 0 }
  /** 每畫一張記一筆：離上一張幾秒、程式自己花了幾毫秒；每秒看一次要不要調 */
  watch(d: number, ms: number): Ask {
    if (d > .5) { this.clear(); return null } const T = this.T / 1000; this.n++; this.sum += d; this.cpu += ms; if (d > T * 1.45) this.late++; if (this.sum < 1) return null
    this.fps = this.n / this.sum; const slip = this.late / this.n, far = this.fps < .72 / T, busy = this.cpu / this.n > T * 1000 * .75; this.clear(); if (this.free || this.calm) return null
    if (slip > .12 || this.fps < .9 / T) { this.good = 0; if (++this.bad < 2) return null; this.bad = 0
      if (this.tried) { this.wait = Math.min(600, this.wait * 2); this.tried = false }   // 剛調高就撐不住：退回去，下次等更久再試
      if (!busy && this.at < STEP.length - 1) { this.at = Math.min(STEP.length - 1, this.at + (far ? 2 : 1)); return 'res' }   // 卡在顯示晶片才降解析度；卡在程式，降了也沒用
      if (!this.floor && !this.eco) { this.at = Math.min(this.at, 2); return 'down' } if (!this.lock && !this.eco) { this.lock = true; this.at = Math.min(this.at, 2); this.wait = Math.max(this.wait, 90); return 'res' } return null }
    this.bad = 0; if (slip > .03) { this.good = 0; return null } if (++this.good > 8) this.tried = false; if (this.good < this.wait) return null
    this.good = 0; if (this.at > 0) this.at--; else if (this.lock) { this.lock = false; this.at = 3 } else return null; this.tried = true; return 'res'
  }
  /** 換了畫質檔：重新找合適的解析度 */ reset() { this.at = 0; this.lock = this.tried = false; this.bad = this.good = 0; this.clear() }
}
