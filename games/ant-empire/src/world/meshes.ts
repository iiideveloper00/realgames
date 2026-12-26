// 由佈局參數產生模型：地面分塊 LOD、草葉、莖、石頭、落葉、露珠、玩家附近的沙粒與苔芽
import * as THREE from 'three'
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js'
import { V, rng, clamp, lerp, noise2, smooth } from '../core/math'
import { HALF, groundH, swayX, wet } from './sdf'
import { L, MAP, mask, bladeW, leafW, type Stem, type Rock } from './layout'
import { M, TEX, depthMat } from './materials'

const CH = 230, CB = 461, chunkKey = (x: number, z: number, h: number) => `${Math.floor((x + HALF) / h)},${Math.floor((z + HALF) / h)}`
class Buf {
  p: number[] = []; n: number[] = []; uv: number[] = []; c: number[] = []; ex: number[] = []; i: number[] = []; /** 中線兩端＋半徑：靠近鏡頭時往這裡收細 */ a: number[] = []; b: number[] = []
  geo(ex?: [string, number]) {
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3))
    if (this.uv.length) g.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2)); if (this.c.length) g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3))
    if (this.a.length) { g.setAttribute('aA', new THREE.Float32BufferAttribute(this.a, 3)); g.setAttribute('aB', new THREE.Float32BufferAttribute(this.b, 4)) } if (ex) g.setAttribute(ex[0], new THREE.Float32BufferAttribute(this.ex, ex[1])); g.setIndex(this.i); return g
  }
}
const chunked = <T,>(list: T[], pos: (t: T) => THREE.Vector3, h = CH) => { const m = new Map<string, T[]>(); for (const t of list) { const p = pos(t), k = chunkKey(p.x, p.z, h); (m.get(k) ?? m.set(k, []).get(k)!).push(t) } return [...m.values()] }

