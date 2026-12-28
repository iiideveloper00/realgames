// 基地模組的外觀：居住艙（登陸艙）、太陽能陣列、製氧機、電池、溫室、通訊塔、電纜、植物。
import { Scene } from '@babylonjs/core/scene'
import { TransformNode } from '@babylonjs/core/Meshes/transformNode'
import { Mesh } from '@babylonjs/core/Meshes/mesh'
import { VertexData } from '@babylonjs/core/Meshes/mesh.vertexData'
import { Matrix, Quaternion, Vector3 } from '@babylonjs/core/Maths/math.vector'
import { Color3 } from '@babylonjs/core/Maths/math.color'
import { PhysicsBody } from '@babylonjs/core/Physics/v2/physicsBody'
import { type PhysicsShape, PhysicsShapeBox, PhysicsShapeContainer, PhysicsShapeCylinder } from '@babylonjs/core/Physics/v2/physicsShape'
import { PhysicsMotionType } from '@babylonjs/core/Physics/v2/IPhysicsEnginePlugin'
import '@babylonjs/core/Meshes/thinInstanceMesh'
import { DynamicTexture } from '@babylonjs/core/Materials/Textures/dynamicTexture'
import { Geo, Kit, rngOf, V3 } from '../geo'
import { M, stick, wrapOn } from '../mats'
import { G, Lamp, mat, MarsMat, tex, veil } from '../world/materials'
import type { Terrain } from '../world/terrain'
import type { Mod, ModKind, Sim } from './sim'

export const INFO: Record<ModKind, { name: string; r: number; slope: number; port: V3; desc: string }> = {
  hab: { name: '居住艙', r: 3.4, slope: .3, port: [2.55, .5, -1.3], desc: '' },
  solar: { name: '太陽能板', r: 2.9, slope: .30, port: [0, .4, .35], desc: '清灰能多發電' },
  oxy: { name: '製氧機', r: 1.6, slope: .2, port: [-1.05, .45, .3], desc: '通電製氧' },
  battery: { name: '電池櫃', r: 1.2, slope: .22, port: [-.55, .3, .2], desc: '白天蓄電' },
  greenhouse: { name: '溫室', r: 5.0, slope: .13, port: [2.45, .4, -3.2], desc: '保溫、補光' },
  shop: { name: '工坊車庫', r: 4.4, slope: .15, port: [3.3, .45, -2.2], desc: '改裝六輪車' },
  dome: { name: '觀景圓頂', r: 3.7, slope: .15, port: [3.0, .4, .8], desc: '坐下來看火星' },
  tower: { name: '通訊塔', r: 1.8, slope: .25, port: [.75, .5, .2], desc: '聯絡地球' },
}
/** 五種作物：葉片大小、傾斜、莖高、果實。長相差很多，遠遠就看得出種了什麼 */
export interface Crop { n: string; d: string; leaf: number; n0: number; s: number; tilt: number; h: number; tint: [number, number, number]; fr?: { c: [number, number, number]; r: number; n: number; y: number; sq: number; c2?: [number, number, number] } }
export const CROPS: Crop[] = [
  { n: '萵苣', d: '發芽最快', leaf: 0, n0: 13, s: .26, tilt: .35, h: 0, tint: [1.15, 1.2, 1.05] },
  { n: '番茄', d: '補光夠久才會變紅', leaf: 1, n0: 11, s: .33, tilt: .55, h: .46, tint: [1.15, 1.2, 1.05], fr: { c: [.72, .055, .02], r: .043, n: 5, y: .34, sq: .9 } },
  { n: '馬鈴薯', d: '最能填飽肚子', leaf: 1, n0: 14, s: .30, tilt: .75, h: .24, tint: [.95, 1.05, .8], fr: { c: [.82, .80, .74], r: .026, n: 6, y: .34, sq: .35, c2: [.85, .55, .06] } },
  { n: '草莓', d: '看了心情好', leaf: 1, n0: 12, s: .22, tilt: .95, h: .05, tint: [1.0, 1.25, .9], fr: { c: [.80, .035, .03], r: .030, n: 7, y: .07, sq: 1.25 } },
  { n: '向日葵', d: '跟著光轉', leaf: 1, n0: 8, s: .34, tilt: .65, h: .86, tint: [1.1, 1.15, .85], fr: { c: [.95, .55, .03], r: .125, n: 1, y: .98, sq: .22, c2: [.12, .055, .02] } },
]
/** 製氧機面板：壓力表刻度與小螢幕，近看時才有東西可讀 */
const faces = new WeakMap<Scene, DynamicTexture>()
function faceTexture(s: Scene) {
  const ready = faces.get(s); if (ready) return ready
  const t = new DynamicTexture('oxyFace', { width: 512, height: 256 }, s, true), c = t.getContext() as CanvasRenderingContext2D, F = '"Noto Sans TC","Microsoft JhengHei",sans-serif', at = (v: number) => -Math.PI / 2 - (2.1 - v * 4.2)
  c.fillStyle = '#e9e5da'; c.fillRect(0, 0, 256, 256); const arc = (a: number, b: number, col: string) => { c.strokeStyle = col; c.lineWidth = 15; c.beginPath(); c.arc(128, 128, 98, at(a), at(b)); c.stroke() }; arc(.44, .80, '#4b9a63'); arc(.90, 1, '#c23b22')
  c.strokeStyle = c.fillStyle = '#23272b'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = `700 23px ${F}`
  for (let i = 0; i <= 20; i++) { const a = at(i / 20), big = i % 5 === 0, x = Math.cos(a), y = Math.sin(a), r = big ? 82 : 94; c.lineWidth = big ? 5 : 2.5; c.beginPath(); c.moveTo(128 + x * r, 128 + y * r); c.lineTo(128 + x * 106, 128 + y * 106); c.stroke(); if (big) c.fillText(String(i / 5 * 2), 128 + x * 64, 128 + y * 64) }
  c.font = `700 21px ${F}`; c.fillText('氧氣壓力', 128, 196); c.beginPath(); c.arc(128, 128, 9, 0, 7); c.fill()
  c.fillStyle = '#04161d'; c.fillRect(256, 0, 256, 256); c.fillStyle = '#7fe6ff'; c.textAlign = 'left'; c.font = `700 26px ${F}`; c.fillText('電解製氧', 272, 26); c.font = '600 28px Arial'; c.fillText('2H₂O → 2H₂ + O₂', 270, 68); c.strokeStyle = '#2f8ba3'; c.lineWidth = 2; c.strokeRect(272, 96, 224, 24); c.fillStyle = '#58d6a0'; for (let i = 0; i < 9; i++) c.fillRect(277 + i * 24, 101, 19, 14)
  t.update(); t.anisotropicFilteringLevel = 8; faces.set(s, t); return t
}
function oxyFace(s: Scene, root: TransformNode, own: MarsMat[]) {
  const t = faceTexture(s)
  const make = (n: string, P: number[], U: number[], m: MarsMat, x: number, y: number, z: number) => { const o = new Mesh(n, s), d = new VertexData(), k = P.length / 3; d.positions = P; d.uvs = U; d.normals = P.map((_, i) => i % 3 === 2 ? -1 : 0); d.indices = Array.from({ length: k - 2 }, (_, i) => [0, i + 1, i + 2]).flat(); d.applyToMesh(o); m.backFaceCulling = false; o.material = m; o.parent = root; o.position.set(x, y, z); own.push(m); return o }
  const P: number[] = [], U: number[] = []; for (let i = 0; i < 40; i++) { const a = i / 40 * Math.PI * 2, x = Math.cos(a), y = Math.sin(a); P.push(x * .112, y * .112, 0); U.push(.25 + x * .235, .5 + y * .47) }
  const scr = mat(s, 'oxyScr', { color: [.02, .03, .04], rough: .2, dust: 0 }); scr.emissiveTexture = t; scr.emissiveColor = new Color3(1.1, 1.1, 1.1)
  return [make('dial', P, U, mat(s, 'oxyDial', { tex: t, rough: .35, dust: .1 }), -.55, 1.08, -.6405), make('scr', [-.17, -.09, 0, .17, -.09, 0, .17, .09, 0, -.17, .09, 0], [.5, .48, 1, .48, 1, 1, .5, 1], scr, .52, .98, -.3925)]
}
const LAMP_POWER: Record<ModKind, number> = { hab: 2.6, solar: 0, oxy: .7, battery: .35, greenhouse: 2.5, tower: .3, shop: 1.7, dome: 1.3 }
const NEAR = new Set(['dial', 'scr', 'needle', 'valve'])
export class ModView {
  root: TransformNode; meshes: Mesh[] = []; lamps: Lamp[] = []; body: PhysicsBody | null = null; spin: TransformNode | null = null; wings: TransformNode[] = []; plants: Plants | null = null; own: MarsMat[] = []; doors: Mesh[] = []; door = 0; valve: TransformNode | null = null; needle: TransformNode | null = null; panelMat: MarsMat | null = null; lit = 0; deploy = 1; beacon: MarsMat | null = null; glow: MarsMat[] = []
  constructor(private s: Scene, private T: Terrain, public m: Mod, ghost = false) {
    this.root = new TransformNode('mod_' + m.kind, s); this.place(m.x, m.z, m.yaw); Geo.low(() => (this as any)[m.kind]()); if (ghost) for (const o of this.meshes as any[]) { o.cast0 = o.castS; o.castS = false }
    if (!ghost) this.collide()
  }
  /** 還在挑位置時：溫室自己先亮燈，天黑也看得到蓋在哪 */
  preview(night: number) { const k = this.m.kind === 'greenhouse' ? .3 + .7 * night : 0; for (const g of this.glow) { const b = (g as any).base as V3; g.emissiveColor.set(b[0] * k, b[1] * k, b[2] * k) } for (const l of this.lamps as (Lamp & { at: V3 })[]) { l.pos.copyFrom(this.world(...l.at)); l.power = k * 2.6 } }
  /** 預覽放下去就變成真的，不必再做一次模型 */
  settle(m: Mod) { this.m = m; this.place(m.x, m.z, m.yaw); for (const o of this.meshes as any[]) { veil(o, false); o.castS = o.cast0 } for (const l of this.lamps as (Lamp & { at: V3 })[]) l.pos.copyFrom(this.world(...l.at)); this.collide(); return this }
  place(x: number, z: number, yaw: number) { this.doorPos = this.portPos = null; this.root.position.set(x, this.T.height(x, z), z); this.root.rotation.y = yaw }
  private portPos: Vector3 | null = null
  port() { return (this.portPos ??= this.world(...INFO[this.m.kind].port)).clone() }
  world(x: number, y: number, z: number) { this.root.computeWorldMatrix(true); return Vector3.TransformCoordinates(new Vector3(x, y, z), this.root.getWorldMatrix()) }
  private lamp(p: V3, c: V3, range: number) { const l: Lamp & { at?: V3 } = { at: p, pos: this.world(...p), color: new Color3(...c), power: 0, range, on: true }; this.lamps.push(l); G.lamps.push(l); return l }
  private clone(k: MarsMat, n: string) { const o = mat(this.s, n, { color: [k.albedoColor.r, k.albedoColor.g, k.albedoColor.b], tex: k.albedoTexture ?? undefined, rough: k.roughness!, metal: k.metallic!, dust: k.mars.dust }); this.own.push(o); return o }
  private kit(lamp?: MarsMat) { return new Kit({ hull: M.hull, white: M.white, alu: M.alu, dark: M.dark, foil: M.foil, cell: M.cell, orange: M.orange, fabric: M.fabric, screen: M.screen, glow: lamp ?? M.lampW, decal: M.decal }, { hull: .36, foil: 1.1, fabric: 1.4 }) }
  private glowMat(n: string, c: V3) { const m = mat(this.s, n, { color: [.5, .5, .48], rough: .4, dust: 0 }); (m as any).base = c; this.own.push(m); this.glow.push(m); return m }

