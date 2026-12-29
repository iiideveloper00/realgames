import { Quaternion, Vector3 } from '@babylonjs/core/Maths/math.vector'
import { TransformNode } from '@babylonjs/core/Meshes/transformNode'
import { Mesh } from '@babylonjs/core/Meshes/mesh'
import { VertexBuffer } from '@babylonjs/core/Buffers/buffer'
import { PhysicsBody } from '@babylonjs/core/Physics/v2/physicsBody'
import { PhysicsShapeCapsule } from '@babylonjs/core/Physics/v2/physicsShape'
import { PhysicsMotionType } from '@babylonjs/core/Physics/v2/IPhysicsEnginePlugin'
import { PhysicsRaycastResult } from '@babylonjs/core/Physics/physicsRaycastResult'
import type { Scene } from '@babylonjs/core/scene'
import { clamp, damp, T3, V } from '../core/math'
import { mats } from '../core/mats'
import { Geo } from '../core/geo'
import { Human } from '../people/human'
import type { Waves, WaveSample } from '../sea/waves'
const N = 18, HM = 6400, REEL = [1, 1.25, 1.35, 1.7]
export const LMIN = 1.5
/** 吊索與救生員：救生員是 Havok 剛體，鋼索繃緊時以張力拉住；鋼索本體用 Verlet 質點算下垂與擺動。 */
export class Winch {
  /** man＝救生員，bucket＝消防吊桶 */
  kind: 'man' | 'bucket' = 'man'; water = 0; dumping = false; private bucket: Mesh; private surf: Mesh; private lastM = 0; /** 機工長經驗：多一點減擺 */ skill = 0
  /** 第一趟絞車轉快一點 */ fast = 1; out = false; L = LMIN; tension = 0; swing = 0; speed = 0; hp = 100; onDeck = false; inWater = false; steady = 0; level = 0; maxL = 48
  man: Human; pos = V(); vel = V(); body: PhysicsBody; node: TransformNode; hook = V(); riders: Human[] = []; walk: Vector3 | null = null; /** 救生員自己游向目標時，機工長會跟著放鬆鋼索，游得也快一點 */ give = false
  onHit: (dmg: number, why: string) => void = () => {}; onSplash: (p: Vector3, power: number) => void = () => {}
  private sw = new Quaternion(); private yq = new Quaternion(); private P: Vector3[] = []; private O: Vector3[] = []; private mesh: Mesh; private vp: Float32Array; private vn: Float32Array; private gear: Mesh; private f = V(); private t = V(); private ws: WaveSample = { h: 0, nx: 0, ny: 1, nz: 0, vx: 0, vy: 0, vz: 0, jac: 1 }; private wet = false; private ray = new PhysicsRaycastResult(); private pv = V(); private facing = 0; private hitT = 0
  constructor(private scene: Scene) {
    this.node = new TransformNode('swimmer', scene); this.node.rotationQuaternion = new Quaternion(); this.man = new Human(scene, 'swimmer'); this.man.pose = 'hang'
    this.body = new PhysicsBody(this.node, PhysicsMotionType.DYNAMIC, false, scene); const s = new PhysicsShapeCapsule(V(0, -0.52, 0), V(0, 0.52, 0), 0.34, scene); s.material = { friction: 0.8, restitution: 0.05 }; this.body.shape = s; this.body.setMassProperties({ mass: 95, inertia: V() }); this.body.disablePreStep = false; this.body.setLinearDamping(0); this.body.setGravityFactor(1)
    for (let i = 0; i < N; i++) { this.P.push(V()); this.O.push(V()) } const g = new Geo().tube(Array.from({ length: N }, (_, i) => [0, -i, 0] as [number, number, number]), 0.02, 5); g.color = [0.3, 0.3, 0.3]; this.mesh = g.build('cable', scene, mats.plain('cable', 0.45, 0.6)); this.mesh.alwaysSelectAsActiveMesh = true
    this.mesh.setVerticesData(VertexBuffer.PositionKind, this.mesh.getVerticesData(VertexBuffer.PositionKind)!, true); this.mesh.setVerticesData(VertexBuffer.NormalKind, this.mesh.getVerticesData(VertexBuffer.NormalKind)!, true); this.vp = new Float32Array(N * 6 * 3); this.vn = new Float32Array(N * 6 * 3)
    const k = new Geo(); k.color = [0.55, 0.56, 0.57]; k.at([0, 0.06, 0], null, (q) => q.cyl(0.035, 0.05, 0.16, 12)); k.at([0, -0.10, 0], [90, 0, 0], (q) => q.torus(0.065, 0.016, 16, 8)); k.color = [0.72, 0.30, 0.03]; k.at([0, 0.18, 0], null, (q) => q.cyl(0.05, 0.05, 0.10, 12)); this.gear = k.build('hook', scene, mats.plain('hook', 0.4, 0.5))
    const b = new Geo(); b.uvs = 1; b.color = [0.78, 0.20, 0.02]; b.surf((u, v) => { const a = u * 6.283185, r = 0.62 + 0.26 * v ** 0.7 + 0.025 * Math.cos(a * 8), c = Math.cos(a), s = Math.sin(a); return [c * r, -0.85 + 1.35 * v, s * r, c, -0.25, s, u * 5, v * 1.5] }, 32, 6); b.at([0, -0.85, 0], null, (q) => q.cyl(0.62, 0.62, 0.05, 24)); b.color = [0.08, 0.08, 0.08]; b.at([0, 0.5, 0], null, (q) => q.torus(0.9, 0.035, 32, 6)); b.color = [0.30, 0.31, 0.32]; for (let i = 0; i < 8; i++) { const a = i * 0.7854; b.tube([[Math.cos(a) * 0.88, 0.5, Math.sin(a) * 0.88], [0, 1.02, 0]], 0.012, 4) }
    this.bucket = b.build('bucket', scene, mats.surf('cloth', { scale: 1, bump: 0.8 })); this.surf = new Geo().col(0.10, 0.17, 0.18).cyl(0.84, 0.84, 0.02, 24).build('bwater', scene, mats.plain('bwater', 0.08, 0), this.bucket); this.bucket.rotationQuaternion = new Quaternion(); this.setOut(false, V())
  }
  get anchor() { return this.P[0] }
  get mass() { return this.kind === 'bucket' ? 80 + this.water * 520 : 95 + this.riders.length * 78 }
  get cap() { return this.kind === 'bucket' ? 16 : this.maxL }
  setOut(on: boolean, h: Vector3) { this.out = on; this.L = LMIN; this.tension = 0; this.swing = 0; this.steady = 0; this.mesh.setEnabled(on); this.gear.setEnabled(on); this.man.root.setEnabled(on && this.kind === 'man'); this.bucket.setEnabled(on && this.kind === 'bucket'); this.water = 0; this.dumping = false; this.wet = false; this.pos.set(h.x, on ? h.y - LMIN - 1.05 : -400, h.z); this.vel.setAll(0); this.node.position.copyFrom(this.pos); this.body.setMotionType(on ? PhysicsMotionType.DYNAMIC : PhysicsMotionType.STATIC); this.body.setLinearVelocity(this.vel); for (let i = 0; i < N; i++) { Vector3.LerpToRef(h, this.t.set(h.x, h.y - LMIN, h.z), i / (N - 1), this.P[i]); this.O[i].copyFrom(this.P[i]) } this.body.setMassProperties({ mass: this.mass, inertia: V() }) }
  /** 剛扣上幾秒：先抓著吊帶爬上來，救生員往上揮手 */ private hug = 9
  addRider(h: Human) { this.riders.push(h); h.pose = 'climb'; this.hug = 0; this.body.setMassProperties({ mass: this.mass, inertia: V() }) }
  /** 物理子步：在 Havok 步進前施力。hv = 吊點速度。回傳作用在直升機上的加速度 */
  step(dt: number, H: Vector3, hv: Vector3, cmd: number, waves: Waves, wind: Vector3, gust: Vector3, washK: number, load: Vector3) {
    load.setAll(0); if (!this.out) return
    this.pos.copyFrom(this.node.position); this.body.getLinearVelocityToRef(this.vel); const p = this.pos, v = this.vel, m = this.mass
    const sp = 3.0 * REEL[this.level] * this.fast; this.speed = damp(this.speed, cmd * sp, 5, dt); const L0 = this.L; this.L = clamp(this.L + this.speed * dt, LMIN, this.cap); if (this.L === L0) this.speed = 0; if (this.give && this.walk && cmd >= 0 && (this.inWater || this.onDeck)) { const need = Math.min(this.cap, Math.hypot(H.x - this.walk.x, H.y - p.y - 1.05, H.z - this.walk.z) + 1.4); if (this.L < need) this.L = Math.min(need, this.L + 3 * dt) }
    const slackL = Math.hypot(H.x - p.x, H.y - p.y - 1.05, H.z - p.z) + 2.6; if (this.L > slackL && this.L > L0 && !(this.give && this.walk)) { this.L = Math.max(L0, slackL); this.speed = 0 } // 絞車手看到鋼索鬆了就會停放
    const hook = this.hook.set(p.x, p.y + 1.05, p.z), d = this.t.copyFrom(H).subtractInPlace(hook), dist = d.length() || 1; d.scaleInPlace(1 / dist); const f = this.f.setAll(0)
    if (dist > this.L) { const rel = (hv.x - v.x) * d.x + (hv.y - v.y) * d.y + (hv.z - v.z) * d.z, T = clamp((dist - this.L) * m * 170 + (rel - this.speed) * m * 13, 0, m * 60); this.tension = damp(this.tension, T, 14, dt); f.addInPlaceFromFloats(d.x * T, d.y * T, d.z * T); load.copyFrom(d).scaleInPlace(-T / HM) } else this.tension = damp(this.tension, 0, 14, dt)
    // 風與下洗推動、空氣阻尼；絞車等級越高，救生員穩索能力越好
    const S = this.ws; waves.sample(p.x, p.z, S); const sub = clamp((S.h - (p.y - 0.9)) / 1.45); this.inWater = sub > 0.15; const air = 1 - sub, cd = 0.75 * air, rx = wind.x + gust.x - v.x, rz = wind.z + gust.z - v.z, rs = Math.hypot(rx, rz)
    f.x += rx * rs * cd * 0.5; f.z += rz * rs * cd * 0.5; const dampK = m * (0.10 + 0.05 * this.level + this.skill * 0.012 + (this.kind === 'bucket' ? 0.42 : this.fast !== 1 ? 1.1 : 0)) * air; f.x += (hv.x - v.x) * dampK; f.z += (hv.z - v.z) * dampK
    const wk = washK * air * m * 0.9 * clamp(1 - Math.abs(dist - 14) / 20); f.x += Math.sin(p.y * 1.7 + dist * 2.1) * wk; f.z += Math.cos(p.y * 1.3 + dist * 1.7) * wk
    if (this.kind === 'bucket') { const dep = clamp((S.h - (p.y - 0.8)) / 1.4); if (this.dumping) { this.water = Math.max(0, this.water - dt / 1.15); if (this.water <= 0) this.dumping = false } else if (dep > 0.3) this.water = Math.min(1, this.water + dt * 0.95 * dep); if (dep > 0) { f.y += m * 9.81 * 0.9 * dep - v.y * m * 1.6 * dep; f.x += (S.vx - v.x) * m * 1.4 * dep; f.z += (S.vz - v.z) * m * 1.4 * dep; if (!this.wet) { this.wet = true; this.onSplash(V(p.x, S.h, p.z), 0.7) } } else if (p.y - S.h > 1.6) this.wet = false; if (Math.abs(this.mass - this.lastM) > 12) { this.lastM = this.mass; this.body.setMassProperties({ mass: this.lastM, inertia: V() }) } } else if (sub > 0) { f.y += m * 9.81 * 1.28 * sub; const k = m * 2.4 * sub; f.x += (S.vx - v.x) * k; f.y += (S.vy - v.y) * k * 1.4; f.z += (S.vz - v.z) * k; if (!this.wet) { this.wet = true; const imp = Math.hypot(v.x - S.vx, v.y - S.vy, v.z - S.vz); this.onSplash(V(p.x, S.h, p.z), clamp(imp / 5, 0.2, 1.5)); if (imp > 7.5) this.onHit((imp - 7.5) * 7, '被浪打中') } } else if (p.y - S.h > 1.6) this.wet = false
    if (this.walk && (this.onDeck || this.inWater)) { const wx = this.walk.x - p.x, wz = this.walk.z - p.z, l = Math.hypot(wx, wz); if (l > 0.25) { const s = (this.onDeck ? 1.7 : 1.9) * (this.give ? 1.4 : 1), bx = this.inWater ? S.vx : this.pv.x, bz = this.inWater ? S.vz : this.pv.z; f.x += (wx / l * s + bx - v.x) * m * 4; f.z += (wz / l * s + bz - v.z) * m * 4; if (this.onDeck) f.y += m * 3.5 } }
    this.body.applyForce(f, p); this.swing = Math.acos(clamp(d.y, -1, 1)); const lat = Math.hypot(v.x - hv.x, v.z - hv.z); this.steady = this.swing < 0.24 && lat < 1.9 ? this.steady + dt : 0
  }
  /** Havok 步進之後：讀回位置、甲板偵測、鋼索質點 */
  post(dt: number, H: Vector3, wind: Vector3, time: number, deckVel: Vector3 | null, waves: Waves) {
    if (!this.out) return; const v0 = this.t.copyFrom(this.vel); this.pos.copyFrom(this.node.position); this.body.getLinearVelocityToRef(this.vel); const p = this.pos; if (deckVel) this.pv.copyFrom(deckVel)
    const dv = Math.hypot(this.vel.x - v0.x, this.vel.y - v0.y, this.vel.z - v0.z); this.hitT -= dt; if (dv > 3.6 && this.hitT < 0 && !this.inWater && this.kind === 'man') { this.hitT = 0.7; this.onHit((dv - 3) * 9, '撞擊') }
    const pe = this.scene.getPhysicsEngine() as any; pe.raycastToRef(T3(p.x, p.y - 0.90, p.z), T3(p.x, p.y - 1.22, p.z), this.ray); this.onDeck = this.ray.hasHit || (!this.inWater && this.L > 4 && this.tension < this.mass * 2 && Math.abs(this.vel.y - (deckVel?.y ?? 0)) < 1.1)
    // 鋼索
    const hk = this.hook.set(p.x, p.y + 1.05, p.z), seg = Math.max(this.L, Vector3.Distance(H, hk)) / (N - 1), g = 9.81 * dt * dt; for (let i = 1; i < N - 1; i++) { const a = this.P[i], o = this.O[i], vx = (a.x - o.x) * 0.985, vy = (a.y - o.y) * 0.985, vz = (a.z - o.z) * 0.985; o.copyFrom(a); a.x += vx + (wind.x * 0.9 + Math.sin(time * 9 + i) * 3) * dt * dt; a.y += vy - g; a.z += vz + (wind.z * 0.9 + Math.cos(time * 8 + i * 1.3) * 3) * dt * dt } this.P[0].copyFrom(H); this.P[N - 1].copyFrom(hk)
    for (let it = 0; it < 14; it++) for (let i = 0; i < N - 1; i++) { const a = this.P[i], b = this.P[i + 1], dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z, l = Math.hypot(dx, dy, dz) || 1, k = (l - seg) / l * (i === 0 || i === N - 2 ? 1 : 0.5); if (i > 0) { a.x += dx * k; a.y += dy * k; a.z += dz * k } if (i < N - 2) { b.x -= dx * k; b.y -= dy * k; b.z -= dz * k } }
    const w = waves.height(p.x, p.z); for (let i = 1; i < N - 1; i++) if (this.P[i].y < w) this.P[i].y = w + 0.02
  }
  /** 自動絞車依實際吊點與落點拉直繩索，末端跟著船或落海者。 */
  guide(h: Vector3, to: Vector3, fraction: number, dt: number) {
    const y = this.pos.y
    Vector3.LerpToRef(h, to, fraction, this.pos)
    this.pos.y -= (1-fraction)*(LMIN+1.05)
    this.speed = (y-this.pos.y)/Math.max(.001,dt)
    this.L = Math.max(LMIN, h.y-this.pos.y-1.05)
    this.node.position.copyFrom(this.pos)
    this.hook.set(this.pos.x,this.pos.y+1.05,this.pos.z)
    this.vel.setAll(0)
    for (let i=0; i<N; i++) {
      const k=i/(N-1)
      Vector3.LerpToRef(h,this.pos,k,this.P[i])
      this.P[i].y+=1.05*k
    }
  }
  render(dt: number, t: number, cam: Vector3, heading: number) {
    if (!this.out) return; const p = this.pos, a = this.P, up = this.t.copyFrom(a[N - 3]).subtractInPlace(a[N - 1]); if (this.onDeck || this.inWater || up.y < 0.2) up.set(0, 1, 0); up.normalize(); this.facing = heading; const q = this.man.root.rotationQuaternion ?? (this.man.root.rotationQuaternion = new Quaternion()), sw = this.sw; Quaternion.FromUnitVectorsToRef(Vector3.UpReadOnly, up, sw); const yaw = this.walk ? Math.atan2(this.walk.x - p.x, this.walk.z - p.z) : heading - 0.6 + Math.sin(t * 0.5) * 0.35
    if (this.kind === 'man') { Quaternion.RotationYawPitchRollToRef(yaw, 0, 0, this.yq); sw.multiplyToRef(this.yq, this.yq); Quaternion.SlerpToRef(q, this.yq, clamp(dt * 5), q) }; this.hug += dt; this.man.pose = this.riders.length && this.hug < 2.3 ? 'signal' : this.onDeck ? 'stand' : this.inWater ? (this.riders.length ? 'hang' : 'swim') : 'hang'; const off = this.onDeck ? -0.88 : -0.98; this.man.root.position.set(p.x + up.x * off, p.y + up.y * off, p.z + up.z * off); this.man.update(dt, t)
    if (this.kind === 'bucket') { this.bucket.position.copyFrom(p); Quaternion.SlerpToRef(this.bucket.rotationQuaternion!, sw, clamp(dt * 6), this.bucket.rotationQuaternion!); this.surf.setEnabled(this.water > 0.04); this.surf.position.y = -0.8 + 1.25 * this.water; this.surf.scaling.set(0.74 + 0.26 * this.water, 1, 0.74 + 0.26 * this.water) }
    for (let i = 0; i < this.riders.length; i++) { const r = this.riders[i], s = i ? -1 : 1, f = Math.sin(yaw), c = Math.cos(yaw), rq = r.root.rotationQuaternion ?? (r.root.rotationQuaternion = new Quaternion()); Quaternion.RotationYawPitchRollToRef(yaw + Math.PI, 0, 0, this.yq); sw.multiplyToRef(this.yq, this.yq); Quaternion.SlerpToRef(rq, this.yq, clamp(dt * 6), rq); r.pose = i === this.riders.length - 1 && this.hug < 1.1 ? 'climb' : 'sling'; r.root.position.set(this.man.root.position.x + f * 0.42 * s, this.man.root.position.y - 0.02, this.man.root.position.z + c * 0.42 * s); r.update(dt, t) }
    let o = 0; for (let i = 0; i < N; i++) { const A = a[Math.max(0, i - 1)], B = a[Math.min(N - 1, i + 1)], tx = B.x - A.x, ty = B.y - A.y, tz = B.z - A.z, l = Math.hypot(tx, ty, tz) || 1; let sx = -tz / l, sz = tx / l; const sl = Math.hypot(sx, sz); if (sl < 1e-3) { sx = 1; sz = 0 } else { sx /= sl; sz /= sl } const ux = ty / l * sz, uy = (tz * sx - tx * sz) / l, uz = -ty / l * sx, r = Math.max(0.018, Math.hypot(a[i].x - cam.x, a[i].y - cam.y, a[i].z - cam.z) * 0.00195); for (let k = 0; k < 6; k++) { const w = k / 5 * 6.283185, c = Math.cos(w), s = Math.sin(w), nx = sx * c + ux * s, ny = uy * s, nz = sz * c + uz * s; this.vp[o] = a[i].x + nx * r; this.vp[o + 1] = a[i].y + ny * r; this.vp[o + 2] = a[i].z + nz * r; this.vn[o] = nx; this.vn[o + 1] = ny; this.vn[o + 2] = nz; o += 3 } }
    this.mesh.updateVerticesData(VertexBuffer.PositionKind, this.vp); this.mesh.updateVerticesData(VertexBuffer.NormalKind, this.vn); this.gear.position.copyFrom(this.hook)
  }
}
