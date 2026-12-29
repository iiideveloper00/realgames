import * as THREE from 'three'
import { Animal } from '../animal/animal'
import type { Coat } from '../animal/fur'
import { height, snowDepth, riverDist, HALF } from '../render/field'
import { Print } from '../render/trail'
import type { Stage } from '../render/stage'
import { ScentTrail, type ScentKind } from '../render/scentfx'
import { U } from '../render/shared'
import type { Sound } from '../core/audio'
import { hyp } from '../core/num'

export const clamp = THREE.MathUtils.clamp, lerp = THREE.MathUtils.lerp
export const damp = (a: number, b: number, k: number, dt: number) => a + (b - a) * (1 - Math.exp(-k * dt))
export const wrap = (a: number) => { while (a > Math.PI) a -= Math.PI * 2; while (a < -Math.PI) a += Math.PI * 2; return a }
export const dist = (a: { x: number; z: number }, b: { x: number; z: number }) => hyp(a.x - b.x, a.z - b.z)
export const rand = (a = 1, b?: number) => (b === undefined ? Math.random() * a : a + Math.random() * (b - a))
export const pick = <T>(a: readonly T[]) => a[Math.floor(Math.random() * a.length)]
export type P2 = { x: number; z: number }

/** 被踩實的雪：一公尺一格。走別人踩過的路比較省力，狼群因此會自然排成一列。 */
const PN = HALF * 2; const packed = new Uint8Array(PN * PN)
const pk = (x: number, z: number) => clamp(Math.floor(z + HALF), 0, PN - 1) * PN + clamp(Math.floor(x + HALF), 0, PN - 1)
export const packedAt = (x: number, z: number) => packed[pk(x, z)] / 255
export const clearPacked = () => packed.fill(0)
export const effDepth = (x: number, z: number) => snowDepth(x, z) * (1 - packedAt(x, z) * .72)

