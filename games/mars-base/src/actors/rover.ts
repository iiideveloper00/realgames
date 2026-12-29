// 六輪探測車：車身是 Havok 剛體，每個輪子各自用射線量地面、算彈簧、側向摩擦與驅動力，所以會各自貼地、彈跳、打滑、翻車。
import { group } from '../world/group'
import { Scene } from '@babylonjs/core/scene'
import { TransformNode } from '@babylonjs/core/Meshes/transformNode'
import { Mesh } from '@babylonjs/core/Meshes/mesh'
import { Matrix, Quaternion, Vector3 } from '@babylonjs/core/Maths/math.vector'
import { Color3 } from '@babylonjs/core/Maths/math.color'
import { PhysicsBody } from '@babylonjs/core/Physics/v2/physicsBody'
import { PhysicsShapeBox, PhysicsShapeContainer } from '@babylonjs/core/Physics/v2/physicsShape'
import { PhysicsMotionType } from '@babylonjs/core/Physics/v2/IPhysicsEnginePlugin'
import { PhysicsRaycastResult } from '@babylonjs/core/Physics/physicsRaycastResult'
import type { PhysicsEngine } from '@babylonjs/core/Physics/v2/physicsEngine'
import '@babylonjs/core/Meshes/thinInstanceMesh'
import { Kit, Geo } from '../geo'
import { M, stick } from '../mats'
import { G, Lamp } from '../world/materials'
import type { Terrain } from '../world/terrain'
import type { Dust, Tracks } from '../world/fx'

