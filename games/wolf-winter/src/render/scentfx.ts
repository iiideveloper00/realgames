import * as THREE from 'three'
import { GLSL_COMMON, U } from './shared'
import { height } from './field'
import { hyp } from '../core/num'

/** 氣味絲帶：每個來源留下帶時間的軌跡點；越舊越淡、越被風推離原路。只在按住嗅聞時畫。 */
export type ScentKind = 'deer' | 'weak' | 'mate' | 'rival' | 'bear' | 'pup' | 'kill' | 'hare' | 'musk' | 'lone'
const COL: Record<ScentKind, number> = { deer: 0xf0a94a, weak: 0xffd76a, mate: 0x7fd6ff, rival: 0xc06cff, bear: 0xff5136, pup: 0x9dffb0, kill: 0xff8c5a, hare: 0xfff0c8, musk: 0xd98a4e, lone: 0x6fe0c0 }
const LIFE: Record<ScentKind, number> = { deer: 260, weak: 300, mate: 420, rival: 260, bear: 90, pup: 200, kill: 400, hare: 150, musk: 320, lone: 300 }
const MAXP = 72, ST = 8, KINDS = Object.keys(COL) as ScentKind[]; /** 一格最多重算幾條帶子（每條最多 4.6 KB） */ const TURN = 8
export class ScentTrail { fixed = false; pts: { x: number; y: number; z: number; t: number }[] = []; live = true; /** 這一格還在名單上 */ seen = 0; constructor(public kind: ScentKind, public phase = Math.random() * 10) {} }
export class ScentFX {
  trails: ScentTrail[] = []; private mesh: THREE.Mesh; private g = new THREE.BufferGeometry(); private F: Float32Array; private ib: THREE.InterleavedBuffer; private maxR: number
  /** 每條帶子有固定的位置：是誰的、上次有幾點、這一輪重算過沒 */ private slots: { own: ScentTrail | null; n: number; hot: boolean }[] = []; private at = 0; private tick = 0; private done = 0
  range = 95; time = 0
  constructor(scene: THREE.Scene, maxRibbons = 26) {
    // 每個頂點 8 個數：位置 xyz、寬（正負＝哪一側）、種類×2＋年齡、沿帶距離、走向、坡度。索引固定不變，只送重算過的那幾條
    this.maxR = maxRibbons; const nv = maxRibbons * MAXP * 2; this.F = new Float32Array(nv * ST); this.ib = new THREE.InterleavedBuffer(this.F, ST); this.ib.setUsage(THREE.DynamicDrawUsage); for (let i = 0; i < maxRibbons; i++) this.slots.push({ own: null, n: 0, hot: false })
    const I = new Uint16Array(maxRibbons * (MAXP - 1) * 6); let ii = 0; for (let r = 0; r < maxRibbons; r++) for (let i = 0; i < MAXP - 1; i++) { const k = (r * MAXP + i) * 2; I[ii++] = k; I[ii++] = k + 2; I[ii++] = k + 1; I[ii++] = k + 1; I[ii++] = k + 2; I[ii++] = k + 3 }
    this.g.setAttribute('position', new THREE.InterleavedBufferAttribute(this.ib, 3, 0)); this.g.setAttribute('e', new THREE.InterleavedBufferAttribute(this.ib, 4, 3)); this.g.setAttribute('sl', new THREE.InterleavedBufferAttribute(this.ib, 1, 7)); this.g.setIndex(new THREE.BufferAttribute(I, 1)); this.g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e6)
    const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.NormalBlending, uniforms: { ...U, uCol: { value: KINDS.map((k) => new THREE.Color().setHex(COL[k])) } } as any,
      vertexShader: `${GLSL_COMMON} attribute vec4 e; attribute float sl; uniform vec3 uCol[${KINDS.length}]; varying vec4 k; varying vec3 c; varying float dist; void main(){ // d: 側 ±1、寬、年齡 0–1、沿帶距離
          float kd = floor(e.y * .5); vec4 d = vec4(sign(e.x), abs(e.x), e.y - kd * 2., e.z); vec3 tan = vec3(sin(e.w), sl, cos(e.w));
          vec3 p = position; float wob = d.z; p.y += sin(d.w * .55 + uTime * .8) * .10 + sin(d.w * 1.3 - uTime * 1.1) * .05 * (1. + wob * 2.); vec3 v = normalize(cameraPosition - p); vec3 cr = cross(normalize(tan), v); cr *= clamp(cr.y * 3., -1., 1.); vec3 up = normalize(mix(vec3(0., 1., 0.), cr, .45 + .3 * sin(d.w * .35 + uTime * .3))); float tw = .55 + .45 * sin(d.w * .42 + uTime * .55);
          p += up * d.x * d.y * (.45 + .75 * tw); dist = length(cameraPosition - p); k = d; c = uCol[int(kd + .5)]; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,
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
  drop(t: ScentTrail, x: number, z: number, gap = 1.4) { const l = t.pts[t.pts.length - 1]; if (l && hyp(l.x - x, l.z - z) < gap) { l.t = this.time; return } t.pts.push({ x, y: height(x, z), z, t: this.time }); if (t.pts.length > 400) t.pts.shift() }
  /** 預先鋪一條舊氣味（從 a 到 b，越靠 b 越新） */
  lay(t: ScentTrail, path: [number, number][], oldAge: number, newAge: number, step = 1.8) { let L = 0; for (let i = 1; i < path.length; i++) L += hyp(path[i][0] - path[i - 1][0], path[i][1] - path[i - 1][1]); let s = 0; for (let i = 1; i < path.length; i++) { const [ax, az] = path[i - 1], [bx, bz] = path[i], l = hyp(bx - ax, bz - az), n = Math.max(1, Math.round(l / step)); for (let k = 0; k < n; k++) { const u = k / n, x = ax + (bx - ax) * u + Math.sin((s + l * u) * .21) * 1.2, z = az + (bz - az) * u + Math.cos((s + l * u) * .17) * 1.2; t.pts.push({ x, y: height(x, z), z, t: this.time - (oldAge + (newAge - oldAge) * (s + l * u) / L) }) } s += l } }
  // 一段絲帶的暫存（x、y、z、新舊），重複使用
  private vis = new Float32Array(MAXP * 4); private n = 0
  private put(x: number, y: number, z: number, a: number) { const v = this.vis, k = this.n++ * 4; v[k] = x; v[k + 1] = y; v[k + 2] = z; v[k + 3] = a }
  /** 這條來源的下一個位置：先用自己原來的，不夠再拿空的 */
  private slot(t: ScentTrail) { const S = this.slots; let f = -1; for (let i = 0; i < S.length; i++) { if (S[i].own === t && !S[i].hot) return i; if (f < 0 && !S[i].own) f = i } return f }
  /** 收掉一個位置：兩側疊在一起就看不到 */
  private wipe(i: number) { const s = this.slots[i], o = i * MAXP * 2 * ST; s.own = null; s.hot = false; if (!s.n) return; this.F.fill(0, o, o + s.n * 2 * ST); this.ib.addUpdateRange(o, s.n * 2 * ST); s.n = 0 }
  private flush(t: ScentTrail) {
    const v = this.vis, n = this.n; this.n = 0; if (n < 5) return; const R = this.slot(t); if (R < 0) return; const F = this.F, S = this.slots[R], kd = KINDS.indexOf(t.kind) * 2
    for (let q = 0; q < 3; q++) for (let f = 0; f < 2; f++) for (let i = 1 + f; i < n - 1; i += 2) { const k = i * 4; v[k] = v[k] * .4 + (v[k - 4] + v[k + 4]) * .3; v[k + 1] = v[k + 1] * .4 + (v[k - 3] + v[k + 5]) * .3; v[k + 2] = v[k + 2] * .4 + (v[k - 2] + v[k + 6]) * .3 }
    let s = t.phase * 10, o = R * MAXP * 2 * ST; const o0 = o, wd = t.kind === 'deer' || t.kind === 'pup' ? .30 : t.kind === 'hare' ? .20 : t.kind === 'bear' ? .75 : .42
    for (let i = 0; i < n; i++) {
      const k = i * 4, e = Math.min(i + 2, n - 1) * 4, q = Math.max(i - 2, 0) * 4, tx = v[e] - v[q], ty = v[e + 1] - v[q + 1], tz = v[e + 2] - v[q + 2]; if (i) s += hyp(v[k] - v[k - 4], v[k + 2] - v[k - 2]); const end = Math.min(1, Math.min(i, n - 1 - i) / 7 + .02), a = v[k + 3], w = wd * (1 + a * 1.7), g = kd + Math.min(1, a + (1 - end)), yaw = Math.atan2(tx, tz), sl = ty / (hyp(tx, tz) || 1)
      for (let sd = -1; sd < 2; sd += 2) { F[o] = v[k]; F[o + 1] = v[k + 1]; F[o + 2] = v[k + 2]; F[o + 3] = sd * w; F[o + 4] = g; F[o + 5] = s; F[o + 6] = yaw; F[o + 7] = sl; o += ST }
    }
    // 收尾：後面用不到的點兩兩疊在最後一點上，面積是零
    const end = Math.max(S.n, Math.min(MAXP, n + 1)); for (let i = n; i < end; i++) for (let j = 0; j < 2; j++) { F.copyWithin(o, o - 2 * ST, o - ST); F[o + 3] = 0; o += ST }
    S.own = t; S.hot = true; S.n = n + 1 > MAXP ? MAXP : n + 1; this.ib.addUpdateRange(o0, o - o0); this.done++
  }
  update(dt: number, cam: THREE.Vector3) {
    this.time += dt; this.mesh.visible = U.uScent.value > .01; if (!this.mesh.visible) return
    const T = this.trails, S = this.slots, m = ++this.tick; for (let i = 0; i < T.length; i++) T[i].seen = m; for (let i = 0; i < S.length; i++) if (S[i].own && S[i].own!.seen !== m) this.wipe(i)   // 不在了的來源先收掉
    this.done = 0; for (let j = 0; j < T.length && this.done < TURN; j++) this.trace(T[this.at++ % T.length], cam)   // 帶子多的時候輪流：每條一秒還是更新二十次上下
    let top = 0; for (let i = 0; i < S.length; i++) if (S[i].own) top = i + 1; this.g.setDrawRange(0, top * (MAXP - 1) * 6); if (this.ib.updateRanges.length) this.ib.needsUpdate = true
  }
  private trace(t: ScentTrail, cam: THREE.Vector3) {
    const w = U.uWind.value, st = 1 + U.uFog.value.z * 2.2, v = this.vis, S = this.slots, life = LIFE[t.kind] / st; this.n = 0; for (let i = 0; i < S.length; i++) if (S[i].own === t) S[i].hot = false
    for (let i = t.pts.length - 1; i >= 0; i--) {
      const p = t.pts[i], a = t.fixed ? 0 : (this.time - p.t) / life; if (a >= 1) continue
      const dr = a * life * .028, x = p.x + w.x * dr * .35 + Math.sin(p.z * .3 + p.t) * a * 1.1, z = p.z + w.z * dr * .35 + Math.cos(p.x * .3 + p.t) * a * 1.1; if (hyp(x - cam.x, z - cam.z) > this.range) { this.flush(t); continue }
      const l = (this.n - 1) * 4, gd = l >= 0 ? hyp(v[l] - x, v[l + 2] - z) : 0
      if (gd > 14) this.flush(t); else if (l >= 0 && gd > 3) { const m = Math.floor(gd / 1.8), lx = v[l], ly = v[l + 1], lz = v[l + 2], la = v[l + 3], y1 = Math.max(p.y, height(x, z)) + .62 + a * .5; for (let q = 1; q <= m && this.n < MAXP - 1; q++) { const u = q / (m + 1), xx = lx + (x - lx) * u, zz = lz + (z - lz) * u; this.put(xx, Math.max(ly + (y1 - ly) * u, height(xx, zz) + .5), zz, la + (a - la) * u) } }
      this.put(x, Math.max(p.y, height(x, z)) + .62 + a * .5, z, a); if (this.n >= MAXP) { const k = (MAXP - 1) * 4, kx = v[k], ky = v[k + 1], kz = v[k + 2], ka = v[k + 3]; this.flush(t); this.put(kx, ky, kz, ka) }
    }
    this.flush(t); for (let i = 0; i < S.length; i++) if (S[i].own === t && !S[i].hot) this.wipe(i)
  }
}
