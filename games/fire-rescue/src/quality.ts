// 三檔畫質。火與煙最吃填充率，所以主要旋鈕是：低解析煙火層倍率、煙的取樣步數、火焰片數、像素比。
export interface Tier { name: string; dpr: number; samples: number; fx: number; steps: number; flames: number; drops: number; lights: number; shadow: number; aniso: number }
export const TIERS: Tier[] = [
  { name: '流暢', dpr: 1, samples: 0, fx: 0.34, steps: 7, flames: 44, drops: 70, lights: 1, shadow: 0, aniso: 1 },
  { name: '平衡', dpr: 1.35, samples: 2, fx: 0.42, steps: 11, flames: 80, drops: 110, lights: 2, shadow: 512, aniso: 4 },
  { name: '精緻', dpr: 1.8, samples: 4, fx: 0.5, steps: 18, flames: 140, drops: 160, lights: 3, shadow: 1024, aniso: 8 },
]
/** 自動降級：掉格（每秒少於 56）三次就先省煙；連續 2 秒低於 27 再降像素比、再降檔 */
export class AutoQuality {
  tier: number; scale = 1; /** 省煙：煙減半、火焰片減量 */ lite = false; private slow = 0; private t = 0; private n = 0; private bad = 0; private grace = 4
  auto: boolean; onChange: () => void
  constructor(tier: number, auto: boolean, onChange: () => void) { this.tier = tier; this.auto = auto; this.onChange = onChange }
  frame(dt: number) {
    if (!this.auto) return
    if (this.grace > 0) { this.grace -= dt; return }
    if (dt > 0.25) return
    this.t += dt; this.n++
    if (this.t < 1) return
    const fps = this.n / this.t; this.t = 0; this.n = 0
    this.bad = fps < 27 ? this.bad + 1 : 0; this.slow = fps < 56 ? this.slow + 1 : Math.max(0, this.slow - 0.34); if (!this.lite && this.slow >= 3) { this.lite = true; this.onChange() }
    if (this.bad >= 2) {
      this.bad = 0; this.grace = 3
      if (this.scale > 0.8) this.scale = 0.75; else if (this.tier > 0) { this.tier--; this.scale = 1 } else return
      this.onChange()
    }
  }
}
