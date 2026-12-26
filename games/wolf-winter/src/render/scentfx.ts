import * as THREE from 'three'
import { GLSL_COMMON, U } from './shared'
import { height } from './field'

/** 氣味絲帶：每個來源留下帶時間的軌跡點；越舊越淡、越被風推離原路。只在按住嗅聞時畫。 */
export type ScentKind = 'deer' | 'weak' | 'mate' | 'rival' | 'bear' | 'pup' | 'kill' | 'hare' | 'musk' | 'lone'
const COL: Record<ScentKind, number> = { deer: 0xf0a94a, weak: 0xffd76a, mate: 0x7fd6ff, rival: 0xc06cff, bear: 0xff5136, pup: 0x9dffb0, kill: 0xff8c5a, hare: 0xfff0c8, musk: 0xd98a4e, lone: 0x6fe0c0 }
const LIFE: Record<ScentKind, number> = { deer: 260, weak: 300, mate: 420, rival: 260, bear: 90, pup: 200, kill: 400, hare: 150, musk: 320, lone: 300 }
const MAXP = 72
export class ScentTrail { pts: { x: number; y: number; z: number; t: number }[] = []; live = true; constructor(public kind: ScentKind, public phase = Math.random() * 10) {} }
export class ScentFX {
  trails: ScentTrail[] = []; private mesh: THREE.Mesh; private g = new THREE.BufferGeometry(); private P: Float32Array; private T: Float32Array; private D: Float32Array; private C: Float32Array; private maxR: number
  range = 95; time = 0
  constructor(scene: THREE.Scene, maxRibbons = 26) {
    this.maxR = maxRibbons; const nv = maxRibbons * MAXP * 2; this.P = new Float32Array(nv * 3); this.T = new Float32Array(nv * 3); this.D = new Float32Array(nv * 4); this.C = new Float32Array(nv * 3)
    const dyn = (a: Float32Array, n: number) => { const b = new THREE.BufferAttribute(a, n); b.setUsage(THREE.DynamicDrawUsage); return b }
    this.g.setAttribute('position', dyn(this.P, 3)); this.g.setAttribute('tan', dyn(this.T, 3)); this.g.setAttribute('d', dyn(this.D, 4)); this.g.setAttribute('col', dyn(this.C, 3)); this.g.setIndex(new THREE.BufferAttribute(new Uint32Array(maxRibbons * (MAXP - 1) * 6), 1)); this.g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e6)
    const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.NormalBlending, uniforms: { ...U, uDim: { value: 1 } } as any,
      vertexShader: `${GLSL_COMMON} attribute vec3 tan, col; attribute vec4 d; varying vec4 k; varying vec3 c; varying float dist; void main(){ // d: 側 ±1、寬、年齡 0–1、沿帶距離
          vec3 p = position; float wob = d.z; p.y += sin(d.w * .55 + uTime * .8) * .10 + sin(d.w * 1.3 - uTime * 1.1) * .05 * (1. + wob * 2.); vec3 v = normalize(cameraPosition - p); vec3 cr = cross(normalize(tan + 1e-5), v); cr *= clamp(cr.y * 3., -1., 1.); vec3 up = normalize(mix(vec3(0., 1., 0.), cr, .45 + .3 * sin(d.w * .35 + uTime * .3))); float tw = .55 + .45 * sin(d.w * .42 + uTime * .55);
          p += up * d.x * d.y * (.45 + .75 * tw); dist = length(cameraPosition - p); k = d; c = col; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,
      fragmentShader: `${GLSL_COMMON} varying vec4 k; varying vec3 c; varying float dist;
        #include <common>
        void main(){ float e = 1. - abs(k.x); float n = texture2D(uNoise, vec2(k.w * .035 - uTime * .07, k.x * .11 + k.w * .004)).r; float f = texture2D(uNoise, vec2(k.w * .012 - uTime * .035, k.x * .42)).b; float th = pow(f, 5.) * 1.7; float a = smoothstep(0., .55, e) * (.16 + th + smoothstep(.45, .8, n) * .45); float age = k.z; a *= pow(1. - age, 1.5) * mix(1., smoothstep(age * .85, age * .85 + .35, n), .85) ; a *= smoothstep(2.2, 8., dist) * smoothstep(120., 60., dist) * uScent;
          gl_FragColor = vec4(c * (.42 + th * 1.2), min(1., a * 1.5));   // 不用疊加：大太陽的白雪上也要看得見
        #include <colorspace_fragment>
        }` })
    this.mesh = new THREE.Mesh(this.g, m); this.mesh.frustumCulled = false; this.mesh.renderOrder = 90; this.mesh.visible = false; scene.add(this.mesh)
  }
  add(kind: ScentKind) { const t = new ScentTrail(kind); this.trails.push(t); return t }
  remove(t: ScentTrail | undefined | null) { if (t) this.trails = this.trails.filter((q) => q !== t) }
  drop(t: ScentTrail, x: number, z: number, gap = 1.4) { const l = t.pts[t.pts.length - 1]; if (l && Math.hypot(l.x - x, l.z - z) < gap) { l.t = this.time; return } t.pts.push({ x, y: height(x, z), z, t: this.time }); if (t.pts.length > 400) t.pts.shift() }
  /** 預先鋪一條舊氣味（從 a 到 b，越靠 b 越新） */
  lay(t: ScentTrail, path: [number, number][], oldAge: number, newAge: number, step = 1.8) { let L = 0; for (let i = 1; i < path.length; i++) L += Math.hypot(path[i][0] - path[i - 1][0], path[i][1] - path[i - 1][1]); let s = 0; for (let i = 1; i < path.length; i++) { const [ax, az] = path[i - 1], [bx, bz] = path[i], l = Math.hypot(bx - ax, bz - az), n = Math.max(1, Math.round(l / step)); for (let k = 0; k < n; k++) { const u = k / n, x = ax + (bx - ax) * u + Math.sin((s + l * u) * .21) * 1.2, z = az + (bz - az) * u + Math.cos((s + l * u) * .17) * 1.2; t.pts.push({ x, y: height(x, z), z, t: this.time - (oldAge + (newAge - oldAge) * (s + l * u) / L) }) } s += l } }
  update(dt: number, cam: THREE.Vector3) {
    this.time += dt; this.mesh.visible = U.uScent.value > .01; if (!this.mesh.visible) return
    const w = U.uWind.value, st = 1 + U.uFog.value.z * 2.2; let r = 0, vi = 0, ii = 0; const I = this.g.index!.array as Uint32Array; const col = new THREE.Color()
    for (const t of this.trails) {
      const life = LIFE[t.kind] / st; if (r >= this.maxR) break; const vis: { x: number; y: number; z: number; a: number }[] = []; col.setHex(COL[t.kind])
      const flush = () => { if (vis.length > 4 && r < this.maxR) { for (let q = 0; q < 3; q++) for (const f of [0, 1]) for (let i = 1 + f; i < vis.length - 1; i += 2) { const a = vis[i - 1], b = vis[i], c = vis[i + 1]; b.x = b.x * .4 + (a.x + c.x) * .3; b.y = b.y * .4 + (a.y + c.y) * .3; b.z = b.z * .4 + (a.z + c.z) * .3 } let s = t.phase * 10; const b = vi; const wd = t.kind === 'deer' || t.kind === 'pup' ? .30 : t.kind === 'hare' ? .20 : t.kind === 'bear' ? .75 : .42
          for (let i = 0; i < vis.length; i++) { const p = vis[i], n = vis[Math.min(i + 2, vis.length - 1)], q = vis[Math.max(i - 2, 0)]; const tx = n.x - q.x, ty = n.y - q.y, tz = n.z - q.z; if (i) s += Math.hypot(p.x - vis[i - 1].x, p.z - vis[i - 1].z); const end = Math.min(1, Math.min(i, vis.length - 1 - i) / 7 + .02)
            for (const sd of [-1, 1]) { this.P.set([p.x, p.y, p.z], vi * 3); this.T.set([tx, ty, tz], vi * 3); this.D.set([sd, wd * (1 + p.a * 1.7), Math.min(1, p.a + (1 - end)), s], vi * 4); this.C.set([col.r, col.g, col.b], vi * 3); vi++ } }
          for (let i = 0; i < vis.length - 1; i++) { const k = b + i * 2; I[ii++] = k; I[ii++] = k + 2; I[ii++] = k + 1; I[ii++] = k + 1; I[ii++] = k + 2; I[ii++] = k + 3 } r++ } vis.length = 0 }
      for (let i = t.pts.length - 1; i >= 0; i--) { const p = t.pts[i], a = (this.time - p.t) / life; if (a >= 1) continue; const dr = a * life * .028; const x = p.x + w.x * dr * .35 + Math.sin(p.z * .3 + p.t) * a * 1.1, z = p.z + w.z * dr * .35 + Math.cos(p.x * .3 + p.t) * a * 1.1; if (Math.hypot(x - cam.x, z - cam.z) > this.range) { flush(); continue } const l = vis[vis.length - 1]; const gd = l ? Math.hypot(l.x - x, l.z - z) : 0; if (gd > 14) flush(); else if (l && gd > 3) { const m = Math.floor(gd / 1.8), l0 = { ...l }, y1 = Math.max(p.y, height(x, z)) + .62 + a * .5; for (let q = 1; q <= m && vis.length < MAXP - 1; q++) { const u = q / (m + 1), xx = l0.x + (x - l0.x) * u, zz = l0.z + (z - l0.z) * u; vis.push({ x: xx, z: zz, y: Math.max(l0.y + (y1 - l0.y) * u, height(xx, zz) + .5), a: l0.a + (a - l0.a) * u }) } } vis.push({ x, y: Math.max(p.y, height(x, z)) + .62 + a * .5, z, a }); if (vis.length >= MAXP) { const k = vis[vis.length - 1]; flush(); vis.push(k) } }
      flush()
    }
    this.g.setDrawRange(0, ii); for (const n of ['position', 'tan', 'd', 'col']) this.g.attributes[n].needsUpdate = true; this.g.index!.needsUpdate = true
  }
}
