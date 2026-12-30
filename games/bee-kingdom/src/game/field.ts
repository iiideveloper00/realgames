// 草原的地形與花的位置：模擬與畫面共用，同樣的種子永遠長一樣
import { Vector3 } from 'three'
import type { Flower, FlowerKind } from './contract'

export function rng(seed: number) { let a = seed >>> 0; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 } }
/** 家：老橡樹在原點，樹幹半徑 46→34，洞口面向 -z */
export const HOME = { trunk: 46, hole: new Vector3(0, 120, -38), out: new Vector3(0, 120, -62) }
/** 新家：遠方另一棵老樹，洞口朝家（+z） */
export const NEWHOME = { p: new Vector3(120, 0, -2750), trunk: 52, hole: new Vector3(120, 150, -2702), out: new Vector3(120, 150, -2670) }
/** 分蜂時先停的樹枝：從家的樹往右前伸出去，枝下掛點 */
export const BRANCH = { from: new Vector3(30, 210, -20), to: new Vector3(330, 236, -400), hang: new Vector3(268, 205, -326) }
export const groundY = (x: number, z: number) => {
  const d = Math.hypot(x, z), far = Math.min(1, d / 700)
  const h = 14 * Math.sin(x * 0.0041 + 1.3) * Math.cos(z * 0.0035) + 7 * Math.sin(x * 0.011 + z * 0.0083) + 2.2 * Math.sin(x * 0.037 - z * 0.029) + 26 * Math.sin((x - z) * 0.0011 + 0.6)
  const root = 16 * Math.exp(-Math.max(0, d - 40) / 26)
  return h * (0.25 + 0.75 * far) - 6 + root
}
export interface Patch { id: number; kind: FlowerKind; x: number; z: number; r: number; n: number }
export const PATCHES: Patch[] = [
  { id: 0, kind: 'daisy', x: 70, z: -330, r: 95, n: 12 },
  { id: 1, kind: 'foxglove', x: -430, z: -900, r: 150, n: 6 }, // 6 座塔，每座取 4 個鐘可採
  { id: 2, kind: 'poppy', x: -330, z: -760, r: 150, n: 14 },
  { id: 3, kind: 'sunflower', x: 620, z: -1150, r: 240, n: 8 },
]
const H: Record<FlowerKind, [number, number]> = { daisy: [34, 52], poppy: [48, 70], foxglove: [120, 160], sunflower: [130, 185] }
const R: Record<FlowerKind, number> = { daisy: 3.6, poppy: 5, foxglove: 1.9, sunflower: 17 }
/** 一片花田。每日花田用別的 patch 與種子呼叫 */
export function plant(pt: Patch, seed = 7, first = 0): Flower[] {
  const rnd = rng(seed * 977 + pt.id * 131 + 5), out: Flower[] = [], spots: [number, number][] = [], gap = pt.kind === 'sunflower' ? 62 : pt.kind === 'foxglove' ? 58 : 22
  for (let tries = 0; spots.length < pt.n && tries < 900; tries++) { const a = rnd() * 6.2832, d = Math.sqrt(rnd()) * pt.r, x = pt.x + Math.cos(a) * d, z = pt.z + Math.sin(a) * d; if (spots.every(([u, v]) => Math.hypot(u - x, v - z) > gap)) spots.push([x, z]) }
  for (const [x, z] of spots) {
    const [lo, hi] = H[pt.kind], h = lo + rnd() * (hi - lo), y = groundY(x, z), toHome = Math.atan2(-x, -z)
    if (pt.kind === 'foxglove') { // 鐘繞著塔、偏向來的方向，口朝外略往下
      for (let i = 0; i < 4; i++) { const a = toHome + (i - 1.5) * 0.62 + (rnd() - 0.5) * 0.2, up = h * (0.5 + i * 0.085), n = new Vector3(Math.sin(a), -0.32, Math.cos(a)).normalize(); out.push({ id: first + out.length, kind: pt.kind, p: new Vector3(x, y + up, z).addScaledVector(n, 6.2), n, r: R.foxglove, h: up, seed: rnd(), patch: pt.id, nectar: 1 }) }
      continue
    }
    const tilt = pt.kind === 'sunflower' ? 0.95 : 0.16 + rnd() * 0.22, a = pt.kind === 'sunflower' ? toHome + (rnd() - 0.5) * 0.5 : toHome + (rnd() - 0.5) * 1.6
    out.push({ id: first + out.length, kind: pt.kind, p: new Vector3(x, y + h, z), n: new Vector3(Math.sin(a) * Math.sin(tilt), Math.cos(tilt), Math.cos(a) * Math.sin(tilt)), r: R[pt.kind] * (0.88 + rnd() * 0.24), h, seed: rnd(), patch: pt.id, nectar: 1 })
  }
  return out
}
export const allFlowers = () => { const L: Flower[] = []; for (const p of PATCHES) L.push(...plant(p, 7, L.length)); return L }
export const bearing = (x: number, z: number) => Math.atan2(x, -z)

// Extra rest stops use negative IDs. They never enter the nectar/quest list.
export const perches:Flower[]=PATCHES.flatMap((patch,j)=>[0,1].map(side=>{
  const x=patch.x+(side?19:-17),z=patch.z+patch.r*.72+(side?6:0),h=side?49:41
  return {id:-1-j*2-side,kind:'daisy' as const,p:new Vector3(x,groundY(x,z)+h,z),
    n:new Vector3(0,1,0),r:side?2.14:2.56,h,seed:side,patch:-1,nectar:0}
}))