// ---------- 地面 ----------
const AOS = 4, AON = (HALF * 2) / AOS + 1, ao = new Float32Array(AON * AON).fill(1)
function bakeAO() {
  ao.fill(1)
  const dab = (x: number, z: number, r: number, k: number) => {
    const R = r * 1.7; for (let j = Math.floor((z - R + HALF) / AOS); j <= (z + R + HALF) / AOS; j++) for (let i = Math.floor((x - R + HALF) / AOS); i <= (x + R + HALF) / AOS; i++) {
      if (i < 0 || j < 0 || i >= AON || j >= AON) continue; const d = Math.hypot(i * AOS - HALF - x, j * AOS - HALF - z); ao[j * AON + i] *= 1 - k * (1 - smooth(r * 0.5, R, d)) }
  }
  for (const o of L.ao) dab(o.x, o.z, o.r, o.k)
  const seen = new Set<number>()
  for (const b of L.blades) if (!seen.has(b.group)) { seen.add(b.group); dab(b.pts[0].x, b.pts[0].z, 11, 0.62) }
  for (const r of L.rocks) dab(r.c.x, r.c.z, Math.max(r.sc.x, r.sc.z) * (r.kind === 'cap' ? 0.9 : 1), 0.5)
  for (const l of L.leaves) if (!l.green) { const m = l.pts[5]; dab(m.x, m.z, l.hw * 1.3, 0.6) }
  for (const s of L.stems) if (s.kind === 'bark') for (let i = 0; i < s.pts.length; i += 1) dab(s.pts[i].x, s.pts[i].z, s.r[i] * 1.6 + 1, 0.25)
}
const aoAt = (x: number, z: number) => { const i = clamp(Math.round((x + HALF) / AOS), 0, AON - 1), j = clamp(Math.round((z + HALF) / AOS), 0, AON - 1); return ao[j * AON + i] }
const TILES = 6, TS = (HALF * 2) / TILES
function tile(tx: number, tz: number, seg: number, H = groundH) {
  const b = new Buf(), x0 = -HALF + tx * TS, z0 = -HALF + tz * TS, s = TS / seg, W = seg + 3, n = V()
  for (let j = -1; j <= seg + 1; j++) for (let i = -1; i <= seg + 1; i++) {
    const ci = clamp(i, 0, seg), cj = clamp(j, 0, seg), x = x0 + ci * s, z = z0 + cj * s, skirt = ci !== i || cj !== j, e = 1.6
    n.set(H(x - e, z) - H(x + e, z), 2 * e, H(x, z - e) - H(x, z + e)).normalize()
    b.p.push(x, H(x, z) - (skirt ? 5 : 0), z); b.n.push(n.x, n.y, n.z); b.ex.push(mask.sand(x, z), mask.moss(x, z), aoAt(x, z) * (1 - 0.55 * smooth(10, 4, Math.hypot(x, z))))
  }
  for (let j = 0; j < W - 1; j++) for (let i = 0; i < W - 1; i++) { const a = j * W + i; b.i.push(a, a + W, a + 1, a + 1, a + W, a + W + 1) }
  const g = b.geo(['aMask', 3]); g.computeBoundingSphere(); return g
}
export class Ground {
  group = new THREE.Group(); private outer: THREE.Mesh; private tiles: { m: THREE.Mesh; g: THREE.BufferGeometry[]; c: THREE.Vector2 }[] = []
  constructor() {
    bakeAO(); const kit = MAP.id === 'kitchen', mat = kit ? M.tile : M.ground, segs = kit ? [48, 10, 3] : [64, 26, 11]
    for (let j = 0; j < TILES; j++) for (let i = 0; i < TILES; i++) { const near = Math.abs(i - 2.5) < 1 && Math.abs(j - 2.5) < 1, g = segs.map((s, k) => tile(i, j, kit && !near ? 3 : s, k ? mask.lod : groundH)), m = new THREE.Mesh(g[2], mat); m.name = 'ground'; m.receiveShadow = true; m.matrixAutoUpdate = false; this.group.add(m); this.tiles.push({ m, g, c: new THREE.Vector2(-HALF + (i + 0.5) * TS, -HALF + (j + 0.5) * TS) }) }
    // 場外緩坡
    const b = new Buf(), A = 72, rs = [HALF - 6, 560, 760, 1100]
    rs.forEach((r, k) => { for (let i = 0; i <= A; i++) { const a = (i / A) * 6.2832, c = Math.cos(a), s = Math.sin(a), q = Math.min(r, HALF / Math.max(Math.abs(c), Math.abs(s)) - 4); b.p.push(c * r, kit ? (k ? 0 : -0.1) : k === 0 ? groundH(c * r, s * r) - 1.5 : groundH(c * q, s * q) * (k < 2 ? 0.9 : 0.4) + k * 3, s * r); b.n.push(0, 1, 0); b.ex.push(0, kit ? 0 : 0.5, kit ? 1 : 0.75) } })
    for (let k = 0; k < rs.length - 1; k++) for (let i = 0; i < A; i++) { const a = k * (A + 1) + i; b.i.push(a, a + 1, a + A + 1, a + 1, a + A + 2, a + A + 1) }
    this.outer = new THREE.Mesh(b.geo(['aMask', 3]), mat); this.outer.receiveShadow = kit; this.group.add(this.outer)
  }
  dispose() { this.outer.geometry.dispose(); for (const t of this.tiles) t.g.forEach((g) => g.dispose()) }
  lod(x: number, z: number, near: number) { for (const t of this.tiles) { const d = Math.max(Math.abs(t.c.x - x), Math.abs(t.c.y - z)) - TS / 2; t.m.geometry = t.g[d < near ? 0 : d < near + 150 ? 1 : 2] } }
}

