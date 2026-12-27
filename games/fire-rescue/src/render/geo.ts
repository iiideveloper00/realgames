// 合併幾何：依材質累積，全關只剩二十幾個 draw call。倒角盒 24 頂點、44 三角形，邊緣有真實高光。
import * as THREE from 'three'
import { blend, mat, mix } from './mats.ts'
export const TILE: Record<string, number> = { plaster: 2.4, walltile: 1.6, facade_tile: 1.05, facadeW: 12.8, sign: 1, sign2: 1, shop: 1, markW: 0.5, bark: 0.5, foliage: 0.3, floor_tile: 1.2, terrazzo: 1, wood_floor: 0.95, veneer: 0.9, veneerL: 0.9, fabric: 0.45, fabricR: 0.45, fabricW: 0.45, quilt: 0.6, concrete: 3, ceiling: 2.4, asphalt: 2.2, steel: 1.5, curtain: 0.4, leaf: 0.3, turnout: 0.4, pit: 1.2, ground: 2.6, plank: 1.7, sign3: 1 }
/** 先畫牆、再畫地和天花板、最後才畫家具：隔壁房間的東西被牆擋住就不必算光照（手與裝備更早，見 viewmodel） */
const ORDER: Record<string, number> = { plaster: -2, walltile: -2, steel: -2, facade_tile: -2, concrete: -2, ceiling: -1, floor_tile: -1, wood_floor: -1, terrazzo: -1, asphalt: -1, ground: -1, plank: -2 }
const NOCAST = new Set(['ceiling', 'exitg', 'lampOn', 'glass', 'facadeW', 'shop', 'headl', 'taill', 'sodium', 'strobeA', 'strobeB', 'asphalt', 'markW'])
class Bucket { p: number[] = []; n: number[] = []; u: number[] = []; i: number[] = [] }
const v = new THREE.Vector3(), nm = new THREE.Matrix3(), q = new THREE.Vector3()
export class Builder {
  b = new Map<string, Bucket>(); m = new THREE.Matrix4(); private st: THREE.Matrix4[] = []
  push(x = 0, y = 0, z = 0, ry = 0, rx = 0, rz = 0, s = 1) { this.st.push(this.m.clone()); this.m.multiply(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')), new THREE.Vector3(s, s, s))); return this }
  pop() { this.m = this.st.pop()!; return this }
  bk(name: string) { let b = this.b.get(name); if (!b) this.b.set(name, (b = new Bucket())); return b }
  /** 倒角盒：中心 x,z、底部 y */
  box(mt: string, x: number, y: number, z: number, w: number, h: number, d: number, r = 0.012, uv?: 'face') {
    const b = this.bk(mt), t = TILE[mt] ?? 0.8, o = b.p.length / 3; r = Math.min(r, w * 0.45, h * 0.45, d * 0.45); nm.getNormalMatrix(this.m); const hw = w / 2, hh = h / 2, hd = d / 2, cy = y + hh
    for (let c = 0; c < 8; c++) { const sx = c & 1 ? 1 : -1, sy = c & 2 ? 1 : -1, sz = c & 4 ? 1 : -1
      for (let a = 0; a < 3; a++) {
        const X = sx * (hw - (a === 0 ? 0 : r)), Y = sy * (hh - (a === 1 ? 0 : r)), Z = sz * (hd - (a === 2 ? 0 : r))
        v.set(x + X, cy + Y, z + Z).applyMatrix4(this.m); b.p.push(v.x, v.y, v.z); v.set(a === 0 ? sx : 0, a === 1 ? sy : 0, a === 2 ? sz : 0).applyMatrix3(nm).normalize(); b.n.push(v.x, v.y, v.z)
        if (uv) b.u.push(a === 0 ? (Z * -sx) / d + 0.5 : a === 1 ? X / w + 0.5 : (X * sz) / w + 0.5, a === 1 ? (-Z * sy) / d + 0.5 : Y / h + 0.5)
        else b.u.push((a === 0 ? z + Z : x + X) / t, (a === 1 ? z + Z : cy + Y) / t)
      } }
    const I = (c: number, a: number) => o + c * 3 + a, quad = (A: number, B: number, C: number, D: number) => b.i.push(A, B, C, A, C, D)
    for (let a = 0; a < 3; a++) { const e = 1 << a, f = 1 << ((a + 1) % 3), g = 1 << ((a + 2) % 3); quad(I(e, a), I(e | f, a), I(e | f | g, a), I(e | g, a)); quad(I(0, a), I(g, a), I(f | g, a), I(f, a)) }
    for (let a = 0; a < 3; a++) { const L = 1 << a, a1 = (a + 1) % 3, a2 = (a + 2) % 3, f = 1 << a1, g = 1 << a2 // 沿 a 軸的四條邊
      const E = (s1: number, s2: number, flip: boolean) => { const c0 = (s1 ? f : 0) | (s2 ? g : 0), c1 = c0 | L; if (flip) quad(I(c0, a1), I(c1, a1), I(c1, a2), I(c0, a2)); else quad(I(c0, a1), I(c0, a2), I(c1, a2), I(c1, a1)) }
      E(1, 1, false); E(0, 0, false); E(1, 0, true); E(0, 1, true) }
    for (let c = 0; c < 8; c++) { const odd = ((c & 1) + ((c >> 1) & 1) + ((c >> 2) & 1)) % 2; if (odd) b.i.push(I(c, 0), I(c, 1), I(c, 2)); else b.i.push(I(c, 0), I(c, 2), I(c, 1)) }
    return this
  }
  /** 平面四邊形：左下、寬向量、高向量 */
  quad(mt: string, p: number[], u: number[], w: number[], tile?: number, uv?: number[]) {
    const b = this.bk(mt), t = tile ?? TILE[mt] ?? 0.8, o = b.p.length / 3; const U = new THREE.Vector3(...(u as [number, number, number])), V = new THREE.Vector3(...(w as [number, number, number])), N = U.clone().cross(V).transformDirection(this.m), O = new THREE.Vector3(...(p as [number, number, number]))
    const ul = U.length(), vl = V.length(); const u0 = (Math.abs(u[0]) > 0.001 ? p[0] * Math.sign(u[0]) : p[2] * Math.sign(u[2] || 1)) / t, v0 = (Math.abs(w[1]) > 0.001 ? p[1] : p[2] * Math.sign(w[2] || 1)) / t
    for (const [a, c] of [[0, 0], [1, 0], [1, 1], [0, 1]]) { v.copy(O).addScaledVector(U, a).addScaledVector(V, c).applyMatrix4(this.m); b.p.push(v.x, v.y, v.z); b.n.push(N.x, N.y, N.z); if (uv) b.u.push(a ? uv[2] : uv[0], c ? uv[3] : uv[1]); else b.u.push(u0 + (a * ul) / t, v0 + (c * vl) / t) }
    b.i.push(o, o + 1, o + 2, o, o + 2, o + 3); return this
  }
  geo(mt: string, g: THREE.BufferGeometry, x = 0, y = 0, z = 0, ry = 0, rx = 0, rz = 0, s: number | [number, number, number] = 1, keepUV = false) {
    const b = this.bk(mt), t = TILE[mt] ?? 0.8, o = b.p.length / 3, S = typeof s === 'number' ? [s, s, s] : s; const M = this.m.clone().multiply(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')), new THREE.Vector3(...(S as [number, number, number])))), P = g.attributes.position, N = g.attributes.normal, U = g.attributes.uv
    nm.getNormalMatrix(M); for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i); q.fromBufferAttribute(N, i); if (keepUV) b.u.push(U.getX(i), U.getY(i)); else { const ax = Math.abs(q.x), ay = Math.abs(q.y), az = Math.abs(q.z); if (U && P.count > 30) b.u.push((U.getX(i) * 1.2) / t, (U.getY(i) * 0.8) / t); else b.u.push((ax > az && ax > ay ? v.z : v.x) / t, (ay > ax && ay > az ? v.z : v.y) / t) }
      v.applyMatrix4(M); q.applyMatrix3(nm).normalize(); b.p.push(v.x, v.y, v.z); b.n.push(q.x, q.y, q.z) }
    if (g.index) for (let i = 0; i < g.index.count; i++) b.i.push(o + g.index.getX(i)); else for (let i = 0; i < P.count; i++) b.i.push(o + i)
    return this
  }
  cyl(mt: string, x: number, y: number, z: number, r0: number, r1: number, h: number, seg = 14, rx = 0, rz = 0, ry = 0) { const k = `c${seg}|${(r1 / r0).toFixed(3)}`; let g = CG.get(k); if (!g) CG.set(k, (g = new THREE.CylinderGeometry(r1 / r0, 1, 1, seg, 1).translate(0, 0.5, 0))); return this.geo(mt, g, x, y, z, ry, rx, rz, [r0, h, r0]) }
  lathe(mt: string, pts: [number, number][], x = 0, y = 0, z = 0, seg = 18, rx = 0, rz = 0) { return this.geo(mt, new THREE.LatheGeometry(pts.map((p) => new THREE.Vector2(p[0], p[1])), seg), x, y, z, 0, rx, rz) }
  tube(mt: string, pts: number[][], r: number, seg = 16, rad = 7) { return this.geo(mt, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(p[0], p[1], p[2]))), seg, r, rad)) }
  sphere(mt: string, x: number, y: number, z: number, r: number, s: [number, number, number] = [1, 1, 1], w = 14, h = 10) { let g = CG.get(`s${w}`); if (!g) CG.set(`s${w}`, (g = new THREE.SphereGeometry(1, w, h))); return this.geo(mt, g, x, y, z, 0, 0, 0, [r * s[0], r * s[1], r * s[2]]) }
  /** 看起來差不多的材質併成一份，少畫幾次 */
  fold(to: Record<string, string>) { for (const [a, t] of Object.entries(to)) { const s = this.b.get(a), d = this.b.get(t); if (!s?.i.length) continue; this.b.delete(a); if (!d) { this.b.set(t, s); continue } const o = d.p.length / 3; for (const v of s.p) d.p.push(v); for (const v of s.n) d.n.push(v); for (const v of s.u) d.u.push(v); for (const v of s.i) d.i.push(v + o) } return this }
  /** 產生網格；chunk>0 時依 x/z 分塊，讓視錐剔除有用 */
  build(opts: { shadow?: boolean; vm?: boolean; map?: (k: string) => THREE.Material } = {}) { const s = this.parts(opts); for (;;) { const r = s.next(); if (r.done) return r.value } }
  /** 同 build，但每種材質停一下，讓載入時可以分批做 */
  *parts(opts: { shadow?: boolean; vm?: boolean; map?: (k: string) => THREE.Material } = {}): Generator<void, THREE.Group> {
    const g = new THREE.Group(), cast: { M: THREE.Mesh; p: number[]; i: number[] }[] = []
    const fam = new Map<string, [string, Bucket, { c: number[]; p: number[] }][]>()
    for (const [k, b] of this.b) {
      if (!b.i.length) continue
      const x = mix(k, opts.vm); if (x && (opts.vm || !opts.map || opts.map(k) === mat(k))) { const L = fam.get(x.key); if (L) L.push([k, b, x]); else fam.set(x.key, [[k, b, x]]); continue }
      const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.Float32BufferAttribute(b.p, 3)); G.setAttribute('normal', new THREE.Float32BufferAttribute(b.n, 3)); G.setAttribute('uv', new THREE.Float32BufferAttribute(b.u, 2)); G.setIndex(b.i); tangents(G)
      const M = new THREE.Mesh(G, opts.map ? opts.map(k) : mat(k)); M.castShadow = !!opts.shadow && !NOCAST.has(k); M.receiveShadow = true; M.name = k; M.renderOrder = ORDER[k] ?? 0; g.add(M); if (M.castShadow) cast.push({ M, p: b.p, i: b.i }); yield
    }
    /* 同一家的併成一個網格，顏色和粗糙度寫在頂點上 */
    for (const [key, L] of fam) {
      let nv = 0, ni = 0; for (const [, b] of L) { nv += b.p.length / 3; ni += b.i.length }
      const P = new Float32Array(nv * 3), N = new Float32Array(nv * 3), U = new Float32Array(nv * 2), C = new Uint8Array(nv * 4), Q = new Uint8Array(nv * 4), I = nv > 65535 ? new Uint32Array(ni) : new Uint16Array(ni); let v = 0, i = 0
      const M = new THREE.Mesh(new THREE.BufferGeometry(), blend(key, opts.vm))
      for (const [k, b, x] of L) { P.set(b.p, v * 3); N.set(b.n, v * 3); U.set(b.u, v * 2); const n = b.p.length / 3; for (let q = 0; q < n; q++) { C.set(x.c, (v + q) * 4); Q.set(x.p, (v + q) * 4) } for (let q = 0; q < b.i.length; q++) I[i++] = b.i[q] + v; v += n; if (opts.shadow && !NOCAST.has(k)) cast.push({ M, p: b.p, i: b.i }) }
      const G = M.geometry; G.setAttribute('position', new THREE.BufferAttribute(P, 3)); G.setAttribute('normal', new THREE.BufferAttribute(N, 3)); G.setAttribute('uv', new THREE.BufferAttribute(U, 2)); G.setAttribute('aC', new THREE.BufferAttribute(C, 4, true)); G.setAttribute('aP', new THREE.BufferAttribute(Q, 4, true)); G.setIndex(new THREE.BufferAttribute(I, 1)); tangents(G)
      M.receiveShadow = true; M.name = key; g.add(M); yield
    }
    /* 影子只看形狀不看材質：全部併成一個殼，只給影子那一趟畫（圖層 1），整棟家具一次畫完 */
    if (cast.length === 1 && cast[0].M.castShadow) cast[0].M.layers.enable(1)
    else if (cast.length) { let nv = 0, ni = 0; for (const c of cast) { nv += c.p.length; ni += c.i.length; c.M.castShadow = false } const P = new Float32Array(nv), I = new Uint32Array(ni); let v = 0, i = 0; for (const c of cast) { P.set(c.p, v); const o = v / 3; for (let q = 0; q < c.i.length; q++) I[i++] = c.i[q] + o; v += c.p.length } const G = new THREE.BufferGeometry(); G.setAttribute('position', new THREE.BufferAttribute(P, 3)); G.setIndex(new THREE.BufferAttribute(I, 1)); const S = new THREE.Mesh(G, mat('metal')); S.castShadow = true; S.layers.set(1); S.name = 'shadow'; g.add(S); yield }
    return g
  }
}
const CG = new Map<string, THREE.BufferGeometry>()
function tangents(G: THREE.BufferGeometry) { G.computeBoundingSphere() }
