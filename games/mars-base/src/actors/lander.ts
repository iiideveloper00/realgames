// 登陸艇與降落場的外觀。飛行規則在 game/landing.ts。
import type { Scene } from '@babylonjs/core/scene'
import { TransformNode } from '@babylonjs/core/Meshes/transformNode'
import type { Mesh } from '@babylonjs/core/Meshes/mesh'
import { Quaternion, Vector3 } from '@babylonjs/core/Maths/math.vector'
import { Color3 } from '@babylonjs/core/Maths/math.color'
import { ShaderMaterial } from '@babylonjs/core/Materials/shaderMaterial'
import { Effect } from '@babylonjs/core/Materials/effect'
import { Constants } from '@babylonjs/core/Engines/constants'
import { PhysicsBody } from '@babylonjs/core/Physics/v2/physicsBody'
import { PhysicsShapeCylinder } from '@babylonjs/core/Physics/v2/physicsShape'
import { PhysicsMotionType } from '@babylonjs/core/Physics/v2/IPhysicsEnginePlugin'
import { Geo, Kit } from '../geo'
import { M, stick, wrapOn } from '../mats'
import { G, Lamp, mat, MarsMat } from '../world/materials'
import type { Terrain } from '../world/terrain'
import { TONE_GLSL, TONE_U, toned } from '../world/tone'

Effect.ShadersStore.jetVertexShader = `precision highp float;attribute vec3 position;attribute vec3 normal;attribute vec2 uv;uniform mat4 worldViewProjection;uniform mat4 world;uniform vec3 eye;varying vec2 vU;varying float vF;void main(){vec3 p=(world*vec4(position,1.)).xyz;vF=abs(dot(normalize(mat3(world)*normal),normalize(eye-p)));vU=vec2(uv.x,position.y);gl_Position=worldViewProjection*vec4(position,1.);}`
Effect.ShadersStore.jetFragmentShader = `precision highp float;varying vec2 vU;varying float vF;uniform float uK;uniform float uT;${TONE_GLSL}void main(){float y=-vU.y;float core=pow(vF,2.2);float a=core*(1.-smoothstep(.25,1.,y))*(.75+.25*sin(y*38.-uT*70.));vec3 c=mix(vec3(.55,.75,1.6),vec3(1.7,.85,.42),smoothstep(.0,.65,y));gl_FragColor=vec4(tone(c*a*uK*2.2),1.);}`

