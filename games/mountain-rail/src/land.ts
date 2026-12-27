/** 地面的純計算：遮蔽、水田、房址、地圖底圖。在背景執行緒跑，畫面不會卡。 */
import { FS, CS, type HF } from './heightfield.ts'
import { STATIONS, PATHS, type Path } from './route.ts'
import { clamp, lerp, noise, rng, ss } from './util.ts'
/** 樹冠密度（給地形遮蔽用） */
const canopy = (hf: HF, x: number, z: number) => { const y = hf.height(x, z), d = hf.trackDist(x, z); return ss(16, 34, y) * (1 - ss(200, 224, y)) * (.55 + .45 * ss(9, 24, d)) + ss(200, 224, y) * .15 }
/** 法線、遮蔽、路基碎石：先算好再建地形，可以切成小段跑 */
export function* prep(hf: HF) {
  const o: Uint8Array[] = []; for (const [a, w, h, sp, x0, z0, fine] of [[hf.f, hf.nx, hf.nz, FS, hf.bx0, hf.bz0, true], [hf.c, hf.cnx, hf.cnz, CS, hf.cx0, hf.cz0, false]] as [Float32Array, number, number, number, number, number, boolean][]) {
    const d = new Uint8Array(w * h * 4)
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
      if (!i && !(j & 3)) yield; const p = j * w + i, L = a[p - (i > 0 ? 1 : 0)], R = a[p + (i < w - 1 ? 1 : 0)], U = a[p - (j > 0 ? w : 0)], D = a[p + (j < h - 1 ? w : 0)]
      const nx = (L - R) / (2 * sp), nz = (U - D) / (2 * sp), k = 1 / Math.sqrt(nx * nx + nz * nz + 1), q = p * 4, td = fine ? hf.dist[p] : 999
      d[q] = 127.5 + 127.5 * nx * k; d[q + 1] = 127.5 + 127.5 * nz * k
      const cav = clamp((L + R + U + D - 4 * a[p]) / (sp * 1.2), -1, 1)
      d[q + 2] = 255 * clamp(1 - canopy(hf, x0 + i * sp, z0 + j * sp) * .62 - cav * .22 - .1, .1, 1)           // 遮蔽
      d[q + 3] = 255 * ss(5.6, 3, td + 1.2 * noise((x0 + i * sp) / 6, (z0 + j * sp) / 6))               // 路基碎石
    }
    o.push(d)
  } return o
}
/* ───── 水田 ───── */
export const PW = 22, PH = 12, NU = 176, NV = 200
export const U0 = -1920, V0 = -2100, PC = Math.cos(.31), PS = Math.sin(.31)
export const paddyXZ = (u: number, v: number): [number, number] => { u += U0; v += V0; return [u * PC - v * PS, u * PS + v * PC] }
/** 每一格田的種類 */
export function paddyGrid(hf: HF, avoid: { x: number, z: number }[]) {
  const d = new Uint8Array(NU * NV)
  const q = rng(77), near = STATIONS.filter(s => s.path === 0).map(s => PATHS[0].pos((s.a + s.b) / 2, { x: 0, y: 0, z: 0 }))
  for (let j = 0; j < NV; j++) for (let i = 0; i < NU; i++) {
    const r = q(), t = q(), [cx, cz] = paddyXZ((i + .5) * PW, (j + .5) * PH); if (-cz > 1720 || -cz < -260) continue; if (noise(cx / 105 + 7, cz / 105) > .14 || noise(cx / 60 - 3, cz / 60 + 8) > .19 || noise(cx / 170 + 3, cz / 150 - 9) < -.3 || r > .9) continue
    let lo = 1e9, hi = -1e9, dd = 1e9; for (const a of [0, .5, 1]) for (const b of [0, .5, 1]) { const [x, z] = paddyXZ((i + a) * PW, (j + b) * PH), h = hf.height(x, z); lo = Math.min(lo, h); hi = Math.max(hi, h); dd = Math.min(dd, hf.trackDist(x, z)) }
    if (hi > 23 || hi - lo > 1.15 || dd < 6.8 || avoid.some(p => Math.hypot(p.x - cx, p.z - cz) < 22) || near.some(p => Math.hypot(p.x - cx, p.z - cz) < 58)) continue
    const g = noise(cx / 210 + 40, cz / 210) + (t - .5) * .7; d[j * NU + i] = g > .22 ? 2 : g > -.12 ? 1 : g > -.3 ? 3 : 4
  }
  return d
}
/* ───── 房址 ───── */
const side = (p: Path, s: number, off: number): [number, number] => { const q = p.pos(s, { x: 0, y: 0, z: 0 }), t = p.at(p.th, s); return [q.x + Math.cos(t) * off, q.z + Math.sin(t) * off] }
export type Site = { st: number, x: number, z: number, y: number, lo: number, ry: number, s: number, off: number }
/** 既有農舍（里程、偏移），新房不要疊上去 */
const OLD: [number, number][] = [[250, 30], [330, -34], [520, 28], [900, -30], [940, 34], [1130, 36], [1420, -38], [60, -30]]
export function townSites(hf: HF): Site[] {
  const o: Site[] = [], old = OLD.map(([s, d]) => { return side(PATHS[0], s, d) })
  STATIONS.forEach((st, i) => {
    const p = PATHS[st.path], mid = (st.a + st.b) / 2, c: (Site & { w: number })[] = [], q = rng(500 + i)
    for (let s = Math.max(12, st.a - 95); s < Math.min(p.len - 10, st.b + 95); s += 6) for (const off of [17, 24, 31, 39, 48, -17, -24, -31, -39, -48]) {
      const [x, z] = side(p, s, off), th = p.at(p.th, s); if (hf.trackDist(x, z) < 12.5 || (i < 2 && Math.abs(s - 396) < 16)) continue; let lo = 1e9, hi = -1e9; for (const [a, b] of [[0, 0], [4.4, 3.4], [-4.4, 3.4], [4.4, -3.4], [-4.4, -3.4]]) { const h = hf.height(x + a, z + b); lo = Math.min(lo, h); hi = Math.max(hi, h) }
      if (hi - lo > 2.9 || old.some(k => Math.hypot(k[0] - x, k[1] - z) < 15)) continue; c.push({ st: i, x, z, y: Math.max(hi - .12, lo + .25), lo, ry: -th + (off > 0 ? -1 : 1) * Math.PI / 2 + (q() - .5) * .22, s, off, w: Math.abs(s - mid) * .55 + Math.abs(off) * 1.1 + (hi - lo) * 9 + (Math.sign(off) === st.side ? 0 : 14) + q() * 12 })
    }
    c.sort((a, b) => a.w - b.w); const got: Site[] = []; for (const k of c) if (got.length < 10 && !got.some(g => Math.hypot(g.x - k.x, g.z - k.z) < 12.5)) got.push(k); o.push(...got)
  }); return o
}
/* ───── 地圖底圖 ───── */
export const MU0 = -300, MV0 = -420, UW = 5320, VW = 2400, MP = 4, BW = UW / MP, BH = VW / MP
/** 高度上色、山影、等高線 */
export function* relief(H0: HF) {
  const d = new Uint8ClampedArray(BW * BH * 4), h = new Float32Array((BW + 1) * (BH + 1)); for (let j = 0; j <= BH; j++, yield) for (let i = 0; i <= BW; i++) h[j * (BW + 1) + i] = H0.height(MV0 + j * MP, -(MU0 + i * MP))
  // 遠山的格子是 24 公尺一格，畫成地圖會看到方塊：先抹順，再補一點細紋
  const w = BW + 1, n = BH + 1, tmp = new Float32Array(Math.max(w, n)), blur = (o: number, st: number, m: number, R: number) => { let s = 0; for (let i = 0; i < m; i++) tmp[i] = h[o + i * st]; for (let i = -R; i <= R; i++) s += tmp[clamp(i, 0, m - 1)]; for (let i = 0; i < m; i++) { h[o + i * st] = s / (2 * R + 1); s += tmp[Math.min(m - 1, i + R + 1)] - tmp[Math.max(0, i - R)] } }
  for (const R of [4, 3]) { for (let j = 0; j < n; j++) blur(j * w, 1, w, R); for (let i = 0; i < w; i++) blur(i, w, n, R) } yield; for (let j = 0; j < n; j++, yield) for (let i = 0; i < w; i++) { const o = j * w + i, y = h[o]; if (y > 24) h[o] = y + (noise(i / 9, j / 9) + .5 * noise(i / 3.7, j / 3.7)) * Math.min(5.5, (y - 24) * .05) }
  const K: [number, number, number, number][] = [[0, 196, 205, 146], [16, 176, 194, 132], [45, 138, 170, 112], [110, 108, 146, 102], [185, 126, 148, 104], [235, 176, 172, 132], [262, 200, 202, 190], [296, 216, 222, 228], [345, 224, 230, 238], [520, 228, 234, 242]]
  for (let j = 0; j < BH; j++, yield) for (let i = 0; i < BW; i++) { const o = j * (BW + 1) + i, y = h[o], dx = (h[o + 1] - y) / MP, dy = (h[o + BW + 1] - y) / MP; let k = 0; while (k < K.length - 2 && y > K[k + 1][0]) k++; const a = K[k], b = K[k + 1], t = clamp((y - a[0]) / (b[0] - a[0])), n = 1 / Math.sqrt(1 + dx * dx + dy * dy), L = clamp((dx * .55 + dy * .5 + .72) * n / .72, .34, y > 260 ? 1.1 : 1.32), gr = .97 + .06 * (((i * 73 + j * 151 + ((i * j) % 17) * 31) % 97) / 97); let m = L * gr; const l0 = Math.floor(y / 20), cut = l0 !== Math.floor(h[o + 1] / 20) || l0 !== Math.floor(h[o + BW + 1] / 20); if (cut) m *= Math.max(l0, Math.floor(h[o + 1] / 20), Math.floor(h[o + BW + 1] / 20)) % 5 === 0 ? .74 : .88; const q = (j * BW + i) * 4; for (let e = 0; e < 3; e++) d[q + e] = lerp(a[e + 1], b[e + 1], t) * m; d[q + 3] = 255 }
  return d
}
