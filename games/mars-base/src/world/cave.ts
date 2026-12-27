// 熔岩管：地面一個塌陷的天窗坑，垂降下去是一條兩百多公尺的黑暗隧道。
// 地板高度是公式（height 給腳步、鏡頭、塵土用），網格與碰撞由同一個公式產生。局部座標：u 沿隧道往裡、v 橫向。
import type { Scene } from '@babylonjs/core/scene'
import { TransformNode } from '@babylonjs/core/Meshes/transformNode'
import { Mesh } from '@babylonjs/core/Meshes/mesh'
import { VertexData } from '@babylonjs/core/Meshes/mesh.vertexData'
import { Matrix, Quaternion, Vector3 } from '@babylonjs/core/Maths/math.vector'
import { Color3 } from '@babylonjs/core/Maths/math.color'
import { ShaderMaterial } from '@babylonjs/core/Materials/shaderMaterial'
import { Effect } from '@babylonjs/core/Materials/effect'
import { Constants } from '@babylonjs/core/Engines/constants'
import { PhysicsBody } from '@babylonjs/core/Physics/v2/physicsBody'
import { PhysicsShapeBox, PhysicsShapeMesh } from '@babylonjs/core/Physics/v2/physicsShape'
import { PhysicsMotionType } from '@babylonjs/core/Physics/v2/IPhysicsEnginePlugin'
import '@babylonjs/core/Meshes/thinInstanceMesh'
import { Geo, Kit, rngOf } from '../geo'
import { M } from '../mats'
import { G, Lamp, mat, MarsMat, RockPlugin, tex } from './materials'
import { TONE_GLSL, TONE_U, toned } from './tone'
import { PIT } from './route'

const CLOSE = .13
export const LEN = 246, ICE_U = 206, MAXL = 8
const sm = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t) }, bump = (x: number, c: number, w: number) => Math.exp(-(((x - c) / w) ** 2))
/** 橫越隧道的裂口：[起點, 終點, 深度]；最後一個上面蓋著一踩就碎的薄殼 */
export const GAPS: [number, number, number][] = [[42, 46.4, 4.6], [139, 145.6, 5.4], [172, 190, 5.2]]
const PILLAR: [number, number, number][] = [[142.2, -3.4, 1.25]]
const center = (u: number) => (10 * Math.sin(u / 34) + 5 * Math.sin(u / 13 + 1)) * sm(8, 44, u)
const half = (u: number) => 7.2 + 1.8 * Math.sin(u / 21 + 2) + 5.5 * bump(u, 0, 13) + 4.5 * bump(u, 112, 15) + 7.5 * bump(u, 224, 20) - 2.6 * bump(u, 78, 9)
const tall = (u: number) => (6.6 + 1.1 * Math.sin(u / 17) + 7.4 * bump(u, 0, 13) + 3.4 * bump(u, 112, 15) + 6.5 * bump(u, 224, 20) - 2.2 * bump(u, 78, 9)) * (1 - .75 * sm(LEN - 14, LEN, u)) * (.3 + .7 * sm(-15, -9, u))
const wide = (u: number) => half(u) * (1 - .8 * sm(LEN - 12, LEN, u)) * (.35 + .65 * sm(-15.5, -8, u))
/** 沒有裂口時的地板走勢：慢慢往下，中段三階平台 */
const base = (u: number) => -9 * sm(20, 235, u) + 1.0 * (sm(73.6, 74.5, u) + sm(80, 80.9, u) + sm(86.4, 87.3, u)) - 3 * sm(94, 108, u)
const noise = (x: number, y: number) => Math.sin(x * .9 + 1.3 * Math.sin(y * .7)) * Math.sin(y * 1.1 + Math.sin(x * .6 + 2)) * .5 + Math.sin(x * 2.3 + y * 1.7) * Math.sin(y * 2.9 - x * .8) * .28