/** 降落規則要用到的飛行器介面：登陸艇和火箭助推器都符合 */
export interface Craft { root: TransformNode; meshes: Mesh[]; thr: number; set(p: Vector3, pitch: number, roll: number): void; update(dt: number, eye: Vector3): void; settle(T: Terrain, x: number, z: number): void; free(): void; dispose(): void }
/** 小型登陸艇：錐形乘員艙、金箔推進段、四隻可收放的腳、四具噴嘴 */
export class Lander {
  root: TransformNode; meshes: Mesh[] = []; thr = 0; lamp: Lamp; body: PhysicsBody | null = null; door: TransformNode; private jets: Mesh; private jm: ShaderMaterial; private glow: MarsMat; t = 0
  constructor(private s: Scene) {
    const r = this.root = new TransformNode('lander', s); r.rotationQuaternion = new Quaternion(); const L = this.glow = mat(s, 'landGlow', { color: [.5, .5, .48], rough: .4, emissive: [2.2, 1.5, .85], dust: 0 }), K = new Kit({ hull: M.hull, white: M.white, alu: M.alu, dark: M.dark, foil: M.foil, orange: M.orange, glow: L, decal: M.decal }, { hull: .4, foil: 1.2 }), g = K.g
    g.foil.at(0, 1.45, 0).lathe([[0, -.45], [1.55, -.45], [1.72, -.25], [1.72, .35], [1.6, .45]], 28).end(); g.hull.at(0, 1.92, 0).lathe([[1.62, 0], [1.70, .06], [1.60, .85], [1.22, 1.62], [.78, 2.05], [.6, 2.14], [0, 2.16]], 36, Math.PI * 2, .35).end(); g.orange.at(0, 2.0, 0).lathe([[1.702, 0], [1.704, .02], [1.697, .10], [1.692, .11]], 36).end(); g.alu.at(0, 4.08, 0).lathe([[.62, 0], [.62, .12], [.5, .2], [0, .2]], 24).end(); g.alu.at(0, 1.92, 0).torus(1.71, .035, 40, 6).end()
    for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + Math.PI / 4; K.at(0, 0, 0, 0, a); g.alu.tube([[1.55, 1.75, 0], [2.65, .16, 0]], .065, 9); g.alu.tube([[1.5, 1.1, -.55], [2.4, .46, -.03]], .035, 7); g.alu.tube([[1.5, 1.1, .55], [2.4, .46, .03]], .035, 7); g.alu.at(2.68, .07, 0).lathe([[0, 0], [.38, 0], [.42, .05], [.36, .075], [.12, .12], [0, .13]], 22).end(); g.dark.at(.85, .92, 0).lathe([[.10, .16], [.16, .02], [.26, -.22], [.33, -.42], [.31, -.42], [.23, -.2], [.12, .04]], 18).end(); K.end() }
    for (const a of [.62, 2.52, 3.76, 5.66]) { K.at(0, 2.75, 0, 0, a); g.dark.at(1.36, .1, 0, 0, 0, -Math.PI / 2 + .42).lathe([[.17, 0], [.25, 0], [.27, .03], [.25, .05], [.19, .05], [.18, .02]], 22).end(); g.glow.at(1.372, .105, 0, 0, 0, -Math.PI / 2 + .42).lathe([[.185, 0], [0, .01]], 18).end(); K.end() }
    // 推進段：直肋、上下框、球形燃料槽、固定帶；腳架：避震筒、金箔包覆、腳墊螺絲
    for (let i = 0; i < 16; i++) { const a = (i + .5) / 16 * 6.2832; K.at(0, 0, 0, 0, a); g.alu.at(1.735, 1.50, 0).box(.03, .60, .045, .008).end(); g.dark.bolts([[1.735, 1.80, 0]], .016, .012); if (i % 4 === 1) g.dark.at(1.74, 1.42, .30).box(.03, .20, .26, .01).end(); K.end() } for (const y of [1.21, 1.80]) g.alu.at(0, y, 0).torus(1.735, .018, 44, 6).end()
    for (let i = 0; i < 4; i++) {
      const a = i * Math.PI / 2; K.at(0, 0, 0, 0, a); g.white.at(1.62, 1.22, 0).sphere(.34, 22).end(); g.alu.at(1.62, 1.22, 0).torus(.345, .014, 30, 6).end(); g.dark.at(1.62, .90, 0).cyl(.06, .08, 14).end(); g.dark.tube([[1.62, .88, 0], [1.3, .78, .1], [.9, .95, .2]], .022, 6, 2); K.end()
      K.at(0, 0, 0, 0, a + Math.PI / 4); g.foil.tube([[1.55, 1.75, 0], [2.0, 1.103, 0]], .092, 10); g.dark.tube([[2.0, 1.103, 0], [2.07, 1.002, 0]], .098, 12); g.dark.tube([[2.5, .376, 0], [2.6, .232, 0]], .08, 12); g.alu.at(2.68, .10, 0).bolts(Array.from({ length: 8 }, (_, k) => [Math.cos(k * .785) * .30, .02, Math.sin(k * .785) * .30] as [number, number, number]), .018, .014).end(); g.dark.tube([[1.62, 1.52, .09], [2.1, .87, .08], [2.55, .24, .07]], .012, 5); for (const y of [.62, .70, .80]) g.dark.at(.85, y, 0).torus(.33 - (y - .5) * .44, .012, 20, 5).end(); K.end()
    }
    // 乘員艙：圓窗、扶手、對接環螺絲、徽章與基地名稱
    for (const [a, y] of [[-.35, 2.95], [.0, 2.95], [Math.PI, 2.95], [Math.PI + .35, 2.95]] as const) { K.at(0, y, 0, 0, a); K.at(1.44, 0, 0, 0, 0, -Math.PI / 2 + .47); g.alu.at(0, .0, 0).torus(.17, .028, 26, 7).end(); g.dark.at(0, -.01, 0).cyl(.165, .02, 24).end(); g.white.bolts(Array.from({ length: 10 }, (_, k) => [Math.cos(k * .628) * .215, .0, Math.sin(k * .628) * .215] as [number, number, number]), .011, .016); K.end(); K.end() }
    for (const a of [0, Math.PI]) wrapOn(g.decal, 'name', a, 2.42, 1.69, 1.9, 0, .12); for (const a of [Math.PI / 2, -2.3]) wrapOn(g.decal, 'badge', a, 2.45, 1.69, .46, 0, .12); for (const a of [.62, 2.52, 3.76, 5.66]) wrapOn(g.decal, 'stripe', -a, 1.985, 1.712, .5)
    for (const x of [-1, 1]) { g.alu.tube([[x * .66, 2.05, -1.60], [x * .69, 2.08, -1.70], [x * .66, 3.05, -1.44], [x * .62, 3.10, -1.33]], .018, 7, 1); g.dark.at(x * .47, 2.95, -1.56, .2).box(.05, .16, .10, .012).end(); g.dark.at(x * .47, 2.35, -1.66, .2).box(.05, .16, .10, .012).end() } g.alu.bolts(Array.from({ length: 14 }, (_, i) => [Math.cos(i / 14 * 6.283) * .56, 4.20, Math.sin(i / 14 * 6.283) * .56] as [number, number, number]), .02, .016)
    stick(g.decal, 'arrow', -.14, 2.42, -1.712, .2, 0, .40); stick(g.decal, 'hand', 0, 3.10, -1.578, .2, 0, .46); g.dark.at(0, 1.98, -1.80).box(.86, .04, .30, .01).end(); for (let i = 0; i < 5; i++) g.alu.at(0, 2.004, -1.69 - i * .05).slab(.82, .008, .012).end()
    // 艙門朝 -z，梯子
    g.dark.at(0, 2.66, -1.46, .2).box(1.0, 1.22, .30, .12).end(); g.white.at(0, 2.66, -1.58, .2).box(.84, 1.06, .12, .1).end(); g.alu.at(0, 2.86, -1.62, Math.PI / 2 + .2).torus(.2, .035, 28, 7).end(); g.dark.at(0, 2.86, -1.61, .2).cylZ(.19, .06, 24).end(); g.orange.at(.3, 2.5, -1.71, .2).box(.05, .22, .05, .015).end(); g.glow.at(0, 3.32, -1.42).box(.4, .05, .06, .015).end(); for (const x of [-.24, .24]) g.alu.tube([[x, 2.1, -1.72], [x, .12, -2.35]], .024, 7); for (let i = 0; i < 6; i++) g.alu.tube([[-.24, .4 + i * .3, -2.26 + i * .095], [.24, .4 + i * .3, -2.26 + i * .095]], .016, 6)
    g.alu.tube([[.35, 4.1, .2], [.35, 5.1, .2]], .018, 6); g.white.at(-.35, 4.35, .1, .7).lathe([[0, 0], [.14, .02], [.26, .08], [.33, .15], [.34, .15], [.265, .065], [.14, 0], [0, -.015]], 24).end(); this.meshes = K.build('lander', s, r)
    this.door = new TransformNode('ldoor', s); this.door.parent = r
    const jg = new Geo(); for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + Math.PI / 4; jg.at(Math.cos(a) * .85, 0, Math.sin(a) * .85).lathe([[.30, 0], [.36, -.18], [.30, -.5], [.16, -.8], [.02, -1]], 16, Math.PI * 2, 2).end() }
    const jm = this.jm = toned(new ShaderMaterial('jet', s, 'jet', { attributes: ['position', 'normal', 'uv'], uniforms: ['worldViewProjection', 'world', 'eye', 'uK', 'uT', ...TONE_U], needAlphaBlending: true })); jm.alphaMode = Constants.ALPHA_ADD; jm.backFaceCulling = false; jm.disableDepthWrite = true; this.jets = jg.mesh('jets', s, jm, false); this.jets.parent = r; this.jets.position.y = .5; this.jets.alphaIndex = 70; this.jets.setEnabled(false)
    this.lamp = { pos: new Vector3(), color: new Color3(1, .72, .45), power: 0, range: 34, on: true }; G.lamps.push(this.lamp)
  }
  set(p: Vector3, pitch: number, roll: number) { this.root.position.copyFrom(p); Quaternion.RotationYawPitchRollToRef(0, pitch, roll, this.root.rotationQuaternion!) }
  update(dt: number, eye: Vector3) { this.t += dt; const on = this.thr > .03; if (this.jets.isEnabled() !== on) this.jets.setEnabled(on); if (on) { this.jets.scaling.set(1, 1.2 + this.thr * 3.4 + Math.sin(this.t * 61) * .22, 1); this.jm.setFloat('uK', this.thr); this.jm.setFloat('uT', this.t); this.jm.setVector3('eye', eye) } this.lamp.power = this.thr * 26; this.lamp.pos.copyFrom(this.root.position).addInPlaceFromFloats(0, -.6, 0) }
  /** 停穩後才有碰撞 */
  settle(T: Terrain, x: number, z: number) { this.thr = 0; this.jets.setEnabled(false); this.lamp.power = 0; this.set(new Vector3(x, T.surface(x, z) + .10, z), 0, 0); this.free(); const sh = new PhysicsShapeCylinder(new Vector3(0, .9, 0), new Vector3(0, 4.2, 0), 1.7, this.s); sh.filterMembershipMask = 1; const n = new TransformNode('landB', this.s); n.position.copyFrom(this.root.position); this.body = new PhysicsBody(n, PhysicsMotionType.STATIC, false, this.s); this.body.shape = sh; this.update(0, this.root.position) }
  free() { if (this.body) { this.body.shape?.dispose(); this.body.transformNode.dispose(); this.body.dispose(); this.body = null } }
  dispose() { this.free(); G.lamps.splice(G.lamps.indexOf(this.lamp), 1); this.root.dispose(); this.jm.dispose(); this.glow.dispose() }
}
/** 降落場：燒結過的火星磚、導引燈。燈一盞一盞架起來 */
export class Pad {
  root: TransformNode; meshes: Mesh[] = []; posts: { p: Vector3; m: TransformNode; ms: Mesh[] }[] = []; glow: MarsMat; tiles: Mesh[]; /** 四盞都架好後改畫這一份：每種材質只畫一次 */ private all: Mesh[]
  constructor(s: Scene, T: Terrain, public x: number, public z: number, fuel=false) {
    const r = this.root = new TransformNode('pad', s); r.position.set(x, T.surface(x, z), z); this.glow = mat(s, 'padGlow', { color: [.4, .5, .4], rough: .4, emissive: [.4, 2.4, 1.3], dust: 0 })
    const K = new Kit({ dark: M.dark, white: M.white, orange: M.orange }), g = K.g, R = .92; for (let q = -5; q <= 5; q++) for (let k = -5; k <= 5; k++) { const X = R * 1.732 * (q + k / 2), Z = R * 1.5 * k, d = Math.hypot(X, Z); if (d > 7.2) continue; g.dark.at(X, .02, Z, 0, Math.PI / 6).cyl(R * .97, .09, 6, .02).end() }
    for (let i = 0; i < 24; i++) { const a = i / 24 * 6.283; if (i % 6 === 0) continue; g.white.at(Math.cos(a) * 5.2, .07, Math.sin(a) * 5.2, 0, -a).box(.16, .012, 1.1, .004).end() } g.white.at(0, .07, 0).box(.18, .012, 2.6, .004).end(); g.white.at(0, .071, 0).box(2.6, .012, .18, .004).end(); for (let i = 0; i < 4; i++) { const a = i / 4 * 6.283; g.orange.at(Math.cos(a) * 6.3, .07, Math.sin(a) * 6.3, 0, -a).box(.7, .012, .22, .004).end() }
    if(fuel){
      // 接到加水點的雙管與快拆閥，沿地表取高，合進原本的停機坪批次。
      const ground=(u:number,v:number)=>T.surface(x+u,z+v)-r.position.y
      for(const side of [-1,1]){
        const hose:[number,number,number][]=[]
        for(let i=0;i<=32;i++){
          const t=i/32,u=6.48+6*t-1.42*Math.sin(t*6.28)+side*.109,v=5.7+3*t+1.66*Math.sin(t*4.7)-side*.096
          hose.push([u,ground(u,v)+.073,v])
        }
        g.dark.tube(hose,.084,8)
        for(const [u,h,v] of [hose[0],hose[32]]){
          g.dark.at(u,h+.17,v).cyl(.107,.52,10).end()
          g.white.at(u,h+.41,v).cyl(.135,.16,10).end()
          g.orange.at(u,h+.57,v).torus(.119,.025,14,5).end()
          g.dark.at(u,h+.51,v).cyl(.035,.15,8).end()
          g.orange.at(u,h+.57,v).cylX(.018,.24,6).end()
        }
      }
    }
    this.tiles = K.build('padT', s, r, false); this.meshes.push(...this.tiles)
    const A = new Kit({ alu: M.alu, orange: M.orange, glow: this.glow }), lit = (P: typeof A) => { for (let k = 0; k < 3; k++) { const b = k / 3 * 6.283; P.g.alu.tube([[0, .5, 0], [Math.cos(b) * .28, .02, Math.sin(b) * .28]], .018, 6) } P.g.alu.at(0, .8, 0).cyl(.03, .7, 10).end(); P.g.orange.at(0, 1.02, 0).cyl(.075, .08, 14).end(); P.g.glow.at(0, 1.17, 0).cyl(.07, .2, 14, .03).end() }
    for (let i = 0; i < 4; i++) { const a = i / 4 * 6.283 + .785, X = Math.cos(a) * 7.9, Z = Math.sin(a) * 7.9, n = new TransformNode('post', s); n.parent = r; n.position.set(X, T.surface(x + X, z + Z) - r.position.y, Z); const P = new Kit({ alu: M.alu, orange: M.orange, glow: this.glow }); lit(P); A.at(X, n.position.y, Z); lit(A); A.end(); const ms = P.build('post', s, n, false); this.meshes.push(...ms); this.posts.push({ p: r.position.add(new Vector3(X, n.position.y, Z)), m: n, ms }) } this.all = A.build('posts', s, r, false); this.meshes.push(...this.all); for (const m of this.all) m.setEnabled(false)
  }
  /** n 盞燈已經架好；tiles：磚鋪好了沒 */
  show(n: number, tiles: boolean) { this.posts.forEach((o, i) => o.m.setEnabled(i < n && n < 4)); for (const m of this.all) m.setEnabled(n >= 4); for (const m of this.tiles) m.setEnabled(tiles) }
  update(t: number, night: number) { const k = (.35 + .65 * night) * (.6 + .4 * Math.sin(t * 4)); this.glow.emissiveColor.set(.5 * k, 3.2 * k, 1.7 * k) }
}
