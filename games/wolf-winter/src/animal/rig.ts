import * as THREE from 'three'
import type { Species } from './species'
import { hyp } from '../core/num'

/** 程序化四足骨架：每隻腳踩定在世界座標上（支撐期絕不滑步），再用 IK 反推關節。 */
const V = () => new THREE.Vector3(), Q = () => new THREE.Quaternion()
const clamp = THREE.MathUtils.clamp, lerp = THREE.MathUtils.lerp
const damp = (a: number, b: number, k: number, dt: number) => a + (b - a) * (1 - Math.exp(-k * dt))
const X = new THREE.Vector3(1, 0, 0), Y = new THREE.Vector3(0, 1, 0), Z = new THREE.Vector3(0, 0, 1)
const mix = (q: THREE.Vector3, x: number, y: number, z: number, a: number) => { if (a > .001) { q.x = lerp(q.x, x, a); q.y = lerp(q.y, y, a); q.z = lerp(q.z, z, a) } }
const A = new Float64Array(3), t1 = V(), t2 = V(), t3 = V(), t4 = V(), q1 = Q(), q2 = Q(), q3 = Q()

export type Gait = { ph: [number, number, number, number]; duty: number; lift: number }   // HL HR FL FR
const GAITS: Record<string, Gait> = {
  walk: { ph: [0, 0.5, 0.25, 0.75], duty: 0.63, lift: 0.075 },
  trot: { ph: [0, 0.5, 0.5, 0], duty: 0.44, lift: 0.12 },
  gallop: { ph: [0, 0.11, 0.60, 0.47], duty: 0.235, lift: 0.17 },
  hop: { ph: [0, 0.04, 0.56, 0.66], duty: 0.42, lift: 0.12 }, bound: { ph: [0, 0.05, 0.50, 0.60], duty: 0.16, lift: 0.15 },   // 雪兔：後腳成對蹬、前腳先後落
}
export type Ground = (x: number, z: number) => number
export type FootEvent = (i: number, p: THREE.Vector3, yaw: number, speed: number) => void

/** 骨架：關節矩陣自己算，直接寫進一張小貼圖。貼圖用完收回來給下一隻用，遊玩中不必再開新的；three 要的骨頭物件大家共用一份 */
const BONES = Array.from({ length: 31 }, () => new THREE.Bone()), INV = BONES.map(() => new THREE.Matrix4()), IDLE: THREE.DataTexture[] = []
const slate = () => { const t = new THREE.DataTexture(new Float32Array(12 * 12 * 4), 12, 12, THREE.RGBAFormat, THREE.FloatType); t.needsUpdate = true; return t }
export class RigSkeleton extends THREE.Skeleton {
  constructor(n: number) { super(BONES.slice(0, n), INV.slice(0, n)); const t = IDLE.pop() || slate(); this.boneTexture = t; this.boneMatrices = t.image.data as unknown as Float32Array<ArrayBuffer> }
  /** 直接把 31 根骨頭送進顯示晶片。交給 three 送的話，每隻每格都要重新組一串字當鑰匙、查一輪設定 */
  static r: THREE.WebGLRenderer | null = null
  update() {
    const t = this.boneTexture, r = RigSkeleton.r; if (!t) return; const h = r && (r.properties.get(t) as any).__webglTexture; if (!h) { t.needsUpdate = true; return }
    const gl = r!.getContext(), st = r!.state as any; st.bindTexture(gl.TEXTURE_2D, h); st.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); st.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); st.pixelStorei(gl.UNPACK_ALIGNMENT, 4); gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, 12, 12, gl.RGBA, gl.FLOAT, this.boneMatrices as Float32Array)
  }
  dispose() { if (this.boneTexture) IDLE.push(this.boneTexture); this.boneTexture = null }
  /** 載入時先備好這麼多隻的份 */ static stock(r: THREE.WebGLRenderer, n: number) { RigSkeleton.r = r; while (IDLE.length < n) { const t = slate(); r.initTexture(t); IDLE.push(t) } }
}

type Leg = {
  fore: boolean; side: number; j: number[]; r: THREE.Vector3[]        // 關節索引與靜止位置（前：scap hum rad mcp pto；後：fem tib met toe）
  rest: THREE.Vector3; world: THREE.Vector3; from: THREE.Vector3; planted: boolean; sw: number; cur: THREE.Vector3; pitch: number; L1: number; L2: number
}

