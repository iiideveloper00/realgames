import { Creature, clamp, dist, rand, wrap, type Env, type P2 } from './creature'
import { height } from '../render/field'
import { hyp } from '../core/num'

/** 麝牛：不逃，圍成一圈把老的小的護在中間；公牛輪流衝出來趕狼，衝出去那幾秒陣裡就有缺口。 */
export class Musk extends Creature {
  weak = false; calf = false; role: 'wall' | 'core' = 'wall'; seat = 0; act: 'graze' | 'ring' | 'warn' | 'charge' | 'back' | 'flee' | 'bay' = 'graze'; t = rand(2, 7); hits = 0; atBay = false; known = 0; top = 9.4; away = 0; private aim = 0
  constructor(env: Env, public ring: Ring, scale: number) { super(env, 'musk', 'musk', scale); this.scent('musk'); this.voice = 1 / scale }
  think(dt: number, wolves: Creature[]) {
    const R = this.ring, r = this.rig; r.headLow = 0; r.want.feed = 0; this.t -= dt; if (!this.alive) { this.wantSpeed = 0; return } if (this.stun > 0) { this.wantSpeed = 0; return } let near: Creature | null = null, nd = 1e9; for (const w of wolves) { const d = dist(w.pos, this.pos); if (d < nd) { nd = d; near = w } } if (near) this.look(near.rig.headPos); else this.look(null)
    switch (this.act) {
      case 'graze': this.look(null); this.wantSpeed = 0; if (this.t < 0) { this.t = rand(4, 10); this.wantYaw = rand(6.28); this.aim = Math.random() < .3 ? 1 : 0 } if (this.aim) this.wantSpeed = .8; else r.want.feed = .9; break
      case 'ring': { const s = R.spot(this); const m = this.go(s, m0(dist(s, this.pos)), .35); if (m < 1) { this.wantYaw = this.role === 'core' ? Math.atan2(this.pos.x - R.c.x, this.pos.z - R.c.z) : R.face(this); r.headLow = .35 + .25 * Math.sin(this.env.t * 1.7 + this.seat) } break }
      case 'warn': this.wantSpeed = 0; if (near && this.t > .3) this.face(R.focus!.pos); r.headLow = 1; r.want.brace = Math.sin(this.env.t * 17) > 0 ? 1 : .2; if (Math.random() < dt * 9) this.env.stage.puffs.emit(r.mouth.x, r.mouth.y, r.mouth.z, Math.sin(this.yaw) * 2, .2, Math.cos(this.yaw) * 2, .8, .05, .5, .5, 0, 1); if (this.t <= 0) { r.want.brace = 0; this.act = 'charge'; this.t = 1.9; this.wantYaw = Math.atan2(R.focus!.pos.x - this.pos.x, R.focus!.pos.z - this.pos.z); this.env.sound.at('snort', this.pos, 1, .7) } break
      case 'charge': r.headLow = 1; this.wantSpeed = 10; if (R.focus && this.t > 1.2) this.wantYaw = this.yaw + clamp(wrap(Math.atan2(R.focus.pos.x - this.pos.x, R.focus.pos.z - this.pos.z) - this.yaw), -1.6 * dt, 1.6 * dt) * 5; for (const w of wolves) { const a = Math.atan2(w.pos.x - this.pos.x, w.pos.z - this.pos.z); if (dist(w.pos, this.pos) < 2 && Math.abs(wrap(a - this.yaw)) < .9 && !w.airborne && w.stun <= 0) { R.onHit?.(w, this); this.t = Math.min(this.t, .3) } } if (this.t <= 0) { this.act = 'back'; this.t = 1.7 } break
      case 'back': this.away += dt; if (this.t > 0) { this.wantSpeed = 0; r.want.shake = this.t > .7 ? .6 : 0; break } r.want.shake = 0; { const s = R.spot(this); if (this.go(s, 3.0, .5) < 1.4) { this.act = 'ring'; this.away = 0; R.gap = null } } break
      case 'flee': { let fx = 0, fz = 0; for (const w of wolves) { const dx = this.pos.x - w.pos.x, dz = this.pos.z - w.pos.z, d = hyp(dx, dz) || 1; if (d < 40) { const k = Math.pow(1 - d / 40, 1.4) * 2.2 / d; fx += dx * k; fz += dz * k } } const h = R.home, hd = dist(this.pos, h); if (hd > R.range) { fx += (h.x - this.pos.x) / hd * (hd / R.range - .7) * 3; fz += (h.z - this.pos.z) / hd * (hd / R.range - .7) * 3 }
        const c = R.c, cd = dist(this.pos, c); if (!this.weak) { fx += (c.x - this.pos.x) / Math.max(5, cd) * .5 + R.vx * .8; fz += (c.z - this.pos.z) / Math.max(5, cd) * .5 + R.vz * .8 } else { fx += R.vx * .35; fz += R.vz * .35 } this.wantYaw = Math.atan2(fx, fz); const slope = height(this.pos.x + Math.sin(this.wantYaw) * 6, this.pos.z + Math.cos(this.wantYaw) * 6) - this.pos.y; if (slope > 3.2) this.wantYaw = Math.atan2(h.x - this.pos.x, h.z - this.pos.z)
        this.sta = clamp(this.sta - dt * (this.weak ? .030 : .004) * (nd < 14 ? 1.3 : .6), 0, 1); this.wantSpeed = this.top * (this.weak ? .74 + .26 * Math.min(1, this.sta * 2) : 1.06); if (this.weak && this.sta <= .02 && nd < 14) { this.act = 'bay'; this.atBay = true; this.t = 2; R.onBay?.() } break }
      case 'bay': { this.wantSpeed = 0; const f = wolves.slice().sort((a, b) => dist(a.pos, this.pos) - dist(b.pos, this.pos))[0]; if (!f) break; const a = Math.atan2(f.pos.x - this.pos.x, f.pos.z - this.pos.z); this.wantYaw = this.yaw + clamp(wrap(a - this.yaw), -.5, .5); r.headLow = .9; if (this.t < 0 && nd < 3.6 && Math.abs(wrap(a - this.yaw)) < .7) { this.t = rand(2.2, 3.4); r.want.brace = 1; this.env.after(.48, () => { r.want.brace = 0; const n = f; if (this.atBay && dist(n.pos, this.pos) < 3 && Math.abs(wrap(Math.atan2(n.pos.x - this.pos.x, n.pos.z - this.pos.z) - this.yaw)) < .8 && !n.airborne) R.onHit?.(n, this) }) } break }
    }
  }
}
const m0 = (d: number) => (d > 4 ? 6 : 1.8)
/** 圓陣。integrity 歸零就散 */
export class Ring {
  all: Musk[] = []; c: P2; home: P2; integrity = 1; state: 'graze' | 'ring' | 'flee' = 'graze'; focus: Creature | null = null; gap: Musk | null = null; cd = 5; turn = 0; range = 62; vx = 0; vz = 0; onHit: ((w: Creature, by: Musk) => void) | null = null; onBay: (() => void) | null = null; onForm: (() => void) | null = null; onCharge: ((m: Musk, at: Creature) => void) | null = null; private n: number; press = 0
  constructor(env: Env, at: P2, walls = 5, public fierce = 1) {
    this.c = { ...at }; this.home = { ...at }; this.n = walls; for (let i = 0; i < walls; i++) { const m = new Musk(env, this, rand(.98, 1.1)); m.seat = i; const a = i / walls * 6.28 + rand(.5); m.place(at.x + Math.sin(a) * rand(6, 13), at.z + Math.cos(a) * rand(6, 13), rand(6.28)); this.all.push(m) }
    const old = new Musk(env, this, .93); old.weak = true; old.role = 'core'; old.seat = 0; old.place(at.x + 2, at.z - 1, 1); old.top = 8.9; const calf = new Musk(env, this, .56); calf.calf = true; calf.role = 'core'; calf.seat = 1; calf.place(at.x - 2, at.z + 1, 4); calf.top = 9.6; this.all.push(old, calf); env.stage.scent.remove(old.trail); old.scent('weak')
  }
  get old() { return this.all.find((m) => m.weak)! } get walls() { return this.all.filter((m) => m.role === 'wall') }
  spot(m: Musk): P2 { if (m.role === 'core') return { x: this.c.x + (m.seat ? -.9 : .9), z: this.c.z + (m.seat ? .7 : -.7) }; const a = this.turn + m.seat / this.n * 6.283; return { x: this.c.x + Math.sin(a) * 3.3, z: this.c.z + Math.cos(a) * 3.3 } }
  face(m: Musk) { return Math.atan2(m.pos.x - this.c.x, m.pos.z - this.c.z) }
  /** 缺口方向：衝出去的那頭留下的空位 */
  gapAt(): P2 | null { return this.gap && (this.gap.act === 'charge' || this.gap.act === 'back') ? this.spot(this.gap) : null }
  break() { this.state = 'flee'; this.gap = null; for (const m of this.all) { m.act = 'flee'; m.rig.want.brace = 0; m.sta = m.weak ? .62 : 1 } }
  /** 發現狼群：圍成一圈 */ alarm() { if (this.state !== 'graze') return; this.state = 'ring'; this.cd = 5.5; for (const m of this.all) m.act = 'ring'; this.onForm?.() }
  think(dt: number, wolves: Creature[], lead: Creature) {
    if (this.state === 'graze') { const n = wolves.reduce((m, w) => Math.min(m, dist(w.pos, this.c)), 99); if (n < 34 || wolves.some((w) => dist(w.pos, this.c) < 46 && w.speed > 6)) { this.alarm() } }
    else if (this.state === 'ring') {
      const la = Math.atan2(lead.pos.x - this.c.x, lead.pos.z - this.c.z); this.turn += clamp(wrap(la - this.turn - Math.round(wrap(la - this.turn) / (6.283 / this.n)) * (6.283 / this.n)), -.12 * dt, .12 * dt); const close = wolves.filter((w) => dist(w.pos, this.c) < 15); this.press = close.length; this.cd -= dt * (dist(lead.pos, this.c) < 11 ? 1.5 : 1) * this.fierce; if (!close.length) this.integrity = clamp(this.integrity + dt * .012, 0, 1)
      if (this.cd < 0 && !this.gap && close.length) { const f = close.includes(lead) && Math.random() < .72 ? lead : close[Math.floor(rand(close.length))]; const m = this.walls.filter((q) => q.act === 'ring' && q.stun <= 0).sort((a, b) => Math.abs(wrap(this.face(a) - Math.atan2(f.pos.x - this.c.x, f.pos.z - this.c.z))) - Math.abs(wrap(this.face(b) - Math.atan2(f.pos.x - this.c.x, f.pos.z - this.c.z))))[0]; if (m) { this.focus = f; this.gap = m; m.act = 'warn'; m.t = 1.05; this.cd = rand(6.5, 9); this.onCharge?.(m, f) } }
      if (this.integrity <= 0) this.break()
    } else { let n = 0; this.c = { x: 0, z: 0 }; this.vx = this.vz = 0; for (const m of this.all) if (!m.weak && m.alive) { this.c.x += m.pos.x; this.c.z += m.pos.z; this.vx += Math.sin(m.yaw) * m.speed; this.vz += Math.cos(m.yaw) * m.speed; n++ } this.c.x /= n; this.c.z /= n; const v = hyp(this.vx, this.vz) || 1; this.vx /= v; this.vz /= v }
    for (const m of this.all) m.think(dt, wolves)
  }
  remove() { for (const m of this.all) m.remove(); this.all = [] }
}
