// 同伴與敵蟻：巢內待命、循費洛蒙出入、叼食、合力搬運、跟隨、圍攻、撤退
import * as THREE from 'three'
import { V, clamp, damp, lerp, rng, tangent, hyp } from '../core/math'
import { AntBody, BODY_H } from '../ants/rig'
import { settle, groundH, nearestThin, primDist, SOLID, sdf, obst, water, wet, bank, ford, afloat } from '../world/sdf'
import { splash } from '../world/roommats'
import { NEST } from '../world/layout'
import type { Game } from './game'
import type { Item } from './food'
import type { Trail } from './trail'

export type State = 'nest' | 'wander' | 'trail' | 'search' | 'carry' | 'approach' | 'haul' | 'follow' | 'attack' | 'latch' | 'flee' | 'fly' | 'pit' | 'held' | 'dead' | 'guard' | 'bridge' | 'raid' | 'loot' | 'pick' | 'cheer' | 'tend'
const _a = V(), _b = V(), _n = V(), _f = { x: 0, z: 0 }; const R = rng(4242)
let AID = 0
export class Ant {
  id = AID++; b = new AntBody(); st: State = 'nest'; hp = 40; max = 40; side = 0; soldier = false; item: Item | null = null; slot = -1; set = false; trail: Trail | null = null; ti = 0; dir = 1; t = 0; foe: Ant | null = null; leg = -1; air = V(); goal = V(); speed = 27 + R() * 7; bob = R() * 6; home = V(); atk = 0; stall = 0; md = 1e9; mt = V(); bk = -1; dry = true; wade = false; raid = false; stole = false; /** 撿到小東西先送回家，送完再跟上來 */ eager = false; far = false; /** 離鏡頭多遠（畫的時候排序用） */ far2 = 0; /** 碰觸角打招呼：剩幾秒、對象、多久後才會再打一次 */ hi = 0; pal: AntBody | null = null; hiT = R() * 4; /** 剛站起來的新同伴：0～1 慢慢長到原本大小 */ grow = 1; size = 1; /** 靠鏡頭太近時變淡：1＝看得見 */ dim = 1
  constructor(side: number, soldier = false) {
    this.side = side; this.soldier = soldier; const b = this.b; b.s = soldier ? 1.32 : 0.86 + R() * 0.16; b.headS = soldier ? 1.34 : 1; if (soldier) { this.hp = this.max = 130; this.speed *= 0.9 }
    if (side === 1) { b.tint.setRGB(0.4, 1.05, 2); b.s = 1.02 + R() * 0.14; b.headS = 1.12; this.hp = this.max = 60 } else { const k = 0.85 + R() * 0.3; b.tint.setRGB(k, k, k) } this.size = b.s
  }
  get busy() { return this.st === 'haul' || this.st === 'approach' || this.st === 'carry' }
  get alive() { return this.st !== 'dead' }
  unhaul() { if (this.item) { if (this.slot >= 0) this.item.ants[this.slot] = null; if (this.item.holder === this.b) { this.item.holder = null } } this.item = null; this.slot = -1; this.set = false; if (this.st === 'haul' || this.st === 'approach' || this.st === 'carry') this.st = this.side ? this.rest : 'wander'; this.t = 0 }
  /** 沒事做時回到的狀態 */
  get rest(): State { return this.side ? (this.raid ? 'raid' : 'guard') : 'follow' }
}
// 跟隨的隊形只取決於序號；轉向、避障、追趕照常逐格計算。
const formation: { x:number; z:number }[] = []
function followOffset(k:number) {
  const q = (k * 2.4) % 6.283, r = 9 + Math.floor(k / 7) * 7
  return formation[k] = { x: Math.cos(q) * r, z: Math.sin(q) * r }
}
export class Colony {
  ants: Ant[] = []; workers = 0; soldiers = 0; private outT = 0; lost = 0; out = 7; mul = 1; call = 130; tough = 1; /** 0～1：跟著走的同伴排成隊伍的程度 */ march = 0; private head = V(0, 0, 1); private still = 0; private visit: Ant | null = null; private visitT = 3; private lookT = 0
  constructor(private g: Game) {}
  private manyWandering() { let n = 0; for (const a of this.ants) if (a.st === 'wander' && ++n > 5) return true; return false }
  get ownCount() { let n = 0; for (const a of this.ants) if (a.side === 0 && a.alive) n++; return n }
  get own() { return this.ants.filter((a) => a.side === 0 && a.alive) }
  get followers() { let n = 0; for (const a of this.ants) if (a.side === 0 && (a.st === 'follow' || a.st === 'attack' || a.st === 'latch')) n++; return n }
  reset(workers: number, soldiers: number) { this.ants = []; this.workers = 0; this.soldiers = 0; for (let i = 0; i < workers; i++) this.birth(false); for (let i = 0; i < soldiers; i++) this.birth(true); let k = 0; for (const a of this.ants) if (k++ < this.out) this.emerge(a, 14 + R() * 26) }
  birth(soldier: boolean) { const a = new Ant(0, soldier); if (soldier) a.hp = a.max = 130 * this.tough; if (soldier) this.soldiers++; else this.workers++; this.ants.push(a); return a }
  emerge(a: Ant, d = 5) { const q = R() * 6.28; a.b.c.set(Math.cos(q) * d, 0, Math.sin(q) * d); a.b.c.y = groundH(a.b.c.x, a.b.c.z) + BODY_H; a.b.f.set(Math.cos(q), 0, Math.sin(q)); a.b.n.set(0, 1, 0); a.b.curl = 0; a.b.fly = false; a.b.snap(); a.st = 'wander'; a.t = R() * 3; a.goal.set(Math.cos(q) * 30, 0, Math.sin(q) * 30) }
  rivals(x: number, z: number, n: number, item: Item | null) { for (let i = 0; i < n; i++) { const a = new Ant(1), q = (i / n) * 6.28; a.home.set(x, 0, z); a.b.c.set(x + Math.cos(q) * 20, 0, z + Math.sin(q) * 20); a.b.c.y = groundH(a.b.c.x, a.b.c.z) + 2; a.b.f.set(-Math.sin(q), 0, Math.cos(q)); a.b.snap(); a.st = 'guard'; a.goal.copy(a.b.c); this.ants.push(a) } void item }
  /** 來搶糧的敵蟻：直奔巢口，得手就往回跑 */
  raid(x: number, z: number, n: number) { const k = this.ants.length; this.rivals(x, z, n, null); for (const a of this.ants.slice(k)) { a.raid = true; a.st = 'raid'; a.t = 0; a.speed *= 0.92; a.hp = a.max = 48 } }
  removeRivals() { this.ants = this.ants.filter((a) => a.side === 0) }
  /** 召集：附近同伴放下攻擊、跟上來；大型食物上的不動，除非有蜘蛛 */
  rally(all: boolean) { const p = this.g.player.b.c; let n = 0; for (const a of this.ants) if (a.side === 0 && a.alive && a.st !== 'fly' && a.st !== 'held' && a.st !== 'pit' && a.st !== 'bridge' && (a.st !== 'nest' || (a.t > -5 && hyp(p.x, p.z) < 50))) { if (a.st === 'nest') { if (n > 40) continue; this.emerge(a) } if (a.b.c.distanceTo(p) > this.call) continue; if (a.busy && !all) continue; if (a.busy) a.unhaul(); a.st = 'follow'; a.foe = null; a.leg = -1; a.hi = 0; a.t = 0; n++ } return n }
  /** 帶隊進攻 */
  charge() { let n = 0; const p = this.g.player.b.c, sp = this.g.boss; for (const a of this.ants) if (a.side === 0 && a.st === 'follow') { if (sp?.active && sp.st !== 'hide' && sp.c.distanceTo(p) < 95) { a.st = 'attack'; a.leg = sp.pickLeg(a.b.c); a.foe = null; n++ } else { const f = this.nearestFoe(a, 70); if (f) { a.st = 'attack'; a.foe = f; n++ } } } return n }
  nearestFoe(a: Ant, r: number, raid = false) { let b: Ant | null = null, bd = r; for (const o of this.ants) if (o.side !== a.side && o.alive && o.st !== 'nest' && o.st !== 'bridge' && (!raid || o.raid)) { const d = o.b.c.distanceTo(a.b.c); if (d < bd) { bd = d; b = o } } return b }
  meet(n:number){
    let need=n-this.followers
    for(const a of this.ants){
      if(need<=0)break
      if(a.side||!a.alive||a.busy||a.st==='follow'||a.st==='bridge'||a.st==='held'||a.st==='pit')continue
      this.emerge(a);a.b.c.copy(this.g.player.b.c).addScaledVector(a.b.f,10)
      a.b.snap();a.st='follow';need--
    }
  }
  helpCarry(it:Item){
    let need=this.g.food.need(it)-it.ants.filter(Boolean).length
    for(const a of this.ants){
      if(need<=0)break
      if(a.side||!a.alive||a.busy||a.item||!['wander','nest','follow','home','trail'].includes(a.st))continue
      if(a.st==='nest'||a.b.c.distanceTo(it.c)>50){
        this.emerge(a)
        a.b.c.copy(it.c).addScaledVector(a.b.f,it.def.r+10)
        a.b.c.y=groundH(a.b.c.x,a.b.c.z)+BODY_H
        a.b.snap()
      }
      a.st='follow';this.attach(a,it);need--
    }
  }
  assign(it: Item, list?: Ant[]) { for (const a of list ?? this.ants) if (a.side === 0 && a.st === 'follow' && a.b.c.distanceTo(it.c) < 70) this.attach(a, it) }
  attach(a: Ant, it: Item) {
    if (it.tag === 'leg' && this.g.mission?.id === 'm2' && it.player < 0 && (!this.g.coach.knows('grip') || !this.g.coach.knows('beat')) && it.ants.filter(Boolean).length >= it.def.slots - 1) return false
    const s = this.g.food.freeSlot(it, a.b.c); if (s < 0) return false; it.ants[s] = a; a.item = it; a.slot = s; a.set = false; a.st = 'approach'; a.t = 0; return true }
  damage(a: Ant, n: number, from?: THREE.Vector3) { if (!a.alive) return; a.hp -= n; if (a.hp <= 0) this.kill(a, from) }
  kill(a: Ant, _from?: THREE.Vector3) { if (!a.alive) return; if (a.side === 0 && this.g.losses >= 8 && this.g.boss.active) { a.hp = a.max * 0.7; a.b.fly = false; this.g.onSwept(a); return } /* 損失太多之後：受傷的逃回巢裡休息，不再陣亡 */ a.unhaul(); a.st = 'dead'; a.t = 0; if (a.side === 0) { this.lost++; if (a.soldier) this.soldiers--; else this.workers--; this.g.onLoss(a) } }
  toss(a: Ant, v: THREE.Vector3) { a.unhaul(); a.st = 'fly'; a.air.copy(v); a.b.fly = true; a.leg = -1 }

