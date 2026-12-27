// 隕石雨：天上拖著光的石頭、地上先亮起的紅圈、落地的震波，還有燙得發亮的碎片。每日任務和夜裡的流星共用。
import { Matrix, Quaternion, Vector3 } from '@babylonjs/core/Maths/math.vector'
import { Color3 } from '@babylonjs/core/Maths/math.color'
import type { Scene } from '@babylonjs/core/scene'
import type { Mesh } from '@babylonjs/core/Meshes/mesh'
import '@babylonjs/core/Meshes/thinInstanceMesh'
import { ShaderMaterial } from '@babylonjs/core/Materials/shaderMaterial'
import { Effect } from '@babylonjs/core/Materials/effect'
import { Constants } from '@babylonjs/core/Engines/constants'
import type { Game } from './game'
import { Geo } from '../geo'
import { G, Lamp, mat, MarsMat } from '../world/materials'
import { TONE_GLSL, TONE_U, toned } from '../world/tone'

Effect.ShadersStore.streakVertexShader = `precision highp float;attribute vec3 position;attribute vec4 color;
#include<instancesDeclaration>
uniform mat4 viewProjection;varying vec3 vC;
void main(){
#include<instancesVertex>
vC=color.rgb;gl_Position=viewProjection*finalWorld*vec4(position,1.);}`
Effect.ShadersStore.streakFragmentShader = `precision highp float;varying vec3 vC;${TONE_GLSL}void main(){gl_FragColor=vec4(tone(vC*vec3(7.,3.9,2.1)),vC.r);}`

