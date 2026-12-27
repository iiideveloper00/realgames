import { Creature, dist, clamp, rand, type Env, type P2 } from './creature'
import { riverDist } from '../render/field'

/** 幼狼：會分心、怕風，靠著大狼才不會冷 */
export class Pup extends Creature {
  cold = 0; inWater = 0; saved = false; /** 這一場由任務接手怎麼動 */ mind: ((dt: number) => void) | null = null; play = 0; private t = rand(9, 16); private spot: P2 = { x: 0, z: 0 }; stress = 0; safe = true; frozen = false
  constructor(env: Env, public name: string, coat: string, scale: number) { super(env, 'pup', coat, scale); this.voice = 1.5; this.scent('pup'); this.a.lit = .45 }
  think(dt: number, c: { leader: Creature; adults: Creature[]; crumbs: P2[]; slot: number; gust: number; calm: boolean }) {
    if (this.mind) { this.cold = 0; this.mind(dt); return }
    const r = this.rig; r.want.crouch = 0; r.want.feed = 0; r.want.lie = 0; r.want.sit = 0; this.look(null); const L = c.leader
    if (this.carried || this.inWater > 0) { this.wantSpeed = 0; return }
    const near = c.adults.reduce((m, a) => Math.min(m, dist(a.pos, this.pos)), 99); this.safe = near < 2.6 || this.env.stage.forest.shelter(this.pos.x, this.pos.z) > .55
    this.cold = clamp(this.cold + dt * (c.gust > .35 && !this.safe ? .085 * c.gust : -.05), 0, 1)
    if (c.gust > .35 && !this.safe) { r.want.crouch = 1; r.want.shake = .25; this.play = 0; this.wantSpeed = 0; if (Math.random() < dt * .5) this.env.sound.at('pupcry', this.pos, .6, rand(.95, 1.1)); const a = c.adults.slice().sort((p, q) => dist(p.pos, this.pos) - dist(q.pos, this.pos))[0]; if (a && near < 11) this.go(a.pos, 1.5, 1.1); return } r.want.shake = 0
    const ice = riverDist(this.pos.x, this.pos.z) < 4, d = dist(this.pos, L.pos)
    if (this.play > 0) { this.play -= dt; const m = this.go(this.spot, 2.6, .5); if (m < .9) { this.wantSpeed = 0; r.want.feed = Math.sin(this.env.t * 3) > 0 ? .9 : 0; if (Math.random() < dt * .45) this.leap(this.yaw + rand(-1, 1), 1.0) } if (near < 1.3 || d > 26) this.play = 0; return }
    if ((this.t -= dt) < 0) { this.t = rand(13, 24); if (!ice && c.calm && d < 14 && c.gust < .1) { this.play = 9; const a = rand(6.28); this.spot = { x: this.pos.x + Math.sin(a) * 6, z: this.pos.z + Math.cos(a) * 6 }; if (Math.random() < .6) this.env.sound.at('pupcry', this.pos, .5, 1.15) } }
    const n = c.crumbs.length, k = Math.max(0, n - 1 - Math.round((1.3 + c.slot * 1.15) / .7)), q = n ? c.crumbs[k] : L.pos, m = dist(this.pos, q)
    if (m > .7 || L.speed > .5) { this.go(q, clamp((L.speed || .6) + (m - .6) * 1.1, .6, 5.6), .35); if (d > 14 && Math.random() < dt * .25) this.env.sound.at('pupcry', this.pos, .55) } else { this.wantSpeed = 0; r.want.sit = Math.sin(this.env.t * .21 + c.slot * 2) > .2 ? 1 : 0; if (d < 4) this.look(L.rig.headPos) }
  }
}
/** 外來狼：圍著鐵尾打轉，會試探性撲咬；看到整群靠近、聽到嚎叫就退 */
export class Rival extends Creature {
  leave = false; lungeCd = rand(2.5, 5); private orb = rand(6.28); feint = 0
  constructor(env: Env, scale = 1.02) { super(env, 'wolf', 'rival', scale); this.voice = .84; this.scent('rival'); this.a.fur.u.uFoe.value = .5 }
  think(dt: number, c: { center: P2; player: Creature; will: number; onBite: (r: Rival) => void }) {
    const r = this.rig, P = c.player; r.want.crouch = 0; r.headLow = .7; r.tailUp = .5; this.lungeCd -= dt; this.feint -= dt
    if (this.stun > 0) return; if (this.leave) { r.headLow = .2; r.tailUp = 0; r.earBack = 1; const a = Math.atan2(this.pos.x - c.center.x, this.pos.z - c.center.z); this.wantYaw = a; this.wantSpeed = 10; this.look(null); return }
    const d = dist(this.pos, P.pos); this.look(P.rig.headPos)
    if (d < 17) { const an = Math.atan2(this.pos.x - P.pos.x, this.pos.z - P.pos.z) + dt * .5; const R = 4.6 + (1 - c.will) * 7; if (this.feint > 0) { this.go(P.pos, 8.5, 1.2); if (d < 1.9) { this.feint = 0; c.onBite(this) } return } if (d < R + 3 && this.lungeCd < 0 && c.will > .3) { this.lungeCd = rand(3.4, 6); this.feint = .75; this.env.sound.at('growl', this.pos, .8, rand(.95, 1.1)); return }
      const t = { x: P.pos.x + Math.sin(an) * R, z: P.pos.z + Math.cos(an) * R }; if (this.go(t, d < R - 1 ? 5 : 3.2, .8) < 1.4) this.face(P.pos); return }
    this.orb += dt * .42; const t = { x: c.center.x + Math.sin(this.orb) * 6, z: c.center.z + Math.cos(this.orb) * 6 }; this.go(t, 1.7, .3); if (Math.random() < dt * .12) this.env.sound.at('growl', this.pos, .6)
  }
}
