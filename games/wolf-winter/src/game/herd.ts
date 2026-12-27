import * as THREE from 'three'
import type { Icon } from '../ui/icons'
import { Creature, dist, wrap, clamp, rand, effDepth, type Env, type P2 } from './creature'
import { U } from '../render/shared'
import { snowDepth, deepness } from '../render/field'
import { hyp } from '../core/num'

const EYE = new THREE.Vector3()
export class Deer extends Creature {
  mode: 'graze' | 'walk' | 'watch' | 'flee' = 'graze'; atBay = false; weak = false; known = 0; private t = rand(2, 8); private tgt: P2 = { x: 0, z: 0 }; vigil = 0; kick = 0; kickCd = 2; private slipCd = 0; hits = 0; top = 12.4; private panicY = 0; down = false
  constructor(env: Env, public herd: Herd, stag: boolean, scale: number, weak: boolean) {
    super(env, stag ? 'stag' : 'deer', 'deer', scale); this.weak = weak; this.top = weak ? 9.3 : rand(12, 13); if (weak) this.rig.limp = 0; this.scent(weak ? 'weak' : 'deer'); const h = new THREE.Color('#9a7c5b').offsetHSL(rand(-.01, .01), rand(-.05, .05), rand(-.05, .04)); this.a.fur.u.uBase.value.copy(h); this.voice = scale
  }
  think(dt: number, threats: Creature[]) {
    if (!this.alive) { this.wantSpeed = 0; return } const H = this.herd, r = this.rig; this.kickCd -= dt; this.kick -= dt; this.slipCd -= dt; r.want.feed = 0; r.headLow = 0; this.look(null)
    const spd = this.speed; if (this.fallen > 0) { r.want.side = .55; return } r.want.side = 0
    this.sta = clamp(this.sta + dt * (spd > 6 ? -(this.weak ? .030 : .008) * (1 + (1 - this.slow) * 4.2) : spd > 1 && H.state === 'flee' ? -(this.weak ? .03 : .008) * (1 + (1 - this.slow) * 5) : .03), 0, 1)
    if (this.onIce && spd > 4 && this.slipCd < 0) { this.slipCd = 1.1; if (Math.random() < (this.weak ? .72 : .22)) { this.fallen = this.weak ? 2.6 : 1.5; this.sta = Math.max(0, this.sta - .34); this.env.sound.at('icecrack', this.pos, .7) } }
    let near: Creature | null = null, nd = 1e9; for (const w of threats) { const d = dist(w.pos, this.pos); if (d < nd) { nd = d; near = w } }
    if (this.atBay) { // 站定迎敵：頭跟著最近、在前方的威脅轉，會踢
      if (near) { const f = near; const da = Math.atan2(f.pos.x - this.pos.x, f.pos.z - this.pos.z); if (this.kick <= 0) this.wantYaw = this.yaw + clamp(wrap(da - this.yaw), -.55, .55) * 1; this.look(f.rig.headPos); r.headLow = this.kick > 0 ? 1 : .3
        if (this.kickCd < 0 && nd < 4.4 && Math.abs(wrap(da - this.yaw)) < .8) { this.kickCd = rand(2.4, 3.6); this.kick = .62; r.want.brace = 1 } if (this.kick > 0 && this.kick < .12) { r.want.brace = 0; this.kick = 0; r.want.rear = .55; this.env.after(.26, () => (r.want.rear = 0)); for (const w of threats) { const a = Math.atan2(w.pos.x - this.pos.x, w.pos.z - this.pos.z); if (dist(w.pos, this.pos) < 3.1 && Math.abs(wrap(a - this.yaw)) < .75 && !w.airborne) H.onKick?.(w, this) } } }
      this.wantSpeed = 0; if (nd > 26) { this.atBay = false; this.sta = .35 } return }
    if (H.state === 'flee') {
      this.mode = 'flee'; let fx = 0, fz = 0; for (const w of threats) { const dx = this.pos.x - w.pos.x, dz = this.pos.z - w.pos.z, d = hyp(dx, dz); if (d > 58) continue; const k = Math.pow(1 - d / 58, 1.5) * 2.6 / d * (w.rig.want.crouch > .5 && d > 14 ? .3 : 1); fx += dx * k; fz += dz * k }
      const c = H.center, hd = dist(c, this.pos); fx += (c.x - this.pos.x) / Math.max(6, hd) * .55 + H.vx * .75; fz += (c.z - this.pos.z) / Math.max(6, hd) * .55 + H.vz * .75; for (const o of H.members) if (o !== this && o.alive) { const d = dist(o.pos, this.pos); if (d < 3 && d > .01) { fx += (this.pos.x - o.pos.x) / d * .8; fz += (this.pos.z - o.pos.z) / d * .8 } }
      const R = dist(this.pos, H.home); if (R > H.range) { fx += (H.home.x - this.pos.x) / R * (R / H.range - .8) * 2.6; fz += (H.home.z - this.pos.z) / R * (R / H.range - .8) * 2.6 }
      this.panicY = Math.atan2(fx, fz); const y0 = this.panicY; let best = y0, bs = -9; for (let i = -2; i <= 2; i++) { const a = y0 + i * .42, qx = this.pos.x + Math.sin(a) * 9, qz = this.pos.z + Math.cos(a) * 9; const s = -Math.abs(i) * .22 - deepness(qx, qz) * (nd < 13 ? .35 : 1.4) - (snowDepth(qx, qz) < .03 ? (nd < 14 ? .1 : .6) : 0); if (s > bs) { bs = s; best = a } } this.wantYaw = best
      this.wantSpeed = this.top * (this.weak ? .55 + .45 * Math.min(1, this.sta * 2.2) : 1) * (nd > 45 ? .6 : 1); if (this.sta <= .02 && nd < 16) { this.atBay = true; this.wantSpeed = 0; H.onBay?.(this) } return }
    // 平時：吃、走幾步、抬頭看
    const al = H.alert; if (al > .38) { this.mode = 'watch'; this.wantSpeed = 0; if (H.source) { this.face(H.source); this.look(EYE.set(H.source.x, this.pos.y + 1, H.source.z)) } this.vigil = 1; return }
    this.vigil = Math.max(0, this.vigil - dt * .4); if ((this.t -= dt) < 0) { this.t = rand(4, 11); const q = Math.random(); this.mode = q < .55 ? 'graze' : q < .85 ? 'walk' : 'watch'; const a = rand(6.28), R = rand(5, H.spread) * (this.weak ? 1.35 : 1); this.tgt = { x: H.graze.x + Math.sin(a) * R, z: H.graze.z + Math.cos(a) * R } }
    if (this.mode === 'walk') { if (this.go(this.tgt, this.weak ? .8 : 1.15, 1.5) < 2) this.mode = 'graze' } else { this.wantSpeed = 0; r.want.feed = this.mode === 'graze' ? 1 : 0; if (this.mode === 'watch') this.vigil = .6 }
  }
}
/** 鹿群：視覺（前方視野）、嗅覺（順風）、聽覺（奔跑）共同累積警戒 */
export class Herd {
  members: Deer[] = []; state: 'calm' | 'flee' = 'calm'; alert = 0; center = new THREE.Vector3(); vx = 0; vz = 0; source: P2 | null = null; active = true; spread = 17; range = 120; calmT = 0; graze: P2; onKick: ((w: Creature, d: Deer) => void) | null = null; onBay: ((d: Deer) => void) | null = null; onFlee: (() => void) | null = null; reason: Icon = 'eye'
  constructor(private env: Env, public home: P2, n: number, stags = 1) { this.graze = { ...home }; for (let i = 0; i < n; i++) { const weak = i === 0, stag = !weak && i <= stags; const d = new Deer(env, this, stag, weak ? .95 : stag ? 1.08 : i === n - 1 ? .74 : rand(.9, 1), weak); const a = i / n * 6.28 + rand(.6), R = weak ? 15 : rand(3, 12); d.place(home.x + Math.sin(a) * R, home.z + Math.cos(a) * R, rand(6.28)); this.members.push(d) } this.recenter() }
  get alive() { return this.members.filter((d) => d.alive) }
  private recenter() { let n = 0; this.center.set(0, 0, 0); this.vx = this.vz = 0; for (const d of this.members) if (d.alive && !d.atBay) { const w = d.weak ? .3 : 1; this.center.x += d.pos.x * w; this.center.z += d.pos.z * w; this.vx += Math.sin(d.yaw) * d.speed * w; this.vz += Math.cos(d.yaw) * d.speed * w; n += w } if (n) { this.center.multiplyScalar(1 / n); const v = hyp(this.vx, this.vz) || 1; this.vx /= v; this.vz /= v; } this.center.y = this.members[0]?.pos.y || 0 }
  /** 單隻狼造成的察覺速度 */
  private near: { w: Creature; stealth: number }[] = []; private foes: Creature[] = []; private why: Icon = 'eye'
  sense(w: Creature, stealth: number): number {
    let see = 0; const wd = U.uWind.value, wl = hyp(wd.x, wd.z); for (const d of this.members) { if (!d.alive) continue; const dx = w.pos.x - d.pos.x, dz = w.pos.z - d.pos.z, D = hyp(dx, dz); if (D > 75) continue; const f = Math.cos(wrap(Math.atan2(dx, dz) - d.yaw)); const head = d.mode === 'graze' ? .35 : 1; see = Math.max(see, Math.pow(1 - D / 75, 1.35) * clamp(.35 + f, .05, 1.2) * head * (1 - stealth * .78) * (.25 + Math.min(1, w.speed / 4))) }
    const cx = this.center.x - w.pos.x, cz = this.center.z - w.pos.z, D = hyp(cx, cz); const dw = wl > .2 ? (cx * wd.x + cz * wd.z) / (D * wl) : 0; const smell = D < 95 ? clamp((dw - .45) * 2, 0, 1) * (1 - D / 95) * .9 * Math.min(1, wl / 2) : 0; const hear = w.speed > 4.5 ? Math.max(0, 1 - D / 58) * .7 : 0
    const m = Math.max(see, smell, hear); this.why = m === smell && m > .02 ? 'gust' : m === hear && m > .02 ? 'ear' : 'eye'; return m
  }
  update(dt: number, wolves: { w: Creature; stealth: number }[]) {
    this.recenter(); if (!this.active) { for (const d of this.members) d.think(dt, []); return } let best = 0; const near = this.near; near.length = 0; for (const q of wolves) if (dist(q.w.pos, this.center) < 130) near.push(q)
    for (const q of near) { const m = this.sense(q.w, q.stealth); if (m > best) { best = m; const o = this.source || (this.source = { x: 0, z: 0 }); o.x = q.w.pos.x; o.z = q.w.pos.z; this.reason = this.why } }
    if (this.state === 'calm') { this.alert = clamp(this.alert + (best > .05 ? best * .62 : -.10) * dt, 0, 1); let close = 99; for (const q of near) for (const d of this.members) if (d.alive) { const m = dist(d.pos, q.w.pos); if (m < close) close = m } if (this.alert >= 1 || close < 7) { this.state = 'flee'; this.alert = 1; this.calmT = 0; this.onFlee?.() } }
    else { let cl = 200; for (const q of near) { const m = dist(q.w.pos, this.center); if (m < cl) cl = m } const any = this.members.some((d) => d.atBay); this.calmT = cl > 62 && !any ? this.calmT + dt : 0; if (this.calmT > 6) { this.state = 'calm'; this.alert = .36; this.graze = { x: this.center.x, z: this.center.z } } }
    const T = this.foes; T.length = near.length; for (let i = 0; i < near.length; i++) T[i] = near[i].w; for (const d of this.members) d.think(dt, T)
  }
  remove() { for (const d of this.members) d.remove(); this.members = [] }
}
void effDepth