export class Rig {
  skel: RigSkeleton; pos = V(); yaw = 0; speed = 0; yawRate = 0
  // 姿勢權重（0–1），外部設定目標，內部平滑
  want = { crouch: 0, sit: 0, lie: 0, howl: 0, air: 0, feed: 0, side: 0, rear: 0, shake: 0, brace: 0 }
  w = { ...this.want }
  dangling = false
  jaw = 0; tailUp = 0; earBack = 0; look = V(); lookW = 0; limp = -1; airY = 0; airPitch = 0; sink = 0; slip = 0; headLow = 0; /** 搖尾巴 0–1 */ wag = 0; private wagW = 0
  gait = 'walk'; phase = 0; onFoot: FootEvent | null = null; legs: Leg[] = []; headPos = V(); mouth = V(); scale: number
  private g: Gait = { ph: [0, .5, .25, .75], duty: .63, lift: .075 }
  private P: THREE.Vector3[]; private O: THREE.Quaternion[]; private R: THREE.Vector3[]; private bi: Record<string, number>
  private y = 0; private pitch = 0; private roll = 0; private init = false; private hy = 0; private hp = 0; private sway = 0; private swayV = 0; private lean = 0; private T = 0; private seed = Math.random() * 100; private k: number; private bodyQ = Q(); private inv = Q(); private org = V()
  private earT = 0; private earA = [0, 0]; private flexN = 0
  constructor(public sp: Species, scale = 1) {
    this.scale = scale; this.skel = new RigSkeleton(sp.bones.length); this.bi = sp.bi; this.k = sp.height / 0.8
    this.R = sp.bones.map((b) => new THREE.Vector3(...sp.joints[b])); this.P = this.R.map((r) => r.clone()); this.O = this.R.map(() => Q())
    for (const [f, s] of [[0, 'L'], [0, 'R'], [1, 'L'], [1, 'R']] as [number, string][]) {
      const nm = (f ? ['scap', 'hum', 'rad', 'mcp', 'pto'] : ['fem', 'tib', 'met', 'toe']).map((n) => n + s); const r = nm.map((n) => new THREE.Vector3(...sp.joints[n])); const n = r.length
      this.legs.push({ fore: !!f, side: s === 'L' ? 1 : -1, j: nm.map((q) => sp.bi[q]), r, rest: r[n - 1].clone(), world: V(), from: V(), planted: true, sw: 0, cur: V(), pitch: 0,
        L1: r[n - 3].distanceTo(r[n - 4 + (f ? 0 : 0)]), L2: r[n - 3].distanceTo(r[n - 2]) })
    }
  }
  /** 重新站定（傳送、開場） */
  place(x: number, z: number, yaw: number, ground: Ground) {
    this.pos.set(x, ground(x, z), z); this.yaw = yaw; this.y = this.pos.y; this.init = true; this.pitch = this.roll = 0; this.speed = 0
    for (const l of this.legs) { this.toWorld(l.rest.x, l.rest.z, l.world); l.world.y = ground(l.world.x, l.world.z); l.cur.copy(l.world); l.planted = true; l.from.copy(l.world) }
  }
  private toWorld(x: number, z: number, o: THREE.Vector3, px = this.pos.x, pz = this.pos.z, yaw = this.yaw) {
    const s = Math.sin(yaw), c = Math.cos(yaw), k = this.scale; return o.set(px + (x * c + z * s) * k, 0, pz + (-x * s + z * c) * k)
  }
  strideFreq(v: number) {
    const s = Math.sqrt(1 / (this.k * this.scale)), u = v * s     // 以 Froude 相似換算到狼的尺度
    return (this.gait === 'walk' ? 0.62 + 0.50 * u : this.gait === 'trot' ? 1.45 + 0.20 * u : 1.85 + 0.085 * u) * s
  }
  glide = 0
  update(dt: number, ground: Ground, pose = true) {
    if (!this.init) this.place(this.pos.x, this.pos.z, this.yaw, ground)
    this.T += dt; const v = this.speed, kk = this.k * this.scale, u = v / Math.sqrt(kk)
    { const a = this.w, b = this.want, k = 1 - Math.exp(-4.5 * dt); a.crouch += (b.crouch - a.crouch) * k; a.sit += (b.sit - a.sit) * k; a.lie += (b.lie - a.lie) * k; a.howl += (b.howl - a.howl) * k; a.feed += (b.feed - a.feed) * k; a.rear += (b.rear - a.rear) * k; a.shake += (b.shake - a.shake) * k; a.brace += (b.brace - a.brace) * k; a.air += (b.air - a.air) * (1 - Math.exp(-14 * dt)); a.side += (b.side - a.side) * (1 - Math.exp(-5 * dt)) }
    // 步態切換（有遲滯）
    if (this.gait === 'walk' && u > 1.9) this.gait = 'trot'; else if (this.gait === 'trot') { if (u < 1.55) this.gait = 'walk'; else if (u > 5.0) this.gait = 'gallop' } else if (this.gait === 'gallop' && u < 4.3) this.gait = 'trot'
    if (this.sp.name === 'hare') this.gait = u > 6 ? 'bound' : 'hop'
    const G = GAITS[this.gait], kb = 1 - Math.exp(-7 * dt)
    for (let i = 0; i < 4; i++) { let d = G.ph[i] - this.g.ph[i]; d -= Math.round(d); this.g.ph[i] = (this.g.ph[i] + d * kb + 1) % 1 }
    this.g.duty += (G.duty - this.g.duty) * kb; this.g.lift += (G.lift - this.g.lift) * kb
    const s = Math.sin(this.yaw), c = Math.cos(this.yaw)
    // 是否需要邁步：移動中、原地轉身、或腳離站姿太遠
    // 移動時必須邁步，只有靜止才要檢查是否離開站姿。
    let active = v > .06 || Math.abs(this.yawRate) > .25
    for (let i = 0; !active && i < 4; i++) {
      const l = this.legs[i]
      this.toWorld(l.rest.x, l.rest.z, t1)
      active = !l.planted || hyp(l.world.x - t1.x, l.world.z - t1.z) > .13 * kk
    }
    const f = active ? this.strideFreq(Math.max(v, Math.abs(this.yawRate) * .35 * kk)) * (v < .06 ? 1.25 : 1) : 0
    this.phase = (this.phase + f * dt) % 1
    const air = this.w.air, T = f > 0 ? 1 / f : 1
    for (let i = 0; i < 4; i++) {
      const l = this.legs[i], limping = i === this.limp; const duty = this.g.duty * (limping ? .62 : 1); const p = (this.phase - this.g.ph[i] + 2) % 1
      if (this.glide) {
        // 前掌向前撐、後掌向外犁雪，內側收短，落點仍交給原有的四腿 IK。
        const brake = this.w.crouch * (1-air) * this.k
        const width = (l.fore ? .148 : .205) + l.side*this.yawRate*.038
        this.toWorld(l.rest.x+l.side*width*brake, l.rest.z+(l.fore ? .19 : -.135)*brake, l.world)
        l.world.y = ground(l.world.x, l.world.z)
        l.planted = true; l.sw = 0
      } else if (!active) { l.sw = 0; if (!l.planted) { l.planted = true; l.world.copy(l.cur); l.world.y = ground(l.world.x, l.world.z) } }
      else if (p < duty) {
        if (!l.planted) { l.planted = true; l.world.copy(l.cur); l.world.y = ground(l.world.x, l.world.z); if (air < .4) this.onFoot?.(i, l.world, this.yaw, v) }
        l.sw = 0; if (this.slip > 0) { l.world.x += this.slip * s * v * .55 * dt; l.world.z += this.slip * c * v * .55 * dt }
      } else {
        const q = (p - duty) / (1 - duty); if (l.planted) { l.planted = false; l.from.copy(l.world) }
        const tr = (1 - q) * (1 - duty) * T, ya = this.yaw + this.yawRate * tr, ym = this.yaw + this.yawRate * tr * .5
        const reach = Math.min(v * duty * T * .5, .47 * kk * (l.fore ? 1 : 1.05)) * (l.fore ? 1.02 : .98)
        this.toWorld(l.rest.x * (1 - .28 * clamp(u / 5, 0, 1)), l.rest.z, t1, this.pos.x + Math.sin(ym) * v * tr, this.pos.z + Math.cos(ym) * v * tr, ya); t1.x += Math.sin(ya) * reach; t1.z += Math.cos(ya) * reach
        const e = q < .5 ? 2 * q * q * .5 + q * .5 : 1 - (2 * (1 - q) * (1 - q) * .5 + (1 - q) * .5)
        l.cur.lerpVectors(l.from, t1, e); const gy = ground(l.cur.x, l.cur.z); const lift = (this.g.lift + this.sink * .8 / kk) * kk * (limping ? .55 : 1) * (v < .06 ? .55 : 1)
        l.cur.y = lerp(l.from.y, ground(t1.x, t1.z), e); l.cur.y = Math.max(l.cur.y, gy - this.sink * .5) + Math.pow(Math.sin(Math.PI * Math.pow(q, .85)), 1.15) * lift; l.sw = q
      }
      if (l.planted) l.cur.copy(l.world)
    }
    // 身體高度與傾斜：由前後落腳處地面決定
    const zf = this.legs[2].rest.z * this.scale, zh = this.legs[0].rest.z * this.scale
    const gf = ground(this.pos.x + s * zf, this.pos.z + c * zf), gh = ground(this.pos.x + s * zh, this.pos.z + c * zh), gl = ground(this.pos.x + c * .25 * kk, this.pos.z - s * .25 * kk), gr = ground(this.pos.x - c * .25 * kk, this.pos.z + s * .25 * kk)
    const yT = (gf + gh) * .5; this.y = this.glide ? yT : damp(this.y, yT, 14, dt); if (Math.abs(this.y - yT) > .5) this.y = yT
    this.pitch = damp(this.pitch, Math.atan2(gf - gh, zf - zh), 9, dt); this.lean = damp(this.lean, clamp(this.glide ? this.yawRate * .25 : -this.yawRate * v * .030, -.30, .30), 6, dt); this.roll = damp(this.roll, Math.atan2(gl - gr, .5 * kk) * .35, 6, dt)
    this.pos.y = this.y
    if (pose) this.pose(dt, this.glide ? 0 : u)
  }

