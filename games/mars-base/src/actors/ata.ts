// 阿塔：會飛的小幫手（雙旋翼、四隻腳、一顆會亮的鏡頭）。找不到路時飛到前面帶路，走不動就回頭揮手；沒事的時候在基地上空繞圈、從頭上飛過。
import type { Scene } from '@babylonjs/core/scene'
import type { Mesh } from '@babylonjs/core/Meshes/mesh'
import { TransformNode } from '@babylonjs/core/Meshes/transformNode'
import { Vector3 } from '@babylonjs/core/Maths/math.vector'
import { Color3 } from '@babylonjs/core/Maths/math.color'
import { Geo, Kit } from '../geo'
import { M } from '../mats'
import { G, Lamp, mat, MarsMat } from '../world/materials'
import type { Terrain } from '../world/terrain'
import type { P2 } from '../world/guide'

const TAU = Math.PI * 2, wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a)), clamp = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x))
export interface AtaIn { hero: Vector3; path: P2[] | null; cam: number; night: number; talk: boolean; show: boolean; still: boolean }
export class Ata {
  root: TransformNode; meshes: Mesh[]; lamp: Lamp; pos = new Vector3(0, 30, 0); near = 1e9; leading = false; on = false
  private body: TransformNode; private rot: Mesh[] = []; private eye: MarsMat; private v = new Vector3(); private yaw = 0; private t = Math.random() * 9; private wave = 0; private fly: { a: Vector3; b: Vector3; t: number; d: number } | null = null; private pin: Vector3 | null = null; private spin = 0; private side = 1
  constructor(s: Scene, private T: Terrain) {
    this.root = new TransformNode('ata', s); this.body = new TransformNode('ataB', s); this.body.parent = this.root
    const e = this.eye = mat(s, 'ataEye', { color: [.05, .12, .13], rough: .2, emissive: [.5, 2.6, 2.9], dust: 0 }), K = new Kit({ hull: M.white, dark: M.dark, alu: M.alu, orange: M.orange, eye: e }), g = K.g
    // 機身：圓角白殼、橘色腰帶、黑面罩裡一顆鏡頭和一圈燈
    g.hull.at(0, 0, 0).box(.40, .30, .36, .09).end(); g.orange.at(0, -.055, 0).box(.412, .035, .372, .014).end(); g.dark.at(0, .015, .168).box(.31, .19, .05, .024).end(); g.dark.at(0, .015, .188).cylZ(.072, .03, 26).end(); g.eye.at(0, .015, .2045, Math.PI / 2).torus(.074, .0105, 30, 8).end(); g.eye.at(0, .015, .2).sphere(.030, 14).end()
    for (const x of [-.115, .115]) g.eye.at(x, .06, .194).box(.05, .012, .006, .003).end()
    g.dark.at(0, -.165, .02).box(.24, .05, .22, .02).end(); g.alu.at(0, -.20, .06).cyl(.03, .03, 14).end(); for (const x of [-.203, .203]) { g.alu.at(x, .03, -.03).box(.012, .14, .18, .005).end(); for (let i = 0; i < 4; i++) g.dark.at(x * 1.02, -.02 + i * .032, -.03).slab(.008, .012, .15).end() }
    // 四隻細腳、桅桿、頂上的太陽能小片和天線
    for (const x of [-1, 1]) for (const z of [-1, 1]) { g.alu.tube([[x * .15, -.10, z * .13], [x * .30, -.20, z * .25], [x * .37, -.42, z * .32]], .0095, 7, 2); g.dark.at(x * .37, -.425, z * .32).cyl(.026, .012, 12).end() }
    g.alu.at(0, .30, 0).cyl(.018, .36, 12).end(); g.dark.at(0, .235, 0).cyl(.036, .05, 14).end(); g.dark.at(0, .355, 0).cyl(.036, .05, 14).end(); g.dark.at(0, .485, 0).box(.17, .012, .13, .004).end(); g.orange.at(.13, .20, -.12).cyl(.012, .12, 8).end()
    this.meshes = K.build('ata', s, this.body)
    const b = new Geo(); for (let i = 0; i < 2; i++) b.at(0, 0, 0, 0, i * Math.PI).at(.30, 0, 0, .16).box(.52, .010, .062, .004).end().end(); b.cyl(.03, .03, 12)
    const r = b.mesh('ataR', s, M.dark, false); r.parent = this.body; r.position.y = .255; const q = r.createInstance('ataR2'); q.parent = this.body; q.position.y = .375; this.rot = [r, q as unknown as Mesh]; this.meshes.push(r, q as unknown as Mesh)
    this.lamp = { pos: new Vector3(), color: new Color3(.62, .95, 1), power: 0, range: 8, on: false }; G.lamps.push(this.lamp); this.show(false)
  }
  show(on: boolean) { this.on = on; this.root.setEnabled(on); this.lamp.on = on }
  /** 過場時擺在鏡頭前面 */
  pose(p: Vector3 | null) { this.pin = p; if (p) { this.pos.copyFrom(p); this.v.setAll(0) } }
  hello() { this.wave = 1.8 }
  /** 從背後飛過頭頂，往前面去 */
  pass(h: Vector3, a: number) { const f = new Vector3(Math.sin(a), 0, Math.cos(a)), s = Math.random() < .5 ? -1 : 1, q = h.add(f.scale(-26)).add(new Vector3(f.z * s * 9, 7, -f.x * s * 9)); this.fly = { a: q, b: h.add(f.scale(58)).add(new Vector3(-f.z * s * 16, 13, f.x * s * 16)), t: 0, d: 8 }; if (!this.on) { this.pos.copyFrom(q); this.v.setAll(0) } }
  get flying() { return !!this.fly }
  update(dt: number, o: AtaIn) {
    this.t += dt; const h = o.hero, T = this.T, was = this.leading, base = Math.hypot(h.x, h.z) < 70; this.leading = !!o.path && o.show; const want = o.show && (this.leading || base || !!this.fly) || !!this.pin
    if (want !== this.on) { if (want && !this.pin && !this.fly && Vector3.Distance(this.pos, h) > 26) this.pos.set(h.x + Math.sin(o.cam + .5) * 11, h.y + 8, h.z + Math.cos(o.cam + .5) * 11); this.show(want) } if (!want) return
    if (this.leading && !was) { this.fly = null; this.hello(); if (Vector3.Distance(this.pos, h) > 14) { this.pos.set(h.x + Math.sin(o.cam + .35) * 8, h.y + 5, h.z + Math.cos(o.cam + .35) * 8); this.v.setAll(0) } }
    let tx = 0, ty = 0, tz = 0, face = 0, k = 9; this.wave = Math.max(0, this.wave - dt)
    if (this.pin) { tx = this.pin.x; ty = this.pin.y; tz = this.pin.z; face = Math.atan2(h.x - tx, h.z - tz) + .5 }
    else if (this.leading) {
      // 一直待在前面四公尺多；人沒跟上時往前衝一下再回來，像在說「這邊」
      const P = o.path!; let len = 0; for (let i = 1; i < P.length; i++) len += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); let s = Math.min(len, 3.7 + (o.still ? 2.4 * Math.max(0, Math.sin(this.t * 1.9)) : 0)), i = 1; const last = len < 4.2; while (i < P.length - 1) { const L = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); if (s <= L) break; s -= L; i++ }
      const A = P[i - 1], B = P[i], L = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1, e = Math.min(1, s / L), ux = (B[0] - A[0]) / L, uz = (B[1] - A[1]) / L; const sd = last ? 1.35 : 1.05; tx = A[0] + (B[0] - A[0]) * e + Math.cos(o.cam) * sd; tz = A[1] + (B[1] - A[1]) * e - Math.sin(o.cam) * sd;   /* 飛在畫面右邊一點，不會被人擋住 */
      ty = T.surface(tx, tz) + (last ? 2.25 : 1.75) + Math.sin(this.t * 2.3) * .09
      // 要去的方向不在畫面裡：停在那一側的畫面邊上，一下看你、一下看要去的地方
      const e2 = wrap(Math.atan2(tx - h.x, tz - h.z) - o.cam), out = Math.abs(e2) > .8; if (Math.abs(e2) < 2.7) this.side = Math.sign(e2) || 1
      if (out) { const a = o.cam + this.side * (.78 + .14 * Math.sin(this.t * 4.2)), r = 3.3; tx = h.x + Math.sin(a) * r; tz = h.z + Math.cos(a) * r; ty = Math.max(T.surface(tx, tz), h.y) + 2.0 + Math.sin(this.t * 2.3) * .09 }
      const back = out ? this.t % 2.2 < 1.1 : o.still || last || this.wave > 0; if (back && this.t % 3.4 < .05 + dt) this.wave = 1.4; face = back ? Math.atan2(h.x - this.pos.x, h.z - this.pos.z) : out ? o.cam + this.side * 1.7 : Math.atan2(ux, uz); k = 14
    } else if (this.fly) { const f = this.fly; f.t += dt / f.d; const u = clamp(f.t, 0, 1); tx = f.a.x + (f.b.x - f.a.x) * u; tz = f.a.z + (f.b.z - f.a.z) * u; ty = Math.max(T.surface(tx, tz) + 3.5, f.a.y + (f.b.y - f.a.y) * u * u - Math.sin(u * Math.PI) * 2.6); face = u > .3 && u < .55 ? Math.atan2(h.x - this.pos.x, h.z - this.pos.z) : Math.atan2(f.b.x - f.a.x, f.b.z - f.a.z); if (u > .3 && u < .34) this.wave = 1.2; k = 20; if (f.t >= 1) this.fly = null }
    else { const a = this.t * .16, r = 17 + 4 * Math.sin(this.t * .11); tx = Math.sin(a) * r; tz = Math.cos(a) * r; ty = T.surface(tx, tz) + 7.4 + Math.sin(this.t * .37) * 1.5; const d = Math.hypot(this.pos.x - h.x, this.pos.z - h.z); face = d < 13 ? Math.atan2(h.x - this.pos.x, h.z - this.pos.z) : a + Math.PI / 2; if (d < 9 && this.t % 9 < dt) this.wave = 1.5 }
    // 有慣性地追目標，速度越快身體越傾
    const p = this.pos, v = this.v, far = this.leading ? clamp((Math.hypot(tx - p.x, tz - p.z) - 3) * 14, 0, 70) : 0, M1 = 30 + far, ax = clamp((tx - p.x) * k - v.x * 5.4, -M1, M1), ay = clamp((ty - p.y) * k * 1.2 - v.y * 6, -24 - far * .5, 24 + far * .5), az = clamp((tz - p.z) * k - v.z * 5.4, -M1, M1);   /* 離得遠就衝過來 */
    v.x += ax * dt; v.y += ay * dt; v.z += az * dt; p.addInPlaceFromFloats(v.x * dt, v.y * dt, v.z * dt); const lo = T.surface(p.x, p.z) + 1; if (p.y < lo) { p.y = lo; v.y = Math.max(0, v.y) }
    this.yaw += wrap(face - this.yaw) * Math.min(1, dt * 5); const c = Math.cos(this.yaw), s = Math.sin(this.yaw), fw = v.x * s + v.z * c, rt = v.x * c - v.z * s, w = Math.min(1, this.wave * 2) * Math.sin(this.t * 11)
    this.root.position.copyFrom(p); this.root.rotation.y = this.yaw; this.body.rotation.set(clamp(fw * .045, -.42, .42), w * .22, clamp(-rt * .045, -.42, .42) + w * .34); this.spin = (this.spin + dt * 31) % TAU; this.rot[0].rotation.y = this.spin; this.rot[1].rotation.y = -this.spin * 1.0 + .7
    const b = (o.talk ? .55 + .75 * Math.abs(Math.sin(this.t * 13)) : this.wave > 0 ? .4 + .9 * Math.abs(Math.sin(this.t * 7)) : this.t % 4.3 < .12 ? .05 : .8); this.eye.emissiveColor.set(.5 * b, 2.6 * b, 2.9 * b); this.lamp.pos.set(p.x + s * .5, p.y - .1, p.z + c * .5); this.lamp.power = (.12 + 1.5 * o.night) * (.5 + b * .6); this.near = Vector3.Distance(p, h)
  }
}
