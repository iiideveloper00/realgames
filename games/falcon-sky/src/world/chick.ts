// 絨毛雛鳥：身體由距離場長出來，外面植上一簇簇絨羽。頭、下喙可以動。
import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { clamp, lerp, rng, smooth } from '../core/math'
import type { Bird } from '../birds/bird'
import { inject } from './atmos'
import type { Job } from '../core/slice'

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z)
type Ell = [number, number, number, number, number, number]   // 中心、半徑
const smin = (a: number, b: number, k: number) => { const h = clamp(.5 + .5 * (b - a) / k); return lerp(b, a, h) - k * h * (1 - h) }
const ell = (p: THREE.Vector3, e: Ell) => { const x = (p.x - e[0]) / e[3], y = (p.y - e[1]) / e[4], z = (p.z - e[2]) / e[5], k0 = Math.hypot(x, y, z), k1 = Math.hypot(x / e[3], y / e[4], z / e[5]); return k0 * (k0 - 1) / Math.max(k1, 1e-6) }
const field = (L: Ell[], k: number) => (p: THREE.Vector3) => { let d = 1; for (const e of L) d = d === 1 ? ell(p, e) : smin(d, ell(p, e), k); return d }
const W: [number, number] = [.97, .97]   // 貼圖上全白的一角：沒有羽毛的部位用

const BODY: Ell[] = [[0, .060, -.004, .060, .060, .064], [0, .106, .008, .046, .046, .042], [0, .138, .016, .030, .030, .030], [.045, .036, .030, .025, .028, .036], [-.045, .036, .030, .025, .028, .036], [.056, .092, -.006, .015, .040, .024], [-.056, .092, -.006, .015, .040, .024], [0, .036, -.062, .020, .018, .026]]
const HEAD: Ell[] = [[0, .012, .004, .0315, .0305, .0345], [0, -.006, .012, .024, .022, .026], [0, .002, .030, .012, .011, .014]]