  private pose(dt: number, u: number) {
    const w = this.w, R = this.R, P = this.P, O = this.O, B = this.bi, ph = this.phase * Math.PI * 2, k = this.k, sp = this.sp.name, T = this.T + this.seed
    const wk = this.gait === 'walk' ? clamp(u / .8, 0, 1) : 0, tr = this.gait === 'trot' ? 1 : 0, ga = this.gait === 'gallop' || this.gait === 'bound' ? 1 : this.gait === 'hop' ? clamp(u / 2, 0, .8) : 0, hr = sp === 'hare' ? 1 : 0
    this.flexN = damp(this.flexN, ga, 6, dt); const gl = this.flexN; const still = 1 - clamp(u / .5, 0, 1); const breath = Math.sin(T * (1.7 + u * .5)) * .006
    // 起伏：走路每步兩次小起伏、小跑彈跳、奔跑前後俯仰＋脊椎屈伸
    let dy = wk * Math.sin(ph * 2 + .6) * .010 + tr * (-Math.cos(ph * 2 + .55)) * .020 * clamp(u / 3, .5, 1.2) + gl * Math.sin(ph - .4) * (.055 + hr * .14) - .012 * clamp(u / 4, 0, 1)
    let pit = gl * Math.sin(ph + 1.15) * .105 + wk * Math.sin(ph * 2) * .010
    if(sp==='bison'){
      // 每次前蹄承重時肩峰下沉。位移在腿部 IK 前完成，支撐腳仍留在雪面。
      dy+=wk*Math.sin(ph*2+.6)*.009-tr*Math.cos(ph*2+.55)*.012
      pit+=(wk+tr)*Math.sin(ph*2+.35)*.024
    }
    const flex = gl * Math.cos(ph + .44) * .40 * (sp === 'deer' || sp === 'stag' ? .5 : 1) - gl * .05
    if (this.limp >= 0) { const s = this.legs[this.limp].planted && u > .1 ? 1 : 0; this.hp += (s - this.hp) * Math.min(1, dt * 14); dy -= this.hp * .015; pit += (this.legs[this.limp].fore ? 1 : -1) * this.hp * .07 }
    const cr = w.crouch; dy -= cr * .185 + this.sink / (k * this.scale) * .85; pit += w.sit * .76 + w.rear * .95 + this.airPitch * w.air - w.brace * .06
    if (this.glide) {
      const brake = cr*(1-w.air)
      dy -= brake*(.096+.042*Math.abs(this.yawRate))
      pit -= brake*.055
    }
    dy -= w.sit * .29 + w.lie * .47 + w.feed * .07 + w.brace * .04; dy += w.rear * .16
    // 身體座標系
    const bq = this.bodyQ.setFromAxisAngle(Y, this.yaw); q1.setFromAxisAngle(X, -this.pitch); bq.multiply(q1); q1.setFromAxisAngle(Z, this.lean + this.roll * (1 - w.side) + w.side * 1.42 + Math.sin(T * 26) * .16 * w.shake); bq.multiply(q1)
    this.org.set(this.pos.x, this.pos.y + this.airY + w.side * .13 * k * this.scale, this.pos.z); this.inv.copy(bq).invert()
    // 骨盆：俯仰繞髖附近
    const pv = B.pelvis; P[pv].copy(R[pv]); P[pv].y += (dy + breath * .3) * k; P[pv].x += (wk * Math.sin(ph) * .010 + Math.sin(T * .7) * .004 * still) * k; P[pv].z -= w.sit * .02 * k + w.rear * .1 * k
    O[pv].setFromAxisAngle(X, -pit - flex * .55); q1.setFromAxisAngle(Y, wk * Math.sin(ph + .3) * .055 - clamp(this.yawRate, -3, 3) * .055); O[pv].multiply(q1); q1.setFromAxisAngle(Z, wk * Math.sin(ph + .2) * .035); O[pv].multiply(q1)
    if (sp === 'wolf' || sp === 'pup') P[pv].y -= w.sit * .15 * k
    const yr = clamp(this.yawRate, -3, 3)
    A[0] = flex * .75 + w.sit * .10; A[1] = yr * .075 - wk * Math.sin(ph + .3) * .035; A[2] = -wk * Math.sin(ph + .2) * .02; this.fk('spine', 'pelvis'); A[0] = flex * .55 + w.sit * .22 + w.rear * .1 - w.brace * .05; A[1] = yr * .085 - wk * Math.sin(ph + .3) * .045; A[2] = -wk * Math.sin(ph + .2) * .03; this.fk('chest', 'spine')
    // 頭頸：先決定想看的方向，再分攤到三節
    let hy = 0, hp = 0
    if (this.lookW > .01) {
      t1.copy(this.look).sub(this.org).applyQuaternion(this.inv).multiplyScalar(1 / this.scale).sub(t2.copy(R[B.neck2])); hy = clamp(Math.atan2(t1.x, t1.z), -1.35, 1.35) * this.lookW; hp = clamp(Math.atan2(t1.y, hyp(t1.x, t1.z)), -.7, .6) * this.lookW * (1 - cr * .5)
    } else { hy = (Math.sin(T * .31) * .5 + Math.sin(T * .83 + 2)) * .22 * still }
    hy = lerp(hy, -.42, w.side); hp *= 1 - w.side; this.hy = damp(this.hy, hy, 5, dt); this.headP = damp(this.headP, hp, 5, dt)
    const h = w.howl, fd = w.feed, tq = pit - flex * .75 + this.pitch * .6, low = Math.max(cr, this.headLow) + gl * .32 + tr * .25
    const nod = wk * Math.sin(ph * 2 + 1.9) * .035 + tr * Math.sin(ph * 2 + .8) * .02 - gl * Math.sin(ph + 1.0) * .05
    const isW = sp === 'wolf' || sp === 'pup', dn = low * (isW ? .42 : .30)
    const nk = tq * .55 - h * .42 + fd * (isW ? 1.12 : sp === 'bear' ? .62 : 1.22) + dn - this.headP * .30 + nod
    A[0] = nk; A[1] = this.hy * .30; A[2] = 0; this.fk('neck', 'chest'); A[0] = tq * .25 - h * .38 + fd * (isW ? .55 : sp === 'bear' ? .35 : .72) + dn * .25 - this.headP * .30; A[1] = this.hy * .32; A[2] = 0; this.fk('neck2', 'neck')
    A[0] = tq * .20 - h * .50 - dn * 1.12 - fd * (isW ? .35 : .75) - this.headP * .40 - nod * .8 + Math.sin(T * 1.7) * .012 * still; A[1] = this.hy * .38; A[2] = Math.sin(T * .43) * .06 * still * (1 - h) - this.hy * .1 + Math.sin(T * 27) * .35 * w.shake; this.fk('head', 'neck2')
    A[0] = -.235 + clamp(this.jaw + h * .30, 0, 1) * .62; A[1] = 0; A[2] = 0; this.fk('jaw', 'head')
    // 耳：警戒抖動、奔跑後貼
    if ((this.earT -= dt) < 0) { this.earT = .6 + Math.random() * 3; this.earA = [(Math.random() - .5) * .7, (Math.random() - .5) * .7] }
    const eb = clamp(this.earBack + h * .75 + gl * .5, 0, 1); A[0] = -eb * .75; A[1] = this.earA[0] * (1 - eb) * .8; A[2] = -eb * .25; this.fk('earL', 'head'); A[0] = -eb * .75; A[1] = this.earA[1] * (1 - eb) * .8; A[2] = eb * .25; this.fk('earR', 'head')
    // 尾：彈簧慣性甩動
    const st = clamp(-this.yawRate * .22, -.8, .8) + (wk * Math.sin(ph) * .13 + tr * Math.sin(ph) * .06 + still * Math.sin(T * .9) * .07); this.swayV += ((st - this.sway) * 60 - this.swayV * 9) * dt; this.sway += this.swayV * dt
    const up = clamp(this.tailUp + gl * .62 + tr * .22 + w.air * .5, -.5, 1.3), tk = isW ? 1 : .35
    this.wagW = damp(this.wagW, this.wag, 5, dt);
    const curl = isW ? Math.min(1,w.sit+w.lie) : 0
    A[0] = (up * .85 + tq + Math.sin(ph) * gl * .15) * tk + w.sit * .75; A[1] = lerp(this.wg(0), 0.94, curl); A[2] = 0; this.fk('tail1', 'pelvis'); A[0] = up * .25 * tk + w.sit * .15; A[1] = lerp(this.wg(1), 1.05, curl); A[2] = 0; this.fk('tail2', 'tail1'); A[0] = up * .10 * tk; A[1] = lerp(this.wg(2), 0.83, curl); A[2] = 0; this.fk('tail3', 'tail2'); A[0] = -.06 + up * .1 * tk; A[1] = lerp(this.wg(3), 0.57, curl); A[2] = 0; this.fk('tail4', 'tail3')
    for (let i = 0; i < 4; i++) this.leg(this.legs[i], i, dt)
    // 輸出：身體矩陣 × 關節旋轉 × 靜止位移
    const M = this.skel.boneMatrices!, S = this.scale
    for (let i = 0; i < R.length; i++) {
      // 直接寫入 column-major 骨骼貼圖，靜止點共用同一組旋轉基底。
      q2.multiplyQuaternions(bq, O[i])
      const size = sp !== 'pup' ? S : i===B.head||i===B.jaw ? S*1.21 : i===B.chest||i===B.spine||i===B.pelvis ? S*1.14 : S
      const { x, y, z, w } = q2, a = 2*size, xx = x*a, yy = y*a, zz = z*a
      const m0 = size-y*yy-z*zz, m1 = x*yy+w*zz, m2 = x*zz-w*yy
      const m4 = x*yy-w*zz, m5 = size-x*xx-z*zz, m6 = y*zz+w*xx
      const m8 = x*zz+w*yy, m9 = y*zz-w*xx, m10 = size-x*xx-y*yy
      const j = i*16, r = R[i]
      M[j]=m0; M[j+1]=m1; M[j+2]=m2; M[j+3]=0
      M[j+4]=m4; M[j+5]=m5; M[j+6]=m6; M[j+7]=0
      M[j+8]=m8; M[j+9]=m9; M[j+10]=m10; M[j+11]=0
      t1.copy(P[i]).multiplyScalar(S).applyQuaternion(bq).add(this.org)
      M[j+12]=t1.x-m0*r.x-m4*r.y-m8*r.z
      M[j+13]=t1.y-m1*r.x-m5*r.y-m9*r.z
      M[j+14]=t1.z-m2*r.x-m6*r.y-m10*r.z
      M[j+15]=1
    }
    const hb = B.head; q2.copy(bq).multiply(O[hb]); this.headPos.copy(P[hb]).multiplyScalar(S).applyQuaternion(bq).add(this.org)
    const jw = R[B.jaw]; this.mouth.set(0, jw.y - R[hb].y, (jw.z - R[hb].z) * (sp === 'bear' ? 5 : 4.6)).multiplyScalar(S).applyQuaternion(q2).add(this.headPos)
  }
  private headP = 0
  private wg(i: number) { return this.sway * .5 + Math.sin(this.T * 17 - i * .75) * this.wagW * (.34 + i * .04) }
  /** 關節：跟著上一節轉，再加自己的角度（放在 A 裡：俯仰、左右、側傾）。直接傳小數當參數，每次都會配置記憶體 */
  private fk(n: string, par: string) {
    const ex = A[0], ey = A[1], ez = A[2], i = this.bi[n], p = this.bi[par], O = this.O, P = this.P, R = this.R; q1.setFromAxisAngle(Y, ey); O[i].copy(O[p]).multiply(q1); q1.setFromAxisAngle(X, ex); O[i].multiply(q1); if (ez) { q1.setFromAxisAngle(Z, ez); O[i].multiply(q1) }
    P[i].copy(R[i]).sub(R[p]).applyQuaternion(O[p]).add(P[p])
  }

