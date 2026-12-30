import * as THREE from 'three'
import { patch,halfSkeleton } from '../render/shared'
import { COBRA_LIGHT } from './cobra'

/** 喀拉哈里粗尾蠍（Parabuthus）。身長約 .6。遊戲推進 s.root 的位置與 rotation.y、s.speed；
 *  s.want.raise 尾巴舉高、s.want.wave 揮鉗；s.strike() 尾巴往前甩一下（.55 秒，s.striking 為進度，-1＝沒有）；s.sting=false 之後毒針就不見了；s.want.flip 翻肚。 */
type C3 = [number, number, number]
const AMB: C3 = [.50, .245, .070], DRK: C3 = [.105, .040, .018], RED: C3 = [.17, .046, .018], PALE: C3 = [.62, .36, .13]
const mix = (a: C3, b: C3, t: number): C3 => { t = Math.min(1, Math.max(0, t)); return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t] }
class Build {
  P: number[] = []; N: number[] = []; C: number[] = []; B: number[] = []; W: number[] = []; G: number[] = []; I: number[] = []
  /** 沿 path 掃出截面；r(t)=[半寬,半高]，keel＝稜線條數（尾節與鉗子的顆粒稜） */
  loft(path: THREE.Vector3[], r: (t: number, i: number) => [number, number], col: (t: number, a: number) => C3, bone: (t: number) => [number, number, number], o: { seg?: number; keel?: number; gran?: number; up?: THREE.Vector3; flat?: number } = {}) {
    const seg = o.seg || 10, base = this.P.length / 3, n = path.length, T = new THREE.Vector3(), X = new THREE.Vector3(), Y = new THREE.Vector3(), up = o.up || new THREE.Vector3(0, 1, 0)
    for (let i = 0; i < n; i++) { const t = i / (n - 1); T.copy(path[Math.min(n - 1, i + 1)]).sub(path[Math.max(0, i - 1)]).normalize(); X.crossVectors(up, T).normalize(); Y.crossVectors(T, X); const [w, h] = r(t, i), bn = bone(t)
      for (let j = 0; j <= seg; j++) { const a = j / seg * Math.PI * 2, k = 1 + (o.keel ? .09 * Math.pow(Math.max(0, Math.cos(a * o.keel)), 3) : 0), c = Math.sin(a) * w * k, s = Math.cos(a) * h * k * (o.flat && Math.cos(a) < 0 ? o.flat : 1), p = path[i]; this.P.push(p.x + X.x * c + Y.x * s, p.y + X.y * c + Y.y * s, p.z + X.z * c + Y.z * s); const cc = col(t, a); this.C.push(...cc); this.B.push(bn[0], bn[1], 0, 0); this.W.push(1 - bn[2], bn[2], 0, 0); this.G.push(o.gran ?? 1); this.N.push(0, 0, 0) } }
    for (let i = 0; i < n - 1; i++) for (let j = 0; j < seg; j++) { const a = base + i * (seg + 1) + j, b = a + seg + 1; this.I.push(a, b, a + 1, b, b + 1, a + 1) }
  }
  geo() { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(this.C, 3)); g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(this.B, 4)); g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(this.W, 4)); g.setAttribute('aG', new THREE.Float32BufferAttribute(this.G, 1)); g.setIndex(this.I); g.computeVertexNormals()
    // 接縫（j=0 與 j=seg 同點）的法線合併
    const p = g.attributes.position, n = g.attributes.normal, m = new Map<string, number[]>(); for (let i = 0; i < p.count; i++) { const k = `${p.getX(i).toFixed(5)},${p.getY(i).toFixed(5)},${p.getZ(i).toFixed(5)}`; (m.get(k) || m.set(k, []).get(k)!).push(i) } const v = new THREE.Vector3(); for (const L of m.values()) if (L.length > 1) { v.set(0, 0, 0); for (const i of L) v.add(new THREE.Vector3(n.getX(i), n.getY(i), n.getZ(i))); v.normalize(); for (const i of L) n.setXYZ(i, v.x, v.y, v.z) } return g }
}
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z)
type Bone = { p: number; at: THREE.Vector3 }
let RIG: { geo: THREE.BufferGeometry; bones: Bone[]; mat: THREE.Material } | undefined
const TAIL = 1, CLAW = 7, LEG = 13   // 骨：0 身體；1–5 尾節、6 毒針；7–12 左右（臂、鉗、動指）；13 起每腳三節
function make() {
  const b = new Build(), bones: Bone[] = [{ p: -1, at: V(0, .085, 0) }]; const rnd = (i: number) => { const s = Math.sin(i * 91.7) * 43758.5; return s - Math.floor(s) }
  // 軀幹：頭胸一片＋七節背板，每節後緣翹起一道稜
  { const path: THREE.Vector3[] = [], R: [number, number][] = [], K: C3[] = [], add = (z: number, w: number, h: number, y: number, c: C3) => { path.push(V(0, y, z)); R.push([w, h]); K.push(c) }
    add(.172, .006, .006, .088, DRK); add(.170, .040, .020, .088, DRK); add(.150, .055, .030, .090, DRK); add(.110, .066, .036, .092, DRK); add(.078, .072, .039, .093, DRK)
    const L = 7; for (let i = 0; i < L; i++) { const z0 = .074 - i * .043, w = .074 + .012 * Math.sin((i + .6) / L * Math.PI) - (i > 4 ? (i - 4) * .009 : 0), h = .043 + .008 * Math.sin((i + .5) / L * Math.PI); add(z0, w * .93, h * .88, .092, mix(RED, AMB, .25)); add(z0 - .010, w, h, .093, DRK); add(z0 - .034, w * 1.015, h * 1.05, .093, DRK); add(z0 - .040, w * 1.01, h * 1.02, .092, mix(DRK, AMB, .6)) }
    add(-.236, .034, .030, .090, DRK); add(-.246, .008, .008, .090, DRK)
    b.loft(path, (_, i) => R[i], (t, a) => { const i = Math.round(t * (path.length - 1)), under = Math.max(0, -Math.cos(a) * 1.6 - .1); return mix(K[i], PALE, under * .75) }, () => [0, 0, 0], { seg: 22, flat: .72 }) }
  // 尾巴：五節粗桶＋毒囊與彎針。靜止時往後平伸，由骨頭捲起來
  let z = -.228; for (let i = 0; i < 5; i++) { const len = .060 + i * .007, w = .036 + (i === 1 || i === 2 ? .003 : 0) - (i === 4 ? .003 : 0), bi = TAIL + i; bones.push({ p: i ? bi - 1 : 0, at: V(0, .096, z) }); const z0 = z; b.loft([.0, .02, .10, .30, .55, .80, .94, 1].map((t) => V(0, .096, z0 - t * len)), (_, k) => { const q = [.30, .62, .86, 1, 1.04, .98, .78, .42][k]; return [w * q, w * q * 1.04] }, (t, a) => mix(mix(i > 2 ? DRK : mix(RED, DRK, .4), AMB, .22 + .5 * Math.max(0, -Math.cos(a))), AMB, t < .06 || t > .94 ? .7 : 0), () => [bi, 0, 0], { seg: 16, keel: 4, gran: 1.6 }); z -= len }
  bones.push({ p: TAIL + 4, at: V(0, .096, z) })
  b.loft([[0, 0], [.006, 0], [.020, .002], [.036, .003], [.050, .001], [.060, -.004], [.074, -.014], [.088, -.030], [.097, -.048], [.100, -.062]].map(([d, y]) => V(0, .096 + y, z - d)), (_, i) => { const w = [.010, .020, .027, .026, .017, .0085, .0060, .0042, .0024, .0004][i]; return [w, w * 1.05] }, (t) => mix(mix(AMB, PALE, .2), [.018, .006, .004], (t - .48) * 5), () => [TAIL + 5, 0, 0], { seg: 12, gran: .5 })
  // 鉗：臂兩節＋細長的鉗
  for (const sg of [1, -1]) { const bi = CLAW + (sg > 0 ? 0 : 3), A = V(sg * .046, .082, .150), E = V(sg * .118, .100, .178), F = V(sg * .112, .078, .262); bones.push({ p: 0, at: A }, { p: bi, at: F }, { p: bi + 1, at: V(sg * .120, .076, .330) })
    b.loft([A, V(sg * .075, .096, .158), V(sg * .100, .104, .164), E], (_, i) => { const w = [.012, .019, .021, .016][i]; return [w, w] }, () => mix(AMB, RED, .3), () => [bi, 0, 0], { seg: 10, keel: 2 })
    b.loft([V(sg * .119, .102, .172), V(sg * .124, .100, .195), V(sg * .121, .092, .230), F], (_, i) => { const w = [.012, .021, .022, .013][i]; return [w, w] }, () => mix(AMB, RED, .35), () => [bi, 0, 0], { seg: 10, keel: 2 })
    b.loft([[.262, .010], [.270, .019], [.292, .026], [.316, .024], [.334, .017], [.352, .0105], [.376, .0076], [.400, .0050], [.416, .0010]].map(([zz], i) => V(sg * (.112 - Math.max(0, i - 3) * .0022), .078 + (i > 4 ? (i - 4) * .0012 : 0), zz)), (_, i) => { const w = [.010, .019, .026, .024, .016, .0095, .0072, .0048, .001][i]; return [w, w * 1.05] }, (t) => mix(AMB, DRK, (t - .42) * 2.4), () => [bi + 1, 0, 0], { seg: 12, keel: 2 })
    b.loft([.326, .344, .366, .390, .410].map((zz, i) => V(sg * (.124 + [0, .009, .011, .006, -.004][i]), .076, zz)), (_, i) => { const w = [.010, .0092, .0072, .0048, .001][i]; return [w, w] }, (t) => mix(AMB, DRK, .25 + t), () => [bi + 2, 0, 0], { seg: 8 }) }
  // 八隻腳：每隻三節
  for (const sg of [1, -1]) for (let i = 0; i < 4; i++) { const bi = LEG + (sg > 0 ? 0 : 12) + i * 3, th = [.95, .28, -.38, -.95][i], L = [.115, .125, .135, .160][i], o = V(sg * .052, .070, .112 - i * .042), d = V(sg * Math.cos(th), 0, Math.sin(th)), at = (r: number, y: number) => V(o.x + d.x * r, y, o.z + d.z * r), K = at(L * .48, .128 + i * .006), M = at(L * .92, .070), F = at(L * 1.16, .004)
    bones.push({ p: 0, at: o }, { p: bi, at: K }, { p: bi + 1, at: M }); const c = mix(PALE, AMB, .35 + rnd(i) * .2)
    b.loft([o, at(L * .16, .094), at(L * .34, .118), K], (_, k) => { const w = [.010, .0135, .0125, .0085][k]; return [w * .8, w] }, () => mix(c, RED, .12), () => [bi, 0, 0], { seg: 7, gran: .5 })
    b.loft([K, at(L * .60, .116), at(L * .78, .092), M], (_, k) => { const w = [.0085, .0098, .0082, .0055][k]; return [w * .8, w] }, () => c, () => [bi + 1, 0, 0], { seg: 7, gran: .5 })
    b.loft([M, at(L * 1.02, .040), at(L * 1.10, .016), F], (_, k) => { const w = [.0055, .0048, .0034, .0010][k]; return [w, w] }, (t) => mix(c, RED, t * .6), () => [bi + 2, 0, 0], { seg: 6, gran: .3 }) }
  // 眼：背上一對、小黑珠
  for (const sg of [1, -1]) b.loft([.127, .130, .135, .140, .143].map((q) => V(sg * .009, .1295, q)), (_, i) => { const w = [.0005, .0055, .0075, .0055, .0005][i]; return [w, w] }, () => [.004, .003, .003], () => [0, 0, 0], { seg: 8, gran: 0 })
  const mat = patch(new THREE.MeshLambertMaterial({ vertexColors: true }), { key: 'mk-scorp', vertHead: 'attribute float aG; varying float vG; varying vec3 vQ;', vert: { begin_vertex: '#C\n vG = aG; vQ = position;' }, fragHead: 'varying float vG; varying vec3 vQ; float scH;',
    frag: { map_fragment: `{ vec3 q = vQ * 3.4; vec2 u = abs(vQ.x) > .1 ? q.zy + 3.1 : q.xz; float n = texture2D(uNoise, u).a * .55 + texture2D(uNoise, u * .43 + .3).b * .45; scH = smoothstep(.42, .80, n) * vG; diffuseColor.rgb *= .74 + .75 * scH; diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.5, 1.35, 1.2) + vec3(.02, .010, .004), smoothstep(.55, .9, scH) * .5); }`,
      normal_fragment_maps: `{ vec3 dx = dFdx(vWP), dy = dFdy(vWP), nW = normalize((vec4(normal, 0.) * viewMatrix).xyz), r1 = cross(dy, nW), r2 = cross(nW, dx); float dt = dot(dx, r1); vec3 gr = sign(dt) * (dFdx(scH) * r1 + dFdy(scH) * r2); normal = normalize((viewMatrix * vec4(normalize(abs(dt) * nW - gr * .0022), 0.)).xyz); }`, lights_fragment_begin: COBRA_LIGHT('(.36+.62*vG+.32*scH)') } })
  return { geo: b.geo(), bones, mat }
}
export class Scorpion {
  root = new THREE.Group(); mesh: THREE.SkinnedMesh; speed = 0; sting = true; want = { raise: 1, wave: .3, flip: 0 }; w = { raise: 1, wave: .3, flip: 0 }; striking = -1; tip = new THREE.Vector3()
  private b: THREE.Bone[]; private q0: THREE.Vector3[]; private t = Math.random() * 9; private ph = 0
  constructor(scene: THREE.Object3D) {
    RIG ||= make(); const R = RIG; this.b = R.bones.map(() => new THREE.Bone()); R.bones.forEach((k, i) => { const o = this.b[i]; if (k.p >= 0) { this.b[k.p].add(o); o.position.copy(k.at).sub(R.bones[k.p].at) } else o.position.copy(k.at) }); this.q0 = this.b.map((o) => o.position.clone())
    const m = this.mesh = new THREE.SkinnedMesh(R.geo, R.mat); m.add(this.b[0]); m.updateMatrixWorld(true); m.bind(new THREE.Skeleton(this.b));halfSkeleton(m.skeleton); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; this.root.add(m); scene.add(this.root)
  }
  strike() { if (this.striking < 0) this.striking = 0 }
  update(dt: number) {
    const w = this.w, b = this.b, e = 1 - Math.exp(-6 * dt); this.t += dt; for (const k of ['raise', 'wave', 'flip'] as const) w[k] += (this.want[k] - w[k]) * e; this.ph += Math.abs(this.speed) * dt * 26
    let s = 0; if (this.striking >= 0) { this.striking += dt / .55; const k = this.striking; s = k < .28 ? Math.sin(k / .28 * 1.57) : Math.max(0, 1 - (k - .28) / .72); if (k >= 1) this.striking = -1 }
    const up = w.raise, br = Math.sin(this.t * 2.1) * .02; b[0].position.y = this.q0[0].y + br * .15 + w.flip * .03; b[0].rotation.set(-.05 * up, 0, w.flip * 3.05)
    const A = [.62, .60, .55, .62, .70, .55]; for (let i = 0; i < 6; i++) b[TAIL + i].rotation.set(A[i] * up * (1 + br) + (i < 3 ? .20 : -.24) * s + (1 - up) * .05, Math.sin(this.t * 1.3 + i * .5) * .03 * (1 - s), 0); b[TAIL + 5].scale.setScalar(this.sting ? 1 : .001)
    for (const sg of [0, 1]) { const o = CLAW + sg * 3, d = sg ? -1 : 1, v = Math.sin(this.t * 3.1 + sg * 1.9) * w.wave; b[o].rotation.set(-.12 - v * .22, d * (.10 + v * .10), 0); b[o + 1].rotation.set(-v * .18, d * -.18, 0); b[o + 2].rotation.y = d * (.10 + Math.max(0, v) * .5) }
    const mv = Math.min(1, Math.abs(this.speed) * 1.5); for (let sd = 0; sd < 2; sd++) for (let i = 0; i < 4; i++) { const o = LEG + sd * 12 + i * 3, p = this.ph + (i % 2 ? Math.PI : 0) + (sd ? Math.PI : 0) + i * .5, d = sd ? -1 : 1, li = Math.max(0, Math.sin(p)) * mv, fl = w.flip; b[o].rotation.set(0, d * -Math.cos(p) * .30 * mv * Math.sign(this.speed || 1), d * (li * .34 + fl * (.5 + Math.sin(this.t * 9 + i * 2 + sd) * .25))); b[o + 1].rotation.z = -d * (li * .16 + fl * .8); b[o + 2].rotation.z = -d * fl * .5 }
    b[TAIL + 5].getWorldPosition(this.tip)
  }
  dispose() { this.root.removeFromParent(); this.mesh.skeleton.dispose() }
}