const R = .43, REST = .42, TRAVEL = .34, MASS = 900, GRAV = 3.71
const HARD: [number, number, number][] = [[-1.08, .02, 1.5], [1.08, .02, 1.5], [-1.14, .02, 0], [1.14, .02, 0], [-1.08, .02, -1.5], [1.08, .02, -1.5]]
interface Wheel { hp: Vector3; mesh: TransformNode; arm: TransformNode; spring: TransformNode; steer: number; spin: number; comp: number; ground: boolean; slip: number; side: number; load: number; hit: Vector3; fs: number; fl: number }
export class Rover {
  root: TransformNode; body: PhysicsBody; wheels: Wheel[] = []; throttle = 0; steer = 0; brake = 0; driven = false
  battery = 4.2; cap = 6; speed = 0; horizontalSpeed = 0; flipped = 0; lights = false; cargoIce = 0; mast!: TransformNode; seat = new Vector3(-.42, .93, .22); meshes: Mesh[] = []; air = 0; impact = 0; solar = 0; power = 0; motor = 1
  lampL: Lamp; lampF: Lamp; iceBox!: Mesh; private steerNow = 0; private ray = new PhysicsRaycastResult(); private lastVy = 0; private lean = false
  constructor(private scene: Scene, private pe: PhysicsEngine, private T: Terrain, private dust: Dust, private tracks: Tracks, pos: Vector3, yaw: number) {
    this.root = new TransformNode('rover', scene); this.root.position.copyFrom(pos); this.root.rotationQuaternion = Quaternion.RotationYawPitchRoll(yaw, 0, 0)
    this.model()
    const c = new PhysicsShapeContainer(scene)
    const low = new PhysicsShapeBox(new Vector3(0, .28, 0), Quaternion.Identity(), new Vector3(1.5, .42, 3.5), scene), top = new PhysicsShapeBox(new Vector3(0, 1.0, -.15), Quaternion.Identity(), new Vector3(1.35, 1.5, 1.5), scene)
    for (const s of [low, top]) { s.material = { friction: .5, restitution: .08 }; s.filterMembershipMask = 2; s.filterCollideMask = 0xffff; c.addChild(s) }
    c.filterMembershipMask = 2; c.filterCollideMask = 0xffff
    this.body = new PhysicsBody(this.root, PhysicsMotionType.DYNAMIC, false, scene); this.body.shape = c
    // 注意：Havok 的 inertia 是「每單位質量」的慣量，不是 kg·m²
    this.body.setMassProperties({ mass: MASS, centerOfMass: new Vector3(0, .2, 0), inertia: new Vector3(1.28, 1.5, .62), inertiaOrientation: Quaternion.Identity() })
    this.body.setLinearDamping(.02); this.body.setAngularDamping(.35)
    this.lampL = { pos: new Vector3(), dir: new Vector3(0, 0, 1), cone: .80, color: new Color3(1, .93, .8), power: 0, range: 62, on: true }
    this.lampF = { pos: new Vector3(), color: new Color3(1, .45, .2), power: 0, range: 7, on: true }; G.lamps.push(this.lampL, this.lampF)
    scene.onBeforePhysicsObservable.add(() => this.step(pe.getSubTimeStep() ? pe.getSubTimeStep() / 1000 : pe.getTimeStep()))
  }
  private rolling: { mesh: Mesh; key: 'mesh' | 'arm' | 'spring'; data: Float32Array }[] = []
  private local = Matrix.Identity()
  private turn = new Quaternion()
  private filter = { collideWith: 1 }
  // 一組六輪只讓 Babylon 管一份網格。懸吊矩陣在車身座標算，車身交給物理引擎。
  private wheelDirty = true
  private syncWheels() {
    this.wheelDirty = false
    let tires: Float32Array | undefined
    for (const { mesh, key, data } of this.rolling) {
      // 輪胎各材質和投影共用一份姿勢。GPU 緩衝區仍各自更新。
      if (key === 'mesh' && tires) {
        data.set(tires)
        mesh.thinInstanceBufferUpdated('matrix')
        continue
      }
      if (key === 'mesh') tires = data
      for (let i = 0; i < this.wheels.length; i++) {
        const p = this.wheels[i][key]
        if (!p.rotationQuaternion) Quaternion.RotationYawPitchRollToRef(0, 0, p.rotation.z, this.turn)
        Matrix.ComposeToRef(p.scaling, p.rotationQuaternion ?? this.turn, p.position, this.local)
        this.local.copyToArray(data, i * 16)
      }
      mesh.thinInstanceBufferUpdated('matrix')
    }
  }
  private model() {
    const s = this.scene, r = this.root, K = new Kit({ hull: M.white, alu: M.alu, dark: M.dark, foil: M.foil, cell: M.cell, orange: M.orange, lampW: M.lampW, lampR: M.lampR, fabric: M.fabric, screen: M.screen, decal: M.decal }, { foil: 1.6, fabric: 2.2 }), g = K.g
    // 底盤：兩根縱樑、橫樑、金箔包覆的電池箱
    for (const x of [-.62, .62]) { g.alu.at(x, .2, 0).box(.09, .12, 3.7, .02).end(); g.alu.at(x, .36, 0).box(.05, .05, 3.5, .015).end() }
    for (const z of [-1.8, -.95, 0, .95, 1.8]) g.alu.at(0, .2, z).box(1.24, .08, .08, .015).end()
    g.foil.at(0, .26, -.02).box(1.08, .24, 1.5, .05).end(); g.hull.at(0, .22, 1.35).box(1.05, .16, .8, .04).end(); g.dark.at(0, .13, 0).box(1.1, .03, 3.3, .01).end()
    // 前艙：儀表台、方向桿、頭燈
    g.hull.at(0, .52, 1.42, -.42).box(1.2, .07, .62, .03).end(); g.hull.at(0, .62, 1.12).box(1.16, .3, .12, .04).end(); g.dark.at(0, .80, 1.05, -.5).box(.86, .24, .05, .02).end(); g.screen.at(-.2, .806, 1.02, -.5).box(.34, .17, .02, .006).end(); g.screen.at(.2, .806, 1.02, -.5).box(.2, .13, .02, .006).end()
    g.alu.tube([[.02, .55, .9], [.02, .82, .78]], .018); g.dark.at(.02, .87, .76).sphere(.045, 12).end()
    for (const x of [-.46, .46]) { g.dark.at(x, .50, 1.80).box(.26, .2, .14, .03).end(); g.lampW.at(x, .50, 1.875).cylZ(.075, .02, 18).end(); g.alu.at(x, .50, 1.872, Math.PI / 2).torus(.082, .012, 20, 6).end() }
    g.alu.tube([[-.7, .3, 1.9], [-.7, .62, 1.98], [.7, .62, 1.98], [.7, .3, 1.9]], .028, 8, 2)
    // 座椅
    for (const x of [-.42, .42]) {
      g.dark.at(x, .50, .22).box(.5, .07, .5, .03).end(); g.fabric.at(x, .56, .22).box(.46, .08, .46, .035).end(); g.dark.at(x, .86, -.07, -.16).box(.5, .66, .06, .03).end(); g.fabric.at(x, .87, -.02, -.16).box(.44, .58, .06, .03).end()
      g.alu.tube([[x - .2, .2, .05], [x - .2, .48, .05]], .02); g.alu.tube([[x + .2, .2, .35], [x + .2, .48, .35]], .02); g.orange.at(x + .13, .88, .018, -.16).box(.045, .56, .012, .004).end(); g.orange.at(x - .13, .88, .018, -.16).box(.045, .56, .012, .004).end()
    }
    // 防滾架與車頂太陽能板
    for (const x of [-.68, .68]) { g.alu.tube([[x, .3, 1.0], [x, .95, .92], [x, 1.62, .55], [x, 1.68, .1], [x, 1.66, -.55], [x, .4, -.72]], .032, 9, 2); g.alu.tube([[x, .95, .88], [x, .98, -.62]], .022, 7) }
    for (const z of [.5, -.5]) g.alu.tube([[-.68, 1.64, z], [.68, 1.64, z]], .026, 8)
    g.alu.at(0, 1.75, -.02).box(1.62, .035, 1.5, .012).end(); g.cell.at(0, 1.772, -.02).plane(1.54, 1.42, 0, 0, 1, .94).end(); g.dark.at(0, 1.70, -.02).box(1.4, .05, 1.2, .02).end()
    // 擋泥板：蓋住六個輪子，橘色收邊，撐桿鎖在縱樑上
    for (const [hx, , hz] of HARD) {
      const sg = Math.sign(hx), arc = (r: number) => (t: number): [number, number] => { const a = .55 + t * 2.04; return [Math.cos(a) * r, Math.sin(a) * r] }; g.hull.at(hx, -.05, hz, 0, Math.PI / 2).sweep(arc(.565), 16, .36, 1, .008).sweep(arc(.565), 16, .36, -1, .008).end()
      for (const e of [-1, 1]) g[e === sg ? 'orange' : 'alu'].tube(Array.from({ length: 17 }, (_, i) => { const [a, b] = arc(.568)(i / 16); return [hx + e * .18, b - .05, hz + a] as [number, number, number] }), .013, 6)
      for (const d of [-.2, .2]) g.alu.tube([[sg * .66, .34, hz + d], [sg * .80, .42, hz + d], [hx, .49, hz + d]], .014, 6); g.dark.bolts([-.12, .12].flatMap(x => [-.2, .2].map(z => [hx + x, .477 - .012, hz + z] as [number, number, number])), .014, .012)
    }
    // 側板、車號、踏板、線束
    for (const sg of [-1, 1]) {
      g.hull.at(sg * .672, .32, .0).box(.022, .24, 1.02, .008).end(); stick(g.decal, 'car', sg * .6845, .335, 0, 0, -sg * Math.PI / 2, .72); g.hull.at(sg * .672, .33, .98).box(.02, .2, .30, .006).end(); stick(g.decal, 'warn', sg * .6835, .335, .98, 0, -sg * Math.PI / 2, .13); g.hull.at(sg * .672, .33, -.92).box(.02, .2, .28, .006).end(); stick(g.decal, 'plate', sg * .6835, .345, -.92, 0, -sg * Math.PI / 2, .19)
      g.dark.at(sg * .75, .10, .62).box(.16, .022, .30, .003).end(); for (let i = 0; i < 5; i++) g.alu.at(sg * .75, .114, .51 + i * .055).slab(.15, .006, .012).end(); g.alu.tube([[sg * .64, .2, .5], [sg * .82, .09, .5], [sg * .82, .09, .74], [sg * .64, .2, .74]], .011, 6)
      g.dark.tube([[sg * .575, .41, 1.6], [sg * .565, .42, .9], [sg * .58, .405, .2], [sg * .565, .42, -.6], [sg * .575, .41, -1.7]], .017, 6, 1); g.orange.tube([[sg * .545, .415, 1.55], [sg * .535, .43, .7], [sg * .55, .41, -.3], [sg * .54, .42, -1.6]], .009, 5, 1); for (let i = 0; i < 7; i++) g.alu.at(sg * .562, .42, 1.45 - i * .48).slab(.075, .034, .02).end()
      g.alu.bolts(Array.from({ length: 9 }, (_, i) => [sg * .62, .261, 1.7 - i * .42] as [number, number, number]), .013, .008); for (const z of [1.5, 0, -1.5]) { g.dark.at(sg * .66, .15, z).box(.10, .22, .30, .02).end(); g.dark.tube([[sg * .575, .40, z + .1], [sg * .70, .33, z + .16], [sg * .74, .12, z + .12], [sg * .86, .03, z + .05]], .010, 5, 2) }
      // 車頂扶手與座艙側網
      g.dark.tube([[sg * .70, 1.45, .62], [sg * .75, 1.40, .56], [sg * .76, 1.22, .66], [sg * .72, 1.14, .74]], .013, 6, 1); for (let i = 0; i < 4; i++) g.orange.tube([[sg * .68, .99, -.5 + i * .16], [sg * .68, 1.52, -.58 + i * .13]], .006, 4)
    }
    // 車頭：防撞板、絞盤、鏡頭；車尾：車名、尾燈
    g.hull.at(0, .36, 1.93).box(1.02, .15, .03, .008).end(); stick(g.decal, 'stripe', 0, .36, 1.9465, 0, Math.PI, .96); g.dark.at(0, .22, 1.86).cylX(.055, .30, 16).end(); g.orange.at(0, .22, 1.86).cylX(.062, .20, 14).end(); for (const x of [-.17, .17]) g.alu.at(x, .22, 1.86).box(.03, .15, .15, .012).end(); g.dark.tube([[0, .20, 1.92], [.02, .13, 1.98], [0, .10, 1.95]], .012, 6, 1)
    stick(g.decal, 'name', 0, .555, -1.8635, 0, 0, .92); for (const x of [-.55, .55]) { g.dark.at(x, .40, -1.865).box(.12, .06, .03, .006).end(); g.lampR.at(x, .40, -1.882).slab(.10, .036, .006).end() } g.alu.bolts([-.57, -.3, 0, .3, .57].map(x => [x, .681, -1.84] as [number, number, number]), .012, .008)
    g.dark.at(0, 1.80, .60).box(.30, .09, .10, .015).end(); for (const x of [-.09, .09]) { g.alu.at(x, 1.80, .652).cylZ(.034, .02, 18).end(); g.screen.at(x, 1.80, .664).cylZ(.022, .004, 14).end() } g.dark.at(.42, 1.80, .52).cyl(.07, .075, 20, .01).end(); g.alu.at(.42, 1.84, .52).cyl(.055, .012, 20).end()
    // 車頂板框、背面肋條與接線盒
    for (const z of [-.75, .71]) g.dark.at(0, 1.778, z).box(1.66, .022, .035, .003).end(); for (const x of [-.8, .8]) g.dark.at(x, 1.778, -.02).box(.035, .022, 1.5, .003).end(); for (const x of [-.4, 0, .4]) g.alu.at(x, 1.665, -.02).box(.03, .03, 1.3, .003).end(); g.hull.at(.25, 1.64, -.25).box(.22, .06, .16, .012).end(); g.dark.tube([[.30, 1.62, -.32], [.50, 1.60, -.50], [.64, 1.45, -.60], [.66, .90, -.66]], .012, 6, 2)
    // 儀表台：旋鈕、扳手、把手；座椅頭枕
    for (let i = 0; i < 5; i++) { g.alu.at(-.36 + i * .06, .70, 1.05, -.5).cylZ(.012, .02, 10).end() } g.orange.at(.36, .90, 1.045, -.5).cylZ(.022, .03, 14).end(); stick(g.decal, 'tech', .36, .772, 1.013, -.5, 0, .11); g.dark.tube([[-.52, .78, 1.02], [-.52, .86, .90], [.52, .86, .90], [.52, .78, 1.02]], .014, 7, 1)
    for (const x of [-.42, .42]) { g.dark.at(x, 1.25, -.13, -.16).box(.26, .14, .07, .025).end(); g.dark.at(x, .60, -.02).box(.5, .05, .05, .01).end(); for (const e of [-1, 1]) g.dark.at(x + e * .265, .70, .16).box(.035, .05, .34, .012).end() }
    // 貨斗側邊：鏟子、繩捲、樣本管架
    g.alu.tube([[.665, .60, -1.9], [.665, .60, -.95]], .014, 7); g.dark.at(.668, .60, -.88).box(.02, .16, .2, .006).end(); g.orange.at(.665, .60, -1.88).box(.03, .11, .03, .008).end(); for (let i = 0; i < 4; i++) g.orange.at(-.66 - i * .004, .60, -1.45, 0, 0, Math.PI / 2).torus(.105 + i * .008, .009, 22, 5).end(); g.dark.at(-.655, .72, -1.45).box(.05, .03, .06, .006).end(); g.dark.at(.22, .50, -1.05).box(.34, .14, .30, .012).end(); for (let i = 0; i < 8; i++) g.alu.at(.10 + (i % 4) * .08, .61, -1.12 + (i >> 2) * .13).cyl(.022, .16, 10, .004).end()
    // 車尾：二氧化碳氣瓶、管線與兩支噴嘴
    for (const x of [-.42, .42]) { g.dark.at(x, .34, -2.0, -Math.PI / 2).lathe([[.028, 0], [.045, .02], [.062, .09], [.092, .17], [.10, .175], [.084, .15], [.05, .06], [0, .05]], 20).end(); g.alu.at(x, .34, -1.93).cylZ(.052, .10, 16).end(); g.alu.tube([[x, .34, -1.9], [x, .30, -1.78], [x * .5, .26, -1.72], [0, .25, -1.66]], .016, 7, 2) }
    g.hull.at(0, .145, -1.42).cylX(.105, .86, 22, .05).end(); for (const x of [-.28, .28]) g.dark.at(x, .145, -1.42).cylX(.109, .035, 22).end()
    // 後貨斗：樣本箱、工具、鑽桿、通訊天線
    g.hull.at(0, .38, -1.35).box(1.26, .06, 1.0, .02).end(); for (const x of [-.61, .61]) g.hull.at(x, .54, -1.35).box(.045, .28, 1.0, .015).end(); g.hull.at(0, .54, -1.84).box(1.2, .28, .045, .015).end()
    g.orange.at(-.32, .57, -1.05).box(.42, .3, .34, .03).end(); g.dark.at(-.32, .735, -1.05).box(.3, .02, .06, .008).end(); g.alu.at(-.36, .52, -1.55).cylX(.09, .4, 14).end(); g.alu.at(-.36, .52, -1.34).cylX(.07, .36, 14).end()
    for (let i = 0; i < 3; i++) g.alu.at(.52, .74 + i * .045, -1.3).cylZ(.018, 1.05, 8).end()
    g.dark.at(.55, .95, -.8).box(.14, .26, .12, .02).end(); g.alu.tube([[.55, 1.05, -.8], [.55, 2.25, -.86]], .012, 6); g.lampR.at(.55, 2.27, -.861).sphere(.022, 8).end()
    g.alu.tube([[-.55, .9, -.8], [-.55, 1.95, -.8]], .024, 8); g.hull.at(-.55, 1.99, -.76, .9).lathe([[0, 0], [.09, .012], [.17, .045], [.235, .10], [.24, .10], [.175, .036], [.09, 0], [0, -.012]], 24).end()
    this.meshes = K.build('rover', s, r)
    // 冰箱（任務二裝上冰芯後才看得到）
    const ib = new Geo(); ib.at(.25, .6, -1.45).box(.5, .34, .52, .04).end(); this.iceBox = ib.mesh('icebox', s, M.white); this.iceBox.parent = r; this.iceBox.setEnabled(false); this.meshes.push(this.iceBox)
    // 輪子：編織金屬網輪胎，V 形抓地片
    const w = new Kit({ alu: M.alu, dark: M.dark, orange: M.orange }), W = w.g
    Geo.low(() => {   // 六顆一起畫，手機上圓的地方少切一點
    W.alu.at(0, 0, 0, 0, 0, Math.PI / 2).lathe([[R * .80, -.15], [R * .955, -.158], [R * .982, -.13], [R * .982, -.095], [R * .966, -.088], [R * .985, -.08], [R * .99, -.01], [R * .974, 0], [R * .99, .01], [R * .985, .08], [R * .966, .088], [R * .982, .095], [R * .982, .13], [R * .955, .158], [R * .80, .15]], 40).end()
    W.dark.at(0, 0, 0, 0, 0, Math.PI / 2).lathe([[R * .79, .145], [R * .8, 0], [R * .79, -.145]], 36).end()
    for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2, c = Math.cos(a) * R * .985, q = Math.sin(a) * R * .985; for (const x of [-1, 1]) W.dark.at(x * .078, c, q, a, 0, 0).at(0, 0, 0, 0, x * .42, 0).slab(.165, .024, .034).end().end() }
    for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; W.alu.at(0, 0, 0, a).at(0, R * .47, 0, 0, 0, .12).box(.03, R * .72, .085, .01).end().end() }
    W.dark.cylX(.115, .2, 20); W.alu.cylX(.07, .24, 16); for (const e of [-1, 1]) { W.alu.at(e * .148, 0, 0, 0, 0, Math.PI / 2).torus(R * .80, .012, 32, 6).end(); W.dark.at(e * .102, 0, 0, 0, 0, -e * Math.PI / 2).bolts(Array.from({ length: 8 }, (_, i) => [Math.cos(i / 8 * 6.283) * .092, 0, Math.sin(i / 8 * 6.283) * .092] as [number, number, number]), .011, .012).end(); W.orange.at(e * .121, 0, 0).cylX(.042, .006, 16).end() }
    }, .7)
    const proto = w.build('wheel', s, null); proto.forEach(m => m.setEnabled(true))
    const a = new Kit({ alu: M.alu }); a.g.alu.tube([[0, .05, -.2], [1, 0, -.03]], .022); a.g.alu.tube([[0, .05, .2], [1, 0, .03]], .022); a.g.alu.tube([[0, .2, -.12], [1, .13, 0]], .018); a.g.alu.tube([[0, .2, .12], [1, .13, 0]], .018); const arm = a.build('arm', s, null, false)[0]
    const c = new Kit({ dark: M.dark }); const coil: [number, number, number][] = []; for (let i = 0; i <= 60; i++) { const t = i / 60; coil.push([Math.cos(t * 6 * 6.283) * .05, -t, Math.sin(t * 6 * 6.283) * .05]) } c.g.dark.tube(coil, .011, 5); c.g.dark.tube([[0, 0, 0], [0, -1, 0]], .018, 6); const spr = c.build('spring', s, null, false)[0]
    HARD.forEach((h, i) => {
      const side = i % 2, sg = side ? 1 : -1, m = new TransformNode('w' + i, s), ar = new TransformNode('a' + i, s), sp = new TransformNode('s' + i, s); m.parent = ar.parent = sp.parent = r
      m.rotationQuaternion = new Quaternion(); m.position.set(h[0], h[1] - REST, h[2])
      this.wheels.push({ hp: new Vector3(...h), mesh: m, arm: ar, spring: sp, steer: i < 2 ? 1 : i > 3 ? -1 : 0, spin: 0, comp: 0, ground: false, slip: 0, side, load: 0, hit: new Vector3(), fs: 0, fl: 0 }); ar.position.set(sg * .62, .14, h[2]); sp.position.set(sg * .66, .62, h[2])
    })
    for (const mesh of [...proto, arm, spr]) {
      mesh.parent = r; mesh.alwaysSelectAsActiveMesh = true
      const data = new Float32Array(HARD.length * 16)
      mesh.thinInstanceSetBuffer('matrix', data, 16, false)
      this.rolling.push({ mesh, key: mesh === arm ? 'arm' : mesh === spr ? 'spring' : 'mesh', data })
      this.meshes.push(mesh)
    }
    this.syncWheels()
    for (const { mesh } of this.rolling) mesh.thinInstanceRefreshBoundingInfo()
    group(this.root, 3.6)
  }
  /** 工坊配備：0 標準、1 寬胎、2 彈跳懸吊、3 強力馬達 */
  tune(k: number, up: number) { this.motor = (1 + .35 * up) * (k === 1 ? .95 : k === 3 ? 1.4 : 1); this.mu = k === 1 ? 1.4 : k === 3 ? .92 : 1; this.topK = k === 1 ? .84 : k === 3 ? 1.3 : 1; for (const w of this.wheels) w.mesh.scaling.x = k === 1 ? 1.45 : 1; this.syncWheels() }
  mu = 1; topK = 1; ice = 1; private hopT = 0
  /** 側向抓地加成：火星重力小，照實算的話 10 m/s 要 27 公尺才轉得過來，開起來像在冰上；煞車時後輪放掉一些，就能甩尾。roll 是側向力往上移的高度，越大越不容易側翻（等於防傾桿） */
  side = 1.7; loose = .55; roll = .55; tight = 8
  /** 氣瓶 0–1：煞車、甩尾、落地時把火星的二氧化碳壓進去，按住就從車尾噴出來；飛在空中也推得動 */
  tank = .5; jet = false; jetK = 0; drift = 0
  gain(k: number) { this.tank = Math.min(1, this.tank + k) }
  /** 彈跳懸吊：至少四個輪子著地才跳得起來 */
  get canHop() { return this.air <= 2 && this.hopT <= 0 && this.up.y >= .6 }
  hop() { if (!this.canHop) return false; this.hopT = .9; const v = this.body.getLinearVelocity(); v.y = Math.max(v.y, 0) + 3.5; this.body.setLinearVelocity(v); return true }
  get heading() { const m = this.root.getWorldMatrix().m; return Math.atan2(m[8],m[10]) }
  get fwd() { return this.root.getDirection(Vector3.Forward()) }
  get up() { return this.root.getDirection(Vector3.Up()) }
  /** 停好沒人開的車就固定住：不必每一步都打六條射線、算六顆彈簧 */
  private still = 0; private parked = false
  get stationary() { return this.parked && !this.driven }
  /** 停好的車：二十幾個零件的位置都不會再變，凍起來就不用每格重算；開動或搬走時解開 */
  private hush(on: boolean) { for (const m of this.root.getChildMeshes()) if (on) m.freezeWorldMatrix(); else m.unfreezeWorldMatrix() }
  private wake() { this.still = 0; if (this.parked) { this.parked = false; this.hush(false); this.body.setMotionType(PhysicsMotionType.DYNAMIC) } }
  private step(dt: number) {
    if (!this.body || dt <= 0) return; if (this.parked) { if (!this.driven) return; this.wake() }
    this.wheelDirty = true
    const q = this.root.rotationQuaternion!, up = V[0], fw = V[1], rt = V[2]; UP.rotateByQuaternionToRef(q, up); FW.rotateByQuaternionToRef(q, fw); RT.rotateByQuaternionToRef(q, rt)
    const lv = this.body.getLinearVelocity(), av = this.body.getAngularVelocity(), pos = this.root.position, com = V[3]; com.copyFrom(up).scaleInPlace(.2).addInPlace(pos)
    this.horizontalSpeed = Math.sqrt(lv.x * lv.x + lv.z * lv.z); this.speed = Vector3.Dot(lv, fw); const has = this.battery > .01, thr = this.driven ? this.throttle * (has ? 1 : .55) : 0, top = has ? 11.5 * this.topK : 3.4   // 沒電時改用備用電力慢慢開，不會困在半路
    const lim = Math.min(.5, .05 + this.tight / Math.max(1, this.speed * this.speed)); // 越快，方向盤能打的角度越小，免得整台橫滑
    this.steerNow += (this.steer * lim - this.steerNow) * Math.min(1, dt * 6)
    let air = 0, p = 0, regen = 0, slip = 0; const lean = up.y < .8; if (lean !== this.lean) { this.lean = lean; this.body.setAngularDamping(lean ? 2.2 : .35) }   // 快翻時滾慢一點，來得及救
    const go = this.jet && this.driven && this.tank > 0; this.jetK += ((go ? 1 : 0) - this.jetK) * Math.min(1, dt * 9); if (go) { this.tank = Math.max(0, this.tank - dt / 2.6); const f = V[10]; f.copyFrom(fw).scaleInPlace(MASS * 5.6 * Math.max(0, 1 - this.speed / (11.5 * this.topK * 1.65))).addInPlace(up.scaleToRef(MASS * .35, V[9])); this.body.applyForce(f, com) }
    for (const w of this.wheels) {
      const o = V[4], e = V[5]; w.hp.rotateByQuaternionToRef(q, o); o.addInPlace(pos).addInPlaceFromFloats(up.x * .25, up.y * .25, up.z * .25); const L = REST + .25 + R; e.copyFrom(up).scaleInPlace(-L).addInPlace(o)
      this.pe.raycastToRef(o, e, this.ray, this.filter); const was = w.comp
      if (!this.ray.hasHit) { w.comp = Math.max(0, w.comp - dt * 1.6); w.ground = false; w.load = 0; w.slip *= .9; air++; if (thr) w.spin += dt * thr * 16; else w.spin += w.slip * dt; continue }
      const d = this.ray.hitDistance, n = this.ray.hitNormalWorld; w.hit.copyFrom(this.ray.hitPointWorld); const al = Math.max(0, Math.min(1, (Vector3.Dot(n, up) - .3) / .35)); w.comp = Math.min(TRAVEL + .06, Math.max(0, L - d), was + 7 * dt); w.ground = al > 0   // 壓縮速度有上限、側躺時輪子不出力，翻車才不會越彈越高
      const v = V[6], rr = w.hit.subtractToRef(com, V[7]); Vector3.CrossToRef(av, rr, v); v.addInPlace(lv)
      const vn = Vector3.Dot(v, n), bump = w.comp > TRAVEL - .05 ? (w.comp - TRAVEL + .05) * (vn < 0 ? 52000 : 9000) : 0;   // 撞到底會吃掉力道，不會整個彈回來
      const N = al * Math.max(0, Math.min(9000, w.comp * 5200 - vn * 820 + bump)); w.load = N
      // 輪子朝向（前後輪反向轉，轉彎半徑小）
      const st = this.steerNow * w.steer, f = V[8]; f.copyFrom(fw).scaleInPlace(Math.cos(st)); rt.scaleAndAddToRef(Math.sin(st), f); n.scaleAndAddToRef(-Vector3.Dot(f, n), f); f.normalize(); const sd = V[9]; Vector3.CrossToRef(n, f, sd)
      const vl = Vector3.Dot(v, f), vs = Vector3.Dot(v, sd), mu = this.mu * this.ice
      let Fl = thr * 430 * this.motor * Math.max(0, 1 - Math.abs(vl) / (thr * vl > 0 ? top : 60)); const br = this.driven ? this.brake : 1; const fb = Math.max(-1, Math.min(1, vl * 2)) * (br * 520 + (thr ? 12 : 60)); Fl -= fb; if (br > .1 && this.driven) regen += fb * vl; p += Math.abs(thr * 430 * vl)
      let Fs = -vs * MASS / 6 / dt * .32; const lk = this.driven && br > .1 && w.steer < 0 && Math.abs(this.steer) > .2 ? this.loose : this.side, m = Math.hypot(Fl, Fs / lk), mx = mu * N; w.slip = 0; if (m > mx) { Fl *= mx / m; Fs *= mx / m; w.slip = Math.min(1, m / mx - 1); if (Math.abs(vs) > 1.6) slip++ }
      w.fs = Fs; w.fl = Fl; const F = V[10]; F.copyFrom(n).scaleInPlace(N); f.scaleAndAddToRef(Fl, F); this.body.applyForce(F, w.hit); sd.scaleInPlace(Fs); w.hit.addToRef(up.scaleToRef(up.y > .72 ? this.roll : .3, V[7]), V[7]); this.body.applyForce(sd, V[7]); w.spin += vl / R * dt + (w.slip > .3 ? thr * dt * 4 : 0)
    }
    if (this.driven && !go) this.gain(regen * dt / 52000 + (slip > 2 && Math.abs(this.speed) > 4 ? dt * .16 : 0)); this.drift = slip > 2 && Math.abs(this.speed) > 4 && air < 4 ? this.drift + dt : Math.max(0, this.drift - dt * 3)
    this.power = (this.driven ? .05 : 0) + p / 1000 * .024; this.air = air; if (air <= 2) this.landing = false
    if (!this.driven && air < 3 && lv.lengthSquared() < .004 && av.lengthSquared() < .004) { if ((this.still += dt) > 1.2) { this.parked = true; this.speed = 0; for (const w of this.wheels) w.slip = 0; this.body.setLinearVelocity(ZV); this.body.setAngularVelocity(ZV); this.body.setMotionType(PhysicsMotionType.STATIC); this.hush(true) } } else this.still = 0
    const vy = lv.y; if (this.lastVy < -1.2 && vy - this.lastVy > .9) this.impact = Math.max(this.impact, (vy - this.lastVy) * .3); this.lastVy = vy
  }
  private frontDir = new Vector3()
  private upDir = new Vector3()
  /** 每影格：更新外觀、揚塵、電池。dtH = 火星時 */
  update(dt: number, dtH: number, sun: Vector3, direct: number, night: number, chargeKW: number) {
    this.hopT -= dt; const lv = this.parked ? ZV : this.body.getLinearVelocity(), sp = Math.abs(this.speed), rt = this.root.getDirectionToRef(RT, V[11]) && V[11], FD = this.frontDir, U = this.upDir
    this.root.getDirectionToRef(FW, FD); this.root.getDirectionToRef(UP, U)
    const refresh = this.wheelDirty && !this.parked
    if (refresh) for (const w of this.wheels) {
      const sg = w.side ? 1 : -1, y = -REST + Math.min(w.comp, TRAVEL + .04) + w.hp.y; w.mesh.position.set(w.hp.x, y, w.hp.z)
      Quaternion.RotationYawPitchRollToRef(this.steerNow * w.steer, w.spin % 6.28318, 0, w.mesh.rotationQuaternion!)
      const dx = (w.hp.x - sg * .14 - w.arm.position.x), dy = y + .02 - w.arm.position.y, l = Math.hypot(dx, dy); w.arm.scaling.set(l, 1, 1); w.arm.rotation.z = Math.atan2(dy, dx * sg) * sg; w.arm.rotation.y = 0; if (sg < 0) { w.arm.rotation.z = Math.atan2(dy, dx) }
      const sx = w.hp.x - sg * .2 - w.spring.position.x, sy = y + .1 - w.spring.position.y, sl = Math.hypot(sx, sy); w.spring.scaling.set(1, sl, 1); w.spring.rotation.z = Math.atan2(sx, -sy)
    }
    if (refresh) this.syncWheels()
    if (!this.parked) for (const w of this.wheels) {
      if (w.ground && (sp > 1.1 || w.slip > .25)) {
        const k = Math.min(1, sp / 8 + w.slip * .5); if (Math.random() < dt * (10 + 38 * k)) {
          const f = FD, s = Math.sign(this.speed || 1); this.dust.puff(w.hit.x - f.x * s * .3, w.hit.y + .1, w.hit.z - f.z * s * .3, lv.x * .32 - f.x * s * k * 1.8 + (Math.random() - .5) * .9, .5 + Math.random() * 1.5 * k, lv.z * .32 - f.z * s * k * 1.8 + (Math.random() - .5) * .9, { s: .26 + .3 * k, gs: .9 + k * 1.3, a: .10 + .20 * k, life: 1.1 + Math.random() * 1.7, g: 1.1 })
        }
      }
    }

    if (this.jetK > .15) { const f = FD, u = U, p0 = this.root.absolutePosition; for (const s of [-1, 1]) if (Math.random() < dt * 62) this.dust.puff(p0.x - f.x * 2.05 + rt.x * s * .42 + u.x * .34, p0.y - f.y * 2.05 + u.y * .34 + rt.y * s * .42, p0.z - f.z * 2.05 + rt.z * s * .42 + u.z * .34, lv.x - f.x * 13 + (Math.random() - .5) * 1.6, lv.y - f.y * 13 + Math.random() * .8, lv.z - f.z * 13 + (Math.random() - .5) * 1.6, { s: .16, gs: 2.6, a: .42, c: 3.1, life: .5 + Math.random() * .35, g: -.2, drag: 3.2 }) }
    if (!this.parked) for (const s of [0, 1]) { const w = this.wheels.find(w => w.side === s && w.ground && (w.steer < 0)); this.tracks.roll(s, w ? w.hit : this.root.absolutePosition, rt, !!w) }
    this.solar = Math.max(0, Vector3.Dot(U, sun)) * direct * .75
    this.battery = Math.max(0, Math.min(this.cap, this.battery + (this.solar * 3.4 + chargeKW - this.power * 5.2) * dtH))
    this.flipped = U.y < .35 && lv.length() < .8 ? this.flipped + dt : 0
    const on = this.lights && this.battery > .02, hp = this.root.absolutePosition; this.lampL.power = on ? this.driven ? 10 : 4.5 : 0;   /* 停著時調暗，才不會把站在車前的人照成一片白 */ this.lampL.pos.copyFrom(hp); U.scaleAndAddToRef(.55, this.lampL.pos); FD.scaleAndAddToRef(2, this.lampL.pos); this.lampL.dir!.copyFrom(FD).addInPlaceFromFloats(0, -.10, 0).normalize()
    const e = on ? 5 : 0; M.lampW.emissiveColor.set(Math.max(e, night * 1.2), Math.max(e * .93, night * 1.1), Math.max(e * .8, night * .95))
    this.impact *= Math.exp(-dt * 5)
  }
  landing = false
  teleport(p: Vector3, yaw: number) {
    this.wake();     this.body.disablePreStep = false; this.root.position.copyFrom(p); this.root.rotationQuaternion = Quaternion.RotationYawPitchRoll(yaw, 0, 0); this.body.setLinearVelocity(Vector3.Zero()); this.body.setAngularVelocity(Vector3.Zero())
    this.scene.onAfterPhysicsObservable.addOnce(() => { this.body.disablePreStep = true }); this.air = 6; this.flipped = this.horizontalSpeed = this.speed = 0; this.landing = true
  }
  /** 低重力下兩個人就扶得起來：把車放回輪子上 */
  /** 往車頭方向給一個初速 */
  /** 到站了幫忙煞車：不用自己抓距離 */
  ease(dt: number, k = 2.4) { if (this.parked || Math.abs(this.speed) < 2.4) return; const v = this.body.getLinearVelocity(), f = Math.exp(-dt * k); v.x *= f; v.z *= f; this.body.setLinearVelocity(v) }
  push(v: number, yaw: number) { this.wake(); this.body.setLinearVelocity(new Vector3(Math.sin(yaw) * v, 0, Math.cos(yaw) * v)) }
  right() { const p = this.root.absolutePosition, f = this.fwd; this.teleport(new Vector3(p.x, this.T.surface(p.x, p.z) + 1.25, p.z), Math.atan2(f.x, f.z)) }
  gravity() { return GRAV }
}
const V = Array.from({ length: 12 }, () => new Vector3()), ZV = new Vector3(), UP = new Vector3(0, 1, 0), FW = new Vector3(0, 0, 1), RT = new Vector3(1, 0, 0)
