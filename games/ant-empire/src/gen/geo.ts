// 由佈局參數算出模型的頂點：地面分塊、草葉、莖、石頭、落葉。只有計算、不碰顯示卡，放在背景執行緒跑
import * as THREE from 'three'
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js'
import { V, rng, clamp, lerp, noise2, smooth, hyp } from '../core/math'
import { HALF, groundH } from '../world/sdf'
import { L, MAP, mask, bladeW, leafW, type Stem, type Rock } from '../world/layout'
import { pack, type Geo, type Part } from './pack'

const CH = 230, CB = 461, chunkKey = (x: number, z: number, h: number) => `${Math.floor((x + HALF) / h)},${Math.floor((z + HALF) / h)}`
export class Buf {
  p: number[] = []; n: number[] = []; uv: number[] = []; c: number[] = []; ex: number[] = []; i: number[] = []; /** 中線兩端＋半徑：靠近鏡頭時往這裡收細 */ a: number[] = []; b: number[] = []
  geo(ex?: [string, number]) {
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3))
    if (this.uv.length) g.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2)); if (this.c.length) g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3))
    if (this.a.length) { g.setAttribute('aA', new THREE.Float32BufferAttribute(this.a, 3)); g.setAttribute('aB', new THREE.Float32BufferAttribute(this.b, 4)) } if (ex) g.setAttribute(ex[0], new THREE.Float32BufferAttribute(this.ex, ex[1])); g.setIndex(this.i); return g
  }
}
export const chunked = <T,>(list: T[], pos: (t: T) => THREE.Vector3, h = CH) => { const m = new Map<string, T[]>(); for (const t of list) { const p = pos(t), k = chunkKey(p.x, p.z, h); (m.get(k) ?? m.set(k, []).get(k)!).push(t) } return [...m.values()] }