  private hab() {
    const L = this.glowMat('habGlow', [2.6, 1.75, .95]), K = this.kit(L), g = K.g
    // 下段：推進艙，金箔包覆、四隻降落腳與噴嘴
    g.foil.at(0, 1.15, 0).lathe([[0, -.42], [2.15, -.42], [2.35, -.2], [2.35, .42], [2.2, .5]], 32).end(); g.dark.at(0, .70, 0).lathe([[.22, .1], [.30, -.02], [.44, -.2], [.60, -.42], [.62, -.42], [.46, -.18], [.32, .04], [.26, .14]], 28).end()
    for (let i = 0; i < 4; i++) {
      const a = i * Math.PI / 2 + Math.PI / 4; K.at(0, 0, 0, 0, a)
      g.alu.tube([[2.1, 1.35, 0], [3.25, .16, 0]], .075, 10); g.alu.tube([[2.0, .85, -.75], [3.0, .42, -.03]], .04, 8); g.alu.tube([[2.0, .85, .75], [3.0, .42, .03]], .04, 8); g.dark.at(2.72, .73, 0, 0, 0, .80).cyl(.10, .5, 14).end()
      g.alu.at(3.28, .07, 0).lathe([[0, 0], [.42, .0], [.46, .05], [.40, .075], [.14, .12], [0, .13]], 24).end(); K.end()
    }
    // 居住段：白色艙體、上緣圓肩、防輻射水袋腰帶
    g.hull.at(0, 1.66, 0).lathe([[2.25, 0], [2.42, .08], [2.42, 1.85], [2.36, 2.02], [2.14, 2.24], [1.5, 2.46], [.8, 2.54], [0, 2.56]], 48, Math.PI * 2, .35).end()
    for (const y of [1.80, 3.42]) g.alu.at(0, y, 0).torus(2.435, .032, 48, 6).end(); g.orange.at(0, 3.28, 0).lathe([[2.428, 0], [2.432, .02], [2.432, .09], [2.428, .11]], 48).end()
    for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283 + .2; if (Math.abs(((a + 6.283) % 6.283) - 4.712) < .55) continue; g.fabric.at(Math.cos(a) * 2.47, 2.12, Math.sin(a) * 2.47, 0, -a, 0).box(.13, .42, 1.06, .06).end() }
    // 舷窗（面朝 ±x、+z）
    for (const a of [0, .72, 2.42, Math.PI, 1.57]) { K.at(0, 2.86, 0, 0, -a); g.dark.at(2.44, 0, 0, 0, 0, -Math.PI / 2).lathe([[.20, 0], [.31, 0], [.33, .03], [.31, .06], [.23, .06], [.21, .02]], 28).end(); g.glow.at(2.447, 0, 0, 0, 0, -Math.PI / 2).lathe([[.22, 0], [0, .012]], 24).end(); K.end() }
    // 氣閘（朝南 -z，正對平原）：門框、門、平台與斜坡
    g.white.at(0, 2.42, -2.52).box(1.55, 1.75, .85, .12).end(); g.dark.at(0, 2.38, -2.955).box(1.12, 1.5, .04, .015).end(); g.hull.at(0, 2.38, -2.975).box(.96, 1.36, .05, .10).end(); g.glow.at(0, 2.76, -3.004).cylZ(.13, .012, 20).end(); g.dark.at(0, 2.76, -3.0, Math.PI / 2).torus(.15, .02, 22, 6).end(); g.alu.at(.30, 2.34, -3.02, Math.PI / 2).torus(.085, .012, 18, 6).end(); g.orange.at(0, 3.17, -2.965).box(.9, .05, .02, .006).end()
    g.glow.at(-.55, 3.22, -2.98).box(.22, .05, .06, .015).end(); g.glow.at(.55, 3.22, -2.98).box(.22, .05, .06, .015).end()
    g.alu.at(0, 1.50, -3.30).box(1.6, .05, .9, .015).end(); for (const x of [-.78, .78]) { g.alu.tube([[x, 1.5, -2.95], [x, 2.35, -2.95], [x, 2.35, -3.72], [x, 1.52, -3.74], [x, 1.22, -4.3], [x, .1, -6.2]], .02, 7); g.alu.tube([[x, 2.35, -3.72], [x, .95, -6.2], [x, .1, -6.2]], .02, 7) }
    const ang = Math.atan2(1.43, 2.55); g.alu.at(0, .77, -5.0, -ang).box(1.5, .05, 2.93, .012).end(); for (let i = 0; i < 11; i++) { const t = i / 11 + .04; g.dark.at(0, 1.485 - t * 1.43 + .035, -3.75 - t * 2.55, -ang).box(1.38, .025, .035, .006).end() }
    // 艙頂：散熱板、天線、樣本機械臂、導航燈
    for (const [x, a] of [[-.95, .1], [.95, -.1]] as const) g.white.at(x, 4.33, .3, 0, 0, a).box(1.1, .05, 1.7, .02).end(); for (let i = 0; i < 7; i++) for (const x of [-.95, .95]) g.alu.at(x, 4.375, -.42 + i * .24, 0, 0, x < 0 ? .1 : -.1).box(1.0, .014, .03, .004).end()
    g.alu.tube([[.2, 4.1, -.9], [.2, 6.0, -.9]], .022, 7); g.alu.tube([[-.15, 5.45, -.9], [.55, 5.45, -.9]], .012, 6); g.dark.at(.2, 4.25, -.9).cyl(.1, .24, 14).end(); g.glow.at(.2, 6.03, -.9).sphere(.04, 10).end()
    // 側邊配電箱（電纜都接到這裡）
    g.white.at(2.5, .55, -1.3).box(.5, .8, .7, .04).end(); g.dark.at(2.76, .55, -1.3).box(.02, .5, .5, .01).end(); for (let i = 0; i < 3; i++) g.orange.at(2.78, .38 + i * .17, -1.3).cylX(.05, .06, 12).end(); g.glow.at(2.775, .74, -1.08).box(.012, .035, .12, .004).end()
    // 近看的細節：基地名稱、徽章、門邊說明、鉚釘、導水管、折疊梯、管線夾
    for (const d of [-.92, .92]) { wrapOn(g.decal, 'name', -Math.PI / 2 + d, 2.80, 2.432, 1.35); wrapOn(g.decal, 'badge', -Math.PI / 2 + d * 1.62, 2.86, 2.432, .40) } stick(g.decal, 'tech', -.665, 2.55, -2.9475, 0, 0, .15); stick(g.decal, 'arrow', .10, 2.13, -3.003, 0, 0, .42); stick(g.decal, 'hand', 0, 3.075, -2.9475, 0, 0, .60); stick(g.decal, 'stripe', 0, 1.60, -2.9775, 0, 0, 1.0, .10); stick(g.decal, 'warn', 2.7725, .74, -1.38, 0, -Math.PI / 2, .16); stick(g.decal, 'plate', 2.5, .80, -1.6525, 0, 0, .3)
    g.alu.bolts(Array.from({ length: 40 }, (_, i) => [Math.cos(i * .15708) * 2.36, 3.678, Math.sin(i * .15708) * 2.36] as V3), .016, .012); g.white.at(0, 3.40, -2.72).box(1.9, .05, .75, .012).end(); for (const x of [-.86, .86]) g.alu.tube([[x, 3.39, -3.05], [x * .94, 3.10, -2.62]], .016, 6); for (const x of [-.70, .70]) for (const y of [1.75, 2.42, 3.1]) g.dark.at(x, y, -2.955).box(.07, .11, .03, .004).end()
    for (const [a, h] of [[.36, 1.0], [2.78, 1.0], [2.0, 1.4]] as const) { const x = Math.cos(a) * 2.46, z = Math.sin(a) * 2.46; g.alu.tube([[x, 1.78, z], [x, 3.38, z]], .022, 7); g.orange.tube([[x * .985 + .05, 1.78, z + .05], [x * .985 + .05, 3.38, z + .05]], .014, 6); for (let i = 0; i < 4; i++) g.dark.at(x, 1.95 + i * .44, z, 0, -a).box(.05, .03, .13, .004).end(); void h }
    for (let i = 0; i < 16; i++) { const a = (i + .5) / 16 * 6.2832; g.alu.at(Math.cos(a) * 2.36, 1.36, Math.sin(a) * 2.36, 0, -a).box(.03, .52, .05, .008).end() } g.alu.at(0, 1.60, 0).torus(2.36, .02, 44, 6).end(); g.alu.at(0, 1.12, 0).torus(2.37, .02, 44, 6).end()
    for (let i = 0; i < 5; i++) g.dark.at(2.5, .36 + i * .055, -1.655).slab(.34, .014, .012).end(); g.alu.at(2.5, .97, -1.3).box(.54, .03, .74, .006).end(); g.alu.at(2.767, .72, -1.02).box(.02, .12, .03, .004).end(); g.dark.tube([[2.42, .95, -1.0], [2.40, 1.2, -.9], [2.36, 1.45, -.85]], .03, 7, 1)
    this.meshes = K.build('hab', this.s, this.root); this.lamp([0, 3.1, -4.2], [1, .72, .42], 13); this.lamp([3.6, 2.9, .4], [1, .66, .35], 9); this.lamp([-3.6, 2.9, .4], [1, .66, .35], 9)
  }
  private solar() {
    const K = this.kit(), g = K.g
    g.alu.tube([[0, .1, 0], [0, 1.28, 0]], .05, 12); for (let i = 0; i < 3; i++) { const a = i / 3 * 6.283 + .5; g.alu.tube([[0, .62, 0], [Math.cos(a) * .85, .04, Math.sin(a) * .85]], .024, 7); g.dark.at(Math.cos(a) * .86, .025, Math.sin(a) * .86).cyl(.10, .04, 14).end() }
    g.white.at(0, .42, .18).box(.34, .36, .22, .03).end(); g.orange.at(0, .4, .30).cylZ(.045, .05, 12).end(); g.dark.at(0, 1.30, 0).cylX(.07, .5, 14).end()
    stick(g.decal, 'warn', -.09, .46, .0675, 0, 0, .13); for (let i = 0; i < 4; i++) g.dark.at(.06, .36 + i * .035, .066).slab(.12, .012, .01).end(); g.dark.tube([[.03, .58, .16], [.09, .85, .06], [.03, 1.22, .05]], .012, 6, 2); g.alu.at(0, 1.02, 0).cyl(.062, .05, 14).end()
    this.meshes = K.build('solar', this.s, this.root)
    const pm = this.panelMat = this.clone(M.cell, 'cellP'); const frame = new TransformNode('frame', this.s); frame.parent = this.root; frame.position.set(0, 1.32, 0); frame.rotation.x = -.62   // 朝南（-z）傾斜，對著中緯度的太陽
    this.spin = frame
    for (const sd of [-1, 1]) {
      let par: TransformNode = frame, x0 = .2
      for (let k = 0; k < 2; k++) {
        const w = new TransformNode('wing', this.s); w.parent = par; w.position.x = sd * x0; const P = new Kit({ alu: M.alu, cell: pm, white: M.white }); P.at(sd * .62, 0, 0)
        P.g.cell.at(0, .022, 0).plane(1.18, 2.5, 0, 0, .75, 1.5).end(); P.g.white.at(0, -.006, 0).box(1.2, .012, 2.52, .004).end(); for (const z of [-1.27, 1.27]) P.g.alu.at(0, .005, z).box(1.24, .04, .035, .008).end(); for (const x of [-.61, .61]) P.g.alu.at(x, .005, 0).box(.03, .04, 2.56, .008).end(); P.g.alu.at(0, -.03, 0).box(1.2, .03, .05, .008).end(); P.end()
        this.meshes.push(...P.build('panel', this.s, w)); this.wings.push(w); par = w; x0 = 1.245; if (k === 0) x0 = 1.245
      }
    }
  }
  private oxy() {
    const L = this.glowMat('oxyGlow', [.62, 1.25, .82]), K = this.kit(L), g = K.g
    for (const x of [-.98, .98]) for (const z of [-.62, .62]) { g.alu.at(x, .78, z).box(.06, 1.5, .06, .012).end(); g.dark.at(x, .03, z).cyl(.10, .06, 14).end() } for (const y of [.12, 1.5]) { for (const z of [-.62, .62]) g.alu.at(0, y, z).box(2.0, .05, .05, .012).end(); for (const x of [-.98, .98]) g.alu.at(x, y, 0).box(.05, .05, 1.28, .012).end() }
    for (const x of [-.62, -.12]) { g.white.at(x, .86, .22).lathe([[0, -.68], [.10, -.67], [.19, -.60], [.22, -.5], [.22, .42], [.19, .52], [.10, .59], [0, .60]], 26, Math.PI * 2, .4).end(); g.orange.at(x, 1.02, .22).lathe([[.222, 0], [.225, .01], [.225, .06], [.222, .07]], 26).end(); g.alu.at(x, 1.49, .22).cyl(.045, .09, 12).end(); g.alu.at(x, .55, .22).torus(.225, .012, 24, 6).end() }
    g.hull.at(.52, .78, .1).box(.72, 1.15, .95, .04).end(); for (let i = 0; i < 9; i++) g.alu.at(.52, .38 + i * .09, .60).box(.56, .018, .07, .005).end()
    g.foil.at(-.35, .5, -.42).box(1.0, .5, .3, .05).end(); g.white.at(-.35, 1.05, -.45).box(1.0, .42, .26, .03).end()
    // 管線
    g.alu.tube([[-.62, 1.53, .22], [-.62, 1.66, .22], [-.62, 1.66, -.2], [-.5, 1.66, -.45], [-.5, 1.25, -.45]], .025, 8, 1); g.alu.tube([[-.12, 1.53, .22], [-.12, 1.72, .22], [.5, 1.72, .22], [.5, 1.34, .1]], .025, 8, 1); g.orange.tube([[-.62, .2, .3], [-.62, .1, .55], [.3, .1, .55], [.5, .24, .5]], .022, 7, 1); g.alu.tube([[-.2, 1.2, -.58], [.25, 1.2, -.62], [.25, .7, -.62], [.25, .4, -.4]], .03, 8, 1)
    // 壓力表與手輪（朝南 -z，玩家站在前面操作）
    g.dark.at(-.55, 1.08, -.60).cylZ(.13, .06, 26).end(); g.white.at(-.55, 1.08, -.635).cylZ(.112, .008, 26).end(); g.dark.at(-.05, 1.05, -.62).cylZ(.03, .16, 12).end(); g.glow.at(-.35, 1.22, -.585).box(.10, .03, .015, .004).end(); g.glow.at(.52, 1.12, -.385).box(.3, .035, .012, .004).end(); g.screen.at(.52, .98, -.385).box(.34, .18, .012, .004).end()
    stick(g.decal, 'tech', -.315, 1.05, -.5825, 0, 0, .17); stick(g.decal, 'plate', .52, .72, -.3775, 0, 0, .34); stick(g.decal, 'warn', .8825, 1.02, .1, 0, -Math.PI / 2, .22); stick(g.decal, 'stripe', -.35, .275, -.5725, 0, 0, .96, .05); g.alu.bolts([-.86, .86].flatMap(x => [-.55, .55].map(z => [x, 1.526, z] as V3)), .014, .012); for (const x of [-.62, -.12]) for (const y of [.42, 1.2]) g.dark.at(x, y, .22).torus(.223, .006, 22, 5).end()
    this.meshes = K.build('oxy', this.s, this.root)
    this.meshes.push(...oxyFace(this.s, this.root, this.own))
    const nd = this.needle = new TransformNode('needle', this.s); nd.parent = this.root; nd.position.set(-.55, 1.08, -.645); const n = new Geo(); n.at(0, .04, 0).box(.010, .085, .004, .001).end(); const nm = n.mesh('needle', this.s, M.orange); nm.parent = nd; nd.rotation.z = 2.1
    const v = this.valve = new TransformNode('valve', this.s); v.parent = this.root; v.position.set(-.05, 1.05, -.72); const vg = new Geo(); vg.at(0, 0, 0, Math.PI / 2).torus(.12, .016, 30, 8).end(); for (let i = 0; i < 3; i++) vg.at(0, 0, 0, 0, 0, i * Math.PI / 3).box(.23, .016, .014, .005).end(); vg.cylZ(.03, .04, 14); const vm = vg.mesh('valve', this.s, M.orange); vm.parent = v; this.meshes.push(nm, vm); this.lamp([0, 1.3, -1.2], [.95, .86, .66], 5)
  }
  private battery() {
    const L = this.glowMat('batGlow', [.2, 1.3, 1.9]), K = this.kit(L), g = K.g
    g.dark.at(0, .06, 0).box(1.15, .1, .75, .02).end(); g.white.at(0, .68, 0).box(1.05, 1.14, .66, .05).end(); for (let i = 0; i < 3; i++) { g.hull.at(0, .33 + i * .34, -.335).box(.92, .3, .03, .015).end(); g.alu.at(.34, .33 + i * .34, -.36).box(.12, .03, .03, .008).end(); g.glow.at(-.28 + 0, .33 + i * .34, -.353).box(.26, .035, .01, .003).end() }
    for (let i = 0; i < 10; i++) g.alu.at(-.42 + i * .093, .72, .36).box(.018, .8, .10, .004).end(); g.orange.at(-.53, .3, .2).cylX(.05, .06, 12).end(); g.alu.at(0, 1.29, 0).box(.9, .03, .5, .01).end()
    for (const s of [-1, 1]) { stick(g.decal, 'warn', s * .5275, .86, 0, 0, -s * Math.PI / 2, .30); g.dark.at(s * .53, .40, 0).box(.012, .16, .34, .003).end(); for (let i = 0; i < 4; i++) g.alu.at(s * .538, .345 + i * .036, 0).slab(.006, .012, .30).end() } stick(g.decal, 'plate', -.30, 1.19, -.3325, 0, 0, .26); g.dark.bolts([-.46, .46].flatMap(x => [.12, 1.2].map(y => [x, 0, y] as V3)).map(([x, , y]) => [x, 1.305, (y - .66) * .38] as V3), .014, .01)
    this.meshes = K.build('bat', this.s, this.root); this.lamp([0, .8, -.9], [.3, .75, 1], 4)
  }
  private greenhouse() {
    const L = this.glowMat('ghGlow', [3.3, 2.35, 1.35]), K = this.kit(L), g = K.g, W = 2.35, Len = 7.2, H = 2.65, arc = (t: number): [number, number] => { const a = Math.PI * t; return [-Math.cos(a) * W, .32 + Math.sin(a) ** .8 * (H - .32)] }
    g.dark.at(0, .06, 0).box(W * 2 + .25, .16, Len + .3, .04).end(); g.white.at(0, .15, 0).box(.9, .03, Len - .2, .01).end()
    for (const x of [-W, W]) g.white.at(x, .25, 0).box(.16, .3, Len + .1, .04).end()
    for (let i = 0; i <= 6; i++) { const z = -Len / 2 + i * Len / 6, pts: V3[] = []; for (let k = 0; k <= 22; k++) { const [x, y] = arc(k / 22); pts.push([x, y, z]) } g.white.tube(pts, i % 6 ? .034 : .06, 8) }
    for (const t of [.18, .5, .82]) { const [x, y] = arc(t); g.alu.tube([[x, y, -Len / 2], [x, y, Len / 2]], .02, 6) }
    // 端牆＋氣閘門
    const at = (x: number) => Math.acos(-x / W) / Math.PI, seg = (a: number, b: number) => (t: number) => arc(at(a) + (at(b) - at(a)) * t); for (const z of [-Len / 2, Len / 2]) for (const nz of [-1, 1]) { const q = z + nz * .028; if (z > 0) g.white.wall(arc, 40, .1, q, nz); else { g.white.wall(seg(-W, -.62), 16, .1, q, nz); g.white.wall(seg(-.62, .62), 12, 2.02, q, nz); g.white.wall(seg(.62, W), 16, .1, q, nz) } }
    g.dark.at(-.66, 1.08, -Len / 2 - .03).box(.09, 2.0, .14, .02).end(); g.dark.at(.66, 1.08, -Len / 2 - .03).box(.09, 2.0, .14, .02).end(); g.dark.at(0, 2.05, -Len / 2 - .03).box(1.42, .09, .14, .02).end(); g.glow.at(0, 2.2, -Len / 2 - .05).box(.5, .05, .03, .01).end(); g.alu.at(0, .11, -Len / 2 - .5).box(1.4, .06, .9, .015).end()
    // 植床、補光燈、灌溉管、水箱
    for (const x of [-1.42, 1.42]) { g.white.at(x, .5, .25).box(1.12, .5, Len - 1.1, .05).end(); g.glow.at(x, 1.98, .25).box(.10, .035, Len - 1.3, .01).end(); g.alu.at(x, 2.015, .25).box(.2, .03, Len - 1.25, .01).end(); g.dark.tube([[x, .80, -2.6], [x, .80, 3.1]], .014, 6); for (const z of [-1.8, .3, 2.4]) g.alu.tube([[x, 2.02, z], [x * .93, 2.32, z]], .010, 5) }
    g.white.at(0, .95, Len / 2 - .42).cyl(.34, 1.5, 24, .06).end(); g.orange.at(0, 1.25, Len / 2 - .42).lathe([[.345, 0], [.347, .01], [.347, .07], [.345, .08]], 24).end(); g.white.at(2.5, .45, -3.2).box(.3, .6, .4, .03).end(); g.orange.at(2.66, .42, -3.2).cylX(.05, .06, 12).end()
    stick(g.decal, 'name', -1.60, 1.42, -Len / 2 - .0305, 0, 0, .66); stick(g.decal, 'arrow', 1.62, 1.18, -Len / 2 - .0305, 0, 0, .44); stick(g.decal, 'stripe', 0, .185, -Len / 2 - .0305, 0, 0, 1.2, .06); stick(g.decal, 'badge', 1.60, 1.58, -Len / 2 - .0305, 0, 0, .34); stick(g.decal, 'plate', 2.5, .55, -3.4025, 0, 0, .22); for (const x of [-1.9, 1.9]) { g.dark.at(x, .62, -Len / 2 - .05).box(.44, .32, .05, .012).end(); for (let i = 0; i < 6; i++) g.alu.at(x, .51 + i * .045, -Len / 2 - .08).slab(.38, .014, .012).end() }
    this.meshes = K.build('gh', this.s, this.root)
    const so = new Geo(); for (const x of [-1.42, 1.42]) { so.at(x, .73, .25).box(1.02, .06, Len - 1.2, .02).end() } const sm = so.mesh('soil', this.s, M.soil); sm.parent = this.root; this.meshes.push(sm)
    // 透明外殼
    const sk = new Geo(), N = 26; for (let k = 0; k < N; k++) { const [x0, y0] = arc(k / N), [x1, y1] = arc((k + 1) / N), dx = x1 - x0, dy = y1 - y0, l = Math.hypot(dx, dy); sk.at((x0 + x1) / 2, (y0 + y1) / 2, 0, 0, 0, Math.atan2(dy, dx)).plane(l, Len).end() }
    const gs = mat(this.s, 'ghSkin', { color: [.55, .62, .64], rough: .06, metal: 0, dust: .10, alpha: .16 }); (gs as any).base = [1.15, 1.25, .58]; this.own.push(gs); this.glow.push(gs)   /* 天黑時整個罩子微微透光，像一盞燈籠 */
    const skin = sk.mesh('skin', this.s, gs, false); skin.parent = this.root; skin.alphaIndex = 60; skin.receiveShadows = false; this.meshes.push(skin); (skin as any).noShadow = true
    for (const sd of [-1, 1]) { const d = new Geo(); d.at(sd * .31, 1.08, 0).box(.6, 1.9, .045, .02).end(); const dm = d.mesh('door', this.s, M.white); dm.parent = this.root; dm.position.z = -Len / 2 - .03; this.doors.push(dm); this.meshes.push(dm) }
    // 植床邊的綠光條：天黑時從遠遠的就看得到裡面是綠的
    const lf = this.glowMat('ghBed', [.22, 1.9, .42]), bd = new Geo(); for (const x of [-1.42, 1.42]) for (const e of [-.57, .57]) bd.at(x + e, .765, .25).box(.035, .03, Len - 1.2, .01).end(); const bm = bd.mesh('bedglow', this.s, lf, false); bm.parent = this.root; this.meshes.push(bm)
    this.lamp([-1.2, 1.75, -1.3], [1, .80, .50], 8.5); this.lamp([1.2, 1.1, 1.5], [.55, 1, .48], 7.5); this.lamp([0, 1.9, -4.6], [1, .78, .48], 8)
    this.crops([0, 1])
  }
  private cropK = ''; private cropM: Mesh[] = []
  /** 換一批作物；回傳新的網格，沒變就不動 */
  crops(c: [number, number]) { const k = c.join(); if (k === this.cropK || this.m.kind !== 'greenhouse') return null; this.cropK = k; const old = this.cropM; this.plants?.dispose(); for (const m of old) m.dispose(); this.meshes = this.meshes.filter(m => !old.includes(m)); this.plants = new Plants(this.s, this.root, CROPS[c[0]], CROPS[c[1]]); this.cropM = this.plants.meshes; this.meshes.push(...this.cropM); return this.cropM }
  /** 工坊車庫：拱形硬殼、開口朝 -z，六輪車開得進去 */
  private shop() {
    const L = this.glowMat('shGlow', [2.7, 2.2, 1.6]), K = this.kit(L), g = K.g, W = 3.1, Len = 6.6, H = 3.35, arc = (t: number): [number, number] => { const a = Math.PI * t; return [-Math.cos(a) * W, .1 + Math.max(0, Math.sin(a)) ** .72 * (H - .1)] }
    g.dark.at(0, -.06, -.2).box(W * 2 + .2, .3, Len + .9, .04).end(); for (const x of [-1.5, 1.5]) g.orange.at(x, .098, -.3).box(.10, .012, Len - .6, .004).end()
    g.hull.at(0, 0, 0).sweep(arc, 40, Len, 1, .05).end(); g.white.at(0, 0, 0).sweep(arc, 40, Len, -1, .03).end()
    for (let i = 0; i <= 4; i++) { const z = -Len / 2 + i * Len / 4, pts: V3[] = []; for (let k = 0; k <= 24; k++) { const [x, y] = arc(k / 24); pts.push([x * 1.02, y * 1.012, z]) } g[i % 4 ? 'alu' : 'orange'].tube(pts, i % 4 ? .05 : .085, 8) }
    for (const nz of [-1, 1]) g.hull.wall(arc, 40, .05, Len / 2 - .05 + nz * .03, nz)
    // 吊掛燈軌、工作台、工具牆、備胎、機械手臂
    for (const x of [-1.15, 1.15]) { g.alu.at(x, 2.86, 0).box(.16, .05, 5.4, .015).end(); g.glow.at(x, 2.825, 0).box(.09, .02, 5.2, .006).end(); for (const z of [-2, 0, 2]) g.alu.tube([[x, 2.88, z], [x, 3.12, z]], .012, 5) }
    g.alu.at(-2.3, .84, .7).box(.75, .05, 3.4, .015).end(); for (const z of [-.8, .7, 2.2]) for (const x of [-2.6, -2.0]) g.alu.at(x, .45, z).box(.05, .78, .05, .01).end(); g.white.at(-2.35, .95, 1.6).box(.4, .18, .5, .03).end(); g.orange.at(-2.3, .93, .2).box(.34, .13, .24, .02).end(); g.dark.at(-2.25, .90, -.5).cylX(.06, .4, 12).end(); g.screen.at(-2.46, 1.15, .95, 0, Math.PI / 2 - .3).box(.52, .32, .02, .008).end()
    g.dark.at(-.3, 1.55, Len / 2 - .16).box(2.2, 1.1, .04, .01).end(); for (let i = 0; i < 9; i++) { const x = -1.2 + i * .23, h = .22 + (i * 7 % 5) * .11; g[i % 3 === 1 ? 'orange' : 'alu'].at(x, 1.92 - h / 2, Len / 2 - .2).box(.045 + (i % 3) * .02, h, .03, .008).end() }
    for (const [x, y, z, r] of [[2.35, .43, 1.9, .2], [2.42, .43, 1.35, .1], [2.38, 1.24, 1.65, .15]] as const) { g.alu.at(x, y, z, 0, r, Math.PI / 2).lathe([[.34, -.15], [.41, -.155], [.425, 0], [.41, .155], [.34, .15]], 30).end(); g.dark.at(x, y, z, 0, r, Math.PI / 2).lathe([[.335, .145], [.12, .05], [0, .05]], 24).end() }
    g.white.at(2.3, .55, -.6).box(.7, .95, .8, .05).end(); g.glow.at(1.94, .8, -.6).box(.012, .05, .34, .004).end(); g.orange.at(.9, .3, 2.45).cyl(.22, .4, 20).end(); g.white.tube([[.9, .48, 2.45], [.9, 1.15, 2.4], [.55, 1.75, 1.9], [.15, 1.45, 1.35]], .07, 9, 2); g.dark.at(.15, 1.38, 1.33).sphere(.09, 12).end()
    for (const s of [-1, 1]) stick(g.decal, 'stripe', s * 2.75, 1.25, -Len / 2 - .012, 0, 0, .50, .05); stick(g.decal, 'name', .55, 2.35, Len / 2 - .085, 0, 0, 1.9); stick(g.decal, 'tech', -1.62, 1.55, Len / 2 - .085, 0, 0, .34); stick(g.decal, 'warn', 1.9475, .42, -.6, 0, Math.PI / 2, .26)
    this.meshes = K.build('shop', this.s, this.root); this.lamp([-1, 2.5, -.6], [1, .88, .68], 7.5); this.lamp([1, 2.5, 1.4], [1, .88, .68], 7.5); this.lamp([0, 2.6, -4.2], [1, .86, .64], 8)
  }
  /** 觀景圓頂：環形矮牆、玻璃穹頂、裡面一圈軟椅與中央花台 */
  private dome() {
    const L = this.glowMat('doGlow', [2.6, 1.8, 1.05]), K = this.kit(L), g = K.g, R = 3.0
    g.dark.at(0, -.05, 0).cyl(R + .16, .34, 48, .03).end(); g.white.at(0, .125, 0).cyl(R - .1, .02, 48, .004).end()
    const gap = .24; g.hull.at(0, .1, 0, 0, -Math.PI / 2 + gap).lathe([[R + .02, 0], [R + .06, .06], [R + .02, .74], [R - .06, .80], [R - .16, .74], [R - .16, 0]], 44, Math.PI * 2 - gap * 2, .3).end(); g.orange.at(0, .72, 0, 0, -Math.PI / 2 + gap).lathe([[R + .055, 0], [R + .06, .02], [R + .06, .08], [R + .055, .1]], 44, Math.PI * 2 - gap * 2).end()
    const y = (e: number) => .82 + Math.sin(e) * 2.35, q = (e: number) => Math.cos(e) * (R - .05); for (let i = 0; i < 10; i++) { const a = i / 10 * 6.2832 + .314, pts: V3[] = []; for (let k = 0; k <= 10; k++) { const e = k / 10 * 1.45; pts.push([Math.cos(a) * q(e), y(e), Math.sin(a) * q(e)]) } g.alu.tube(pts, .035, 7) } for (const e of [.42, .92, 1.45]) g.alu.at(0, y(e), 0).torus(q(e), e > 1.4 ? .07 : .03, 44, 6).end()
    // 入口：短通道
    for (const x of [-.72, .72]) g.white.at(x, 1.15, -R - .05).box(.12, 2.1, .7, .04).end(); g.white.at(0, 2.22, -R - .05).box(1.56, .12, .7, .04).end(); g.glow.at(0, 2.13, -R - .05).box(.7, .03, .06, .01).end(); g.alu.at(0, .1, -R - .55).box(1.4, .06, .8, .015).end()
    for (let i = 0; i < 9; i++) { const a = -Math.PI / 2 + .75 + i / 8 * (Math.PI * 2 - 1.5), c = Math.cos(a), s = Math.sin(a); g.dark.at(c * 2.28, .26, s * 2.28, 0, -a).box(.5, .26, 1.28, .03).end(); g.fabric.at(c * 2.28, .44, s * 2.28, 0, -a).box(.54, .12, 1.32, .05).end(); g.fabric.at(c * 2.62, .70, s * 2.62, 0, -a, -.18).box(.12, .44, 1.32, .05).end() }
    g.white.at(0, .36, 0).lathe([[0, -.22], [.78, -.22], [.86, -.14], [.86, .16], [.80, .20], [.74, .16], [.74, .08], [0, .08]], 36, Math.PI * 2, .3).end(); g.glow.at(0, .2, 0).torus(.875, .014, 40, 5).end()
    this.meshes = K.build('dome', this.s, this.root); const so = new Geo(); so.at(0, .45, 0).cyl(.74, .03, 30).end(); const sm = so.mesh('soil', this.s, M.soil); sm.parent = this.root; this.meshes.push(sm)
    const sk = new Geo(), pf: [number, number][] = []; for (let k = 0; k <= 9; k++) { const e = k / 9 * 1.45; pf.push([q(e), y(e)]) } sk.lathe(pf, 40, Math.PI * 2, 2); const sm2 = sk.mesh('skin', this.s, M.glass, false); sm2.parent = this.root; sm2.alphaIndex = 60; sm2.receiveShadows = false; (sm2 as any).noShadow = true; this.meshes.push(sm2); this.lamp([0, 2.5, 0], [1, .82, .6], 6)
    this.tree = new Tree(this.s, this.root); this.meshes.push(...this.tree.meshes)
  }
  tree: Tree | null = null
  private tower() {
    const B = this.beacon = mat(this.s, 'beacon', { color: [.3, .04, .03], rough: .3, dust: 0 }); this.own.push(B); const L = this.glowMat('twGlow', [.62, 1.2, .82]), K = this.kit(L), g = K.g, H = 9.5
    const c = (y: number): number => .52 - y / H * .34; for (let k = 0; k < 3; k++) { const a = k / 3 * 6.283 + .52; const pt = (y: number): V3 => [Math.cos(a) * c(y), y, Math.sin(a) * c(y)], a2 = a + 6.283 / 3, p2 = (y: number): V3 => [Math.cos(a2) * c(y), y, Math.sin(a2) * c(y)]; g.alu.tube([pt(0), pt(H)], .03, 7); for (let i = 0; i < 9; i++) { const y = i * H / 9, y1 = y + H / 9; g.alu.tube([pt(y), p2(y1)], .012, 5); g.alu.tube([p2(y), pt(y1)], .012, 5); g.alu.tube([pt(y1), p2(y1)], .012, 5) } g.dark.at(...pt(.03)).cyl(.14, .06, 14).end(); const gx = Math.cos(a) * 3.4, gz = Math.sin(a) * 3.4; g.dark.tube([pt(H * .72), [gx, .05, gz]], .007, 4); g.orange.at(gx, .1, gz).cyl(.025, .25, 8).end() }
    g.white.at(.58, .6, -.1).box(.5, .8, .5, .04).end(); g.dark.at(.58, .66, -.36).box(.36, .5, .02, .01).end(); g.glow.at(.58, .95, -.36).box(.2, .035, .012, .004).end(); g.orange.at(.83, .5, .1).cylX(.05, .06, 12).end()
    stick(g.decal, 'warn', .8325, .74, -.1, 0, -Math.PI / 2, .24); stick(g.decal, 'plate', .8325, .50, -.12, 0, -Math.PI / 2, .26); stick(g.decal, 'num', .58, .36, -.3525, 0, 0, .20); for (let i = 0; i < 7; i++) g.dark.at(.58, .38 + i * .06, .155).slab(.36, .022, .012).end(); for (const y of [.30, .92]) g.alu.at(.325, y, -.28).box(.02, .08, .04, .003).end(); g.alu.at(.58, 1.012, -.1).box(.54, .03, .54, .006).end(); g.dark.tube([[.50, 1.0, .05], [.42, 1.25, .10], [.30, 1.7, .06], [.24, 2.6, .02]], .018, 6, 2)
    this.meshes = K.build('tower', this.s, this.root)
    const d = this.spin = new TransformNode('dish', this.s); d.parent = this.root; d.position.set(0, H + .18, 0); const D = new Geo().col(1, 1, 1); D.at(0, 0, 0, -.75); D.at(0, .28, 0).lathe([[0, 0], [.3, .018], [.6, .085], [.85, .19], [1.0, .28], [1.02, .28], [.86, .165], [.6, .055], [.3, -.012], [0, -.03]], 36, Math.PI * 2, .5).end(); D.col(.1, .1, .11).at(0, .12, 0).cyl(.12, .3, 16).end(); D.col(.8, .8, .82); for (let i = 0; i < 3; i++) { const a = i / 3 * 6.283; D.tube([[Math.cos(a) * .8, .46, Math.sin(a) * .8], [0, 1.0, 0]], .012, 5) } D.col(.95, .26, .05).at(0, 1.0, 0).cyl(.06, .14, 12).end(); D.end(); D.col(.1, .1, .11).at(0, -.05, 0).cyl(.14, .26, 16).end(); const dm = D.mesh('dish', this.s, M.white); dm.parent = d; this.meshes.push(dm)
    const b = new Geo(); b.at(.18, H + .05, 0).sphere(.055, 10).end(); const bm = b.mesh('beacon', this.s, B); bm.parent = this.root; this.meshes.push(bm); this.lamp([0, H - .2, 0], [1, .12, .06], 14); this.lamp([.6, 1, -1], [.95, .86, .66], 4)
  }
  /** 碰撞的小零件：拆掉建築時要自己一個一個還，只還外層會越積越多 */
  private kids: PhysicsShape[] = []
  private collide() {
    const s = this.s, c = new PhysicsShapeContainer(s), q = Quaternion.Identity(), add = (o: PhysicsShape) => { o.filterMembershipMask = 1; c.addChild(o); this.kids.push(o) } /* 分組要設在每個小零件上，只設外層沒有用 */, box = (x: number, y: number, z: number, w: number, h: number, d: number, r = q) => add(new PhysicsShapeBox(new Vector3(x, y, z), r, new Vector3(w, h, d), s)), cyl = (x: number, z: number, r: number, h: number, y0 = 0) => add(new PhysicsShapeCylinder(new Vector3(x, y0, z), new Vector3(x, y0 + h, z), r, s))
    switch (this.m.kind) {
      case 'hab': { cyl(0, 0, 2.45, 3.6, .7); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + Math.PI / 4; cyl(Math.cos(a) * 3.2, Math.sin(a) * 3.2, .4, .5) } const ang = Math.atan2(1.43, 2.55); box(0, .74, -5.0, 1.5, .08, 2.95, Quaternion.RotationYawPitchRoll(0, -ang, 0)); box(0, 1.48, -3.3, 1.6, .08, .95); box(0, 2.4, -2.6, 1.5, 1.8, .8); box(2.5, .55, -1.3, .5, .9, .7); break }
      case 'solar': cyl(0, 0, .16, 1.4); box(0, 1.35, 0, 4.9, .08, 2.2, Quaternion.RotationYawPitchRoll(0, -.62, 0)); break
      case 'oxy': box(0, .8, 0, 2.05, 1.6, 1.3); break
      case 'battery': box(0, .65, 0, 1.15, 1.3, .8); break
      case 'greenhouse': for (const x of [-2.35, 2.35]) box(x, .8, 0, .2, 1.8, 7.3); for (const x of [-1.42, 1.42]) box(x, .45, .25, 1.12, .6, 6.1); box(0, 1.2, 3.6, 4.6, 2.4, .1); for (const x of [-1.5, 1.5]) box(x, 1.1, -3.62, 1.65, 2.2, .1); box(0, .1, 0, 4.8, .1, 8.2); cyl(0, 3.18, .36, 1.6); break
      case 'shop': for (const x of [-3.05, 3.05]) box(x, .9, 0, .3, 1.9, 6.6); for (const x of [-2.6, 2.6]) box(x, 2.4, 0, .9, .9, 6.6, Quaternion.RotationYawPitchRoll(0, 0, x < 0 ? .75 : -.75)); box(0, 1.6, 3.25, 6.0, 3.1, .15); box(-2.3, .5, .7, .75, .9, 3.4); box(2.35, .6, 1.1, .8, 1.2, 2.4); box(0, -.02, -.2, 6.4, .24, 7.4); break
      case 'dome': { for (let i = 0; i < 16; i++) { const a = i / 16 * 6.2832; if (Math.abs(a - 4.712) < .3) continue; box(Math.cos(a) * 2.98, 1.0, Math.sin(a) * 2.98, .24, 1.9, 1.2, Quaternion.RotationYawPitchRoll(-a, 0, 0)) } cyl(0, 0, .86, .5, .1); add(new PhysicsShapeCylinder(new Vector3(0, -.1, 0), new Vector3(0, .13, 0), 3.1, s)); break }
      case 'tower': cyl(0, 0, .5, 2.4); box(.58, .6, -.1, .5, .8, .5); break
    }
    c.material = { friction: .6, restitution: 0 }; c.filterMembershipMask = 1; const n = new TransformNode('col', s); n.position.copyFrom(this.root.position); n.rotationQuaternion = Quaternion.RotationYawPitchRoll(this.m.yaw, 0, 0); this.body = new PhysicsBody(n, PhysicsMotionType.STATIC, false, s); this.body.shape = c
  }
  /** 已經不會動、用共用材質的零件，交給 Batch 合併（太陽能板展開完才算） */
  fixed() { const S = new Set<unknown>(Object.values(M)); S.delete(M.glass); return this.meshes.filter(m => !this.doors.includes(m) && (S.has(m.material) || m.name.endsWith('_shadow') || (m.material && m.material === this.panelMat)) && (m.parent === this.root || (this.settled && this.wings.includes(m.parent as TransformNode)))) }
  get settled() { return !this.wings.length || (this.deploy > .998 && this.m.built >= 1) }
  /** 近看才需要的小零件：離鏡頭遠就不畫 */
  near(distanceSquared: number) { const small = distanceSquared < 484, mid = distanceSquared < 4900; if (small !== this.nearK) { this.nearK = small; if (small && this.needle && this.m.ok) this.needle.rotation.z = this.powered ? -.75 : 2.1; for (const m of this.meshes) if (NEAR.has(m.name)) m.setEnabled(small) } if (mid !== this.midK) { this.midK = mid; if (this.plants) this.plants.far = !mid } }
  private doorPos: Vector3 | null = null
  private lastLight = -1; private lastNight = -1
  private powered = false
  private nearK = true; private midK = true
  /** lit：這個模組現在有沒有電 */
  update(dt: number, t: number, S: Sim, lit: boolean, night: number, sunYaw: number, hero: Vector3 | null) {
    this.powered = lit
    const m = this.m, target = lit ? 1 : 0
    if (this.lit !== target) {
      this.lit += (target - this.lit) * Math.min(1, dt * 2.2)
      if (Math.abs(this.lit - target) < .00001) this.lit = target
    }
    const fl = lit || this.lit > .02 ? this.lit : 0
    if (fl !== this.lastLight || night !== this.lastNight) {
      this.lastLight = fl; this.lastNight = night
      for (const g of this.glow) { const b = (g as any).base as V3, k = fl * (.35 + .65 * night); g.emissiveColor.set(b[0] * k, b[1] * k, b[2] * k) }
    }
    const power = fl * LAMP_POWER[m.kind] * (m.kind === 'greenhouse' ? .45 + .55 * night : m.kind === 'hab' || m.kind === 'shop' || m.kind === 'dome' ? .15 + .85 * night : 1)
    for (let i = this.beacon ? 1 : 0; i < this.lamps.length; i++) if (this.lamps[i].power !== power) this.lamps[i].power = power
    if (this.panelMat) this.panelMat.mars.dust = .08 + m.dust * 1.5
    if (m.kind === 'solar' && this.deploy !== m.built) { this.deploy += (m.built - this.deploy) * Math.min(1, dt * 1.4); if (this.settled) this.deploy = 1; const d = this.deploy; this.wings.forEach((w, i) => { const sg = i < 2 ? -1 : 1, k = i % 2; w.rotation.z = sg * (1 - d) * (k ? -3.05 : 1.5) }) }
    if (this.beacon) { const on = fl > .4 && (t % 1.6) < .16 ? 1 : 0; if (this.lamps[0].power !== on * 5 || this.beacon.emissiveColor.r !== on * 7) { this.beacon.emissiveColor.set(on * 7, on * .5, on * .25); this.lamps[0].power = on * 5 } }
    if (m.kind === 'tower' && this.spin && m.ok && fl > .4) this.spin.rotation.y += (.4 + Math.sin(t * .05) * .5 - this.spin.rotation.y) * dt * .3
    if (this.valve && lit && this.nearK) this.needle!.rotation.z += (-.75 + Math.sin(t * 9) * .02 - this.needle!.rotation.z) * dt * 3
    if (this.doors.length) {
      const p = this.doorPos ??= this.world(0, 1, -3.6)
      const open = hero && (p.x - hero.x) ** 2 + (p.z - hero.z) ** 2 < 2.3 ** 2 ? 1 : 0
      if (this.door !== open) {
        this.door += (open - this.door) * Math.min(1, dt * 5)
        if (Math.abs(open - this.door) < .00001) this.door = open
        this.doors[0].position.x = -this.door * .62; this.doors[1].position.x = this.door * .62
      }
    }
    this.plants?.update(S.planted ? S.grow : -1, S.plantHealth, t); this.tree?.update(S.tree ?? -1)
  }
  dispose() { for (const l of this.lamps) G.lamps.splice(G.lamps.indexOf(l), 1); this.body?.shape?.dispose(); this.body?.transformNode.dispose(); this.body?.dispose(); for (const o of this.kids.splice(0)) o.dispose(); this.root.dispose(false, false); this.plants?.dispose(); this.tree?.dispose(); for (const m of this.own) { if (m.emissiveTexture && m.emissiveTexture !== faces.get(this.s)) m.emissiveTexture.dispose(); m.dispose() } }
}
/** 每片葉子有自己的長出時間：先子葉、再一輪一輪展開 */
export class Plants {
  meshes: Mesh[] = []; far = false; private last = -9; private sm!: MarsMat; private lh = -1; private leaves: { x: number; z: number; a: number; at: number; s: number; tilt: number; h: number; kind: number }[] = []; private stem!: Mesh; private mm: MarsMat[] = []
  private fruit: Mesh; private fmat: MarsMat; private fr: { x: number; z: number; y: number; at: number; c: Crop; a: number }[] = []
  constructor(s: Scene, root: TransformNode, private ca: Crop = CROPS[0], private cb: Crop = CROPS[1]) {
    const r = rngOf(12), C = [ca, cb]
    ;C.map(c => ['leaf.webp', 'leaf2.webp'][c.leaf]).forEach((f, i) => { const m = mat(s, 'leaf' + i, { tex: tex(s, f), rough: .55, dust: 0 }); m.albedoTexture!.hasAlpha = true; m.transparencyMode = 1; m.alphaCutOff = .45; m.backFaceCulling = false; m.twoSidedLighting = true; m.albedoColor.set(1.15, 1.2, 1.05); m.emissiveColor.set(.012, .022, .006); this.mm.push(m); const g = this.leaf(s, m, i); g.parent = root; this.meshes.push(g) })
    const st = new Geo(); st.at(0, .5, 0).cyl(.05, 1, 6, .001).end(); const sm = this.sm = mat(s, 'stem', { color: [.18, .32, .09], rough: .7, dust: 0 }); this.stem = st.mesh('stems', s, sm); this.stem.parent = root; this.stem.alwaysSelectAsActiveMesh = true; this.meshes.push(this.stem)
    const fg = new Geo(); fg.sphere(1, 8); this.fmat = mat(s, 'fruit', { color: [1, 1, 1], rough: .32, dust: 0 }); this.fruit = fg.mesh('fruit', s, this.fmat, false); this.fruit.parent = root; this.fruit.alwaysSelectAsActiveMesh = true; this.fruit.isPickable = false; this.meshes.push(this.fruit)
    for (const bx of [-1.42, 1.42]) {
      const kind = bx < 0 ? 0 : 1, c = C[kind]
      for (let j = 0; j < 9; j++) for (const cx of [-.27, .27]) {
        const x = bx + cx + (r() - .5) * .08, z = -2.45 + j * .66 + (r() - .5) * .1, n = c.n0, a0 = r() * 6.28, late = r() * .10
        for (let k = 0; k < n; k++) this.leaves.push({ x, z, a: a0 + k * 2.399 + (r() - .5) * .3, at: late + k / n * .72, s: c.h > .1 ? c.s * (.9 + r() * .2) * (c.h > .6 ? 1 - .45 * k / n : 1) : c.s * (.76 + .5 * (1 - k / n) + r() * .1), tilt: c.h > .1 ? c.tilt + r() * .4 : c.tilt + k / n * .85, h: c.h > .1 ? k / n * c.h : .01 + k / n * .03, kind })
        if (c.fr) for (let k = 0; k < c.fr.n; k++) { const a = a0 + k * 2.399, q = c.fr.n === 1 ? .03 : .07 + r() * .08; this.fr.push({ x: x + Math.cos(a) * q, z: z + Math.sin(a) * q, y: c.fr.y * (c.fr.n === 1 ? .94 + r() * .1 : .6 + .7 * k / c.fr.n), at: .66 + r() * .16, c, a }) }
      }
    }
    // 葉片、果實原本無條件送繪。整座溫室的外接球出界才略過，不影響投影。
    ;(root as any).cr = 6
    for (const m of this.meshes) (m as any).who = root
  }
  private cnt = [0, 0, 0, 0]
  dispose() { for (const m of [...this.mm, this.sm, this.fmat]) { m.albedoTexture?.dispose(); m.dispose() } }
  private leaf(s: Scene, m: MarsMat, kind: number) {
    const P: number[] = [], U: number[] = [], N: number[] = [], I: number[] = [], n = 5; for (let j = 0; j <= n; j++) for (let i = 0; i <= 2; i++) { const u = i / 2 - .5, v = j / n; P.push(u * .92, .20 * Math.sin(v * 2.1) - .22 * v * v + (kind ? 0 : Math.abs(u) * .28 * (1 - v * .4)), v); U.push(i / 2, 1 - v); N.push(-u * .5, 1, -.1) }
    for (let j = 0; j < n; j++) for (let i = 0; i < 2; i++) { const a = j * 3 + i; I.push(a, a + 1, a + 4, a, a + 4, a + 3) } const o = new Mesh('leaves' + kind, s), v = new VertexData(); v.positions = P; v.uvs = U; v.normals = N; v.indices = I; v.applyToMesh(o); o.material = m; o.receiveShadows = true; o.alwaysSelectAsActiveMesh = true; o.isPickable = false; return o
  }
  private visible?: boolean
  update(g: number, health: number, t: number) {
    void t; const on = g >= 0 && !this.far
    if (this.visible !== on) {
      this.visible = on
      this.meshes.forEach((m, i) => m.setEnabled(on && this.cnt[i] > 0))
      if (g < 0) this.last = -1
    }
    if (!on) return
    if (Math.abs(g - this.last) < .003 && Math.abs(health - this.lh) < .02) return; this.last = g; this.lh = health
    const buf: number[][] = [[], [], [], []], m = new Matrix(), q = new Quaternion(), tmp = new Array(16).fill(0), stems = new Map<string, number>()
    for (const l of this.leaves) { const k = Math.max(0, Math.min(1, (g * 1.05 + .03 - l.at) / .30)), e = 1 - (1 - k) ** 2; if (e <= .01) continue; const s = l.s * (.12 + .88 * e) * (.35 + .65 * Math.min(1, g * 1.6 + .1)), dr = (1 - health) * .9; Quaternion.RotationYawPitchRollToRef(l.a, -(l.tilt * (.6 + .4 * e)) + dr, 0, q); const y = .765 + l.h * e; Matrix.ComposeToRef(new Vector3(s, s, s), q, new Vector3(l.x, y, l.z), m); m.copyToArray(tmp); buf[l.kind].push(...tmp); if ([this.ca, this.cb][l.kind].h > .1) { const id = `${l.x},${l.z}`; stems.set(id, Math.max(stems.get(id) ?? 0, y - .75)) } }
    for (const [id, h] of stems) { const [x, z] = id.split(',').map(Number); Matrix.ComposeToRef(new Vector3(.22, h, .22), Quaternion.Identity(), new Vector3(x, .75, z), m); m.copyToArray(tmp); buf[2].push(...tmp) }
    // 果實：先綠後紅，開花的作物先冒花
    const col: number[] = []; for (const f of this.fr) { const k = Math.max(0, Math.min(1, (g - f.at) / .2)); if (k <= .02) continue; const F = f.c.fr!, s = F.r * (.35 + .65 * k), y = .765 + f.y * Math.min(1, g * 1.2), one = F.n === 1, ripe = F.c2 ? 1 : Math.max(0, Math.min(1, (k - .45) * 2.4)), put = (sc: number, sq: number, up: number, c: readonly number[], u: number) => { Quaternion.RotationYawPitchRollToRef(one ? 0 : f.a, one ? -.7 : 0, 0, q); Matrix.ComposeToRef(new Vector3(s * sc, s * sq, s * sc), q, new Vector3(f.x, y + up, f.z - (one ? up : 0)), m); m.copyToArray(tmp); buf[3].push(...tmp); col.push(c[0] * u + .16 * (1 - u), c[1] * u + .34 * (1 - u), c[2] * u + .05 * (1 - u), 1) }; put(1, F.sq, 0, F.c, ripe); if (F.c2) put(one ? .52 : .4, F.sq * 1.25, one ? .012 : .006, F.c2, 1) }
    this.meshes.forEach((o, i) => { this.cnt[i] = buf[i].length; o.setEnabled(on && buf[i].length > 0); if (buf[i].length) o.thinInstanceSetBuffer('matrix', new Float32Array(buf[i]), 16, false) }); if (col.length) this.fruit.thinInstanceSetBuffer('color', new Float32Array(col), 4, false)
    const d = 1 - health; this.mm.forEach((a, i) => { const t = [this.ca, this.cb][i].tint; a.albedoColor.set((t[0] + d * .3) * 2.1, (t[1] - d * .45) * 2.1, (t[2] - d * .5) * 1.7) })
  }
}
/** 圓頂裡的樹：從一根樹苗長到摸得到玻璃 */
export class Tree {
  meshes: Mesh[] = []; private last = -9; private lm: MarsMat; private bm: MarsMat; private pts: [number, number, number, number][] = []; private leaf: Mesh; private wood: Mesh
  constructor(s: Scene, root: TransformNode) {
    const r = rngOf(77), g = new Geo(), bark = this.bm = mat(s, 'bark', { color: [.20, .125, .075], rough: .85, dust: 0 }), go = (x: number, y: number, z: number, dx: number, dy: number, dz: number, l: number, w: number, d: number) => { const e: V3 = [x + dx * l, y + dy * l, z + dz * l]; g.tube([[x, y, z], [x + dx * l * .5 + (r() - .5) * .05, y + dy * l * .5, z + dz * l * .5 + (r() - .5) * .05], e], w, 7); if (d > 1) for (let i = 0; i < 9; i++) this.pts.push([e[0] + (r() - .5) * .34, e[1] + (r() - .5) * .26, e[2] + (r() - .5) * .34, r()]); if (d < 4) { const n = d ? 3 : 4; for (let i = 0; i < n; i++) { const a = r() * 6.28 + i * 6.28 / n, k = .75 + r() * .4, L = Math.hypot(Math.cos(a) * k + dx * .5, .75 + dy * .4, Math.sin(a) * k + dz * .5); go(e[0], e[1], e[2], (Math.cos(a) * k + dx * .5) / L, (.75 + dy * .4) / L, (Math.sin(a) * k + dz * .5) / L, l * .62, w * .62, d + 1) } } }
    go(0, 0, 0, .03, 1, .02, .82, .045, 1); this.wood = g.mesh('tree', s, bark); this.wood.parent = root; const m = this.lm = mat(s, 'treeL', { tex: tex(s, 'leaf2.webp'), rough: .55, dust: 0 }); m.albedoTexture!.hasAlpha = true; m.transparencyMode = 1; m.alphaCutOff = .45; m.backFaceCulling = false; m.twoSidedLighting = true; m.albedoColor.set(2.0, 2.7, 1.5); m.emissiveColor.set(.014, .026, .006)
    const L = new Geo(); L.at(0, .06, .5, .35).plane(.62, 1).end(); this.leaf = L.mesh('treeleaf', s, m); this.leaf.parent = root; this.leaf.alwaysSelectAsActiveMesh = true; for (const o of [this.wood, this.leaf]) { o.position.y = .46; o.setEnabled(false); o.isPickable = false; this.meshes.push(o) }
  }
  update(k: number) {
    if (Math.abs(k - this.last) < .004) return; this.last = k; const on = k >= 0; this.wood.setEnabled(on); this.leaf.setEnabled(on); if (!on) return; const s = .28 + .72 * k; for (const o of this.meshes) o.scaling.setAll(s); const b: number[] = [], q = new Quaternion(), M4 = new Matrix(), t = new Array(16).fill(0); for (const [x, y, z, a] of this.pts) { if (a > .35 + .65 * k) continue; Quaternion.RotationYawPitchRollToRef(a * 40, a * 3 - 1, a * 9 % 1.4 - .7, q); const e = .15 / (.5 + .5 * k); Matrix.ComposeToRef(new Vector3(e, e, e), q, new Vector3(x, y, z), M4); M4.copyToArray(t); b.push(...t) } if (b.length) { this.leaf.thinInstanceSetBuffer('matrix', new Float32Array(b), 16, false) }
  }
  dispose() { this.lm.albedoTexture?.dispose(); this.lm.dispose(); this.bm.dispose() }
}
/** 電纜：貼著地面起伏、略帶蜿蜒 */
export function cableMesh(s: Scene, T: Terrain, a: Vector3, b: Vector3, seed: number, slack = .5) {
  const d = Math.hypot(b.x - a.x, b.z - a.z), n = Math.max(6, Math.round(d / .55)), px = (b.z - a.z) / d, pz = -(b.x - a.x) / d, pts: V3[] = []
  for (let i = 0; i <= n; i++) { const t = i / n, w = (Math.sin(t * d * .55 + seed) * .4 + Math.sin(t * d * 1.3 + seed * 2) * .16) * slack * Math.min(1, t * 5, (1 - t) * 5), x = a.x + (b.x - a.x) * t + px * w, z = a.z + (b.z - a.z) * t + pz * w, gy = T.height(x, z) + .03, up = Math.max(0, 1 - t * d / .8), dn = Math.max(0, 1 - (1 - t) * d / .8); pts.push([x, Math.max(gy, gy + (a.y - gy) * up ** 1.5, gy + (b.y - gy) * dn ** 1.5), z]) }
  const g = new Geo(); g.tube(pts, .026, 6); return g.mesh('cable', s, M.rubber)
}
