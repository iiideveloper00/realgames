/** 工作車輛：運木車、郵便車、除障車 */
import * as THREE from 'three'
import { Kit } from './kit.ts'
import { Vehicle, Boxcar, pal, bogie, coupler, roof } from './loco.ts'
import { std } from './mats.ts'
import { noise, rng } from './util.ts'
const v = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), U = 'uber', S = [-1, 1]
let LOG: THREE.Mesh | undefined, bark: THREE.MeshStandardMaterial | undefined, cut: THREE.MeshStandardMaterial | undefined
/** 一段原木：樹皮筒身加年輪端面；沿 z 軸 */
export function logMesh(r: number, len: number, seed = 1) {
  bark ??= std({ map: 'bark', rough: 1, n: 1.3, color: 0xe6c8b0 }); cut ??= std({ map: 'wood', rough: .9, color: 0xe2b27c }); const g = new THREE.CylinderGeometry(r * .96, r * 1.04, len, 14, 6), p = g.attributes.position, uv = g.attributes.uv
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), y = p.getY(i), k = 1 + .07 * noise(x * 3 / r * .3 + seed, y * .6 + z * 2) + .05 * noise(Math.atan2(x, z) * 2 + seed * 3, y * .9); p.setX(i, x * k); p.setZ(i, z * k); if (Math.abs(g.attributes.normal.getY(i)) < .5) uv.setXY(i, uv.getX(i) * 2, uv.getY(i) * len * .45); else uv.setXY(i, x * .8, z * .8) }
  g.rotateX(Math.PI / 2); g.computeVertexNormals(); for (const q of g.groups) if (q.materialIndex === 2) q.materialIndex = 1; const [g0, g1, g2] = g.groups; g.clearGroups(); g.addGroup(g0.start, g0.count, 0); g.addGroup(g1.start, g1.count + g2.count, 1); const m = new THREE.Mesh(g, [bark, cut]); m.castShadow = m.receiveShadow = true; return m
}
/** 運木車：轉向架平車、鐵柱、三疊二的檜木 */
export class LogCar extends Vehicle {
  logs!: THREE.InstancedMesh; lean = 0; left = 5
  constructor(seed: number) {
    super('運木車', 7.4, 13.5, .6); this.bf = this.bb = 2.35; const k = new Kit(), q = rng(seed), F = .8; bogie(k, -2.35, 1.0, .3, this.wheels); bogie(k, 2.35, 1.0, .3, this.wheels); pal(k, 'frame'); for (const x of S) k.box(U, x * .52, F - .08, 0, .16, .24, 6.9, .02); for (const z of [-3.3, -1.2, 1.2, 3.3]) k.box(U, 0, F - .08, z, 1.5, .2, .22, .02); coupler(k, -3.47, -1); coupler(k, 3.47, 1)
    k.mr = null; k.tint(.5, .36, .24); for (const z of [-2.35, 2.35]) k.box('wood', 0, F + .16, z, 2.0, .24, .34, .02); pal(k, 'iron'); for (const z of [-2.35, 2.35]) for (const x of S) { k.box(U, x * 1.0, F + .72, z, .07, 1.2, .1, .008); k.beam(U, v(x * .98, F + .1, z), v(x * .72, F - .12, z), .05, .05) }
    pal(k, 'steel', .6); for (const z of [-1.5, 1.5]) k.pipe(U, [[-1.0, F + .2, z], [-.98, F + .8, z], [-.5, F + 1.28, z], [.5, F + 1.28, z], [.98, F + .8, z], [1.0, F + .2, z]], .016, 5); this.body(k)
    LOG ??= logMesh(.3, 6.4, 3); this.logs = new THREE.InstancedMesh(LOG.geometry, LOG.material, 5); const o = new THREE.Object3D(); for (let i = 0; i < 5; i++) { const r = .96 + q() * .13; o.position.set(i < 3 ? (i - 1) * .63 : (i - 3.5) * .64, F + .28 + (i < 3 ? .31 : .85), (q() - .5) * .5); o.rotation.set(0, i % 2 ? Math.PI : 0, q() * 6); o.scale.set(r, r, .95 + q() * .1); o.updateMatrix(); this.logs.setMatrixAt(i, o.matrix); this.logs.setColorAt(i, new THREE.Color().setScalar(.82 + q() * .3)) } this.logs.castShadow = this.logs.receiveShadow = true; this.logs.frustumCulled = false; this.g.add(this.logs)
  }
  set(n: number) { this.left = n; this.logs.count = n }
  /** 最上面那根單獨拿出來（要滾下去的） */
  top() { const f = new THREE.Mesh(LOG!.geometry, LOG!.material), m = new THREE.Matrix4(); f.castShadow = true; this.logs.updateWorldMatrix(true, false); this.logs.getMatrixAt(this.left - 1, m); m.premultiply(this.logs.matrixWorld).decompose(f.position, f.quaternion, f.scale); return f }
}
/** 郵便車：墨綠木箱車，左側有接郵袋的鐵臂 */
export class MailCar extends Boxcar {
  arm = new THREE.Group(); bag: THREE.Mesh; out = 0
  constructor() {
    super('郵便', .35, [.07, .17, .1], '郵便車'); const k = new Kit(); pal(k, 'red', .8); k.beam(U, v(0, 0, 0), v(-.98, 0, 0), .05, .05); k.beam(U, v(0, -.42, 0), v(-.7, 0, 0), .035, .035); pal(k, 'brass'); k.pipe(U, [[-.98, 0, 0], [-1.1, .02, -.06], [-1.12, .1, -.16], [-1.02, .12, -.22]], .022, 6); this.arm.add(k.build(this.mats)); this.arm.position.set(-1.06, 1.95, -1.5); this.arm.rotation.y = Math.PI / 2 * .96; this.g.add(this.arm)
    this.bag = bagMesh(); this.bag.position.set(-1.0, -.05, 0); this.bag.visible = false; this.arm.add(this.bag)
  }
}
/** 帆布郵袋 */
export function bagMesh() { const g = new THREE.SphereGeometry(.2, 14, 12), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i) / .2, t = Math.max(0, (1 - y) / 2), r = .32 + .95 * Math.pow(t, .55) * (1 - .25 * Math.max(0, t - .75) * 4); const w = 1 + .08 * Math.sin(Math.atan2(p.getZ(i), p.getX(i)) * 7 + y * 3); p.setXYZ(i, p.getX(i) * r * w * 1.05, y * .34 - .34, p.getZ(i) * r * w * .8) } g.computeVertexNormals(); const m = new THREE.Mesh(g, std({ color: 0xb79a68, rough: .95, dirt: .25, rust: 0, n: .8 })); m.castShadow = true; return m }
/** 除障車：手搖吊臂、工具箱、枕木 */
export class WorkCar extends Vehicle {
  constructor() {
    super('除障車', 6.9, 9, .55); this.bf = this.bb = 2.0; const k = new Kit(), F = .82; bogie(k, -2.0, 1.0, .3, this.wheels); bogie(k, 2.0, 1.0, .3, this.wheels); pal(k, 'frame'); k.box(U, 0, F - .1, 0, 1.7, .16, 6.4, .02); coupler(k, -3.22, -1); coupler(k, 3.22, 1); k.mr = null; k.tint(.55, .42, .3); k.box('wood', 0, F + .02, 0, 1.96, .07, 6.4, .01, 1.2)
    // 吊車
    pal(k, 'lamp', .6); k.mr = [0, .45]; k.tint(.72, .42, .04); k.cylY(U, 0, F + .28, -.9, .42, .42, 20); k.box(U, 0, F + .82, -.55, .8, .66, 1.0, .04); for (const x of S) k.beam(U, v(x * .26, F + .7, -1.0), v(x * .07, F + 2.35, -3.1), .09, .12); for (let i = 1; i < 5; i++) { const t = i / 5; k.box(U, 0, F + .7 + 1.65 * t, -1.0 - 2.1 * t, .5 * (1 - t) + .16, .05, .05, 0) } pal(k, 'frame'); k.cylX(U, 0, F + 2.36, -3.12, .13, .1, 16); pal(k, 'steel', .5); k.pipe(U, [[0, F + 1.1, -.5], [0, F + 2.5, -3.05]], .014, 5, false); k.pipe(U, [[0, F + 2.36, -3.25], [0, F + 1.35, -3.22]], .014, 5, false); k.pipe(U, [[0, F + 1.35, -3.22], [0, F + 1.2, -3.12], [0, F + 1.1, -3.22], [0, F + 1.2, -3.32]], .03, 6); for (const x of S) k.lathe(U, x * .47, F + .95, -.4, [[.02, 0], [.2, .02], [.2, .05], [.02, .06]], 18, 'y')
    // 工具
    pal(k, 'red', .7); k.box(U, -.55, F + .3, 1.3, .7, .5, 1.3, .03); pal(k, 'iron'); k.box(U, -.55, F + .57, 1.3, .74, .05, 1.34, .01); k.mr = null; k.tint(.3, .24, .19); for (let i = 0; i < 4; i++) k.box('wood', .48 + (i % 2) * .26 - .13, F + .16 + (i >> 1) * .17, 1.7, .22, .15, 2.1, .015); pal(k, 'steel'); for (let i = 0; i < 3; i++) k.beam(U, v(.2 + i * .12, F + .5, .7), v(.24 + i * .12, F + .5, 2.5), .025, .025); pal(k, 'cream'); for (const x of S) for (const z of [-3.1, 0, 3.1]) k.cylY(U, x * .94, F + .4, z, .018, .75, 6); for (const x of S) k.pipe(U, [[x * .94, F + .76, -3.1], [x * .94, F + .76, 3.1]], .014, 5, false); pal(k, 'lampR'); for (const x of S) k.cylZ(U, x * .7, F + .1, 3.22, .06, .03, 12); this.body(k); void roof
  }
}
