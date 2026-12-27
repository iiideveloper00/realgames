// 瓢蟲：飛來吃蚜蟲。背甲咬不動；站上葉子跟著拍子踩，把葉子搖得彈起來，牠抓不住就會滑下去飛走。
import * as THREE from 'three'
import { V, clamp, damp, lerp, rng, smooth, tangent, hyp } from '../core/math'
import { groundH, settle, SOLID } from '../world/sdf'
import { pads } from '../world/pot'
import { M } from '../world/materials'
import { unpack } from '../gen/pack'
import { gen } from '../gen/gen'
import { AntBody, BODY_H } from '../ants/rig'
import { chitin } from '../ants/chitin'
import { bone } from '../ants/render'
import { Batch, send } from '../render/batch'
import { foodKit } from './foodgeo'
import type { Aphid } from './herd'
import type { Game } from './game'

type St = 'in' | 'walk' | 'eat' | 'fall' | 'back' | 'out'
const S = 2.15, N = 3, HX = 0.22, HY = 1.2, HZ = 0.72, _a = V(), _b = V(), _n = V(), _g = new THREE.Matrix4(), _l = new THREE.Matrix4(), _e = new THREE.Euler(), _q = new THREE.Quaternion(), _s = V(), R = rng(717)
class Lady { returning = false; b = new AntBody(); st: St = 'in'; t = 0; pad = 0; grip = 1; from = V(); to = V(); vel = V(); food: Aphid | null = null; ate = 0; meal = 8; open = 0; roll = 0; tilt = 0; stun = 0; turn = 1; constructor() { this.b.s = S; this.b.feel = 0 } }
export class Ladies {
  list: Lady[] = []; /** 趕走幾隻、被吃掉幾隻 */ out = 0; eaten = 0; bt: Batch; private wings!: THREE.InstancedMesh; private pts = [V(), V(), V(), V()]; private job: Promise<void> | null = null; private ready = false
  constructor(private g: Game) { this.bt = new Batch(g.engine.scene, 'lady', [1, 1, 1, 6, 6, 6], (u) => chitin(1, 11, 0.03, u), N); this.bt.n = 0; this.bt.flush() }
  want(now = false) { return (this.job ??= (async () => { await this.bt.want(now); const d = await gen.food('food:wing'); this.wings = new THREE.InstancedMesh(unpack(d.geo), M.wing, N * 2 + 4); this.wings.frustumCulled = false; this.wings.count = 1; this.wings.setMatrixAt(0, _g.identity()); this.wings.renderOrder = 6; this.wings.name = 'wings'; this.wings.visible = false; this.g.engine.scene.add(this.wings); await foodKit.adopt(this.wings, now); this.wings.count = 0; this.ready = true })()) }
  get active() { return this.list.length > 0 }
  private landed(l: Lady) { return l.st === 'walk' || l.st === 'eat' }
  on(k = -1) { let n = 0; for (const l of this.list) if (this.landed(l) && (k < 0 || l.pad === k)) n++; return n }
  first() { return this.list.find(l => this.landed(l)) ?? this.list.find(l => l.st === 'in') ?? null }
  come(pad: number) { if (this.list.length >= N) return; const l = new Lady(), h = this.g.herd; l.pad = pad; h.spot(pad, [12, 11, 4][this.list.length % 3], l.to, _n); const a = R() * 6.28; l.from.set(l.to.x + Math.cos(a) * 190, l.to.y + 150, l.to.z + Math.sin(a) * 190); l.b.c.copy(l.from); l.b.f.set(-Math.cos(a), 0, -Math.sin(a)); l.b.fly = true; l.b.snap(); this.list.push(l); this.g.audio.play('rattle', 0.6); this.g.seen('lady') }
  snap() {
    return this.list.map(l => ({
      pad: l.pad, st: l.st, t: l.t, grip: l.grip, ate: l.ate, meal: l.meal, stun: l.stun,
      c: l.b.c.toArray(), f: l.b.f.toArray(), from: l.from.toArray(), to: l.to.toArray(),
      vel: l.vel.toArray(), roll: l.roll, open: l.open,
      slot: l.food?.pad === l.pad && !l.food.gone ? l.food.slot : -1
    }))
  }
  restore(saved: (ReturnType<Ladies['snap']>[number] & { target?: number })[]) {
    for (const { c, f, from, to, slot, vel, target, ...state } of saved) {
      const l = Object.assign(new Lady(), state)
      l.b.c.fromArray(c); l.b.f.fromArray(f); l.from.fromArray(from); l.to.fromArray(to)
      if (vel) l.vel.fromArray(vel)
      l.b.fly = !this.landed(l); l.b.snap()
      const leaf = this.g.herd.list.filter(a => a.pad === l.pad)
      l.food = (slot === undefined ? leaf[target ?? -1] : leaf.find(a => a.slot === slot)) ?? null
      if (l.st === 'eat' && (!l.food || l.food.p.distanceTo(l.b.c) > 5.6 * S * .72)) this.set(l, 'walk')
      l.returning = this.landed(l) || l.st === 'in'
      this.list.push(l)
    }
  }
  clear() { this.list = []; this.out = this.eaten = 0; this.bt.n = 0; this.bt.flush(); if (this.ready) { this.wings.count = 0; this.wings.visible = false } }
  private set(l: Lady, s: St) { l.st = s; l.t = 0 }
  /** 踩在拍子上：葉子一彈，抓力掉一截 */
  jolt(pad: number, combo: number, crew: number) { let n = 0; for (const l of this.list) if (l.pad === pad && this.landed(l)) { l.grip -= 0.15 + 0.012 * Math.min(crew, 12) + 0.02 * combo; l.stun = 0.55; l.tilt = (R() < 0.5 ? -1 : 1) * 0.5; if (l.food) l.food.fear = 0.6; n++; if (l.grip <= 0) this.slip(l) } return n }
  private slip(l: Lady) { const c = pads[l.pad].c; this.set(l, 'fall'); l.b.fly = true; _a.set(l.b.c.x - c.x, 0, l.b.c.z - c.z); if (_a.lengthSq() < 4) _a.set(R() - 0.5, 0, R() - 0.5); l.vel.copy(_a.normalize()).multiplyScalar(52).setY(58); l.food = null; this.g.audio.play('flip'); this.g.shake(0.35); this.g.buzz(30) }
  /** 咬背甲：叮一聲，沒用 */
  bitten(p: THREE.Vector3) { return this.list.some((l) => (l.st === 'walk' || l.st === 'eat') && l.b.c.distanceTo(p) < 13) }
  update(dt: number) {
    if (!this.ready) return; const g = this.g, h = g.herd; let w = 0
    for (let i = this.list.length - 1; i >= 0; i--) if (this.list[i].st === 'out' && this.list[i].t > 2.6) this.list.splice(i, 1)
    this.list.forEach((l, i) => {
      // 續玩從巢口出發。抵達可合拍位置才恢復攻擊，留一拍反應時間。
      if (l.returning && this.landed(l)) {
        if (!g.pot.dance || h.under(g.player.b.c, -4) !== l.pad) { this.pose(l, i, 0); return }
        l.returning = false
        l.stun = Math.max(l.stun, g.rhythm.len)
      }
      const b = l.b; l.t += dt; l.stun = Math.max(0, l.stun - dt); l.tilt = lerp(l.tilt, 0, damp(6, dt)); let fold = 0, bend = 0
      switch (l.st) {
        case 'in': { const k = Math.min(1, l.t / 1.9), e = 1 - (1 - k) * (1 - k); _a.copy(b.c); b.c.lerpVectors(l.from, l.to, e); b.c.y = lerp(l.from.y, l.to.y + BODY_H * S * 0.72, k * k * (3 - 2 * k)); b.c.x += Math.sin(l.t * 7 + i) * 6 * (1 - k); b.n.set(0, 1, 0.0).lerp(_b.copy(b.f).multiplyScalar(-0.5), 0.3 * (1 - k)).normalize(); fold = k < 0.94 ? 1 : 0; if (k >= 1) { b.fly = false; this.settle(l, 1); b.snap(); this.set(l, 'walk'); g.audio.play('land', 0.8); h.scare(b.c, 30); g.pot.bounce(l.pad, 0.9) } break }
        case 'walk': {
          if (!l.food || l.food.gone || l.food.pad !== l.pad || l.food.ant || l.food.hero) { l.food = null; let bd = 1e9; for (const a of h.list) if (!a.gone && a.pad === l.pad && a.hop >= 1 && !a.ant && !a.hero && !this.list.some((o) => o !== l && o.food === a)) { const d = a.p.distanceTo(b.c); if (d < bd) { bd = d; l.food = a } } if (!l.food && l.t > 1.5) { this.away(l); break } }
          if (l.food && l.stun <= 0) { _a.copy(l.food.p).sub(b.c); const d = _a.length(); tangent(_a, b.n); const an = Math.atan2(_b.crossVectors(b.f, _a).dot(b.n), b.f.dot(_a)); b.f.applyAxisAngle(b.n, clamp(an, -dt * 2.4, dt * 2.4)); b.turn = clamp(an, -1, 1); const sp = Math.abs(an) > 1 ? 2 : 10.5; b.vel.lerp(_b.copy(b.f).multiplyScalar(sp), damp(6, dt)); b.c.addScaledVector(b.vel, dt); if (d < 30) l.food.fear = Math.max(l.food.fear, 0.3); if (d < 5.6 * S * 0.72) { l.meal = g.coach.knows('beat') ? 3.4 : 8; this.set(l, 'eat'); g.audio.play('snap', 0.5) } } else b.vel.multiplyScalar(1 - damp(9, dt)); this.settle(l, damp(14, dt)); break }
        case 'eat': { b.vel.multiplyScalar(1 - damp(9, dt)); bend = 0.14 * Math.sin(l.t * 9); if (l.stun > 0) l.t = Math.max(0, l.t - dt * 2); const a = l.food; if (!a || a.gone || a.pad !== l.pad || a.hero || a.ant) { l.food = null; this.set(l, 'walk'); break } a.fear = 0.5; if (l.stun <= 0 && l.t > l.meal) { h.eat(a); l.food = null; l.ate++; this.eaten++; g.audio.play('bite', 0.8); g.fx.burst(a.p, 5, 0.35, true); g.onEaten(); this.set(l, 'walk'); if (l.ate >= 4) this.away(l) } this.settle(l, damp(14, dt)); break }
        case 'fall': { l.vel.y -= 190 * dt; b.c.addScaledVector(l.vel, dt); l.roll = Math.min(Math.PI, l.roll + dt * 6.5); if (b.c.y < groundH(b.c.x, b.c.z) + 0.62 * S * 1.6 && l.vel.y < 0) { b.c.y = groundH(b.c.x, b.c.z) + 0.62 * S * 1.6; b.n.set(0, 1, 0); tangent(b.f, b.n); l.roll = Math.PI; this.set(l, 'back'); this.out++; g.audio.play('thump', 0.8); g.fx.dust(b.c, 14); g.onLadyOut() } break }
        case 'back': { if (l.t > 2.1) l.roll = lerp(l.roll, 0, damp(9, dt)); if (l.t > 2.9) { l.roll = 0; this.away(l) } break }
        case 'out': { fold = l.t > 0.35 ? 1 : 0; b.fly = l.t > 0.35; if (l.t > 0.5) { const k = l.t - 0.5; l.vel.lerp(_a.set(b.f.x * 90, 70, b.f.z * 90), damp(1.6, dt)); b.c.addScaledVector(l.vel, dt); b.c.x += Math.sin(l.t * 9) * dt * 20 * Math.min(1, k) } break }
      }
      if (l.st === 'walk' || l.st === 'eat') l.grip = Math.min(1, l.grip + dt * 0.055)
      b.basis(); if (l.st === 'walk' || l.st === 'eat' || l.st === 'in') b.gait(dt); else b.t += dt; if (l.st === 'fall' || l.st === 'out') b.legs.forEach((q, j) => { b.home(j, _a); q.foot.lerp(_a.addScaledVector(b.n, 1.4 * S), 0.4); q.swing = -1 })
      l.open = lerp(l.open, l.st === 'in' || (l.st === 'out' && l.t > 0.05) ? 1 : l.st === 'back' && l.t < 2 ? 0.12 : 0, damp(l.st === 'in' && l.t > 1.75 ? 14 : 9, dt)); this.pose(l, i, bend); if (fold) for (const m of [1, -1]) { // 薄翅：快到看不清
        const f = Math.sin(b.t * 118 + m) * 0.75; _q.setFromEuler(_e.set(0, m > 0 ? 0.28 : Math.PI - 0.28, m * f)); _l.compose(_a.set(m * HX * 1.5, HY - 0.05, HZ - 0.35), _q, _s.set(4.3, 1, m * 3.8)); this.wings.setMatrixAt(w++, _l.premultiply(_g)) }
    })
    this.bt.flush(this.list.length); this.wings.count = w; this.wings.visible = w > 0; if (w) send(this.wings.instanceMatrix, w)
  }
  private away(l: Lady) { this.set(l, 'out'); l.vel.set(0, 0, 0); l.food = null; l.b.fly = true; this.g.audio.play('escape', 0.5) }
  private settle(l: Lady, k: number) { const b = l.b; _a.copy(b.c); settle(_a, BODY_H * S * 0.72, SOLID, _n, 3, 3); b.c.lerp(_a, k); b.n.lerp(_n, k).normalize(); tangent(b.f, b.n) }
  private pose(l: Lady, i: number, bend: number) {
    const b = l.b, T = b.t, B = this.bt; _q.setFromEuler(_e.set(bend, 0, l.roll + l.tilt * Math.sin(T * 30) * 0.4)); _g.compose(b.c, b.q, _s.setScalar(S)).multiply(_l.makeRotationFromQuaternion(_q)); if (l.roll > 1.5) _g.multiply(_l.makeTranslation(0, -0.55, 0)); B.set(i, 0, _g)
    for (const m of [1, -1]) { const o = l.open; _q.setFromEuler(_e.set(-o * 0.35, m * o * 1.15, -m * o * 0.9)); _l.compose(_a.set(m * HX, HY + o * 0.1, HZ), _q, _s.setScalar(1)); B.set(i, m > 0 ? 1 : 2, _l.premultiply(_g)) }
    for (let k = 0; k < 6; k++) { b.leg(k, this.pts); if (l.roll > 0.6) { const kf = k % 3, sd = k < 3 ? 1 : -1, w = Math.sin(T * 13 + k * 1.9), z = [0.6, -0.2, -0.9][kf], P = this.pts, at = (x: number, y: number, z: number, o: THREE.Vector3) => o.set(x * sd, y, z).applyMatrix4(_g); at(0.7, -0.2, z, P[0]); at(1.25, -0.95 + w * 0.1, z * 1.3, P[1]); at(1.0 + w * 0.2, -1.7, z * 1.5 + w * 0.2, P[2]); at(0.7 + w * 0.3, -2.1, z * 1.6 + w * 0.35, P[3]) } for (let j = 0; j < 3; j++) B.set(i, 3 + j * 6 + k, bone(this.pts[j], this.pts[j + 1], b.n, S * 0.95)) }
  }
}
export { smooth, hyp }
