// 首頁看到的是自己的基地：蓋了什麼就看到什麼。鏡頭自己找一個角度，讓每一棟都露出來，太空人和車子停在前面。
import { Vector3 } from '@babylonjs/core/Maths/math.vector'
import type { Game } from './game'
import { INFO } from '../base/modules'
export interface HomeView { p: Vector3; l: Vector3; r: Vector3; hero: [number, number, number]; rover: [number, number, number] }
const FOV = .74
type Spot = [number, number]
/** 依序試每個位置，要離所有東西 r 公尺以上、也沒被前面的東西擋住；都不行就給最寬的那個 */
export function stand(spots: Spot[], block: [number, number, number][], r: number, eye: Spot): { at: Spot; ok: boolean } {
  let best = spots[0], room = -1e9
  for (const p of spots) {
    const d = Math.hypot(p[0] - eye[0], p[1] - eye[1]); let m = 1e9; for (const [x, z, q] of block) m = Math.min(m, Math.hypot(x - p[0], z - p[1]) - q - r)
    const hid = block.some(([x, z, q]) => { const e = Math.hypot(x - eye[0], z - eye[1]); if (e > d) return false; const c = ((x - eye[0]) * (p[0] - eye[0]) + (z - eye[1]) * (p[1] - eye[1])) / (e * d); return Math.acos(Math.min(1, c)) < Math.atan2(q * .8, e) }); if (hid) m = Math.min(m, 0) - 2
    if (m > 0) return { at: p, ok: true }; if (m > room) { room = m; best = p }
  }
  return { at: best, ok: false }
}
export function homeView(g: Game): HomeView | null {
  const L = g.S.sim.mods.filter(m => Math.hypot(m.x, m.z) < 45); if (L.length < 3) return null; const T = g.w.terrain, sun = g.w.atmo.sun, asp = innerWidth / Math.max(1, innerHeight), tan = Math.tan(FOV / 2) * asp
  const lo = [1e9, 1e9], hi = [-1e9, -1e9]; for (const m of L) { const r = INFO[m.kind].r; lo[0] = Math.min(lo[0], m.x - r); lo[1] = Math.min(lo[1], m.z - r); hi[0] = Math.max(hi[0], m.x + r); hi[1] = Math.max(hi[1], m.z + r) }
  const cx = (lo[0] + hi[0]) / 2, cz = (lo[1] + hi[1]) / 2; let best: HomeView | null = null, bs = -1e9
  for (let i = 0; i < 28; i++) for (const el of [.17, .25]) {
    // 從這個方向看，剛好把所有東西放進畫面右邊三分之二
    const a = i / 28 * Math.PI * 2, fx = Math.sin(a), fz = Math.cos(a), rx = fz, rz = -fx; let D = 12; for (const m of L) { const r = INFO[m.kind].r, x = (m.x - cx) * rx + (m.z - cz) * rz, z = (m.x - cx) * fx + (m.z - cz) * fz; D = Math.max(D, (x + r) / (tan * .84) - z, (-x + r) / (tan * (m.kind === 'tower' ? .92 : .60)) - z) }   /* 通訊塔很高，站到標題上面也看得到 */ D = Math.min(D, 44)
    const ex = cx - fx * D, ez = cz - fz * D, y = T.surface(ex, ez) + 1.4 + D * el; if (Math.abs(ez - 25) < 5) continue; let s = -D * .05
    const seen: [number, number][] = []; for (const m of [...L].sort((p, q) => Math.hypot(p.x - ex, p.z - ez) - Math.hypot(q.x - ex, q.z - ez))) { const d = Math.hypot(m.x - ex, m.z - ez), u = ((m.x - ex) * rx + (m.z - ez) * rz) / d, w = INFO[m.kind].r * .8 / d; let vis = 1; for (const [v, k] of seen) vis -= Math.max(0, Math.min(u + w, v + k) - Math.max(u - w, v - k)) / (2 * w) * .8; s += Math.max(0, vis) * (m.kind === 'greenhouse' || m.kind === 'dome' ? 1.6 : 1); seen.push([u, w]) }
    for (let k = 1; k < 8; k++) { const q = k / 8; if (T.height(ex + (cx - ex) * q, ez + (cz - ez) * q) > y + (T.height(cx, cz) + 1.5 - y) * q) s -= 1.2 }
    s += -(sun.x * fx + sun.z * fz) * .9 + fz * .5; if (s <= bs) continue
    // 主角站在標題右邊，車停在右前方；那裡已經蓋了東西就換旁邊的空地
    const at = (d: number, o: number): Spot => [ex + fx * d + rx * o * d * tan, ez + fz * d + rz * o * d * tan], sh = D * tan * .16, ty = T.height(cx, cz) + 1.2, h = y - T.surface(ex + fx * 9, ez + fz * 9), dn = Math.atan2(y - ty, D); const eye: Spot = [ex, ez], block = L.map((m): [number, number, number] => [m.x, m.z, INFO[m.kind].r]); if (L.some(m => m.kind === 'hab')) block.push([0, -5.6, 1.9])   /* 艙門的階梯 */
    const grid = (d: number, K: number[], O: number[]) => K.flatMap(k => O.map(o => at(d * k, o))), H = stand(grid(h / Math.tan(dn + .29), [1, 1.12, 1.25, .93, 1.4], [.05, .15, .25, -.02, .36, .48]), block, .7, eye)
    const R = stand(grid(h / Math.tan(dn + .21), [1, 1.15, .9, 1.3, 1.5], [.56, .68, .46, .8, .36]), [...block, [H.at[0], H.at[1], .8]], 2.4, eye); s -= (H.ok ? 0 : 4) + (R.ok ? 0 : 2); if (s <= bs) continue; bs = s
    best = { p: new Vector3(ex, y, ez), l: new Vector3(cx - rx * sh, ty, cz - rz * sh), r: new Vector3(rx, 0, rz), hero: [...H.at, a + Math.PI - .5], rover: [...R.at, a + 2.2] }
  }
  return best
}
