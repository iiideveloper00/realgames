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
/** 天文台、廣場、發射場的位置 */
export const OBS: [number, number] = [-10, -45], PLAZA: [number, number] = [-34, -40], PORT: [number, number] = [-70, -72]
export class Extras {
  root: TransformNode; meshes: Mesh[] = []; readonly glow: MarsMat; private camp: TransformNode; private cup: TransformNode; private lamps: Lamp[] = []; private path: TransformNode; private mast: TransformNode; private made = { path: false, mast: false, camp: false }; private town: Record<string, TransformNode> = {}; private eye: TransformNode | null = null; private cloth: Mesh | null = null; private t = 0; private near: Lamp[] = []
  constructor(private s: Scene, private T: Terrain, private cave: Cave) { this.root = new TransformNode('extras', s); this.path = new TransformNode('path', s); this.mast = new TransformNode('mast', s); this.path.parent = this.mast.parent = this.root; this.camp = new TransformNode('camp', s); this.cup = new TransformNode('cup', s); this.cup.parent = this.mast; this.glow = mat(s, 'pathGlow', { color: [.5, .45, .4], rough: .4, dust: 0 }) }
  show(p: string[]) {
    if (p.includes('path') && !this.made.path) { this.made.path = true; const g = new Kit({ alu: M.alu, glow: this.glow }), add = (x: number, z: number) => { const y = this.T.surface(x, z); g.g.alu.at(x, y + .3, z).lathe([[.028, -.31], [.028, .31]], 6).end(); g.g.glow.at(x, y + .64, z).lathe([[.05, -.045], [.05, .03], [.035, .045], [0, .045]], 7).end() }; const pts: [number, number][] = [[0, -8], [-10, -13], [-24, -17], [PAD[0] + 8, PAD[1] + 2]]; for (let i = 1; i < pts.length; i++) { const [ax, az] = pts[i - 1], [bx, bz] = pts[i], L = Math.hypot(bx - ax, bz - az), n = Math.max(2, Math.round(L / 4)); for (let k = 0; k < n; k++) for (const s of [-1, 1]) { const t = (k + .5) / n; add(ax + (bx - ax) * t + (bz - az) / L * 1.5 * s, az + (bz - az) * t - (bx - ax) / L * 1.5 * s) } } this.meshes.push(...g.build('path', this.s, this.path, false)) }
    if (p.includes('mast') && !this.made.mast) { this.made.mast = true; const x = -31, z = -33, y = this.T.surface(x, z); this.mast.position.set(x, y, z); const K = new Kit({ alu: M.alu, white: M.white, dark: M.dark, orange: M.orange, cell: M.cell }), g = K.g; g.alu.at(0, 2.6, 0).cyl(.045, 5.2, 12).end(); for (let i = 0; i < 3; i++) { const a = i / 3 * 6.283; g.alu.tube([[0, 1.5, 0], [Math.cos(a) * 1.0, .03, Math.sin(a) * 1.0]], .025, 7); g.dark.at(Math.cos(a) * 1.02, .02, Math.sin(a) * 1.02).cyl(.12, .04, 12).end() } g.white.at(0, 1.2, -.12).box(.36, .46, .2, .03).end(); g.cell.at(0, 2.1, -.24, -.7).plane(.7, .5).end(); g.white.at(0, 2.08, -.22, -.7).box(.72, .02, .52, .006).end(); for (let i = 0; i < 6; i++) g.white.at(.42, 3.6 + i * .06, 0).cyl(.14, .02, 16).end(); g.alu.tube([[0, 3.72, 0], [.42, 3.55, 0]], .018, 6); g.alu.tube([[-.7, 4.7, 0], [.0, 4.7, 0]], .018, 6); g.orange.at(-.7, 4.86, .12).box(.02, .2, .34, .005).end(); this.meshes.push(...K.build('mast', this.s, this.mast)); this.cup.position.y = 5.3; const C = new Geo().col(.12, .12, .13); for (let i = 0; i < 3; i++) { const a = i / 3 * 6.283; C.tube([[0, 0, 0], [Math.cos(a) * .3, 0, Math.sin(a) * .3]], .01, 6); C.at(Math.cos(a) * .33, 0, Math.sin(a) * .33, 0, -a, Math.PI / 2).lathe([[.07, 0], [.06, -.03], [.035, -.055], [0, -.065]], 14).end() } const m = C.mesh('cup', this.s, M.white, false); m.parent = this.cup; this.meshes.push(m) }
    if (p.includes('camp') && !this.made.camp && this.cave.ready) {
      // 洞口旁的充氣艙：岩頂擋住輻射，不用再蓋沙包
      this.made.camp = true; const c = this.cave.spot(27, -2.6), n = this.camp; n.parent = this.cave.root; n.position.copyFrom(c); const K = new Kit({ fabric: M.fabric, white: M.white, dark: M.dark, orange: M.orange, alu: M.alu, glow: this.glow }, { fabric: 1.4 }), g = K.g; g.dark.at(0, .06, 0).box(3.9, .14, 6.0, .04).end(); for (let i = 0; i < 6; i++) { const z = -2.4 + i * .96; g.fabric.at(0, 1.05, z, Math.PI / 2).torus(1.12, .60, 34, 14).end() } for (const z of [-2.95, 2.95]) g.white.at(0, 1.1, z).cylZ(1.5, .16, 40).end(); g.dark.at(0, 1.05, -3.05).box(.95, 1.6, .06, .03).end(); g.glow.at(0, 1.45, -3.09).cylZ(.17, .02, 22).end(); g.orange.at(0, 1.98, -3.05).box(.8, .06, .04, .01).end(); for (const x of [-1.2, 1.2]) g.glow.at(x, 1.9, -3.06).box(.2, .05, .04, .01).end()
      for (let i = 0; i < 17; i++) { const q = this.cave.spot(34 + i * 11, i % 2 ? 3.4 : -3.4).subtractInPlace(c); g.alu.at(q.x, q.y + .35, q.z).cyl(.03, .7, 8).end(); g.glow.at(q.x, q.y + .74, q.z).cyl(.055, .1, 12, .015).end() } for (const m of K.build('camp', this.s, n, false)) { m.parent = n; this.meshes.push(m) }
      const l: Lamp = { pos: c.add(new (c.constructor as any)(0, 2.2, -4.4)), color: new Color3(1, .82, .6), power: 7, range: 20, on: false }; this.lamps.push(l); G.lamps.push(l)
    }
    for (const k of ['avenue', 'obs', 'plaza']) { if (p.includes(k) && !this.town[k]) Geo.low(() => this.grow(k), .55); this.town[k]?.setEnabled(p.includes(k)) }
    this.path.setEnabled(p.includes('path')); this.mast.setEnabled(p.includes('mast')); this.camp.setEnabled(p.includes('camp'))
  }
  /** 第三階段的三項：發射場大道、天文台、小鎮廣場。都在基地外圍，不會跟玩家自己蓋的東西打架 */
  private grow(id: string) {
    const s = this.s, T = this.T, r = this.town[id] = new TransformNode(id, s); r.parent = this.root; const lamp = (x: number, y: number, z: number, p: number, range: number) => { const l: Lamp = { pos: new (this.root.position.constructor as any)(x, y, z), color: new Color3(1, .78, .5), power: 0, range, on: true }; (l as any).p0 = p; this.near.push(l); G.lamps.push(l) }
    if (id === 'avenue') {   // 兩排弧形路燈，從廣場一路亮到發射場
      const K = new Kit({ white: M.white, alu: M.alu, dark: M.dark, glow: this.glow }), g = K.g, ax = PLAZA[0] - 5, az = PLAZA[1] - 5, bx = PORT[0] + 9, bz = PORT[1] + 9, L = Math.hypot(bx - ax, bz - az), fx = (bx - ax) / L, fz = (bz - az) / L, n = 6
      for (let i = 0; i <= n; i++) for (const q of [-1, 1]) { const x = ax + (bx - ax) * i / n - fz * q * 2.9, z = az + (bz - az) * i / n + fx * q * 2.9, y = T.surface(x, z), dx = fz * q, dz = -fx * q; g.dark.at(x, y + .06, z).cyl(.17, .16, 14, .02).end(); g.white.tube([[x, y + .1, z], [x, y + 2.3, z], [x + dx * .22, y + 2.75, z + dz * .22], [x + dx * .8, y + 2.95, z + dz * .8]], .035, 8, 2); g.glow.at(x + dx * .86, y + 2.90, z + dz * .86, 0, Math.atan2(dx, dz)).slab(.16, .05, .42).end(); g.dark.at(x + dx * .86, y + 2.945, z + dz * .86, 0, Math.atan2(dx, dz)).slab(.20, .05, .48).end() }
      for (let i = 0; i < 26; i++) { const u = (i + .5) / 26, x = ax + (bx - ax) * u, z = az + (bz - az) * u; g.dark.at(x, T.surface(x, z) + .02, z, 0, Math.atan2(fx, fz)).slab(2.9, .07, L / 26 * .9).end() } this.meshes.push(...K.build('avenue', s, r)); lamp((ax + bx) / 2, T.surface((ax + bx) / 2, (az + bz) / 2) + 2.7, (az + bz) / 2, 9, 22)
    }
    if (id === 'obs') {   // 圓頂開一道縫，望遠鏡慢慢跟著天轉
      const [x, z] = OBS, y = T.surface(x, z), K = new Kit({ hull: M.hull, white: M.white, alu: M.alu, dark: M.dark, orange: M.orange, glow: this.glow, decal: M.decal }, { hull: .5 }), g = K.g; r.position.set(x, y, z); g.dark.at(0, .1, 0).cyl(3.3, .3, 44, .04).end(); g.hull.at(0, 0, 0).lathe([[2.75, .2], [2.75, 2.2], [2.82, 2.24], [2.82, 2.36]], 48, Math.PI * 2, .4).end(); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; g.alu.at(Math.cos(a) * 2.77, 1.2, Math.sin(a) * 2.77, 0, -a).box(.05, 1.96, .09, .012).end() } g.orange.at(0, .52, 0).torus(2.775, .035, 56, 6).end(); K.at(0, 0, 0, 0, .55); g.dark.at(0, 1.12, 2.76).box(1.06, 1.86, .14, .06).end(); g.white.at(0, 1.10, 2.84).box(.86, 1.66, .08, .05).end(); g.glow.at(0, 2.12, 2.90).box(.5, .06, .06, .02).end(); K.end(); this.meshes.push(...K.build('obs', s, r))
      const e = this.eye = new TransformNode('obsD', s); e.parent = r; e.position.y = 2.36; const D = new Kit({ hull: M.hull, white: M.white, alu: M.alu, dark: M.dark, orange: M.orange }, { hull: .5 }), d = D.g, dome = (R: number, a0: number, a1: number) => { const v: [number, number][] = []; for (let i = 0; i <= 12; i++) { const q = i / 12 * Math.PI / 2; v.push([Math.cos(q) * R, Math.sin(q) * R]) } d.hull.at(0, 0, 0, 0, a0).lathe(v, 40, a1 - a0, .3).end() }; dome(2.8, .23, Math.PI * 2 - .23); d.dark.at(0, 0, 0).lathe([[2.70, 0], [2.0, 1.88], [.6, 2.63], [0, 2.7]], 30).end()
      for (const q of [-1, 1]) for (let i = 0; i < 9; i++) { const a = i / 9 * 1.5; d.alu.at(Math.cos(a) * 2.80, Math.sin(a) * 2.80, q * .64 * (1 - .15 * i / 9), 0, 0, a).box(.09, .52, .07, .012).end() } d.white.at(1.55, 1.42, 0, 0, 0, -.86).cyl(.36, 2.9, 30, .03).end(); d.dark.at(2.66, 2.38, 0, 0, 0, -.86).cyl(.33, .05, 28).end(); d.orange.at(2.40, 2.15, 0, 0, 0, -.86).cyl(.375, .12, 30, .02).end(); const dm = D.build('obsD', s, e); for (const m of dm) (m as any).moves = true; this.meshes.push(...dm); lamp(x + 2.2, y + 2.3, z + 4.2, 6, 12)
    }
    if (id === 'plaza') {   // 六角磚廣場、旗杆、長椅、一圈小燈
      const [x, z] = PLAZA, y = T.surface(x, z), K = new Kit({ dark: M.dark, white: M.white, alu: M.alu, orange: M.orange, glow: this.glow, teal: M.teal }), g = K.g, R = .62; r.position.set(x, y, z); for (let q = -6; q <= 6; q++) for (let k = -6; k <= 6; k++) { const X = R * 1.732 * (q + k / 2), Z = R * 1.5 * k, d = Math.hypot(X, Z); if (d > 6) continue; (d > 4.9 ? g.orange : (q - k) % 3 ? g.dark : g.alu).at(X, T.surface(x + X, z + Z) - y + .02, Z, 0, Math.PI / 6).lathe([[R * .96, -.04], [R * .96, .03], [R * .93, .04], [0, .04]], 6).end() }
      for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283, X = Math.cos(a) * 6.3, Z = Math.sin(a) * 6.3, h = T.surface(x + X, z + Z) - y; g.alu.at(X, h + .3, Z).cyl(.03, .6, 9).end(); g.glow.at(X, h + .64, Z).cyl(.07, .10, 8, .02).end() } for (const a of [.5, 1.7, 2.9]) { K.at(Math.sin(a) * 4.0, 0, Math.cos(a) * 4.0, 0, a); g.white.at(0, .44, 0).box(1.7, .07, .46, .025).end(); for (const q of [-.6, .6]) g.dark.at(q, .2, 0).box(.09, .42, .36, .015).end(); K.end() }
      g.alu.at(0, 3.0, 0).cyl(.05, 6, 14).end(); g.orange.at(0, 6.05, 0).sphere(.10, 14).end(); g.white.at(0, .22, 0).cyl(.62, .40, 28, .05).end(); this.meshes.push(...K.build('plaza', s, r)); const F = new Geo(); F.grid(18, 8, (i, j) => { const u = i / 18, v = j / 8, w = Math.sin(u * 7) * .10 * u; return F.v(new (this.root.position.constructor as any)(.06 + u * 1.9, 5.85 - v * 1.15, w), new (this.root.position.constructor as any)(-Math.cos(u * 7) * .6, 0, 1).normalize(), u, v) }); const fm = mat(s, 'flag', { color: [.62, .17, .04], rough: .8, dust: .05 }); fm.backFaceCulling = false; fm.twoSidedLighting = true; this.cloth = F.mesh('flag', s, fm); this.cloth.parent = r; this.meshes.push(this.cloth); lamp(x, y + 3, z, 9, 18)
    }
  }
  update(dt: number, night: number) {
    this.t += dt
    if (this.eye?.isEnabled()) this.eye.rotation.y += dt * .02
    if (this.cloth?.isEnabled()) this.cloth.rotation.y = .25 + Math.sin(this.t * .7) * .18 + Math.sin(this.t * 2.3) * .05
    if (this.cup.isEnabled()) this.cup.rotation.y += dt * (2 + (G.atmo?.storm ?? 0) * 14)
    const near = this.cave.on || !this.root.isEnabled(false) ? 0 : Math.max(0, night - .1)
    for (const l of this.near) { const p = (l as any).p0 * near; if (l.power !== p) l.power = p }
    const k = this.cave.on ? 1 : .15 + .85 * night
    if (this.glow.emissiveColor.r !== 4.2 * k) this.glow.emissiveColor.set(4.2 * k, 2.9 * k, 1.5 * k)
    const camp = this.cave.on && this.camp.isEnabled(false)
    for (const l of this.lamps) if (l.on !== camp) l.on = camp
  }
}
