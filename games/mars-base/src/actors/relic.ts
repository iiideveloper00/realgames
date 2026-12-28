// 老探測器「拓荒者」：被沙埋了二十年的小六輪車。擦掉沙子、接上電，它會抬起頭、眨眨眼，然後慢慢跟在你後面。
import { group } from '../world/group'
import type { Scene } from '@babylonjs/core/scene'
import { TransformNode } from '@babylonjs/core/Meshes/transformNode'
import type { Mesh } from '@babylonjs/core/Meshes/mesh'
import { Quaternion, Vector3 } from '@babylonjs/core/Maths/math.vector'
import { Color3 } from '@babylonjs/core/Maths/math.color'
import { VertexData } from '@babylonjs/core/Meshes/mesh.vertexData'
import { Geo, Kit } from '../geo'
import { M, stick } from '../mats'
import { G, Lamp, mat, MarsMat } from '../world/materials'
import type { Terrain } from '../world/terrain'

export class Relic {
  root: TransformNode; meshes: Mesh[] = []; pos = new Vector3(); yaw = 0; /** 0 埋著、1 擦乾淨 */ clean = 0; /** 0 睡著、1 醒了 */ wake = 0; follow = false; /** 掛在別的東西上（平台車） */ held = false; private k = 0; private neck: TransformNode; private head: TransformNode; private eye: MarsMat; lamp: Lamp; private t = 0; private body: MarsMat; private sand: Mesh; private sm: MarsMat; private q0 = new Quaternion(); speed = 0; happy = 0; private look = 0
  constructor(s: Scene, private T: Terrain) {
    const r = this.root = new TransformNode('relic', s); r.rotationQuaternion = new Quaternion(); this.eye = mat(s, 'relEye', { color: [.03, .04, .05], rough: .08, dust: 0 }); this.body = mat(s, 'relFoil', { color: [.50, .37, .20], nrm: M.foil.bumpTexture as any, rough: .62, metal: .3, dust: .45, low: .5 })
    const old = mat(s, 'relWhite', { color: [.40, .355, .30], tex: M.white.albedoTexture ?? undefined, nrm: M.white.bumpTexture as any, rough: .78, dust: .62, low: .4, wear: 1.6 })   // 風沙磨了二十年的白漆：發黃、不反光
    const K = new Kit({ gold: this.body, white: old, alu: M.alu, dark: M.dark, cell: M.cell, decal: M.decal, orange: M.orange }, { gold: 1.6 }), g = K.g
    g.gold.at(0, .55, 0).box(.86, .30, 1.10, .05).end(); g.white.at(0, .72, -.02).box(.92, .035, 1.18, .01).end(); g.cell.at(0, .742, -.08).plane(1.34, 1.02, 0, 0, 1, .7).end(); g.dark.at(0, .732, -.08).box(1.40, .016, 1.08, .004).end(); for (const x of [-.36, 0, .36]) g.alu.at(x, .744, -.08).slab(.012, .008, 1.04).end()
    for (const x of [-1, 1]) {   // 六輪搖臂
      for (const z of [-.56, 0, .56]) { K.at(x * .62, .20, z); g.alu.at(0, 0, 0, 0, 0, Math.PI / 2).lathe([[.10, -.085], [.185, -.09], [.20, -.07], [.20, .07], [.185, .09], [.10, .085]], 24).end(); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.2832; g.dark.at(0, Math.cos(a) * .2, Math.sin(a) * .2, a).slab(.15, .016, .018).end() } g.dark.cylX(.05, .20, 14); K.end() }
      g.alu.tube([[x * .52, .22, .56], [x * .50, .46, .26], [x * .50, .30, -.06], [x * .52, .22, 0]], .022, 7, 1); g.alu.tube([[x * .50, .32, -.08], [x * .50, .36, -.34], [x * .52, .22, -.56]], .022, 7, 1); g.dark.at(x * .47, .46, .26).cylX(.05, .06, 14).end(); stick(g.decal, 'plate', x * .4345, .56, -.2, 0, -x * Math.PI / 2, .22)
    }
    g.dark.at(.30, .60, .60).box(.12, .12, .16, .02).end(); g.alu.tube([[.30, .62, .66], [.30, .50, .88], [.10, .44, .92]], .022, 7); g.dark.at(.06, .44, .92).cylX(.05, .12, 14).end(); g.orange.at(-.02, .44, .92).cylX(.035, .04, 12).end(); g.alu.tube([[-.36, .74, -.46], [-.36, 1.34, -.50]], .010, 6); g.white.at(-.10, .80, -.46, -.5).lathe([[0, 0], [.09, .01], [.16, .04], [.20, .08], [.205, .08], [.165, .035], [.09, 0], [0, -.01]], 24).end(); this.meshes = K.build('relicB', s, r)
    this.neck = new TransformNode('relN', s); this.neck.parent = r; this.neck.position.set(-.26, .74, .44); const N = new Kit({ white: old, dark: M.dark }); N.g.white.at(0, .29, 0).cyl(.034, .58, 14).end(); N.g.dark.at(0, .02, 0).cylX(.05, .13, 14).end(); this.meshes.push(...N.build('relicN', s, this.neck))
    this.head = new TransformNode('relH', s); this.head.parent = this.neck; this.head.position.set(0, .62, 0); const H = new Kit({ white: old, dark: M.dark, eye: this.eye, alu: M.alu }), h = H.g; h.white.at(0, .04, 0).box(.42, .16, .16, .035).end(); for (const x of [-.12, .12]) { h.dark.at(x, .04, .09).cylZ(.065, .06, 20).end(); h.alu.at(x, .04, .121, Math.PI / 2).torus(.058, .009, 22, 5).end(); h.eye.at(x, .04, .124).cylZ(.050, .008, 20).end() } h.dark.at(0, -.05, 0).cyl(.045, .05, 14).end(); this.meshes.push(...H.build('relicH', s, this.head))
    // 蓋在上面的沙：擦一下就矮一點
    const {tReg,tRegN}=T.flightMaps, S=new Geo()
    this.sm=mat(s,'relSand',{tex:tReg,nrm:tRegN,rough:.96,dust:0})
    S.grid(40,14,(i,j)=>{
      const a=i*Math.PI/20, q=j/14, r=q*(1+(.1*Math.sin(3*a+1)+.06*Math.sin(7*a))*q)
      const x=Math.cos(a)*r*1.5+.32*q*q,z=Math.sin(a)*r*1.19
      const h=(1-q*q)**1.4*(1+.079*Math.sin(6*x+z)+.028*Math.sin(25*z+4*x))
      const shade=.72+.31*q-.12*Math.cos(4*z-2*x)
      return S.col(shade,shade,shade).v(new Vector3(x,h,z),Vector3.Up(),x*.42,z*.42)
    })
    VertexData.ComputeNormals(S.p,S.i,S.n)
    this.sand = S.mesh('relSand', s, this.sm, false); this.sand.parent = r; this.sand.receiveShadows = true
    this.lamp = { pos: new Vector3(), color: new Color3(.55, .9, 1), power: 0, range: 6, on: true }; G.lamps.push(this.lamp); group(r, 2.2); this.show(false)
  }
  show(on: boolean) { this.root.setEnabled(on); if (!on) this.lamp.power = 0 }
  get on() { return this.root.isEnabled(false) }
  put(x: number, z: number, yaw: number) { this.seated = false; this.held = false; this.root.parent = null; this.pos.set(x, this.T.surface(x, z), z); this.yaw = yaw; this.k = 1; this.seat(1) }
  /** 放到平台車上 */
  load(bed: TransformNode) { this.held = true; this.follow = false; this.root.parent = bed; this.root.position.set(0, 0, 0); Quaternion.RotationYawPitchRollToRef(Math.PI, 0, 0, this.root.rotationQuaternion!) }
  private seat(k: number) {
    const n = this.T.normal(this.pos.x, this.pos.z, N0, .8), s = Math.sin(this.yaw), c = Math.cos(this.yaw), p = Math.atan2(-(n.x * s + n.z * c), n.y) * -1, r = Math.atan2(n.x * c - n.z * s, n.y) * -1, b = 1 - this.clean; Quaternion.RotationYawPitchRollToRef(this.yaw, p + b * .10, r + b * .14, this.q0); Quaternion.SlerpToRef(this.root.rotationQuaternion!, this.q0, k, this.root.rotationQuaternion!)
    this.root.position.set(this.pos.x, this.T.surface(this.pos.x, this.pos.z) - b * .20, this.pos.z)
  }
  /** 鏡頭看它的臉 */
  face(d = 1.8, h = 1.15, o = .35) { const s = Math.sin(this.yaw), c = Math.cos(this.yaw); return new Vector3(this.pos.x + s * d + c * o, this.root.position.y + h, this.pos.z + c * d - s * o) }
  private seated = false
  update(dt: number, to: Vector3 | null, night: number) {
    if (!this.on) return
    this.t += dt
    if (this.seated && !this.clean && !this.wake && !this.k && !this.follow && !this.held && !this.happy) return
    this.k += (this.wake - this.k) * Math.min(1, dt * 1.1)
    if (Math.abs(this.wake - this.k) < .0001) this.k = this.wake
    const k = this.k, t = this.t
    if (this.follow && to && !this.held) {
      const dx = to.x - this.pos.x, dz = to.z - this.pos.z, d = Math.hypot(dx, dz), want = d > 3.4 ? Math.min(3.4, (d - 2.6) * .9) : 0; this.speed += (want - this.speed) * Math.min(1, dt * 2.5); const a = Math.atan2(dx, dz) - this.yaw, e = Math.atan2(Math.sin(a), Math.cos(a)); if (d > 2.8) this.yaw += Math.max(-1.6 * dt, Math.min(1.6 * dt, e)); if (Math.abs(e) < 1.1) { this.pos.x += Math.sin(this.yaw) * this.speed * dt; this.pos.z += Math.cos(this.yaw) * this.speed * dt } if (d > 60) { this.pos.x = to.x - Math.sin(this.yaw) * 5; this.pos.z = to.z - Math.cos(this.yaw) * 5 }
    } else this.speed *= Math.exp(-dt * 4)
    if (!this.held && (!this.seated || this.follow || this.clean !== 0)) {
      this.seat(Math.min(1, dt * 6))
      this.seated = this.clean === 0 && !this.follow
    }
    if (this.sand.isEnabled(false) !== (this.clean < .98)) this.sand.setEnabled(this.clean < .98)
    if (this.clean < .98) { const b = 1 - this.clean; this.sand.scaling.set(.82 + .22 * b, .06 + .92 * b, .82 + .22 * b); this.sand.position.y = -.08 }
    // 睡著時脖子收著、頭垂下來；醒來先抬脖子再抬頭，然後左右看看
    this.neck.rotation.x = (1 - k) * 1.15; this.head.rotation.x = (1 - k) * .55 + (k > .6 ? Math.sin(t * .9) * .06 : 0) - this.happy * Math.sin(t * 9) * .18; const w = to && k > .7 ? Math.atan2(to.x - this.pos.x, to.z - this.pos.z) - this.yaw : Math.sin(t * .7) * .5 * k; const lk = this.held ? Math.sin(t * .5) * .7 : Math.max(-1.3, Math.min(1.3, Math.atan2(Math.sin(w), Math.cos(w)))); this.look += (lk - this.look) * Math.min(1, dt * 3); this.head.rotation.y = this.look; this.head.rotation.z = this.happy * Math.sin(t * 6) * .12; this.happy = Math.max(0, this.happy - dt * .5)
    const bl = (t % 4.3 < .12 || (t % 7.1 > .3 && t % 7.1 < .4)) ? .1 : 1, e = k * bl; this.eye.emissiveColor.set(.35 * e, 1.1 * e, 1.4 * e); this.lamp.power = 1.6 * e * night; const f = this.root.absolutePosition; this.lamp.pos.set(f.x + Math.sin(this.yaw) * .7, f.y + 1.2, f.z + Math.cos(this.yaw) * .7)
  }
}
const N0 = new Vector3()
