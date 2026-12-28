// 太空人：Havok 角色控制器＋程序化步態。腳掌在著地期間鎖在世界座標（反向運動學），所以不會滑步。
import { have } from '../env'
import { Scene } from '@babylonjs/core/scene'
import { TransformNode } from '@babylonjs/core/Meshes/transformNode'
import { Mesh } from '@babylonjs/core/Meshes/mesh'
import { VertexData } from '@babylonjs/core/Meshes/mesh.vertexData'
import { Matrix, Quaternion, Vector3 } from '@babylonjs/core/Maths/math.vector'
import { Color3 } from '@babylonjs/core/Maths/math.color'
import { Skeleton } from '@babylonjs/core/Bones/skeleton'
import { Bone } from '@babylonjs/core/Bones/bone'
import { PhysicsCharacterController, CharacterSupportedState } from '@babylonjs/core/Physics/v2/characterController'
import { buildSuit } from './suit'
import { Geo } from '../geo'
import { G, Lamp, mat, MarsMat, tex } from '../world/materials'
import type { Terrain } from '../world/terrain'
import type { Dust, Tracks } from '../world/fx'

export const JN = ['pelvis', 'chest', 'head', 'armL', 'foreL', 'handL', 'armR', 'foreR', 'handR', 'thighL', 'shinL', 'footL', 'thighR', 'shinR', 'footR'] as const
type J = typeof JN[number]
const PARENT: Record<J, J | null> = { pelvis: null, chest: 'pelvis', head: 'chest', armL: 'chest', foreL: 'armL', handL: 'foreL', armR: 'chest', foreR: 'armR', handR: 'foreR', thighL: 'pelvis', shinL: 'thighL', footL: 'shinL', thighR: 'pelvis', shinR: 'thighR', footR: 'shinR' }
// 綁定姿勢的關節位置（公尺，手臂已轉成自然下垂）；L 在 -x
const DEF: Record<J, [number, number, number]> = { pelvis: [0, 1.0, 0], chest: [0, 1.22, -.02], head: [0, 1.62, 0], armL: [-.27, 1.47, -.02], foreL: [-.33, 1.17, -.02], handL: [-.36, .90, .02], armR: [.27, 1.47, -.02], foreR: [.33, 1.17, -.02], handR: [.36, .90, .02], thighL: [-.125, .96, 0], shinL: [-.135, .54, .01], footL: [-.14, .13, -.02], thighR: [.125, .96, 0], shinR: [.135, .54, .01], footR: [.14, .13, -.02] }
const TAU = Math.PI * 2, clamp = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x)), sm = (a: number, b: number, x: number) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t) }
export type Pose = 'move' | 'drive' | 'sit'
interface Foot { plant: Vector3; from: Vector3; cur: Vector3; stance: boolean; t: number; pitch: number; idleT: number }