  private seg(b: number, c: number, base: THREE.Quaternion) { const P = this.P, R = this.R; t1.copy(R[c]).sub(R[b]).normalize().applyQuaternion(base); t2.copy(P[c]).sub(P[b]).normalize(); this.O[b].setFromUnitVectors(t1, t2).multiply(base) }
  private leg(l: Leg, i: number, dt: number) {
    const P = this.P, O = this.O, R = this.R, B = this.bi, w = this.w, k = this.k, n = l.j.length, par = l.fore ? B.chest : B.pelvis, sd = l.side
    // 腳目標：世界 → 模型空間；特殊姿勢直接在模型空間給
    const tgt = t4.copy(l.cur).sub(this.org).applyQuaternion(this.inv).multiplyScalar(1 / this.scale); tgt.y += l.rest.y - this.sink / this.scale * (l.planted ? 1 : 1 - .9 * Math.sin(Math.PI * clamp(l.sw, 0, 1)))
    // 姿勢權重平常都是 0：先看再叫，不要白白傳一堆小數進去
    if (l.fore) { if (w.air > .001) mix(tgt, l.rest.x, l.rest.y + .32 * k, l.rest.z + .34 * k, w.air); if (w.lie > .001) mix(tgt, l.rest.x * 1.0, l.rest.y + .02, l.rest.z + .24 * k, w.lie); if (w.rear > .001) mix(tgt, l.rest.x * 1.1, l.rest.y + .62 * k + Math.sin(this.T * 7 + sd) * .06, l.rest.z + .30 * k, w.rear) }
    else { if (w.air > .001) mix(tgt, l.rest.x, l.rest.y + .16 * k, l.rest.z - .34 * k, w.air); if (w.sit > .001) mix(tgt, l.rest.x * 1.45, l.rest.y, l.rest.z + .38 * k, w.sit); if (w.lie > .001) mix(tgt, l.rest.x * 1.7, l.rest.y + .02, l.rest.z + .26 * k, w.lie) }
    if (this.dangling) {
      const kick = Math.max(0,Math.sin(this.T*2.4+sd)-.67)*3
      const swing = (.23+kick)*Math.sin(this.T * 14.7 + (l.fore ? 0 : 2.2) + sd * 1.4)
      tgt.set(l.rest.x, l.rest.y + (.09 + .055*swing)*k, l.rest.z + (.16*swing - .08)*k)
    }
    if (w.side > .01) mix(tgt, l.rest.x + (sd > 0 ? -.0 : .06) * k, l.rest.y + .10 * k, l.rest.z + (l.fore ? .10 : -.06) * k, w.side)
    const m = l.sw > 0 ? l.sw : 0, sw = Math.sin(Math.PI * m) * (l.sw > 0 ? 1 : 0)
    // 肩胛隨步伐前後滑動，讓肩部真的在動
    let hipI: number, i0 = 0
    if (l.fore) {
      const s = l.j[0]; const dz = clamp((tgt.z - l.rest.z) / k, -.5, .5); q1.setFromAxisAngle(X, -dz * .62 + w.lie * .3); O[s].copy(O[par]).multiply(q1); P[s].copy(R[s]).sub(R[par]).applyQuaternion(O[par]).add(P[par]); P[s].y += Math.max(0, .02 - Math.abs(dz) * .05) * (l.planted ? 1 : -.4) * k
      hipI = l.j[1]; P[hipI].copy(R[hipI]).sub(R[s]).applyQuaternion(O[s]).add(P[s]); i0 = 1
    } else { hipI = l.j[0]; P[hipI].copy(R[hipI]).sub(R[par]).applyQuaternion(O[par]).add(P[par]) }
    const H = P[hipI], kn = l.j[i0 + 1], an = l.j[i0 + 2], tj = l.j[i0 + 3]
    const L1 = R[hipI].distanceTo(R[kn]), L2 = R[kn].distanceTo(R[an]), L3 = R[an].distanceTo(R[tj])
    // 掌骨／蹠骨方向：支撐期隨身體前移而前傾，擺動期向後收折
    const dz = clamp((tgt.z - H.z) / k, -.6, .6); let a: number
    if (l.fore) a = l.planted ? -dz * .75 : -dz * .5 - sw * 1.55 * (1 - m * .55); else a = l.planted ? -dz * .55 : -dz * .3 - sw * .55
    a = lerp(a, l.fore ? -.2 : -.5, w.air); a = lerp(a, l.fore ? .9 : .95, w.lie); if (!l.fore) a = lerp(a, 1.24, w.sit); if (l.fore) a = lerp(a, -1.0, w.rear)
    const md = t1.copy(R[an]).sub(R[tj]).applyAxisAngle(X, -a), K = P[an].copy(tgt).add(md)
    if (this.sp.name === 'hare' && w.lie < .5) { const lo = H.y - (L1 + L2) * (l.fore ? .52 : .46); if (K.y > lo) { tgt.y += lo - K.y; K.y = lo } }   // 腿太短，收腳時別讓膝蓋翻過背
    const max = (L1 + L2) * .992, min = Math.abs(L1 - L2) * 1.08
    for (let it = 0; it < 2; it++) {
      t2.copy(K).sub(H); let d = t2.length(); if (d > max || d < min) { t2.multiplyScalar((d > max ? max : min) / d); K.copy(H).add(t2); t3.copy(K).sub(tgt).setLength(L3); K.copy(tgt).add(t3) }
    }
    t2.copy(K).sub(H); let d = t2.length(); if (d > max) { t2.multiplyScalar(max / d); const mv = t3.copy(H).add(t2).sub(K); K.add(mv); tgt.add(mv); d = max }
    const u = t2.normalize(), ax = clamp((L1 * L1 - L2 * L2 + d * d) / (2 * d), -L1, L1), hh = Math.sqrt(Math.max(0, L1 * L1 - ax * ax))
    const pole = t3.set(sd * (l.fore ? .10 : .16), 0, l.fore ? -1 : 1); pole.addScaledVector(u, -pole.dot(u)).normalize()
    P[kn].copy(H).addScaledVector(u, ax).addScaledVector(pole, hh); P[tj].copy(tgt)
    
    this.seg(hipI, kn, O[par]); this.seg(kn, an, O[hipI]); this.seg(an, tj, O[kn])
    // 腳掌：支撐期貼地，離地時趾尖下垂
    let pt = l.planted ? clamp((H.z - tgt.z) / k - .16, 0, .5) * 1.1 : (m < .6 ? .95 * Math.sin(m / .6 * Math.PI * .9 + .25) : -.18 * Math.sin((m - .6) / .4 * Math.PI)); pt = lerp(pt, .5, w.air); pt = lerp(pt, 0, Math.max(w.lie, l.fore ? 0 : w.sit)); if (l.fore) pt = lerp(pt, .7, w.rear)
    l.pitch = damp(l.pitch, pt, 22, dt); q1.setFromAxisAngle(X, this.pitch * (l.planted ? 1 : .5) * (1 - w.side) + l.pitch); O[tj].copy(q1)
  }
}
