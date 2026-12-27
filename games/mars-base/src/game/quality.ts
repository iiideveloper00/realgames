// 畫質三檔、每秒最多 60 格的節拍，以及「先降解析度、再降一檔、最後鎖 30 格」的自動調節
import { pref, setPref } from '../pref'
export interface Q { name: string; dpr: number; shadow: number; post: boolean; terrain: number; rocks: number; detail: number; shadowDist: number; every: number }
export const QS: Q[] = [
  { name: '省電', dpr: .94, shadow: 960, post: false, terrain: 0, rocks: 0, detail: .8, shadowDist: 26, every: 3 },
  { name: '標準', dpr: 1.35, shadow: 1536, post: false, terrain: 1, rocks: 1, detail: 1, shadowDist: 34, every: 3 },
  { name: '精緻', dpr: 2, shadow: 2048, post: true, terrain: 2, rocks: 2, detail: 1, shadowDist: 44, every: 1 },
]
export const guess = () => { const m = matchMedia('(pointer:coarse)').matches, n = navigator as any, c = navigator.hardwareConcurrency ?? 4, g = n.deviceMemory ?? 4; return !m ? 2 : c >= 8 && g >= 6 ? 1 : 0 }
const MIN = .62, WIN = 42
export class Pace {
  /** ?uncap=1：不限格數、不調解析度，量測用 */
  free = new URLSearchParams(location.search).get('uncap') === '1'
  /** 省電模式：30 格、解析度低一點 */
  eco = pref('eco') === '1'
  auto = true; scale = 1; half = false; cpu = 0; fps = 60; late = 0
  private last = 0; private drawn = 0; private due = 0; private per = 16.7; private d = new Float32Array(24); private di = 0; private n = 0; private bad = 0; private sum = 0; private good = 0; private hold = 6; private tried = false; private busy = 0; private calm = 5; private run = 0; private hot = 0; private jam = 0; /** 自動降了幾檔（之後順了會自己升回來） */ low = 0
  get goal() { return this.half || this.eco ? 1000 / 30 : 1000 / 60 }
  /** 螢幕每次刷新都會問一次：這次要不要畫。高刷新率的螢幕上每隔固定幾次畫一次，間隔平均 */
  ready(t: number) {
    const d = t - this.last; this.last = t; if (d > 0 && d < 100) { this.d[this.di] = d; if (++this.di === 24) { this.di = 0; this.d.sort(); this.per = this.d[5] } }   // 取偏短的那幾次，忙的時候才不會誤判成慢的螢幕
    if (this.free) return true
    const g = this.goal, k = g / this.per, n = Math.max(1, Math.round(k))
    if (Math.abs(k - n) < .13 && n < 9) return t - this.drawn >= (n - .5) * this.per
    if (t < this.due - this.per * .5) return false; this.due = Math.max(this.due + g, t - g + this.per); return true
  }
  /** 畫完一格。js＝這一格程式花的毫秒數；down＝降一檔（沒得降回傳 false）；apply＝套用新的解析度 */
  done(t: number, js: number, down: (up?: boolean) => boolean, apply: () => void) {
    let iv = t - this.drawn; this.drawn = t; if (iv > 600) { if (++this.jam < 3 || iv > 4000) { this.n = this.bad = this.sum = this.busy = 0; return } iv = 600 /* 偶爾一格是切換分頁或讀檔；連著三格都這樣就是真的跑不動 */ } else this.jam = 0
    this.sum += iv; this.busy += js; if (iv > this.goal * 1.45) this.bad++; if (++this.n < WIN && (this.sum < 1500 || this.n < 5)) return
    this.fps = 1000 * this.n / this.sum; this.cpu = this.busy / this.n; this.late = this.bad / this.n; const sec = this.sum / 1000; this.n = this.bad = this.sum = this.busy = 0; if (this.free || !this.auto || document.hidden) return
    const want = Math.min(1000 / this.goal, 1000 / this.per); if (this.fps < want * .94) this.late = Math.max(this.late, .21)   // 每一格都慢一點點，單看哪一格都不算晚，但整體就是不順（90 Hz 的螢幕上會穩定跑 45 格）
    if ((this.calm -= sec) > 0) return   // 剛開場、剛換地方時一定會忙一下，那幾秒不算數
    if (this.late <= .2) this.run = 0; else if (++this.run < 2) return   // 連兩次（一秒半）都跟不上才動手
    if (this.late > .2) {
      this.good = 0; if (this.tried) { this.tried = false; this.hold = Math.min(150, this.hold * 2.2) }   // 剛調高就跟不上：退回去，下次隔久一點再試，不會來回跳
      const heavy = this.cpu > this.goal * .72   // 忙的是處理器，降解析度沒用；要連續忙三秒才降一檔
      this.hot = heavy ? this.hot + 1 : 0; if (heavy && this.hot < 4) return
      if (!heavy && this.scale > MIN + .01) { this.scale = Math.max(MIN, this.scale - (this.late > .5 ? .12 : .06)); apply() } else if (down()) { this.low++; this.hot = 0; this.rest(3); this.scale = Math.min(1, this.scale + .1); apply() } else if (!this.half && !this.eco) this.half = true
    } else if (this.late < .03 && this.fps > want * .97 && (this.good += sec) > this.hold) {
      this.good = 0; if (this.tried) this.hold = Math.max(6, this.hold * .8)
      if (this.half) { this.half = false; this.tried = true; this.hold = Math.max(this.hold, 30) } else if (this.scale < 1) { this.scale = Math.min(1, this.scale + .04); this.tried = true; apply() } else if (this.low && this.cpu < this.goal * .5 && down(true)) { this.low--; this.tried = true; this.hold = Math.max(this.hold, 25); this.rest(2); apply() }
    }
  }
  /** 解析度倍率（含省電） */
  get k() { return this.scale * (this.eco ? .85 : 1) }
  /** 這幾秒不調 */
  rest(s = 4) { this.calm = Math.max(this.calm, s); this.run = this.hot = 0 }
  /** 玩家自己換了畫質：從頭量起 */
  reset() { this.low = 0; this.rest(2); this.scale = 1; this.half = false; this.good = 0; this.hold = 6; this.tried = false }
  setEco(on: boolean) { this.eco = on; this.half = false; this.good = 0; setPref('eco', on ? '1' : '0') }
}
