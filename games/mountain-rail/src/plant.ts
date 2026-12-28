/** 沿線的樹、草、茶園、檳榔：只算種在哪裡，外形在 veg.ts */
import type { HF } from './heightfield.ts'
import { PW, PH, NU, NV, U0, V0, PC, PS, paddyXZ } from './land.ts'
import { STATIONS, PATHS } from './route.ts'
import { lerp, noise, rng, ss } from './util.ts'
import { CLEARING } from './snowline.ts'
export type Bag = { d: Float32Array, key: Int32Array, at: Int32Array }
export type Planted = { t: Bag, u: Bag }
/** 樹種的順序要和 veg.ts 的 SPECS 一樣 */
export const NAMES = ['palm', 'bamboo', 'banana', 'broad', 'cedar', 'cypY', 'giant', 'tfern', 'fir', 'snag']
type Inst = { x: number, y: number, z: number, s: number, r: number, k: number, c: number }
const bag = () => new Map<number, number[]>()
const add = (m: Map<number, number[]>, i: Inst) => { const k = (Math.floor(i.x / 64) + 500) * 2000 + Math.floor(i.z / 64) + 1000; let a = m.get(k); if (!a) m.set(k, a = []); a.push(i.x, i.y, i.z, i.s, i.r, i.k, i.c) }
const pack = (m: Map<number, number[]>): Bag => { let n = 0; for (const a of m.values()) n += a.length; const d = new Float32Array(n), key = new Int32Array(m.size), at = new Int32Array(m.size + 1); let o = 0, i = 0; for (const [k, a] of m) { d.set(a, o); o += a.length; key[i++] = k; at[i] = o / 7 } return { d, key, at } }
/** 這裡是哪種田、離田埂多遠、第幾行 */
export const field = (d: Uint8Array) => (x: number, z: number) => { const u = x * PC + z * PS - U0, v = -x * PS + z * PC - V0, i = Math.floor(u / PW), j = Math.floor(v / PH); if (i < 0 || j < 0 || i >= NU || j >= NV) return { t: 0, e: 0, v: 0 }; const a = u - i * PW, b = v - j * PH; return { t: d[j * NU + i], e: Math.min(a, PW - a, b, PH - b), v: b } }
/** 種在田埂上的檳榔樹 */
function* palms(d: Uint8Array): Generator<[number, number]> { const q = rng(78); for (let j = 0; j < NV; j++) for (let i = 0; i < NU; i++) { if (q() > .2 || !d[j * NU + i]) continue; for (let k = 1; k < 9; k++) { if (q() < .16) continue; yield paddyXZ((i + k / 9) * PW, j * PH + (q() - .5) * .4) } } }
/** 種樹：量大，在背景執行緒跑 */
export function plant(hf: HF, avoid: { x: number, z: number }[], pad: Uint8Array): Planted {
  const cells = bag(), ucells = bag(), paddyAt = field(pad), q = rng(99), id = (n: string) => NAMES.indexOf(n)
  const nearSt = (x: number, z: number) => STATIONS.some(s => { const p = PATHS[s.path], m = (s.a + s.b) / 2; return Math.hypot(p.x[m | 0] - x, p.z[m | 0] - z) < 62 && hf.trackDist(x, z) < 25 })
  const home = (x: number, z: number, r2: number) => avoid.some(s => (s.x - x) ** 2 + (s.z - z) ** 2 < r2)
  const open = (x: number, z: number) => CLEARING.some(([a, b, r]) => (a - x) ** 2 + (b - z) ** 2 < r * r)
  const tryTree = (x: number, z: number, far: boolean) => {
    const d = hf.trackDist(x, z); if (d < 7.5 || (z < -2300 && d < 26 && open(x, z))) return; const y = hf.height(x, z), sl = hf.slope(x, z), n = -z; if (sl > 1.25) return
    const hz = y + 14 * noise(x / 90, z / 90), R = q(); let k = '', s = .8 + q() * .45, dens = 1
    if (nearSt(x, z) || home(x, z, 64)) return
    if (y < 26 && n < 1750) { const f = paddyAt(x, z); if (f.t && (f.e > .5 || q() > .12)) return }
    if (y < 24 && n < 1750) {                                      // 平地：檳榔園、竹林、香蕉、雜木，中間留田
      const zone = noise(x / 105 + 7, z / 105), z2 = noise(x / 60 - 3, z / 60 + 8)
      if (zone > .16) { k = R < .86 ? 'palm' : R < .93 ? 'banana' : 'broad'; dens = .85 } else if (z2 > .2) { k = R < .75 ? 'bamboo' : 'broad'; dens = .55 } else { k = R < .5 ? 'broad' : R < .75 ? 'banana' : 'bamboo'; dens = d < 26 ? .16 : .1 }
      if (k === 'palm') s = .67 + q() * .68
    } else if (hz < 44) { k = R < .4 ? 'bamboo' : R < .72 ? 'broad' : R < .84 ? 'tfern' : 'cedar'; dens = .8; if (n < 2150 && noise(x / 120, z / 120 + 20) > .12) return /* 茶園 */ }
    else if (hz < 128) { k = R < .8 ? 'cedar' : R < .89 ? 'broad' : 'tfern'; s = .8 + q() * .42; if (k === 'tfern') s = .7 + q() * .5 }
    else if (hz < 206) { const big = noise(x / 34 + 50, z / 34) > .12; k = R < (big ? .13 : .035) ? 'giant' : R < .52 ? 'cypY' : R < .78 ? 'cedar' : R < .9 ? 'broad' : 'tfern'; if (k === 'giant') { if (d < 11) return; s = .72 + q() * .5 } dens = .86 }
    else { const m = ss(206, 232, hz); k = R < .72 ? 'fir' : R < .86 ? 'snag' : 'cypY'; dens = lerp(.6, noise(x / 60, z / 60) > .18 ? .34 : .035, m); s = .55 + q() * .6 }
    if (q() > dens) return; if (d < 9.5 && (k === 'broad' || k === 'bamboo')) return
    add(cells, { x, y: y - .1 - sl * .35, z, s, r: q() * 6.283, k: id(k), c: q() })
  }
  const X0 = hf.bx0 + 20, X1 = hf.bx0 + (hf.nx - 1) * 3 - 20, Z0 = hf.bz0 + 20, Z1 = hf.bz0 + (hf.nz - 1) * 3 - 20
  for (let z = Z0; z < Z1; z += 6.4) for (let x = X0; x < X1; x += 6.4) { const jx = x + (q() - .5) * 6.2, jz = z + (q() - .5) * 6.2, d = hf.trackDist(jx, jz); if (d < 52) tryTree(jx, jz, false) }
  for (let z = Z0; z < Z1; z += 13) for (let x = X0; x < X1; x += 13) { const jx = x + (q() - .5) * 13, jz = z + (q() - .5) * 13, d = hf.trackDist(jx, jz); if (d >= 52) tryTree(jx, jz, true) }
  // 林下與草叢
  for (let z = Z0; z < Z1; z += 2.1) for (let x = X0; x < X1; x += 2.1) {
    const jx = x + (q() - .5) * 2.4, jz = z + (q() - .5) * 2.4, d = hf.trackDist(jx, jz); if (d > 34 || d < 3.7) continue; const y = hf.height(jx, jz), sl = hf.slope(jx, jz); if (sl > 2.6 || (sl > 1.2 && q() < .35)) continue
    if (y < 26 && -jz < 1750) { const f = paddyAt(jx, jz); if (f.t && f.e > .4) { if (f.t !== 1) continue; const r = f.v % 1.26 - .63; if (Math.abs(r) > .45) continue; add(ucells, { x: jx, y: y - .04, z: jz, s: .42 + q() * .12, r: q() * 6.28, k: 1, c: .8 }); continue } }
    const hz = y + 10 * noise(jx / 60, jz / 60), n = -jz, cl = noise(jx / 7, jz / 7); let k = -1, s = .7 + q() * .6
    const tea = hz > 13 && n > 1700 && n < 2150 && noise(jx / 120, jz / 120 + 20) > .12
    if (nearSt(jx, jz) && d < 15) { if (q() > .04) continue; k = 0; s *= .5 }
    else if (tea) { continue }
    else if (hz < 26 && n < 1750) { if (cl < -.05 || q() > .7) continue; k = q() < .82 ? 1 : 0; s *= .48 + cl * .61 } else if (hz < 205) { if (cl < -.2 || q() > .72) continue; k = q() < .84 ? 0 : 1; s *= .72 } else { if (cl < -.25) continue; k = q() < .86 ? 1 : 3; s *= k === 3 ? 1 : .55 + .3 * ss(-.2, .6, cl) }
    if (d < 5.2) s *= .6; if (y > 262 && jz < -3650 && noise(jx * .31, jz * .31) > -.18) continue /* 高山上多半埋在雪裡 */
    const r=q()*6.283, c=q()
    if(k===0 && hz>=26) {
      if(cl<.025) continue
      s*=1.05+cl*.55
      const x=jx+.84*Math.cos(r),z=jz+.84*Math.sin(r)
      if(c<.62 && d>5 && sl<.85) add(ucells,{x,y:hf.height(x,z)-.04,z,s:s*.73,r:r+1.7,k,c:1-c})
    }
    add(ucells, { x: jx, y: y - .02, z: jz, s, r, k, c })
  }
  for (const [x, z] of palms(pad)) { if (hf.trackDist(x, z) > 9.5) add(cells, { x, y: hf.height(x, z) - .1, z, s: .78 + q() * .3, r: q() * 6.283, k: id('palm'), c: q() }) }
  // 茶園：沿等高線成行
  for (let z = -2150; z < -1700; z += 1.05) for (let x = X0; x < 900; x += .9) { const d = hf.trackDist(x, z); if (d > 40 || d < 7) continue; const y = hf.height(x, z), hz = y + 10 * noise(x / 60, z / 60); if (!(hz > 13 && noise(x / 120, z / 120 + 20) > .14)) continue; const row = (y * 1.35 + x * .12 + z * .12) % 1; if (Math.abs(row - .5) > .2 || q() > .8) continue; add(ucells, { x: x + (q() - .5) * .3, y: y - .05, z: z + (q() - .5) * .3, s: .8 + q() * .25, r: q() * 6.28, k: 2, c: q() }) }
  return { t: pack(cells), u: pack(ucells) }
}