// ---------- 地面 ----------
const AOS = 4, AON = (HALF * 2) / AOS + 1, ao = new Float32Array(AON * AON).fill(1)
function bakeAO() {
  ao.fill(1)
  const dab = (x: number, z: number, r: number, k: number) => {
    const R = r * 1.7; for (let j = Math.floor((z - R + HALF) / AOS); j <= (z + R + HALF) / AOS; j++) for (let i = Math.floor((x - R + HALF) / AOS); i <= (x + R + HALF) / AOS; i++) {
      if (i < 0 || j < 0 || i >= AON || j >= AON) continue; const d = hyp(i * AOS - HALF - x, j * AOS - HALF - z); ao[j * AON + i] *= 1 - k * (1 - smooth(r * 0.5, R, d)) }
  }
  for (const o of L.ao) dab(o.x, o.z, o.r, o.k)
  const seen = new Set<number>()
  for (const b of L.blades) if (!seen.has(b.group)) { seen.add(b.group); dab(b.pts[0].x, b.pts[0].z, 11, 0.62) }
  for (const r of L.rocks) dab(r.c.x, r.c.z, Math.max(r.sc.x, r.sc.z) * (r.kind === 'cap' ? 0.9 : 1), 0.5)
  for (const l of L.leaves) if (!l.green) { const m = l.pts[5]; dab(m.x, m.z, l.hw * 1.3, 0.6) }
  for (const s of L.stems) if (s.kind === 'bark') for (let i = 0; i < s.pts.length; i += 1) dab(s.pts[i].x, s.pts[i].z, s.r[i] * 1.6 + 1, 0.25)
}
const aoAt = (x: number, z: number) => { const i = clamp(Math.round((x + HALF) / AOS), 0, AON - 1), j = clamp(Math.round((z + HALF) / AOS), 0, AON - 1); return ao[j * AON + i] }
export const TILES = 6, TS = (HALF * 2) / TILES
/** 花盆是圓的：地面到盆壁裡面就收住 */
const EDGE = 434
function tile(tx: number, tz: number, seg: number, H = groundH) {
  const round = MAP.id === 'pot'
  const b = new Buf(), x0 = -HALF + tx * TS, z0 = -HALF + tz * TS, s = TS / seg, W = seg + 3, n = V()
  for (let j = -1; j <= seg + 1; j++) for (let i = -1; i <= seg + 1; i++) {
    const ci = clamp(i, 0, seg), cj = clamp(j, 0, seg), skirt = ci !== i || cj !== j, e = 1.6; let x = x0 + ci * s, z = z0 + cj * s; if (round) { const d = hyp(x, z); if (d > EDGE) { x *= EDGE / d; z *= EDGE / d } }
    n.set(H(x - e, z) - H(x + e, z), 2 * e, H(x, z - e) - H(x, z + e)).normalize()
    b.p.push(x, H(x, z) - (skirt ? 5 : 0), z); b.n.push(n.x, n.y, n.z); b.ex.push(mask.sand(x, z), mask.moss(x, z), aoAt(x, z) * (1 - 0.55 * smooth(10, 4, hyp(x, z))))
  }
  for (let j = 0; j < W - 1; j++) for (let i = 0; i < W - 1; i++) { const a = j * W + i; b.i.push(a, a + W, a + 1, a + 1, a + W, a + W + 1) }
  const g = b.geo(['aMask', 3]); g.computeBoundingSphere(); return g
}
/** 每塊地磚三級細度＋場外緩坡 */
export function groundGeo(): { tiles: Geo[][]; outer: Geo } {
  bakeAO(); const kit = MAP.id === 'kitchen', segs = kit ? [48, 10, 3] : [64, 26, 11], tiles: Geo[][] = []
  for (let j = 0; j < TILES; j++) for (let i = 0; i < TILES; i++) { const near = Math.abs(i - 2.5) < 1 && Math.abs(j - 2.5) < 1; tiles.push(segs.map((s, k) => pack(tile(i, j, kit && !near ? 3 : s, k ? mask.lod : groundH)))) }
  const b = new Buf(), A = 72, rs = MAP.id === 'pot' ? [EDGE - 2, EDGE - 1] : [HALF - 6, 560, 760, 1100]
  rs.forEach((r, k) => { for (let i = 0; i <= A; i++) { const a = (i / A) * 6.2832, c = Math.cos(a), s = Math.sin(a), q = Math.min(r, HALF / Math.max(Math.abs(c), Math.abs(s)) - 4); b.p.push(c * r, kit ? (k ? 0 : -0.1) : k === 0 ? groundH(c * r, s * r) - 1.5 : groundH(c * q, s * q) * (k < 2 ? 0.9 : 0.4) + k * 3, s * r); b.n.push(0, 1, 0); b.ex.push(0, kit ? 0 : 0.5, kit ? 1 : 0.75) } })
  for (let k = 0; k < rs.length - 1; k++) for (let i = 0; i < A; i++) { const a = k * (A + 1) + i; b.i.push(a, a + 1, a + A + 1, a + 1, a + A + 2, a + A + 1) }
  return { tiles, outer: pack(b.geo(['aMask', 3])) }
}

