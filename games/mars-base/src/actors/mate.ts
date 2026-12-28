// 第二位太空人「若海」：和主角同一套身體，會自己在基地走動、擦板子、照顧溫室、跟你說話。
import type { Scene } from '@babylonjs/core/scene'
import { Quaternion, Vector3 } from '@babylonjs/core/Maths/math.vector'
import { Astronaut, JN } from './astronaut'
import type { Terrain } from '../world/terrain'
import type { Dust, Tracks } from '../world/fx'

export interface Job { p: Vector3; r: number; look: Vector3; act: boolean; t: number; done?: () => void }
export class Mate extends Astronaut {
  here = false; job: Job | null = null; follow = false; private wait = 1; private stuck = 0; private side = 0; private last = new Vector3(); private made = false; wave = 0; private rest_ = 0; private skip_ = 0
  constructor(s: Scene, T: Terrain, dust: Dust, tracks: Tracks) { super(s, T, dust, tracks); this.lamp.on = false; this.fine = false }
  /** 第一次出場時才建模：同一套太空衣，識別帶換成藍綠色 */
  make() { if (this.made) return; this.made = true; this.plain() }
  show(on: boolean) { this.here = on; this.rest_ = 0; this.root.setEnabled(on); for (const m of this.meshes) m.setEnabled(on); if (!on) this.ctl?.setPosition(new Vector3(0, -400, 0)) }
  put(p: Vector3, yaw = 0) { if (!this.ctl) this.init(p, yaw); else this.teleport(p, yaw); this.previous.copyFrom(p); this.root.position.copyFrom(p); this.prevYaw = yaw; this.sampled = false; this.elapsed = 0; this.job = null; this.wait = 1.5; this.stuck = this.rest_ = this.skip_ = 0 }
  private elapsed = 0
  private previous = new Vector3()
  private prevYaw = 0
  private sampled = false
  private posed = false
  private interval = 1 / 30
  private lastHip = new Vector3()
  private hip = new Vector3()
  private lastPose = JN.map(() => Quaternion.Identity())
  private blend = Quaternion.Identity()
  get displayed() { return this.root.position }
  /** pick：做完一件事後，挑下一件 */
  think(dt: number, hero: Vector3, pick: () => Job | null) {
    if (!this.here || !this.ctl) return
    // 居民碰撞每秒 30 次，根節點在前後兩個位置間內插。主角和車輛維持原頻率。
    this.posed = false
    this.elapsed += dt
    // 遠處且鏡頭、投影都看不到時，每秒十次維持工作和移動。回到鏡頭立即補足餘數。
    const far = !this.follow && Vector3.DistanceSquared(hero, this.pos) > 18 ** 2
    const unseen = far && (this.root as any).off && !(this.root as any).casting
    const step = unseen ? .1 : far ? .05 : 1 / 30
    while (this.elapsed + 1e-9 >= step) {
      this.previous.copyFrom(this.pos); this.prevYaw = this.yaw
      this.advance(step, hero, pick, far)
      this.elapsed -= step
    }
    const k = this.elapsed / step, dy = this.yaw - this.prevYaw
    Vector3.LerpToRef(this.previous, this.pos, k, this.root.position)
    Quaternion.RotationYawPitchRollToRef(this.prevYaw + Math.atan2(Math.sin(dy), Math.cos(dy)) * k, 0, 0, this.root.rotationQuaternion!)
    if (!this.sampled) return
    if (far || (this.root as any).off) {
      // 遠處只在姿勢取樣時送骨架，位置和朝向仍每格內插。
      if (this.posed && (far || (this.root as any).casting)) {
        this.capture() // 影子已經用新姿勢，回到畫面不要再從舊姿勢內插
        this.joints[0].position = this.n.pelvis.position
        for (let i = 0; i < this.joints.length; i++) this.joints[i].rotationQuaternion = this.n[JN[i]].rotationQuaternion!
      }
      return
    }
    // 保留兩次骨架取樣，只在顯示時混合，避免每格重算雙腳落點。
    const t = Math.min(1, (this.skip_ + this.elapsed) / this.interval)
    Vector3.LerpToRef(this.lastHip, this.n.pelvis.position, t, this.hip)
    this.joints[0].position = this.hip
    for (let i = 0; i < this.joints.length; i++) {
      Quaternion.SlerpToRef(this.lastPose[i], this.n[JN[i]].rotationQuaternion!, t, this.blend)
      this.joints[i].rotationQuaternion = this.blend
    }
  }
  private direction = new Vector3()
  private advance(dt: number, hero: Vector3, pick: () => Job | null, far: boolean) {
    const h = Math.hypot(hero.x - this.pos.x, hero.z - this.pos.z); let w = ZERO, run = false; this.reachT = 0
    const go = (t: Vector3, r: number) => {
      const dx = t.x - this.pos.x, dz = t.z - this.pos.z, d = Math.hypot(dx, dz); if (d < r) return true
      this.stuck = Math.hypot(this.pos.x - this.last.x, this.pos.z - this.last.z) < dt * .35 ? this.stuck + dt : Math.max(0, this.stuck - dt * .5); if (this.stuck > .7) { this.stuck = 0; this.side = (this.side > 0 ? -1 : 1) * 1.6 } this.side -= Math.sign(this.side) * Math.min(Math.abs(this.side), dt); const a = Math.atan2(dx, dz) + Math.sign(this.side) * 1.25; run = d > 9; const k = run ? 1 : .8; w = this.direction.set(Math.sin(a) * k, 0, Math.cos(a) * k); return false
    }
    if (this.follow) { if (go(hero, 2.6)) this.turn(hero, dt); if (h > 60) this.job = null }
    else if (h < 2.6 && !this.job?.act) { this.turn(hero, dt) }
    else if (this.job) { const j = this.job; if (go(j.p, j.r)) { this.turn(j.look, dt); if (j.act) this.reachT = 1; j.t -= dt; if (j.t <= 0) { j.done?.(); this.job = null; this.wait = 1.5 + Math.random() * 4 } } } else { this.wait -= dt; if (this.wait <= 0) this.job = pick() }
    this.last.copyFrom(this.pos)
    // 站定了就不必每格重算碰撞；鏡頭外的人也不必每格擺姿勢（三位居民加起來原本佔掉主執行緒兩成）
    this.rest_ = w === ZERO && this.grounded && Math.hypot(this.vel.x, this.vel.z) < .03 ? this.rest_ + dt : 0; if (this.rest_ > .4) this.vel.setAll(0); else this.move(dt, w, run, false, 1)
    // 位置逐格內插，遠處與站定的居民少算幾次骨架和腳步。
    if ((this.root as any).off && !(this.root as any).casting) { this.sampled = false; this.skip_ = 0; return }
    const interval = (this.root as any).off ? .1 : h > 18 || this.rest_ > .4 ? .05 : 1 / 30
    this.skip_ += dt
    // 回到近景時一次消化舊間隔的餘數，不讓每格內插都從終點開始。
    const faster = interval < this.interval
    this.interval = interval
    if (this.skip_ + 1e-9 < this.interval && this.sampled) return
    const step = faster ? this.skip_ : Math.min(this.skip_, this.interval)
    this.skip_ = Math.max(0, this.skip_ - step)
    // 畫面外只用新姿勢投影，think 會在取樣後保留它。
    if (this.sampled && !far && !(this.root as any).off) this.capture()
    this.lookYaw = h < 9 ? Math.atan2(hero.x - this.pos.x, hero.z - this.pos.z) : this.yaw
    this.lookPitch = 0; this.poseFrame(step); this.posed = true
    if (!this.sampled) { if (!(this.root as any).off) this.capture(); this.sampled = true }
  }
  private capture() {
    this.lastHip.copyFrom(this.n.pelvis.position)
    for (let i = 0; i < JN.length; i++) this.lastPose[i].copyFrom(this.n[JN[i]].rotationQuaternion!)
  }
  private turn(p: Vector3, dt: number) { const d = Math.atan2(p.x - this.pos.x, p.z - this.pos.z) - this.yaw; this.yaw += Math.atan2(Math.sin(d), Math.cos(d)) * Math.min(1, dt * 4) }
}
const ZERO = Vector3.Zero()
