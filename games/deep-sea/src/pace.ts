/** 節奏與畫質調節：最多 60 格、跑不動先平順地降解析度，再減細節，最後穩穩鎖 30 格。
 *  螢幕是 90／120／144 Hz 時多出來的更新不畫，遊戲時間照真實時間走，不受格數影響 */
export class Pace {
  /** 量餘裕用（網址 ?uncap=1）：不限格數、不調解析度 */ readonly uncap = new URLSearchParams(location.search).get('uncap') === '1'
  /** 省電：30 格＋低解析度 */ eco = false; /** 鎖 30 格 */ half = false; /** 解析度比例，會慢慢走向 goal */ scale = 1; private goal = 1; /** 細節檔 0–2：珊瑚密度、浮游粒子、陰影更新 */ lod = 0
  /** 剛畫的這一格離上一格多久（毫秒） */ raw = 16.7; private slot = 0; private prev = 0; private n = 0; private miss = 0; private sum = 0; private lo = 1e9; private hi = 0; private calm = 0; private hold = 8; private up = 1e9; private low = 0; private base = 16.7 /* 系統省電模式會把螢幕鎖在 30：這時 33 ms 是正常 */; private probe = 0; private cool = 0; private fails = 0
  constructor(private min: number) {}
  /** 這次螢幕更新要不要畫 */
  due(t: number, title=false) {
    if (!this.uncap) { const I = title || this.half || this.eco ? 33.33 : 16.67, d = t - this.slot; if (d < I - 4) return false; this.slot = d > I * 2 ? t : this.slot + I }
    this.raw = this.prev ? Math.max(0, t - this.prev) /* 從背景回來時可能早幾毫秒，不能是負的 */ : 16.7; this.prev = t; return true
  }
  /** 離開畫面或換場回來：那一段不算 */
  skip(t: number) { this.prev = t; this.slot = t - 40; this.n = this.miss = this.sum = 0; this.lo = 1e9; this.hi = 0; this.cool = .6 }
  setEco(on: boolean) { this.eco = on; this.goal = on ? Math.max(this.min, .7) : 1; this.lod = on ? 1 : 0; this.half = false; this.calm = 0; this.hold = 8 }
  /** 新的一趟：之前因為太重鎖了 30 格的，給它一次機會回到 60 */
  fresh() { if (this.half && !this.eco && this.fails < 2) { this.half = false; this.calm = 0 } }
  /** 每畫一格呼叫一次。回傳細節檔有沒有變 */
  tune(): boolean {
    if (this.uncap) return false; const r = this.raw, dt = Math.min(.1, r / 1000), g = this.goal; if (this.scale !== g) this.scale = g < this.scale ? Math.max(g, this.scale - dt * .5) : Math.min(g, this.scale + dt * .06)
    if ((this.cool -= dt) > 0 || r > 250) return false; const T = this.half || this.eco ? 33.33 : this.base; this.n++; this.sum += r; /* 看整段時間少畫了多少，不看單格：90 Hz 的螢幕畫 60 格會是 11、22 毫秒交錯，那不是跑不動。單次卡頓最多算少一格 */ this.miss += Math.max(-1, Math.min(1, (r - T) / T * (T > 20 ? 2 : 1))); if (r < this.lo) this.lo = r; if (r > this.hi) this.hi = r
    if (this.n < (T > 20 ? 18 : 30)) return false; const m = Math.max(0, this.miss / this.n), avg = this.sum / this.n, steady = this.lo > 30 && this.hi < 37; this.n = this.miss = this.sum = 0; this.lo = 1e9; this.hi = 0
    if (this.probe) { /* 剛才試降解析度：格數完全沒變，就是系統鎖 30，畫質還原 */ const was = this.probe; this.probe = 0; if (steady && avg > was * .94) { this.base = 33.33; this.goal = 1; this.cool = 1; return false } }
    if (m > .14) {
      this.calm = 0; if (this.up < 12) this.hold = Math.min(150, this.hold * 2) /* 剛調高就掉：之後更久才再試 */; this.up = 1e9; this.cool = .35
      if (steady && this.base < 20 && T < 20 && this.goal > this.min + .001) { /* 剛好 30 格：是系統鎖的，還是畫面太重？直接降到最低試一下，有變快就是太重 */ this.probe = avg; this.cool = (this.scale - this.min) * 2 + .3; this.goal = this.min; return false } if (this.goal > this.min + .001) { this.goal = Math.max(this.min, this.goal - (avg > T * 1.6 ? .14 : .07)); return false }
      this.low += 1; if (this.lod < 2 && this.low >= 3) { this.low = 0; this.lod++; this.cool = 1; return true }
      if (this.lod === 2 && this.low >= 4 && T < 20 && avg > 19.5) { this.low = 0; this.half = true; this.fails++; this.goal = Math.min(1, this.min + .15); this.cool = 1 } return false
    }
    this.low = 0; const sec = T > 20 ? .6 : .5; this.up += sec; if (m > .03) { this.calm = 0; return false } if ((this.calm += sec) < this.hold || this.eco) return false
    this.calm = this.hold * .5; if (this.goal < 1) { this.goal = Math.min(1, this.goal + .05); this.up = 0; return false } if (this.lod > 0) { this.lod--; this.up = 0; return true } return false
  }
}
