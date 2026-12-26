// 第二位太空人「若海」：和主角同一套身體，會自己在基地走動、擦板子、照顧溫室、跟你說話。
import type { Scene } from '@babylonjs/core/scene'
import { Vector3 } from '@babylonjs/core/Maths/math.vector'
import { Astronaut } from './astronaut'
import type { Terrain } from '../world/terrain'
import type { Dust, Tracks } from '../world/fx'

export interface Job { p: Vector3; r: number; look: Vector3; act: boolean; t: number; done?: () => void }
export class Mate extends Astronaut {
  here = false; job: Job | null = null; follow = false; private wait = 1; private stuck = 0; private side = 0; private last = new Vector3(); private made = false; wave = 0
  constructor(s: Scene, T: Terrain, dust: Dust, tracks: Tracks) { super(s, T, dust, tracks); this.lamp.on = false }
  /** 第一次出場時才建模：同一套太空衣，識別帶換成藍綠色 */
  make() { if (this.made) return; this.made = true; this.plain() }
  show(on: boolean) { this.here = on; this.root.setEnabled(on); for (const m of this.meshes) m.setEnabled(on); if (!on) this.ctl?.setPosition(new Vector3(0, -400, 0)) }
  put(p: Vector3, yaw = 0) { if (!this.ctl) this.init(p, yaw); else this.teleport(p, yaw); this.job = null; this.wait = 1.5; this.stuck = 0 }
  /** pick：做完一件事後，挑下一件 */
  think(dt: number, hero: Vector3, pick: () => Job | null) {
    if (!this.here || !this.ctl) return; const h = Math.hypot(hero.x - this.pos.x, hero.z - this.pos.z); let w = ZERO, run = false; this.reachT = 0
    const go = (t: Vector3, r: number) => {
      const dx = t.x - this.pos.x, dz = t.z - this.pos.z, d = Math.hypot(dx, dz); if (d < r) return true
      this.stuck = Math.hypot(this.pos.x - this.last.x, this.pos.z - this.last.z) < dt * .35 ? this.stuck + dt : Math.max(0, this.stuck - dt * .5); if (this.stuck > .7) { this.stuck = 0; this.side = (this.side > 0 ? -1 : 1) * 1.6 } this.side -= Math.sign(this.side) * Math.min(Math.abs(this.side), dt); const a = Math.atan2(dx, dz) + Math.sign(this.side) * 1.25; run = d > 9; const k = run ? 1 : .8; w = new Vector3(Math.sin(a) * k, 0, Math.cos(a) * k); return false
    }
    if (this.follow) { if (go(hero, 2.6)) this.turn(hero, dt); if (h > 60) this.job = null }
    else if (h < 2.6 && !this.job?.act) { this.turn(hero, dt) }
    else if (this.job) { const j = this.job; if (go(j.p, j.r)) { this.turn(j.look, dt); if (j.act) this.reachT = 1; j.t -= dt; if (j.t <= 0) { j.done?.(); this.job = null; this.wait = 1.5 + Math.random() * 4 } } } else { this.wait -= dt; if (this.wait <= 0) this.job = pick() }
    this.last.copyFrom(this.pos); this.move(dt, w, run, false, 1); this.lookYaw = h < 9 ? Math.atan2(hero.x - this.pos.x, hero.z - this.pos.z) : this.yaw; this.lookPitch = 0; this.animate(dt)
  }
  private turn(p: Vector3, dt: number) { const d = Math.atan2(p.x - this.pos.x, p.z - this.pos.z) - this.yaw; this.yaw += Math.atan2(Math.sin(d), Math.cos(d)) * Math.min(1, dt * 4) }
}
const ZERO = Vector3.Zero()
