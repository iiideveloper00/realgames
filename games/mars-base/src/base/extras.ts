// 基地計畫裡不佔模組位置的東西：步道燈、氣象站、洞裡的前哨。
import type { Scene } from '@babylonjs/core/scene'
import { TransformNode } from '@babylonjs/core/Meshes/transformNode'
import type { Mesh } from '@babylonjs/core/Meshes/mesh'
import { Color3 } from '@babylonjs/core/Maths/math.color'
import { Geo, Kit } from '../geo'
import { M } from '../mats'
import { G, Lamp, mat, MarsMat } from '../world/materials'
import type { Terrain } from '../world/terrain'
import type { Cave } from '../world/cave'
import { PAD } from '../world/route'
export class Extras {
  root: TransformNode; meshes: Mesh[] = []; private glow: MarsMat; private camp: TransformNode; private cup: TransformNode; private lamps: Lamp[] = []; private path: TransformNode; private mast: TransformNode; private made = { path: false, mast: false, camp: false }
  constructor(private s: Scene, private T: Terrain, private cave: Cave) { this.root = new TransformNode('extras', s); this.path = new TransformNode('path', s); this.mast = new TransformNode('mast', s); this.path.parent = this.mast.parent = this.root; this.camp = new TransformNode('camp', s); this.cup = new TransformNode('cup', s); this.cup.parent = this.mast; this.glow = mat(s, 'pathGlow', { color: [.5, .45, .4], rough: .4, dust: 0 }) }
  show(p: string[]) {
    if (p.includes('path') && !this.made.path) { this.made.path = true; const g = new Kit({ alu: M.alu, glow: this.glow }), add = (x: number, z: number) => { const y = this.T.surface(x, z); g.g.alu.at(x, y + .3, z).cyl(.028, .62, 9).end(); g.g.glow.at(x, y + .64, z).cyl(.05, .09, 12, .015).end() }; const pts: [number, number][] = [[0, -8], [-10, -13], [-24, -17], [PAD[0] + 8, PAD[1] + 2]]; for (let i = 1; i < pts.length; i++) { const [ax, az] = pts[i - 1], [bx, bz] = pts[i], L = Math.hypot(bx - ax, bz - az), n = Math.max(2, Math.round(L / 4)); for (let k = 0; k < n; k++) for (const s of [-1, 1]) { const t = (k + .5) / n; add(ax + (bx - ax) * t + (bz - az) / L * 1.5 * s, az + (bz - az) * t - (bx - ax) / L * 1.5 * s) } } this.meshes.push(...g.build('path', this.s, this.path, false)) }
    if (p.includes('mast') && !this.made.mast) { this.made.mast = true; const x = -31, z = -33, y = this.T.surface(x, z); this.mast.position.set(x, y, z); const K = new Kit({ alu: M.alu, white: M.white, dark: M.dark, orange: M.orange, cell: M.cell }), g = K.g; g.alu.at(0, 2.6, 0).cyl(.045, 5.2, 12).end(); for (let i = 0; i < 3; i++) { const a = i / 3 * 6.283; g.alu.tube([[0, 1.5, 0], [Math.cos(a) * 1.0, .03, Math.sin(a) * 1.0]], .025, 7); g.dark.at(Math.cos(a) * 1.02, .02, Math.sin(a) * 1.02).cyl(.12, .04, 12).end() } g.white.at(0, 1.2, -.12).box(.36, .46, .2, .03).end(); g.cell.at(0, 2.1, -.24, -.7).plane(.7, .5).end(); g.white.at(0, 2.08, -.22, -.7).box(.72, .02, .52, .006).end(); for (let i = 0; i < 6; i++) g.white.at(.42, 3.6 + i * .06, 0).cyl(.14, .02, 16).end(); g.alu.tube([[0, 3.72, 0], [.42, 3.55, 0]], .018, 6); g.alu.tube([[-.7, 4.7, 0], [.0, 4.7, 0]], .018, 6); g.orange.at(-.7, 4.86, .12).box(.02, .2, .34, .005).end(); this.meshes.push(...K.build('mast', this.s, this.mast)); this.cup.position.y = 5.3; const C = new Geo().col(.12, .12, .13); for (let i = 0; i < 3; i++) { const a = i / 3 * 6.283; C.tube([[0, 0, 0], [Math.cos(a) * .3, 0, Math.sin(a) * .3]], .01, 6); C.at(Math.cos(a) * .33, 0, Math.sin(a) * .33, 0, -a, Math.PI / 2).lathe([[.07, 0], [.06, -.03], [.035, -.055], [0, -.065]], 14).end() } const m = C.mesh('cup', this.s, M.white, false); m.parent = this.cup; this.meshes.push(m) }
    if (p.includes('camp') && !this.made.camp && this.cave.ready) {
      // 洞口旁的充氣艙：岩頂擋住輻射，不用再蓋沙包
      this.made.camp = true; const c = this.cave.spot(27, -2.6), n = this.camp; n.parent = this.cave.root; n.position.copyFrom(c); const K = new Kit({ fabric: M.fabric, white: M.white, dark: M.dark, orange: M.orange, alu: M.alu, glow: this.glow }, { fabric: 1.4 }), g = K.g; g.dark.at(0, .06, 0).box(3.9, .14, 6.0, .04).end(); for (let i = 0; i < 6; i++) { const z = -2.4 + i * .96; g.fabric.at(0, 1.05, z, Math.PI / 2).torus(1.12, .60, 34, 14).end() } for (const z of [-2.95, 2.95]) g.white.at(0, 1.1, z).cylZ(1.5, .16, 40).end(); g.dark.at(0, 1.05, -3.05).box(.95, 1.6, .06, .03).end(); g.glow.at(0, 1.45, -3.09).cylZ(.17, .02, 22).end(); g.orange.at(0, 1.98, -3.05).box(.8, .06, .04, .01).end(); for (const x of [-1.2, 1.2]) g.glow.at(x, 1.9, -3.06).box(.2, .05, .04, .01).end()
      for (let i = 0; i < 17; i++) { const q = this.cave.spot(34 + i * 11, i % 2 ? 3.4 : -3.4).subtractInPlace(c); g.alu.at(q.x, q.y + .35, q.z).cyl(.03, .7, 8).end(); g.glow.at(q.x, q.y + .74, q.z).cyl(.055, .1, 12, .015).end() } for (const m of K.build('camp', this.s, n, false)) { m.parent = n; this.meshes.push(m) }
      const l: Lamp = { pos: c.add(new (c.constructor as any)(0, 2.2, -4.4)), color: new Color3(1, .82, .6), power: 7, range: 20, on: false }; this.lamps.push(l); G.lamps.push(l)
    }
    this.path.setEnabled(p.includes('path')); this.mast.setEnabled(p.includes('mast')); this.camp.setEnabled(p.includes('camp'))
  }
  update(dt: number, night: number) { const k = this.cave.on ? 1 : .15 + .85 * night; this.glow.emissiveColor.set(4.2 * k, 2.9 * k, 1.5 * k); this.cup.rotation.y += dt * (2 + (G.atmo?.storm ?? 0) * 14); for (const l of this.lamps) l.on = this.cave.on && this.camp.isEnabled(false) }
}
