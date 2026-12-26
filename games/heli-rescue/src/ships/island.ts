import { Mesh } from '@babylonjs/core/Meshes/mesh'
import { VertexData } from '@babylonjs/core/Meshes/mesh.vertexData'
import { TransformNode } from '@babylonjs/core/Meshes/transformNode'
import { PhysicsBody } from '@babylonjs/core/Physics/v2/physicsBody'
import { PhysicsShapeBox, PhysicsShapeMesh } from '@babylonjs/core/Physics/v2/physicsShape'
import { PhysicsMotionType } from '@babylonjs/core/Physics/v2/IPhysicsEnginePlugin'
import { PBRMaterial } from '@babylonjs/core/Materials/PBR/pbrMaterial'
import { Quaternion, Vector3 } from '@babylonjs/core/Maths/math.vector'
import { Color3 } from '@babylonjs/core/Maths/math.color'
import type { Scene } from '@babylonjs/core/scene'
import { Geo } from '../core/geo'
import { mats } from '../core/mats'
import { clamp, fbm3, lerp, rng, smooth, V } from '../core/math'
import type { Ocean } from '../sea/ocean'
import { railStrip } from './ship'
type P3 = [number, number, number]
/** 基地設施的整平地：x、地面高、z、整平半徑 */
export const FLAT: Record<string, [number, number, number, number]> = { radar: [-14, 33, -9, 6], fuel: [27, 23.5, 37, 9], med: [2, 27.5, -42, 9], shop: [0, 20.5, 43, 9], dorm: [-33, 19.5, -30, 10], mast: [-50, 25.5, 8, 6], hangar: [61, 18, 9, 10], pier: [66, 2.6, 52, 0] }
export const PAD = V(38, 15.2, -18), PADH = 0.6, LIGHT = V(-34, 0, 22)
/** 火山岩小島：機坪、機棚、燈塔 */
export function isleH(x: number, z: number) {
  const a = Math.atan2(z, x), r = Math.hypot(x * 0.86, z * 1.12), edge = 78 + 17 * fbm3(Math.cos(a) * 1.7 + 4, Math.sin(a) * 1.7, 0.5, 4) * 2 + 9 * Math.sin(a * 3 + 1), t = r / edge
  let h = 19 * smooth(1.10, 0.80, t) + 13 * smooth(0.85, 0.0, t) + (fbm3(x * 0.032 + 3, 0.2, z * 0.032, 5) * 13) * smooth(1.35, 0.9, t) + fbm3(x * 0.14, 1.7, z * 0.14, 4) * 3.2 * smooth(1.5, 0.95, t) * (0.35 + 0.65 * smooth(0.55, 1, t)) - 24 * smooth(0.98, 1.75, t) + 1.2 * smooth(1.2, 0.9, t)
  const f = (p: Vector3, y: number, r0: number, r1: number) => { h = lerp(h, y, 1 - smooth(r0, r1, Math.hypot(x - p.x, z - p.z))) }; f(PAD, PAD.y, 17, 34); f(V(12, 0, -4), 16.4, 12, 26); f(LIGHT, 25, 5, 20); for (const k in FLAT) { const q = FLAT[k]; if (q[3]) f({ x: q[0], z: q[2] } as Vector3, q[1], q[3], q[3] + 9) } return h
}
export class Island {
  root!: TransformNode; lamp = V(LIGHT.x, 25 + 16.4, LIGHT.z); meshes: Mesh[] = []; casters: Mesh[] = []; private beam!: TransformNode; private bodies: PhysicsBody[] = []
  ;*build(scene: Scene, ocean: Ocean): Generator<undefined, void> {
    const root = (this.root = new TransformNode('isle', scene)), NA = 150, NR = 64, R = 168
    const pt = (u: number, v: number): P3 => { const a = u * 6.283185, r = 1 + (R - 1) * Math.pow(v, 0.85), x = Math.cos(a) * r, z = Math.sin(a) * r; return [x, isleH(x, z), z] }
    const g = new Geo(); yield* g.loftS(pt, NA, NR, () => [0, 1, 0]); g.boxUv(9); yield
    for (let i = 0; i < g.p.length / 3; i++) { const y = g.p[i * 3 + 1], wet = smooth(4.5, 1.0, y); const k = 1 - 0.55 * wet; g.c[i * 4] = k; g.c[i * 4 + 1] = k; g.c[i * 4 + 2] = k }
    const rock = g.build('rock', scene, mats.surf('rock', { bump: 1.2 }), root); rock.receiveShadows = true
    yield
    const gr = new Geo(); gr.p = g.p.slice(); gr.n = g.n.slice(); gr.c = g.c.slice(); for (let i = 0; i < g.p.length / 3; i++) { if (!(i % 400)) yield; const x = g.p[i * 3], y = g.p[i * 3 + 1], z = g.p[i * 3 + 2], ny = g.n[i * 3 + 1]; gr.uv.push(x / 7, z / 7); gr.p[i * 3 + 1] = y + 0.06; const a = smooth(0.74, 0.88, ny + fbm3(x * 0.2, 0, z * 0.2, 3) * 0.2) * smooth(8, 13, y + fbm3(x * 0.1, 3, z * 0.1, 3) * 5) * smooth(12.4, 14.5, Math.hypot(x - PAD.x, z - PAD.z)); const v = 0.95 + fbm3(x * 0.05, 9, z * 0.05, 3) * 0.5; gr.c[i * 4] = gr.c[i * 4 + 1] = gr.c[i * 4 + 2] = v; gr.c[i * 4 + 3] = a }
    for (let i = 0; i < g.idx.length; i += 3) { const [a, b, c] = [g.idx[i], g.idx[i + 1], g.idx[i + 2]]; if (gr.c[a * 4 + 3] + gr.c[b * 4 + 3] + gr.c[c * 4 + 3] > 0.02) gr.idx.push(a, b, c) }
    const gm = mats.surf('grass', { bump: 1 }).clone('grassA') as PBRMaterial; gm.transparencyMode = PBRMaterial.PBRMATERIAL_ALPHABLEND; gm.zOffset = -1; mats.fin(gm); const grass = gr.build('grass', scene, gm, root); grass.hasVertexAlpha = true; grass.receiveShadows = true; grass.alphaIndex = -5; this.meshes.push(rock, grass)
    yield
    // 機坪
    const pad = new Geo().at([PAD.x, PAD.y + PADH / 2 - 0.4, PAD.z], null, (q) => { q.uvs = 0.12; q.cyl(12.5, 12.2, PADH + 0.8, 40) }); const pm = pad.build('pad', scene, mats.surf('conc', { bump: 0.8 }), root); pm.receiveShadows = true
    const pt2 = mats.canvas('padH', 512, 512, (c) => { c.scale(0.5, 0.5); c.clearRect(0, 0, 1024, 1024); c.lineWidth = 26; c.strokeStyle = '#dcd8c8'; c.beginPath(); c.arc(512, 512, 470, 0, 7); c.stroke(); c.lineWidth = 20; c.strokeStyle = '#c9982a'; c.beginPath(); c.arc(512, 512, 300, 0, 7); c.stroke(); c.fillStyle = '#dcd8c8'; for (const x of [390, 584]) c.fillRect(x, 330, 50, 364); c.fillRect(430, 487, 170, 50); c.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 2600; i++) { c.globalAlpha = Math.random() * 0.5; c.fillRect(Math.random() * 1024, Math.random() * 1024, 2 + Math.random() * 9, 1 + Math.random() * 4) } }, true)
    const dm = new PBRMaterial('padH', scene); dm.albedoTexture = pt2; dm.useAlphaFromAlbedoTexture = true; dm.transparencyMode = 3; dm.metallic = 0; dm.roughness = 0.75; dm.zOffset = -2; mats.fin(dm); const dg = new Geo(), y = PAD.y + PADH + 0.012; { const a = dg.v(PAD.x - 11.8, y, PAD.z - 11.8, 0, 1, 0, 0, 0), b = dg.v(PAD.x + 11.8, y, PAD.z - 11.8, 0, 1, 0, 1, 0), c = dg.v(PAD.x + 11.8, y, PAD.z + 11.8, 0, 1, 0, 1, 1), d = dg.v(PAD.x - 11.8, y, PAD.z + 11.8, 0, 1, 0, 0, 1); dg.quad(a, b, c, d) } dg.build('padd', scene, dm, root).receiveShadows = true
    yield
    // 建物
    const b = new Geo(), w = new Geo(), rl = new Geo(); b.uvs = 0.2; b.color = [0.78, 0.79, 0.77]
    b.at([10, 16.2, -6], [0, 18, 0], (q) => { q.at([0, 3.4, 0], null, (e) => e.box(17, 6.8, 14, 0.1)); q.color = [0.34, 0.12, 0.06]; q.surf((u, v) => { const a = u * Math.PI, x = -Math.cos(a) * 8.8, h = 6.6 + Math.sin(a) * 2.3; return [x, h, -7.4 + 14.8 * v, -Math.cos(a) * 0.4, Math.sin(a) + 0.3, 0, u * 6, v * 4] }, 18, 1); q.color = [0.30, 0.34, 0.36]; q.at([8.55, 2.8, 0], null, (e) => { for (let i = 0; i < 6; i++) e.at([0, 0, -5 + i * 2], null, (z) => z.box(0.12, 5.4, 1.92, 0.03)) }); q.color = [0.70, 0.71, 0.69]; q.at([-2, 2.1, -11], null, (e) => e.box(11, 4.2, 8, 0.1)); for (let i = 0; i < 4; i++) w.at([10, 16.2, -6], [0, 18, 0], (e) => e.at([-6 + i * 2.6, 2.4, -15.05], null, (z) => z.box(1.6, 1.2, 0.08, 0.03))) })
    yield
    // 燈塔
    b.color = [0.86, 0.86, 0.83]; b.at([LIGHT.x, 25 + 7, LIGHT.z], null, (q) => { q.cyl(2.5, 1.7, 14, 28); q.color = [0.55, 0.08, 0.04]; q.at([0, 0.8, 0], null, (e) => e.cyl(2.16, 1.98, 3.0, 28, false)); q.color = [0.25, 0.27, 0.28]; q.at([0, 7.2, 0], null, (e) => e.cyl(2.5, 2.5, 0.25, 28)); q.at([0, 11.1, 0], null, (e) => e.sphere(1.5, 1.1, 1.5, 18, 0, Math.PI / 2)); for (let i = 0; i < 8; i++) q.at([Math.cos(i * 0.785) * 1.35, 9.3, Math.sin(i * 0.785) * 1.35], null, (e) => e.cyl(0.05, 0.05, 3.6, 6)) }); w.at([LIGHT.x, 34.3 + 7, LIGHT.z], null, (q) => q.cyl(1.25, 1.25, 3.2, 16, false)); const ring: P3[] = []; for (let i = 0; i <= 20; i++) ring.push([LIGHT.x + Math.cos(i / 20 * 6.283) * 2.4, 39.3, LIGHT.z + Math.sin(i / 20 * 6.283) * 2.4]); railStrip(rl, ring, 1)
    b.color = [0.7, 0.71, 0.7]; b.at([24, 21.5, 6], null, (q) => q.cyl(0.10, 0.06, 9, 8)); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; b.color = [0.10, 0.10, 0.10]; b.at([PAD.x + Math.cos(a) * 11.9, PAD.y + PADH + 0.08, PAD.z + Math.sin(a) * 11.9], null, (q) => q.cyl(0.13, 0.10, 0.16, 10)) }
    const bm = b.build('bld', scene, mats.surf('hull', { bump: 0.5 }), root); bm.receiveShadows = true; this.casters.push(bm); w.build('bw', scene, mats.plain('win0.5', 0.08, 0.1, { albedoColor: new Color3(0.012, 0.016, 0.018), emissiveColor: new Color3(0.5, 0.36, 0.19) } as Partial<PBRMaterial>), root); rl.build('br', scene, scene.getMaterialByName('rail'), root)
    yield
    // 岸邊落石：順著海岸線隨機散落
    const rk = new Geo(), rn = rng(31); for (let i = 0; i < 70; i++) { yield; const a = rn() * 6.283; let r = 60; while (r < 150 && isleH(Math.cos(a) * r, Math.sin(a) * r) > 1.5 - rn() * 3) r += 1.5; const x = Math.cos(a) * r, z = Math.sin(a) * r, s = 0.8 + rn() ** 3 * 4.5; boulder(rk, x, isleH(x, z) + s * 0.15, z, s, rn) } const rkm = rk.build('blds', scene, mats.surf('rock', { bump: 1.2 }), root); rkm.receiveShadows = true
    this.beam = new TransformNode('lbeam', scene); this.beam.parent = root; this.beam.position.copyFrom(this.lamp)
    yield
    // 海面用的高度圖
    const n = 256, H = new Uint8Array(n * n); for (let j = 0; j < n; j++) { yield; for (let i = 0; i < n; i++) H[j * n + i] = 255 * clamp(isleH(((i + 0.5) / n * 2 - 1) * 168, ((j + 0.5) / n * 2 - 1) * 168) / 60 + 0.5) } ocean.setIsland(H, n, 0, 0, 168, 60)
    yield
    const st = (node: any, shape: any) => { const b2 = new PhysicsBody(node, PhysicsMotionType.STATIC, false, scene); shape.material = { friction: 0.9, restitution: 0 }; b2.shape = shape; this.bodies.push(b2) }; // 島的碰撞外形分六塊做：一整塊會讓慢手機停 0.15 秒
    for (let q = 0, N = 6; q < N; q++) { yield; const T = Math.ceil(g.idx.length / 3 / N) * 3, at = new Map<number, number>(), vd = new VertexData(), P: number[] = [], I: number[] = []; for (const i of g.idx.slice(q * T, (q + 1) * T)) { let k = at.get(i); if (k === undefined) { at.set(i, (k = P.length / 3)); P.push(g.p[i * 3], g.p[i * 3 + 1], g.p[i * 3 + 2]) } I.push(k) } vd.positions = P; vd.indices = I; const m = new Mesh('rockc', scene), n2 = new TransformNode('rockp', scene); vd.applyToMesh(m); st(n2, new PhysicsShapeMesh(m, scene)); m.dispose() } yield
    const pn = new TransformNode('padp', scene); pn.position.set(PAD.x, PAD.y + PADH / 2, PAD.z); st(pn, new PhysicsShapeBox(V(), Quaternion.Identity(), V(20, PADH, 20), scene)); const hn = new TransformNode('hgp', scene); hn.position.set(10, 20.5, -6); hn.rotationQuaternion = Quaternion.RotationYawPitchRoll(18 * Math.PI / 180, 0, 0); st(hn, new PhysicsShapeBox(V(), Quaternion.Identity(), V(17, 9, 14), scene)); const ln = new TransformNode('ltp', scene); ln.position.set(LIGHT.x, 33, LIGHT.z); st(ln, new PhysicsShapeBox(V(), Quaternion.Identity(), V(4, 20, 4), scene))
  }
}
export function boulder(g: Geo, x: number, y: number, z: number, s: number, rn: () => number) { const o = rn() * 99, sy = 0.55 + rn() * 0.4; g.color = [0.8, 0.8, 0.8]; g.at([x, y, z], [rn() * 30, rn() * 360, rn() * 30], (q) => { const pt = (u: number, v: number): P3 => { const a = u * 6.283185, b = v * Math.PI, nx = Math.cos(a) * Math.sin(b), ny = Math.cos(b), nz = Math.sin(a) * Math.sin(b), r = s * (0.8 + 0.6 * fbm3(nx * 1.1 + o, ny * 1.1, nz * 1.1, 2) + 0.22 * fbm3(nx * 3.3 + o, ny * 3.3, nz * 3.3, 4)); return [nx * r, ny * r * sy, nz * r] }, big = s > 3; q.loft(pt, big ? 30 : 14, big ? 18 : 9, (p) => p, undefined, 0, (u, v) => { const p = pt(u, v); return [(p[0] + p[1] * 0.7) / 3.4, (p[2] + p[1] * 0.7) / 3.4] }) }) }
/** 礁石群（漁船擱淺處） */
export function makeReef(scene: Scene, ocean: Ocean, at: Vector3, heading: number, slot: number) {
  const n = new TransformNode('reef', scene), g = new Geo(), rn = rng(8), s = Math.sin(heading), c = Math.cos(heading), R: [number, number, number, number][] = [[-5, -1.2, 9, 5.5], [5.5, -1.6, 4, 5], [9, -0.6, 12, 6.5], [-9, -1.8, 1, 4.6], [2, -2.2, 14, 6], [14, -1.4, 1, 4.5], [-13, -1.2, 13, 5], [-3, -2.6, -4, 5], [6, -2.8, -5, 5], [19, -2, 17, 5.5]]
  for (const [x, y, z, r] of R) boulder(g, x * c + z * s, y, -x * s + z * c, r, rn); const m = g.build('reef', scene, mats.surf('rock', { bump: 1.3 }), n); m.receiveShadows = true; n.position.copyFrom(at); const L = (x: number, z: number) => [at.x + x * c + z * s, at.z - x * s + z * c]; const a = L(-11, 8), b = L(14, 11); ocean.setObj(slot, a[0], a[1], b[0], b[1], 7, 1, 9, 0.6); return n
}
