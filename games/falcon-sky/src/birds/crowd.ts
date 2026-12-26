import * as THREE from 'three'
import { ATMOS_PARS, G, inject } from '../world/atmos'
import { Bird, type BirdSpec, restPose } from './bird'
import { spec } from './species'
import { coat } from './coat'
import { run, type Job } from '../core/slice'

const F = 12, GLIDE = 12, LIMP = 13, ROWS = 14
interface Baked { b: Bird; tP: THREE.DataTexture; tN: THREE.DataTexture }
/** 一群同種的鳥：把精細骨架的動作烘成頂點動畫貼圖，再實例化一次畫完 */
class Batch {
  mesh: THREE.Mesh; n = 0
  private a: Float32Array; private ib: THREE.InstancedInterleavedBuffer; private geo: THREE.InstancedBufferGeometry
  /** 把動作烘成貼圖：一次一個姿勢，中間可以停 */
  static *bake(sp: BirdSpec, o: { dihedral?: number; amp?: number }, lod: number): Job<Baked> {
    const b = yield* Bird.make(sp, lod), V = b.mesh.geometry.attributes.position.count
    const pos = new Float32Array(V * 4 * ROWS), nor = new Float32Array(V * 4 * ROWS), P = b.pose; yield
    for (let f = 0; f < ROWS; f++) {
      Object.assign(P, restPose(), { dihedral: o.dihedral ?? .1, spread: .25 })
      if (f < F) { P.phase = f / F * Math.PI * 2; P.amp = o.amp ?? .85 } else if (f === LIMP) { P.fold = .62; P.dihedral = .9; P.spread = .5 }
      b.apply(0); b.snapshot(pos, nor, f * V * 4); yield
    }
    const T: THREE.DataTexture[] = []; for (const x of [pos, nor]) { const h = new Uint16Array(x.length); for (let i = 0; i < x.length; i++) { h[i] = THREE.DataUtils.toHalfFloat(x[i]); if ((i & 16383) === 16383) yield } const t = new THREE.DataTexture(h, V, ROWS, THREE.RGBAFormat, THREE.HalfFloatType); t.needsUpdate = true; T.push(t) }
    return { b, tP: T[0], tN: T[1] }
  }
  constructor(sp: BirdSpec, readonly cap: number, { b, tP, tN }: Baked) {
    const src = b.mesh.geometry
    const g = this.geo = new THREE.InstancedBufferGeometry(); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1.2); g.index = src.index; g.setAttribute('position', src.attributes.position); g.setAttribute('normal', src.attributes.normal); g.setAttribute('uv', src.attributes.uv); g.setAttribute('color', src.attributes.color)
    this.a = new Float32Array(cap * 11); this.ib = new THREE.InstancedInterleavedBuffer(this.a, 11); this.ib.setUsage(THREE.DynamicDrawUsage)
    g.setAttribute('iP', new THREE.InterleavedBufferAttribute(this.ib, 3, 0)); g.setAttribute('iR', new THREE.InterleavedBufferAttribute(this.ib, 4, 3)); g.setAttribute('iF', new THREE.InterleavedBufferAttribute(this.ib, 4, 7)); g.instanceCount = 0
    const pale = sp === spec('crow') ? '0.0' : '1.0'
    const mat = new THREE.MeshLambertMaterial({ map: coat(sp), vertexColors: true, alphaTest: .42 })
    mat.onBeforeCompile = s => {
      inject(s); s.uniforms.tP = { value: tP }; s.uniforms.tN2 = { value: tN }
      s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
attribute vec3 iP; attribute vec4 iR, iF; uniform highp sampler2D tP, tN2; varying vec3 vWp, vWn; varying float vFar;
vec3 qr(vec4 q, vec3 v){ return v + 2.0 * cross(q.xyz, cross(q.xyz, v) + q.w * v); }
vec3 vat(sampler2D t){ float f = fract(iF.x) * 12.0; int a = int(f), b = (a + 1) % 12; vec3 fl = mix(texelFetch(t, ivec2(gl_VertexID, a), 0).xyz, texelFetch(t, ivec2(gl_VertexID, b), 0).xyz, fract(f));
  fl = mix(fl, texelFetch(t, ivec2(gl_VertexID, 12), 0).xyz, iF.y); return mix(fl, texelFetch(t, ivec2(gl_VertexID, 13), 0).xyz, iF.z); }`)
        .replace('#include <beginnormal_vertex>', `vec3 objectNormal = qr(iR, normalize(vat(tN2))); vWn = objectNormal;`)
        .replace('#include <begin_vertex>', `vec3 transformed = iP + qr(iR, vat(tP)) * iF.w * mix(1.0, 4.4, clamp((distance(cameraPosition, iP) - 7.0) / 88.0, 0.0, 1.0));   // 遠處放大一點，才看得出是一隻鳥
 vFar = smoothstep(25.0, 110.0, distance(cameraPosition, iP)) * smoothstep(0.0, 14.0, cameraPosition.y - iP.y);
 vWp = transformed;`)
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 vWp, vWn; varying float vFar;`)
        .replace('#include <lights_fragment_begin>', `#include <lights_fragment_begin>
{ float sh = mix(auxAt(vWp.xz).r, 1.0, smoothstep(0.0, 90.0, vWp.y - 170.0)) * cloudShade(vWp.xz); reflectedLight.directDiffuse *= sh;
  float back = max(-dot(normalize(vWn), uSunDir), 0.0);
  reflectedLight.indirectDiffuse += diffuseColor.rgb * (mix(uAmbGround, uAmbSky, normalize(vWn).y * .5 + .5) + uSunCol * .07 * back * sh) + vFar * ${pale} * (uHorizon * .5 + uAmbSky * .3); }`)   // vFar：從上面看遠處的鳥要提亮，才不會溶進海面
    }
    this.mesh = new THREE.Mesh(g, mat); this.mesh.frustumCulled = false; this.mesh.visible = false
    src.dispose; b.mesh.material && (b.mesh.material as THREE.Material).dispose()
  }
  get tris() { return this.geo.index!.count / 3 }
  begin() { this.n = 0 }
  /** wing 0..1 拍翅相位、glide 滑翔比例、limp 垂軟比例 */
  add(p: THREE.Vector3, q: THREE.Quaternion, wing: number, glide = 0, limp = 0, size = 1) {
    if (this.n >= this.cap) return
    const a = this.a, o = this.n++ * 11; a[o] = p.x; a[o + 1] = p.y; a[o + 2] = p.z; a[o + 3] = q.x; a[o + 4] = q.y; a[o + 5] = q.z; a[o + 6] = q.w; a[o + 7] = wing; a[o + 8] = glide; a[o + 9] = limp; a[o + 10] = size
  }
  end() { this.geo.instanceCount = this.n; this.mesh.visible = this.n > 0; this.ib.clearUpdateRanges(); this.ib.addUpdateRange(0, this.n * 11); this.ib.needsUpdate = true }
}
/** 一群同種的鳥：近的用細模型，遠到只剩幾個像素的換成約六分之一面數的遠景模型 */
export class Crowd {
  /** 這一格的鏡頭位置，由 stage 設定 */
  static eye = new THREE.Vector3()
  readonly mesh = new THREE.Group(); readonly far2: number; private near: Batch; private far: Batch
  static *make(sp: BirdSpec, cap: number, o: { dihedral?: number; amp?: number } = {}): Job<Crowd> { const a = yield* Batch.bake(sp, o, 1); yield; const b = yield* Batch.bake(sp, o, 2); yield; return new Crowd(sp, cap, o, [a, b]) }
  constructor(sp: BirdSpec, readonly cap: number, o: { dihedral?: number; amp?: number } = {}, L?: Baked[]) {
    L ??= [run(Batch.bake(sp, o, 1)), run(Batch.bake(sp, o, 2))]; this.near = new Batch(sp, cap, L[0]); this.far = new Batch(sp, cap, L[1]); this.mesh.add(this.near.mesh, this.far.mesh)
    const w = sp.wing; this.far2 = (110 * (w.S[0] + w.hum + w.fore + w.hand + w.pri[1]) * sp.scale) ** 2   // 翼展的 55 倍遠，大約剩 8 個像素寬
  }
  get n() { return this.near.n + this.far.n }
  begin() { this.near.begin(); this.far.begin() }
  add(p: THREE.Vector3, q: THREE.Quaternion, wing: number, glide = 0, limp = 0, size = 1) { (p.distanceToSquared(Crowd.eye) > this.far2 ? this.far : this.near).add(p, q, wing, glide, limp, size) }
  end() { this.near.end(); this.far.end() }
}
const f = new THREE.Vector3(), u = new THREE.Vector3(), r = new THREE.Vector3(), m = new THREE.Matrix4()
/** 依飛行方向與側傾角求姿態（+z 前） */
export function orient(vel: THREE.Vector3, bank: number, out: THREE.Quaternion, pitchUp = 0) {
  f.copy(vel).normalize(); r.set(f.z, 0, -f.x); if (r.lengthSq() < 1e-5) r.set(1, 0, 0); r.normalize(); u.crossVectors(f, r).normalize()
  if (pitchUp) { f.multiplyScalar(Math.cos(pitchUp)).addScaledVector(u, Math.sin(pitchUp)).normalize(); u.crossVectors(f, r).normalize() }
  const c = Math.cos(bank), s = Math.sin(bank), rx = r.x * c + u.x * s, ry = r.y * c + u.y * s, rz = r.z * c + u.z * s
  u.set(u.x * c - r.x * s, u.y * c - r.y * s, u.z * c - r.z * s); r.set(rx, ry, rz)
  return out.setFromRotationMatrix(m.makeBasis(r, u, f))
}
void GLIDE