/** 骨架矩陣直接用參數傳，不走貼圖：骨頭只有十幾根，每格重建一張貼圖反而慢 */
const bone = (s: Scene) => { const k = new Skeleton('astro', 'astro', s); k.useTextureToStoreBoneMatrices = false; return k }
export class Astronaut {
  root: TransformNode; n = {} as Record<J, TransformNode>; meshes: Mesh[] = []; ctl!: PhysicsCharacterController; pos = new Vector3(); vel = new Vector3(); yaw = 0; grounded = true; air = 0; pose: Pose = 'move'
  /** 風從正面（正）或背後吹、往右吹（正）或往左吹：彎腰頂著 */
  windF = 0; windR = 0; /** 頭燈貼近大東西時調暗，不會照成一片白 */ dim = 1; phase = 0; reach = 0; reachT = 0; lookYaw = 0; lookPitch = 0; exert = 0; crouch = 0; private cv = 0; feet: Foot[] = []; stepCb: ((k: number) => void) | null = null; landCb: ((v: number) => void) | null = null; chainCb: ((n: number) => void) | null = null; chain = 0; leap = new Vector3(); top = 0; hopped = false; private since = 9; visor!: MarsMat; lamp: Lamp; lampOn = false; lampK = 1; jets = 0; bind = { ...DEF }; private L1 = .42; private L2 = .41; private armRest = 0; private t = 0; private lean = 0; private leanV = new Vector3(); private hop = 0; stumble = 0; mats: MarsMat[] = []; swing = 1; private jumpBuf = 0; private coyote = 0; private prevV = new Vector3()
  constructor(private s: Scene, private T: Terrain, private dust: Dust, private tracks: Tracks) {
    this.root = new TransformNode('astro', s); this.root.rotationQuaternion = new Quaternion()
    for (let i = 0; i < 2; i++) this.feet.push({ plant: new Vector3(), from: new Vector3(), cur: new Vector3(), stance: true, t: 0, pitch: 0, idleT: 1 })
    this.lamp = { pos: new Vector3(), dir: new Vector3(0, 0, 1), cone: .74, color: new Color3(.92, .96, 1), power: 0, range: 30, on: true }; G.lamps.push(this.lamp)
  }
  async load() {
    let ok = false; if (have('data/astro.bin')) try { const r = await fetch('./data/astro.bin'); ok = r.ok && !(r.headers.get('content-type') ?? '').includes('html'); if (ok) await this.skinned(await r.arrayBuffer()) } catch (e) { console.warn('astro.bin', e); ok = false }
    if (!ok) { this.nodes(); this.segments() }
    const d = (a: J, b: J) => Vector3.Distance(new Vector3(...this.bind[a]), new Vector3(...this.bind[b])); this.L1 = d('thighL', 'shinL'); this.L2 = d('shinL', 'footL')
  }
  /** 主角自己的一份：手機上圓的地方少切三成半，背後五公尺看不出來 */
  private own() { Geo.lod = matchMedia('(pointer:coarse)').matches ? .65 : 1; const r = buildSuit(this.s, this.bind, JN); Geo.lod = 1; return r }
  /** 影子用的粗略替身：投在地上看不出差別，面數只有本尊的三成；全部的人共用 */
  private static shade: Mesh | null = null
  private dark() { if (!Astronaut.shade) { Geo.lod = .3; const r = buildSuit(this.s, this.bind, JN, true); Geo.lod = 1; for (const m of r.meshes) if (m.layerMask) m.dispose(); else { m.setEnabled(false); Astronaut.shade = m } r.visor.dispose() } const c = Astronaut.shade!.clone('astro_shadow'); c.setEnabled(true); (c as any).castS = true; c.layerMask = 0; return c }
  /** 主角的影子也換成替身（人多的篇章才換，挑黑幕的時候做）；傳回舊的與新的 */
  thin(): [Mesh, Mesh] | null { const i = this.meshes.findIndex(m => !m.layerMask), o = this.meshes[i]; if (!o || (o as any).thin) return null; const c = this.dark(); (c as any).thin = true; c.skeleton = o.skeleton; c.numBoneInfluencers = o.numBoneInfluencers; c.parent = this.root; c.alwaysSelectAsActiveMesh = true; c.receiveShadows = false; c.setEnabled(o.isEnabled(false)); this.meshes[i] = c; o.dispose(); return [o, c] }
  /** 隊友共用的一份模型（切得比較粗，每個人只換骨架） */
  private static twin: ReturnType<typeof buildSuit> | null = null
  /** 不讀掃描模型，直接用程序化太空衣（隊友用） */
  plain() { this.nodes(); this.segments(true); const d = (a: J, b: J) => Vector3.Distance(new Vector3(...this.bind[a]), new Vector3(...this.bind[b])); this.L1 = d('thighL', 'shinL'); this.L2 = d('shinL', 'footL') }
  private nodes() { for (const j of JN) { const p = PARENT[j], n = this.n[j] = new TransformNode(j, this.s); n.parent = p ? this.n[p] : this.root; const a = this.bind[j], b = p ? this.bind[p] : [0, 0, 0]; n.position.set(a[0] - b[0], a[1] - b[1], a[2] - b[2]); n.rotationQuaternion = new Quaternion() } }
  private async skinned(buf: ArrayBuffer) {
    const hl = new Uint32Array(buf, 0, 1)[0], h = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, hl))); let o = 4 + hl; const take = <T>(C: any, n: number): T => { o = Math.ceil(o / 4) * 4; const a = new C(buf, o, n); o += a.byteLength; return a }
    this.bind = h.joints; this.nodes(); const nv = h.nv, qp = take<Uint16Array>(Uint16Array, nv * 3), qn = take<Int8Array>(Int8Array, nv * 3), qu = take<Uint16Array>(Uint16Array, nv * 2), qj = take<Uint8Array>(Uint8Array, nv * 4), qw = take<Uint8Array>(Uint8Array, nv * 4), qi = take<Uint32Array | Uint16Array>(nv > 65535 ? Uint32Array : Uint16Array, h.ni)
    const P = new Float32Array(nv * 3), N = new Float32Array(nv * 3), U = new Float32Array(nv * 2), W = new Float32Array(nv * 4), I = new Float32Array(qj); for (let i = 0; i < nv * 3; i++) { P[i] = h.min[i % 3] + qp[i] / 65535 * h.ext[i % 3]; N[i] = qn[i] / 127 } for (let i = 0; i < nv * 2; i++) U[i] = qu[i] / 65535; for (let i = 0; i < nv; i++) { const t = qw[i * 4] + qw[i * 4 + 1] + qw[i * 4 + 2] + qw[i * 4 + 3] || 1; for (let k = 0; k < 4; k++) W[i * 4 + k] = qw[i * 4 + k] / t }
    const sk = bone(this.s), bones: Record<string, Bone> = {}; for (const j of JN) { const p = PARENT[j], a = this.bind[j], b = p ? this.bind[p] : [0, 0, 0]; bones[j] = new Bone(j, sk, p ? bones[p] : null, Matrix.Translation(a[0] - b[0], a[1] - b[1], a[2] - b[2])); this.joints.push(bones[j]) }
    const m = new Mesh('astro', this.s), v = new VertexData(); v.positions = P; v.normals = N; v.uvs = U; v.matricesIndices = I; v.matricesWeights = W; v.indices = qi as any; v.applyToMesh(m); m.skeleton = sk; m.numBoneInfluencers = 4; m.parent = this.root; m.receiveShadows = true; m.isPickable = false; m.alwaysSelectAsActiveMesh = true; (m as any).castS = true; this.meshes.push(m)
    const sm_ = mat(this.s, 'astroM', { tex: tex(this.s, 'astro.webp'), rough: 1, metal: 1, dust: .14, low: 0, cut: false }); sm_.metallicTexture = tex(this.s, 'astro_mr.webp', 1, true); sm_.useRoughnessFromMetallicTextureGreen = true; sm_.useMetallnessFromMetallicTextureBlue = true; sm_.useRoughnessFromMetallicTextureAlpha = false; if (h.nrm) sm_.bumpTexture = tex(this.s, 'astro_n.webp', 1, true); m.material = sm_; this.visor = sm_; this.mats.push(sm_)
  }
  /** 程序化太空衣：建好網格後綁到同一副骨架，整個人只要八個繪製呼叫 */
  private segments(mate = false) {
    if (mate && !Astronaut.twin) { Geo.lod = .4; Astronaut.twin = buildSuit(this.s, this.bind, JN, true); Geo.lod = 1; for (const m of Astronaut.twin.meshes) m.setEnabled(false) }
    const S = mate ? { ...Astronaut.twin!, meshes: Astronaut.twin!.meshes.map(m => { if (!m.layerMask) return this.dark(); const c = m.clone(m.name); (c as any).who = this.root; c.setEnabled(true); (c as any).castS = (m as any).castS; c.layerMask = m.layerMask; return c }) } : this.own(), sk = bone(this.s), bones: Record<string, Bone> = {}; for (const j of JN) { const p = PARENT[j], a = this.bind[j], b = p ? this.bind[p] : [0, 0, 0]; bones[j] = new Bone(j, sk, p ? bones[p] : null, Matrix.Translation(a[0] - b[0], a[1] - b[1], a[2] - b[2])); this.joints.push(bones[j]) }
    for (const m of S.meshes) { m.skeleton = sk; m.numBoneInfluencers = 2; m.parent = this.root; m.alwaysSelectAsActiveMesh = true; m.useVertexColors = true; this.meshes.push(m) } this.visor = S.visor; this.mats.push(...S.mats)
  }
  init(p: Vector3, yaw: number) {
    this.pos.copyFrom(p); this.yaw = yaw; this.ctl = new PhysicsCharacterController(p.add(new Vector3(0, .95, 0)), { capsuleHeight: 1.86, capsuleRadius: .34 }, this.s); this.ctl.maxSlopeCosine = Math.cos(50 * Math.PI / 180); this.ctl.characterMass = 170; this.ctl.maxAcceleration = 200; this.resetFeet()
  }
  teleport(p: Vector3, yaw = this.yaw) { this.supportDue = 0; this.pos.copyFrom(p); this.yaw = yaw; this.vel.setAll(0); this.ctl.setPosition(p.add(new Vector3(0, .95, 0))); this.ctl.setVelocity(Vector3.Zero()); this.resetFeet() }
  private resetFeet() { this.feet.forEach((f, i) => { this.rest(i, f.plant); f.cur.copyFrom(f.plant); f.from.copyFrom(f.plant) }) }
  private rest(i: number, o: Vector3) { const s = i ? .14 : -.14, c = Math.cos(this.yaw), n = Math.sin(this.yaw), f = i ? .03 : -.03; o.set(this.pos.x + c * s + n * f, 0, this.pos.z - n * s + c * f); o.y = this.ground(o.x, o.z); return o }
  private ground(x: number, z: number) { const h = this.T.height(x, z); return this.grounded && this.pos.y > h + .08 ? this.pos.y : h }   // 站在斜坡道或屋頂時用腳下高度
  /** wish：想走的方向×速度(0..1)，相對世界；g = 3.71 */
  /** 物理一格切幾段：主角要準，隊友和居民一段就好 */ protected fine = true
  private nextVelocity = new Vector3()
  private supportDue = 0
  move(dt: number, wish: Vector3, run: boolean, jump: boolean, jumpK: number) {
    if (this.pose !== 'move') { this.vel.setAll(0); return }
    this.since += dt; const c = this.ctl, k = Math.min(1, Math.hypot(wish.x, wish.z)), max = (run ? 4.4 : 1.75) * (.35 + .65 * this.swing); this.jumpBuf = jump ? .18 : this.jumpBuf - dt
    // 靜止且踩穩地面才少查支撐。薄冰、移動、跳躍及傳送後第一格都立即查。
    if (this.fine && this.grounded && !this.T.cave && !k && this.jumpBuf<=0 && c.getVelocity().lengthSquared()<1e-8) {
      this.supportDue -= dt
      if (this.supportDue > .0001) { this.exert *= 1-dt*.25; return }
      this.supportDue = 1/12
    } else this.supportDue = 0
    const n = Math.max(1, Math.ceil(dt * (this.fine ? 45 : 18))), h = dt / n
    for (let i = 0; i < n; i++) {
      const sup = c.checkSupport(h, DOWN), on = sup.supportedState === CharacterSupportedState.SUPPORTED, v = c.getVelocity(); this.coyote = on ? .12 : this.coyote - h
      const tx = k > .05 ? wish.x / k * max * k : 0, tz = k > .05 ? wish.z / k * max * k : 0
      if (on && !(v.y > .8 && this.air > 0)) {
        // 低重力 → 抓地力小，起步與煞車都比地球慢
        const a = (k > .05 ? 5.2 : 6.4) * h, dx = tx - v.x, dz = tz - v.z, d = Math.hypot(dx, dz), q = d > a ? a / d : 1; const nv = this.nextVelocity.set(v.x + dx * q, 0, v.z + dz * q), N = sup.averageSurfaceNormal; nv.y = N.y > .5 ? -(nv.x * N.x + nv.z * N.z) / N.y : 0; nv.addInPlace(sup.averageSurfaceVelocity)
        if (this.jumpBuf > 0) { const sp = Math.hypot(nv.x, nv.z); nv.y = Math.max(0, nv.y) + 3.05 * jumpK; if (sp > .5) { if (this.since < .24 && sp > 2.2) this.chain = Math.min(6, this.chain + 1); else this.chain = 0; const b = Math.min((1 + .22 * Math.min(1, sp / 4)) * (this.chain ? 1.07 : 1), Math.max(1, 7.4 / sp)); nv.x *= b; nv.z *= b; if (this.chain) this.chainCb?.(this.chain) } else this.chain = 0; this.jumpBuf = 0; this.leap.copyFrom(this.pos); this.top = this.pos.y; this.hopped = true; this.air = .001; this.cv = 1.2; this.stepCb?.(1.2) }
        c.setVelocity(nv)
      } else { const nv = this.nextVelocity.copyFrom(v); nv.y -= 3.71 * h; nv.x += clamp(tx - v.x, -1, 1) * 1.1 * h * k; nv.z += clamp(tz - v.z, -1, 1) * 1.1 * h * k; if (this.jets > 0 && jump && nv.y < 1.5) { nv.y += 6.2 * h; this.jets -= h } c.setVelocity(nv) }
      c.integrate(h, sup, ZERO); const was = this.grounded; this.grounded = on && c.getVelocity().y < 1.2; if (this.grounded) { if (!was && this.air > .25) { this.since = 0; const iv = Math.min(5, -this.prevV.y); this.cv -= iv * 1.05; this.landCb?.(iv); this.dust.step(this.pos, Math.min(1.4, iv / 3)); this.feet.forEach((f, i) => { this.rest(i, f.plant); f.stance = true }) } this.air = 0 } else this.air += h; this.prevV.copyFrom(c.getVelocity())
    }
    this.vel.copyFrom(c.getVelocity()); const p = c.getPosition(); this.pos.set(p.x, p.y - .95, p.z); if (!this.grounded) this.top = Math.max(this.top, this.pos.y)
    const g = this.T.safe(this.pos.x, this.pos.z); if (this.pos.y < g - .4) { c.setPosition(new Vector3(this.pos.x, g + 1.0, this.pos.z)); this.pos.y = g + .05 }
    if (k > .05) { const ty = Math.atan2(wish.x, wish.z); let d = (ty - this.yaw) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; this.yaw += d * Math.min(1, dt * (this.grounded ? 7 : 2.2)) }
    this.exert += ((this.grounded ? k * (run ? 1 : .4) : .5) - this.exert) * dt * .25
  }
  private aim(n: TransformNode, dir: Vector3, fwd: Vector3, parentQ: Quaternion, out: Quaternion) {
    // 讓節點的 -Y 指向 dir、Z 盡量朝 fwd；回傳世界旋轉
    const y = tA.copyFrom(dir).scaleInPlace(-1).normalize(), x = Vector3.CrossToRef(y, fwd, tB).normalize(), z = Vector3.CrossToRef(x, y, tC); Quaternion.RotationQuaternionFromAxisToRef(x as Vector3, y, z as Vector3, out); Quaternion.InverseToRef(parentQ, inv); inv.multiplyToRef(out, n.rotationQuaternion!)
  }
  // 姿勢改變時才同步骨架，陰影和主畫面共用。
  protected joints: Bone[] = []
  private seated = false
  animate(dt: number) {
    this.poseFrame(dt)
    const driving = this.pose === 'drive'
    if (driving && this.seated) {
      // 坐姿只動頭和握方向盤的右手，其餘關節保留上車時的角度。
      for (const i of SEAT_JOINTS) this.joints[i].rotationQuaternion = this.n[JN[i]].rotationQuaternion!
      return
    }
    this.seated = driving
    for (let i = 0; i < this.joints.length; i++) {
      const j = this.joints[i], n = this.n[JN[i]]
      if (!i) j.position = n.position
      j.rotationQuaternion = n.rotationQuaternion!
    }
  }
  protected poseFrame(dt: number) {
    this.t += dt; const n = this.n, sp = Math.hypot(this.vel.x, this.vel.z), lope = sm(1.7, 3.4, sp), air = this.grounded || this.pose !== 'move' ? 0 : sm(.05, .3, this.air); this.reach += (this.reachT - this.reach) * Math.min(1, dt * 7)
    // 落地與起跳的屈膝彈簧
    this.cv += (-this.crouch * 95 - this.cv * 13) * dt; this.crouch = clamp(this.crouch + this.cv * dt, -.30, .06)
    const c = Math.cos(this.yaw), s = Math.sin(this.yaw), fw = F.set(s, 0, c), rt = Rr.set(c, 0, -s)
    this.root.position.copyFrom(this.pos); Quaternion.RotationYawPitchRollToRef(this.yaw, 0, 0, this.root.rotationQuaternion!)
    if (this.pose === 'drive') return this.sit()
    const S = .9 + .55 * sp, duty = .62 - .30 * lope; if (this.grounded) this.phase = (this.phase + sp / S * dt) % 1
    const moving = sp > .22 && this.grounded, H = V[0]
    let bob = moving ? (.028 * Math.cos(this.phase * 2 * TAU) * (1 - lope) + lope * (.085 * Math.sin((this.phase * 2 % 1) * Math.PI + (duty) * 2) )) * Math.min(1, sp / 1.5) : Math.sin(this.t * 1.5) * .004
    const acc = V[1]; acc.copyFrom(this.vel).subtractInPlace(this.leanV); acc.scaleAndAddToRef(Math.min(1, dt * 5), this.leanV); const al = clamp(Vector3.Dot(acc, fw) * .13, -.22, .28); this.lean += ((.05 + .19 * lope + al + .10 * (1 - lope) * Math.min(1, sp)) - this.lean) * Math.min(1, dt * 6)
    const bx = this.bind, hipY = bx.thighL[1] - bx.footL[1], maxL = (this.L1 + this.L2) * .985
    // 腳
    this.feet.forEach((f, i) => {
      const ph = (this.phase + i * .5) % 1, side = i ? 1 : -1
      if (moving) {
        const st = ph < duty; if (st && !f.stance) { const a = S * duty * .5 / Math.max(sp, .01); f.plant.set(this.pos.x + this.vel.x * a + rt.x * side * .105, 0, this.pos.z + this.vel.z * a + rt.z * side * .105); f.plant.y = this.ground(f.plant.x, f.plant.z); f.stance = true; if (Math.abs(this.T.height(f.plant.x, f.plant.z) - f.plant.y) < .05) this.tracks.step(f.plant.x, f.plant.z, this.yaw, !i); this.dust.step(f.plant, .18 + lope * .55); this.stepCb?.(.45 + lope * .6) } else if (!st && f.stance) { f.stance = false; f.from.copyFrom(f.cur) }
        if (st) { f.cur.copyFrom(f.plant); f.pitch = ph < .1 ? -.35 * (1 - ph / .1) : ph > duty - .16 ? .75 * (ph - duty + .16) / .16 : 0 } else { const u = (ph - duty) / (1 - duty), e = u * u * (3 - 2 * u), a = S * duty * .5 / Math.max(sp, .01) + (1 - u) * (1 - duty) * S / Math.max(sp, .01); const tx = this.pos.x + this.vel.x * a + rt.x * side * .105, tz = this.pos.z + this.vel.z * a + rt.z * side * .105; f.cur.set(f.from.x + (tx - f.from.x) * e, 0, f.from.z + (tz - f.from.z) * e); const gy = f.from.y + (this.ground(tx, tz) - f.from.y) * e; f.cur.y = Math.max(gy, this.ground(f.cur.x, f.cur.z)) + Math.sin(u * Math.PI) * (.10 + .15 * lope); f.pitch = .75 * (1 - u) ** 2 - .35 * sm(.6, 1, u) + lope * .55 * Math.sin(u * Math.PI) }
        f.idleT = 1
      } else if (this.grounded) {
        // 站定：腳離太遠時踏一小步收回來
        const r = this.rest(i, V[2]); if (f.idleT >= 1) { const o = this.feet[1 - i]; if (Vector3.Distance(r, f.plant) > .16 && o.idleT >= 1) { f.idleT = 0; f.from.copyFrom(f.cur) } else { f.plant.y = f.cur.y = this.ground(f.plant.x, f.plant.z); f.cur.copyFrom(f.plant) } } if (f.idleT < 1) { f.idleT = Math.min(1, f.idleT + dt * 3.6); const e = sm(0, 1, f.idleT); Vector3.LerpToRef(f.from, r, e, f.cur); f.cur.y += Math.sin(f.idleT * Math.PI) * .07; if (f.idleT >= 1) f.plant.copyFrom(r) } f.stance = true; f.pitch *= .8
      } else {
        // 騰空：前後分腿、準備落地時伸直
        const dn = sm(.5, -2.2, this.vel.y), t = side > 0 ? .30 : -.26; const a = V[2].copyFrom(this.pos); rt.scaleAndAddToRef(side * .13,a); fw.scaleAndAddToRef(t * (1 - dn * .55) + dn * .10,a); a.y += (side > 0 ? .30 : .12) * (1 - dn); Vector3.LerpToRef(f.cur, a, Math.min(1, dt * 9 + (this.air < .05 ? 0 : .02)), f.cur); f.cur.x = a.x + clamp(f.cur.x - a.x, -.5, .5); f.cur.y = a.y + clamp(f.cur.y - a.y, -.4, .4); f.cur.z = a.z + clamp(f.cur.z - a.z, -.5, .5); f.pitch += ((side > 0 ? .1 : .7) * (1 - dn) - f.pitch) * dt * 6; f.stance = false; f.plant.copyFrom(f.cur); f.from.copyFrom(f.cur); f.idleT = 1
      }
    })
    // 骨盆高度：讓著地的腿剛好搆得到
    let py = this.pos.y + hipY + bx.footL[1] + this.crouch + bob - .035 - this.reach * .10; for (const f of this.feet) if (f.stance) { const dx = f.cur.x - this.pos.x, dz = f.cur.z - this.pos.z, h2 = Math.max(.12, maxL * maxL - Math.max(0, dx * dx + dz * dz - .01)); py = Math.min(py, f.cur.y + bx.footL[1] + Math.sqrt(h2)) }
    this.hop += (py - this.pos.y - this.hop) * Math.min(1, dt * (this.grounded ? 22 : 9)); H.set(0, this.hop + (bx.pelvis[1] - bx.thighL[1]), 0)
    n.pelvis.position.copyFrom(H); const sw = Math.sin(this.phase * TAU), mv = Math.min(1, sp / 1.4) * (this.grounded ? 1 : 0); const roll = Math.sin(this.phase * TAU + .6) * .035 * mv; Quaternion.RotationYawPitchRollToRef(sw * .10 * mv, this.lean * .45 + this.reach * .12 - this.crouch * .5 + this.windF * (this.windF > 0 ? .30 : .12), roll + this.windR * .20, n.pelvis.rotationQuaternion!)
    Quaternion.RotationYawPitchRollToRef(-sw * .20 * mv, this.lean * .55 + this.reach * .16 - this.crouch * .7 + Math.sin(this.t * 1.5) * .008 + Math.max(0, this.windF) * .24, -roll * 1.3 + this.windR * .05, n.chest.rotationQuaternion!)
    let ly = this.lookYaw - this.yaw; ly = Math.atan2(Math.sin(ly), Math.cos(ly)); if (Math.abs(ly) > 1.9) ly = 0; Quaternion.RotationYawPitchRollToRef(clamp(ly, -.75, .75) * .7, clamp(this.lookPitch, -.4, .45) * .6 - this.lean * .7 - this.reach * .1, 0, n.head.rotationQuaternion!)
    // 腿的反向運動學
    const pelvis = n.pelvis.computeWorldMatrix(true), pq = n.pelvis.absoluteRotationQuaternion
    ;(['L', 'R'] as const).forEach((k, i) => {
      const th = n[`thigh${k}`], sh = n[`shin${k}`], ft = n[`foot${k}`], f = this.feet[i]; Vector3.TransformCoordinatesToRef(th.position, pelvis, V[3]); const hp = V[3], tg = V[4].copyFrom(f.cur); tg.y += bx.footL[1] + Math.max(0, f.pitch) * .13; fw.scaleAndAddToRef(-Math.max(0, f.pitch) * .02,tg)
      const d = V[5].copyFrom(tg).subtractInPlace(hp); let l = d.length(); const lm = maxL; if (l > lm) { d.scaleInPlace(lm / l); l = lm } l = Math.max(.3, l); d.normalize()
      const ca = clamp((this.L1 ** 2 + l * l - this.L2 ** 2) / (2 * this.L1 * l), -1, 1), kn = V[6].copyFrom(fw)
      rt.scaleAndAddToRef((i ? 1 : -1) * .10,kn)
      d.scaleAndAddToRef(-Vector3.Dot(kn,d),kn); kn.normalize()
      const td = V[7].copyFrom(d).scaleInPlace(ca), kp = V[8].copyFrom(hp), sd = V[9].copyFrom(hp)
      kn.scaleAndAddToRef(Math.sqrt(1-ca*ca),td); td.scaleAndAddToRef(this.L1,kp)
      d.scaleAndAddToRef(l,sd); sd.subtractInPlace(kp).normalize()
      this.aim(th, td, fw, pq, Q[0]); this.aim(sh, sd, fw, Q[0], Q[1])
      const nr = f.stance ? this.T.normal(f.cur.x, f.cur.z, V[10], .15) : Vector3.UpReadOnly as Vector3, fq = Quaternion.FromUnitVectorsToRef(Vector3.UpReadOnly as Vector3, nr, Q[2]); Quaternion.RotationYawPitchRollToRef(this.yaw + (i ? .1 : -.1), f.pitch, 0, turn); fq.multiplyInPlace(turn); Quaternion.InverseToRef(Q[1], inv); inv.multiplyToRef(fq, ft.rotationQuaternion!)
    })
    // 手臂：太空衣硬，擺幅小、微微張開；低重力大步時手臂抬高保持平衡
    ;(['L', 'R'] as const).forEach((k, i) => {
      const sd = i ? 1 : -1, w = Math.sin(this.phase * TAU + (i ? 0 : Math.PI)) * (.24 + .28 * lope) * mv; const up = .16 + .10 * lope + air * .50, bend = .32 + .55 * lope + air * .35 + Math.max(0, -w) * .5
      const px = -w - .06 - lope * .15 - air * .25, r = this.reach, rx = -1.05 - (i ? .04 : 0) + Math.sin(this.t * 7 + i * 2) * .03; Quaternion.RotationYawPitchRollToRef(-sd * r * .25, px * (1 - r) + rx * r, sd * (up * (1 - r) + .08 * r), n[`arm${k}`].rotationQuaternion!)
      Quaternion.RotationYawPitchRollToRef(0, -(bend * (1 - r) + .55 * r), 0, n[`fore${k}`].rotationQuaternion!); Quaternion.RotationYawPitchRollToRef(0, -.12 - .15 * r, 0, n[`hand${k}`].rotationQuaternion!)
    }); void this.armRest
    if (this.lamp.on && (this.lampOn || this.lamp.power > .001)) this.lampUpd()
  }
  private lampUpd() { const h = this.n.head; h.computeWorldMatrix(true); const l = this.lamp; l.power += ((this.lampOn ? 5.5 * this.lampK * this.dim : 0) - l.power) * .2; l.range = 30 + 14 * (this.lampK - 1); l.cone = this.lampK > 1 ? .62 : this.T.land ? .64 : .74; h.getDirectionToRef(Vector3.LeftHandedForwardReadOnly as Vector3,l.dir!); l.dir!.addInPlaceFromFloats(0, -.16, 0).normalize(); l.pos.copyFrom(h.absolutePosition).addInPlaceFromFloats(0, .2, 0); l.dir!.scaleAndAddToRef(.38,l.pos) }
  seatM: TransformNode | null = null; steerIn = 0
  private sit() {
    const n = this.n, R = this.seatM!; R.computeWorldMatrix(true); this.root.position.copyFrom(R.absolutePosition); this.root.rotationQuaternion!.copyFrom(R.absoluteRotationQuaternion); this.pos.copyFrom(this.root.position); const q = (j: J, y: number, p: number, r: number) => Quaternion.RotationYawPitchRollToRef(y, p, r, n[j].rotationQuaternion!)
    q('foreR', 0, -.95 - Math.abs(this.steerIn) * .1, 0); q('handR', this.steerIn * .5, -.1, 0)
    let ly = this.lookYaw; const m = this.root.getWorldMatrix().m; ly -= Math.atan2(m[8], m[10]); ly = Math.atan2(Math.sin(ly), Math.cos(ly)); q('head', clamp(ly, -.9, .9) * .6 + this.steerIn * .25, .06, 0)
    if (!this.seated) { n.pelvis.position.set(0, .10, -.04); q('pelvis', 0, -.12, 0); q('chest', 0, .04, 0) }
    if (this.lampOn || this.lamp.power > .001) this.lampUpd()
    if (this.seated) return
    for (const k of ['L', 'R'] as const) { const i = k === 'R' ? 1 : -1; q(`thigh${k}`, 0, -1.42, i * .06); q(`shin${k}`, 0, 1.12, 0); q(`foot${k}`, 0, .32, 0) } q('armR', -.55, -.72, .05); q('armL', .1, -.5, -.16); q('foreL', 0, -.95, 0); q('handL', 0, 0, 0)
  }
  /** 繩扣固定在骨盆。只借用模型，地面的角色控制器和存檔座標不動。 */
  hang(x:number,y:number,z:number,tilt:number,kick:number,stand:boolean,work:number) {
    this.seated=false
    this.root.position.set(x,y,z)
    Quaternion.RotationYawPitchRollToRef(tilt*.38,0,0,this.root.rotationQuaternion!)
    const pose=(id:J,p:number,r=0,yaw=0)=>Quaternion.RotationYawPitchRollToRef(yaw,p,r,this.n[id].rotationQuaternion!)
    this.n.pelvis.position.set(0,stand?1:.9,0)
    pose('pelvis',stand?0:-.26,tilt*.24)
    pose('chest',stand?.06+work*.2:.04,-tilt*.12)
    pose('head',.23,0,tilt*.66)
    for(const side of ['L','R'] as const) {
      const sign=side==='R'?1:-1, bend=Math.sin(kick*Math.PI)*sign
      pose(`thigh${side}`,stand?-.13:-1.04+bend*.33,sign*.16)
      pose(`shin${side}`,stand?.19:.77-.35*kick-bend*.17)
      pose(`foot${side}`,stand?-.06:.28)
      pose(`arm${side}`,stand?-.2-work:sign<0?-1.65:-.52,sign*.16)
      pose(`fore${side}`,stand?-.35:-.98,0,-sign*.48)
      pose(`hand${side}`,-.15)
    }
    this.joints[0].position=this.n.pelvis.position
    for(let i=0;i<this.joints.length;i++) this.joints[i].rotationQuaternion=this.n[JN[i]].rotationQuaternion!
  }
  setVisible(v: boolean) { for (const m of this.meshes) if (m.isVisible !== v) m.isVisible = v }
}
const inv = new Quaternion(), turn = new Quaternion(), DOWN = new Vector3(0, -1, 0), ZERO = Vector3.Zero(), V = Array.from({ length: 11 }, () => new Vector3()), Q = [new Quaternion(), new Quaternion(), new Quaternion()], tA = new Vector3(), tB = new Vector3(), tC = new Vector3(), F = new Vector3(), Rr = new Vector3()

const SEAT_JOINTS = [JN.indexOf('head'), JN.indexOf('foreR'), JN.indexOf('handR')]
