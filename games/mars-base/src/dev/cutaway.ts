// 只在開發時用：把基地排成一列、居住艙切開，拍出電力頁用的剖面圖（熄燈、亮燈、還沒蓋溫室和塔）。正式版不會載入這個檔。
import { Plane } from '@babylonjs/core/Maths/math.plane'
import { Color3 } from '@babylonjs/core/Maths/math.color'
import { Vector3 } from '@babylonjs/core/Maths/math.vector'
import { TransformNode } from '@babylonjs/core/Meshes/transformNode'
import type { Mesh } from '@babylonjs/core/Meshes/mesh'
import type { Game } from '../game/game'
import { Geo, Kit, V3 } from '../geo'
import { M, stick } from '../mats'
import { ModView } from '../base/modules'
import { newSim } from '../base/sim'
import { G, Lamp, mat, MarsMat } from '../world/materials'

const V = (x: number, y: number, z: number) => new Vector3(x, y, z)
/** 每間的中心 x、放大倍數；網頁上的點按區照這個算 */
export const AT = { charge: -14.2, heat: -6.6, oxy: .45, green: 6.6, tower: 13.9 }, WIDE = 34, TALL = 16.2
export async function stage(g: any) {
  const G0 = g, w = (g as Game).w, s = w.scene, T = w.terrain, sim = newSim(); sim.planted = true; sim.grow = .93; sim.plantHealth = 1
  G0.unbatch(); G0.rebatch = () => {}; for (const v of G0.views.values()) v.root.setEnabled(false); G0.top(false); G0.rover.root.setEnabled(true); G0.cave.shaftWall.setEnabled(true); G0.friend = () => {}; G0.trail = () => {}; G0.ata.show(false); G0.wonder.clear(); w.rocks.restore(); for (let x = -20; x <= 20; x += 4) for (const z of [-26, -20, -14, -8, -3, 2, 7]) w.rocks.clear(x, z, 4.4)
  G0.hero.setVisible = () => { for (const m of G0.hero.meshes) m.setEnabled(false) }; G0.hero.setVisible(false); G0.hero.lampOn = false; G.lamps.length = 0
  const mk = (kind: any, x: number, yaw: number, k: number) => { const v = new ModView(s, T, { id: 90, kind, x, z: 0, yaw, linked: true, ok: true, dust: .12, built: 1 }, true) as any; v.root.position.y = T.height(x, 0); v.root.scaling.setAll(k); for (const m of v.meshes) m.castS = m.cast0; w.addCaster(v.meshes); return v }
  const hab = mk('hab', AT.heat, 0, 1.42), oxy = mk('oxy', AT.oxy, .12, 1.62), gh = mk('greenhouse', AT.green, Math.PI / 2 + .0001, 1.06), tw = mk('tower', AT.tower, .5, 1)
  // 居住艙：z < 0 的那半切掉
  const cutZ = -.35, plane = new Plane(0, 0, -1, cutZ); for (const m of hab.meshes as Mesh[]) { m.onBeforeRenderObservable.add(() => { s.clipPlane = plane }); m.onAfterRenderObservable.add(() => { s.clipPlane = null }) }
  const r = new TransformNode('room', s); r.parent = hab.root; const lampMat = mat(s, 'cutLamp', { color: [.5, .48, .42], rough: .4, dust: 0 }), coil = mat(s, 'cutCoil', { color: [.16, .05, .03], rough: .5, dust: 0 }), scr = mat(s, 'cutScr', { color: [.02, .03, .035], rough: .2, dust: 0 }), wall = mat(s, 'cutWall', { color: [.62, .60, .55], rough: .7, dust: .04 }), wood = mat(s, 'cutWood', { color: [.33, .19, .10], rough: .7, dust: .03 }), cloth = mat(s, 'cutCloth', { color: [.70, .22, .06], rough: .95, dust: .02 }), pil = mat(s, 'cutPil', { color: [.78, .76, .70], rough: .95, dust: .02 })
  const K = new Kit({ wall, white: M.white, alu: M.alu, dark: M.dark, orange: M.orange, foil: M.foil, lamp: lampMat, coil, scr, wood, cloth, pil, decal: M.decal }), q = K.g, prof: [number, number][] = [[2.30, 0], [2.36, .08], [2.36, 1.85], [2.30, 2.0], [2.09, 2.19], [1.47, 2.40], [.78, 2.47], [0, 2.49]], out: [number, number][] = [[2.25, 0], [2.42, .08], [2.42, 1.85], [2.36, 2.02], [2.14, 2.24], [1.5, 2.46], [.8, 2.54], [0, 2.56]]
  // 內牆：半個圓筒，面朝裡面；切面：一圈白框加橘線；地板
  { const p = new Geo(), N = 34; for (let i = 0; i < N; i++) for (let j = 0; j < prof.length - 1; j++) { const a0 = i / N * Math.PI, a1 = (i + 1) / N * Math.PI, f = (a: number, k: number): V3 => [Math.cos(a) * prof[k][0], 1.66 + prof[k][1], Math.sin(a) * prof[k][0] + cutZ * .5], A = f(a0, j), B = f(a1, j), C = f(a1, j + 1), D = f(a0, j + 1), am = (a0 + a1) / 2, n: V3 = j > 2 ? [-Math.cos(am) * .5, -.85, -Math.sin(am) * .5] : [-Math.cos(am), 0, -Math.sin(am)], b = p.p.length / 3; for (const v of [A, B, C, D]) { p.p.push(...v); p.n.push(...n); p.u.push(v[0] * .4, v[1] * .4); p.c.push(1, 1, 1, 1) } p.i.push(b, b + 1, b + 2, b, b + 2, b + 3) } const m = p.mesh('inner', s, wall, false); wall.backFaceCulling = false; m.parent = r; m.receiveShadows = false }
  for (const sg of [-1, 1]) for (let j = 0; j < prof.length - 1; j++) { const a = out[j], b = out[j + 1], x = (a[0] + b[0]) / 2 * sg, y = 1.66 + (a[1] + b[1]) / 2, l = Math.hypot(a[0] - b[0], a[1] - b[1]) + .05; q.white.at(x, y, cutZ / 1.42, 0, 0, Math.atan2(b[1] - a[1], (b[0] - a[0]) * sg)).box(l, .13, .10, .02).end(); q.orange.at(x * .985, y - (j > 2 ? .055 : 0), cutZ / 1.42 - .052, 0, 0, Math.atan2(b[1] - a[1], (b[0] - a[0]) * sg)).box(l, .028, .012, .004).end() }
  q.foil.at(0, 1.13, .7).box(4.62, .86, 1.7, .10).end(); for (let i = 0; i < 7; i++) q.alu.at(-2.1 + i * .7, 1.13, -.16).box(.035, .84, .03, .008).end(); q.alu.at(0, .69, -.14).box(4.66, .04, .04, .01).end()
  q.white.at(0, 1.62, .55).box(4.72, .16, 1.75, .03).end(); q.wood.at(0, 1.715, .75).box(4.5, .03, 2.0, .008).end(); q.orange.at(0, 1.62, cutZ / 1.42 - .04).box(4.7, .035, .02, .005).end()
  // 天花板燈條、管線
  for (const x of [-1.05, 1.05]) { q.lamp.at(x, 3.93, .45).box(1.1, .045, .16, .015).end(); q.alu.at(x, 3.97, .45).box(1.2, .05, .26, .012).end() } q.alu.tube([[-2.2, 3.35, 1.0], [-1, 3.62, 1.7], [1, 3.62, 1.7], [2.2, 3.35, 1.0]], .035, 8, 3)
  // 左邊：上下鋪
  for (const y of [2.02, 2.95]) { q.white.at(-1.62, y, .75).box(1.36, .09, .85, .03).end(); q.pil.at(-1.62, y + .09, .75).box(1.30, .11, .78, .05).end(); q.cloth.at(-1.42, y + .15, .74).box(.92, .09, .82, .04).end(); q.pil.at(-2.08, y + .19, .74).box(.30, .12, .52, .055).end() } for (const x of [-.95]) q.alu.tube([[x, 1.72, .34], [x, 3.5, .34]], .022, 8); for (let i = 0; i < 5; i++) q.alu.tube([[-.95, 1.98 + i * .24, .34], [-.95, 1.98 + i * .24, .72]], .014, 6); q.alu.tube([[-.95, 1.72, .72], [-.95, 3.2, .72]], .022, 8); q.lamp.at(-2.12, 2.62, .9).box(.16, .05, .06, .015).end()
  // 中間：暖爐和小圓桌
  q.dark.at(-.12, 1.98, 1.15).box(1.05, .52, .22, .04).end(); q.alu.at(-.12, 2.26, 1.15).box(1.12, .04, .3, .012).end(); for (let i = 0; i < 6; i++) q.coil.at(-.12, 1.80 + i * .075, 1.03).cylX(.021, .92, 10).end(); for (const x of [-.6, .36]) q.dark.at(x, 1.76, 1.12).box(.07, .1, .2, .02).end(); q.dark.at(-.12, 3.1, 1.7).box(.62, .42, .03, .02).end(); q.scr.at(-.12, 3.1, 1.68).box(.56, .36, .02, .01).end()
  q.white.at(.34, 2.36, .28).cyl(.42, .04, 30, .012).end(); q.alu.at(.34, 2.03, .28).cyl(.035, .64, 12).end(); q.dark.at(.34, 1.74, .28).cyl(.22, .03, 22).end(); q.orange.at(.24, 2.43, .22).cyl(.045, .10, 14).end(); q.white.at(.46, 2.42, .30).cyl(.055, .07, 14).end()
  // 右邊：工作台、螢幕、椅子、小盆栽
  q.white.at(1.66, 2.38, .95).box(1.16, .06, .62, .02).end(); for (const x of [1.14, 2.14]) q.alu.at(x, 2.05, .95).box(.05, .64, .5, .012).end(); for (const [x, a] of [[1.42, .10], [1.95, -.18]]) { q.dark.at(x, 2.74, 1.1, 0, a).box(.50, .34, .03, .015).end(); q.scr.at(x, 2.74, 1.08, 0, a).box(.45, .29, .012, .006).end(); q.alu.at(x, 2.50, 1.1).cyl(.02, .2, 8).end() } q.dark.at(1.55, 2.42, .78).box(.4, .02, .14, .006).end()
  q.dark.at(1.30, 2.08, .22).box(.42, .07, .42, .03).end(); q.cloth.at(1.30, 2.13, .22).box(.38, .05, .38, .02).end(); q.dark.at(1.09, 2.42, .22, 0, 0, .12).box(.06, .56, .38, .03).end(); q.alu.at(1.30, 1.88, .22).cyl(.03, .36, 10).end(); q.dark.at(1.30, 1.74, .22).cyl(.2, .03, 18).end()
  stick(q.decal, 'badge', .92, 3.3, 1.62, 0, 0, .34); const room = K.build('room', s, r); w.addCaster(room)
  // 燈：每一間自己的
  const L = (o: any, p: V3, c: V3, range: number): Lamp => { o.root.computeWorldMatrix(true); const l = { pos: Vector3.TransformCoordinates(V(...p), o.root.getWorldMatrix()), color: new Color3(...c), power: 0, range, on: true }; G.lamps.push(l); return l }
  const set = {
    heat: [[L(hab, [-1.0, 3.6, -.1], [1, .74, .44], 7), 2.5], [L(hab, [1.1, 3.5, .1], [1, .78, .50], 7), 2.1], [L(hab, [-.12, 2.1, .55], [1, .34, .10], 4.5), 3.4]] as [Lamp, number][],
    oxy: [[L(oxy, [0, 1.5, -1.5], [.55, 1, .82], 6), 4.2]] as [Lamp, number][], green: [[L(gh, [1.9, 2.0, -1.6], [1, .80, .50], 8), 4.4], [L(gh, [1.9, 2.0, 1.8], [.80, 1, .55], 8), 4.4]] as [Lamp, number][], tower: [[L(tw, [.6, 2.1, -1.6], [1, .72, .42], 8), 4], [L(tw, [0, 8.4, -1.4], [1, .30, .18], 8), 3]] as [Lamp, number][],
  }
  const rv = G0.rover, p0 = V(AT.charge, T.surface(AT.charge, 0) + .9, 0); rv.teleport(p0, Math.PI / 2 - .12); const fill: Lamp = { pos: V(0, 13, -24), color: new Color3(.50, .60, .82), power: 6.5, range: 62, on: true }, ch: Lamp = { pos: p0.add(V(-.6, 2.4, -2.6)), color: new Color3(.45, .8, 1), power: 0, range: 8, on: true }; void fill; G.lamps.push(ch)
  const show = (mode: 'none' | 'dark' | 'litL' | 'litR') => {
    const on = mode[0] === 'l' ? 1 : 0, left = mode === 'litL'; for (const v of [gh, tw]) v.root.setEnabled(mode !== 'none'); for (const v of [hab, oxy, gh, tw]) { v.lit = on; v.update(0, .05, sim, !!on, 1, 0, null); for (const l of v.lamps) l.power = 0 } if (tw.beacon) tw.beacon.emissiveColor.set(on * 7, on * .5, on * .25)
    G.lamps = G.lamps.filter(l => Object.values(set).flat().some(x => x[0] === l) || l === ch || l === rv.lampL); for (const k of Object.values(set).flat()) k[0].power = k[1] * on; for (const [n, l] of Object.entries(set)) if (on && left !== (n === 'heat')) for (const k of l) k[0].power = 0; ch.power = left ? 5.5 * on : 0; rv.lights = !!on; rv.battery = 5
    lampMat.emissiveColor.set(2.6 * on, 1.95 * on, 1.2 * on); coil.emissiveColor.set(5.2 * on, 1.15 * on, .16 * on); scr.emissiveColor.set(.05 * on, .30 * on, .38 * on); void (null as unknown as MarsMat)
  }
  G0.camera = () => { const c = w.cam, y = T.height(0, 0); c.position.set(0, y + 3.0, -76); c.rotation.set(-Math.atan2(5.7 - 3.0, 76), 0, 0); c.fov = 2 * Math.atan(TALL / 2 / 76) }; G0.camL.set(0, T.height(0, 0) + 4, 0); G0.camP.set(0, 4, -20)
  G0.gov.auto = false; w.setQuality(2); w.scale = 1; w.apply?.(); show('dark'); return { show, hour: (h: number) => { w.atmo.hour = h; w.atmo.storm = w.atmo.stormTarget = .12; w.atmo.update(0, V(0, 0, 0)); w.atmo.flushEnv() } }
}
