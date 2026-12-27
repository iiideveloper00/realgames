// 把算好的頂點組成場景物件：地面、植物、石頭；玩家附近的沙粒與苔芽在這裡即時擺放
import * as THREE from 'three'
import { V, rng, lerp, noise2, smooth, hyp } from '../core/math'
import { groundH, swayX, wet } from './sdf'
import { L, MAP, mask } from './layout'
import { onPad } from './pot'
import { M, instDepthC } from './materials'
import { Buf, sphere, TS } from '../gen/geo'
import { unpack, type Geo, type Part } from '../gen/pack'
import { send } from '../render/batch'
import { StripMesh } from '../render/strip'
import type { Strip } from '../gen/strip'

export class Ground {
  group = new THREE.Group(); private outer: THREE.Mesh; private tiles: StripMesh
  constructor(d: Strip & { outer: Geo }) {
    const kit = MAP.id === 'kitchen', mat = kit ? M.tile : M.ground; this.tiles = new StripMesh('ground', unpack(d.geo), mat, d.seg, d.lv, false); this.group.add(this.tiles.mesh)
    this.outer = new THREE.Mesh(unpack(d.outer), mat); this.outer.receiveShadow = kit; this.group.add(this.outer) // 場外緩坡
  }
  dispose() { this.outer.geometry.dispose(); this.tiles.mesh.geometry.dispose() }
  lod(x: number, z: number, near: number) { this.tiles.lod((a, b) => { const d = Math.max(Math.abs(a - x), Math.abs(b - z)) - TS / 2; return d < near ? 0 : d < near + 130 ? 1 : 2 }) }
}

export interface World { group: THREE.Group; far: THREE.InstancedMesh[]; dew: (x: number, z: number) => void; lod: (x: number, z: number, near: number) => void; update?: (dt: number, t: number) => void; dispose: () => void }
const DEPTH = { '': 'depth', sway: 'depthSway', leaf: 'depthLeaf' }
/** 各地圖共用的組裝：一份零件一個物件，有遠近兩級的依距離切換 */
export function assemble(parts: Part[]): World {
  const group = new THREE.Group(), far: THREE.InstancedMesh[] = [], lods: StripMesh[] = [], own: THREE.BufferGeometry[] = []
  for (const p of parts) {
    const g = unpack(p.geo), mat = M[p.mat]; own.push(g); if (p.line) { const l = new THREE.LineSegments(g, mat); l.name = p.name; group.add(l); continue }
    if (p.inst) { const im = new THREE.InstancedMesh(g, mat, p.inst.length / 16); im.instanceMatrix = new THREE.InstancedBufferAttribute(p.inst, 16); im.name = p.name; im.frustumCulled = false; im.castShadow = p.cast; group.add(im); far.push(im); continue }
    if (p.seg) { const S = new StripMesh(p.name, g, mat, p.seg, p.lv!, p.cast, p.cast ? M[DEPTH[p.dm]] : undefined); group.add(S.mesh); if (p.lv! > 1) lods.push(S); continue }
    const o = new THREE.Mesh(g, mat); o.name = p.name; o.castShadow = p.cast; o.receiveShadow = !p.water; o.matrixAutoUpdate = false; if (p.cast) o.customDepthMaterial = M[DEPTH[p.dm]] as THREE.MeshDepthMaterial; if (p.water) { o.frustumCulled = false; o.renderOrder = 12 } group.add(o)
  }
  const lod = (x: number, z: number, near: number) => { for (const o of lods) o.lod((a, b, r) => (hyp(a - x, b - z) - r * 0.7 < near ? 0 : 1)) }
  // 露珠：近的用細的、遠的用粗的；位置固定，只在走動之後重排一次
  const D = L.dew, m4 = new THREE.Matrix4(), q = new Float32Array(D.length), ord = D.map((_d, i) => i), dews = D.length ? [[24, 16, 40], [9, 7, D.length]].map(([w, h, n]) => { const g = new THREE.SphereGeometry(1, w, h), d = new THREE.InstancedMesh(g, M.dew, n); own.push(g); d.name = 'dew'; d.frustumCulled = false; group.add(d); return d }) : []
  const dew = (x: number, z: number) => { if (!D.length) return; for (let i = 0; i < D.length; i++) q[i] = (D[i].p.x - x) ** 2 + (D[i].p.z - z) ** 2; ord.sort((a, b) => q[a] - q[b]); let n = 0, f = 0; for (const i of ord) { const d = D[i]; if (q[i] > 330 * 330) break; m4.makeScale(d.r, d.r * 0.9, d.r).setPosition(d.p); if (n < 26 && q[i] < 50 * 50) dews[0].setMatrixAt(n++, m4); else dews[1].setMatrixAt(f++, m4) } dews[0].count = n; dews[1].count = f; for (const k of dews) { k.instanceMatrix.clearUpdateRanges(); k.instanceMatrix.addUpdateRange(0, k.count * 16); k.instanceMatrix.needsUpdate = true } }; dew(0, 0)
  return { group, far, dew, lod, dispose: () => { own.forEach((g) => g.dispose()); group.traverse((o) => { if ((o as THREE.InstancedMesh).isInstancedMesh) (o as THREE.InstancedMesh).dispose() }) } }
}

