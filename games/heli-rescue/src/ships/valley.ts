import { Mesh } from '@babylonjs/core/Meshes/mesh'
import { VertexData } from '@babylonjs/core/Meshes/mesh.vertexData'
import '@babylonjs/core/Meshes/thinInstanceMesh'
import { Matrix, Quaternion, Vector3 } from '@babylonjs/core/Maths/math.vector'
import { TransformNode } from '@babylonjs/core/Meshes/transformNode'
import type { Scene } from '@babylonjs/core/scene'
import type { Texture } from '@babylonjs/core/Materials/Textures/texture'
import { PhysicsBody } from '@babylonjs/core/Physics/v2/physicsBody'
import { PhysicsShapeBox, PhysicsShapeContainer } from '@babylonjs/core/Physics/v2/physicsShape'
import { PhysicsMotionType } from '@babylonjs/core/Physics/v2/IPhysicsEnginePlugin'
import { Geo } from '../core/geo'
import { mats } from '../core/mats'
import { clamp, rng, V } from '../core/math'
import { hasFac } from '../core/save'
import { VALLEY } from '../game/places'
import { Land, type Ledge } from '../sea/land'
import type { Env } from '../sea/env'
import type { Ocean } from '../sea/ocean'
import type { Waves } from '../sea/waves'
import { house, railStrip, Ship, win } from './ship'
import { Fixed, padDisc, padMark } from './structures'
type P3 = [number, number, number]
const WALL: P3[] = [[0.74, 0.73, 0.69], [0.62, 0.66, 0.67], [0.74, 0.66, 0.54], [0.70, 0.70, 0.72], [0.60, 0.55, 0.50]], TIN: P3[] = [[0.06, 0.20, 0.36], [0.05, 0.27, 0.18], [0.42, 0.07, 0.04], [0.36, 0.38, 0.39]]
/** 泡在洪水裡的那塊平地 */ const GROUND = -2.2
export interface Roof { p: Vector3; w: number; d: number; yaw: number }
/** 青嵐溪谷：山、樹、村子、紅橋、堰塞壩、岩棚、營地。水面是同一片海面著色器 */
export class Valley extends Fixed {
  lots: {x:number;z:number;W:number;D:number;top:number;yaw:number;flat:boolean;k:number}[] = []
  get meta() { return this.land.meta }
  land: Land; /** 站得住人的平屋頂 */ roofs: Roof[] = []; school!: Roof; ledges: Ledge[] = []; camp = V(); damTop = V(); bridgeAt = V(); private whole: Mesh[] = []; /** 三段橋面：潰堤時中間那段會掉 */ spans: { n: TransformNode; v: Vector3; w: number; gone: number; at: Vector3 }[] = []; private logs!: Mesh; private lm!: Float32Array; private lz: number[] = []; private campN: TransformNode | null = null; private lake!: Mesh; private wall!: TransformNode; ready_ = false
  /** 橋面的碰撞箱（橋斷了就沒有） */ private deckBox: number[] = []; private deck: PhysicsBody | null = null
  /** 堰塞壩破了多少 */ broke = 0; private spill: ReturnType<Land['fall']>[] = []; /** 潰壩的水頭走到哪裡 */ burst!: ReturnType<Land['burst']>
  constructor(scene: Scene) { super(scene, '青嵐溪谷', 1500); this.pos.copyFrom(VALLEY); this.land = new Land(scene, this.root, VALLEY); this.root.position.copyFrom(VALLEY) }
  /** 這塊地是分段蓋的，中間讓畫面動 */
  *build(buf: ArrayBuffer, foam: Texture): Generator<unknown, void> {
    yield* this.land.build(buf); const M = this.land.meta, s = this.scene, rn = rng(77), g = new Geo(), t = new Geo(), w = new Geo(), rl = new Geo(), R = (z: number) => this.land.river(z), boxes: number[][] = []; this.ledges = M.ledge; this.camp.set(...M.camp).addInPlace(VALLEY); g.uvs = 0.22; yield
    // ---- 村子：透天厝，一半是鐵皮頂、一半是平頂（人就在平頂上）----
    const spot = (x: number, z: number, W: number, D: number, fl: number, yaw: number, flat: boolean, k: number) => {
      const H = fl * 3.1, y = GROUND, c = WALL[k % WALL.length], top = y + H; this.lots.push({x,z,W,D,top,yaw,flat,k}); g.at([x, 0, z], [0, yaw, 0], (q) => w.at([x, 0, z], [0, yaw, 0], (e) => { for (let f = 0; f < fl; f++) house(q, e, 0, y + f * 3.1, 0, W, 3.1, D, c, 1.15, 0.55, Math.max(2, Math.round(D / 2.6))); q.color = [c[0] * 0.8, c[1] * 0.8, c[2] * 0.8]; for (let f = 1; f < fl; f++) q.at([0, y + f * 3.1, D / 2 + 0.45], null, (o) => o.box(W * 0.94, 0.95, 0.9, 0.04)) /* 陽台 */
        if (flat) { q.color = [0.34, 0.35, 0.35]; q.at([0, top + 0.02, 0], null, (o) => o.box(W - 0.2, 0.06, D - 0.2, 0.01)); q.color = c; for (const [a, b, l, m] of [[0, D / 2, W, 0.16], [0, -D / 2, W, 0.16], [W / 2, 0, 0.16, D], [-W / 2, 0, 0.16, D]]) q.at([a, top + 0.4, b], null, (o) => o.box(l, 0.8, m, 0.03)); /* 樓梯間和水塔放在角落，中間留給人 */ q.at([W / 2 - 1.3, top + 1.15, -D / 2 + 1.4], null, (o) => o.box(2.3, 2.3, 2.4, 0.05)); q.color = [0.66, 0.68, 0.70]; q.at([W / 2 - 1.3, top + 3.0, -D / 2 + 1.4], null, (o) => { o.cyl(0.62, 0.62, 1.3, 14); o.at([0, 0.85, 0], null, (i) => i.cyl(0.62, 0.12, 0.4, 14)) }) }
      })); if (flat) { this.roofs.push({ p: V(x, top + 0.06, z), w: W, d: D, yaw: yaw * Math.PI / 180 }); boxes.push([x, y + H / 2, z, W, H + 0.1, D, yaw * Math.PI / 180]) } else { t.color = TIN[k % TIN.length]; t.at([x, 0, z], [0, yaw, 0], (q) => { const e = W / 2 + 0.7, h = 1.5; for (const sg of [-1, 1]) q.surf((u, v) => { const a = u * e; return [sg * a, top + h * (1 - u) + 0.35, (v - 0.5) * (D + 1.4), sg * h / e, 1, 0, v * (D + 1.4) / 3.2, u * 1.6] }, 1, 1) }); boxes.push([x, y + H / 2 + 0.8, z, W + 1, H + 1.6, D, yaw * Math.PI / 180]) }
    }
    let k = 0; for (const [side, off] of [[-1, 52], [1, 55], [-1, 82], [1, 88]] as const) for (let z = 118; z < 392; z += 21 + rn() * 9) {
      const x = R(z) + side * (off + rn() * 7); k++; if (this.land.h(x + VALLEY.x, z + VALLEY.z) > 1.2 || rn() < 0.14 || (side < 0 && Math.abs(z - 262) < 38) || Math.hypot(x - (M.camp[0]), z - M.camp[2]) < 46) continue
      spot(x, z, 5.4 + rn() * 3.2, 9 + rn() * 4.5, 1 + (rn() * 2.4 | 0) + (off > 70 ? 0 : 1), side * 90 + (rn() - 0.5) * 16, k % 2 === 0, k); if (k % 5 === 0) yield
    }
    // 國小：三層長校舍，平屋頂最大、最高
    { const x = R(262) - 66, z = 262, y = GROUND, W: P3 = [0.80, 0.74, 0.60], H = 9.9; for (let f = 0; f < 3; f++) { house(g, w, x, y + f * 3.3, z, 11, 3.3, 46, W, 1.5, 0.55, 14); g.color = [0.62, 0.20, 0.10]; g.at([x + 6.3, y + f * 3.3 + 0.55, z], null, (q) => q.box(1.6, 1.1, 46, 0.04)); for (let i = 0; i < 9; i++) g.at([x + 6.9, y + f * 3.3 + 1.9, z - 22 + i * 5.5], null, (q) => q.box(0.35, 2.9, 0.35, 0.03)) } g.color = [0.36, 0.37, 0.37]; g.at([x + 0.6, y + H + 0.05, z], null, (q) => q.box(12.4, 0.2, 46.4, 0.02)); railStrip(rl, [-23, -11.5, 0, 11.5, 23].map((d) => [x + 6.7, y + H + 0.15, z + d] as P3), 1.05); railStrip(rl, [-23, -11.5, 0, 11.5, 23].map((d) => [x - 5.5, y + H + 0.15, z + d] as P3), 1.05); g.color = W; g.at([x - 2, y + H + 1.5, z - 19], null, (q) => q.box(5, 3, 5, 0.06)); g.color = [0.55, 0.05, 0.03]; g.at([x + 1.5, y + H + 0.17, z + 7], null, (q) => q.box(9, 0.03, 0.8, 0.004)); this.school = { p: V(x + 0.8, y + H + 0.15, z + 7), w: 12, d: 44, yaw: 0 }; boxes.push([x + 0.6, y + H / 2, z, 12.4, H + 0.3, 46.4]) } yield
    // 電線桿：沿著看不見的路，告訴人水有多深
    { g.color = [0.40, 0.39, 0.36]; for (const sd of [-1, 1]) { let p: P3 | null = null; for (let z = 100; z < 400; z += 33) { const x = R(z) + sd * 41, y = GROUND; if (this.land.h(x + VALLEY.x, z + VALLEY.z) > 1) { p = null; continue } g.at([x, y + 4.6, z], [sd * 2, 0, 3 * Math.sin(z)], (q) => { q.cyl(0.17, 0.12, 9.2, 7); q.at([0, 4.1, 0], null, (e) => e.box(1.9, 0.12, 0.12, 0.01)) }); const c: P3 = [x, y + 8.9, z]; if (p) for (const o of [-0.8, 0.8]) g.tube([[p[0] + o, p[1], p[2]], [(p[0] + c[0]) / 2 + o, p[1] - 0.9, (p[2] + c[2]) / 2], [c[0] + o, c[1], c[2]]], 0.025, 3); p = c } } }
    // 路燈與被水淹到車頂的車
    for (let i = 0; i < 9; i++) { const z = 112 + i * 31, x = R(z) + (i % 2 ? 1 : -1) * (43 + rn() * 5); if (this.land.h(x + VALLEY.x, z + VALLEY.z) > 0) continue; g.color = ([[0.55, 0.56, 0.57], [0.35, 0.04, 0.03], [0.05, 0.10, 0.22], [0.75, 0.75, 0.73]] as P3[])[i % 4]; g.at([x, -0.55, z], [6 * Math.sin(i), i * 47, 5], (q) => { q.box(1.7, 0.7, 4.2, 0.2); q.at([0, 0.6, -0.2], null, (e) => e.box(1.45, 0.62, 2.3, 0.18)) }) } yield
    // ---- 紅色拱橋：三段橋面各自一個節點 ----
    { const [bx, by, bz] = M.bridge, L = 92; this.bridgeAt.set(bx, by, bz).addInPlace(VALLEY); for (const c of [-1, 0, 1]) { const n = new TransformNode('span', s); n.parent = this.root; n.position.set(bx + c * L / 3, by, bz); n.rotationQuaternion = new Quaternion(); const b = new Geo(), r = new Geo(); b.uvs = 0.2; const l = L / 3; b.color = [0.30, 0.31, 0.31]; b.at([0, -0.35, 0], null, (q) => q.box(l + 0.02, 0.7, 8.6, 0.02)); b.color = [0.78, 0.76, 0.70]; for (let i = -2; i < 3; i++) b.at([i * l / 5, 0.015, 0], null, (q) => q.box(2.4, 0.02, 0.16, 0.002)); b.color = [0.55, 0.055, 0.02]; for (const e of [-4.1, 4.1]) { b.at([0, -0.6, e], null, (q) => q.box(l, 1.2, 0.35, 0.04)); railStrip(r, [-0.5, -0.25, 0, 0.25, 0.5].map((q) => [q * l, 0, e] as P3), 1.1); const P: P3[] = []; for (let i = 0; i <= 5; i++) { const x = (i / 5 - 0.5) * l, u = (x + c * l) / (L / 2), y = -1.5 - 11 * u * u; P.push([x, y, e]); if (i && i < 5) b.tube([[x, -0.8, e], [x, Math.min(-0.8, y), e]], 0.13, 5) } b.tube(P, 0.42, 7) } for (const x of [-l / 3, l / 3]) { const u = (x + c * l) / (L / 2), y = -1.5 - 11 * u * u; b.tube([[x, y, -4.1], [x, y, 4.1]], 0.2, 5) }
      for (const [q, m] of [[b, mats.surf('hull', { bump: 0.4 })], [r, this.rail]] as const) { const o = q.build('span', s, m, n); o.receiveShadows = true; this.meshes.push(o) } n.setEnabled(false); this.spans.push({ n, v: V(), w: 0, gone: 0, at: n.position.clone() }) }
      // 橋還好好的時候三段合成一個來畫（6 次變 2 次），斷的時候才換成分開的
      for (const k of [0, 1]) { const D = this.spans.map((q) => { const m = q.n.getChildMeshes(true)[k] as Mesh; return VertexData.ExtractFromMesh(m, true, true).transform(Matrix.Translation(q.n.position.x, q.n.position.y, q.n.position.z)) }), a = D[0].merge(D.slice(1), true) as VertexData, m = new Mesh('bridge', s); a.applyToMesh(m); m.material = this.spans[0].n.getChildMeshes(true)[k].material; m.parent = this.root; m.receiveShadows = true; this.meshes.push(m); this.whole.push(m) }
      this.deckBox = [bx, by - 0.5, bz, L, 1, 8.6]; g.color = [0.55, 0.54, 0.50]; for (const e of [-1, 1]) g.at([bx + e * (L / 2 + 5), by - 3.4, bz], null, (q) => q.box(11, 6.6, 10.5, 0.2)) } yield
    // ---- 堰塞壩：土石堆本身在地形裡；這裡只有會被沖掉的那一塊、湖面和溢流 ----
    { const [dx, dh, dz] = M.dam; this.damTop.set(dx, this.land.h(dx + VALLEY.x, dz + VALLEY.z), dz).addInPlace(VALLEY); this.damTop.y -= VALLEY.y; const lk = new Geo(); lk.color = [0.17, 0.135, 0.085]; lk.surf((u, v) => { const z = dz - 6 - 300 * v, x = R(Math.max(-740, z)) + (u - 0.5) * 230; return [x, dh - 4.2, z, 0, 1, 0, x / 9, z / 9] }, 4, 8); this.lake = lk.build('lake', s, mats.plain('lake', 0.42, 0.0, { environmentIntensity: 0.32 }), this.root); this.meshes.push(this.lake); this.wall = new TransformNode('plug', s); this.wall.parent = this.root
      for (const [o, W] of [[-7, 9], [11, 6]]) this.spill.push(this.land.fall(V(dx + o, dh - 3.4, dz + 4), V(dx + o * 0.8, 1, dz + 46), W, foam)); this.burst = this.land.burst(dz - 10, dz + 100, 44, foam) }
    // 瀑布：三條，掛在峽谷兩側
    for (const [z, sd, y, W] of [[-190, 1, 78, 10], [-68, -1, 64, 8], [-300, -1, 90, 12]]) { const rx = R(z); let x = rx + sd * 12; for (let q = 12; q < 90; q += 1) { x = rx + sd * q; if (this.land.h(x + VALLEY.x, z + VALLEY.z) > y) break } this.land.fall(V(x - sd * 0.5, y, z), V(rx + sd * 14, 0, z + 2), W, foam) }
    // ---- 岩棚：看得見的岩板，救生員和輪子踩得到 ----
    for (const L of this.ledges) { const [x, y, z] = L.p, n = L.n[0], cx = x + n * 1.1 - n * L.deep / 2; boxes.push([cx, y - 1, z, L.deep, 2, L.len]); g.color = [0.62, 0.20, 0.03]; g.at([x + n * 0.55, y + 0.05, z], null, (q) => q.box(0.16, 0.03, 4.6, 0.004)) }
    // 營地
    boxes.push([M.camp[0], M.camp[1] - 0.6, M.camp[2], 60, 1, 60]); padDisc(this, M.camp[0], M.camp[1] + 0.06, M.camp[2], 10.4, padMark('救', '#3d4a3c', '#f1ede0'), 40)
    for (const [q, n, m, c] of [[g, 'vil', mats.surf('hull', { bump: 0.5, key: 'village' }), true], [t, 'tin', mats.surf('cont', { bump: 1 }), true], [w, 'vilw', win(0.02), false], [rl, 'vilr', this.rail, false]] as const) { const o = this.add(q, m, false); o.name = n; void c; yield } (this.meshes.at(-1)!).receiveShadows = false; yield
    // 漂流木：一次畫完，位置每格算
    { const d = new Geo(); d.color = [0.24, 0.17, 0.10]; d.at([0, 0.05, 0], [90, 0, 0], (q) => q.cyl(0.32, 0.2, 7, 7)); d.at([0.5, 0.15, 1.2], [60, 40, 0], (q) => q.cyl(0.1, 0.05, 2, 5)); this.logs = d.build('logs', s, mats.plain('logs', 0.9, 0), this.root); this.lm = new Float32Array(26 * 16); for (let i = 0; i < 26; i++) { this.lz.push(-400 + i * 44); this.lm[i * 16 + 15] = 1 } this.logs.thinInstanceSetBuffer('matrix', this.lm, 16, false); this.logs.alwaysSelectAsActiveMesh = true; this.meshes.push(this.logs) }
    this.collide(boxes); this.growCamp(); this.ready_ = true; this.span(true)
    // 湖面會降低，斷裂的橋段掛在各自的節點下。漂流木只更新實例矩陣。
    for (const m of this.meshes) if (m.parent === this.root && m !== this.lake) m.freezeWorldMatrix()
  }
  /** 山區中繼站：蓋了什麼就長什麼 */
  growCamp() {
    this.campN?.dispose(); const n = (this.campN = new TransformNode('camp', this.scene)); n.parent = this.root; const [x, y, z] = this.land.meta.camp; n.position.set(x, y, z); const g = new Geo(), w = new Geo(), l = new Geo(), r = new Geo(); g.uvs = 0.2; this.lamps = []
    const tent = (a: number, b: number, yaw: number, c: P3) => g.at([a, 0, b], [0, yaw, 0], (q) => { q.color = c; q.surf((u, v) => { const t = (u - 0.5) * 2, h = 2.9 * (1 - Math.abs(t) ** 1.6) + 0.02; return [t * 2.8, h, (v - 0.5) * 6.4, t * 1.3, 1, 0, u * 4, v * 4] }, 10, 1); q.color = [c[0] * 0.6, c[1] * 0.6, c[2] * 0.6]; for (const s of [-3.2, 3.2]) q.surf((u, v) => { const t = (u - 0.5) * 2, h = 2.9 * (1 - Math.abs(t) ** 1.6); return [t * 2.8, h * v, s, 0, 0, Math.sign(s), u, v] }, 10, 1) }); tent(-15, 8, 20, [0.72, 0.30, 0.04])
    g.color = [0.50, 0.09, 0.03]; for (const [a, b] of [[-13, -9], [-14.2, -9.4], [-13.4, -10.4]]) g.at([a, 0.45, b], null, (q) => q.cyl(0.29, 0.29, 0.9, 12)); g.color = [0.6, 0.6, 0.6]; g.at([13, 2.6, -11], null, (q) => q.cyl(0.05, 0.04, 5.2, 6)); g.color = [0.75, 0.25, 0.03]; g.at([13.9, 4.9, -11], [0, 0, 78], (q) => q.cyl(0.34, 0.16, 1.9, 10, false))
    if (hasFac('camp1')) { house(g, w, 15.5, 0, 9, 4.2, 2.8, 9.5, [0.80, 0.81, 0.78], 0.9, 0.6, 4); g.color = [0.74, 0.24, 0.04]; g.at([15.5, 2.95, 9], null, (q) => q.box(4.6, 0.25, 9.9, 0.03)); tent(-16, -1.5, -8, [0.74, 0.75, 0.72]); g.color = [0.72, 0.10, 0.04]; g.at([13.3, 1.7, 9], null, (q) => { q.box(0.06, 1.1, 0.34, 0.01); q.box(0.06, 0.34, 1.1, 0.01) }) }
    if (hasFac('camp2')) { for (const [a, b] of [[-11, -14], [12, -14], [-12, 14], [11, 16]]) { g.color = [0.55, 0.56, 0.56]; g.at([a, 4, b], null, (q) => q.cyl(0.12, 0.09, 8, 7)); l.at([a, 8, b], null, (q) => q.box(1.5, 0.5, 0.5, 0.05)); this.lamps.push({ p: V(x + a, y + 8, z + b), c: [1, 0.92, 0.72], i: 2.4, size: 2.6 }) } g.color = [0.78, 0.79, 0.76]; g.at([-17, 1.5, -8], [90, 0, 0], (q) => { q.cyl(1.3, 1.3, 5.4, 18); q.color = [0.74, 0.24, 0.04]; q.cyl(1.32, 1.32, 0.4, 18, false) }) }
    if (hasFac('camp3')) { const T = 19, cn = (k: number, i: number): P3 => { const s = 1.5 * (1 - k * 0.7); return [18 + [-s, s, s, -s][i], T * k, -9 + [-s, -s, s, s][i]] }; for (let f = 0; f < 6; f++) { g.color = f % 2 ? [0.82, 0.82, 0.79] : [0.62, 0.09, 0.04]; for (let i = 0; i < 4; i++) { g.tube([cn(f / 6, i), cn((f + 1) / 6, i)], 0.08, 5); g.tube([cn(f / 6, i), cn((f + 1) / 6, (i + 1) % 4)], 0.045, 4) } } house(g, w, 18, 0, -3.5, 4, 2.8, 5, [0.80, 0.81, 0.78], 0.9, 0.6, 2); this.lamps.push({ p: V(x + 18, y + T + 0.5, z - 9), c: [1, 0.08, 0.05], i: 3, size: 1.4 }) }
    railStrip(r, Array.from({ length: 15 }, (_, i) => { const a = 0.6 + i / 14 * 2.4; return [Math.cos(a) * 21, 0, Math.sin(a) * 21] as P3 }), 1.1); this.lamps.push(...Array.from({ length: 8 }, (_, i) => ({ p: V(x + Math.cos(i * 0.785) * 10.6, y + 0.3, z + Math.sin(i * 0.785) * 10.6), c: [0.2, 1, 0.45] as P3, i: 0.9, size: 0.45 })))
    for (const [q, m] of [[g, mats.surf('hull', { bump: 0.5, key: 'village' })], [w, win(0.35)], [l, mats.glow('flood', [1, 0.94, 0.80], 5)], [r, this.rail]] as const) if (q.idx.length) { const o = q.build('campm', this.scene, m, n); o.receiveShadows = q === g }
  }
  private span(on: boolean) { if (on && !this.deck) { const b = this.deckBox, s = new PhysicsShapeBox(new Vector3(b[0], b[1], b[2]), Quaternion.Identity(), new Vector3(b[3], b[4], b[5]), this.scene); s.material = { friction: 0.75, restitution: 0.05 }; this.bridgeN ??= Object.assign(new TransformNode('deck', this.scene), { rotationQuaternion: new Quaternion() }); this.bridgeN.position.copyFrom(VALLEY); this.bridgeN.computeWorldMatrix(true); this.deck = new PhysicsBody(this.bridgeN, PhysicsMotionType.STATIC, false, this.scene); this.deck.shape = s } else if (!on && this.deck) { const s = this.deck.shape; this.deck.dispose(); s?.dispose(); this.deck = null } }
  private bridgeN: TransformNode | null = null
  override dispose(){
    this.span(false); this.bridgeN?.dispose()
    this.land.mat.dispose(); this.land.tree.dispose()
    for(const f of this.land.falls)f.s.dispose()
    super.dispose()
  }
  /** 位置（山谷座標）→ 世界 */
  at(x: number, y: number, z: number) { return V(x + VALLEY.x, y + VALLEY.y, z + VALLEY.z) }
  river(z: number, y = 0) { return this.at(this.land.river(z), y, z) }
  /** 重來一次：橋接回去、壩補好 */
  reset() { if (!this.ready_) return; this.broke = 0; this.burst.front(-9999); this.span(true); for (const m of this.whole) m.setEnabled(true); for (const q of this.spans) { q.gone = 0; q.v.setAll(0); q.w = 0; q.n.position.copyFrom(q.at); q.n.rotationQuaternion!.copyFromFloats(0, 0, 0, 1); q.n.setEnabled(false) } }
  /** 橋斷：第 i 段開始往下掉 */
  drop(i: number) { this.span(false); if (this.whole[0].isEnabled(false)) { for (const m of this.whole) m.setEnabled(false); for (const s of this.spans) s.n.setEnabled(true) } const q = this.spans[i]; if (!q.gone) { q.gone = 0.001; q.v.set((i - 1) * -1.2, 0, 2.5); q.w = (i ? 1 : -1) * 0.35 } }
  private lastBroke = NaN
  flow(dt: number, w: Waves, cam: Vector3, env: Env, sea: Ocean, t: number, flood=false) {
    if (!this.ready_) return; this.land.update(cam, env, sea, t, w.level)
    if (this.lastBroke !== this.broke) {
      this.lastBroke = this.broke
      for (const s of this.spill) s.setFloat('uK', 0.7 + 0.3 * this.broke)
      this.lake.position.y = -this.broke * 13
    }
    for (const q of this.spans) if (q.gone && q.gone <= 9) { q.gone += dt; q.v.y -= 9.8 * dt * (q.n.position.y < 0 ? 0.1 : 1); if (q.n.position.y < 0) q.v.scaleInPlace(1 - 1.6 * dt); q.n.position.addInPlaceFromFloats(q.v.x * dt, q.v.y * dt, q.v.z * dt); Quaternion.RotationYawPitchRollToRef(0, q.gone * 0.22, q.w * Math.min(q.gone, 2.4), q.n.rotationQuaternion!); if (q.gone > 9) q.n.setEnabled(false) }
    // 保持每格漂移。水頭尚未到的木頭直接取水位。
    const L = this.lm, drift = dt * w.flow
    for (let i = 0, o = 0; i < 26; i++, o += 16) {
      this.lz[i] += drift * (3.2 + (i * 7 % 5) * 0.35)
      if (this.lz[i] > 700) this.lz[i] = -410 + (i * 13 % 40)
      let z = this.lz[i], x: number
      // 徵用同一批漂流木貼著浪頭翻動，不增加 instance 或改寫原本的漂流位置。
      const crest = w.channel !== null && w.sk && i < 13
      const r = crest ? t*2.4+i : 0, u = crest ? Math.cos(r) : 1, v = crest ? Math.sin(r) : 0
      if (crest) {
        x = w.channel! - VALLEY.x + (i-6)*5.3 + 1.2*Math.sin(t*1.8+i)
        z = w.front(x+VALLEY.x) - VALLEY.z - 4 - i*7%16 + 1.5*v
      } else x = this.land.river(z) + Math.sin(i * 2.4 + z * 0.013) * (z > 80 && z < 430 ? 30 : 11)
      const a = (flood ? .28*Math.sin(i+t*.57) : i * 1.9) + Math.sin(t * 0.3 + i) * 0.6, k = (flood ? .93 : .6) + (i*5%7)*.12, c = Math.cos(a) * k, s = Math.sin(a) * k
      const wz = z + VALLEY.z, y = w.sk <= 0 || wz > w.sz + 8 + 2 * w.sw ? w.level : w.lift(x + VALLEY.x, wz)
      // 繞木頭長軸翻滾，回到一般水面時還原。
      L[o] = c*u; L[o+1] = k*v; L[o+2] = -s*u
      L[o+4] = -c*v; L[o+5] = k*u; L[o+6] = s*v
      L[o+8] = s; L[o+10] = c
      L[o + 12] = x; L[o + 13] = y + 0.16 * Math.sin(t * 1.9 + i * 2.1) + (crest ? .18 : flood ? .075 : -.12); L[o + 14] = z
    }
    this.logs.thinInstanceBufferUpdated('matrix')
  }
}
/** 漂走的鐵皮屋：人在屋頂上，順著洪水往下游走 */
export function makeHut(scene: Scene) {
  const s = new Ship(scene, { L: 9, B: 6.4, D: 2.2, draft: 1.1, sheer: 0, bow: 0.2, side: [1, 1, 1], strip: [1, 1, 1], bottom: [1, 1, 1], name: '鐵皮屋' }), g = new Geo(), t = new Geo(), w = new Geo(); house(g, w, 0, -1.6, 0, 5.6, 3.1, 8, [0.56, 0.50, 0.40], 1.0, 0.75, 4); t.color = TIN[2]; for (const q of [-1, 1]) t.surf((u, v) => [q * u * 3.4, 1.62 + 1.0 * (1 - u), (v - 0.5) * 9.2, q * 0.3, 1, 0, v * 3, u * 1.2], 1, 1); g.color = [0.3, 0.3, 0.3]; for (const q of [-1, 1]) g.tube([[q * 1.7, 2.12, -4.5], [q * 1.7, 2.12, 4.5]], 0.05, 4)
  s.add(g, mats.surf('hull', { bump: 0.5 }), true); s.add(t, mats.surf('cont', { bump: 1 }), true); s.add(w, win(0)); s.response = 0.8; s.collide([[0, 0.6, 0, 6.4, 3.0, 9]]); return s
}
/** 橋上的遊覽車（不會動） */
export function makeBus(scene: Scene, school = false) {
  const s = new Fixed(scene, school ? '校車' : '遊覽車', 11), g = new Geo(), w = new Geo(); g.uvs = 0.2; g.color = school ? [1, 0.58, 0.025] : [0.86, 0.86, 0.83]; g.at([0, 1.95, 0], null, (q) => q.box(2.5, 2.9, 11.4, 0.18)); g.color = [0.80, 0.27, 0.03]; g.at([0, 1.05, 0], null, (q) => q.box(2.54, 0.7, 11.44, 0.12)); g.color = [0.04, 0.24, 0.34]; g.at([0, 1.6, 0], null, (q) => q.box(2.53, 0.16, 11.42, 0.03)); g.color = [0.03, 0.03, 0.03]; for (const z of [-3.6, 3.9]) for (const q of [-1, 1]) g.at([q * 1.1, 0.5, z], [0, 0, 90], (e) => e.cyl(0.5, 0.5, 0.34, 16))
  if(school){
    g.col(.036,.03,.023).at([0,.09,0],null,q=>q.box(2.36,.09,10.75,0))
    for(const s of [-1,1]){
      for(const y of [.86,1.78,3.09])g.at([1.28*s,y,0],null,q=>q.box(.05,.105,11.14,0))
      g.col(1,.91,.53).at([s*.88,1.16,5.76],null,q=>q.box(.44,.26,.09,0))
      g.col(.86,.06,.01).at([s*.98,1.16,-5.76],null,q=>q.box(.23,.58,.09,0))
      g.col(.036,.03,.023)
    }
  }
  for (let i = 0; i < 6; i++) for (const q of [-1, 1]) w.at([q * 1.26, 2.45, -4.6 + i * 1.78], null, (e) => e.box(0.04, 1.0, 1.55, 0.02)); w.at([0, 2.3, 5.72], null, (e) => e.box(2.2, 1.5, 0.05, 0.02)); w.at([0, 2.5, -5.72], null, (e) => e.box(2.0, 0.9, 0.05, 0.02)); s.add(g, mats.surf('hull', { bump: 0.2, rough: 0.6 }), true); s.add(w, win(0.12)); if (!school) s.collide([[0, 1.8, 0, 2.5, 3.2, 11.4]]); return s
}
void clamp; void Matrix