/** 一簇絨羽：很多根從根部散開的細絲，四種長相 */
function* downTexture(): Job<THREE.DataTexture> {
  const c = document.createElement('canvas'); c.width = 512; c.height = 256; const x = c.getContext('2d')!, r = rng(31); x.lineCap = 'round'
  for (let k = 0; k < 4; k++) {
    const ox = k * 128
    x.save(); x.beginPath(); x.rect(ox + 1, 0, 126, 256); x.clip()
    for (let i = 0; i < 150; i++) {
      const a = (r() - .5) * 1.15, L = 120 + r() * 125 * (1 - Math.abs(a) * .7), cv = (r() - .5) * 60, g = 205 + r() * 50 | 0; x.strokeStyle = `rgba(${g},${g},${g},${.45 + r() * .5})`; x.lineWidth = .9 + r() * 1.5
      x.beginPath(); x.moveTo(ox + 64 + (r() - .5) * 26, 252); x.quadraticCurveTo(ox + 64 + Math.sin(a) * L * .4, 252 - L * .55, ox + 64 + Math.sin(a) * L * .62 + cv * .4, 252 - L); x.stroke()
    }
    x.restore(); yield
  }
  // 顏色一律填滿，避免縮小時暗邊；右上角留一塊全白不透明
  const d = x.getImageData(0, 0, 512, 256), a = d.data; for (let i = 0; i < a.length; i += 4) { const v = a[i + 3] ? a[i] : 235; a[i] = a[i + 1] = a[i + 2] = v } for (let y = 0; y < 14; y++) for (let q = 482; q < 512; q++) { const i = (y * 512 + q) * 4; a[i] = a[i + 1] = a[i + 2] = a[i + 3] = 255 }
  const t = new THREE.DataTexture(new Uint8Array(a.buffer.slice(0)), 512, 256, THREE.RGBAFormat); t.flipY = true; t.colorSpace = THREE.SRGBColorSpace; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.anisotropy = 4; t.needsUpdate = true; return t
}
type B = { p: number[]; n: number[]; u: number[]; c: number[]; g: number[]; i: number[] }
const nb = (): B => ({ p: [], n: [], u: [], c: [], g: [], i: [] })
const push = (b: B, p: THREE.Vector3, n: THREE.Vector3, u: number, v: number, c: number[], gl: number) => { b.p.push(p.x, p.y, p.z); b.n.push(n.x, n.y, n.z); b.u.push(u, v); b.c.push(...c); b.g.push(gl); return b.p.length / 3 - 1 }
function done(b: B) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(b.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(b.n, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(b.u, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(b.c, 3)); g.setAttribute('aG', new THREE.Float32BufferAttribute(b.g, 1)); g.setIndex(b.i); g.boundingSphere = new THREE.Sphere(V(), .4); return g }

/** 一片絨羽卡：從 p 沿 d 長出去，尾端往下垂 */
export function tuft(b: B, p: THREE.Vector3, n: THREE.Vector3, d: THREE.Vector3, L: number, w: number, c: number[], k: number, r: () => number, droop = .3) {
  const s = V().crossVectors(d, n).normalize(); if (s.lengthSq() < .5) s.set(1, 0, 0); const u0 = (k + .02) / 4, u1 = (k + .98) / 4, base = b.p.length / 3, q = V(), e = d.clone(), at = p.clone(), sh = .84 + r() * .26
  for (let j = 0; j < 3; j++) { const t = j / 2, ww = w * (j === 0 ? .55 : 1) * .5, nn = n.clone().multiplyScalar(.85).addScaledVector(d, .28).normalize(), ao = sh * lerp(.60, 1.06, t); for (const m of [-1, 1]) push(b, q.copy(at).addScaledVector(s, ww * m), nn, m < 0 ? u0 : u1, t * .97 + .01, [c[0] * ao, c[1] * ao, c[2] * ao], 0); at.addScaledVector(e, L / 2); e.y -= droop * .5; e.addScaledVector(n, -droop * .25).normalize() }
  for (let j = 0; j < 2; j++) { const o = base + j * 2; b.i.push(o, o + 1, o + 2, o + 1, o + 3, o + 2) }
}
function* skin(b: B, f: (p: THREE.Vector3) => number, o: THREE.Vector3, nu: number, nv: number, col: (p: THREE.Vector3, n: THREE.Vector3) => number[]): Job<(r: () => number) => { p: THREE.Vector3; n: THREE.Vector3 }> {
  const base = b.p.length / 3, at: { p: THREE.Vector3; n: THREE.Vector3 }[] = []
  const hit = (d: THREE.Vector3) => { let t = .16; const p = V(); for (let k = 0; k < 60; k++) { p.copy(o).addScaledVector(d, t); const h = f(p); if (h < 2e-4) break; t -= h * .8; if (t < 0) break } const e = 6e-4, n = V(f(p.clone().setX(p.x + e)) - f(p.clone().setX(p.x - e)), f(p.clone().setY(p.y + e)) - f(p.clone().setY(p.y - e)), f(p.clone().setZ(p.z + e)) - f(p.clone().setZ(p.z - e))).normalize(); return { p, n } }
  for (let j = 0; j <= nv; j++) { for (let i = 0; i <= nu; i++) { const t = j / nv * Math.PI, a = i / nu * 6.28318, h = hit(V(Math.sin(t) * Math.cos(a), Math.cos(t), Math.sin(t) * Math.sin(a))); push(b, h.p, h.n, ...W, col(h.p, h.n), 0) } yield }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const q = base + j * (nu + 1) + i; b.i.push(q, q + 1, q + nu + 1, q + 1, q + nu + 2, q + nu + 1) }
  return (r: () => number) => { const y = 1 - 2 * r(), a = r() * 6.283, h = Math.sqrt(1 - y * y); return hit(V(h * Math.cos(a), y, h * Math.sin(a))) }
}
function ball(b: B, c: THREE.Vector3, r: THREE.Vector3, col: number[], gl: number, s = 14) { const o = b.p.length / 3; for (let j = 0; j <= s; j++) for (let i = 0; i <= s; i++) { const t = j / s * Math.PI, a = i / s * 6.28318, n = V(Math.sin(t) * Math.cos(a), Math.cos(t), Math.sin(t) * Math.sin(a)); push(b, n.clone().multiply(r).add(c), n, ...W, col, gl) } for (let j = 0; j < s; j++) for (let i = 0; i < s; i++) { const q = o + j * (s + 1) + i; b.i.push(q, q + 1, q + s + 1, q + 1, q + s + 2, q + s + 1) } }
function tube(b: B, P: THREE.Vector3[], R: number[][], C: number[][], gl: number, s = 10) {
  const o = b.p.length / 3; P.forEach((p, j) => { const d = P[Math.min(j + 1, P.length - 1)].clone().sub(P[Math.max(j - 1, 0)]).normalize(), x = V(0, 1, 0).cross(d); if (x.lengthSq() < .01) x.set(1, 0, 0); x.normalize(); const y = d.clone().cross(x); for (let i = 0; i <= s; i++) { const a = i / s * 6.28318, n = x.clone().multiplyScalar(Math.cos(a)).addScaledVector(y, Math.sin(a)); push(b, p.clone().addScaledVector(x, Math.cos(a) * R[j][0]).addScaledVector(y, Math.sin(a) * R[j][1]), n, ...W, C[j], gl) } })
  for (let j = 0; j < P.length - 1; j++) for (let i = 0; i < s; i++) { const q = o + j * (s + 1) + i; b.i.push(q, q + s + 1, q + 1, q + 1, q + s + 1, q + s + 2) }
}