// ---------- 草葉 ----------
function bladesGeo(list: typeof L.blades, skip = 1) {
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
function tube(b: Buf, s: Stem) {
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
function rockGeo(r: Rock, far = false) {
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
function leafGeo(list: typeof L.leaves, dry: boolean, far = false) {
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
function fixWinding(g: THREE.BufferGeometry) {
  const P = g.attributes.position, N = g.attributes.normal, I = Array.from(g.index!.array), a = V(), b = V(), c = V(), n = V()
  for (let k = 0; k < I.length; k += 3) { a.fromBufferAttribute(P, I[k]); b.fromBufferAttribute(P, I[k + 1]).sub(a); c.fromBufferAttribute(P, I[k + 2]).sub(a); b.cross(c); n.fromBufferAttribute(N, I[k]).add(c.fromBufferAttribute(N, I[k + 1])); if (b.dot(n) < 0) { const s = I[k + 1]; I[k + 1] = I[k + 2]; I[k + 2] = s } }
  g.setIndex(I); return g
}

export interface World { group: THREE.Group; far: THREE.Object3D[]; dew: (x: number, z: number) => void; lod: (x: number, z: number, near: number) => void; update?: (dt: number, t: number) => void }
export function buildWorldMeshes(): World {
  const scene = new THREE.Group()
  const add = (g: THREE.BufferGeometry, m: THREE.Material, cast: boolean, dm?: THREE.Material) => { const o = new THREE.Mesh(g, m); o.name = Object.keys(M).find((k) => M[k] === m) ?? ''; o.castShadow = cast; o.receiveShadow = true; o.matrixAutoUpdate = false; if (dm) o.customDepthMaterial = dm; scene.add(o); return o }
  const ds = depthMat(true), dl = depthMat(false, TEX.leaf)
  // 草葉與石頭各有遠近兩種細度，依主角距離切換；其餘種類少，用大區塊省繪製次數
  const lods: { m: THREE.Mesh; g: THREE.BufferGeometry[]; b: THREE.Sphere }[] = [], two = (m: THREE.Mesh, f: THREE.BufferGeometry) => { m.geometry.computeBoundingSphere(); lods.push({ m, g: [m.geometry, f], b: m.geometry.boundingSphere! }) }
  const lod = (x: number, z: number, near: number) => { for (const o of lods) o.m.geometry = o.g[Math.hypot(o.b.center.x - x, o.b.center.z - z) - o.b.radius * 0.7 < near ? 0 : 1] }
  for (const c of chunked(L.blades, (b) => b.pts[0], 154)) two(add(fixWinding(bladesGeo(c)), M.blade, true, ds), fixWinding(bladesGeo(c, 2)))
  const thick = L.stems.filter((s) => s.kind === 'bark' && s.r[0] > 3), thin = L.stems.filter((s) => s.kind === 'bark' && s.r[0] <= 3), gr = L.stems.filter((s) => s.kind === 'green')
  for (const [ls, m, dm] of [[thick, M.bark, undefined], [thin, M.barkThin, undefined], [gr, M.stem, ds]] as [Stem[], THREE.Material, THREE.Material | undefined][]) for (const c of chunked(ls, (s) => s.pts[0], CB)) { const b = new Buf(); c.forEach((s) => tube(b, s)); add(fixWinding(b.geo()), m, true, dm) }
  for (const c of chunked(L.rocks.filter((r) => r.kind === 'rock'), (r) => r.c)) two(add(mergeGeometries(c.map((k) => rockGeo(k)))!, M.rock, true), mergeGeometries(c.map((k) => rockGeo(k, true)))!)
  for (const c of chunked(L.rocks.filter((r) => r.kind === 'cap'), (r) => r.c, CB)) two(add(mergeGeometries(c.map((k) => rockGeo(k)))!, M.cap, true), mergeGeometries(c.map((k) => rockGeo(k, true)))!)
  for (const c of chunked(L.leaves.filter((l) => !l.green), (l) => l.pts[4], CB)) two(add(leafGeo(c, true), M.leafDry, true, dl), leafGeo(c, true, true))
  for (const c of chunked(L.leaves.filter((l) => l.green), (l) => l.pts[0], CB)) two(add(leafGeo(c, false), M.leafGreen, true, ds), leafGeo(c, false, true))
  // 露珠
  const m4 = new THREE.Matrix4(), dews = [[24, 16, 40], [9, 7, L.dew.length]].map(([w, h, n]) => { const d = new THREE.InstancedMesh(new THREE.SphereGeometry(1, w, h), M.dew, n); d.name = 'dew'; d.frustumCulled = false; scene.add(d); return d })
  const dew = (x: number, z: number) => { const o = L.dew.map((d) => ({ d, q: (d.p.x - x) ** 2 + (d.p.z - z) ** 2 })).sort((a, b) => a.q - b.q); let n = 0, f = 0; for (const { d, q } of o) { m4.makeScale(d.r, d.r * 0.9, d.r).setPosition(d.p); if (n < 26 && q < 50 * 50) dews[0].setMatrixAt(n++, m4); else if (q < 330 * 330) dews[1].setMatrixAt(f++, m4) } dews[0].count = n; dews[1].count = f; dews.forEach((k) => (k.instanceMatrix.needsUpdate = true)) }; dew(0, 0)
  // 場外的背景草：三種草叢重複擺放
  const r = rng(99), far = new THREE.Group()
  for (let k = 0; k < 3; k++) {
    const list = L.blades.filter((b) => b.group === L.blades[Math.floor(((k + 0.5) / 3) * L.blades.length)].group), o = list[0].pts[0], g = fixWinding(bladesGeo(list, 3)); g.translate(-o.x, -o.y, -o.z); for (const k of ['aA', 'aB']) { const A = g.attributes[k]; for (let i = 0; i < A.count; i++) A.setXYZ(i, A.getX(i) - o.x, A.getY(i) - o.y, A.getZ(i) - o.z) }
    const im = new THREE.InstancedMesh(g, M.blade, 120), q = new THREE.Quaternion(), s = V(), p = V()
    for (let i = 0; i < 120; i++) { const a = r() * 6.2832, d = 425 + r() ** 1.5 * 340; p.set(Math.cos(a) * d, 0, Math.sin(a) * d); p.y = groundH(p.x, p.z) * 0.8 - 2; q.setFromAxisAngle(V(0, 1, 0), r() * 6.28); const k2 = 1.1 + r() * 1.3; s.set(k2 * 1.2, k2, k2 * 1.2); im.setMatrixAt(i, m4.compose(p, q, s)) }
    im.name = 'farGrass'; im.frustumCulled = false; far.add(im)
  }
  scene.add(far); return { group: scene, dew, far: far.children, lod }
}

/** 玩家周圍的沙粒、土塊與苔芽：格子雜湊決定位置，走到哪裡都一樣 */
export class Litter {
  grains: THREE.InstancedMesh; tiny: THREE.InstancedMesh; big: THREE.InstancedMesh; shoots: THREE.InstancedMesh; private cx = 1e9; private cz = 1e9; max = 1000; maxS = 520; maxB = 150; dens = 1; rad = 92
  constructor(scene: THREE.Object3D) {
    const mk = (d: number, n: number) => { const g = sphere(d).clone(), p = g.attributes.position, v = V(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); v.multiplyScalar(1 + 0.24 * noise2(v.x * 2.1 + 5, v.y * 2.1 + v.z * 1.7) + (d > 1 ? 0.07 * noise2(v.x * 6 + v.y * 3, v.z * 6 - v.y * 4) : 0)); p.setXYZ(i, v.x, v.y * 0.8, v.z) } g.computeVertexNormals(); const m = new THREE.InstancedMesh(g, M.grain, n); m.setColorAt(0, new THREE.Color()); return m }
    this.grains = mk(1, 400); this.tiny = mk(0, this.max); this.big = mk(2, 150)
    const b = new Buf(), r = rng(5)
    // 苔芽：繞莖螺旋排列的細長小葉，每片兩節，尖端外翻
    for (let i = 0; i < 24; i++) { const u = i / 24, a = i * 2.4, h = 0.25 + u * 2.7, l = lerp(1.0, 0.55, u), up = lerp(0.35, 1.1, u), w = 0.085, ca = Math.cos(a), sa = Math.sin(a), k = b.p.length / 3; for (const [t, ww, y] of [[0.04, 1, 0], [0.55, 0.85, 0.62], [1, 0, 0.85]]) for (const q of ww ? [-1, 1] : [0]) { b.p.push(ca * l * t - sa * w * ww * q, h + y * l * up, sa * l * t + ca * w * ww * q); b.n.push(ca * -0.35 - sa * q * 0.3, 0.88, sa * -0.35 + ca * q * 0.3); const e = lerp(0.45, 1.25, t) * lerp(0.7, 1.1, u); b.c.push(0.2 * e, 0.36 * e, 0.06 * e) } b.i.push(k, k + 1, k + 2, k + 1, k + 3, k + 2, k + 2, k + 3, k + 4) }
    this.shoots = new THREE.InstancedMesh(b.geo(), M.shoot, this.maxS)
    this.grains.name = 'grains'; this.tiny.name = 'tinyGrains'; this.big.name = 'bigGrains'; this.shoots.name = 'shoots'; for (const m of [this.grains, this.tiny, this.big, this.shoots]) { m.frustumCulled = false; m.receiveShadow = true; m.count = 0; scene.add(m) }
  }
  update(x: number, z: number) {
    const C = 14, cx = Math.floor(x / C), cz = Math.floor(z / C); if (cx === this.cx && cz === this.cz) return; this.cx = cx; this.cz = cz
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), s = V(), p = V(), c = new THREE.Color(), R = Math.ceil(this.rad / C); let n = 0, ns = 0, nb = 0, nt = 0
    for (let ring = 0; ring <= R; ring++) for (let j = -ring; j <= ring; j++) for (let i = -ring; i <= ring; i++) {
      if (Math.max(Math.abs(i), Math.abs(j)) !== ring || Math.hypot(i, j) > R) continue
      const X = cx + i, Z = cz + j, r = rng((Math.imul(X, 73856093) ^ Math.imul(Z, 19349663)) >>> 0), mx = (X + 0.5) * C, mz = (Z + 0.5) * C, sd = mask.sand(mx, mz), ms = mask.moss(mx, mz), kit = MAP.id === 'kitchen', soil = kit ? 0 : 1, nd = Math.hypot(mx, mz), dirty = kit ? smooth(0.1, 0.5, noise2(mx * 0.02 + 9, mz * 0.02)) * 1.6 + smooth(64, 20, nd) * 5 + 0.5 : 0, cnt = kit ? Math.round(dirty * (0.5 + 0.5 * this.dens)) : Math.round((sd > 0.4 ? 9 : 5) * this.dens * (ring < 4 ? 1.5 : 1))
      for (let k = 0; k < cnt && n + nt < this.max; k++) {
        p.set((X + r()) * C, 0, (Z + r()) * C); const sz = (0.25 + r() ** 3 * (sd > 0.4 ? 0.9 : 1.5)), t = r(); p.y = groundH(p.x, p.z) + sz * 0.25; if (!soil && wet(p.x, p.z) < 2) continue
        e.set(r() * 6, r() * 6, r() * 6); s.set(sz, sz * (0.7 + r() * 0.4), sz * (0.8 + r() * 0.5)); const B = (ring < 3 || (sz > 0.7 && ring < 5)) && nb < this.maxB, near = ring < 4 && n < 400, G = B ? this.big : near ? this.grains : this.tiny, gi = B ? nb++ : near ? n++ : nt++; G.setMatrixAt(gi, m.compose(p, q.setFromEuler(e), s))
        if (!soil) { if (nd < 40 && t < 0.8) c.setRGB(0.4 + t * 0.2, 0.33 + t * 0.15, 0.26 + t * 0.1); else if (t < 0.5) c.setRGB(0.86, 0.52, 0.2); else if (t < 0.78) c.setRGB(0.95, 0.85, 0.66); else if (t < 0.9) c.setRGB(1.1, 1.08, 1.04); else c.setRGB(0.16, 0.08, 0.04) }
        else if (t < (sd > 0.4 ? 0.55 : 0.2)) c.setRGB(0.72, 0.64, 0.5); else if (t < 0.7) c.setRGB(0.42, 0.27, 0.14); else if (sd > 0.4) c.setRGB(0.3, 0.27, 0.25); else c.setRGB(0.1, 0.065, 0.04)
        G.setColorAt(gi, c)
      }
      if (ms > 0.45) for (let k = 0; k < 12 * this.dens && ns < this.maxS * this.dens; k++) { p.set((X + r()) * C, 0, (Z + r()) * C); p.y = groundH(p.x, p.z) - 0.3; const h = 0.55 + r() * 0.85; e.set((r() - 0.5) * 0.5, r() * 6, (r() - 0.5) * 0.5); this.shoots.setMatrixAt(ns++, m.compose(p, q.setFromEuler(e), s.set(h, h, h))) }
    }
    this.grains.count = n; this.tiny.count = nt; this.big.count = nb; this.shoots.count = ns; for (const M of [this.grains, this.tiny, this.big, this.shoots]) { M.instanceMatrix.needsUpdate = true; if (M.instanceColor) M.instanceColor.needsUpdate = true }
  }
  force() { this.cx = 1e9 }
}
export { swayX }