// ---------- 草葉 ----------
export function bladesGeo(list: typeof L.blades, skip = 1) {
  const b = new Buf(), t = V(), nn = V(), c = new THREE.Color()
  for (const s0 of list) {
    const s = skip > 1 ? { ...s0, pts: s0.pts.filter((_p, i) => i % skip === 0 || i === s0.pts.length - 1) } : s0
    const base = b.p.length / 3, N = s.pts.length - 1, r0 = s.pts[0], r1 = s.pts[N]; let len = 0
    for (let i = 0; i <= N; i++) {
      const p = s.pts[i]; t.copy(s.pts[Math.min(N, i + 1)]).sub(s.pts[Math.max(0, i - 1)]).normalize(); nn.crossVectors(s.side, t).normalize(); if (i) len += p.distanceTo(s.pts[i - 1])
      const w = bladeW(i / N) * s.w, fold = w * 0.24
      c.setHSL(lerp(0.27, 0.205, s.hue * 0.7), lerp(0.5, 0.42, s.hue), 0.52).lerp(new THREE.Color(0.86, 0.68, 0.38), s.dry * smooth(0.1, 0.9, i / N + s.dry * 0.4)).multiplyScalar(lerp(0.55, 1.25, smooth(0, 0.35, i / N)))
      for (const u of [-1, 0, 1]) { const q = p.clone().addScaledVector(s.side, u * w).addScaledVector(nn, u === 0 ? fold : 0); b.p.push(q.x, q.y, q.z); b.a.push(r0.x, r0.y, r0.z); b.b.push(r1.x, r1.y, r1.z, s.w * 0.6); const m = nn.clone().addScaledVector(s.side, u * 0.42).normalize(); b.n.push(m.x, m.y, m.z); b.uv.push(0.5 + u * 0.5, len / 26); b.c.push(c.r, c.g, c.b) }
      if (i < N) { const a = base + i * 3; for (const k of [0, 1]) b.i.push(a + k, a + k + 1, a + k + 3, a + k + 1, a + k + 4, a + k + 3) }
    }
  }
  return b.geo()
}
// ---------- 莖與枝 ----------
export function tube(b: Buf, s: Stem) {
  const N = s.pts.length - 1, sub = 3, R = s.kind === 'bark' ? (s.r[0] > 3 ? 14 : 7) : 9, cv = new THREE.CatmullRomCurve3(s.pts), rows = N * sub, twig = s.kind === 'bark', r0 = s.pts[0], r1 = s.pts[N], base = b.p.length / 3, t = V(), x = V(), z = V(), p = V(); let len = 0; const last = V()
  for (let i = 0; i <= rows + 1; i++) {
    const u = Math.min(1, i / rows), k = Math.min(N - 1, Math.floor(u * N)), rr = i > rows ? 0.02 : lerp(s.r[k], s.r[k + 1], u * N - k)
    // 與 SDF 的折線一致：弧上取點用折線參數
    p.copy(cv.getPoint(u)); cv.getTangent(u, t); if (i) len += p.distanceTo(last); last.copy(p)
    if (Math.abs(t.y) > 0.9) x.set(1, 0, 0); else x.set(0, 1, 0); x.addScaledVector(t, -x.dot(t)).normalize(); z.crossVectors(t, x)
    for (let j = 0; j <= R; j++) {
      const a = (j / R) * 6.2832, d = s.kind === 'bark' ? 1 + noise2(Math.cos(a) * 1.6 + s.seed, len * 0.05 + Math.sin(a) * 1.6) * 0.1 : 1 + Math.cos(a * 5) * 0.05, n = x.clone().multiplyScalar(Math.cos(a)).addScaledVector(z, Math.sin(a))
      b.p.push(p.x + n.x * rr * d, p.y + n.y * rr * d, p.z + n.z * rr * d); const A = twig ? r0 : p, B = twig ? r1 : p; b.a.push(A.x, A.y, A.z); b.b.push(B.x, B.y, B.z, s.r[0]); if (i > rows) n.lerp(t, 0.8).normalize(); b.n.push(n.x, n.y, n.z)
      const sc = Math.max(1, Math.round((6.28 * s.r[0]) / 26)); b.uv.push((j / R) * sc, len / 26); const g = s.group === -1 ? [0.82, 0.68, 0.52] : [lerp(0.42, 0.24, u), lerp(0.2, 0.42, u), lerp(0.13, 0.1, u)]; b.c.push(g[0], g[1], g[2])
    }
    if (i <= rows) for (let j = 0; j < R; j++) { const a = base + i * (R + 1) + j; b.i.push(a, a + 1, a + R + 1, a + 1, a + R + 2, a + R + 1) }
  }
}
// ---------- 石頭與菇傘 ----------
const ico = new Map<number, THREE.BufferGeometry>()
export function sphere(d: number) { if (!ico.has(d)) { let g: THREE.BufferGeometry = new THREE.IcosahedronGeometry(1, d); g.deleteAttribute('uv'); g.deleteAttribute('normal'); g = mergeVertices(g, 1e-4); ico.set(d, g) } return ico.get(d)! }
export function rockGeo(r: Rock, far = false) {
  const big = Math.max(r.sc.x, r.sc.z), g = sphere(r.kind === 'cap' ? (far ? 7 : 12) : big > 40 ? (far ? 11 : 17) : big > 12 ? (far ? 6 : 10) : far ? 3 : 6).clone(), p = g.attributes.position as THREE.BufferAttribute, v = V(), n = p.count, uv = new Float32Array(n * 2), c = new Float32Array(n * 3), m = new Float32Array(n)
  for (let i = 0; i < n; i++) {
    v.fromBufferAttribute(p, i).normalize(); uv[i * 2] = Math.atan2(v.x, v.z) / 6.2832; uv[i * 2 + 1] = v.y < 0 ? -1 : 1 - v.y
    let k = r.R(v.x, v.y, v.z); if (r.kind === 'rock') k *= 1 + 0.012 * noise2(v.x * 9 + big, v.y * 9 + v.z * 5) + 0.006 * noise2(v.x * 23, v.z * 23 + v.y * 11)
    v.multiplyScalar(k).multiply(r.sc).applyQuaternion(r.q).add(r.c); p.setXYZ(i, v.x, v.y, v.z); c[i * 3] = r.tint.r; c[i * 3 + 1] = r.tint.g; c[i * 3 + 2] = r.tint.b; m[i] = r.moss
  }
  g.setAttribute('color', new THREE.BufferAttribute(c, 3)); if (r.kind === 'cap') g.setAttribute('aUv', new THREE.BufferAttribute(uv, 2)); else g.setAttribute('aMoss', new THREE.BufferAttribute(m, 1))
  g.computeVertexNormals(); return g
}
// ---------- 葉片 ----------
export function leafGeo(list: typeof L.leaves, dry: boolean, far = false) {
  const b = new Buf(), c = new THREE.Color(), A = V(), t = V(), n = V()
  for (const l of list) {
    const rows = far ? 7 : dry ? 18 : 14, cols = far ? 4 : dry ? 8 : 6, cv = new THREE.CatmullRomCurve3(l.pts), base = b.p.length / 3
    if (dry) c.setHSL(0.07 + l.hue * 0.03, 0.12, 0.72 + l.hue * 0.22); else c.setHSL(0.255 - l.hue * 0.03, 0.62, 0.17 + l.hue * 0.05)
    for (let i = 0; i <= rows; i++) {
      const u = i / rows, k = Math.min(l.side.length - 1, Math.round(u * (l.side.length - 1))), s = l.side[k], w = dry ? l.hw : leafW(clamp(u, 0.004, 0.996)) * l.hw; cv.getPoint(u, A); cv.getTangent(u, t)
      for (let j = 0; j <= cols; j++) {
        const q = (j / cols) * 2 - 1, x = q * w, cr = dry ? noise2(u * 6 + l.hue * 30, q * 3) * 0.7 * Math.abs(q) : 0
        b.p.push(A.x + s.x * x * Math.cos(l.tilt), A.y + Math.abs(x) * Math.sin(l.tilt) + cr, A.z + s.z * x * Math.cos(l.tilt))
        n.crossVectors(s, t).normalize(); if (n.y < 0) n.negate(); n.addScaledVector(s, -Math.sign(q) * Math.min(1, Math.abs(q) * 4) * Math.sin(l.tilt)).normalize(); b.n.push(n.x, n.y, n.z); b.uv.push(j / cols, u); b.ex.push(q, u); b.c.push(c.r, c.g, c.b)
        if (i < rows && j < cols) { const a = base + i * (cols + 1) + j; b.i.push(a, a + cols + 1, a + 1, a + 1, a + cols + 1, a + cols + 2) }
      }
    }
  }
  // 三角形朝向與法線一致
  const g = b.geo(['aUv', 2]), P = g.attributes.position, NN = g.attributes.normal, I = b.i, e1 = V(), e2 = V(), a = V()
  for (let k = 0; k < I.length; k += 3) { a.fromBufferAttribute(P, I[k]); e1.fromBufferAttribute(P, I[k + 1]).sub(a); e2.fromBufferAttribute(P, I[k + 2]).sub(a); e1.cross(e2); n.fromBufferAttribute(NN, I[k]); if (e1.dot(n) < 0) { const s = I[k + 1]; I[k + 1] = I[k + 2]; I[k + 2] = s } }
  g.setIndex(I); return g
}
export function fixWinding(g: THREE.BufferGeometry) {
  const P = g.attributes.position, N = g.attributes.normal, I = Array.from(g.index!.array), a = V(), b = V(), c = V(), n = V()
  for (let k = 0; k < I.length; k += 3) { a.fromBufferAttribute(P, I[k]); b.fromBufferAttribute(P, I[k + 1]).sub(a); c.fromBufferAttribute(P, I[k + 2]).sub(a); b.cross(c); n.fromBufferAttribute(N, I[k]).add(c.fromBufferAttribute(N, I[k + 1])); if (b.dot(n) < 0) { const s = I[k + 1]; I[k + 1] = I[k + 2]; I[k + 2] = s } }
  g.setIndex(I); return g
}