/** 椋鳥大群：每隻只有十幾個三角形，翅膀在著色器裡拍；靠近鏡頭的幾十隻換成精細的 Crowd */
export class Swarm {
  mesh: THREE.Mesh; private a: Float32Array; private ib: THREE.InstancedInterleavedBuffer; private geo = new THREE.InstancedBufferGeometry()
  constructor(readonly cap: number) {
    // 單位：半翼展 = 1；w = 拍翅權重
    const V: number[][] = [[0, 0, .62, 0], [.13, 0, .18, 0], [-.13, 0, .18, 0], [0, .10, .12, 0], [0, -.11, .10, 0], [0, 0, -.42, 0], [.15, 0, -.62, 0], [-.15, 0, -.62, 0], [.50, 0, .20, .5], [1, 0, -.18, 1], [.46, 0, -.10, .5], [-.50, 0, .20, .5], [-1, 0, -.18, 1], [-.46, 0, -.10, .5], [.10, 0, -.12, 0], [-.10, 0, -.12, 0]]
    const I = [0, 1, 3, 0, 3, 2, 0, 4, 1, 0, 2, 4, 1, 5, 3, 3, 5, 2, 1, 4, 5, 2, 5, 4, 5, 6, 7, 1, 8, 10, 1, 10, 14, 8, 9, 10, 2, 13, 11, 2, 15, 13, 11, 13, 12]
    const g = this.geo; g.setAttribute('position', new THREE.Float32BufferAttribute(V.flatMap(v => v.slice(0, 3)), 3)); g.setAttribute('aW', new THREE.Float32BufferAttribute(V.map(v => v[3]), 1)); g.setIndex(I)
    this.a = new Float32Array(cap * 7); this.ib = new THREE.InstancedInterleavedBuffer(this.a, 7); this.ib.setUsage(THREE.DynamicDrawUsage); g.setAttribute('iP', new THREE.InterleavedBufferAttribute(this.ib, 4, 0)); g.setAttribute('iD', new THREE.InterleavedBufferAttribute(this.ib, 3, 4)); g.instanceCount = 0
    this.mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({
      uniforms: { ...G }, side: THREE.DoubleSide,
      vertexShader: `attribute float aW; attribute vec4 iP; attribute vec3 iD; uniform float uTime; uniform vec3 uSunDir; varying vec3 vW; varying float vL;
void main(){ vec3 f = normalize(iD + vec3(1e-4)), r = normalize(cross(vec3(0.0, 1.0, 0.0), f)), u = cross(f, r); float s = .19 * mix(1.7, 6.5, smoothstep(24.0, 260.0, distance(cameraPosition, iP.xyz)));
  float ph = iP.w * 6.283, fl = sin(uTime * 62.0 + ph) * step(.25, fract(uTime * .45 + iP.w * 3.0)); vec3 p = position; p.y += aW * fl * .55; p.x *= 1.0 - abs(fl) * aW * .18; p.z *= 1.0;
  float bk = sin(uTime * .8 + iP.w * 9.0) * .4; vec3 r2 = r * cos(bk) + u * sin(bk), u2 = u * cos(bk) - r * sin(bk); vW = iP.xyz + (r2 * p.x + u2 * p.y + f * p.z) * s; vL = max(dot(u2, uSunDir), 0.0) * .8 + .2 + .9 * pow(max(dot(normalize(u2 + r2 * fl * .5), normalize(uSunDir + normalize(cameraPosition - iP.xyz))), 0.0), 12.0); gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0); }`,
      fragmentShader: `varying vec3 vW; varying float vL; ${ATMOS_PARS}
void main(){ vec3 c = vec3(.022, .019, .021) * (uSunCol * vL + uAmbSky * .9); gl_FragColor = vec4(applyAtmos(c, vW - cameraPosition, cameraPosition), 1.0); }`,
    }))
    this.mesh.frustumCulled = false; this.mesh.visible = false
  }
  /** p、d：每隻三個數；near 內的交給 give 畫精細版 */
  update(n: number, p: Float32Array, d: Float32Array, cam: THREE.Vector3, near: number, give: (i: number) => boolean) {
    let m = 0; const a = this.a, N2 = near * near
    for (let i = 0; i < n; i++) { const j = i * 3, x = p[j], y = p[j + 1], z = p[j + 2], dx = x - cam.x, dy = y - cam.y, dz = z - cam.z; if (dx * dx + dy * dy + dz * dz < N2 && give(i)) continue; const o = m++ * 7; a[o] = x; a[o + 1] = y; a[o + 2] = z; a[o + 3] = (i * .618) % 1; a[o + 4] = d[j]; a[o + 5] = d[j + 1]; a[o + 6] = d[j + 2] }
    this.geo.instanceCount = m; this.mesh.visible = m > 0; this.ib.clearUpdateRanges(); this.ib.addUpdateRange(0, m * 7); this.ib.needsUpdate = true
  }
  off() { this.geo.instanceCount = 0; this.mesh.visible = false }
}
