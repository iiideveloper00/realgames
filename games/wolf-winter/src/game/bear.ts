import { Creature, dist, wrap, clamp, rand, type Env, type P2 } from './creature'
import { hyp } from '../core/num'

/** 灰熊：想搶走獵物。會挑一隻狼盯住、起身警告、衝撞；背後被咬會轉身。氣勢歸零就放棄。 */
export class Bear extends Creature {
  private far = 0; private stuck = 0; resolve = 1; focus: Creature | null = null; state: 'come' | 'eat' | 'press' | 'warn' | 'charge' | 'recover' | 'leave' | 'away' = 'come'; private t = 0; /** 主角：牠會主動走過來對付牠 */ hero: Creature | null = null; /** 第一次衝撞只是嚇人（真的灰熊也常這樣）：衝到面前煞住、轉過身，剛好露出背後 */ bluff = false; stagger = 0; private cd = 3; food: P2; away = true; eating = false; charging = false; onHit: ((w: Creature) => void) | null = null; onNip: (() => void) | null = null; onRoar: (() => void) | null = null; private left = [.66, .33]; onLeave: ((final: boolean) => void) | null = null
  /** 氣勢不會低過這裡 */ floor = 0
  constructor(env: Env, food: P2) { super(env, 'bear', 'bear', 1.24); this.food = food; this.scent('bear'); this.gone = false; this.a.fur.u.uFoe.value = 1 }
  /** 登場：站起來吼一聲才走過來 */ private riseT = 0; rise(t: number) { this.riseT = t }
  enter(x: number, z: number) { this.place(x, z, Math.atan2(this.food.x - x, this.food.z - z)); this.away = false; this.ghost = false; this.state = this.hero ? 'press' : 'come'; this.t = 9; this.cd = 0 }
  nip(by: Creature, amt: number) { if (this.away || this.state === 'leave') return; this.resolve = Math.max(Math.min(this.floor, this.resolve), this.resolve - amt); this.onNip?.(); if (this.state === 'eat' || Math.random() < .5) { this.focus = by; if (this.state !== 'charge') { this.state = 'warn'; this.t = .55 } } this.env.sound.at('growl', this.pos, .9) }
  daunt(amt: number) { if (!this.away) this.resolve = Math.max(Math.min(this.floor, this.resolve), this.resolve - amt) }
  private speedDown() { this.wantSpeed = 0; this.rig.speed *= .25 }
  think(dt: number, wolves: Creature[]) {
    const r = this.rig; this.t -= dt; this.cd -= dt; this.stagger -= dt; this.eating = false; this.charging = false; if (this.away) { this.wantSpeed = 0; return }
    if (this.riseT > 0) { this.riseT -= dt; this.wantSpeed = 0; r.want.rear = this.riseT > .35 ? .95 : 0; r.jaw = .85; return }
    const live = wolves.filter((w) => w.alive); const fd = dist(this.pos, this.food); r.want.feed = 0; r.headLow = 0
    if (this.state !== 'leave' && (this.resolve <= 0 || (this.left.length && this.resolve < this.left[0]))) { const final = this.resolve <= 0; if (!final) this.left.shift(); this.state = 'leave'; this.far = fd; this.stuck = 0; r.want.rear = 0; this.t = 14; this.onLeave?.(final) }
    if (!this.focus || !this.focus.alive || dist(this.focus.pos, this.pos) > 16) this.focus = live.slice().sort((a, b) => dist(a.pos, this.pos) - dist(b.pos, this.pos))[0] || null
    for (const w of live) { const x = w.pos.x - this.pos.x, z = w.pos.z - this.pos.z, q = hyp(x, z); if (q < 1.3 && q > .01 && !w.airborne) { const k = Math.min(1.3 - q, dt * 6) / q; w.pos.x += x * k; w.pos.z += z * k } }   // 牠很重，走不穿
    const f = this.focus, d = f ? dist(f.pos, this.pos) : 99
    const H = this.hero, hd = H && H.alive ? dist(H.pos, this.pos) : 99; if ((this.state === 'come' || this.state === 'eat') && this.cd < -1 && hd < 30 && H!.stun <= 0) { this.state = 'press'; this.t = 6 }   // 主角站在一邊看？那就去找牠
    switch (this.state) {
      case 'press': if (!H || hd > 64 || this.t <= 0) { this.state = 'come'; this.cd = 2; break } this.focus = H; this.go(H.pos, hd > 12 ? 7.4 + clamp((hd - 14) * .4, 0, 5) : 5.6, 5); this.look(H.rig.headPos); r.headLow = .4; if (hd < 7.6) { this.state = 'warn'; this.t = 1.2; this.onRoar?.() } break
      case 'come': this.go(this.food, 3.4, 2.4); if (f) this.look(f.rig.headPos); if (fd < 3) this.state = 'eat'; if (d < 7 && this.cd < 0) { this.state = 'warn'; this.t = 1.5; this.onRoar?.() } break
      case 'eat': { this.go(this.food, 2.6, 2.0); if (fd < 3) { this.face(this.food); r.want.feed = 1; this.eating = true } if (d < 5.5 && this.cd < 0) { this.state = 'warn'; this.t = 1.25; this.onRoar?.() } break }
      case 'warn': this.wantSpeed = 0; if (f) { this.face(f.pos); this.look(f.rig.headPos) } r.want.rear = this.t > .35 ? .9 : 0; r.jaw = .8; if (this.t <= 0) { r.want.rear = 0; this.state = 'charge'; this.t = 1.55; if (f) this.wantYaw = Math.atan2(f.pos.x - this.pos.x, f.pos.z - this.pos.z) } break
      case 'charge': this.charging = true; if (this.bluff && f && d < 3.9) { this.bluff = false; this.charging = false; this.state = 'recover'; this.t = 3; this.cd = 3.5; this.speedDown(); this.onRoar?.(); this.wantYaw = Math.atan2(f.pos.x - this.pos.x, f.pos.z - this.pos.z) + 2.5; break } if (f && this.t > .5) this.wantYaw = this.yaw + clamp(wrap(Math.atan2(f.pos.x - this.pos.x, f.pos.z - this.pos.z) - this.yaw), -1.5 * dt * 2.2, 1.5 * dt * 2.2) * 4; this.wantSpeed = 9.4; r.jaw = .7; for (const w of live) { const a = Math.atan2(w.pos.x - this.pos.x, w.pos.z - this.pos.z); if (dist(w.pos, this.pos) < 2.15 && Math.abs(wrap(a - this.yaw)) < .95 && !w.airborne && w.stun <= 0) { this.onHit?.(w); this.t = Math.min(this.t, .1) } } if (this.t <= 0) { this.state = 'recover'; this.t = rand(1.5, 2.3); this.cd = rand(3.2, 5) } break
      case 'recover': this.wantSpeed = 0; r.want.shake = this.t > .9 && this.t < 1.3 ? .7 : 0; if (this.t <= 0) { r.want.shake = 0; this.state = 'come' } break
      case 'leave': { const a = Math.atan2(this.pos.x - this.food.x, this.pos.z - this.food.z); this.wantYaw = a; this.wantSpeed = 5.2; if (fd > this.far + .6) { this.far = fd; this.stuck = 0 } else if ((this.stuck += dt) > 3) this.ghost = true   // 被樹夾住就直接穿過去，不能讓玩家一直等
        if (fd > 44 || this.t < 0) { this.away = true; this.state = 'away'; this.wantSpeed = 0 } break }
    }
  }
}