/** 草地上會擺的東西。草葉與石頭各有遠近兩種細度，依主角距離切換；其餘種類少，用大區塊省繪製次數 */
export function plantParts(): Part[] {
  const out: Part[] = [], add = (mat: string, g: THREE.BufferGeometry, dm: Part['dm'] = '', far?: THREE.BufferGeometry) => out.push({ name: mat, mat, geo: pack(g), far: far && pack(far), cast: true, dm }), many = (c: Rock[], far = false) => mergeGeometries(c.map((k) => rockGeo(k, far)))!
  for (const c of chunked(L.blades, (b) => b.pts[0], 154)) add('blade', fixWinding(bladesGeo(c)), 'sway', fixWinding(bladesGeo(c, 2)))
  const thick = L.stems.filter((s) => s.kind === 'bark' && s.r[0] > 3), thin = L.stems.filter((s) => s.kind === 'bark' && s.r[0] <= 3), gr = L.stems.filter((s) => s.kind === 'green')
  for (const [ls, m, dm] of [[thick, 'bark', ''], [thin, 'barkThin', ''], [gr, 'stem', 'sway']] as [Stem[], string, Part['dm']][]) for (const c of chunked(ls, (s) => s.pts[0], CB)) { const b = new Buf(); c.forEach((s) => tube(b, s)); add(m, fixWinding(b.geo()), dm) }
  for (const c of chunked(L.rocks.filter((r) => r.kind === 'rock'), (r) => r.c)) add('rock', many(c), '', many(c, true))
  for (const c of chunked(L.rocks.filter((r) => r.kind === 'cap'), (r) => r.c, CB)) add('cap', many(c), '', many(c, true))
  for (const c of chunked(L.leaves.filter((l) => !l.green), (l) => l.pts[4], CB)) add('leafDry', leafGeo(c, true), 'leaf', leafGeo(c, true, true))
  for (const c of chunked(L.leaves.filter((l) => l.green), (l) => l.pts[0], CB)) add('leafGreen', leafGeo(c, false), 'sway', leafGeo(c, false, true))
  return out
}
export function yardParts(): Part[] {
  const out = plantParts()
  // 場外的背景草：三種草叢重複擺放
  const r = rng(99), m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s = V(), p = V()
  for (let k = 0; k < 3; k++) {
    const list = L.blades.filter((b) => b.group === L.blades[Math.floor(((k + 0.5) / 3) * L.blades.length)].group), o = list[0].pts[0], g = fixWinding(bladesGeo(list, 3)); g.translate(-o.x, -o.y, -o.z); for (const k of ['aA', 'aB']) { const A = g.attributes[k]; for (let i = 0; i < A.count; i++) A.setXYZ(i, A.getX(i) - o.x, A.getY(i) - o.y, A.getZ(i) - o.z) }
    const inst = new Float32Array(120 * 16); for (let i = 0; i < 120; i++) { const a = r() * 6.2832, d = 425 + r() ** 1.5 * 340; p.set(Math.cos(a) * d, 0, Math.sin(a) * d); p.y = groundH(p.x, p.z) * 0.8 - 2; q.setFromAxisAngle(V(0, 1, 0), r() * 6.28); const k2 = 1.1 + r() * 1.3; s.set(k2 * 1.2, k2, k2 * 1.2); m4.compose(p, q, s).toArray(inst, i * 16) }
    out.push({ name: 'farGrass', mat: 'farBlade', geo: pack(g), cast: false, dm: '', inst })
  }
  return out
}
