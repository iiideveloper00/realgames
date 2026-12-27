// 返航火箭：可以回收的助推器（下半截）加上往地球飛的船（上半截）。助推器和登陸艇有同樣的介面，所以「把它降回來」用的是同一套飛行規則。
import type { Scene } from '@babylonjs/core/scene'
import { TransformNode } from '@babylonjs/core/Meshes/transformNode'
import type { Mesh } from '@babylonjs/core/Meshes/mesh'
import { Quaternion, Vector3 } from '@babylonjs/core/Maths/math.vector'
import { Color3 } from '@babylonjs/core/Maths/math.color'
import { ShaderMaterial } from '@babylonjs/core/Materials/shaderMaterial'
import { Constants } from '@babylonjs/core/Engines/constants'
import { PhysicsBody } from '@babylonjs/core/Physics/v2/physicsBody'
import { PhysicsShapeCylinder } from '@babylonjs/core/Physics/v2/physicsShape'
import { PhysicsMotionType } from '@babylonjs/core/Physics/v2/IPhysicsEnginePlugin'
import { Geo, Kit } from '../geo'
import { M, stick, wrapOn } from '../mats'
import { G, Lamp, mat, MarsMat } from '../world/materials'
import type { Terrain } from '../world/terrain'
import { TONE_U, toned } from '../world/tone'
import type { Craft } from './lander'

