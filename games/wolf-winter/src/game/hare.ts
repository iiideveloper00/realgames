import * as THREE from 'three'
import { Creature, clamp, dist, rand, wrap, type Env, type P2 } from './creature'
import { U } from '../render/shared'
import { riverDist } from '../render/field'
import { hyp } from '../core/num'

/** 雪兔：先賭你沒看見牠（趴著不動），太近才竄出去；逃跑時每隔一小段急轉彎，轉彎那一瞬間會慢下來——那就是撲的時機。 */
export class Hare extends Creature {
  state: 'sit' | 'freeze' | 'run' | 'caught' = 'sit'; wind = 0; sharp = 0; private jink = 0; private side = 1; private runT = 0; private heading = 0; seen = false; home: P2; private hopT = rand(2, 7); private earT = 0; runs = 0; /** 追越久越累；任務久了也會放水一點（slack 0–1） */ tire = 0; slack = 0; onFlush: ((h: Hare) => void) | null = null
  constructor(env: Env, x: number, z: number) { super(env, 'hare', 'hare', rand(.95, 1.1)); this.home = { x, z }; this.place(x, z, rand(6.28)); this.scent('hare'); this.voice = 1.6 }
  /** 剛轉彎、還沒重新加速：撲得到 */
  get open() { return this.wind > 0 || this.sharp > 0 }
  think(dt: number, wolves: { w: Creature; stealth: number }[], deep: number) {
    const r = this.rig; if (this.state === 'caught') { this.wantSpeed = 0; return } let near: Creature | null = null, nd = 1e9, danger = 0; for (const { w, stealth } of wolves) { const d = dist(w.pos, this.pos); if (d < nd) { nd = d; near = w } const reach = (w.speed > 6 ? 15 : w.speed > 2.4 ? 9 : 5.2) * (1 - stealth * .5); danger = Math.max(danger, 1 - d / reach) }
    const wd = U.uWind.value; if (near && nd < 26) { const L = hyp(wd.x, wd.z) || 1, dn = ((this.pos.x - near.pos.x) * wd.x + (this.pos.z - near.pos.z) * wd.z) / (nd * L); if (dn > .75 && nd < 13) danger += .12 }
    if (this.state === 'sit') { r.want.crouch = nd < 24 ? 1 : .55; this.wantSpeed = 0; if (nd > 34 && (this.hopT -= dt) < 0) { this.hopT = rand(4, 11); this.wantYaw = rand(6.28); this.wantSpeed = 2.2 } else if (nd > 34 && this.hopT > 3.4 && this.hopT < 4.2) this.wantSpeed = 1.8; if (near && nd < 24) this.look(near.rig.headPos); if (danger > .02) this.state = 'freeze'; return }
    if (this.state === 'freeze') { r.want.crouch = 1; this.wantSpeed = 0; if (near) this.look(near.rig.headPos); this.earT += dt * (danger > .02 ? 1 : -.5); r.earBack = clamp(this.earT * 2, 0, 1); if (this.earT < 0) { this.earT = 0; this.state = 'sit' } if (danger > .35 || this.earT > .8) this.flush(near) ; return }
    // —— 逃
    this.runT += dt; this.wind -= dt; this.sharp -= dt; this.jink -= dt; r.want.crouch = 0; this.look(null); if (!near) return; const weary = clamp((this.runT - 8) / 14, 0, 1); this.tire = Math.min(.24 + Math.min(.16, (this.runs - 1) * .04), this.tire + dt * (nd < 18 ? .008 : 0)); const top = (this.sta > .25 ? 11.9 : 9) * (1 - deep * .1) * (1 - this.tire - this.slack * .2) * (1 - weary * .3);   // 兔子只會衝一小段：越跑越慢，不會讓人追著繞圈
    this.sta = clamp(this.sta - dt * (nd < 16 ? .055 : -.015), 0, 1)
    let ax = 0, az = 0; for (const { w } of wolves) { const dx = this.pos.x - w.pos.x, dz = this.pos.z - w.pos.z, d = hyp(dx, dz) || 1; if (d < 22) { const k = Math.pow(1 - d / 22, 1.2) / d; ax += dx * k; az += dz * k } } const hd = dist(this.pos, this.home); if (hd > 46) { ax += (this.home.x - this.pos.x) / hd * (hd / 46 - .7) * .5; az += (this.home.z - this.pos.z) / hd * (hd / 46 - .7) * .5 } if (riverDist(this.pos.x, this.pos.z) < 9) { ax += (this.home.x - this.pos.x) / hd * .8; az += (this.home.z - this.pos.z) / hd * .8 }
    const away = Math.atan2(ax, az); if (this.jink < 0 && nd < 11) { this.side = -this.side; if (Math.random() < .25) this.side = -this.side; this.wind = .24 + this.slack * .12; this.jink = rand(1.0, 1.6) + (1 - this.sta) * .4; this.heading = away + this.side * rand(.75, 1.25) } else if (this.jink < -.2) { this.heading = away; this.jink = .3 }
    if (this.wind > 0) { this.wantSpeed = 5.2; r.earBack = 1; r.want.crouch = .5; this.sharp = .34; this.wantYaw = this.yaw + clamp(wrap(this.heading - this.yaw), -2, 2) * .35 } else { this.wantYaw = this.heading; this.wantSpeed = top; r.earBack = .6 } if (Math.abs(wrap(this.heading - away)) > 1.5) this.heading = away
    if ((nd > 27 && this.runT > 3) || (nd > 13 && this.runT > 12)) { this.state = 'sit'; this.earT = 0; this.hopT = 6; this.sta = Math.min(1, this.sta + .12); this.runT = 0; this.home = { x: this.pos.x * .5 + this.home.x * .5, z: this.pos.z * .5 + this.home.z * .5 } }
  }
  flush(from: Creature | null) { if (this.state === 'run') return; this.state = 'run'; this.runs++; this.runT = 0; this.jink = rand(.7, 1.2); this.seen = true; const a = from ? Math.atan2(this.pos.x - from.pos.x, this.pos.z - from.pos.z) : this.yaw; this.heading = a + rand(-.5, .5); this.wantYaw = this.heading; this.rig.yaw = this.heading; this.rig.speed = 7; this.env.stage.puffs.burst(this.pos, 16, 2.4, .5, .75); this.env.sound.at('whoosh', this.pos, .5, 1.7); this.onFlush?.(this) }
  /** 沒抓到的一撲：嚇得立刻變向 */
  dodge(by: Creature) { if (this.state !== 'run') this.flush(by); this.heading = Math.atan2(this.pos.x - by.pos.x, this.pos.z - by.pos.z) + (Math.random() < .5 ? 1.2 : -1.2); this.rig.yaw = this.heading; this.wantYaw = this.heading; this.rig.speed = Math.max(this.rig.speed, 9); this.jink = rand(.8, 1.4); this.wind = this.sharp = 0; this.env.stage.puffs.burst(this.pos, 8, 2, .4, .6) }
  hold(m: THREE.Vector3, yaw: number, y0: number) { this.state = 'caught'; this.alive = true; this.ghost = true; this.rig.want.crouch = 0; this.rig.want.air = .6; this.rig.yaw = yaw + 1.5; this.rig.speed = 0; this.pos.x = m.x; this.pos.z = m.z; this.rig.airY = Math.max(.02, m.y - .24 - y0) }
}
