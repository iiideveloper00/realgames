import * as THREE from 'three'
import { G, clamp, fx, rng, TAU } from '../core/g'
import { ground } from '../world/terrain'
/** 塵土／水花／灰燼粒子、腳印、危險範圍地面標示、火山彈 */
type P = { x: number; y: number; z: number; vx: number; vy: number; vz: number; s: number; gs: number; t: number; life: number; a: number; c: number[]; g: number; rot: number }
const MAXP = 260, MAXD = 90, DUST = [0.42, 0.36, 0.29]
/** 只把用到的前 n 筆送進顯示卡 */
const part = (a: THREE.BufferAttribute, n: number) => { a.clearUpdateRanges(); a.addUpdateRange(0, n * a.itemSize); a.needsUpdate = true }
/** 火石：凹凸的黑殼，凹進去的地方透出紅熱（頂點色越暗越燙） */
function lump() { const g = new THREE.IcosahedronGeometry(1, 3), p = g.attributes.position, c = new Float32Array(p.count * 3); for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = Math.sin(x * 3.1 + 1) * Math.sin(y * 3.7 + 2) * Math.sin(z * 3.3) * 0.5 + Math.sin(x * 7.3 + z * 5.1) * Math.sin(y * 6.9) * 0.22; const s = 1 + k * 0.42; p.setXYZ(i, x * s, y * s * 0.86, z * s); c.fill(clamp(0.62 + k * 1.5), i * 3, i * 3 + 3) } g.setAttribute('color', new THREE.BufferAttribute(c, 3)); const uv = g.attributes.uv, normals = g.attributes.normal
  // Keep the smooth normals of the original sphere at the facet edges.
  const radial = normals.array.slice()
  g.computeVertexNormals()
  const v = new THREE.Vector3()
  for (let i = 0; i < p.count; i++) {
    uv.setX(i, uv.getX(i) * 2)
    v.fromBufferAttribute(normals, i).multiplyScalar(0.45)
    v.set(v.x + radial[3*i], v.y + radial[3*i+1], v.z + radial[3*i+2]).normalize()
    normals.setXYZ(i, v.x, v.y, v.z)
  }
  return g
}
export class Fx {
  group = new THREE.Group(); private ps: P[] = []; private pool: P[] = []; private im: THREE.InstancedMesh; private cA: THREE.InstancedBufferAttribute
  private motes: THREE.Points; private mu; private prints: THREE.InstancedMesh; private pi = 0; private pt = 0; private pa: THREE.InstancedBufferAttribute; bombs: { m: THREE.Mesh; t: number; dur: number; x: number; z: number; r: number; hit: () => void; d?: Danger }[] = []; private bg = lump(); private bm: THREE.MeshStandardMaterial
  private ridge = { value: 0 }
  constructor(puff: THREE.Texture, print: THREE.Texture, rock: THREE.Texture, rockN: THREE.Texture) {
    this.bm = fx(new THREE.MeshStandardMaterial({ map: rock, normalMap: rockN, vertexColors: true, roughness: 1 }), {
      key: 'bomb', uniforms: { uRidge: this.ridge }, fragPars: 'uniform float uRidge;',
      frag: [['#include <map_fragment>', `vec3 basalt = texture2D(map, vMapUv).rgb;
        diffuseColor.rgb = mix(vec3(0.0116, 0.0075, 0.006), basalt * 0.83, uRidge);`],
        ['#include <normal_fragment_maps>', `vec2 slope = (texture2D(normalMap, vNormalMapUv).ra * 2. - 1.) * uRidge;
        normal = normalize(tbn * vec3(slope, sqrt(max(0.02, 1. - dot(slope, slope)))));`],
        ['#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance += vec3(5.0, 1.05, 0.10) * pow(max(0.0, 1.0 - vColor.r), 2.2);']] })

    const g = new THREE.PlaneGeometry(1, 1); this.cA = new THREE.InstancedBufferAttribute(new Float32Array(MAXP * 4), 4).setUsage(THREE.DynamicDrawUsage); g.setAttribute('col', this.cA)
    this.im = new THREE.InstancedMesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { map: { value: puff }, uFogCol: G.uFogCol }, vertexShader: 'attribute vec4 col; varying vec4 vC; varying vec2 vU; void main(){ vC = col; vU = uv; vec4 c = viewMatrix * vec4(instanceMatrix[3].xyz, 1.0); float s = instanceMatrix[0][0], r = instanceMatrix[1][1]; vec2 p = position.xy * s; c.xy += vec2(p.x * cos(r) - p.y * sin(r), p.x * sin(r) + p.y * cos(r)); gl_Position = projectionMatrix * c; }',
      fragmentShader: 'varying vec4 vC; varying vec2 vU; uniform sampler2D map; void main(){ vec4 t = texture2D(map, vU); gl_FragColor = vec4(vC.rgb * t.rgb, t.a * vC.a);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' }), MAXP); this.im.frustumCulled = false; this.im.count = 0; this.im.renderOrder = 5; this.group.add(this.im)
    const n = 920, pos = new Float32Array(n * 3), r = rng(5); for (let i = 0; i < n * 3; i++) pos[i] = r(); const mg = new THREE.BufferGeometry(); mg.setAttribute('position', new THREE.BufferAttribute(pos, 3)); this.mu = { uTime: G.uTime, uBox: { value: new THREE.Vector4(0, 0, 0, 10) }, uC: { value: new THREE.Vector4(1, 0.9, 0.7, 0.5) }, uV: { value: new THREE.Vector4(0.05, 0.02, 0.04, 0.012) }, uPx: { value: 800 } }
    this.motes = new THREE.Points(mg, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: this.mu, vertexShader: 'uniform float uTime, uPx; uniform vec4 uBox, uV; varying float vA; void main(){ float L = uBox.w; vec3 p = position * L + uV.xyz * uTime * (0.6 + position.x) + vec3(sin(uTime * 0.7 + position.y * 40.0), cos(uTime * 0.5 + position.z * 40.0), sin(uTime * 0.6 + position.x * 40.0)) * L * 0.012; p = mod(p - uBox.xyz + L * 0.5, L) - L * 0.5 + uBox.xyz; vec4 m = viewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * m; float d = -m.z; vA = smoothstep(L * 0.5, L * 0.25, length(p - uBox.xyz)) * smoothstep(0.0, L * 0.06, d); gl_PointSize = clamp(uV.w * (0.5 + position.z) * uPx / max(d, 0.05), 1.0, 14.0); }',
      fragmentShader: 'uniform vec4 uC; varying float vA; void main(){ vec2 q = gl_PointCoord - 0.5; float a = smoothstep(0.5, 0.15, length(q)); gl_FragColor = vec4(uC.rgb, a * uC.a * vA);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' })); mg.setDrawRange(0, 340); this.motes.frustumCulled = false; this.motes.renderOrder = 6; this.group.add(this.motes)
    const pg = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2); this.pa = new THREE.InstancedBufferAttribute(new Float32Array(MAXD), 1).setUsage(THREE.DynamicDrawUsage); pg.setAttribute('al', this.pa); print.anisotropy = 4
    this.prints = new THREE.InstancedMesh(pg, fx(new THREE.MeshStandardMaterial({ map: print, color: 0x0b0806, transparent: true, depthWrite: false, roughness: 1, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }), { key: 'print', vertPars: 'attribute float al; varying float vAl;', vert: 'vAl = al;', fragPars: 'varying float vAl;', frag: [['#include <map_fragment>', '#include <map_fragment>\n diffuseColor.a = min(1.0, diffuseColor.a * min(vAl, 1.0) * (vAl > 1.0 ? 1.5 : 0.7));']] }), MAXD); this.prints.frustumCulled = false; this.prints.count = MAXD; this.prints.receiveShadow = true; const z = new THREE.Matrix4().makeScale(0, 0, 0); for (let i = 0; i < MAXD; i++) this.prints.setMatrixAt(i, z); this.group.add(this.prints)
  }
  get basalt() { return this.bm }
  mood(k: string, basalt = false) {
    this.ridge.value = +(basalt || k === 'ridge')
    this.motes.geometry.setDrawRange(0, k === 'ridge' || basalt && k !== 'dawn' ? 920 : 340)
    const m = ({ night: [[0.75, 1.5, 0.35, 0.9], [0.10, 0.04, 0.08, 0.016]], rain: [[0.7, 0.75, 0.78, 0.18], [0.5, -0.6, 0.2, 0.01]], storm: [[0.6, 0.65, 0.7, 0.16], [0.9, -0.8, 0.3, 0.01]], gale: [[0.36, 0.44, 0.56, 0.16], [1.1, -0.8, 0.4, 0.01]], mist: [[1, 0.95, 0.85, 0.4], [0.15, 0.03, 0.06, 0.012]], dawn: [[1.0, 0.86, 0.55, 0.65], [0.03, 0.015, 0.02, 0.006]], day: [[1, 0.95, 0.8, 0.35], [0.25, 0.05, 0.1, 0.02]], dusk: [[0.75, 0.68, 0.62, 0.55], [0.4, -0.45, 0.2, 0.045]], erupt: [[0.42, 0.36, 0.34, 0.85], [0.9, -1.5, 0.5, 0.075]], ridge: [[0.7, 0.62, 0.54, 0.92], [1.1, -1.65, 0.5, 0.105]], ash: [[0.62, 0.58, 0.56, 0.9], [0.8, -1.25, 0.45, 0.115]] } as Record<string, number[][]>)[k]; this.mu.uC.value.fromArray(m[0]); this.mu.uV.value.fromArray(m[1]) }
  p(x: number, y: number, z: number, o: Partial<P> = {}) { const L = this.ps; let q: P; if (L.length >= MAXP) { q = L[0]; L[0] = L[L.length - 1]; L.length-- } else q = this.pool.pop() ?? {} as P; q.x = x; q.y = y; q.z = z; q.vx = o.vx ?? 0; q.vy = o.vy ?? 0; q.vz = o.vz ?? 0; q.s = o.s ?? 1; q.gs = o.gs ?? 1; q.t = 0; q.life = o.life ?? 1; q.a = o.a ?? 0.5; q.c = o.c ?? DUST; q.g = o.g ?? 0; q.rot = Math.random() * TAU; L.push(q) }
  dust(x: number, z: number, s: number, n = 5, a = 0.42) { const y = ground(x, z); if (y < 0.05) { if (y < -0.1) n = Math.ceil(n * 1.6); for (let i = 0; i < n * 2; i++) { const q = Math.random() * TAU; this.p(x, 0.05, z, { vx: Math.cos(q) * s * 1.6, vz: Math.sin(q) * s * 1.6, vy: s * (1.5 + Math.random() * 2), s: s * 0.35, gs: 0.6, life: 0.55 + s * 0.12, a: 0.6, c: [0.72, 0.76, 0.74], g: 9 }) } return }
    const w = clamp((y - 0.2) / 1.2, 0.25, 1); for (let i = 0; i < n; i++) { const q = (i / n) * TAU + Math.random(); this.p(x + Math.cos(q) * s * 0.3, y + s * 0.1, z + Math.sin(q) * s * 0.3, { vx: Math.cos(q) * s * 0.9, vz: Math.sin(q) * s * 0.9, vy: s * 0.35 * Math.random(), s: s * (0.7 + Math.random() * 0.6), gs: s * 1.1, life: 0.8 + Math.random() * 0.5 + s * 0.1, a: a * w }) } }
  /** 大水花：一圈往外的水冠、往上衝的水柱、飄一陣子的水霧 */
  splash(x: number, z: number, s: number) { const c = [0.80, 0.85, 0.86]; for (let i = 0; i < 26; i++) { const q = i / 26 * TAU, e = 0.8 + Math.random() * 0.5; this.p(x + Math.cos(q) * s * 0.5, 0.1, z + Math.sin(q) * s * 0.5, { vx: Math.cos(q) * s * 1.5 * e, vz: Math.sin(q) * s * 1.5 * e, vy: s * (1.3 + Math.random() * 0.9), s: s * 0.34, gs: s * 0.32, life: 0.95, a: 0.8, c, g: 9 }) } for (let i = 0; i < 16; i++) this.p(x + (Math.random() - 0.5) * s, 0.2, z + (Math.random() - 0.5) * s, { vx: (Math.random() - 0.5) * s * 0.8, vz: (Math.random() - 0.5) * s * 0.8, vy: s * (2 + Math.random() * 1.5), s: s * 0.42, gs: s * 0.36, life: 1.25, a: 0.75, c, g: 9 }); for (let i = 0; i < 7; i++) this.p(x + (Math.random() - 0.5) * s * 2, s * 0.35, z + (Math.random() - 0.5) * s * 2, { vy: 0.5, s: s * 1.2, gs: s * 0.7, life: 2, a: 0.22, c }) }
  leaves(x: number, y: number, z: number, s: number, n = 10) { for (let i = 0; i < n; i++) this.p(x + (Math.random() - 0.5) * s, y + Math.random() * s * 0.6, z + (Math.random() - 0.5) * s, { vx: (Math.random() - 0.5) * s * 1.2, vy: Math.random() * s * 0.7, vz: (Math.random() - 0.5) * s * 1.2, s: 0.05 * s, gs: 0, life: 1.2, a: 0.9, c: [0.12, 0.17, 0.05], g: 3 }) }
  spark(x: number, y: number, z: number, s: number, c = [1.4, 1.05, 0.6], n = 9) { for (let i = 0; i < n; i++) { const q = Math.random() * TAU, e = (Math.random() - 0.3) * 2; this.p(x, y, z, { vx: Math.cos(q) * s * 3, vz: Math.sin(q) * s * 3, vy: e * s * 2.4, s: s * 0.24, gs: -s * 0.3, life: 0.36, a: 0.95, c, g: 5 }) } }
  dig(x: number, z: number, dir: number, retreat: boolean) {
    const y = ground(x, z)
    if (retreat) this.print(x, z + dir * 0.48, dir > 0 ? Math.PI : 0, 0.78, 0.96, 1.85)
    for (let i = 0; i < 8; i++) {
      const grit = i < 5
      this.p(x, y + 0.09, z, { vx: Math.random() * 1.7 - 0.85, vy: 1 + Math.random() * 2,
        vz: dir * (2 + Math.random() * 3), s: grit ? 0.13 : 0.48, gs: grit ? 0 : 1.4,
        life: grit ? 0.52 : 0.83, g: grit ? 9.8 : 1.5, a: grit ? 0.95 : 0.48, c: grit ? [0.16, 0.10, 0.06] : DUST })
    }
  }
  print(x: number, z: number, yaw: number, s: number, keep = 1, length = s) { if (ground(x, z) < 0.12) return; const e = s * 0.3, nx = ground(x - e, z) - ground(x + e, z), nz = ground(x, z - e) - ground(x, z + e), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(nx, 2 * e, nz).normalize()).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), yaw + Math.PI)); this.prints.setMatrixAt(this.pi, new THREE.Matrix4().compose(new THREE.Vector3(x, ground(x, z) + 0.03 * Math.max(0.3, s), z), q, new THREE.Vector3(s, 1, length))); this.pa.setX(this.pi, keep); this.pa.needsUpdate = true; const im = this.prints.instanceMatrix; im.addUpdateRange(this.pi * 16, 16); im.needsUpdate = true; this.pi = (this.pi + 1) % MAXD }
  // 裂縫的幾何每次不同。保留一份已編譯材質，才能在上一關最後一條裂縫釋放後重用程式。
  private riftProgram?: THREE.Material
  /** 預編譯用：火山彈和地裂也畫一次，隨預熱群組退場。 */
  warm(g: THREE.Group) {
    const sample = new Rift(this, 0, 0, 1, 0)
    g.add(sample.m)
    this.riftProgram = sample.m.material as THREE.Material
    const m = new THREE.Mesh(this.bg, this.bm); m.scale.setScalar(0.1); g.add(m); for (let i = 0; i < 6; i++) this.p(g.position.x, 1, g.position.z)
    return sample.m.geometry
  }
  rifts: Rift[] = []
  /** 地面從 (x0,z0) 一路裂到 (x1,z1) */
  rift(x0: number, z0: number, x1: number, z1: number, W = 1.5, dur = 1.5) { const r = new Rift(this, x0, z0, x1, z1, W, dur); this.rifts.push(r); return r }
  /** 踩到岩漿：白煙、火星、焦黑的腳印 */
  scorch(x: number, z: number, s: number, yaw: number, print = true) { const y = ground(x, z); for (let i = 0; i < 9; i++) this.p(x + (Math.random() - 0.5) * s * 1.3, y + 0.1, z + (Math.random() - 0.5) * s, { vy: 1.6 + Math.random() * 1.8, vx: (Math.random() - 0.5) * 1.2, vz: (Math.random() - 0.5) * 1.2, s: s * (0.5 + Math.random() * 0.4), gs: s * 1.25, life: 1.4 + Math.random() * 0.9, a: 0.62, c: i % 2 ? [0.62, 0.60, 0.58] : [0.30, 0.27, 0.26] }); this.spark(x, y + 0.25, z, s * 0.8, [4.6, 1.5, 0.25], 10); if (print) this.print(x, z, yaw, s, 2) }
  clear() { this.pool.push(...this.ps); this.ps.length = 0; for (const r of this.rifts) r.end(); this.rifts = []; for (const b of this.bombs) { b.m.removeFromParent(); b.d?.end() } this.bombs = [] }
  bomb(x: number, z: number, r: number, dur: number, hit: () => void, size?: number) { const m = new THREE.Mesh(this.bg, this.bm); m.scale.setScalar(size ?? 0.9); this.group.add(m); const d = size ? undefined : new Danger(this.group, 'circle', x, z, 0, r, Math.PI, dur); this.bombs.push({ m, t: 0, dur, x, z, r, hit, d }) }
  update(dt: number, cam: THREE.Vector3, box: number) {
    G.uTime.value += dt; this.mu.uBox.value.set(cam.x, cam.y, cam.z, box)
    const drag = Math.exp(-dt * 0.5), air = Math.exp(-dt * 2.2)
    for (let i = this.ps.length - 1; i >= 0; i--) { const p = this.ps[i]; p.t += dt; if (p.t > p.life) { this.pool.push(p); this.ps[i] = this.ps[this.ps.length - 1]; this.ps.length--; continue } p.vy -= p.g * dt; const k = p.g ? drag : air; p.vx *= k; p.vz *= k; if (!p.g) p.vy *= k; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; p.s += p.gs * dt }
    const A = this.im.instanceMatrix.array as Float32Array, C = this.cA.array as Float32Array, f = G.uFogCol.value as THREE.Color; const lit = 0.55 + 0.45 * Math.min(1, f.g * 1.8); const n = this.ps.length; for (let i = 0; i < n; i++) { const p = this.ps[i], o = i * 16; A.fill(0, o, o + 16); A[o] = Math.max(0.001, p.s); A[o + 5] = p.rot + p.t * 0.4; A[o + 10] = 1; A[o + 12] = p.x; A[o + 13] = p.y; A[o + 14] = p.z; A[o + 15] = 1; const u = p.t / p.life; C[i * 4] = p.c[0] * lit; C[i * 4 + 1] = p.c[1] * lit; C[i * 4 + 2] = p.c[2] * lit; C[i * 4 + 3] = p.a * Math.min(1, u * 8) * (1 - u) } this.im.count = n; this.im.visible = n > 0; if (n) { part(this.im.instanceMatrix, n); part(this.cA, n) }
    /* 腳印淡得很慢：一秒更新四次就夠 */ if ((this.pt += dt) > 0.25) { const a = this.pa.array as Float32Array; let dirty = false; for (let i = 0; i < MAXD; i++) if (a[i] > 0) { a[i] = Math.max(0, a[i] - this.pt / 28); dirty = true } this.pt = 0; if (dirty) this.pa.needsUpdate = true }
    for (const r of this.rifts) r.update(dt)
    for (let bi = this.bombs.length - 1; bi >= 0; bi--) { const b = this.bombs[bi]; b.t += dt; const u = Math.min(1, b.t / b.dur), y = ground(b.x, b.z)
      const h = b.d ? 62 : 20 * (1 + u * 0.42), dx = b.d ? 30 : 17, dz = b.d ? 24 : 6
      b.m.position.set(b.x - (1 - u) * dx, y + (1 - u) * h, b.z - (1 - u) * dz)
      b.m.rotation.x += dt * 5; b.d?.update(dt); for (let k = 0; k < 2; k++) { const v = k * dt * 0.5 / b.dur, hot = Math.random() < 0.45; this.p(b.m.position.x - v * dx, b.m.position.y + v * h, b.m.position.z - v * dz, hot ? { s: 1.1, gs: -0.9, life: 0.42, a: 0.95, c: [4.6, 1.25, 0.18] } : { s: 1.0, gs: 2.2, life: 1.3, a: 0.5, c: [0.12, 0.10, 0.095] }) } if (u >= 1) { this.bombs.splice(bi, 1); b.m.removeFromParent(); b.d?.end(); this.dust(b.x, b.z, 2.6, 10, 0.7); this.spark(b.x, y + 0.6, b.z, 2.2, [3, 1.1, 0.25], 16); b.hit() } }
  }
}
/** 攻擊預告：貼地的範圍，隨時間填滿 */
export class Danger {
  // 每個形狀只保留少量已上傳的網格。多個同時出現的攻擊仍各有自己的頂點與倒數。
  private static pool: Record<string, THREE.Mesh[]> = { lane: [], arc: [], circle: [] }
  private ended = false
  m: THREE.Mesh; t = 0; u; shape: 'lane' | 'arc' | 'circle'
  constructor(parent: THREE.Object3D, shape: 'lane' | 'arc' | 'circle', public x: number, public z: number, public yaw: number, public R: number, public half: number, public dur: number, color = 0xff5a1f) {
    this.shape = shape
    const cached = Danger.pool[shape].pop()
    if (cached) {
      this.m = cached
      this.u = (cached.material as THREE.ShaderMaterial).uniforms
      this.u.uT.value = 0; this.u.uA.value = 1; this.u.uC.value.setHex(color); this.u.uD.value = Math.min(2.2, R * 0.3)
      cached.visible = true; parent.add(cached); this.set(x, z, yaw)
      return
    }
    const lane = shape === 'lane', nu = lane ? 4 : 24, nv = lane ? 14 : 5, p = new Float32Array((nu + 1) * (nv + 1) * 3), uv: number[] = [], id: number[] = []; for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { uv.push(i / nu, j / nv); if (i < nu && j < nv) { const a = j * (nu + 1) + i; id.push(a, a + 1, a + nu + 2, a, a + nu + 2, a + nu + 1) } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(id); this.u = { uT: { value: 0 }, uC: { value: new THREE.Color(color) }, uA: { value: 1 }, /* 深度往鏡頭移一點，預告才不會被高草擋住 */ uD: { value: Math.min(2.2, R * 0.3) } }
    this.m = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: this.u, polygonOffset: true, polygonOffsetFactor: -8, polygonOffsetUnits: -8, defines: lane ? { LANE: 1 } : shape === 'circle' ? { CIRC: 1 } : {}, vertexShader: 'varying vec2 vU; uniform float uD; void main(){ vU = uv; vec4 v = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * v; v.xyz *= 1.0 - min(0.5, uD / max(length(v.xyz), 0.01)); vec4 n = projectionMatrix * v; gl_Position.z = n.z / n.w * gl_Position.w; }',
      fragmentShader: 'varying vec2 vU; uniform float uT, uA; uniform vec3 uC; void main(){ float ex = 1.0;\n#ifndef CIRC\n ex = min(vU.x, 1.0 - vU.x);\n#endif\n float e = max(smoothstep(0.93, 0.99, vU.y), smoothstep(0.045, 0.01, ex)); float fill = smoothstep(uT + 0.01, uT - 0.03, vU.y); float a = 0.10 + fill * 0.30 + e * 0.55;\n#ifdef LANE\n a += 0.22 * smoothstep(0.35, 0.5, fract(vU.y * 6.0 - uT * 3.0 - abs(vU.x - 0.5))) * fill;\n a *= 1.0 - smoothstep(0.85, 1.0, vU.y) * 0.6;\n#endif\n gl_FragColor = vec4(uC * (0.75 + fill * 0.7), a * uA); }' })); this.m.renderOrder = 3; this.m.frustumCulled = false; parent.add(this.m); this.set(x, z, yaw)
  }
  set(x: number, z: number, yaw: number) { this.x = x; this.z = z; this.yaw = yaw; const a = this.m.geometry.attributes.position as THREE.BufferAttribute, uv = this.m.geometry.attributes.uv, s = Math.sin(yaw), c = Math.cos(yaw); for (let i = 0; i < a.count; i++) { const u = uv.getX(i), v = uv.getY(i); let px: number, pz: number; if (this.shape === 'lane') { const l = (u - 0.5) * 2 * this.half, f = v * this.R; px = x + s * f + c * l; pz = z + c * f - s * l } else { const q = yaw + (u - 0.5) * 2 * this.half; px = x + Math.sin(q) * v * this.R; pz = z + Math.cos(q) * v * this.R } a.setXYZ(i, px, Math.max(ground(px, pz), 0) + 0.09, pz) } a.needsUpdate = true }
  has(px: number, pz: number, r: number) { const dx = px - this.x, dz = pz - this.z, s = Math.sin(this.yaw), c = Math.cos(this.yaw), f = dx * s + dz * c, l = dx * c - dz * s; if (this.shape === 'lane') return f > -r && f < this.R + r && Math.abs(l) < this.half + r; const d = Math.hypot(dx, dz); return d < this.R + r && (this.shape === 'circle' || d < r || Math.abs(Math.atan2(l, f)) < this.half + r / Math.max(d, 1)) }
  update(dt: number) { this.t += dt; this.u.uT.value = clamp(this.t / this.dur) }
  get left() { return this.dur - this.t }
  end() {
    if (this.ended) return
    this.ended = true
    this.m.removeFromParent()
    const pool = Danger.pool[this.shape]
    if (pool.length < 4) pool.push(this.m)
    else { this.m.geometry.dispose(); (this.m.material as THREE.Material).dispose() }
  }
}
/** 往哪邊跳：危險範圍旁邊亮出一串三趾腳印，最大的那個就是落腳的地方 */
export class Hop {
  m: THREE.InstancedMesh; private a = 0; private t = 0; private u = { uT: { value: 0 }, uA: { value: 0 }, uD: { value: 0.3 } }; private M = new THREE.Matrix4(); private q = new THREE.Quaternion(); private q2 = new THREE.Quaternion(); private n = new THREE.Vector3(); private v = new THREE.Vector3(); private s = new THREE.Vector3()
  constructor() {
    const g = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2); g.setAttribute('id', new THREE.InstancedBufferAttribute(new Float32Array([0, 1, 2]), 1))
    this.m = new THREE.InstancedMesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: this.u, vertexShader: 'attribute float id; varying vec2 vU; varying float vI; uniform float uD; void main(){ vU = uv * 2.0 - 1.0; vI = id; vec4 v = viewMatrix * instanceMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * v; v.xyz *= 1.0 - min(0.4, uD / max(length(v.xyz), 0.01)); vec4 n = projectionMatrix * v; gl_Position.z = n.z / n.w * gl_Position.w; }',
      fragmentShader: 'varying vec2 vU; varying float vI; uniform float uT, uA; float cap(vec2 p, vec2 a, vec2 b, float r0, float r1){ vec2 d = b - a; float h = clamp(dot(p - a, d) / dot(d, d), 0.0, 1.0); return length(p - a - d * h) - mix(r0, r1, h); } void main(){ vec2 p = vU / 0.82; p.x = abs(p.x); float d = min(cap(p, vec2(0.0, -0.42), vec2(0.0, 0.52), 0.17, 0.09), cap(p, vec2(0.04, -0.34), vec2(0.47, 0.26), 0.15, 0.07)); d = min(d, length(p - vec2(0.0, -0.45)) - 0.22); float e = fwidth(d) + 0.012, f = smoothstep(e, -e, d), o = smoothstep(0.16, 0.0, d) * 0.45; float big = step(1.5, vI), pu = fract(uT * 1.7), on = 0.62 + 0.38 * smoothstep(0.45, 0.0, abs(fract(uT * 1.7 - vI * 0.28) - 0.2)); float r = length(vU), rg = big * smoothstep(0.05, 0.0, abs(r - mix(0.62, 0.95, pu))) * (1.0 - pu); vec3 c = mix(vec3(0.02, 0.04, 0.03), vec3(0.86, 1.0, 0.80) * 1.25, max(f, rg)); gl_FragColor = vec4(c, max(max(f * on, o * (1.0 - f)), rg * 0.8) * uA); }' }), 3); this.m.frustumCulled = false; this.m.renderOrder = 4; this.m.visible = false
  }
  update(dt: number, on: { x: number; z: number; yaw: number; d: number } | null, S: number) {
    this.a += ((on ? 1 : 0) - this.a) * (1 - Math.exp(-dt * (on ? 16 : 9))); this.m.visible = this.a > 0.02; this.u.uA.value = this.a; if (!this.m.visible) { this.t = 0; return } this.t += dt; this.u.uT.value = this.t; if (!on) return; this.u.uD.value = S * 1.6; const s = Math.sin(on.yaw), c = Math.cos(on.yaw); this.q2.setFromAxisAngle(UP, on.yaw + Math.PI)
    for (let i = 0; i < 3; i++) { const r = on.d * [0.3, 0.6, 1.08][i], sd = i < 2 ? (i ? -1 : 1) * S * 0.55 : 0, px = on.x + s * r + c * sd, pz = on.z + c * r - s * sd, W = S * (i < 2 ? 2.6 : 6.2) + 0.25, e = W * 0.4; this.n.set(Math.max(ground(px - e, pz), 0) - Math.max(ground(px + e, pz), 0), 2 * e, Math.max(ground(px, pz - e), 0) - Math.max(ground(px, pz + e), 0)).normalize(); this.q.setFromUnitVectors(UP, this.n).multiply(this.q2); this.M.compose(this.v.set(px, Math.max(ground(px, pz), 0) + 0.10 * Math.max(0.5, S), pz), this.q, this.s.set(W, 1, W)); this.m.setMatrixAt(i, this.M) } this.m.instanceMatrix.needsUpdate = true
  }
}
/** 地面裂開：一條貼地的岩漿裂縫，從遠處一路裂到腳邊 */
export class Rift {
  m: THREE.Mesh; t = 0; private P: [number, number][] = []; private L: number; private u = { uTime: G.uTime, uO: { value: 0 }, uL: { value: 1 }, uS: { value: Math.random() * 40 } }
  constructor(private f: Fx, x0: number, z0: number, x1: number, z1: number, private W = 1.5, private dur = 1.5) {
    const N = 46, L = this.L = Math.hypot(x1 - x0, z1 - z0), dx = (x1 - x0) / L, dz = (z1 - z0) / L, r = rng(Math.round(x0 * 7 + z0 * 13)), p: number[] = [], uv: number[] = [], id: number[] = []; let o = 0, sl = 0
    for (let i = 0; i <= N; i++) { const s = i / N; if (i % 3 === 0) sl = (r() - 0.5) * 1.5 - o * 0.25; o += sl * L / N * 0.55; const cx = x0 + dx * L * s - dz * o, cz = z0 + dz * L * s + dx * o; this.P.push([cx, cz]); for (let j = 0; j <= 6; j++) { const v = j / 3 - 1, X = cx - dz * v * W * 2, Z = cz + dx * v * W * 2; p.push(X, Math.max(ground(X, Z), 0) + 0.07, Z); uv.push(s, v); if (i < N && j < 6) { const a = i * 7 + j; id.push(a, a + 7, a + 1, a + 1, a + 7, a + 8) } } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(id); this.u.uL.value = L
    this.m = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: this.u, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -6, vertexShader: 'varying vec2 vU; void main(){ vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: `varying vec2 vU; uniform float uTime, uO, uL, uS; float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); } float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(h(i), h(i+vec2(1,0)), f.x), mix(h(i+vec2(0,1)), h(i+vec2(1,1)), f.x), f.y); }
        void main(){ float s = vU.x * uL + uS, e = smoothstep(vU.x, vU.x + 0.16, uO * 1.16) * smoothstep(0.0, 0.10, vU.x) * smoothstep(1.0, 0.86, vU.x); float a = n(vec2(s * 0.7, 1.0)), b = n(vec2(s * 2.9, 7.0)), c4 = n(vec2(s * 7.0, vU.y * 5.0)), w = e * (0.05 + 0.20 * a * a + 0.08 * b + 0.05 * c4), v = vU.y + (n(vec2(s * 1.4, 13.0)) - 0.5) * 0.34 + (b - 0.5) * 0.14, d = abs(v);
          float core = smoothstep(w, w * 0.7, d) * step(0.01, e), rim = smoothstep(w + 0.22 * e + 0.001, w, d + (n(vec2(s * 5.0, vU.y * 9.0)) - 0.5) * 0.14) * step(0.01, e), fl = n(vec2(s * 1.6 - uTime * 0.35, vU.y * 7.0 + uTime * 0.12)), cr = n(vec2(s * 3.4 - uTime * 0.22, vU.y * 13.0)) * 0.6 + n(vec2(s * 8.0 - uTime * 0.22, vU.y * 27.0)) * 0.4;
          float ht = clamp((1.0 - d / max(w, 0.01)) * 1.3, 0.0, 1.0) * (0.35 + 0.9 * fl); vec3 lava = mix(vec3(0.75, 0.045, 0.004), vec3(3.4, 0.80, 0.07), clamp(ht, 0.0, 1.0)); lava = mix(lava, vec3(0.10, 0.016, 0.008), smoothstep(0.50, 0.64, cr) * 0.88);
          vec3 c = mix(vec3(0.022, 0.017, 0.015), lava, core); float gl = exp(-max(d - w, 0.0) * 5.5) * 0.42 * e * smoothstep(1.0, 0.7, abs(vU.y)); float A = max(core, rim * 0.93); c = mix(vec3(1.5, 0.26, 0.03), c, A / max(A + gl * (1.0 - A), 0.001)); gl_FragColor = vec4(c, A + gl * (1.0 - A));
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }` })); this.m.renderOrder = 2; this.m.frustumCulled = false; f.group.add(this.m)
  }
  /** 裂到第幾公尺 */
  get tip() { return this.P[Math.min(this.P.length - 1, Math.floor(clamp(this.t / this.dur) * (this.P.length - 1)))] }
  /** 這一點燙不燙（0..1） */
  hot(x: number, z: number) { const k = clamp(this.t / this.dur) * (this.P.length - 1); let b = 9; for (let i = 2; i < Math.min(k, this.P.length - 4); i++) b = Math.min(b, Math.hypot(this.P[i][0] - x, this.P[i][1] - z)); return clamp(1.4 - b / (this.W * 0.75)) }
  update(dt: number) { this.t += dt; const k = clamp(this.t / this.dur); this.u.uO.value = k; const [x, z] = this.tip, F = this.f; if (k < 1) { const y = ground(x, z); F.spark(x, y + 0.4, z, 1.5, [4.6, 1.5, 0.25], 3); F.p(x, y + 0.5, z, { vy: 3.5, vx: Math.random() - 0.5, s: 1.3, gs: 2.4, life: 1.5, a: 0.55, c: [0.16, 0.14, 0.13] }) } else if (Math.random() < dt * 7) { const q = this.P[(Math.random() * this.P.length) | 0]; F.p(q[0], ground(q[0], q[1]) + 0.1, q[1], { vx: 0.8, vz: 0.4, vy: 1.8 + Math.random() * 2, s: 0.14, gs: -0.03, life: 2, a: 1, c: [4.4, 1.4, 0.25] }) } }
  end() { this.m.removeFromParent(); this.m.geometry.dispose(); (this.m.material as THREE.Material).dispose() }
}
/** 一批畫完流動腳印和終點圈，與載入時共用同一個材質。 */
const TN = 48, UP = new THREE.Vector3(0, 1, 0)
export class Trail {
  m: THREE.InstancedMesh; a = 0; /** 目前往哪個方向 */ yaw = 0; private u = { uTime: G.uTime, uA: { value: 0 }, uD: { value: 0.2 } }; private M = new THREE.Matrix4(); private q = new THREE.Quaternion(); private q2 = new THREE.Quaternion(); private n = new THREE.Vector3(); private v = new THREE.Vector3(); private s = new THREE.Vector3()
  constructor() {
    const g = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), id = new Float32Array(TN); for (let i = 0; i < TN; i++) id[i] = i; g.setAttribute('id', new THREE.InstancedBufferAttribute(id, 1))
    this.m = new THREE.InstancedMesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: this.u, vertexShader: 'attribute float id; varying vec2 vU; varying float vI; uniform float uD; void main(){ vU = uv; vI = id; vec4 v = viewMatrix * instanceMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * v; v.xyz *= 1.0 - min(0.4, uD / max(length(v.xyz), 0.01)); vec4 n = projectionMatrix * v; gl_Position.z = n.z / n.w * gl_Position.w; }',
      fragmentShader: `varying vec2 vU; varying float vI; uniform float uTime, uA; void main(){ if(vI > ${TN - 2}.5){float d=abs(length(vU-.5)-.43); gl_FragColor=vec4(1.,.74,.26,(1.-smoothstep(.005,.045,d))*uA);return;} vec2 p = vec2(abs(vU.x - 0.5) * 2.0, vU.y); float y = p.y - 0.70 + p.x * 0.50, d = abs(y) - 0.155 * (1.0 - p.x * 0.30), e = fwidth(y) + 0.012; float a = smoothstep(e, -e, d) * smoothstep(1.0, 0.94, p.x); float o = smoothstep(e + 0.07, -e + 0.05, d) * smoothstep(1.0, 0.92, p.x); float w = fract(uTime * 0.95 - vI * 0.17), on = 0.55 + 0.45 * smoothstep(0.55, 0.0, w); float f = 1.; vec3 c = mix(vec3(0.05, 0.02, 0.01), mix(vec3(1.0, 0.36, 0.10), vec3(1.0, 0.72, 0.40), smoothstep(0.35, 0.0, w)), a); gl_FragColor = vec4(c, max(a * on, o * 0.40) * f * uA); }` }), TN); this.m.frustumCulled = false; this.m.renderOrder = 3; this.m.visible = false
  }
  update(dt: number, on: boolean, x: number, z: number, yaw: number, d: number, S: number, front: number,
    path: {x:number;z:number}[] = [], radius = 1, flash = false, floor = ground) {
    this.m.visible = on && path.length > 0
    if (!this.m.visible) return
    this.yaw = yaw; this.u.uD.value = S * .65
    this.u.uA.value = flash ? .84 + .16 * Math.sin(G.uTime.value * 10) : .74
    let len = 0, ax = x, az = z
    for (const b of path) { len += Math.hypot(b.x-ax,b.z-az); ax=b.x; az=b.z }
    const step = Math.max(S*2.7, len/(TN-2)), w = Math.min(step*.72, S*2.5)
    let i = 0, left = Math.min(len*.45,front*.48)
    for (const b of path) {
      const dx=b.x-x, dz=b.z-z, L=Math.hypot(dx,dz)
      this.q2.setFromAxisAngle(UP, Math.atan2(dx,dz)+Math.PI)
      for (; left < L && i < TN - 1; left += step) {
        const px=x+dx*left/L,pz=z+dz*left/L
        this.M.compose(this.v.set(px,Math.max(0,floor(px,pz))+.045+.13*S,pz),this.q2,this.s.set(w,1,w))
        this.m.setMatrixAt(i++,this.M)
      }
      left -= L; x=b.x; z=b.z
    }
    this.M.makeScale(0,0,0)
    while(i<TN-1) this.m.setMatrixAt(i++,this.M)
    const R = Math.max(.35, radius)*2.32
    this.M.compose(this.v.set(x,Math.max(0,floor(x,z))+.08,z),this.q2,this.s.set(R,1,R))
    this.m.setMatrixAt(i,this.M);this.m.instanceMatrix.needsUpdate=true
  }

}