const LM = new THREE.Matrix4(), LQ = new THREE.Quaternion(), LE = new THREE.Euler(), LS = V(), LP = V(), LC = new THREE.Color()
/** 玩家周圍的沙粒、土塊與苔芽：格子雜湊決定位置，走到哪裡都一樣 */
export class Litter {
  grains: THREE.InstancedMesh; tiny: THREE.InstancedMesh; big: THREE.InstancedMesh; shoots: THREE.InstancedMesh; private cx = 1e9; private cz = 1e9; max = 1000; maxS = 520; maxB = 150; dens = 1; rad = 92
  constructor(scene: THREE.Object3D) {
    const mk = (d: number, n: number) => { const g = sphere(d).clone(), p = g.attributes.position, v = V(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); v.multiplyScalar(1 + 0.24 * noise2(v.x * 2.1 + 5, v.y * 2.1 + v.z * 1.7) + (d > 1 ? 0.07 * noise2(v.x * 6 + v.y * 3, v.z * 6 - v.y * 4) : 0)); p.setXYZ(i, v.x, v.y * 0.8, v.z) } g.computeVertexNormals(); const m = new THREE.InstancedMesh(g, M.grain, n); m.setColorAt(0, new THREE.Color()); return m }
    this.grains = mk(1, 400); this.tiny = mk(0, this.max); this.big = mk(2, 150); this.big.customDepthMaterial = instDepthC
    const b = new Buf(), r = rng(5)
    // 苔芽：繞莖螺旋排列的細長小葉，每片兩節，尖端外翻
    for (let i = 0; i < 24; i++) { const u = i / 24, a = i * 2.4, h = 0.25 + u * 2.7, l = lerp(1.0, 0.55, u), up = lerp(0.35, 1.1, u), w = 0.085, ca = Math.cos(a), sa = Math.sin(a), k = b.p.length / 3; for (const [t, ww, y] of [[0.04, 1, 0], [0.55, 0.85, 0.62], [1, 0, 0.85]]) for (const q of ww ? [-1, 1] : [0]) { b.p.push(ca * l * t - sa * w * ww * q, h + y * l * up, sa * l * t + ca * w * ww * q); b.n.push(ca * -0.35 - sa * q * 0.3, 0.88, sa * -0.35 + ca * q * 0.3); const e = lerp(0.45, 1.25, t) * lerp(0.7, 1.1, u); b.c.push(0.2 * e, 0.36 * e, 0.06 * e) } b.i.push(k, k + 1, k + 2, k + 1, k + 3, k + 2, k + 2, k + 3, k + 4) }
    this.shoots = new THREE.InstancedMesh(b.geo(), M.shoot, this.maxS)
    this.grains.name = 'grains'; this.tiny.name = 'tinyGrains'; this.big.name = 'bigGrains'; this.shoots.name = 'shoots'; for (const m of [this.grains, this.tiny, this.big, this.shoots]) { m.frustumCulled = false; m.receiveShadow = true; m.count = 0; scene.add(m) }
  }
  /** 重排之後一格只送一群：不讓整批沙粒擠在同一格上傳 */
  private due = 4; private num = [0, 0, 0, 0]; private all: THREE.InstancedMesh[] = []
  private push(k: number) { const M = this.all[k], n = this.num[k]; M.count = n; send(M.instanceMatrix, n); if (M.instanceColor) send(M.instanceColor, n) }
  update(x: number, z: number) {
    const C = 14, cx = Math.floor(x / C), cz = Math.floor(z / C); if (this.due < 4) { this.push(this.due++); return } if (cx === this.cx && cz === this.cz) return; const jump = this.cx === 1e9; this.cx = cx; this.cz = cz
    const m = LM, q = LQ, e = LE, s = LS, p = LP, c = LC, R = Math.ceil(this.rad / C); let n = 0, ns = 0, nb = 0, nt = 0
    for (let ring = 0; ring <= R; ring++) for (let j = -ring; j <= ring; j++) for (let i = -ring; i <= ring; i++) {
      if (Math.max(Math.abs(i), Math.abs(j)) !== ring || hyp(i, j) > R) continue
      const X = cx + i, Z = cz + j, r = rng((Math.imul(X, 73856093) ^ Math.imul(Z, 19349663)) >>> 0), mx = (X + 0.5) * C, mz = (Z + 0.5) * C, sd = mask.sand(mx, mz), ms = mask.moss(mx, mz), kit = MAP.id === 'kitchen', soil = kit ? 0 : 1, nd = hyp(mx, mz), dirty = kit ? smooth(0.1, 0.5, noise2(mx * 0.02 + 9, mz * 0.02)) * 1.6 + smooth(64, 20, nd) * 5 + 0.5 : 0, cnt = kit ? Math.round(dirty * (0.5 + 0.5 * this.dens)) : Math.round((sd > 0.4 ? 9 : 5) * this.dens * (ring < 4 ? 1.5 : 1))
      for (let k = 0; k < cnt && n + nt < this.max; k++) {
        p.set((X + r()) * C, 0, (Z + r()) * C); const sz = (0.25 + r() ** 3 * (sd > 0.4 ? 0.9 : 1.5)), t = r(); p.y = groundH(p.x, p.z) + sz * 0.25; if (MAP.id !== 'yard' && (wet(p.x, p.z) < 2 || (soil && onPad(p.x, p.z)))) continue
        e.set(r() * 6, r() * 6, r() * 6); s.set(sz, sz * (0.7 + r() * 0.4), sz * (0.8 + r() * 0.5)); const B = (ring < 3 || (sz > 0.7 && ring < 5)) && nb < this.maxB, near = ring < (this.dens > 0.7 ? 4 : 3) && n < 400, G = B ? this.big : near ? this.grains : this.tiny, gi = B ? nb++ : near ? n++ : nt++; G.setMatrixAt(gi, m.compose(p, q.setFromEuler(e), s))
        if (!soil) { if (nd < 40 && t < 0.8) c.setRGB(0.4 + t * 0.2, 0.33 + t * 0.15, 0.26 + t * 0.1); else if (t < 0.5) c.setRGB(0.86, 0.52, 0.2); else if (t < 0.78) c.setRGB(0.95, 0.85, 0.66); else if (t < 0.9) c.setRGB(1.1, 1.08, 1.04); else c.setRGB(0.16, 0.08, 0.04) }
        else if (t < (sd > 0.4 ? 0.55 : 0.2)) c.setRGB(0.72, 0.64, 0.5); else if (t < 0.7) c.setRGB(0.42, 0.27, 0.14); else if (sd > 0.4) c.setRGB(0.3, 0.27, 0.25); else c.setRGB(0.1, 0.065, 0.04)
        G.setColorAt(gi, c)
      }
      if (ms > 0.45) for (let k = 0; k < 12 * this.dens && ns < this.maxS * this.dens; k++) { p.set((X + r()) * C, 0, (Z + r()) * C); if (MAP.id === 'pot' && onPad(p.x, p.z)) continue; p.y = groundH(p.x, p.z) - 0.3; const h = 0.55 + r() * 0.85; e.set((r() - 0.5) * 0.5, r() * 6, (r() - 0.5) * 0.5); this.shoots.setMatrixAt(ns++, m.compose(p, q.setFromEuler(e), s.set(h, h, h))) }
    }
    if (!this.all.length) this.all = [this.big, this.grains, this.tiny, this.shoots]; const N = this.num; N[0] = nb; N[1] = n; N[2] = nt; N[3] = ns; this.due = 0; if (jump) while (this.due < 4) this.push(this.due++)
  }
  force() { this.cx = 1e9 }
}
export { swayX }
