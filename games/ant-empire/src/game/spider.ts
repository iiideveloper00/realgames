// 跳蛛：潛伏→盯住→蹲伏預警→飛撲→喘息；被咬住腿會甩身，看準時機撤退它就會累
import * as THREE from 'three'
import { V, clamp, damp, lerp, tangent, hyp } from '../core/math'
import { settle, groundH, SOLID, obst } from '../world/sdf'
import { SPOT } from '../world/layout'
import { chitin } from '../ants/chitin'
import { bone } from '../ants/render'
import { Batch } from '../render/batch'
import type { Game } from './game'
import type { Ant } from './colony'
import type { Item } from './food'

type St = 'hide' | 'stalk' | 'aim' | 'leap' | 'recover' | 'grab' | 'warn' | 'shake' | 'tired' | 'dying' | 'dead'
const K = 1.5   // 體型倍率：主角 6 公釐，牠身長約 17 公釐
const HIP = [2.3, 1.0, -0.4, -1.7], ANG = [0.5, 1.15, 1.95, 2.6], DIST = [9.4, 8.6, 8.6, 10.2].map((v) => v * K), LEN = [[4.6, 4.2, 3.9], [4.2, 3.9, 3.7], [4.2, 3.9, 3.8], [4.8, 4.5, 4.4]].map((q) => q.map((v) => v * K))
const _a = V(), _b = V(), _n = V(), _m = new THREE.Matrix4(), _o = V()
interface Leg { foot: THREE.Vector3; from: THREE.Vector3; to: THREE.Vector3; sw: number; hp: number; pts: THREE.Vector3[]; k: number; sd: number }
export class Spider {
  c = V(); n = V(0, 1, 0); f = V(0, 0, 1); q = new THREE.Quaternion(); vel = V(); st: St = 'hide'; t = 0; hp = 100; active = false; h = 4.4; legs: Leg[] = []; grabbed: Ant | null = null; item: Item | null = null; bt: Batch; private phase = 0; private air = V(); private aimAt = V(); private target: Ant | 'player' | null = null; private raise = 0; private shakeT = 0; private shook = 0; private latT = 0; time = 0; private x = V(); private z = V(); private prey = 0; /** 開場從頭頂跳過去、瞪一眼再跳走：-1＝沒有在做 */ private pw = -1; private hop: { a: THREE.Vector3; b: THREE.Vector3; t: number; T: number; up: number } | null = null; private hops = 0; private air2 = false; /** 躲著時的露臉：0＝開場那一次，1＝從前面竄過去，2＝落下來瞪一眼就走 */ private kind = 0; private odd = 1; private nextG = 6.5; private via: THREE.Vector3[] = []
  constructor(private g: Game) {
    this.bt = new Batch(g.engine.scene, 'spider', [1, 1, 2, 8, 8, 8], (u) => chitin(1, 4, 0.04, u, false, {
      // 林蔭下的天光。蛛眼是模型裡唯一光澤值低於 .06 的部位。
      fEmis: `{
        vec3 V=normalize(vViewPosition), N=nonPerturbedNormal;
        vec3 R=inverseTransformDirection(reflect(-V,N),viewMatrix);
        float rim=1.-saturate(dot(N,V));
        totalEmissiveRadiance+=diffuseColor.rgb*(.38+.52*saturate(R.y))+vec3(.14,.105,.067)*rim*rim;
        if(vG<.06) totalEmissiveRadiance+=vec3(.55,.72,.86)*(.18*smoothstep(.06,.65,R.y)+1.65*pow(saturate(dot(R,vec3(-.36,.81,.46))),55.));
      }`,
    }), 1)
    for (let i = 0; i < 8; i++) this.legs.push({ foot: V(), from: V(), to: V(), sw: -1, hp: 100, pts: [V(), V(), V(), V()], k: i % 4, sd: i < 4 ? 1 : -1 })
    this.show(false)
  }
  private show(v: boolean) { this.bt.n = v ? 1 : 0; this.bt.flush() }
  /** 頭胸、腹部、觸肢：由身體姿勢推出來 */
  private body(s: number, proX: number, abdX: number, abdY: number, dead = false) { _g.compose(this.c, this.q, _s.setScalar(s)); this.bt.set(0, 0, _l.makeRotationX(proX).premultiply(_g)); this.bt.set(0, 1, _l.makeRotationFromEuler(_eu.set(abdX, abdY, 0)).setPosition(0, 0.15, -3.0).premultiply(_g)); for (let i = 0; i < 2; i++) { const x = dead ? 0.5 : 0.25 * Math.sin(this.time * 6.5 + i * 2.4) - this.raise * 0.4, y = dead ? 0 : (i ? 1 : -1) * 0.16; this.bt.set(0, 2 + i, _l.makeRotationFromEuler(_eu.set(x, y, 0)).setPosition((i ? 1 : -1) * 1.75, -1.0, 2.7).premultiply(_g)) } }
  /** 在巢穴的枯葉旁潛伏 */
  spawn() { this.pw = -1; this.air2 = false; this.item = null; this.th = K; this.active = true; this.st = 'hide'; this.t = 0; this.hp = 100; this.h = 3.2; this.legs.forEach((l) => (l.hp = 100)); this.c.set(SPOT.lair.x - 44, 0, SPOT.lair.z + 36); this.c.y = groundH(this.c.x, this.c.z) + 4; this.f.set(SPOT.berry.x - this.c.x, 0, SPOT.berry.z - this.c.z).normalize(); this.n.set(0, 1, 0); this.basis(); this.legs.forEach((_l, i) => this.home(i, this.legs[i].foot)); this.show(true); this.prey = 0; this.shakeT = 0 }
  /** 正在露面：2＝人已經在場上了 */
  get prowling() { return this.pw < 0 ? 0 : this.kind ? 1.5 : this.t < 0 && !this.hop ? 1 : 2 }
  /** 關卡開頭先露一次面：影子掃過、落在前面瞪你一眼，再幾下跳回巢穴 */
  prowl(wait = 1.5) { if (!this.active) return; this.kind = 0; this.odd = 1; this.nextG = 5; this.pw = 0; this.hops = 0; this.hop = null; this.t = -wait; this.show(false) }
  private leapTo(b: THREE.Vector3, T: number, up: number) { this.hop = { a: this.c.clone(), b, t: 0, T, up }; this.air2 = true; this.g.audio.play('leap', 0.7) }
  private flat(x: number, z: number) { return V(x, groundH(x, z) + 4.4 * K, z) }
  /** 離巢穴越近，露臉越頻繁 */
  private glimpse(d: number) {
    const g = this.g, P = g.player.b.c, F = V().copy(g.player.camF).setY(0).normalize(), X = V(F.z, 0, -F.x), s = Math.random() < 0.5 ? 1 : -1, at = (f: number, x: number) => this.flat(P.x + F.x * f + X.x * x, P.z + F.z * f + X.z * x); this.nextG = 3.4 + 3.6 * clamp((d - 110) / 220, 0, 1); this.via = []
    if (this.odd++ % 2) for (const [f, x] of [[62, 12], [62, -12], [72, 24], [72, -24], [80, 4], [86, 34], [86, -34]]) { const q = at(f, x * s); if (obst(q.x, q.y, q.z) > 10 && hyp(q.x, q.z) > 30) { this.via = [q, at(f + 70, x * s + 30 * s)]; this.c.copy(at(f + 62, x * s - 26 * s)); break } }
    this.kind = this.via.length ? 2 : 1; if (this.kind === 1) { this.via = [at(68, 6 * s), at(76, 104 * s)]; this.c.copy(at(74, -96 * s)) }
    this.pw = 0; this.hop = null; this.t = 9; this.f.copy(this.via[0]).sub(this.c).setY(0).normalize(); this.n.set(0, 1, 0); this.basis(); this.legs.forEach((_l, i) => this.home(i, this.legs[i].foot)); g.audio.play('spider', 0.35)
  }
  private flit(dt: number) {
    const g = this.g; this.t += dt; if (this.fly(dt)) { if (this.kind === 2 && this.via.length === 1) { g.audio.play('thump', 0.5); g.buzz(12); g.fx.dust(this.c, 9) } } else if (!this.hop) {
      if (this.kind === 2 && this.via.length === 1 && this.t < 1.1) this.glare(dt); else { const b = this.via.shift(); if (!b) { const k = this.nextG; this.spawn(); this.nextG = k; return } this.f.copy(b).sub(this.c).setY(0).normalize(); this.leapTo(b, 0.46, 15) } }
    this.stand(dt, this.kind === 2 ? 4.6 : 4)
  }
  /** 半空中：回傳這一格是不是剛落地 */
  private fly(dt: number) { const h = this.hop; if (!h) return false; h.t += dt; const u = Math.min(1, h.t / h.T); this.c.lerpVectors(h.a, h.b, u); this.c.y += 4 * h.up * u * (1 - u); this.raise = lerp(this.raise, 0.7, damp(8, dt)); this.vel.set(0, 0, 0); if (u < 1) return false; this.hop = null; this.air2 = false; this.t = 0; this.h = 2.6 * K; this.legs.forEach((_l, i) => this.home(i, this.legs[i].foot)); return true }
  /** 轉過來瞪著你，抬起前腳 */
  private glare(dt: number) { _a.copy(this.g.player.b.c).sub(this.c); tangent(_a, this.n); this.f.applyAxisAngle(this.n, clamp(Math.atan2(_b.crossVectors(this.f, _a).dot(this.n), this.f.dot(_a)), -dt * 9, dt * 9)); this.raise = lerp(this.raise, 0.95, damp(9, dt)); this.vel.set(0, 0, 0) }
  private stand(dt: number, h: number) { if (!this.hop) { this.h = lerp(this.h, h * K, damp(8, dt)); this.c.y = lerp(this.c.y, groundH(this.c.x, this.c.z) + this.h, damp(14, dt)) } tangent(this.f, this.n); this.basis(); this.gait(dt); this.pose() }
  private stalkBy(dt: number) {
    if (this.kind) { this.flit(dt); return } const g = this.g, P = g.player.b.c; this.t += dt; if (this.t < 0) return; const flat = (x: number, z: number) => this.flat(x, z)
    if (!this.hop && this.hops === 0) { // 從斜後方跳到正前方
      const F = V().copy(g.player.camF).setY(0).normalize(), X = V(F.z, 0, -F.x); let T: THREE.Vector3 | null = null, sd = 1; for (const [d, s] of [[40, 9], [40, -9], [46, 18], [46, -18], [52, 0], [62, 26], [62, -26]]) { const x = P.x + F.x * d + X.x * s, z = P.z + F.z * d + X.z * s; if (obst(x, groundH(x, z) + 4, z) > 9 && hyp(x, z) > 30) { T = flat(x, z); sd = Math.sign(s) || 1; break } }
      if (!T) { this.pw = -1; this.spawn(); return } this.c.copy(flat(P.x - F.x * 34 - X.x * sd * 40, P.z - F.z * 34 - X.z * sd * 40)); this.f.copy(T).sub(this.c).setY(0).normalize(); this.n.set(0, 1, 0); this.basis(); this.show(true); this.hops = 1; this.leapTo(T, 0.62, 30)
    }
    if (this.hop) { if (this.fly(dt) && this.hops === 1) { g.shake(0.7); g.buzz(35); g.audio.play('thump'); g.audio.play('spider', 0.8); g.fx.dust(this.c, 20); g.seen('spider') }
    } else if (this.hops === 1 && this.t < 1.5) { // 瞪一眼：抬起前腳
      this.glare(dt)
    } else { const hx = SPOT.lair.x - 44, hz = SPOT.lair.z + 36, d = hyp(hx - this.c.x, hz - this.c.z); if (d < 26 || this.hops > 9) { this.pw = -1; this.spawn(); return } if (this.hops === 1 || this.t > 0.1) { const s = Math.min(1, 74 / d), b = flat(this.c.x + (hx - this.c.x) * s, this.c.z + (hz - this.c.z) * s); this.f.copy(b).sub(this.c).setY(0).normalize(); this.hops++; this.leapTo(b, 0.36, 15) } }
    this.stand(dt, this.hops === 1 ? 5 : 4)
  }
  gone() { this.pw = -1; this.air2 = false; this.active = false; this.item = null; this.st = 'hide'; this.show(false) }
  private riders: Ant[] = []
  get latched() { this.riders.length = 0; for (const a of this.g.colony.ants) if (a.st === 'latch') this.riders.push(a); return this.riders }
  get lame() { let n = 0; for (const l of this.legs) if (l.hp <= 0) n++; return n }
  get canLatch() { return this.st !== 'leap' && this.st !== 'shake' && this.st !== 'dying' && this.st !== 'dead' }
  private load = new Uint16Array(8)
  pickLeg(p: THREE.Vector3) {
    this.load.fill(0)
    for (const a of this.g.colony.ants) if (a.leg >= 0 && (a.st === 'latch' || a.st === 'attack')) this.load[a.leg]++
    let b = 0, bs = Infinity
    for (let i = 0; i < this.legs.length; i++) {
      const l = this.legs[i], s = l.foot.distanceTo(p) * 0.3 + this.load[i] * 9 + (l.hp <= 0 ? 6 : 0)
      if (s < bs) { bs = s; b = i }
    }
    return b
  }
  legFoot(i: number, out: THREE.Vector3) { return out.copy(this.legs[i].foot) }
  latch(a: Ant) { a.bob = 0.25 + Math.random() * 0.55; if (a.b.c.distanceTo(this.g.player.b.c) < 90) this.g.audio.play('bite', 0.3) }
  holdAt(a: Ant, dt: number) {
    const l = this.legs[a.leg], u = a.bob, p = u < 0.5 ? _a.lerpVectors(l.pts[3], l.pts[2], u * 2) : _a.lerpVectors(l.pts[2], l.pts[1], (u - 0.5) * 2); const ax = _b.copy(l.pts[1]).sub(l.pts[3]).normalize(); _n.copy(p).sub(this.c).setY(0.4).normalize(); a.b.n.lerp(_n, 0.3).normalize(); a.b.f.copy(ax); tangent(a.b.f, a.b.n); a.b.c.copy(p).addScaledVector(a.b.n, 1.25 * a.b.s); a.b.vel.set(0, 0, 0); a.b.basis(); a.b.t += dt; a.b.legs.forEach((_g, i) => { a.b.home(i, _g.foot).lerp(p, 0.45); _g.swing = -1 })
    const k = (a.soldier ? 2.6 : 1) * (this.st === 'tired' ? 3 : 1); l.hp -= k * 0.9 * dt; this.hp -= k * 0.055 * dt
  }
  private basis() { this.x.crossVectors(this.n, this.f).normalize(); this.z.crossVectors(this.x, this.n); this.q.setFromRotationMatrix(_m.makeBasis(this.x, this.n, this.z)) }
  private home(i: number, out: THREE.Vector3) { const l = this.legs[i], a = ANG[l.k], d = DIST[l.k] * (this.h < 3 * K ? 0.86 : 1); out.set(Math.sin(a) * d * l.sd, 0, Math.cos(a) * d).applyQuaternion(this.q).add(this.c); out.y = groundH(out.x, out.z) + 0.1; if (obst(out.x, out.y + 2, out.z) < 3) { settle(out.setY(out.y + 5), 0.1, SOLID, _n, 3, 5) } return out }
  /** 玩家咬：打最近的腿；它累了咬腹部加倍 */
  bitten(p: THREE.Vector3): boolean {
    if (!this.active || this.pw >= 0 || this.st === 'dying' || this.st === 'dead') return false; let b: Leg | null = null, bd = 7.5; for (const l of this.legs) for (const q of [l.pts[3], l.pts[2]]) { const d = q.distanceTo(p); if (d < bd) { bd = d; b = l } } const belly = p.distanceTo(_a.copy(this.c).addScaledVector(this.f, -6 * K)) < 13
    // 亮起的咬擊必須打得到，包含跳蛛轉身、腳尖離開按下位置的那一格。
    if (!b && !belly && (!this.g.save.assist || p.distanceTo(this.c)>21)) return false; const k = this.st === 'tired' || this.st === 'recover' ? 2 : 1; if (b) b.hp -= 9 * k; this.hp -= (belly ? 1.1 : 0.6) * k * (this.g.save.assist?2:1); this.g.fx.crumbs(p, 4); return true
  }
  struggle() { if (this.st !== 'grab' || this.target !== 'player') return; this.prey -= this.g.save.assist?1:0.145; this.g.shake(0.25); if (this.prey <= 0) { this.g.coach.learn('tap'); this.release() } }
  private release() { const p = this.g.player; p.held = 0; this.g.hud.struggle(-1); p.b.curl = 0; _a.copy(this.f).multiplyScalar(48).setY(46); p.inv = 1.6; p.fling(_a); this.set('recover'); this.g.audio.play('escape') }
  private set(s: St) { this.st = s; this.t = 0 }
  update(dt: number) {
    this.time += dt; if (!this.active) { if (this.item) this.corpse(); return } if (this.pw >= 0) { this.stalkBy(dt); return }
    this.t += dt; const g = this.g, pl = g.player, P = pl.b.c, dp = P.distanceTo(this.c), L = this.latched, lame = this.lame, slow = clamp(1 - L.length * 0.055 - lame * 0.09, 0.2, 1); let sp = 0, look: THREE.Vector3 | null = null, hT = 4.4, rT = 0
    const tgt = (): THREE.Vector3 | null => (this.target === 'player' ? (pl.dead ? null : P) : this.target && this.target.alive && this.target.st !== 'nest' ? this.target.b.c : null)
    const choose = () => { let b: Ant | 'player' | null = !pl.dead && dp < 130 ? 'player' : null, bs = b ? dp * (this.prey > 0.5 ? 1.7 : 0.85) : 150; for (const a of g.colony.ants) if (a.side === 0 && a.alive && a.st !== 'nest' && a.st !== 'latch' && a.st !== 'held') { const d = a.b.c.distanceTo(this.c) * (0.9 + Math.random() * 0.5); if (d < bs && hyp(a.b.c.x, a.b.c.z) > 40) { bs = d; b = a } } this.target = b }
    if (this.hp <= 0) { if (this.st !== 'dying') { this.set('dying'); if (this.grabbed) { this.grabbed.st = 'follow'; this.grabbed = null } if (pl.held > 0) this.release(); this.st = 'dying'; g.audio.play('spiderdie'); g.shake(0.8) } }
    switch (this.st) {
      case 'hide': hT = 2.6; look = P; if (dp < 74 || L.length || this.hp < 100) { this.set('stalk'); g.onSpider(); g.audio.play('spider') } else if (g.mode === 'play' && !pl.dead && !pl.grip && dp > 112 && (this.nextG -= dt) <= 0) this.glimpse(dp); break
      case 'stalk': {
        if (this.t < 0.1 || this.t % 2.2 < dt) choose(); const T = tgt(); if (!T) { const hx = SPOT.berry.x + 20, hz = SPOT.berry.z - 18; look = _o.set(hx, 0, hz); sp = hyp(hx - this.c.x, hz - this.c.z) > 8 ? 16 : 0; this.hp = Math.min(100, this.hp + dt * 0.8); break }
        look = T; const d = T.distanceTo(this.c); sp = d > 48 ? 30 : d > 34 ? 13 : d < 20 ? -14 : 0; rT = 0.15; if (L.length >= 3) { this.shakeT += dt; if (this.shakeT > 3.4) { this.shakeT = 0; this.set('warn'); g.audio.play('rattle'); g.onWarn('shake'); break } }
        if (d < 52 && this.t > 1.3 && L.length < 6 && lame < 7) { this.set('aim'); g.audio.play('aim'); if (this.target === 'player') g.onWarn('leap') } break
      }
      case 'aim': { const T = tgt(); hT = 2.1; rT = 0.55; if (!T) { this.set('stalk'); break } const slow = this.target === 'player' && !g.coach.knows('dodge') ? 2.3 : 1 /* 還沒閃過：慢慢來，看得清楚要往旁邊走 */; if (this.t < 0.72 * slow) { look = T; this.aimAt.copy(T); if (this.target === 'player') this.aimAt.addScaledVector(pl.b.vel, 0.1) } if (this.t > 1.02 * slow) { const d = _a.copy(this.aimAt).sub(this.c).setY(0), l = Math.min(d.length(), 62), T2 = 0.42; d.setLength(l / T2); this.air.set(d.x, 210 * T2 * 0.5 + (groundH(this.aimAt.x, this.aimAt.z) - groundH(this.c.x, this.c.z)) / T2, d.z); this.set('leap'); g.audio.play('leap'); for (const a of L) g.colony.toss(a, V((Math.random() - 0.5) * 60, 30, (Math.random() - 0.5) * 60)) } break }
      case 'leap': {
        this.air.y -= 210 * dt; this.c.addScaledVector(this.air, dt); hT = 4; rT = 0.8; if (this.air.y < 0 && this.c.y < groundH(this.c.x, this.c.z) + 4.2 * K) {
          this.c.y = groundH(this.c.x, this.c.z) + 3.6 * K; g.audio.play('thump'); g.shake(clamp(1.6 - dp / 60, 0, 1.2)); g.fx.dust(this.c, 26); const front = _a.copy(this.c).addScaledVector(this.f, 6)
          if (!pl.dead && pl.inv <= 0 && hyp(P.x - front.x, P.z - front.z) < 10.5 && P.y < this.c.y + 8) { this.target = 'player'; if (pl.grip) g.food.release(pl.grip, pl); pl.held = 1; this.prey = 1; this.set('grab'); g.onGrabbed(); g.audio.play('hurt') }
          else { let v: Ant | null = null, bd = 12; for (const a of g.colony.ants) if (a.side === 0 && a.alive && a.st !== 'nest' && a.st !== 'latch') { const d = a.b.c.distanceTo(front); if (d < bd) { bd = d; v = a } else if (d < 19) g.colony.toss(a, a.b.c.clone().sub(this.c).setY(0).normalize().multiplyScalar(40).setY(26)) } if (v) { v.unhaul(); v.st = 'held'; this.grabbed = v; this.target = v; this.set('grab') } else this.set('recover') }
        } break
      }
      case 'grab': { hT = 3.4; rT = 0.35; const j = _a.copy(this.c).addScaledVector(this.f, 5.4 * K).addScaledVector(this.n, -2.4 * K + Math.sin(this.t * 17) * 0.3)
        if (this.target === 'player') { pl.b.c.copy(j); pl.b.vel.set(0, 0, 0); pl.b.basis(); for (let i = 0; i < pl.b.legs.length; i++) pl.b.home(i, pl.b.legs[i].foot).addScaledVector(pl.b.n, 0.6); pl.hp = Math.max(g.save.assist?1:0,pl.hp-dt*13); this.prey = Math.min(1, this.prey + dt * 0.05); if (L.length >= 4) this.prey -= dt * 0.35; g.hud.struggle(this.prey); if (pl.hp <= 0) { pl.held = 0; pl.dead = true; pl.hp = 0; g.playerDown(); this.set('recover'); g.hud.struggle(-1) } else if (this.prey <= 0) { this.release(); g.hud.struggle(-1) } }
        else if (this.grabbed) { const a = this.grabbed; a.b.c.copy(j); a.b.f.crossVectors(this.f, this.n); a.b.n.copy(this.n); a.b.basis(); a.b.curl = 0.4 + 0.3 * Math.sin(this.t * 25); for (let i = 0; i < a.b.legs.length; i++) a.b.home(i, a.b.legs[i].foot); if (this.t > 1.5) { a.b.c.y -= 1; g.colony.kill(a); this.grabbed = null; this.set('recover') } } else this.set('recover'); break }
      case 'recover': hT = 3.3; look = tgt(); if (this.t > 1.9) { this.prey = Math.random(); this.set('stalk') } break
      case 'warn': hT = 2.2 + Math.sin(this.t * 60) * 0.35; rT = 0.2; if (this.t > 1.25) { this.shook = 0; this.set('shake'); g.audio.play('shake') } break
      case 'shake': { hT = 5.2; this.f.applyAxisAngle(this.n, Math.sin(this.t * 26) * dt * 14); const hit = L; if (this.t > 0.12) for (const a of hit) { this.shook++; const v = a.b.c.clone().sub(this.c).setY(0).normalize().multiplyScalar(46 + Math.random() * 20).setY(34); g.colony.toss(a, v); g.colony.damage(a, a.soldier ? 24 : 18) } if (!pl.dead && dp < 17 && this.t > 0.12) pl.hurt(20, this.c); if (this.t > 0.6) this.set(this.shook > 2 ? 'recover' : 'tired'); break }
      case 'tired': hT = 2.4 + Math.sin(this.t * 7) * 0.3; if (this.t < dt * 1.5) g.onWarn('tired'); if (this.t > 5) { if (!pl.dead && dp < 90) this.target = 'player'; else choose(); this.set('aim'); g.audio.play('aim'); if (this.target === 'player') g.onWarn('leap') } break // 緩過氣就甩掉大家撲過來
      case 'dying': hT = 1.6; if (this.t > 1.9) { for (const a of L) { a.st = 'follow'; a.leg = -1 } for (const a of g.colony.ants) if (a.leg >= 0) { a.leg = -1; if (a.st === 'attack') a.st = 'follow' } this.active = false; this.st = 'dead'; this.item = g.food.add('spider', this.c.x, this.c.z, 'spider', undefined, new THREE.Object3D()); this.item.yaw = Math.atan2(this.f.x, this.f.z); g.onSpiderDead() } break
    }
    if (look && this.st !== 'leap') { _a.copy(look).sub(this.c); tangent(_a, this.n); const an = Math.atan2(_b.crossVectors(this.f, _a).dot(this.n), this.f.dot(_a)); this.f.applyAxisAngle(this.n, clamp(an, -dt * 4.2 * slow, dt * 4.2 * slow)) }
    this.h = lerp(this.h, hT * K * (1 - lame * 0.05), damp(9, dt)); this.raise = lerp(this.raise, rT, damp(8, dt)); this.vel.copy(this.f).multiplyScalar(sp * slow)
    if (this.st !== 'leap') { this.c.addScaledVector(this.vel, dt); const o = obst(this.c.x, this.c.y, this.c.z); if (o < 7) { const e = 1; _a.set(obst(this.c.x + e, this.c.y, this.c.z) - o, 0, obst(this.c.x, this.c.y, this.c.z + e) - o); if (_a.lengthSq() > 1e-6) this.c.addScaledVector(_a.normalize(), (7 - o) * 0.2) }
      // 不躲在大型食物後面：貼近就沿著邊緣繞出來，朝獵物那一側
      for (const it of g.food.items) if (it.def.big && it.tag !== 'spider') { _a.set(this.c.x - it.c.x, 0, this.c.z - it.c.z); const q = _a.length() || 1, m = it.def.r + 20; if (q < m) { _a.divideScalar(q); this.c.addScaledVector(_a, Math.min(1, (m - q) * 0.12)); const T = tgt() ?? P, s = Math.sign(_a.x * (T.z - it.c.z) - _a.z * (T.x - it.c.x)) || 1; if (sp >= 0) this.c.addScaledVector(_b.set(-_a.z * s, 0, _a.x * s), dt * 24 * slow) } }
      const y = groundH(this.c.x, this.c.z) + this.h; this.c.y = lerp(this.c.y, y, damp(12, dt)); _n.set(groundH(this.c.x - 6, this.c.z) - groundH(this.c.x + 6, this.c.z), 12, groundH(this.c.x, this.c.z - 6) - groundH(this.c.x, this.c.z + 6)).normalize(); this.n.lerp(_n, damp(6, dt)).normalize() }
    tangent(this.f, this.n); this.basis(); this.gait(dt); this.pose()
  }
  private gait(dt: number) {
    const v = this.vel.length(); let need = 0; if (this.st === 'leap' || this.air2) { for (let i = 0; i < this.legs.length; i++) { const l = this.legs[i]; this.home(i, _a); _a.sub(this.c).multiplyScalar(l.k === 0 ? 0.95 : 0.8).add(this.c).addScaledVector(this.f, l.k > 1 ? -5 : 3).addScaledVector(this.n, l.k === 0 ? 3 : -1); l.foot.lerp(_a, 0.35); l.sw = -1 }; return }
    for (let i = 0; i < this.legs.length; i++) { const l = this.legs[i]; if (l.sw < 0) need = Math.max(need, l.foot.distanceTo(this.home(i, _a))) }; const rate = v > 1 ? v / 9 + 0.6 : need > 2.6 ? 2.4 : 0; this.phase = (this.phase + rate * dt) % 1
    for (let i = 0; i < this.legs.length; i++) { const l = this.legs[i]; const ph = (this.phase + ((l.k + (l.sd > 0 ? 0 : 1)) % 2) * 0.5) % 1; if (l.sw < 0 && rate > 0 && ph < 0.4) { l.sw = 0; l.from.copy(l.foot); this.home(i, l.to).addScaledVector(this.vel, 0.3 / Math.max(rate, 1)); l.to.y = groundH(l.to.x, l.to.z) + 0.1 } if (l.sw >= 0) { l.sw += (Math.max(rate, 2) * dt) / 0.4; const u = Math.min(1, l.sw); l.foot.lerpVectors(l.from, l.to, u * u * (3 - 2 * u)); l.foot.y += Math.sin(u * 3.14) * (l.hp > 0 ? 2.6 * K : 0.4); if (u >= 1) l.sw = -1 } }
  }
  private pose() {
    const T = this.time; this.body(K, -this.raise * 0.32 + (this.st === 'aim' ? 0.1 : 0), (this.st === 'aim' ? 0.18 * Math.sin(T * 21) : 0.05 * Math.sin(T * 2.2)) + 0.08, 0.06 * Math.sin(T * 1.7))
    for (let i = 0; i < this.legs.length; i++) { const l = this.legs[i]; const L = LEN[l.k], hip = l.pts[0].set(2.1 * l.sd * K, -0.7 * K, HIP[l.k] * K).applyQuaternion(this.q).add(this.c), foot = l.pts[3].copy(l.foot); if (l.k === 0 && this.raise > 0.02 && this.st !== 'leap' && !this.air2) foot.lerp(_a.set(5.4 * l.sd, 3 + Math.sin(T * 9 + i) * 0.4, 9.5).multiplyScalar(K).applyQuaternion(this.q).add(this.c), this.raise); if (l.hp <= 0 && l.sw < 0) foot.y += 0.2 * Math.sin(T * 13 + i); this.solve(l, hip, foot, L, this.n); this.put(i, l, l.hp <= 0 ? 0.55 : 1) }; this.bt.flush(1)
  }
  private solve(l: Leg, hip: THREE.Vector3, foot: THREE.Vector3, L: number[], up: THREE.Vector3) {
    const d = _a.copy(hip).sub(foot); d.addScaledVector(up, -d.dot(up)).normalize(); const an = l.pts[2].copy(foot).addScaledVector(d, L[2] * 0.52).addScaledVector(up, L[2] * 0.84), v = _b.copy(an).sub(hip); let D = v.length(); const mx = (L[0] + L[1]) * 0.985; if (D > mx) { an.copy(hip).addScaledVector(v, mx / D); D = mx; v.copy(an).sub(hip) } v.divideScalar(D || 1)
    const a = clamp((L[0] ** 2 - L[1] ** 2 + D * D) / (2 * D), -L[0], L[0]), h = Math.sqrt(Math.max(0, L[0] ** 2 - a * a)); _n.copy(up).addScaledVector(d, -0.3); _n.addScaledVector(v, -_n.dot(v)).normalize(); l.pts[1].copy(hip).addScaledVector(v, a).addScaledVector(_n, h)
  }
  private th = K
  private put(i: number, l: Leg, k: number) { for (let j = 0; j < 3; j++) this.bt.set(0, 4 + j * 8 + i, bone(l.pts[j], l.pts[j + 1], this.n, (l.k === 0 ? 1.22 : 1) * this.th), k) }
  /** 死後：仰身縮腳，跟著被搬運的食物走 */
  restoreCatch(item:Item){
    this.gone();this.st='dead';this.item=item;this.show(true)
  }
  private corpse() {
    const it = this.item!; if (it.done) { this.show(false); this.item = null; return } const s = it.o.scale.x * K; this.th = s; this.c.copy(it.o.position).addScaledVector(this.n, 0); this.q.copy(it.o.quaternion).multiply(_q.setFromAxisAngle(_a.set(0, 0, 1), 2.7)); this.n.set(0, 1, 0).applyQuaternion(this.q); this.f.set(0, 0, 1).applyQuaternion(this.q); this.body(s, 0, 0.08, 0, true)
    for (let i = 0; i < this.legs.length; i++) { const l = this.legs[i]; const z = HIP[l.k]
      l.pts[0].set(2.1 * l.sd, -0.7, z); l.pts[1].set(4.6 * l.sd, -3.6, z * 1.4)
      l.pts[2].set(2.6 * l.sd, -7, z * 1.1); l.pts[3].set(0.6 * l.sd, -4.6, z * 0.8)
      for (const v of l.pts) v.multiplyScalar(s).applyQuaternion(this.q).add(this.c)
      this.put(i, l, 0.8) }; this.bt.flush(1)
  }
  clearCorpse() { this.th = K; this.gone() }
}
const _q = new THREE.Quaternion(), _g = new THREE.Matrix4(), _l = new THREE.Matrix4(), _eu = new THREE.Euler(), _s = V()
