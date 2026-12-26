// 畫質三檔與自動降級
export interface Q { name: string; dpr: number; shadow: number; bloom: boolean; msaa: number; terrain: number; rocks: number; detail: number; shadowDist: number }
export const QS: Q[] = [
  { name: '省電', dpr: 1, shadow: 1024, bloom: false, msaa: 1, terrain: 0, rocks: 0, detail: .8, shadowDist: 26 },
  { name: '標準', dpr: 1.35, shadow: 1536, bloom: true, msaa: 1, terrain: 1, rocks: 1, detail: 1, shadowDist: 34 },
  { name: '精緻', dpr: 2, shadow: 2048, bloom: true, msaa: 4, terrain: 2, rocks: 2, detail: 1, shadowDist: 44 },
]
export const guess = () => { const m = matchMedia('(pointer:coarse)').matches, n = navigator as any, c = navigator.hardwareConcurrency ?? 4, g = n.deviceMemory ?? 4; return !m ? 2 : c >= 8 && g >= 6 ? 1 : 0 }
/** 量 4 秒平均；太慢先降解析度，再降一檔 */
export class Governor {
  private t = 0; private n = 0; private bad = 0; scale = 1; auto = true; fps = 60
  tick(dt: number, down: () => boolean, apply: () => void) { if (dt > 3) return; this.t += dt; this.n++; if (this.t < 4) return; this.fps = this.n / this.t; this.t = this.n = 0; if (!this.auto || document.hidden) return; if (this.fps < 27) { if ((this.bad += this.fps < 15 ? 2 : 1) >= 2) { this.bad = 0; if (this.scale > .72) { this.scale -= .14; apply() } else if (down()) { this.scale = 1; apply() } } } else this.bad = 0 }
}