export interface Find { id: string; u: number; v: number; h: number; name: string; text: string; sp: number; spec: [number, number][] }
/** 洞裡的四個發現，說法對照地球與火星熔岩管的真實研究 */
export const FINDS: Find[] = [
  { id: 'rope', u: 62, v: 2.6, h: .3, name: '像繩子的岩石', sp: 2, text: '熔岩流過的皺褶。', spec: [[.2, .6], [.44, .4], [.73, .8]] },
  { id: 'drip', u: 113, v: -5, h: 1.0, name: '倒掛的熔岩', sp: 2, text: '還沒滴下就凝固了。', spec: [[.2, .55], [.41, .5], [.72, .7]] },
  { id: 'line', u: 158, v: 5.4, h: 1.2, name: '牆上的橫線', sp: 2, text: '熔岩河的水位線。', spec: [[.18, .4], [.46, .6], [.7, .9]] },
  { id: 'ice', u: 226, v: -3.2, h: 1.0, name: '地底的冰', sp: 4, text: '從沒照過太陽的冰。', spec: [[.31, .95], [.33, .8], [.62, .3]] },
]
Effect.ShadersStore.shaftVertexShader = `precision highp float;attribute vec3 position;attribute vec2 uv;uniform mat4 worldViewProjection;uniform vec3 eye;varying vec2 vU;varying vec3 vP;varying float vF;void main(){vU=uv;vP=position;float a=uv.x*6.2832;vF=abs(dot(vec3(cos(a),0.,sin(a)),normalize(eye-position)));gl_Position=worldViewProjection*vec4(position,1.);}`
Effect.ShadersStore.shaftFragmentShader = `precision highp float;varying vec2 vU;varying vec3 vP;varying float vF;uniform float uK;uniform float uT;
${TONE_GLSL}float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}
void main(){float a=(.35+.65*n(vec2(vU.x*22.,vU.y*2.+uT*.05)))*(.5+.7*n(vP.xz*.5+vec2(vP.y*.4-uT*.1,uT*.07)))*smoothstep(0.,.25,vU.y)*smoothstep(1.,.75,vU.y);gl_FragColor=vec4(tone(vec3(1.,.80,.60)*a*uK*smoothstep(0.,.75,vF)),1.);}`