export type Env = { stage: Stage; sound: Sound; dt: number; t: number; iceAt: (x: number, z: number) => boolean; /** 腳下的高度：有浮冰的時候踩在冰上 */ ground: (x: number, z: number) => number; /** 這裡有沒有浮冰 */ raft: (x: number, z: number) => boolean; /** 幾秒後做一件事：跟著遊戲一起停、換場就作廢 */ after: (t: number, f: () => void) => void }
export type Kind = 'wolf' | 'pup' | 'deer' | 'stag' | 'bear' | 'hare' | 'musk'
const SPEC: Record<Kind, { acc: number; turn: number; snow: number; r: number; print: Print; pr: number; mass: number }> = {
  wolf: { acc: 9, turn: 3.6, snow: .72, r: .34, print: Print.Paw, pr: .072, mass: 1 }, pup: { acc: 7, turn: 4.4, snow: 1.0, r: .2, print: Print.Paw, pr: .042, mass: .25 },
  deer: { acc: 10, turn: 2.9, snow: 1.28, r: .45, print: Print.Hoof, pr: .062, mass: 2 }, stag: { acc: 9, turn: 2.6, snow: 1.22, r: .5, print: Print.Hoof, pr: .074, mass: 3 }, bear: { acc: 7, turn: 2.2, snow: .42, r: .75, print: Print.Bear, pr: .155, mass: 5 },
  hare: { acc: 26, turn: 10, snow: .12, r: .13, print: Print.Paw, pr: .040, mass: .12 }, musk: { acc: 5.5, turn: 1.9, snow: .55, r: .8, print: Print.Hoof, pr: .098, mass: 4.5 },
}
export class Creature {
  a: Animal; spec: (typeof SPEC)[Kind]; wantYaw = 0; wantSpeed = 0; sta = 1; warmth = 1; hp = 1; alive = true; trail: ScentTrail | null = null; stun = 0; onIce = false; fallen = 0; slow = 1; ghost = false; vx = 0; vz = 0; private air = 0; private airV = 0; private breathT = Math.random() * 2; private snowOn = 0; lunge = 0; private lungeV = 0; private lungeYaw = 0; howlT = 0; voice = 1; gone = false; shoveX = 0; shoveZ = 0; /** 正面頂著樹走不動：繞開的方向與剩餘時間 */ private jam = 0; private jamT = 0; private jamS = 1; /** 站在哪一塊浮冰上 */ floe: unknown = null; /** 河開了以後在水裡游 */ swim = false; carried = false; private dive = 0; private wet = false
  constructor(public env: Env, public kind: Kind, coat: string | Coat, scale = 1, shape?: Animal['sp']) { this.a = new Animal(env.stage.scene, kind, coat, scale, shape); this.spec = SPEC[kind]; this.a.rig.onFoot = (i, p, y, v) => this.foot(i, p, y, v) }
  get pos() { return this.a.rig.pos } get yaw() { return this.a.rig.yaw } get speed() { return this.a.rig.speed } get rig() { return this.a.rig }
  get airborne() { return this.air > 0 || this.airV > 0 }
  place(x: number, z: number, yaw: number) { this.a.rig.place(x, z, yaw, this.env.ground); this.floe = null; this.swim = false; this.dive = 0; this.wantYaw = yaw; this.wantSpeed = 0; this.air = this.airV = this.lunge = this.stun = this.fallen = 0
    this.shoveX = this.shoveZ = this.vx = this.vz = this.jam = this.jamT = this.skid = 0
    this.rig.airY = this.rig.airPitch = this.rig.want.air = 0
  }
  scent(kind: ScentKind) { this.trail = this.env.stage.scent.add(kind); return this.trail }
  face(p: P2) { this.wantYaw = Math.atan2(p.x - this.pos.x, p.z - this.pos.z) }
  screenMove = false
  go(p: P2, speed: number, stop = .6) { const d = dist(this.pos, p); if (d > .2) this.face(p); this.wantSpeed = d < stop ? 0 : Math.min(speed, .5 + (d - stop) * 1.9); return d }
  look(p: THREE.Vector3 | null, up = 0) { const r = this.a.rig; if (p) { r.look.copy(p); r.look.y += up; r.lookW = 1 } else r.lookW = 0 }
  pose(p: Partial<Record<keyof Animal['rig']['want'], number>>) { Object.assign(this.a.rig.want, { crouch: 0, sit: 0, lie: 0, howl: 0, feed: 0, side: 0, rear: 0, shake: 0, brace: 0 }, p) }
  /** 撲：沿面向躍出 */
  /** 跳在半空時修一下方向，落在會動的東西上：x、z＝落地那一刻要在哪 */
  steer(x: number, z: number) { if (this.lunge <= .02) return; const a = x - this.pos.x, b = z - this.pos.z; this.lungeYaw = Math.atan2(a, b); this.lunge = Math.max(.03, this.flight); this.lungeV = clamp(hyp(a, b) / this.lunge, 0, 12.5) }
  /** 還要多久落地 */ get flight() { return (this.airV + Math.sqrt(this.airV * this.airV + 19.6 * Math.max(0, this.air))) / 9.8 }
  leap(yaw: number, d: number) { const T = .52; this.airV = 9.8 * T / 2 * .92; this.air = .001; this.lunge = T; this.lungeV = clamp(d / T, 3, 10.5); this.lungeYaw = yaw; this.a.rig.want.air = 1; this.env.stage.puffs.burst(this.pos, 5, 1.6, .5, .5) }
  howl(sec = 3.4) { this.howlT = sec }
  /** 還要打滑幾秒 */ skid = 0
  private foot(i: number, p: THREE.Vector3, yaw: number, v: number) {
    if (this.swim) return
    const S = this.env.stage, s = this.a.rig.scale, rd = riverDist(p.x, p.z), d = snowDepth(p.x, p.z, rd), near = dist(p, S.cam.position) < 60
    if (near && rd>0 && d<=.016 && U.uSite.value.x===2)
      S.trail.stamp(p.x,p.z,yaw,this.spec.pr*s*1.24,this.spec.print,.31)
    if (rd > -.4 && d > .016) { const e = d * (1 - packedAt(p.x, p.z) * .72); S.trail.stamp(p.x, p.z, yaw + rand(-.1, .1), this.spec.pr * s * (1.05 + d * .8), this.spec.print, clamp(.22 + e * 1.6, 0, 1)); if (e > .24) S.trail.stamp(this.pos.x - Math.sin(yaw) * .2, this.pos.z - Math.cos(yaw) * .2, yaw, .17 * s * Math.sqrt(this.spec.mass) + .08, Print.Plow, clamp((e - .16) * 1.35, 0, .66), 2.4)
      const k = pk(p.x, p.z); packed[k] = Math.min(255, packed[k] + 34 * Math.min(2, this.spec.mass) + 12)
      if (near && v > 3.5 && !(i & 1)) S.puffs.emit(p.x, p.y + .05, p.z, -Math.sin(yaw) * v * .18 + rand(-.4, .4), rand(.6, 1.5), -Math.cos(yaw) * v * .18 + rand(-.4, .4), rand(.4, .8), .05, .18 + d * .6 + v * .012, .30 + d * .5, 3); if (near && v > 8.5) for (let q = 0; q < 2; q++) S.puffs.emit(p.x + rand(-.1, .1), p.y + .08, p.z + rand(-.1, .1), -Math.sin(yaw) * v * .34 + rand(-.9, .9), rand(1.3, 2.7), -Math.cos(yaw) * v * .34 + rand(-.9, .9), rand(.45, .95), .04, (.20 + d * .7) * Math.sqrt(s * Math.min(2, .4 + this.spec.mass * .6)), .42 + d * .4, 4.4) }
    if (near) this.env.sound.step(this, p, v, d <= .05 && rd > -.2 && U.uThaw.value.x > 0 ? 'grass' : rd < -.6 || d <= .016 ? 'ice' : d > .35 ? 'deep' : 'snow')
  }
  update(dt: number) {
    const r = this.a.rig, sp = this.spec, S = this.env.stage; if (this.gone) return
    const x = this.pos.x, z = this.pos.z, rd = riverDist(x, z), e = snowDepth(x, z, rd) * (1 - packedAt(x, z) * .72); const thaw = U.uThaw.value.y > .5; this.swim = thaw && rd < -.35 && !this.floe && !this.airborne && !this.carried && this.alive; this.onIce = (!thaw && rd < -.8 && this.env.iceAt(x, z)) || this.skid > 0; if (this.skid > 0) this.skid -= dt
    this.slow = clamp(1 - e * sp.snow, .34, 1); if (this.stun > 0) this.stun -= dt; if (this.fallen > 0) this.fallen -= dt
    let ws = this.wantSpeed * this.slow, wy = this.wantYaw; if (this.stun > 0 || this.fallen > 0 || !this.alive) ws = 0
    if (this.swim) ws = Math.min(ws, this.kind === 'wolf' ? 2.6 : this.kind === 'pup' ? 1.6 : 3)
    if (this.jamT > 0) { this.jamT -= dt; if (ws > .5) wy += this.jamS * 1.35 }
    if (ws > .8 && !this.ghost) wy += clamp(S.forest.avoid(x, z, Math.sin(this.screenMove ? wy : r.yaw), Math.cos(this.screenMove ? wy : r.yaw), 1.4 + r.speed * .55), -1.1, 1.1)
    const E = hyp(x, z); if (E > 374 && !this.ghost && ws > .3) { const sx = Math.sin(wy), sz = Math.cos(wy), out = (sx * x + sz * z) / E; if (out > 0) { const k = out * clamp((E - 374) / 11, 0, 1) * 1.3; wy = Math.atan2(sx - x / E * k, sz - z / E * k) } }   // 世界邊緣：自然轉向，不是撞牆
    const grip = this.skid > 0 ? .2 : this.onIce ? (this.kind === 'deer' || this.kind === 'stag' ? .22 : .5) : 1
    const dy = wrap(wy - r.yaw), tm = sp.turn * (1 - clamp(r.speed / 16, 0, .55)) * (.55 + .45 * grip); const wantRate = this.stun > 0 || this.fallen > 0 || !this.alive ? 0 : clamp(dy * 5.5, -tm, tm); r.yawRate = damp(r.yawRate, wantRate, 9, dt); if (this.airborne) r.yawRate *= .8; r.yaw = wrap(r.yaw + r.yawRate * dt)
    if (!this.screenMove && Math.abs(dy) > 1.6 && ws > 2) ws *= .45
    const ac = (ws > r.speed ? sp.acc * .8 : sp.acc * 1.25) * grip; r.speed += clamp(ws - r.speed, -ac * dt, ac * dt)
    if (this.screenMove && !ws && !this.airborne) r.speed = this.vx = this.vz = 0
    const heading = this.screenMove ? wy : r.yaw
    let mx = Math.sin(heading) * r.speed, mz = Math.cos(heading) * r.speed; if (this.lunge > 0) { this.lunge -= dt; mx = Math.sin(this.lungeYaw) * this.lungeV; mz = Math.cos(this.lungeYaw) * this.lungeV }
    if (this.onIce) { this.vx = damp(this.vx, mx, 9 * grip, dt); this.vz = damp(this.vz, mz, 9 * grip, dt); mx = this.vx; mz = this.vz; r.slip = clamp(1 - grip, 0, .7) } else { this.vx = mx; this.vz = mz; r.slip = 0 }
    const G = this.env.ground, nx = x + mx * dt, nz = z + mz * dt, gs = !mx && !mz ? 0 : (G(x + mx * .1, z + mz * .1) - G(x, z)) / Math.max(.05, hyp(mx, mz) * .1); const cl = gs > .55 ? clamp(1 - (gs - .55) * 2.4, .05, 1) : 1
    this.pos.x += (nx - x) * cl + this.shoveX * dt; this.pos.z += (nz - z) * cl + this.shoveZ * dt; this.shoveX = damp(this.shoveX, 0, 5, dt); this.shoveZ = damp(this.shoveZ, 0, 5, dt)
    const hit = !this.ghost && S.forest.collide(this.pos, sp.r * r.scale), R = hyp(this.pos.x, this.pos.z); if (R > 392) { this.pos.x *= 392 / R; this.pos.z *= 392 / R }
    if ((hit || R > 392) && !this.ghost && r.speed > .7 && hyp(this.pos.x - x, this.pos.z - z) < r.speed * dt * .3) { if ((this.jam += dt) > .3) { this.jam = 0; this.jamT = .8; this.jamS = -this.jamS } } else this.jam = Math.max(0, this.jam - dt)
    const jumping = this.airborne
    if (jumping) { this.airV -= 9.8 * dt; this.air += this.airV * dt; r.airPitch = clamp(this.airV * .10, -.42, .42); if (this.airV < -1.2) r.want.air = .25; if (this.air <= 0) { this.air = this.airV = 0; r.want.air = 0; r.airPitch = 0; r.speed = Math.max(r.speed, this.lungeV * .35); { const q = this.pos; if (thaw && riverDist(q.x, q.z) < -.35 && !this.env.raft(q.x, q.z)) { S.puffs.splash(q, 20, 4, .6); this.env.sound.at('splash', q, .8, this.kind === 'pup' ? 1.4 : 1) } else S.puffs.burst(q, 9, 2.2, .7, .6) } if (riverDist(this.pos.x, this.pos.z) > 0) S.trail.stamp(this.pos.x, this.pos.z, r.yaw, (this.kind === 'pup' ? .2 : this.kind === 'hare' ? .12 : .45) * r.scale, Print.Pit, .42 + e * .6, 1.4) } }
    this.dive = damp(this.dive, this.swim ? -.30 - G(this.pos.x, this.pos.z) - .84 * this.a.sp.height * r.scale : 0, 7, dt); if (this.swim) { r.want.air = 1; r.airPitch = .10 + Math.sin(this.env.t * 3.1) * .03 } else if (this.wet && !this.airborne) { r.want.air = 0; r.airPitch = 0 } this.wet = this.swim
    r.airY = this.alive ? this.air + this.dive : -.05 - snowDepth(this.pos.x, this.pos.z) * packedAt(this.pos.x, this.pos.z) * .42; if (!this.alive) r.lookW = 0; r.sink = damp(r.sink, clamp(e * (this.kind === 'pup' ? .35 : .55) * (rd < 0 ? 0 : 1), 0, .34 * this.a.sp.height * r.scale), 8, dt)
    // 嚎叫、呼吸白氣
    if (this.howlT > 0) { this.howlT -= dt; r.want.howl = 1 } else if (r.want.howl > 0 && this.howlT <= 0) r.want.howl = 0
    const cd = dist(this.pos, S.cam.position), eff = clamp(r.speed / 9 + (1 - this.sta) * .7, 0, 1); if ((this.breathT -= dt) < 0) { this.breathT = lerp(2.6, .55, eff) * rand(.85, 1.15) / (this.kind === 'bear' || this.kind === 'musk' ? .8 : 1); if (this.howlT > .3) this.breathT = .16; if (cd < 34 && this.alive) { const m = r.mouth, f = r.speed * .75, big = this.kind === 'bear' || this.kind === 'musk' ? 2 : this.kind === 'pup' ? .5 : this.kind === 'hare' ? .25 : 1; const n = this.howlT > 0 ? 1 : 2; for (let i = 0; i < n; i++) S.puffs.emit(m.x + rand(-.02, .02), m.y - .01, m.z + rand(-.02, .02), Math.sin(r.yaw) * (f + .7) + rand(-.1, .1), this.howlT > 0 ? 1.1 : rand(.05, .3), Math.cos(r.yaw) * (f + .7) + rand(-.1, .1), rand(1., 1.8), .035 * big, rand(.24, .40) * big, .30 + eff * .14, 0, 1) } }
    r.jaw = damp(r.jaw, eff > .55 && this.howlT <= 0 ? .32 + Math.sin(this.env.t * 14) * .08 : 0, 5, dt); r.earBack = damp(r.earBack, this.stun > 0 ? 1 : 0, 4, dt)
    this.snowOn = clamp(this.snowOn + dt * (U.uFog.value.z * .018 - r.speed * .0022 - .0008), 0, .85); this.a.fur.u.uSnow.value = this.snowOn
    if (this.trail && this.alive) S.scent.drop(this.trail, this.pos.x, this.pos.z)
    return jumping && this.air === 0 // 真正著地的這一步。
  }
  render(dt: number) { if (this.gone) { this.a.visible = false } this.a.update(dt, this.env.ground, this.env.stage.cam, this.env.stage.frustum, 42) }
  remove() { this.env.stage.scent.remove(this.trail); this.a.dispose(this.env.stage.scene); this.gone = true }
}
