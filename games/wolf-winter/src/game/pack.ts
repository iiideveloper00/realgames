import { Creature, dist, wrap, clamp, rand, type Env, type P2 } from './creature'
import type { Order } from '../core/input'
import type { Herd, Deer } from './herd'
import type { Bear } from './bear'
import { U } from '../render/shared'
import { riverDist } from '../render/field'

export type Persona = { id: string; name: string; coat: string; color: string; scale: number; bold: number; wind: number; pace: number; obey: number }
export const PERSONAS: Record<string, Persona> = {
  frost: { id: 'frost', name: '細雪', coat: 'white', color: '#f2efe6', scale: .94, bold: .55, wind: .8, pace: 1.12, obey: .35 },
  fir: { id: 'fir', name: '黑杉', coat: 'black', color: '#5d5a5b', scale: 1.06, bold: .95, wind: 1.0, pace: 1.0, obey: .7 },
  iron: { id: 'iron', name: '鐵尾', coat: 'iron', color: '#a5a6a8', scale: 1.03, bold: .35, wind: 1.35, pace: .94, obey: .15 },
}
export class Wolf extends Creature {
  p: Persona; order: Order = 'follow'; private delay = 0; private next: Order | null = null; state = '跟隨'; slot = 0; private slotYaw = 0; tired = false; here = true; hidden = 0; private bite = 0; private wob = Math.random() * 10; private idleT = rand(3, 9); private idle: '' | 'sit' | 'shake' | 'sniff' = ''; ready = false; courage = 1; home: P2 | null = null; /** 這一場由任務接手怎麼動 */ mind: ((dt: number) => void) | null = null; tempo = 0; private head = 0
  constructor(env: Env, p: Persona) { super(env, 'wolf', p.coat, p.scale); this.p = p; this.voice = p.id === 'frost' ? 1.12 : p.id === 'fir' ? .9 : .96; this.scent('mate'); this.a.lit = .45 }
  /** 看到家人，叫一聲 */ hail(p: P2) { this.face(p); this.env.sound.at('bark', this.pos, .9, 1.15) }
  command(o: Order) { this.next = o; this.delay = this.p.obey * rand(.6, 1.4) }
  /** 狼會自己判斷：累了就小跑、膽小的離熊遠一點、大膽的先衝 */
  think(dt: number, c: { leader: Creature; mates: Wolf[]; herd: Herd | null; target: Deer | null; bear: Bear | null; crumbs: P2[]; stalk: boolean; huddle: boolean; hold: boolean }, rushing = false) {
    if (this.mind) { this.mind(dt); return }
    if (this.next && (this.delay -= dt) < 0) { this.order = this.next; this.next = null; this.ready = false }
    const L = c.leader, r = this.rig, spd = this.speed; if (!this.alive) return
    this.sta = clamp(this.sta + dt * (spd > 7 ? -.030 / this.p.wind * (1 + (1 - this.slow)) : spd > 4 ? -.004 / this.p.wind : .035), 0, 1); if (this.sta < .06) this.tired = true; if (this.sta > .4) this.tired = false
    const top = (this.tired ? 4.6 : 11.4) * this.p.pace; let crouch = 0; this.hidden = 0; this.look(null); this.bite -= dt; r.tailUp = 0; r.headLow = 0; const sh = c.stalk
    this.head = wrap(this.head + wrap(L.yaw - this.head) * (L.speed < .5 ? 1 : 1 - Math.exp(-dt * 1.3)))   // 頭狼左右晃時，站位跟著平均的方向走
    // 方陣已決定跑向哪裡，仍須更新體力、命令及姿勢。
    if (rushing) {
      this.idle = ''
      r.want.crouch = r.want.sit = r.want.shake = r.want.feed = r.want.lie = 0
      if (this.stun > 0) this.wantSpeed = 0
      return
    }
    const seat = () => { // 跟在後面散開成楔形；深雪靠攏一點，但不站在鏡頭和主角中間
      const n = c.crumbs.length, deep = 1 - L.slow > .12 || L.onIce, sd = this.slot % 2 ? 1 : -1, ly = L.yaw; if (L.speed < .5 && !deep) { const a = ly + sd * (1.15 - Math.floor(this.slot / 2) * .55), D = 2.5 + this.slot * .5; return { x: L.pos.x + Math.sin(a) * D, z: L.pos.z + Math.cos(a) * D } }   // 停下來時站到主角兩旁偏前，鏡頭前面留空
      if (this.slot < 2 && !L.onIce) { const w = deep ? 2.2 : 2.5, f = 1 + L.speed * .32 + Math.sin(this.env.t * .3 + this.wob) * .4, hy = this.head; return { x: L.pos.x + Math.sin(hy) * f + Math.cos(hy) * sd * w, z: L.pos.z + Math.cos(hy) * f - Math.sin(hy) * sd * w } }   // 前兩隻跑在主角兩旁，畫面上看得到一群一起跑
      const k = Math.max(0, n - 1 - Math.round((this.slot * (deep ? 2.3 : 1.5) + (deep ? 2.3 : .9)) / .7)), q = c.crumbs[k] || L.pos, w = deep ? 1.6 + this.slot * .3 : 2 + this.slot * .7; return { x: q.x + Math.cos(ly) * sd * w + Math.sin(this.env.t * .3 + this.wob) * .35, z: q.z - Math.sin(ly) * sd * w + Math.cos(this.env.t * .27 + this.wob) * .35 } }
    const bear = c.bear && !c.bear.away ? c.bear : null
    if (this.stun > 0) { this.wantSpeed = 0; return }
    // —— 對熊
    if (bear) {
      const d = dist(this.pos, bear.pos), ang = Math.atan2(this.pos.x - bear.pos.x, this.pos.z - bear.pos.z), rel = wrap(ang - bear.yaw); const front = Math.abs(rel) < 1.1; this.look(bear.rig.headPos)
      if (bear.focus === this && bear.charging) { const f = ang + (rel > 0 ? .5 : -.5); this.wantYaw = f; this.wantSpeed = top; this.state = '閃避'; return }
      const n = c.mates.length, i = c.mates.indexOf(this); let R = 6.2 + (1 - this.p.bold) * 3, base = this.order === 'flank' ? bear.yaw + Math.PI + (i - (n - 1) / 2) * 1.25 : this.order === 'follow' ? Math.atan2(L.pos.x - bear.pos.x, L.pos.z - bear.pos.z) + (i - (n - 1) / 2) * .7 : bear.yaw + (i / n) * 6.28 + .6; if (this.order === 'ambush') R += 5
      this.state = this.order === 'flank' ? '包抄' : this.order === 'drive' ? '騷擾' : this.order === 'ambush' ? '等待' : '跟隨'
      const eager = this.order === 'drive' ? 1.7 : this.order === 'flank' ? 1 : this.order === 'follow' ? .35 : .15
      if (!front && this.bite < 0 && !this.tired && bear.stagger <= 0 && Math.random() < dt * .55 * this.p.bold * eager) this.tempo = 1.5
      if (this.tempo > 0) { this.tempo -= dt; this.go(bear.pos, 9, 0); if (d < 2.4) { this.tempo = 0; this.bite = rand(3, 6); bear.nip(this, .022 + this.p.bold * .012); this.leap(this.yaw + 2.4, 2.2) } return }
      const step = clamp(wrap(base - ang), -.7, .7), a2 = ang + step; const t = { x: bear.pos.x + Math.sin(a2) * R, z: bear.pos.z + Math.cos(a2) * R }; const m = this.go(t, d < 5 ? top : 5.5 * this.p.pace, .8); if (m < 1.4) this.face(bear.pos); r.headLow = .6; return
    }
    // —— 狩獵
    const herd = c.herd, T = c.target
    if (herd && this.order !== 'follow' && herd.active) {
      const ctr = T && T.alive ? T.pos : herd.center, d = dist(this.pos, ctr), chase = herd.state === 'flee' || (T?.atBay ?? false)
      if (T?.atBay) { const ang = Math.atan2(this.pos.x - T.pos.x, this.pos.z - T.pos.z), n = c.mates.length, i = c.mates.indexOf(this), pl = Math.atan2(L.pos.x - T.pos.x, L.pos.z - T.pos.z); const base = pl + Math.PI + (i - (n - 1) / 2) * 1.15; const a2 = ang + clamp(wrap(base - ang), -.8, .8), R = 3.4 + Math.sin(this.env.t * 1.3 + this.wob) * .9; if (this.go({ x: T.pos.x + Math.sin(a2) * R, z: T.pos.z + Math.cos(a2) * R }, d < 4 ? 4 : top, .5) < 1.2) this.face(T.pos); this.look(T.rig.headPos); r.headLow = .5; this.state = '圍困'; this.ready = true; return }
      if (this.order === 'drive' || (chase && this.order === 'flank')) { // 驅趕：從玩家同側壓上去
        this.state = this.tired ? '喘息' : '追趕'; const side = (this.slot % 2 ? 1 : -1) * (this.order === 'flank' ? 5.5 : 2.2 + this.slot); const v = T && T.alive ? T : null; const lead = v ? (chase && this.slot < 2 ? 1.65 : clamp(d / 14, 0, 1.4)) : 0, fx = ctr.x + (v ? Math.sin(v.yaw) * v.speed * lead : 0), fz = ctr.z + (v ? Math.cos(v.yaw) * v.speed * lead : 0); const yaw = Math.atan2(fx - this.pos.x, fz - this.pos.z), o = d > 9 ? side : side * .3; this.go({ x: fx + Math.cos(yaw) * o, z: fz - Math.sin(yaw) * o }, top, 2.6); this.look(T ? T.rig.headPos : null); return }
      // 包抄／伏擊：繞圈到定位後壓低等待
      const w = U.uWind.value, pl = Math.atan2(L.pos.x - herd.center.x, L.pos.z - herd.center.z), n = Math.max(1, c.mates.length), i = c.mates.indexOf(this); const R = this.order === 'flank' ? 32 : 40, spread = this.order === 'flank' ? (n === 1 ? 2.2 : (i % 2 ? 1 : -1) * (1.7 + Math.floor(i / 2) * .75)) : Math.PI + (i - (n - 1) / 2) * .42; let goal = pl + spread
      const up = Math.atan2(-w.x, -w.z); if (Math.abs(wrap(goal - up)) < .5) goal = up + .6 * Math.sign(wrap(goal - up) || 1)        // 會避開上風處
      const hd = dist(this.pos, herd.center), ang = Math.atan2(this.pos.x - herd.center.x, this.pos.z - herd.center.z), diff = wrap(goal - ang); const a2 = ang + clamp(diff, -.55, .55), R2 = Math.abs(diff) > .5 ? R + 9 : R; const g = { x: herd.center.x + Math.sin(a2) * R2, z: herd.center.z + Math.cos(a2) * R2 }
      if (!this.ready) { const m = this.go(g, hd < R + 3 ? 2.0 : 5.4 * this.p.pace, 1.6); crouch = hd < R + 8 ? .75 : 0; this.state = '就位中'; if (Math.abs(diff) < .22 && m < 4) this.ready = true } else { this.wantSpeed = 0; crouch = 1; this.face(herd.center); this.look(herd.members[0]?.rig.headPos || null); this.state = this.order === 'flank' ? '已就位' : '埋伏'; if (hd > R + 22 && !chase) this.ready = false }
      if (this.order === 'ambush' && chase) { const nd = herd.members.filter((q) => q.alive).reduce((m, q) => Math.min(m, dist(q.pos, this.pos)), 99); if (nd < 13) { this.order = 'drive'; this.state = '突襲' } }
      r.want.crouch = crouch; this.hidden = crouch; return
    }
    // —— 跟隨
    const s = seat(), d = dist(this.pos, s), Ld = dist(this.pos, L.pos); this.state = this.tired ? '喘息' : c.hold ? '守候' : '跟隨'
    if (c.huddle && Ld < 14) { const a = this.slot * 2.1 + 1; const m = this.go({ x: L.pos.x + Math.sin(a) * .95, z: L.pos.z + Math.cos(a) * .95 }, 2.2, .3); r.want.lie = m < .8 ? 1 : 0; this.state = '取暖'; if (m < .8) this.wantYaw = L.yaw + (this.slot - 1) * .4; return }
    r.want.lie = 0; const v = L.speed > .4 ? clamp(L.speed / Math.max(.4, this.slow) * .98 + (d - 1) * .9, 0, top) : clamp((d - .8) * 1.1, 0, 3.2); if (d > .9 || L.speed > .8) { this.go(s, v, .5); this.idle = ''; this.idleT = rand(3, 8); if (L.speed > .4 && d < 1.6) this.wantYaw = L.yaw } else { this.wantSpeed = 0
      if ((this.idleT -= dt) < 0) { this.idle = this.idle ? '' : (['sit', 'shake', 'sniff', ''] as const)[Math.floor(rand(4))]; this.idleT = this.idle === 'shake' ? .9 : rand(3, 9) } }
    r.want.sit = this.idle === 'sit' && !sh ? 1 : 0; r.want.shake = this.idle === 'shake' ? 1 : 0; r.want.feed = this.idle === 'sniff' ? .8 : 0; r.want.crouch = sh ? .85 : 0; this.hidden = sh ? 1 : 0; if (sh) r.headLow = .4
    if (Ld < 9 && L.speed < 1 && !this.idle && Math.sin(this.env.t * .4 + this.wob) > .3) this.look(L.rig.headPos)
  }
}
void riverDist