const R = 1.35, H = 12.5
export class Rocket implements Craft {
  root: TransformNode; ship: TransformNode; meshes: Mesh[] = []; upper: Mesh[] = []; thr = 0; thr2 = 0; lamp: Lamp; body: PhysicsBody | null = null; private jets: Mesh; private jet2: Mesh; private jm: ShaderMaterial; private jm2: ShaderMaterial; private legs: TransformNode[] = []; private fins: TransformNode[] = []; /** 腳張開 0–1 */ leg = 1; fin = 0; private t = 0; private glow: MarsMat; k = 1
  constructor(private s: Scene) {
    const r = this.root = new TransformNode('rocket', s); r.rotationQuaternion = new Quaternion(); this.glow = mat(s, 'rocGlow', { color: [.5, .45, .35], rough: .4, dust: 0 })
    const K = new Kit({ white: M.white, alu: M.alu, dark: M.dark, orange: M.orange, decal: M.decal, foil: M.foil }), g = K.g
    g.white.lathe([[R * .96, 1.55], [R, 1.75], [R, H - .3], [R * .985, H]], 40); g.dark.at(0, 1.2, 0).lathe([[R * .72, -.35], [R * .98, .38]], 36).end(); g.dark.at(0, 1.56, 0).lathe([[0, 0], [R * .97, 0]], 30).end(); g.dark.at(0, H - .9, 0).lathe([[R * 1.004, 0], [R * 1.004, 1.0]], 40).end(); g.orange.at(0, 3.05, 0).lathe([[R * 1.004, 0], [R * 1.004, .16]], 40).end(); for (const y of [4.6, 7.4, 10.2]) g.alu.at(0, y, 0).torus(R + .004, .018, 44, 5).end()
    for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3, q = i ? .78 : 0; if (!i) { g.dark.at(0, 1.15, 0).lathe([[.12, .4], [.17, .2], [.34, -.32], [.37, -.35], [.32, -.33], [0, .1]], 20).end() } g.dark.at(Math.cos(a) * .80, 1.15, Math.sin(a) * .80).lathe([[.10, .4], [.15, .2], [.30, -.30], [.33, -.33], [.28, -.31], [0, .1]], 18).end(); void q }
    for (const a of [.3, 3.44]) { g.dark.at(Math.cos(a) * (R + .05), 6.4, Math.sin(a) * (R + .05), 0, -a).box(.14, 9.2, .22, .03).end() } for (const a of [0, Math.PI]) { wrapOn(g.decal, 'name', a, 8.6, R + .012, 1.8); wrapOn(g.decal, 'badge', a + 1.2, 6.2, R + .012, .8) } for (const a of [.8, 3.9]) wrapOn(g.decal, 'stripe', a, 3.55, R + .012, 1.4)
    this.meshes = K.build('rocB', s, r)
    // 四隻腳：平常收在側面，要降落才張開
    for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + Math.PI / 4, h = new TransformNode('rleg', s), o = new TransformNode('rlegA', s); o.parent = r; o.position.set(Math.cos(a) * R * .96, 1.75, Math.sin(a) * R * .96); o.rotation.y = -a; h.parent = o; const L = new Kit({ white: M.white, dark: M.dark, alu: M.alu }); L.g.white.at(.05, 1.35, 0).box(.13, 2.7, .52, .04).end(); L.g.dark.at(.12, 2.72, 0, 0, 0, .5).box(.16, .30, .56, .04).end(); L.g.alu.tube([[.02, .1, 0], [.02, 1.6, 0]], .05, 8); this.meshes.push(...L.build('rlegM' + i, s, h)); this.legs.push(h) }
    // 柵格翼
    for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2, h = new TransformNode('rfin', s), o = new TransformNode('rfinA', s); o.parent = r; o.position.set(Math.cos(a) * R, H - .55, Math.sin(a) * R); o.rotation.y = -a; h.parent = o; const F = new Kit({ dark: M.dark }); for (let k = 0; k <= 4; k++) { F.g.dark.at(.42, 0, -.36 + k * .18).slab(.72, .14, .025).end(); F.g.dark.at(.08 + k * .17, 0, 0).slab(.025, .14, .74).end() } this.meshes.push(...F.build('rfinM' + i, s, h, false)); this.fins.push(h) }
    // 船：圓弧鼻錐、舷窗一圈燈、四片小翼
    const u = this.ship = new TransformNode('rship', s); u.parent = r; u.position.y = H; const U = new Kit({ white: M.white, dark: M.dark, alu: M.alu, orange: M.orange, glow: this.glow, decal: M.decal, foil: M.foil }), q = U.g
    q.white.lathe([[R * .985, 0], [R, .2], [R, 4.2], [R * .95, 5.2], [R * .80, 6.3], [R * .55, 7.2], [R * .25, 7.8], [0, 8.0]], 40, Math.PI * 2, .5); q.dark.at(0, .3, 0).lathe([[R * 1.004, 0], [R * 1.004, .5]], 40).end(); q.orange.at(0, 1.0, 0).lathe([[R * 1.004, 0], [R * 1.004, .14]], 40).end(); for (const y of [2.4, 4.2]) q.alu.at(0, y, 0).torus(R + .004, .016, 44, 5).end(); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283 + .2; if (i % 4 === 3) continue; U.at(Math.cos(a) * (R * .992), 4.75, Math.sin(a) * (R * .992), 0, -a); q.glow.at(0, 0, 0, 0, 0, -Math.PI / 2 + .12).cyl(.16, .03, 20).end(); q.dark.at(0, 0, 0, 0, 0, -Math.PI / 2 + .12).torus(.18, .03, 24, 6).end(); U.end() }
    for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + Math.PI / 4; q.dark.at(Math.cos(a) * (R + .28), 1.5, Math.sin(a) * (R + .28), 0, -a, .16).box(.62, 1.5, .07, .02).end() } for (const a of [0, Math.PI]) wrapOn(q.decal, 'badge', a, 3.2, R + .012, 1.1); q.dark.at(0, -.05, 0).lathe([[.16, .2], [.42, -.42], [.46, -.45], [.38, -.40], [0, .1]], 22).end(); void stick; this.upper = U.build('rocS', s, u)
    const plume = (w: number, l: number, pts: [number, number][]) => { const o = new Geo(); for (const [x, z] of pts) o.at(x, 0, z).lathe([[w, 0], [w * 1.25, -.10 * l], [w * 1.15, -.35 * l], [w * .7, -.7 * l], [.02, -l]], 18, Math.PI * 2, 2).end(); return o }, jm = (n: string) => { const m = toned(new ShaderMaterial(n, s, 'jet', { attributes: ['position', 'normal', 'uv'], uniforms: ['worldViewProjection', 'world', 'eye', 'uK', 'uT', ...TONE_U], needAlphaBlending: true })); m.alphaMode = Constants.ALPHA_ADD; m.backFaceCulling = false; m.disableDepthWrite = true; return m }
    this.jm = jm('jetR'); this.jets = plume(.62, 1, [[0, 0], [.55, .32], [-.55, .32], [0, -.62]]).mesh('jetsR', s, this.jm, false); this.jets.parent = r; this.jets.position.y = .8; this.jm2 = jm('jetS'); this.jet2 = plume(.46, 1, [[0, 0]]).mesh('jetS', s, this.jm2, false); this.jet2.parent = u; this.jet2.position.y = -.45; for (const o of [this.jets, this.jet2]) { o.alphaIndex = 60; o.receiveShadows = false; o.isPickable = false; o.setEnabled(false) }
    this.lamp = { pos: new Vector3(), color: new Color3(1, .70, .42), power: 0, range: 60, on: true }; G.lamps.push(this.lamp)
  }
  /** 上半截還在不在 */
  stack(on: boolean) { this.ship.setEnabled(on) }
  set(p: Vector3, pitch: number, roll: number) { this.root.position.copyFrom(p); Quaternion.RotationYawPitchRollToRef(0, pitch, roll, this.root.rotationQuaternion!) }
  update(dt: number, eye: Vector3) {
    this.t += dt; for (const h of this.legs) h.rotation.z = -this.leg * 2.26; for (const h of this.fins) h.rotation.z = (1 - this.fin) * 1.5; const p = (j: Mesh, m: ShaderMaterial, k: number, l: number) => { const on = k > .03; if (j.isEnabled(false) !== on) j.setEnabled(on); if (on) { j.scaling.set(1, l * (.35 + k * .9) + Math.sin(this.t * 61) * .3, 1); m.setFloat('uK', k * 1.3); m.setFloat('uT', this.t); m.setVector3('eye', eye) } }; p(this.jets, this.jm, this.thr, 8); p(this.jet2, this.jm2, this.thr2, 6)
    const g = .4 + .9 * (G.atmo ? Math.max(0, 1 - G.atmo.k[1]) : 0); this.glow.emissiveColor.set(3.0 * g, 2.2 * g, 1.2 * g); this.lamp.power = this.thr * 60; this.lamp.pos.copyFrom(this.root.position).addInPlaceFromFloats(0, -1.5, 0)
  }
  settle(T: Terrain, x: number, z: number) { this.thr = this.thr2 = this.fin = 0; this.jets.setEnabled(false); this.jet2.setEnabled(false); this.ship.position.y = H; this.lamp.power = 0; this.leg = 1; this.set(new Vector3(x, T.surface(x, z) + .10, z), 0, 0); this.free(); const sh = new PhysicsShapeCylinder(new Vector3(0, .9, 0), new Vector3(0, 9, 0), 1.6, this.s); sh.filterMembershipMask = 1; const n = new TransformNode('rocCol', this.s); n.position.copyFrom(this.root.position); this.body = new PhysicsBody(n, PhysicsMotionType.STATIC, false, this.s); this.body.shape = sh }
  free() { if (this.body) { this.body.shape?.dispose(); this.body.transformNode.dispose(); this.body.dispose(); this.body = null } }
  dispose() { this.free(); G.lamps.splice(G.lamps.indexOf(this.lamp), 1); this.root.dispose(); this.jm.dispose(); this.jm2.dispose(); this.glow.dispose() }
}