interface Tile { u: number; v: number; y: number; m: Mesh; b: PhysicsBody | null; t: number; fall: number }
export class Cave {
  root: TransformNode; y0: number; on = false; lights: { p: Vector3; l: Lamp }[] = []; tiles: Tile[] = []; pitY: number; sky: Lamp; rope: TransformNode; deep: Lamp[] = []
  private rock!: MarsMat; private ice!: MarsMat; private beacon!: Mesh; private shaftM!: ShaderMaterial; private s: Scene; private built = false; private bodies: PhysicsBody[] = []; private t = 0; private lampM!: MarsMat; private shaft!: Mesh
  constructor(s: Scene, pitY: number) {
    this.s = s; this.pitY = pitY; this.y0 = pitY - 31; this.root = new TransformNode('cave', s); this.rope = new TransformNode('winch', s); this.sky = { pos: new Vector3(PIT[0], this.y0 + 19, PIT[1]), dir: new Vector3(.12, -1, .1).normalize(), cone: .86, color: new Color3(1, .84, .66), power: 0, range: 40, on: true }; G.lamps.push(this.sky)
    this.rim(); this.winch(); this.root.setEnabled(false)
  }
  toWorld(u: number, v: number, h = 0) { return new Vector3(PIT[0] + v, this.y0 + this.floor(u, v) + h, PIT[1] + u) }
  /** 以路中央為準的位置：v 往右為正 */
  spot(u: number, v: number, h = 0) { return this.toWorld(u, center(u) + v, h) }
  get ready() { return this.built }
  /** 掉進裂口時，爬回哪一邊（看面朝的方向） */
  ledge(p: Vector3, yaw: number) { const u = this.uOf(p), g = this.inGap(u); if (!g || p.y > this.y0 + base(u) - 1.4) return null; const t = Math.cos(yaw) >= 0 ? g[1] + 1.1 : g[0] - 1.1; return this.toWorld(t, center(t) + Math.max(-3, Math.min(3, this.vOf(p) - center(u))), .05) }
  /** 路中央的世界座標 */
  at(u: number, h = 0) { return this.toWorld(u, center(u), h) }
  uOf(p: Vector3) { return p.z - PIT[1] }
  vOf(p: Vector3) { return p.x - PIT[0] }
  height(x: number, z: number) { return this.y0 + this.floor(z - PIT[1], x - PIT[0]) }
  inGap(u: number) { return GAPS.find(g => u > g[0] - .3 && u < g[1] + .3) }
  private floor(u: number, v: number) {
    const c = center(u), w = wide(u), e = Math.abs(v - c) / Math.max(1, w); let y = base(u) + .20 * noise(u * .55, v * .6) * (1 - .7 * sm(ICE_U - 4, ICE_U + 6, u)) + .9 * sm(.72, 1.02, e) * (.7 + .5 * noise(u * .4, 3))
    const r = Math.hypot(u, v); y += 3.0 * Math.max(0, 1 - r / 9.5) ** 1.4 * (1 + .12 * noise(u * 2, v * 2))
    for (const [a, b, d] of GAPS) { const k = sm(a - .45, a + .45, u) * (1 - sm(b - .45, b + .45, u)); if (k > 0) { let q = d * k * (1 + .12 * noise(u, v)); for (const [pu, pv, pr] of PILLAR) { const s = Math.hypot(u - pu, v - c - pv); q *= sm(pr, pr + .7, s) } y -= q } }
    return y
  }
  /** 地面上的坑口：岩壁豎井，從平原往下看得到黑漆漆的洞 */
  private rim() {
    const s = this.s, r = rngOf(9), P: number[] = [], C: number[] = [], I: number[] = [], S = 72, prof: [number, number][] = [[12.5, -.05], [10.4, .10], [9.2, -.35], [8.3, -1.6], [7.7, -4.2], [7.4, -7.5], [7.6, -11], [8.0, -14.5], [8.6, -18.8], [9.3, -23.2]], K = Array.from({ length: S }, () => r())
    prof.forEach(([R, y], j) => { for (let i = 0; i < S; i++) { const a = i / S * 6.2832, n = Math.sin(a * 5 + 1) * .5 + Math.sin(a * 11 + j * .9) * .3 + (K[i] - .5) * .9, q = R * (1 + (j > 1 ? .055 : .02) * n); P.push(PIT[0] + Math.cos(a) * q, this.pitY + y + (j > 1 ? n * .35 : 0), PIT[1] + Math.sin(a) * q); const k = Math.max(.10, 1 - j * .10); C.push(k, k, k, 1) } })
    for (let j = 0; j < prof.length - 1; j++) for (let i = 0; i < S; i++) { const a = j * S + i, b = j * S + (i + 1) % S; I.push(a, a + S, b, b, a + S, b + S) }
    const vd = new VertexData(), N: number[] = []; VertexData.ComputeNormals(P, I, N); if (N[S * 5 * 3] * Math.cos(0) > 0) for (let i = 0; i < I.length; i += 3) { const t = I[i + 1]; I[i + 1] = I[i + 2]; I[i + 2] = t } VertexData.ComputeNormals(P, I, N); vd.positions = P; vd.indices = I; vd.normals = N; vd.colors = C
    this.rock = mat(s, 'caveRock', { color: [.86, .74, .68], rough: .96, dust: .34, cut: false }); new RockPlugin(this.rock, { tRock: tex(s, 'rock.webp'), tRockN: tex(s, 'rock_n.webp', 1, true) }); const m = this.shaftWall = new Mesh('pitwall', s); vd.applyToMesh(m); m.material = this.rock; m.receiveShadows = true; m.isPickable = false; m.freezeWorldMatrix(); m.doNotSyncBoundingInfo = true
    // 從地面往下看時的坑底；人在洞裡時收起來，才看得到天空
    const c = this.pitCap = new Mesh('pitcap', s), cv = new VertexData(), cp: number[] = [PIT[0], this.pitY - 19, PIT[1]], cc: number[] = [.02, .02, .02, 1], cn: number[] = [0, 1, 0], ci: number[] = []; for (let i = 0; i <= 32; i++) { const a = i / 32 * 6.2832; cp.push(PIT[0] + Math.cos(a) * 9.6, this.pitY - 18.6, PIT[1] + Math.sin(a) * 9.6); cc.push(.06, .055, .05, 1); cn.push(0, 1, 0); if (i) ci.push(0, i, i + 1) } cv.positions = cp; cv.normals = cn; cv.colors = cc; cv.indices = ci; cv.applyToMesh(c); c.material = this.rock; c.isPickable = false; c.freezeWorldMatrix()
  }
  shaftWall!: Mesh; pitCap!: Mesh
  /** 坑邊的捲揚機與垂下去的繩索 */
  private winch() {
    const K = new Kit({ alu: M.alu, dark: M.dark, orange: M.orange, white: M.white, lampG: M.lampG }), g = K.g, x = PIT[0] + 10.6, z = PIT[1], y = this.pitY; this.rope.position.set(x, y, z)
    for (const q of [-.7, .7]) { g.alu.tube([[.9, .02, q], [0, 1.7, q * .25]], .045, 8); g.alu.tube([[-.9, .02, q], [0, 1.7, q * .25]], .045, 8) } g.alu.tube([[0, 1.68, 0], [-3.4, 1.5, 0]], .05, 9); g.alu.tube([[.8, .5, 0], [-1.6, 1.58, 0]], .03, 7); g.dark.at(-3.4, 1.42, 0, Math.PI / 2).torus(.13, .03, 20, 7).end(); g.white.at(.7, .42, 0).box(.62, .5, .6, .04).end(); g.orange.at(.7, .72, 0).cylZ(.17, .5, 20).end(); g.lampG.at(.42, .5, .25).box(.02, .04, .06, .004).end(); g.orange.tube([[.55, .75, 0], [-.2, 1.72, 0], [-3.32, 1.56, 0], [-3.52, 1.4, 0], [-3.54, -8, 0], [-3.6, -16, 0], [-3.6, -27.4, 0]], .017, 6)
    for (const m of K.build('winch', this.s, this.rope)) { m.parent = this.rope }
    this.rope.setEnabled(false)
  }
  /** 第一次要用到時才建內部，不佔開場時間 */
  build(rocks: { clone: (t: number, n: string) => Mesh }) {
    if (this.built) return; this.built = true; const s = this.s, DU = .8, NF = 26, NA = 28, W = NF + NA, R = Math.ceil((LEN + 15) / DU), CH = 41
    this.ice = mat(s, 'caveIce', { color: [1.15, 1.42, 1.6], rough: .10, dust: 0, env: 1, cut: false }); new RockPlugin(this.ice, { tRock: tex(s, 'ice.webp'), tRockN: tex(s, 'rock_n.webp', 1, true) })
    const col = (n: Mesh, p: Vector3 | null = null) => { const sh = new PhysicsShapeMesh(n, s); sh.material = { friction: .85, restitution: 0 }; sh.filterMembershipMask = 1; const t = new TransformNode('caveB', s); if (p) t.position.copyFrom(p); const b = new PhysicsBody(t, PhysicsMotionType.STATIC, false, s); b.shape = sh; this.bodies.push(b) }
    const pt = (i: number, k: number): [Vector3, number] => {
      const u = -15 + i * DU, c = center(u), w = wide(u)
      if (k <= NF) { const v = c - w + 2 * w * k / NF, e = Math.abs(k / NF * 2 - 1); return [new Vector3(PIT[0] + v, this.y0 + this.floor(u, v), PIT[1] + u), 1 - .5 * sm(.7, 1, e)] }
      const a = (k - NF) / NA * Math.PI, si = Math.sin(a), n = 1 + (.085 * noise(u * .45 + k * .3, k * .55) + .035 * noise(u * 1.7, k * 1.3)) * Math.min(1, si * 3), v = c + w * Math.cos(a) * n, e0 = this.floor(u, c + w * Math.sign(Math.cos(a))), b = base(u), lines = .10 * Math.sin((si * tall(u)) * 5.2) * sm(.08, .2, si) * sm(.62, .4, si)
      return [new Vector3(PIT[0] + v + lines * -Math.sign(Math.cos(a)), this.y0 + b + tall(u) * Math.max(0, si) ** .82 * n + (e0 - b) * (1 - Math.min(1, si)) ** 5, PIT[1] + u), .5 + .5 * sm(0, .35, si)]
    }
    for (let q = 0; q * CH < R; q++) {
      const i0 = q * CH, i1 = Math.min(R, i0 + CH), P: number[] = [], C: number[] = [], I: number[] = [], w = W + 1; for (let i = i0; i <= i1; i++) for (let k = 0; k <= W; k++) { const [p, a] = pt(i, k === W ? 0 : k); P.push(p.x, p.y, p.z); C.push(a, a, a, 1) }
      for (let i = 0; i < i1 - i0; i++) for (let k = 0; k < W; k++) { const a = i * w + k, b = a + w, ux = -15 + (i0 + i + .5) * DU, kx = k - NF; if (kx > 0 && kx < NA && P[a * 3 + 1] > this.y0 + 7.6) { const X = P[a * 3] - PIT[0]; if (Math.hypot(ux, X) < 9.1) continue } I.push(a, b, a + 1, a + 1, b, b + 1) }
      // 端面用扇形封起來
      if (i0 === 0 || i1 === R) { const row = i0 === 0 ? 0 : i1 - i0, n0 = P.length / 3; let cx = 0, cy = 0; for (let k = 0; k < W; k++) { cx += P[(row * w + k) * 3]; cy += P[(row * w + k) * 3 + 1] } P.push(cx / W, cy / W, P[row * w * 3 + 2] + (row ? 1.2 : -1.2)); C.push(.5, .5, .5, 1); for (let k = 0; k < W; k++) row ? I.push(row * w + k, n0, row * w + k + 1) : I.push(row * w + k, row * w + k + 1, n0) }
      const N: number[] = []; VertexData.ComputeNormals(P, I, N); const mid = Math.floor(NF / 2) * 3 + 1; if (N[mid] < 0) { for (let i = 0; i < I.length; i += 3) { const t = I[i + 1]; I[i + 1] = I[i + 2]; I[i + 2] = t } for (let i = 0; i < N.length; i++) N[i] = -N[i] }
      for (const [ix, mt] of [[I, this.rock]] as [number[], MarsMat][]) { if (!ix.length) continue; const m = new Mesh('cave', s), vd = new VertexData(); vd.positions = P; vd.normals = N; vd.colors = C; vd.indices = ix; vd.applyToMesh(m); m.material = mt; m.isPickable = false; m.parent = this.root; m.freezeWorldMatrix(); m.receiveShadows = false; col(m) }
    }
    const r = rngOf(31), rnd = (a: number, b: number) => a + (b - a) * r(), T = new Array(16).fill(0), q = new Quaternion(), X = new Matrix(), inst = (m: Mesh, list: [Vector3, Vector3, number, number, number][]) => { const b: number[] = []; for (const [p, sc, a, e, c] of list) { Quaternion.RotationYawPitchRollToRef(a, e, c, q); Matrix.ComposeToRef(sc, q, p, X); X.copyToArray(T); b.push(...T) } m.thinInstanceSetBuffer('matrix', new Float32Array(b), 16, true); m.thinInstanceRefreshBoundingInfo(); m.parent = this.root; m.isPickable = false }
    // 落石：天窗下的岩堆最多，其餘沿牆腳
    for (let t = 0; t < 2; t++) { const L: [Vector3, Vector3, number, number, number][] = []; for (let i = 0; i < 130; i++) { const near = i < 60, u = near ? rnd(-9, 9) : rnd(10, LEN - 16), side = r() < .5 ? -1 : 1, v = near ? rnd(-8, 8) : center(u) + side * wide(u) * rnd(.74, .96); if (this.inGap(u) || (near && Math.hypot(u, v) < 2.4)) continue; const k = near ? rnd(.14, .5) : .16 + .9 * r() ** 3; L.push([this.toWorld(u, v, k * .22), new Vector3(k, k * rnd(.6, .9), k * rnd(.8, 1.2)), rnd(0, 6), rnd(-.4, .4), rnd(-.4, .4)]) } const m = rocks.clone(t, 'caveR'); m.material = this.rock; inst(m, L) }
    // 熔岩鐘乳與冰柱
    const cone = (n: string, mt: MarsMat, wob: number) => { const g = new Geo(), pr: [number, number][] = []; for (let i = 9; i >= 0; i--) { const t = i / 9; pr.push([(1 - t) ** 1.25 * (.13 + wob * Math.sin(i * 2.4)) + .008, -t]) } g.lathe(pr, 9, Math.PI * 2, 2); const m = g.mesh(n, s, mt, false); mt.backFaceCulling = false; return m }
    const roof = (u: number, a: number) => { const c = center(u), si = Math.sin(a), n = 1; return new Vector3(PIT[0] + c + wide(u) * Math.cos(a) * n * .97, this.y0 + base(u) + tall(u) * si ** .82 * .95, PIT[1] + u) }
    const D: [Vector3, Vector3, number, number, number][] = [], E: [Vector3, Vector3, number, number, number][] = []; for (let i = 0; i < 170; i++) { const u = i < 110 ? 112 + (r() + r() - 1) * 24 : rnd(14, 200), k = i < 110 ? rnd(.5, 1.9) : rnd(.25, .8); D.push([roof(u, rnd(.7, 2.44)), new Vector3(k * .8, k, k * .8), rnd(0, 6), rnd(-.1, .1), rnd(-.1, .1)]) } for (let i = 0; i < 120; i++) { const u = 222 + (r() + r() - 1) * 18, k = rnd(.6, 3.2); E.push([roof(u, rnd(.5, 2.64)), new Vector3(k * .55, k, k * .55), rnd(0, 6), rnd(-.05, .05), rnd(-.05, .05)]) }
    inst(cone('drips', this.rock, .02), D); inst(cone('icicle', this.ice, .012), E)
    // 地上往上長的冰柱
    const col3 = (list: { p: Vector3; h: number; w: number; bx: number; bz: number }[]) => { const P: number[] = [], C: number[] = [], I: number[] = [], RN = 11, SG = 11; for (const o of list) { const b = P.length / 3, ph = r() * 9; for (let j = 0; j <= RN; j++) { const t = j / RN, ax = o.p.x + o.bx * t * t * o.h, az = o.p.z + o.bz * t * t * o.h, R1 = o.w * ((1 - t) ** .75 * .82 + .5 * (1 - t) ** 7 + .05) * (1 + .13 * Math.sin(t * 15 + ph)); for (let i = 0; i < SG; i++) { const a = i / SG * 6.2832, q = R1 * (1 + .16 * Math.sin(a * 2 + ph + t * 2) + .10 * Math.sin(a * 5 + t * 6)); P.push(ax + Math.cos(a) * q, o.p.y + t * o.h, az + Math.sin(a) * q); const k = .55 + .45 * t; C.push(k, k, k, 1) } } for (let j = 0; j < RN; j++) for (let i = 0; i < SG; i++) { const c = b + j * SG + i, d = b + j * SG + (i + 1) % SG; I.push(c, c + SG, d, d, c + SG, d + SG) } const top = P.length / 3; P.push(o.p.x + o.bx * o.h, o.p.y + o.h * 1.015, o.p.z + o.bz * o.h); C.push(1, 1, 1, 1); for (let i = 0; i < SG; i++) I.push(b + RN * SG + i, top, b + RN * SG + (i + 1) % SG) } const N: number[] = []; VertexData.ComputeNormals(P, I, N); const o0 = list[0]; if (N[SG * 3 * 3] * (P[SG * 3 * 3] - o0.p.x) + N[SG * 9 + 2] * (P[SG * 9 + 2] - o0.p.z) < 0) { for (let i = 0; i < I.length; i += 3) { const t = I[i + 1]; I[i + 1] = I[i + 2]; I[i + 2] = t } for (let i = 0; i < N.length; i++) N[i] = -N[i] } const m = new Mesh('icecol', s), vd = new VertexData(); vd.positions = P; vd.normals = N; vd.colors = C; vd.indices = I; vd.applyToMesh(m); m.material = this.ice; m.isPickable = false; m.parent = this.root; m.freezeWorldMatrix(); return m }
    const cl: { p: Vector3; h: number; w: number; bx: number; bz: number }[] = []; for (let i = 0; i < 17; i++) { const u = rnd(211, 239), side = r() < .5 ? -1 : 1, v = center(u) + side * wide(u) * rnd(.42, .86), H = rnd(.7, 1) * (i < 5 ? 3.2 : 1.5), n = 3 + Math.floor(r() * 4); for (let k = 0; k < n; k++) { const a = r() * 6.28, d = k ? H * rnd(.12, .34) : 0, h = k ? H * rnd(.18, .62) : H; cl.push({ p: this.toWorld(u + Math.cos(a) * d, v + Math.sin(a) * d, -.12), h, w: h * rnd(.085, .14) + .05, bx: Math.sin(a) * .10 + rnd(-.05, .05), bz: Math.cos(a) * .10 + rnd(-.05, .05) }) } } col3(cl)
    // 冰面：比岩面高一點點，邊緣往下沉進岩石裡，交界自然不規則
    { const P: number[] = [], C: number[] = [], I: number[] = [], nu = 84, nv = 60, u0 = ICE_U - 4, u1 = LEN - 9; for (let j = 0; j <= nu; j++) for (let i = 0; i <= nv; i++) { const u = u0 + (u1 - u0) * j / nu, c = center(u), e = i / nv * 2 - 1, v = c + e * wide(u) * .98, w = .13 * noise(u * .55 + 3, v * .5) + .07 * noise(u * 1.7, v * 1.6), q = Math.max(Math.abs(e), 1 - (u - u0) / 7 * .9), y = .045 + .025 * noise(u * 2.2, v * 2.1) - .55 * sm(.58 + w, .86 + w, q); P.push(PIT[0] + v, this.y0 + this.floor(u, v) + y, PIT[1] + u); const k = .78 + .22 * noise(u * .8, v * .9); C.push(k, k, k, 1) } for (let j = 0; j < nu; j++) for (let i = 0; i < nv; i++) { const a = j * (nv + 1) + i, b = a + nv + 1; I.push(a, a + 1, b, a + 1, b + 1, b) } const N: number[] = []; VertexData.ComputeNormals(P, I, N); if (N[1] < 0) { for (let i = 0; i < I.length; i += 3) { const t = I[i + 1]; I[i + 1] = I[i + 2]; I[i + 2] = t } for (let i = 0; i < N.length; i++) N[i] = -N[i] } const m = new Mesh('icelake', s), vd = new VertexData(); vd.positions = P; vd.normals = N; vd.colors = C; vd.indices = I; vd.applyToMesh(m); m.material = this.ice; m.isPickable = false; m.parent = this.root; m.freezeWorldMatrix() }
    // 繩狀熔岩
    { const u = FINDS[0].u, g = new Geo(); for (let k = 0; k < 13; k++) { const pts: [number, number, number][] = []; for (let i = 0; i <= 14; i++) { const a = -1.15 + 2.3 * i / 14, R0 = .5 + k * .17 + .05 * Math.sin(i * 1.7 + k), p = this.toWorld(u - 1.3 + Math.cos(a) * R0, center(u) + FINDS[0].v + Math.sin(a) * R0 * 1.15, .03); pts.push([p.x, p.y - .17 * (Math.abs(i - 7) / 7) ** 5, p.z]) } g.tube(pts, .075 + .02 * Math.sin(k * 2), 7) } const m = g.mesh('ropy', s, this.rock, false); m.parent = this.root }
    // 薄殼地板
    const [a, b] = GAPS[2]; for (let i = 0; i < 6; i++) for (let k = -2; k <= 1; k++) { const u = a + 1.5 + i * 3, c = center(u), v = c + (k + .5) * 2.95; if (Math.abs(v - c) > wide(u) - 1) continue; const g = new Geo(); g.box(2.86, .26, 2.92, .07); const m = g.mesh('shell', s, this.rock, false); m.parent = this.root; const y = this.y0 + base(u) - .13 + .05 * Math.sin(i * 2 + k); m.position.set(PIT[0] + v, y, PIT[1] + u); m.rotation.y = .03 * Math.sin(i * 3 + k * 5); this.tiles.push({ u, v, y, m, b: null, t: 0, fall: 0 }) } void b
    // 光柱、照明燈、入口的氧氣瓶
    const L = new Mesh('shaft', s), lv = new VertexData(), lp: number[] = [], lu: number[] = [], li: number[] = []; for (let j = 0; j <= 1; j++) for (let i = 0; i <= 40; i++) { const t = i / 40 * 6.2832, R0 = j ? 6.4 : 4.6; lp.push(PIT[0] + Math.cos(t) * R0 + (j ? 0 : 2.4), this.y0 + (j ? 14.5 : .3), PIT[1] + Math.sin(t) * R0 + (j ? 0 : 2)); lu.push(i / 40, j) } for (let i = 0; i < 40; i++) li.push(i, i + 1, i + 42, i, i + 42, i + 41); lv.positions = lp; lv.uvs = lu; lv.indices = li; lv.applyToMesh(L); const sh = this.shaftM = toned(new ShaderMaterial('shaft', s, 'shaft', { attributes: ['position', 'uv'], uniforms: ['worldViewProjection', 'eye', 'uK', 'uT', ...TONE_U], needAlphaBlending: true })); sh.alphaMode = Constants.ALPHA_ADD; sh.backFaceCulling = false; sh.disableDepthWrite = true; L.material = sh; L.parent = this.root; L.isPickable = false; L.alphaIndex = 40; this.shaft = L
    this.lampM = mat(s, 'beaconM', { color: [.9, .85, .7], rough: .4, emissive: [6, 4.6, 2.9], dust: 0 }); const bg = new Geo().col(.12, .12, .13); for (let i = 0; i < 3; i++) { const t = i / 3 * 6.283; bg.tube([[0, .72, 0], [Math.cos(t) * .26, .01, Math.sin(t) * .26]], .014, 6) } bg.at(0, .76, 0).cyl(.075, .05, 16).end(); bg.at(0, 1.0, 0).cyl(.075, .035, 16).end(); this.beacon = bg.mesh('beaconT', s, M.white, false); const tg = new Geo(); tg.at(0, .88, 0).cyl(.06, .19, 16, .02).end(); const bl = tg.mesh('beaconL', s, this.lampM, false); this.glow = bl; for (const m of [this.beacon, bl]) { m.parent = this.root; m.isPickable = false; m.setEnabled(false) }
    const K = new Kit({ white: M.white, orange: M.orange, dark: M.dark, alu: M.alu, lampG: M.lampG }), o = this.toWorld(5.2, 6.2); K.at(o.x, o.y, o.z, 0, .6); K.g.white.at(0, .42, 0).cyl(.2, .8, 20, .05).end(); K.g.white.at(.46, .42, 0).cyl(.2, .8, 20, .05).end(); K.g.orange.at(0, .6, 0).cyl(.205, .1, 20).end(); K.g.orange.at(.46, .6, 0).cyl(.205, .1, 20).end(); K.g.dark.at(.23, .08, 0).box(.9, .12, .44, .02).end(); K.g.alu.tube([[0, .84, 0], [.1, .98, 0], [.36, .98, 0], [.46, .84, 0]], .02, 7, 1); K.g.lampG.at(.23, .5, -.21).box(.06, .03, .02, .004).end(); K.end(); for (const m of K.build('tanks', s, this.root, false)) m.parent = this.root
    for (const [u, v, c, p, rg] of [[222, -4, [.45, .8, 1], 1.7, 19], [231, 4, [.4, .75, 1], 1.2, 16]] as const) { const l: Lamp = { pos: this.toWorld(u, center(u) + v, 4.4), color: new Color3(c[0], c[1], c[2]), power: p, range: rg, on: false }; this.deep.push(l); G.lamps.push(l) }
    this.reset()
  }
  private glow!: Mesh
  get tank() { return this.toWorld(5.2, 6.2) }
  /** 薄殼復原 */
  reset() { for (const t of this.tiles) { if (!t.b) this.solid(t); t.t = t.fall = 0; t.m.position.y = t.y; t.m.rotation.x = t.m.rotation.z = 0; t.m.setEnabled(true) } }
  private solid(t: Tile) { const sh = new PhysicsShapeBox(Vector3.Zero(), Quaternion.Identity(), new Vector3(2.94, .26, 2.98), this.s); sh.filterMembershipMask = 1; const n = new TransformNode('tileB', this.s); n.position.set(PIT[0] + t.v, t.y, PIT[1] + t.u); t.b = new PhysicsBody(n, PhysicsMotionType.STATIC, false, this.s); t.b.shape = sh }
  setLights(ps: number[][]) { for (const o of this.lights) G.lamps.splice(G.lamps.indexOf(o.l), 1); this.lights = []; for (const p of ps) { const v = new Vector3(p[0], p[1], p[2]), l: Lamp = { pos: v.add(new Vector3(0, 1.05, 0)), color: new Color3(1, .84, .6), power: 5, range: 19, on: this.on }; this.lights.push({ p: v, l }); G.lamps.push(l) } if (!this.beacon) return; const b = new Float32Array(ps.length * 16); ps.forEach((p, i) => Matrix.Translation(p[0], p[1], p[2]).copyToArray(b, i * 16)); for (const m of [this.beacon, this.glow]) { m.setEnabled(ps.length > 0); if (ps.length) { m.thinInstanceSetBuffer('matrix', b, 16, false); m.alwaysSelectAsActiveMesh = true } } }
  show(on: boolean) { this.on = on; this.pitCap.setEnabled(!on); this.root.setEnabled(on); for (const o of this.lights) o.l.on = on; for (const l of this.deep) l.on = on; if (!on) this.sky.power = 0 }
  /** 每影格：天窗光、薄殼。回傳這一格碎掉幾片 */
  update(dt: number, hero: Vector3, grounded: boolean, day: number, crack: (p: Vector3, first: boolean) => void) {
    if (!this.on) return; this.t += dt; this.sky.power = 1.2 + 9 * day; this.shaftM.setFloat('uK', CLOSE * day + .012); this.shaftM.setFloat('uT', this.t); this.shaftM.setVector3('eye', this.s.activeCamera!.position)
    for (const t of this.tiles) {
      if (t.fall > 0) { t.fall += dt; if (t.fall < 2.4) { t.m.position.y = t.y - .5 * 3.71 * t.fall * t.fall; t.m.rotation.x = t.fall * .35 * Math.sin(t.u); t.m.rotation.z = t.fall * .3 * Math.cos(t.v) } else t.m.setEnabled(false); if (t.fall > 9 && Math.abs(hero.z - PIT[1] - t.u) > 9) { t.fall = t.t = 0; t.m.position.y = t.y; t.m.rotation.x = t.m.rotation.z = 0; t.m.setEnabled(true); this.solid(t) } continue }
      const on = grounded && Math.abs(hero.x - PIT[0] - t.v) < 1.5 && Math.abs(hero.z - PIT[1] - t.u) < 1.5 && hero.y > t.y - .3; if (on || t.t > 0) { if (t.t === 0) crack(new Vector3(PIT[0] + t.v, t.y + .15, PIT[1] + t.u), true); t.t += dt; t.m.position.y = t.y - .02 * Math.sin(t.t * 60) * t.t; if (t.t > .85) { t.fall = .001; t.b?.shape?.dispose(); t.b?.transformNode.dispose(); t.b?.dispose(); t.b = null; crack(new Vector3(PIT[0] + t.v, t.y, PIT[1] + t.u), false) } }
    }
  }
}
