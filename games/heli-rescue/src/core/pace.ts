import { clamp } from './math'
/** 畫面節奏與自動調整：
 *  1. 螢幕是 90／120／144 Hz 也只畫 60 格（省電或撐不住時 30 格），間隔平均；遊戲時間照實際間隔走
 *  2. 依實際格時間調 3D 解析度（介面不受影響），降到底還是跟不上就少畫一點（陰影、水霧），再不行就鎖穩定的 30 格
 *  3. 回升很慢，升了又掉就等更久才再試，不會來回跳；越玩越燙、格時間變長時也走同一條路 */
export class Pace {
  /** 網址加 ?uncap=1：不限格數、不調解析度，量顯示晶片餘裕用 */ readonly uncap = new URLSearchParams(location.search).get('uncap') === '1'
  fps: 60 | 30 = 60; /** 解析度係數 MIN–1 */ scale = 1; /** 少畫的段數：0 全開、1 陰影不更新、2 水霧減半 */ cut = 0; /** 省電 */ eco = false
  /** 上一格到這一格的秒數 */ dt = 1 / 60
  static MIN = 0.7
  private prev = 0; private last = -1; private next = 0; private vs = 16.7; private seen = new Float32Array(40); private n = 0; private id = 0
  /** 給引擎用的排程：還沒輪到就跳過這次回呼 */
  readonly timer = { requestAnimationFrame: (f: (t: number) => void) => { const g = (t: number) => { if (this.due(t)) f(t); else this.id = requestAnimationFrame(g) }; return (this.id = requestAnimationFrame(g)) }, cancelAnimationFrame: () => cancelAnimationFrame(this.id), requestID: 0 }
  private due(t: number) {
    const d = t - this.prev; this.prev = t; if (d > 0) { this.seen[this.n] = d; if (++this.n >= 40) { this.vs = Math.max(0.1, this.seen.sort()[12]); this.n = 0 } } /* 取第 12 快的：單一格抖得快不會誤判 */
    const gap = this.last < 0 ? 1000 / this.fps : t - this.last; if (!this.uncap) {
      const step = 1000 / this.fps, k = Math.max(1, Math.round(step / this.vs)), even = k * this.vs
      if (Math.abs(even - step) < step * 0.12) { if (gap < even - this.vs * 0.5) return false } // 螢幕更新率剛好是整數倍：固定隔幾次畫一次
      else { if (t < this.next - 1) return false; this.next = t - this.next < step ? this.next + step : t + step /* 保留相位；停頓過後重新起算 */ }
    }
    this.last = t; this.dt = gap / 1000; return true
  }
  // ---- 自動調整 ----
  private cnt = 0; private late = 0; private sum = 0; private work = 0; private calm = 0; private hold = 10; private since = 99; private try60 = 45; private tries = 0; private bad = 0; private was = 1; private rest = 2
  /** 換場、開選單之後先不看，等兩秒穩定 */ settle(s = 2) { this.rest = s; this.cnt = this.late = this.sum = this.work = 0; this.bad = 0 }
  /** 每畫一格叫一次。busy＝主程式這一格花的毫秒。回傳 true 表示設定變了 */
  watch(busy: number): boolean {
    if (this.uncap || this.eco) return false; const raw = this.dt; if (raw > 0.25) return false; if (this.rest > 0) { this.rest -= raw; return false }
    const step = 1 / this.fps; this.cnt++; this.sum += raw; this.work += busy; if (raw > step * 1.4) this.late++; this.since += raw; if (this.sum < 0.8) return false
    const L = this.late / this.cnt, cpu = this.work / this.cnt, s = this.sum; this.cnt = this.late = this.sum = this.work = 0
    if (L > 0.14) { this.calm = 0; if (this.since < 6) { if (this.more) { this.more = false; this.cut++; this.back = Math.min(600, this.back * 2) } else this.hold = Math.min(300, this.hold * 2); this.since = 99; this.scale = this.was; this.bad = 0; return true } /* 剛升上去就掉格：退回原來那一段，下次等久一點 */ return ++this.bad > 1 || L > 0.4 ? this.down(L, cpu > step * 750) : false }
    this.bad = 0; this.calm += L < 0.03 ? s : 0; return this.up(cpu)
  }
  private down(L: number, slowMain: boolean) {
    this.bad = 0; if (this.scale > Pace.MIN + 0.005 && !slowMain) { this.scale = Math.max(Pace.MIN, this.scale * (L > 0.5 ? 0.84 : 0.92)); return true }
    if (this.cut < 2) { this.cut++; this.settle(1); return true }
    if (this.fps === 60) { this.fps = 30; this.last = -1; this.try60 = Math.min(600, this.try60 * 2); this.settle(); return true } return false
  }
  private up(cpu: number) {
    if (this.fps === 30) { if (this.calm > this.try60 && cpu < 9 && this.tries < 2) { this.tries++; this.calm = 0; this.fps = 60; this.settle(1); return true } if (this.calm > this.hold && this.scale < 0.88) { this.was = this.scale; this.scale = Math.min(0.88, this.scale * 1.05); this.calm = 0; this.since = 0; return true } return false }
    if (this.scale >= 1 && this.cut && this.calm > this.back && cpu < 7) { this.cut--; this.more = true; this.calm = 0; this.since = 0; this.was = 1; return true } // 解析度已經全開、又順了一分鐘：把少畫的一段加回來
    if (this.calm < this.hold || this.scale >= 1) return false; this.more = false; this.calm = 0; this.since = 0; this.was = this.scale; this.scale = Math.min(1, this.scale * 1.05); return true
  }
  /** 少畫的那一段要多順才加回來（秒） */ private back = 60; private more = false
  /** 從上次停的地方開始 */ from(scale: number, cut: number) { this.scale = clamp(scale, Pace.MIN, 1); this.cut = clamp(cut, 0, 2) }
}
