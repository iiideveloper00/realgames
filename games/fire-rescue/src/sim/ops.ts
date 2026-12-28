// 「拉線」這一類動作的規則：絞盤的繩子會繃緊、手抬泵要拉繩發動、被拖著走的車會佔住格子。不碰 three.js，可在 node 測試。
import { C, FUEL, type FuelName } from './level.ts'
import type { FireSim } from './fire.ts'
const cl = (x: number, a = 0, b = 1) => (x < a ? a : x > b ? b : x)
/** 絞盤：按住就捲，鋼索越捲越繃；繃到底會彈掉。車子還在燒，鋼索吃熱、繃得更快、捲得更慢 */
export class Winch {
  on = false; pos = 0; v = 0; ten = 0; snaps = 0; len: number; speed: number
  constructor(len: number, speed = 1.3) { this.len = len; this.speed = speed }
  step(dt: number, pull: boolean, hot = 0): '' | 'snap' | 'home' {
    if (!this.on) { this.v = 0; this.ten = Math.max(0, this.ten - dt * 2); return '' }
    if (pull) { this.v += (this.speed * (1 - cl(hot) * 0.42) - this.v) * Math.min(1, dt * 2.4); this.ten += dt * 0.34 * (1 + cl(hot)) } else { this.v *= Math.exp(-dt * 4); this.ten = Math.max(0, this.ten - dt * 0.9) }
    this.pos = Math.min(this.len, this.pos + this.v * dt); if (this.pos >= this.len - 1e-6) { this.on = false; this.v = 0; return 'home' }
    if (this.ten >= 1) { this.on = false; this.v = 0; this.ten = 0; this.snaps++; return 'snap' } return '' }
}
/** 手抬泵：車上的水有限；把吸水管丟進溪裡、拉三下發動，水就用不完 */
export class Pump {
  /** 車上水箱還剩幾成 */ tank = 1; sec: number; at: 'truck' | 'hand' | 'bank' = 'truck'; dipped = false; pulls = 0; rev = 0; on = false; /** 發動以後，水頭沿著水帶跑到瞄子（0→1） */ head = 0; need = 3
  constructor(sec = 24) { this.sec = sec }
  /** 拉一下啟動繩。k＝拉得多用力（0–1），太輕不算 */
  cord(k = 1): 'weak' | 'cough' | 'run' { if (this.on) return 'run'; if (k < 0.3) return 'weak'; this.pulls++; this.rev = 1; if (this.pulls >= this.need) { this.on = true; return 'run' } return 'cough' }
  step(dt: number, flow: number) { this.rev = this.on ? 1 : Math.max(0, this.rev - dt * 1.6); if (this.on) this.head = Math.min(1, this.head + dt * 0.55); else this.tank = Math.max(0, this.tank - (dt * flow) / this.sec) }
  /** 瞄子出水的力道 */
  get press() { return this.on ? 0.15 + this.head * 1.05 : this.tank > 0.15 ? 1 : 0.12 + this.tank * 5.8 }
  /** 還有水可以噴 */ get dry() { return !this.on && this.tank <= 0.02 }
}
/** 會移動的大東西（車）：佔住的格子跟著走，火、熱、濕、焦都一起搬過去 */
export class Block {
  s: FireSim; x = 0; z = 0; w: number; d: number; h: number; fuel: number; mat: number; cells: number[] = []; private bg: [number, number, number, number][] = []; private cx = -1; private cz = -1; gone = false
  /** adopt＝關卡裡已經擺好的那台：接手它的格子（燃料、燒到哪都照舊），離開後那裡是空地 */
  constructor(s: FireSim, x: number, z: number, w: number, d: number, h: number, fuel: FuelName = 'plastic', amt = 3, adopt = false) { this.s = s; this.w = w; this.d = d; this.h = h; this.mat = FUEL[fuel]; this.fuel = amt; this.put(x, z, true, adopt) }
  private keep = new Float64Array(0)
  private put(x: number, z: number, first = false, adopt = false) {
    const { L } = this.s; this.x = x; this.z = z; const cx = Math.round((x - this.w / 2) / C), cz = Math.round((z - this.d / 2) / C); if (cx === this.cx && cz === this.cz) return; this.cx = cx; this.cz = cz; this.s.revision++
    // 拖動前整塊暫存，重疊的格子也能原樣搬回。陣列按車身大小只配一次。
    const s = this.s, nw = Math.round(this.w / C), nd = Math.round(this.d / C)
    if (!this.keep.length) this.keep = new Float64Array(nw * nd * 5)
    const a = this.keep
    for (let i = 0; i < this.cells.length; i++) {
      const k = this.cells[i], j = i * 5, b = this.bg[i]
      a[j] = s.burn[k]; a[j+1] = s.heat[k]; a[j+2] = s.wet[k]; a[j+3] = s.char[k]; a[j+4] = L.fuel[k]
      L.obst[k] = b[0]; L.top[k] = b[1]; L.mat[k] = b[2]; L.fuel[k] = b[3]; s.burn[k] = s.heat[k] = 0
    }
    for (let z0 = 0; z0 < nd; z0++) for (let x0 = 0; x0 < nw; x0++) {
      const i = z0 * nw + x0, j = i * 5, k = Math.max(0, Math.min(L.nz - 1, cz + z0)) * L.nx + Math.max(0, Math.min(L.nx - 1, cx + x0))
      this.cells[i] = k
      const b = this.bg[i] ??= [0, 0, 0, 0]
      if (!adopt) { b[0] = L.obst[k]; b[1] = L.top[k]; b[2] = L.mat[k]; b[3] = L.fuel[k] }
      L.obst[k] = this.h; L.top[k] = Math.min(this.h, 2.6); L.mat[k] = this.mat
      if (adopt) continue
      if (first) L.fuel[k] = this.fuel
      else { s.burn[k] = a[j]; s.heat[k] = a[j+1]; s.wet[k] = a[j+2]; s.char[k] = a[j+3]; L.fuel[k] = a[j+4] }
    }
  }
  move(x: number, z: number) { this.put(x, z) }
  /** 讀檢查點：火場陣列已經還原好了，只把佔位搬回那裡 */
  jump(x: number, z: number) { const { L } = this.s; this.cells.forEach((k, i) => { [L.obst[k], L.top[k], L.mat[k]] = this.bg[i] }); this.cx = this.cz = -1; const f = L.fuel.slice(), A = [this.s.burn, this.s.heat, this.s.wet, this.s.char].map((a) => a.slice()); this.cells = []; this.bg = []; this.put(x, z, true); for (const b of this.bg) b[3] = 0; L.fuel.set(f); [this.s.burn, this.s.heat, this.s.wet, this.s.char].forEach((a, i) => a.set(A[i])); this.gone = false }
  /** 整台燒得多旺（0–1） */ fire() { let b = 0; for (const k of this.cells) b += this.s.burn[k]; return b / this.cells.length }
  wet() { let b = 0; for (const k of this.cells) b += this.s.wet[k]; return b / this.cells.length }
  /** 電池又熱起來：從中間往外冒火 */
  flare(k: number) { this.s.revision++; const n = this.cells.length; this.cells.forEach((c, i) => { const m = 1 - Math.abs(i / n - 0.5) * 1.6; this.s.burn[c] = Math.max(this.s.burn[c], k * m); this.s.wet[c] *= 0.35; this.s.L.fuel[c] = Math.max(this.s.L.fuel[c], 1) }) }
  /** 泡進水裡：完全熄了 */
  drown() { this.s.revision++; for (const c of this.cells) { this.s.burn[c] = 0; this.s.heat[c] = 0; this.s.wet[c] = 1; this.s.L.fuel[c] = 0 } this.gone = true }
}
/** 把煙往深處吹：風從 from 房間往後面每一間推，前面先清 */
export function blow(s: FireSim, rooms: number[], k: number, dt: number) { for (let i = 0; i < rooms.length; i++) { const z = s.z[rooms[i]], n = rooms[i + 1] === undefined ? null : s.z[rooms[i + 1]], f = Math.min(0.5, dt * k * (i ? 0.22 : 0.34)), v = z.s * f; z.s -= v; z.dens *= 1 - f * 0.8; z.T -= (z.T - s.ambient) * f * 0.7; if (n) { n.s = Math.min(n.H - 0.3, n.s + v * 0.35); n.dens = Math.min(1.25, n.dens + f * 0.12) } } }