export function downMaterial(map: THREE.Texture) {
  const m = new THREE.MeshStandardMaterial({ map, vertexColors: true, roughness: 1, metalness: 0, side: THREE.DoubleSide, alphaTest: .30, envMapIntensity: .8 })
  m.onBeforeCompile = s => {
    inject(s); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float aG; varying float vG; varying vec3 vWp;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvG = aG;').replace('#include <project_vertex>', '#include <project_vertex>\nvWp = (modelMatrix * vec4(transformed, 1.0)).xyz;')
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vG; varying vec3 vWp;')
      .replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nif (!gl_FrontFacing) { normal = -normal; }')   // 絨羽兩面都朝外受光
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(1.0, .10, vG);')
      .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
{ float sh = auxAt(vWp.xz).r; reflectedLight.directDiffuse *= sh; reflectedLight.directSpecular *= sh; float fz = 1.0 - vG; vec3 L = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz); float bk = pow(saturate(dot(-normalize(vViewPosition), L) * .5 + .5), 3.0), rim = pow(1.0 - saturate(dot(normal, normalize(vViewPosition))), 2.0);
  reflectedLight.indirectDiffuse += diffuseColor.rgb * fz * (uSunCol * sh * (.055 * saturate(dot(normal, L) * .5 + .5) + .10 * rim * bk) + uAmbSky * rim * .25); }`)   // 絨毛透光
  }
  return m
}
export interface ChickKit { body: THREE.BufferGeometry; head: THREE.BufferGeometry; jaw: THREE.BufferGeometry; mat: THREE.MeshStandardMaterial; tex: THREE.Texture }
export function* chickKit(): Job<ChickKit> {
  const tex = yield* downTexture(), r = rng(57), white = (g = 1) => [.86 * g, .84 * g, .79 * g], F = field(BODY, .022), H = field(HEAD, .012)
  // ---- 身體 ----
  const b = nb(), wing = (p: THREE.Vector3) => smooth(.046, .056, Math.abs(p.x)) * smooth(.050, .062, p.y) * smooth(.135, .118, p.y) * smooth(.030, .012, p.z)
  const pick = yield* skin(b, F, V(0, .090, .006), 28, 24, p => white(.62 * lerp(.55, 1, smooth(-.005, .05, p.y))))
  for (let i = 0; i < 1500; i++) {
    if (i % 24 === 0) yield
    const { p, n } = pick(r); if (p.y < .006 || p.y > .150 && r() < .6) continue
    const w = wing(p), side = V(0, -1, -.25 - .3 * clamp(p.y * 6)), d = side.addScaledVector(n, -side.dot(n)).normalize().multiplyScalar(.9).addScaledVector(n, .55 + r() * .35).add(V(r() - .5, r() - .5, r() - .5).multiplyScalar(.55)).normalize()
    const g = lerp(.80, 1.04, smooth(.0, .07, p.y)), pin = w > .5 && r() < .30   // 翅膀上剛冒出的羽管
    if (pin) tuft(b, p, n, V(0, -1, -.35).addScaledVector(n, .12).normalize(), .020 + r() * .012, .0048, [.10, .11, .13], r() * 4 | 0, r, .1); else tuft(b, p, n, d, .013 + r() * .012, .0125 + r() * .007, white(g * (.93 + r() * .1)), r() * 4 | 0, r)
  }
  const pink = [.50, .37, .26], claw = [.05, .05, .055]
  for (const s of [1, -1]) for (const [a, L] of [[-.5, .036], [0, .042], [.5, .036]]) { const o = V(s * .044, .010, .056), D = V(Math.sin(a + s * .25), 0, Math.cos(a + s * .25)), q = (t: number, h: number) => o.clone().addScaledVector(D, L * t).setY(h); tube(b, [q(-.25, .014), q(.25, .012), q(.55, .009), q(.85, .006)], [[.0052, .005], [.0050, .0048], [.0044, .0042], [.0034, .0034]], [pink, pink, pink, pink], .25); tube(b, [q(.82, .007), q(1.0, .007), q(1.12, .001)], [[.0022, .0024], [.0015, .0016], [.0003, .0003]], [claw, claw, claw], .6, 6) }
  // ---- 頭（原點在脖子） ----
  const h = nb(), eye = (p: THREE.Vector3) => Math.hypot(Math.abs(p.x) - .0238, p.y - .0135, p.z - .0235), face = (p: THREE.Vector3) => smooth(.032, .039, p.z) * smooth(.014, .005, Math.abs(p.x)) * smooth(-.016, -.004, p.y)
  const ph = yield* skin(h, H, V(0, .008, .004), 26, 20, p => { const e = smooth(.0150, .0095, eye(p)), k = Math.max(e * .8, face(p) * .55); return [lerp(.55, .30, k), lerp(.54, .32, k), lerp(.51, .33, k)] })
  for (let i = 0; i < 820; i++) {
    if (i % 24 === 0) yield
    const { p, n } = ph(r), e = eye(p); if (e < .0106 || face(p) > .55 || p.y < -.018 && r() < .5) continue
    const away = V(0, -.35, -1), d = away.addScaledVector(n, -away.dot(n)).normalize().multiplyScalar(1).addScaledVector(n, .40 + r() * .3).add(V(r() - .5, r() - .5, r() - .5).multiplyScalar(.5)).normalize(), sm = smooth(.008, .024, e) * lerp(1, .55, smooth(.016, .036, p.z)), g = lerp(.74, 1.03, smooth(.009, .019, e))
    tuft(h, p, n, d, (.0076 + r() * .0066) * lerp(.55, 1, sm), .0092 * lerp(.6, 1, sm), white(g), r() * 4 | 0, r, .2)
  }
  yield; for (const s of [1, -1]) {   // 眼：藍灰色的眼圈、又大又黑的眼珠
    ball(h, V(s * .0196, .0135, .0232), V(.0086, .0098, .0098), [.20, .25, .27], .25, 18); ball(h, V(s * .0212, .0135, .0246), V(.0086, .0083, .0083), [.012, .009, .008], .93, 20)
  }
  const cere = [.34, .44, .47], horn = [.20, .25, .29], tip = [.07, .08, .095], K = 9, up: THREE.Vector3[] = [], ur: number[][] = [], uc: number[][] = []
  for (let i = 0; i < K; i++) { const t = i / (K - 1); up.push(V(0, .0085 - .0170 * Math.pow(t, 2.5), .0325 + .0205 * Math.sin(Math.min(t * 1.25, 1.2) * 1.25))); const q = Math.pow(1 - t, .6) + .02; ur.push([.0092 * q, .0098 * q]); uc.push(t < .3 ? cere : t < .7 ? horn : tip) } tube(h, up, ur, uc, .55, 14)
  for (const s of [1, -1]) ball(h, V(s * .0066, .0120, .0372), V(.0012, .0012, .0012), [.02, .02, .02], .1, 6)
  ball(h, V(0, .0005, .0310), V(.0066, .0042, .0105), [.42, .09, .10], .35, 10)   // 口腔
  const j = nb(); tube(j, [0, .35, .7, 1].map(t => V(0, -.0012 * t, .0175 * t)), [[.0080, .0034], [.0070, .0032], [.0048, .0026], [.0006, .0006]], [cere, horn, horn, tip], .5, 12); ball(j, V(0, .0014, .0055), V(.0044, .0014, .0065), [.50, .13, .14], .4, 10)
  yield; const body = done(b); yield; const head = done(h); yield; return { body, head, jaw: done(j), tex, mat: downMaterial(tex) }
}
/** 一隻雛鳥：look = 歪頭與左右看、gape = 張嘴、perk = 伸脖子 */
export class Chick {
  g = new THREE.Group(); private head = new THREE.Group(); private jaw: THREE.Mesh; private body: THREE.Mesh
  constructor(k: ChickKit) { const m = (g: THREE.BufferGeometry) => { const x = new THREE.Mesh(g, k.mat); x.receiveShadow = true; return x }; this.body = m(k.body); this.jaw = m(k.jaw); this.jaw.position.set(0, .0005, .0325); this.head.add(m(k.head), this.jaw); this.g.add(this.body, this.head) }
  pose(yaw: number, tilt: number, pitch: number, gape: number, perk: number, breath: number) { this.head.position.set(0, .158 + perk * .020, .020 + perk * .010); this.head.rotation.set(-pitch - gape * .45, yaw, tilt, 'YXZ'); this.jaw.rotation.x = .06 + gape * .85; this.body.scale.set(1 + breath * .015, 1 + perk * .06, 1 + breath * .015) }
}
/** 換羽中的幼鳥：羽毛長好了，身上還黏著沒掉光的絨毛。直接長在鳥的骨架上，跟著動 */
export function* fluffOn(b: Bird, k: ChickKit, count = 260): Job<THREE.BufferGeometry> {
  const g = b.mesh.geometry, P = g.attributes.position, N = g.attributes.normal, I = g.attributes.skinIndex, S = g.attributes.skinWeight, r = rng(23), o = nb(), si: number[] = [], sw: number[] = [], p = V(), n = V()
  for (let t = 0, m = 0; m < count && t < 60000; t++) {
    if (t % 400 === 399) yield
    const i = r() * P.count | 0; if (I.getX(i) !== 0) continue; p.fromBufferAttribute(P, i); n.fromBufferAttribute(N, i); const crown = p.z > .125, eye = Math.hypot(Math.abs(p.x) - .0218, p.y - .0225, p.z - .1530); if (eye < .02 || p.z > .172 || p.z < -.13 || p.y < -.01 && r() < .6) continue
    if (r() > (crown && p.y > .02 ? 1 : p.y > .012 ? .35 : .22)) continue
    const f = V(0, 0, -1), d = f.addScaledVector(n, -f.dot(n)).normalize().addScaledVector(n, .5 + r() * .5).add(V(r() - .5, r() - .5, r() - .5).multiplyScalar(.6)).normalize(), c = o.p.length / 3; tuft(o, p, n, d, (.012 + r() * .016) * (crown ? .7 : 1), .011 + r() * .008, [.84, .81, .76], r() * 4 | 0, r, .1)
    for (let q = c; q < o.p.length / 3; q++) { si.push(0, I.getY(i), 0, 0); sw.push(S.getX(i), S.getY(i), 0, 0) } m++
  }
  const q = done(o); q.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4)); q.setAttribute('skinWeight', new THREE.Float32BufferAttribute(sw, 4)); return q
}
/** 蛋：赤褐色、滿是細斑 */
export function* eggs(): Job<THREE.Mesh> {
  const r = rng(8), L: THREE.BufferGeometry[] = []; for (let k = 0; k < 3; k++) { const g = new THREE.SphereGeometry(.026, 36, 24), p = g.attributes.position, c = new Float32Array(p.count * 3); yield; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), t = y / .026; p.setXYZ(i, x * (1 - .10 * t), y * 1.26, z * (1 - .10 * t)) } yield; g.computeVertexNormals(); yield; g.setAttribute('color', new THREE.BufferAttribute(c.fill(1), 3)); g.rotateZ(1.35 + r() * .3); g.rotateY(k * 2.1 + .4); g.translate([.030, -.028, .004][k], .042, [.012, .018, -.036][k]); L.push(g); yield }
  const c = document.createElement('canvas'); c.width = 256; c.height = 128; const x = c.getContext('2d')!; x.fillStyle = '#8f6246'; x.fillRect(0, 0, 256, 128); for (let i = 0; i < 2600; i++) { const y = r() * 128, a = r(), big = r() < .06; x.fillStyle = `rgba(${70 + a * 60 | 0},${26 + a * 26 | 0},${14 + a * 12 | 0},${.25 + r() * .5})`; x.beginPath(); x.ellipse(r() * 256, y, (big ? 3 + r() * 5 : .5 + r() * 1.5), (big ? 2 + r() * 3 : .5 + r()), r() * 3, 0, 7); x.fill(); if (i % 400 === 399) yield } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; yield
  const m = new THREE.Mesh(mergeGeometries(L)!, new THREE.MeshStandardMaterial({ map: t, color: 0xb9b0a6, roughness: .74 })); m.castShadow = m.receiveShadow = true; return m
}