interface Rock { at: Vector3; t: number; T: number; r: number; boom: boolean }
interface Bit { p: Vector3; v: Vector3; t: number; s: number; rest: boolean; rot: number }
const V = (x: number, y: number, z: number) => new Vector3(x, y, z), TAU = Math.PI * 2, ZERO = new Float32Array(16)
/** 碎片落地後還燙著的秒數，這段時間撿到算兩分 */
export const HOT = 13
/** 一道往天上拖的光：越往後越細、越暗（頂點色乘上自發光） */
export function streakMesh(s: Scene) {
  const a = new Geo(); a.col(1, 1, 1).lathe([[0, -1.1], [.55, -.7], [.75, 0], [.46, 5], [.16, 17], [0, 34]], 10, TAU, 2); const n = a.p.length / 3; for (let i = 0; i < n; i++) { const y = a.p[i * 3 + 1], b = Math.exp(-Math.max(0, y) / 8); a.c[i * 4] = b; a.c[i * 4 + 1] = b * b; a.c[i * 4 + 2] = b * b * b }
  const k = toned(new ShaderMaterial('streak', s, 'streak', { attributes: ['position', 'color'], uniforms: ['world', 'viewProjection', ...TONE_U], needAlphaBlending: true })); k.alphaMode = Constants.ALPHA_ADD; k.disableDepthWrite = true; const m = a.mesh('streak', s, k, false); m.alphaIndex = 60; return { m, k }
}
export class Shower {
  rocks: Rock[] = []; bits: Bit[] = []; hits = 0; private dir: Vector3; private q: Quaternion; private ms: Mesh[] = []; private mats: (MarsMat | ShaderMaterial)[] = []; private streak!: Mesh; private ring!: Mesh; private hot!: Mesh; private cold!: Mesh; private lamp: Lamp; private B: Record<string, Float32Array> = {}; private safe = 0; calm = 0
  constructor(private g: Game, ang: number, private onHit: () => void = () => {}) {
    const s = g.w.scene, m = (n: string, o: Parameters<typeof mat>[2]) => { const x = mat(s, n, o); this.mats.push(x); return x }
    this.dir = V(Math.cos(ang) * .52, .85, Math.sin(ang) * .52).normalize(); this.q = Quaternion.FromUnitVectorsToRef(Vector3.Up(), this.dir, new Quaternion())
    const st = streakMesh(s); this.streak = st.m; this.mats.push(st.k)
    const b = new Geo(); b.lathe([[.93, .02], [.93, .10], [1, .10], [1, .02]], 40, TAU, 2); b.lathe([[.0, .03], [.05, .05], [.05, .03]], 12); this.ring = b.mesh('danger', s, g.noM, false)
    const c = (n: string, o: Parameters<typeof mat>[2]) => { const r = g.w.rocks.clone(2, n), x = m(n, o); r.material = x; r.isPickable = false; return r }; this.hot = c('hotbit', { color: [.2, .07, .03], rough: .7, emissive: [5.5, 1.35, .22], dust: 0 }); this.cold = c('coldbit', { color: [.15, .14, .14], rough: .3, metal: .85, dust: .1 })
    for (const o of [this.streak, this.ring, this.hot, this.cold]) { this.ms.push(o); o.alwaysSelectAsActiveMesh = true; o.doNotSyncBoundingInfo = true; const f = this.B[o.name] = new Float32Array(16 * 48); f.set(ZERO); o.thinInstanceSetBuffer('matrix', f, 16, false); o.forcedInstanceCount = 1; o.isReady(true, true); o.forcedInstanceCount = 0 /* 開場黑幕時先把著色器做好，第一顆落地時才不會頓 */; o.thinInstanceCount = 0; o.setEnabled(false) }
    this.lamp = { pos: V(0, -99, 0), color: new Color3(1, .5, .2), power: 0, range: 46, on: true }; G.lamps.push(this.lamp)
  }
  /** r：震波半徑；T：從紅圈亮起到落地的秒數 */
  drop(x: number, z: number, r: number, T = 2.1) { if (this.rocks.length > 20) return; this.rocks.push({ at: V(x, this.g.w.terrain.surface(x, z), z), t: T, T, r, boom: false }); if (r > 0) this.g.snd.whistle() }
  // 夜空與每日共用這段寫入流程。直接寫既有的實例緩衝，不逐顆建立矩陣陣列。
  private matrix = Matrix.Identity()
  private scale = new Vector3()
  private pos = new Vector3()
  private rot = new Quaternion()
  private write(m: Mesh, index: number, scale: Vector3, q: Quaternion, p: Vector3) {
    if (index >= 48) return
    Matrix.ComposeToRef(scale, q, p, this.matrix)
    this.matrix.copyToArray(this.B[m.name], index * 16)
  }
  private put(m: Mesh, n: number) {
    if (m.isEnabled() !== (n > 0)) m.setEnabled(n > 0)
    if (!n) return
    m.thinInstanceCount = Math.min(n, 48)
    m.thinInstanceBufferUpdated('matrix')
  }
  hide() {
    this.rocks.length = this.bits.length = 0
    for (const m of this.ms) m.setEnabled(false)
    this.lamp.power = 0
  }
  update(dt: number) {
    const g = this.g, T = g.w.terrain
    let S = 0, R = 0, H = 0, C = 0
    this.safe -= dt; this.calm -= dt; this.lamp.power *= Math.exp(-dt * 6)
    for (let i = this.rocks.length - 1; i >= 0; i--) {
      const o = this.rocks[i]; o.t -= dt; if (o.t <= 0) { this.rocks.splice(i, 1); if (o.r > 0) this.boom(o); continue }
      const k = o.r > 0 ? .55 + o.r * .11 : .8; this.write(this.streak, S++, this.scale.setAll(k), this.q, this.pos.copyFrom(this.dir).scaleInPlace(o.t * 95).addInPlace(o.at))
      if (o.r > 0) { const u = 1 - o.t / o.T, r = o.r * (1 + .22 * Math.sin(u * u * 38) * (1 - u * .4)), n = T.normal(o.at.x, o.at.z, this.pos, 2)
        const q = Quaternion.FromUnitVectorsToRef(Vector3.UpReadOnly, n, this.rot), r2 = r * Math.max(.06, 1 - u)
        this.pos.copyFrom(o.at).y += .12
        this.write(this.ring, R++, this.scale.set(r, 1, r), q, this.pos)
        this.write(this.ring, R++, this.scale.set(r2, 1, r2), q, this.pos)
      }
    }
    this.put(this.streak, S); this.put(this.ring, R)
    for (const b of this.bits) {
      b.t += dt; if (!b.rest) { b.v.y -= 3.71 * dt; b.v.scaleAndAddToRef(dt, b.p); b.rot += dt * 6; const y = T.surface(b.p.x, b.p.z) + b.s * .45; if (b.p.y < y) { b.p.y = y; if (b.v.y < -1.1) { b.v.y *= -.32; b.v.x *= .5; b.v.z *= .5; g.w.dust.step(b.p, .25) } else b.rest = true } }
      Quaternion.RotationYawPitchRollToRef(b.rot, b.rot * .6, .4, this.rot)
      const hot = b.t < HOT
      this.write(hot ? this.hot : this.cold, hot ? H++ : C++, this.scale.set(b.s, b.s * .8, b.s * 1.1), this.rot, b.p)
      if (b.t < HOT && Math.random() < dt * 1.6) g.w.dust.puff(b.p.x, b.p.y + .15, b.p.z, 0, .7, 0, { s: .12, gs: .4, a: .12, c: 1.6, life: 1.4, g: -.1 })
    }
    this.put(this.hot, H); this.put(this.cold, C)
  }
  private boom(o: Rock) {
    const g = this.g, w = g.w, p = o.at, c = g.mode === 'drive' ? g.rover.root.absolutePosition : g.hero.pos, d = Math.hypot(c.x - p.x, c.z - p.z), big = o.r / 6
    g.snd.boom(d); g.jolt(Math.min(1.1, 9 * big / (4 + d))); this.lamp.pos.copyFrom(p).addInPlaceFromFloats(0, 2.2, 0); this.lamp.power = 26
    for (let i = 0; i < 34; i++) { const a = Math.random() * TAU, v = 3 + Math.random() * 7; w.dust.puff(p.x + Math.cos(a) * .6, p.y + .3, p.z + Math.sin(a) * .6, Math.cos(a) * v, 1.5 + Math.random() * 7 * big, Math.sin(a) * v, { s: .6 + big * .5, gs: 2.2, a: .34, life: 1.4 + Math.random() * 1.6, g: 1.5, drag: 1.1 }) }
    for (let i = 0; i < 22; i++) { const a = i / 22 * TAU; w.dust.puff(p.x + Math.cos(a) * o.r * .5, p.y + .2, p.z + Math.sin(a) * o.r * .5, Math.cos(a) * 9, .4, Math.sin(a) * 9, { s: .5, gs: 1.8, a: .22, life: 1, g: .8, drag: 1.6 }) }
    const n = 1 + Math.round(big * 1.4 + Math.random()); for (let i = 0; i < n && this.bits.length < 44; i++) { const a = Math.random() * TAU, v = 1.2 + Math.random() * 3; this.bits.push({ p: p.add(V(0, .4, 0)), v: V(Math.cos(a) * v, 3 + Math.random() * 2.6, Math.sin(a) * v), t: 0, s: .20 + Math.random() * .12, rest: false, rot: a }) }
    // 震波：車子被掀起來，走路會被推開；連續兩秒內只算一次
    if (d < o.r + 1.5 && this.safe <= 0) { this.safe = 3; this.calm = 5; this.hits++; const x = (c.x - p.x) / (d || 1), z = (c.z - p.z) / (d || 1), k = 1.15 - .5 * d / (o.r + 1.5); if (g.mode === 'drive') g.rover.body.applyImpulse(V(x * 3000 * k, 2500 * k, z * 3000 * k), g.rover.root.absolutePosition.add(V(-x * .12, .2, -z * .12))); else if (g.mode === 'walk') g.hero.ctl.setVelocity(V(x * 5.5 * k, 3.6 * k, z * 5.5 * k)); g.hud.flash(.25, .1); g.after(90, () => g.hud.flash(0, .5)); this.onHit() }
  }
  /** 撿起身邊的碎片，回傳分數 */
  pick(c: Vector3, r: number) { let n = 0, hot = 0; let keep = 0
    for (const b of this.bits) {
      if (b.t < .5 || (b.p.x - c.x) ** 2 + (b.p.z - c.z) ** 2 > r * r || Math.abs(b.p.y - c.y) > 3) { this.bits[keep++] = b; continue }
      if (b.t < HOT) { n += 2; hot++ } else n++
    }
    this.bits.length = keep
    return { n, hot } }
  /** 離玩家最近的一塊，先挑還燙著的 */
  nearest(c: Vector3) { let k = 1e9, b: Bit | null = null; for (const o of this.bits) { const d = Math.hypot(o.p.x - c.x, o.p.z - c.z) + (o.t < HOT ? 0 : 45); if (d < k) { k = d; b = o } } return b }
  dispose() { for (const m of this.ms) m.dispose(); for (const m of this.mats) m.dispose(); G.lamps = G.lamps.filter(l => l !== this.lamp) }
}
