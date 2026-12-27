import { Quaternion, Vector3 } from '@babylonjs/core/Maths/math.vector'
import type { Scene } from '@babylonjs/core/scene'
import { Human, type Outfit, type Pose } from '../people/human'
import type { Ship } from '../ships/ship'
import type { Waves } from '../sea/waves'
import type { Fx } from '../sea/fx'
import { clamp, damp, V, wrapPi } from '../core/math'
/** 等待救援的人：在船上（跟著甲板走）或在浪裡（隨流漂、被下洗氣流推開） */
export class Victim {
  human: Human; pos = V(); state: 'wait' | 'hook' | 'aboard' | 'lost' | 'safe' = 'wait'; /** 正往救生筏游 */ goTo: { ship: Ship; seat: Vector3 } | null = null; site = 0; /** 已坐進機艙：人由直升機帶著，現場收掉時不能跟著消失 */ kept = false; found = true; group = ''; yaw = Math.random() * 6; drift = V(); lamp: ReturnType<Fx['addHalo']> | null = null
  private rel = V(); private sp = V()
  constructor(private scene: Scene, private fx: Fx, outfit: Outfit, public name: string, public ship: Ship | null, public local: Vector3, public posed: Pose = 'wave') {
    this.human = new Human(scene, outfit); this.human.root.rotationQuaternion = new Quaternion(); this.human.pose = ship ? posed : 'water'; if (outfit === 'dummy') this.human.pose = 'stand'; if (!ship) this.pos.copyFrom(local)
  }
  light(on: boolean) {
    if (on && !this.lamp) {
      this.lamp = this.fx.addHalo([0.9, 1, 0.95], 3, 0.6, 0.0035)
      this.lamp.p.set(this.pos.x, this.pos.y + 1.75, this.pos.z)
    }
    if (!on && this.lamp) { this.fx.removeHalo(this.lamp); this.lamp = null }
  }
  /** 身體中心 */
  private target = V(); private identity = Quaternion.Identity()
  private sample = { h: 0, nx: 0, ny: 1, nz: 0, vx: 0, vy: 0, vz: 0, jac: 1 }
  center(o = this.target) { return o.set(this.pos.x, this.pos.y + 0.95, this.pos.z) }
  update(dt: number, t: number, w: Waves, heli: Vector3, wash: { x: number; y: number; z: number; w: number }, visR: number) {
    if (this.lamp) { this.lamp.on = this.state === 'wait' && (t * 0.9 + this.yaw) % 1 < 0.14; this.lamp.p.set(this.pos.x, this.pos.y + 1.75, this.pos.z) }
    if (this.state !== 'wait' && this.state !== 'safe') return
    if (this.goTo && !this.ship) { const g = this.goTo.ship.pos, dx = g.x - this.pos.x, dz = g.z - this.pos.z, l = Math.hypot(dx, dz); this.human.pose = 'swim'; if (l > 2.1) { this.pos.x += dx / l * 1.9 * dt; this.pos.z += dz / l * 1.9 * dt } else { this.ship = this.goTo.ship; this.local = this.goTo.seat; this.human.pose = 'sit'; this.state = 'safe'; this.light(false) } }
    const q = this.human.root.rotationQuaternion!; let want = this.goTo && !this.ship ? Math.atan2(this.goTo.ship.pos.x - this.pos.x, this.goTo.ship.pos.z - this.pos.z) : Math.atan2(heli.x - this.pos.x, heli.z - this.pos.z)
    if (this.ship) { this.ship.toWorld(this.local, this.pos); Quaternion.RotationYawPitchRollToRef(this.yaw, 0, 0, q); const sq = this.ship.root.rotationQuaternion!; Quaternion.SlerpToRef(this.identity, sq, 0.15, this.tq); this.tq.multiplyToRef(q, q) } else {
      const s = w.sample(this.pos.x, this.pos.z, this.sample); const dx = this.pos.x - wash.x, dz = this.pos.z - wash.y, l = Math.hypot(dx, dz) || 1, k = wash.z > 0.55 ? (wash.z - 0.55) * 2.6 * clamp(1.6 - l / wash.w) : 0
      this.sp.x = damp(this.sp.x, dx / l * k, 1, dt); this.sp.z = damp(this.sp.z, dz / l * k, 1, dt); this.pos.x += (this.drift.x + this.sp.x) * dt; this.pos.z += (this.drift.z + this.sp.z) * dt; this.pos.y = damp(this.pos.y, s.h - 1.36, 9, dt); Quaternion.RotationYawPitchRollToRef(this.yaw, s.nz * 0.5, -s.nx * 0.5, q)
    }
    this.yaw += clamp(wrapPi(want - this.yaw), -1, 1) * dt * 1.6; this.human.root.position.copyFrom(this.pos); const d = Vector3.Distance(heli, this.pos); if (this.human.root.isEnabled(false) !== (d < visR)) this.human.root.setEnabled(d < visR); if (d < 160) this.human.update(dt, t)
  }
  private tq = new Quaternion()
  remove() { this.light(false); if (!this.kept) this.human.dispose() }
}