  /** 地上的零散小食物：誰都可以順路叼回家 */
  private bit(p: THREE.Vector3, r: number) { let b: Item | null = null; for (const x of this.g.food.items) { if (x.def.big || x.tag || x.holder || x.done || x.eat > 0 || x.perched || x.locked) continue; const d = x.c.distanceTo(p); if (d < r && !this.ants.some((o) => o.st === 'pick' && o.item === x)) { r = d; b = x } } return b }
  private fetch(a: Ant, it: Item) { a.eager = a.st === 'follow'; a.item = it; a.slot = -1; a.st = 'pick'; a.t = 0; a.hi = 0 }
  /** 主角把嘴裡的小東西交給身邊的同伴送回家 */
  relay(it: Item) { let b: Ant | null = null, bd = 70; for (const a of this.ants) if (a.side === 0 && a.st === 'follow') { const d = a.b.c.distanceTo(it.c); if (d < bd) { bd = d; b = a } } if (b) this.fetch(b, it); return !!b }
  /** 路上的生活：順路撿碎屑、碰面打招呼、主角停下來時有同伴過來碰碰觸角 */
  private life(dt: number, calm: boolean, nf: number) {
    const p = this.g.player, b = p.b, sp = hyp(b.vel.x, b.vel.z), go = sp > 9 && !p.climbing && !p.grip && !b.fly && calm; this.still = sp < 2 ? this.still + dt : 0
    this.march = lerp(this.march, go ? 1 : 0, damp(go ? 2.6 : this.still > 0.4 ? 1.2 : 0.3, dt)); if (go) { this.head.lerp(_a.set(b.vel.x / sp, 0, b.vel.z / sp), damp(3, dt)).setY(0); if (this.head.lengthSq() < 0.05) this.head.copy(_a); this.head.normalize() }
    this.visitT -= dt; if (this.visit && (this.visit.st !== 'follow' || this.still < 0.3 || !calm)) this.visit = null; let met = false; for (const a of this.ants) if (a.hi > 0 && a.pal === b) { met = true; break } b.feel = lerp(b.feel, met ? 1.5 : 0.4, damp(6, dt))
    if (calm && this.still > 1.1 && this.visitT < 0 && !this.visit && !p.carry && !p.grip && !p.climbing) { let bd = 40; for (const a of this.ants) if (a.side === 0 && a.hi <= 0 && (a.st === 'follow' || (a.st === 'wander' && !nf))) { const d = a.b.c.distanceTo(b.c); if (d < bd) { bd = d; this.visit = a } } if (this.visit) { if (this.visit.st === 'wander') this.visit.eager = false; this.visitT = 6 } }
    if ((this.lookT -= dt) > 0) return; this.lookT = 0.3; const own = this.ants.filter((a) => a.side === 0 && (a.st === 'follow' || a.st === 'wander' || a.st === 'trail')), away = this.ants.filter((a) => a.eager && (a.st === 'pick' || a.st === 'carry')).length
    if (calm && !this.g.daily) { let n = away; for (const a of own) if (a.st === 'follow' ? n < 3 && nf - (n - away) > 8 : a.st === 'wander' && a.t > 0.5) { const it = this.bit(a.b.c, a.st === 'follow' ? 26 : 40); if (it) { if (a.st === 'follow') n++; this.fetch(a, it) } } }
    for (const a of own) { if (a.hi > 0 || a.hiT > 0 || (a.st === 'follow' && this.march > 0.25)) continue; const o = own.find((o) => o !== a && o.hi <= 0 && o.hiT <= 0 && !(o.st === 'follow' && this.march > 0.25) && o.b.c.distanceTo(a.b.c) < 6.4 * a.b.s && a.b.f.dot(o.b.f) < 0.1); if (o) { a.hi = o.hi = 0.7 + R() * 0.8; a.hiT = 5 + R() * 6; o.hiT = 5 + R() * 6; a.pal = o.b; o.pal = a.b } }
  }
  /** 過關慶祝：同伴圍成圈，離得遠的幾隻叼著食物回巢 */
  private ring: { x: number; z: number; r: number }[] = []
  cheer(fresh: boolean) {
    const g = this.g, p = g.player.b.c, q = g.engine.cam.position, th = Math.atan2(q.x - p.x, q.z - p.z), ok = (x: number, z: number) => hyp(x, z) > 11 && obst(x, groundH(x, z) + 1.5, z) > 3 && (!water.on || wet(x, z) > 3); this.ring = []; this.visit = null; this.march = 0
    // 靠鏡頭那一側留空，主角才不會被擋住
    for (const [r, n] of [[7.4, 7], [13.6, 10], [20, 12]] as const) for (let i = 0; i < n; i++) { const a = th + 0.86 + ((i + 0.5) / n) * (6.283 - 1.72), x = p.x + Math.sin(a) * r, z = p.z + Math.cos(a) * r; if (ok(x, z)) this.ring.push({ x, z, r }) }
    const L = this.ants.filter((a) => a.side === 0 && a.alive && a.st !== 'nest' && a.st !== 'fly'); /* 巢裡的也跑出來，留幾隻給等一下的星星 */ let rest = this.ants.filter((a) => a.side === 0 && a.st === 'nest').length - (g.result?.gift.ants ?? 0); for (const a of this.ants) if (L.length < 14 && a.side === 0 && a.st === 'nest' && rest-- > 0) { this.emerge(a); L.push(a) }
    for (const a of L) { a.unhaul(); a.leg = -1; a.foe = null; a.hi = 0; a.b.curl = 0; a.b.fly = false; const d = a.b.c.distanceTo(p); if (fresh || d > 150) { const k = R() * 6.28, r = 26 + R() * 16; a.b.c.set(p.x + Math.sin(k) * r, 0, p.z + Math.cos(k) * r); a.b.c.y = groundH(a.b.c.x, a.b.c.z) + BODY_H; a.b.n.set(0, 1, 0); a.b.snap() } }
    L.sort((a, b) => a.b.c.distanceTo(p) - b.b.c.distanceTo(p)); const far = L.filter((a) => hyp(a.b.c.x, a.b.c.z) > 16).slice(-Math.min(4, Math.floor(L.length / 3)))
    for (const a of far) { const it = g.food.add('crumb', a.b.c.x, a.b.c.z, 'treat'); it.holder = a.b; a.item = it; a.slot = -1; a.trail = null; a.eager = false; a.st = 'carry'; a.t = 0 }
    const free = [...this.ring]; for (const a of L) if (!far.includes(a)) this.seat(a, free)
  }
  private seat(a: Ant, free: { x: number; z: number; r: number }[]) { let k = -1, bd = 1e9; free.forEach((s, i) => { const d = hyp(s.x - a.b.c.x, s.z - a.b.c.z) + s.r * 2.2; if (d < bd) { bd = d; k = i } }); a.st = 'cheer'; a.t = 0; a.leg = -1; if (k < 0) { a.st = 'wander'; return } const s = free.splice(k, 1)[0]; a.goal.set(s.x, s.r, s.z); this.ring = free }
  /** 星星落地：站起一隻新同伴，也來圍著 */
  join(at: THREE.Vector3) { const a = this.ants.find((x) => x.side === 0 && x.st === 'nest'); if (!a) return; this.emerge(a); a.b.c.set(at.x, groundH(at.x, at.z) + BODY_H, at.z); const p = this.g.player.b.c; a.b.f.set(p.x - at.x, 0, p.z - at.z).normalize(); a.b.snap(); a.st = 'cheer'; a.t = 0; a.goal.set(at.x, 7.4, at.z); a.grow = 0 }
  /** 面對面，觸角快快點 */
  private greet(a: Ant, dt: number) { const b = a.b, q = a.pal!.c; a.hi -= dt; b.vel.multiplyScalar(1 - damp(12, dt)); _a.set(q.x - b.c.x, 0, q.z - b.c.z); tangent(_a, b.n); const an = Math.atan2(_n.crossVectors(b.f, _a).dot(b.n), b.f.dot(_a)), t = clamp(an, -dt * 7, dt * 7); b.f.applyAxisAngle(b.n, t); b.turn = t / Math.max(dt, 1e-3); b.t += dt * 1.6; b.headP = lerp(b.headP, 0.12 * Math.sin(b.t * 5), 0.2); this.stand(a, dt) }
  steer(a: Ant, tx: number, tz: number, sp: number, dt: number, arrive = 0) {
    const b = a.b; let far = 0; const shy = water.on && a.side === 0 && !(a.wade && a.st === 'approach')
    if (shy) { // 怕水：要去對岸得走橋，沒有橋就等在岸邊；閒晃的會慢慢游回來
      const w = wet(b.c.x, b.c.z); a.dry = true; if (w > 1.5) a.bk = bank(b.c.x, b.c.z); if (a.st === 'wander') { if (w < 0) { sp = Math.min(sp, 24) * 0.55; if (R() < dt * 1.5) splash(b.c.x, b.c.z, 0.4) } }
      else { far = hyp(tx - b.c.x, tz - b.c.z); a.dry = ford(b.c.x, b.c.z, tx, tz, _f); if (_f.x === tx && _f.z === tz) far = 0; tx = _f.x; tz = _f.z }
    }
    const d = this.walk(a, tx, tz, sp, dt, arrive); if (shy && a.st !== 'wander') { const w = wet(b.c.x, b.c.z); if (w < 1.2) b.c.x += a.bk * Math.min(1.2 - w, 70 * dt) }
    return far || d
  }
  /** 主角到鏡頭之間的走道：同伴不站、不走在這裡 */
  private aisle = { x: 0, z: 0, fx: 0, fz: 1, len: 0, angle: 0, on: false }
  /** 圍在主角四周的位置：正對鏡頭的那一側讓開，往兩旁擠 */
  private part(tx: number, tz: number, out: THREE.Vector3) { const A = this.aisle, x = tx - A.x, z = tz - A.z, r = hyp(x, z); if (!A.on || r < 4) return out.set(tx, 0, tz); const th = A.angle; let q = Math.atan2(x, z) - th; if (q > Math.PI) q -= Math.PI * 2; else if (q < -Math.PI) q += Math.PI * 2; const w = 0.95; q = Math.sign(q || 1) * (w + (Math.abs(q) * (Math.PI - w)) / Math.PI); return out.set(A.x + Math.sin(th + q) * r, 0, A.z + Math.cos(th + q) * r) }
  private walk(a: Ant, tx: number, tz: number, sp: number, dt: number, arrive = 0) {
    const b = a.b; sp *= a.side ? 1 : this.mul; _a.set(tx - b.c.x, 0, tz - b.c.z); const d = _a.length(); if (hyp(tx - a.mt.x, tz - a.mt.z) > 6) { a.mt.set(tx, 0, tz); a.md = d; a.stall *= 0.5 } else if (d < a.md - 1.2) { a.md = d; a.stall = 0 } else a.stall += dt; if (d < 0.4) { b.vel.multiplyScalar(1 - damp(10, dt)); this.stand(a, dt); return d } _a.divideScalar(d)
    if (arrive && d < arrive) sp *= clamp(d / arrive, 0.12, 1)
    // 分隔與繞開草莖
    const nb = this.near(a); for (let i = 0; i < this.nn; i++) { const o = nb[i], x = b.c.x - o.x, z = b.c.z - o.z, d2 = x * x + z * z, m = 4.4 * b.s; if (d2 < m * m) { const q = Math.sqrt(d2) || 1; const k = ((m - q) / m) * 1.3; _a.x += (x / q) * k; _a.z += (z / q) * k } }
    const h = a.stall > 1.1 && a.stall % 3 > 1.1 ? null : nearestThin(b.c, 4.5, -9); if (h) { const e = 0.4, dx = primDist(h.prim, b.c.x + e, b.c.y, b.c.z) - h.d, dz = primDist(h.prim, b.c.x, b.c.y, b.c.z + e) - h.d, q = hyp(dx, dz) || 1, k = (4.5 - h.d) / 4.5, nx = dx / q, nz = dz / q, s = Math.sign(nx * _a.z - nz * _a.x + (a.id % 2 ? 0.3 : -0.3)) || 1; _a.x += nx * k * 0.7 - nz * k * s * 0.9; _a.z += nz * k * 0.7 + nx * k * s * 0.9 }
    if (this.g.antlion) this.g.antlion.avoid(a, _a)
    if (!a.side && !a.item && this.aisle.on) { const A = this.aisle, x = b.c.x - A.x, z = b.c.z - A.z, u = x * A.fx + z * A.fz, s = x * A.fz - z * A.fx; if (u > 5 && u < A.len && Math.abs(s) < 8) { const k = ((8 - Math.abs(s)) / 8) * 1.5 * (s < 0 ? -1 : 1); _a.x += A.fz * k; _a.z -= A.fx * k } } // 別走進鏡頭前面
    _a.y = 0; tangent(_a, b.n); const cur = b.f, an = Math.atan2(_n.crossVectors(cur, _a).dot(b.n), cur.dot(_a)), t = clamp(an, -dt * 8, dt * 8); b.f.applyAxisAngle(b.n, t); b.turn = t / Math.max(dt, 1e-3); const k = sp * clamp(1.25 - Math.abs(an) * 0.6, 0.25, 1); b.vel.lerp(_b.copy(b.f).multiplyScalar(k), damp(9, dt)); b.c.addScaledVector(b.vel, dt); this.stand(a, dt); return d
  }
  /** 走路時排成兩列縱隊，主角在中間：前面有人探路，後面有人跟 */
  private file(a: Ant, k: number, nf: number, dt: number) {
    const b = a.b, p = this.g.player.b, H = this.head, wing = nf > 12 ? 2 : 1, row = Math.floor(k / (2 * wing)), rows = Math.ceil(nf / (2 * wing)), sd = k % 2 ? 1 : -1, gap = clamp(30 / Math.max(rows, 1), 4.8, 7), fw = Math.min(27, 5 + rows * 3.8) - row * gap + (k % 2 ? 0 : gap * 0.5), wide = 6.4 + (wing > 1 && k & 2 ? 6 : 0) + Math.sin(a.bob * 7) * 0.9 + (row === 0 ? -2.5 : 0)
    let x = p.c.x + H.x * fw + H.z * sd * wide, z = p.c.z + H.z * fw - H.x * sd * wide; const R0 = this.g.robot; if (R0.on && R0.danger(x, z, 6)) { R0.exit(x, z, _b); x = _b.x; z = _b.z }
    const along = (x - b.c.x) * H.x + (z - b.c.z) * H.z, v = hyp(p.vel.x, p.vel.z); this.steer(a, x + H.x * 9, z + H.z * 9, clamp(v + along * 2.4, v * 0.25, 60), dt)
  }
  /** 走到主角面前，碰碰觸角 */
  private call4(a: Ant, dt: number) { const p = this.g.player.b, x = p.c.x + p.f.x * 6.6, z = p.c.z + p.f.z * 6.6, d = hyp(x - a.b.c.x, z - a.b.c.z), near = a.b.c.distanceTo(p.c) < 7.6; if (d < 2.4 || (near && p.f.dot(_a.copy(a.b.c).sub(p.c)) > 3)) { a.hi = 1.7; a.pal = p; a.hiT = 9; this.visit = null; this.g.audio.play('ui', 0.18, 1.5); return true } const q = hyp(a.b.c.x - p.c.x, a.b.c.z - p.c.z), back = p.f.x * (a.b.c.x - p.c.x) + p.f.z * (a.b.c.z - p.c.z) < 2; if (back && q < 14) { const s = Math.sign(p.f.z * (a.b.c.x - p.c.x) - p.f.x * (a.b.c.z - p.c.z)) || 1; this.steer(a, p.c.x + p.f.x * 5 + p.f.z * s * 9, p.c.z + p.f.z * 5 - p.f.x * s * 9, 30, dt) } else this.steer(a, x, z, 30, dt, 6); return true }
  /** 8 單位一格的雜湊桶：陣列一直留著重複用，不每格重建 */
  private cells: THREE.Vector3[][] = Array.from({ length: 1024 }, () => []); private used: number[] = []; private nb: THREE.Vector3[] = []
  private cell(x: number, z: number) { return (Math.imul(x, 73856093) ^ Math.imul(z, 19349663)) & 1023 }
  private put(p: THREE.Vector3) { const k = this.cell(Math.floor(p.x / 8), Math.floor(p.z / 8)), c = this.cells[k]; if (!c.length) this.used.push(k); c.push(p) }
  private near(a: Ant) { const c = a.b.c, x = Math.floor(c.x / 8), z = Math.floor(c.z / 8), o = this.nb; let n = 0; for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) { const L = this.cells[this.cell(x + i, z + j)]; for (let k = 0; k < L.length; k++) if (L[k] !== c) o[n++] = L[k] } this.nn = n; return o } private nn = 0
  private stand(a: Ant, dt: number) { const b = a.b; if (b.lite) { b.c.y = groundH(b.c.x, b.c.z) + BODY_H * b.s; _n.set(0, 1, 0) } else { const x = b.c.x, z = b.c.z; settle(b.c, BODY_H * b.s, SOLID, _n, 2, 2); b.paddle = !a.side && b.c.y < 1.9 && water.on && afloat(b.c, x, z) > 0.6 } b.n.lerp(_n, damp(13, dt)).normalize(); tangent(b.f, b.n); b.basis(); if (b.visible) b.gait(dt); else b.t += dt }

  update(dt: number) {
    const g = this.g, p = g.player, cam = g.engine.cam.position, rg = g.engine.q.footRange; for (const k of this.used) this.cells[k].length = 0; this.used.length = 0
    for (const a of this.ants) if (a.st !== 'nest' && a.st !== 'dead') this.put(a.b.c)
    this.put(p.b.c)
    { const A = this.aisle, x = cam.x - p.b.c.x, z = cam.z - p.b.c.z, l = hyp(x, z); A.on = l > 4 && l < 60 && !g.boss.active; A.x = p.b.c.x; A.z = p.b.c.z; A.fx = x / (l || 1); A.fz = z / (l || 1); A.len = l + 5; if (A.on) A.angle = Math.atan2(A.fx, A.fz) }
    // 有連到巢口的路線：巢裡的工蟻陸續出動
    this.outT -= dt; if (this.outT <= 0) { this.outT = 0.42; const tr = g.trails.pick(); if (tr) { const idle = this.ants.find((a) => a.side === 0 && a.st === 'wander' && hyp(a.b.c.x, a.b.c.z) < 60) ?? this.ants.find((a) => a.st === 'nest' && a.side === 0 && a.t >= 0); if (idle) { if (idle.st === 'nest') this.emerge(idle); idle.st = 'trail'; idle.trail = tr; idle.dir = 1; idle.ti = g.trails.nearest(tr, idle.b.c).i; idle.t = 0 } } }
    let fi = 0; const nf = this.followers, calm = !g.boss.active && !(g.robot.on && g.robot.st !== 'idle') && !p.dead && p.held <= 0 && !this.foes(p.b.c, 110); this.life(dt, calm, nf)
    for (const a of this.ants) {
      const b = a.b; a.t += dt; a.atk = Math.max(0, a.atk - dt)
      if (a.st === 'nest') { if (a.t > 0 && a.hp < a.max) a.hp += dt * 6; a.hiT -= dt; continue }
      b.lite = b.c.distanceToSquared(cam) > rg * rg; b.jaw = lerp(b.jaw, a.st === 'latch' || (a.st === 'attack' && a.atk > 0) ? 0.05 + 0.5 * Math.abs(Math.sin(a.t * 14)) : a.item ? 0.32 : 0.18, 0.3); b.headP = lerp(b.headP, a.st === 'carry' ? -0.15 : 0, 0.1)
      if (a.grow < 1) { a.grow = Math.min(1, a.grow + dt * 2.4); const k = 1 - a.grow; b.s = a.size * Math.max(0.12, 1 - k * k * k + 0.25 * Math.sin(a.grow * 3.14)) } a.hiT -= dt; b.feel = lerp(b.feel, a.hi > 0 ? 1.5 : 0.4, 0.15); if (a.hi > 0 && a.pal && calm && (a.st === 'follow' || a.st === 'wander' || a.st === 'trail')) { this.greet(a, dt); continue }
      switch (a.st) {
        case 'dead': b.curl = Math.min(1, b.curl + dt * 2.4); b.vel.set(0, 0, 0); b.lift = lerp(b.lift, -0.75, damp(4, dt)); if (a.t > 9) b.c.y -= dt * 0.5; break
        case 'fly': a.air.y -= 170 * dt; b.vel.copy(a.air); b.c.addScaledVector(a.air, dt); _a.set(a.air.z, 0, -a.air.x).normalize(); b.f.applyAxisAngle(_a, dt * 8); b.n.applyAxisAngle(_a, dt * 8); b.basis(); b.gait(dt); if (sdf(b.c.x, b.c.y, b.c.z, SOLID) < BODY_H * b.s && a.air.y < 20) { b.fly = false; b.n.set(0, 1, 0); settle(b.c, BODY_H * b.s, SOLID, b.n, 5); tangent(b.f, b.n); b.snap(); a.st = a.rest; a.t = -0.8; g.fx.dust(b.c, 3) } break
        case 'held': break
        case 'cheer': { // 走到位子上，面向主角點觸角；高興得一蹲一起
          const d = this.steer(a, a.goal.x, a.goal.z, clamp(hyp(a.goal.x - b.c.x, a.goal.z - b.c.z) * 3.2, 14, 58), dt, 6); if (d < 1.6 || a.stall > 0.5) { a.hi = 1; if (!a.pal || a.goal.y < 10) a.pal = p.b; this.greet(a, dt); b.feel = lerp(b.feel, 1.5, 0.2); b.lift = 0.16 * Math.max(0, Math.sin(a.t * 7 + a.bob * 3)) } else b.lift = 0; break
        }
        case 'bridge': g.bridge.drive(a, dt); break
        case 'tend': g.pot.herd.tend(a, dt); break
        case 'pit': break
        case 'wander': { if (a === this.visit && this.call4(a, dt)) break; if (g.robot.on && g.robot.danger(b.c.x, b.c.z, 6)) { const near = hyp(b.c.x, b.c.z), e = g.robot.exit(b.c.x, b.c.z, _b); if (near < 130 && near < e + 90) { _b.set(0, 0, 0); if (near < 8) { a.st = 'nest'; a.t = -9; break } } this.steer(a, _b.x, _b.z, a.speed * 1.6, dt); a.t = 0; a.goal.set(b.c.x, 0, b.c.z); break } if (g.raids && R() < dt * 5) { const f = this.nearestFoe(a, 15, true); if (f) { a.st = 'attack'; a.foe = f; a.t = 0; break } } if (this.steer(a, a.goal.x, a.goal.z, a.t < 0 ? 0 : a.speed * 0.55, dt) < 4 || a.t > 7) { a.t = -R() * 1.4; const q = R() * 6.28, d = 14 + R() * 40; if (R() < 0.18 && this.manyWandering()) a.goal.copy(NEST), a.goal.x += 0.1; else a.goal.set(Math.cos(q) * d, 0, Math.sin(q) * d) } if (a.goal.lengthSq() < 9 && hyp(b.c.x, b.c.z) < 5) { a.st = 'nest'; a.t = -4 - R() * 6 } break }
        case 'trail': {
          const T = a.trail; if (!T || !g.trails.list.includes(T) || !T.linked) { a.st = 'wander'; a.t = 0; a.goal.set((R() - 0.5) * 60, 0, (R() - 0.5) * 60); break }
          const N = T.nodes, i = clamp(a.ti, 0, N.length - 1), n = N[i]; const w = Math.sin(a.t * 1.7 + a.bob) * 1.5; const d = this.steer(a, n.p.x + w, n.p.z - w, a.speed * (0.9 + 0.35 * n.s), dt); if (d < 7 || (a.stall > 1.6 && d < 26)) { g.trails.tread(n); a.ti += a.dir; if (d >= 7) a.stall = 0 }
          if (!a.dry && a.stall > 2.5) { a.st = 'wander'; a.t = 0; a.goal.set(b.c.x + a.bk * 30, 0, b.c.z); break } // 前面是水又沒有橋
          if (a.dir > 0) { const it = g.food.items.find((x) => x.def.big && !x.done && x.eat <= 0 && !x.locked && x.c.distanceTo(b.c) < 26 && g.food.power(x) < x.def.need * 1.35); if (it && this.attach(a, it)) break }
          const foe = a.soldier || a.dir > 0 ? this.nearestFoe(a, a.soldier ? 45 : 17) : null; if (foe) { a.st = 'attack'; a.foe = foe; a.t = 0; break }
          if (a.dir > 0 && a.ti >= N.length) { a.st = 'search'; a.t = 0; a.goal.copy(N[N.length - 1].p) } else if (a.dir < 0 && a.ti < 0) { a.st = 'nest'; a.t = -2 - R() * 3 } break
        }
        case 'search': {
          const T = a.trail, e = T?.nodes[T.nodes.length - 1]; if (!e) { a.st = 'wander'; break } let it: Item | null = null, bd = 58; for (const x of g.food.items) { if (x.done || x.holder || x.eat > 0 || x.perched || x.locked) continue; if (x.def.big ? g.food.freeSlot(x, b.c) < 0 : x.tag === 'keep') continue; const d = x.c.distanceTo(e.p); if (d < bd) { bd = d; it = x } }
          if (it) { if (it.def.big) { this.attach(a, it); break } if (this.steer(a, it.c.x, it.c.z, a.speed, dt) < 3.4) { it.holder = b; a.item = it; a.st = 'carry'; a.dir = -1; a.ti = T!.nodes.length - 1 } break }
          if (this.steer(a, a.goal.x, a.goal.z, a.speed * 0.6, dt) < 3 || a.t % 3 < dt) a.goal.set(e.p.x + (R() - 0.5) * 50, 0, e.p.z + (R() - 0.5) * 50); if (a.t > 7) { a.st = 'trail'; a.dir = -1; a.ti = T!.nodes.length - 1 } break
        }
        case 'pick': { const it = a.item; if (!it || it.done || it.holder || a.t > 7) { a.item = null; a.st = a.eager ? 'follow' : 'wander'; a.t = 0; a.goal.set(b.c.x, 0, b.c.z); break } if (this.steer(a, it.c.x, it.c.z, a.speed * 1.25, dt) < 3.4) { it.holder = b; a.st = 'carry'; a.trail = null; a.t = 0; if (b.c.distanceTo(p.b.c) < 90) g.audio.play('grab', 0.3) } break }
        case 'carry': { const T = a.trail; if (!a.item) { if (a.eager) { a.eager = false; a.st = 'follow'; a.t = 0; a.b.snap(); a.far = true; break } a.st = 'trail'; a.dir = 1; a.ti = 0; break } let tx = 0, tz = 0; if (T && T.linked && a.ti > 0) { const n = T.nodes[Math.min(a.ti, T.nodes.length - 1)]; tx = n.p.x; tz = n.p.z; if (hyp(tx - b.c.x, tz - b.c.z) < 7 || a.stall > 1.6) { g.trails.tread(n); a.ti--; a.stall = 0 } } this.steer(a, tx, tz, a.speed * (a.eager ? 1.15 : 0.8), dt); if (!a.dry && a.stall > 7) { a.unhaul(); a.goal.set(0, 0, 0) } break }
        case 'approach': { const it = a.item; if (!it || it.done) { a.unhaul(); break } g.food.slot(it, a.slot, _b); const x = _b.x, z = _b.z; a.wade = water.on && wet(x, z) < 2.5 && hyp(x - b.c.x, z - b.c.z) < 44 /* 位子在水面上：最後幾步涉水過去，不然永遠湊不滿 */; const c = it.c; const dx = x - b.c.x, dz = z - b.c.z; let tx = x, tz = z; const side = (b.c.x - c.x) * (x - c.x) + (b.c.z - c.z) * (z - c.z); if (side < 0 && hyp(dx, dz) > 8) { const px = -(z - c.z), pz = x - c.x, s = Math.sign(px * (b.c.x - c.x) + pz * (b.c.z - c.z)) || 1, l = hyp(px, pz) || 1, r = Math.max(it.def.rx, it.def.rz) + 7; tx = c.x + (px / l) * s * r; tz = c.z + (pz / l) * s * r } if (this.steer(a, tx, tz, a.speed * 1.15, dt) < 2.4 && hyp(dx, dz) < 2.6) { a.st = 'haul'; a.set = true; a.t = 0; g.audio.play('grab', 0.25) } if (a.t > 14) a.unhaul(); break }
        case 'haul': { const it = a.item; if (!it || it.done) { a.unhaul(); break } g.food.slot(it, a.slot, _b); _b.x += Math.sin(a.t * 11 + a.bob) * 0.12; _b.z += Math.cos(a.t * 9 + a.bob) * 0.12; g.food.seat(b, _b, it, dt); break }
        case 'follow': {
          if (a === this.visit && this.call4(a, dt)) break; const k = fi++, offset = formation[k] ?? followOffset(k), base = p.climbing && p.alt > 8 ? _b.set(p.b.c.x, 0, p.b.c.z) : _b.copy(p.b.c).addScaledVector(p.b.f, calm && !p.grip ? 4 : -7 - Math.min(16, nf * 0.6)); /* 平常圍在四周，打鬥時才退到背後 */ let tx = base.x + offset.x, tz = base.z + offset.z; if (calm && !p.grip && !p.climbing) { this.part(tx, tz, _b); tx = _b.x; tz = _b.z } if (g.robot.on && g.robot.danger(tx, tz, 6) && !g.robot.danger(p.b.c.x, p.b.c.z)) { g.robot.exit(tx, tz, _b); tx = _b.x; tz = _b.z } const it = p.grip; if (it) { const dx = tx - it.c.x, dz = tz - it.c.z, l = hyp(dx, dz) || 1, m = Math.max(it.def.rx, it.def.rz) + 8; if (l < m) { tx = it.c.x + (dx / l) * m; tz = it.c.z + (dz / l) * m } } /* 沒輪到扛的站在外圈，不鑽到東西底下 */ const d = hyp(tx - b.c.x, tz - b.c.z)
          if (d < 40) a.far = false; if (this.march > 0.35 && a.t > 0 && d < 90) { this.file(a, k, nf, dt); break }
          this.steer(a, tx, tz, a.t < 0 ? 0 : d > 30 ? 52 : clamp(d * 2.4, 0, 48), dt); if (d > (g.boss.active || a.far ? 520 : 210)) { a.st = 'wander'; a.t = 0; a.goal.set(0, 0, 0) } break
        }
        case 'attack': {
          const sp = g.boss; if (a.leg >= 0 && sp?.active) { sp.legFoot(a.leg, _b); if (this.steer(a, _b.x, _b.z, a.speed * 1.5, dt) < 3.4 && sp.canLatch) { a.st = 'latch'; a.t = 0; sp.latch(a) } break }
          const f = a.foe; if (!f || !f.alive || a.t > 25) { a.foe = this.nearestFoe(a, 46); a.t = 0; if (!a.foe) { a.st = a.rest; a.leg = -1 } break }
          const q = a.bob + g.engine.time * 0.6; const d = hyp(f.b.c.x - b.c.x, f.b.c.z - b.c.z); this.steer(a, f.b.c.x + Math.cos(q) * 3.4, f.b.c.z + Math.sin(q) * 3.4, a.speed * (d > 9 ? 1.45 : 0.8), dt)
          if (d < 6.6 && a.atk <= 0) { a.atk = 0.55 + R() * 0.3; let gang = 0; for (const o of this.ants) if (o.side === a.side && o.foe === f && o.b.c.distanceToSquared(f.b.c) < 64) gang++; b.c.addScaledVector(b.f, 0.8); this.damage(f, (a.soldier ? 20 : 7) * (1 + 0.28 * (gang - 1))); if (f.alive && !f.foe && f.st !== 'held') { f.foe = a; if (f.st !== 'fly') { f.unhaul(); f.st = 'attack'; f.t = 0 } } if (b.c.distanceTo(p.b.c) < 70) g.audio.play('bite', 0.22) } break
        }
        case 'latch': { const sp = g.boss; if (!sp?.active || a.leg < 0) { a.st = 'follow'; break } sp.holdAt(a, dt); break }
        case 'flee': { _b.copy(b.c).sub(a.goal).setY(0).normalize(); this.steer(a, b.c.x + _b.x * 30, b.c.z + _b.z * 30, a.speed * 1.8, dt); if (a.t > 2.4) { a.st = 'wander'; a.goal.set(0, 0, 0) } break }
        case 'raid': { const foe = this.nearestFoe(a, 9); if (foe && R() < dt * 1.6) { a.st = 'attack'; a.foe = foe; a.t = 0; break } if (this.steer(a, 0, 0, a.speed, dt) < 12) { a.st = 'loot'; a.stole = true; a.t = 0; g.onStolen(1) } break }
        case 'loot': { const d = this.steer(a, a.home.x, a.home.z, a.speed * 0.95, dt); if (!a.item && hyp(b.c.x, b.c.z) > 18) { const it = g.food.add('crumb', b.c.x, b.c.z, 'loot'); it.holder = b; a.item = it } if (d < 10 || a.t > 26) { if (a.item) g.food.remove(a.item); a.item = null; a.stole = false; a.st = 'dead'; a.t = 99 } break }
        case 'guard': {
          const foe = this.nearestFoe(a, 46), dp = p.b.c.distanceTo(b.c); if (foe) { a.st = 'attack'; a.foe = foe; a.t = 0; break }
          if (dp < 44 && !p.dead) { const d = this.steer(a, p.b.c.x, p.b.c.z, a.speed * 1.15, dt); if (d < 5.4 && a.atk <= 0 && p.b.n.y > 0.2 && Math.abs(p.b.c.y - b.c.y) < 5) { a.atk = 1.1 + R() * 0.5; p.hurt(11, b.c) } break }
          if (this.steer(a, a.goal.x, a.goal.z, a.speed * 0.5, dt) < 4 || a.t > 6) { a.t = 0; const q = R() * 6.28; a.goal.set(a.home.x + Math.cos(q) * 22, 0, a.home.z + Math.sin(q) * 22) } break
        }
      }
    }
    for (const a of this.ants) if (a.stole && a.st !== 'loot') { a.stole = false; g.onStolen(-1) } // 半路攔下來，糧食搶回來了
    for (let i = this.ants.length - 1; i >= 0; i--) if (this.ants[i].st === 'dead' && this.ants[i].t > 14) this.ants.splice(i, 1)
  }
  /** 附近有沒有活著的敵蟻 */
  foes(c: THREE.Vector3, r: number) { for (const a of this.ants) if (a.side === 1 && a.alive && a.b.c.distanceTo(c) < r) return true; return false }
  /** 玩家咬敵蟻 */
  foeNear(r: number): Ant | null { const c = this.g.player.b.c; let b: Ant | null = null; for (const a of this.ants) if (a.side === 1 && a.alive && a.b.c.distanceTo(c) < r) { r = a.b.c.distanceTo(c); b = a } return b }
  playerBite(): boolean { const p = this.g.player.b; let b: Ant | null = null, bd = this.g.save.assist?14:8.4; for (const a of this.ants) if (a.side === 1 && a.alive) { const d = a.b.c.distanceTo(p.c); if (d < bd) { bd = d; b = a } } if (!b) return false; this.damage(b, 17, p.c); _a.copy(b.b.c).sub(p.c).setY(0).normalize(); b.b.c.addScaledVector(_a, 1.2); this.g.fx.crumbs(b.b.c, 3); return true }
}
