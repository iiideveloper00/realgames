// 嘿咻：咬住大東西一起扛時，跟著拍子按「召集」，大家就越扛越快
import { clamp, damp, lerp } from '../core/math'
import type { Game } from './game'
export class Rhythm {
  on = false; t = 0; combo = 0; k = 1; len = 0.94; private hit = false; private idle = 0; best = 0; shown = 0
  constructor(private g: Game) {}
  /** 0＝正在拍點上，1＝離拍點最遠 */
  get off() { const u = this.t / this.len; return Math.min(u, 1 - u) * 2 }
  press() { if (!this.on) return false; const o = this.off * this.len * 0.5; if (o < 0.17 && !this.hit) { this.hit = true; this.idle = 0; this.combo = Math.min(8, this.combo + 1); this.best = Math.max(this.best, this.combo); this.g.audio.play('hey', 0.5 + this.combo * 0.06, 0.92 + this.combo * 0.035); this.g.buzz(14); this.g.hud.beat(this.combo, true); const it = this.g.player.grip; if (it) { this.g.fx.dust(it.c, 3 + this.combo); for (const a of it.ants) if (a) a.b.lift = 0.5 } } else { this.combo = Math.floor(this.combo / 2); this.g.hud.beat(this.combo, false) } return true }
  update(dt: number) {
    const p = this.g.player, it = p.grip, on = !!it && it.lift > 0.7 && !p.dead; if (on !== this.on) { this.on = on; this.t = 0; this.combo = 0; this.hit = false; this.idle = 0; this.g.hud.beatOn(on) }
    if (on) { const was = this.t; this.t += dt; if (was < this.len * 0.5 && this.t >= this.len * 0.5) { if (!this.hit) { if (++this.idle > 1) this.combo = Math.max(0, this.combo - 1) } this.hit = false } if (this.t >= this.len) { this.t -= this.len; this.g.audio.play('drum', this.combo ? 0.34 : 0.2) } this.g.hud.beatAt(1 - this.off); if (it) for (const a of it.ants) if (a?.set) a.b.lift = lerp(a.b.lift, 0, damp(8, dt)) }
    this.k = lerp(this.k, on ? 1 + 0.085 * this.combo : 1, damp(4, dt)); this.k = clamp(this.k, 1, 1.7)
  }
}
