/** 開機要算的重活。平常在背景執行緒跑（work.ts），不能用背景時在主執行緒跑。 */
import { hfGen, buildHeightfield, type HF, type HFData } from './heightfield.ts'
import { prep, paddyGrid, townSites, relief, type Site } from './land.ts'
import { mesh } from './grid.ts'
import { plant } from './plant.ts'
import { body } from './body.ts'
import { drain } from './util.ts'
let hf: HF | null = null, sites: Site[] = [], grid = new Uint8Array(0)
export const OPS = {
  mesh,
  /** 地形、遮蔽、水田、房址 */
  land() { hf = drain(hfGen()); sites = townSites(hf); grid = paddyGrid(hf, sites); const aux = drain(prep(hf)), { f, c, dist, nx, nz, bx0, bz0, cnx, cnz, cx0, cz0 } = hf, d: HFData = { f: f.slice(), c: c.slice(), dist: dist.slice(), nx, nz, bx0, bz0, cnx, cnz, cx0, cz0 }; return { d, aux, grid: grid.slice(), sites } },
  /** 種樹 */
  plant() { if (!hf) OPS.land(); return plant(hf!, sites, grid) },
  /** 地圖底圖 */
  map() { return drain(relief(hf ?? buildHeightfield())) },
  /** 人物、動物的外形 */
  body(key: string) { return body(key) },
  /** 噪音與山谷回音 */
  hiss(rate: number) {
    const n = new Float32Array(rate * 3), L = Math.floor(rate * 2.6), ir = [new Float32Array(L), new Float32Array(L)]; for (let i = 0; i < n.length; i++) n[i] = Math.random() * 2 - 1
    for (const x of ir) for (let i = 0; i < L; i++) { const t = i / rate; x[i] = (Math.random() * 2 - 1) * Math.exp(-t * 2.6) * (t > .28 && t < .34 ? 1.6 : t > .62 && t < .7 ? 1.1 : .5) } return { rate, n, ir }
  },
}
export type Ops = typeof OPS
export type Hiss = ReturnType<Ops['hiss']>
