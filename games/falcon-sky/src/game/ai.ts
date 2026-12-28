import * as THREE from 'three'
import { clamp, damp, lerp, noise2, rng, smooth, wrapPi, hyp } from '../core/math'
import { forestAt, heightAt, normalAt, surfaceAt, world } from '../world/terrain'
import { windAt } from '../world/wind'
import type { Falcon } from './flight'

const V3 = THREE.Vector3, a = new V3(), b = new V3(), c = new V3()
/** 簡單的鳥類轉向：限制轉彎率與加速度，回傳側傾角 */
export function steer(p: THREE.Vector3, v: THREE.Vector3, to: THREE.Vector3, sp: number, turn: number, acc: number, dt: number) {
  const s = Math.max(v.length(), 1), d = a.copy(to).sub(p).normalize()
  const h = Math.atan2(v.x, v.z), e = Math.asin(clamp(v.y / s, -1, 1)), dh = clamp(wrapPi(Math.atan2(d.x, d.z) - h) * 2.5, -turn, turn), de = clamp((Math.asin(clamp(d.y, -1, 1)) - e) * 2.5, -turn, turn)
  const nh = h + dh * dt, ne = clamp(e + de * dt, -1.35, 1.2), ns = s + clamp((sp - s) * 1.5, -acc, acc) * dt
  v.set(Math.sin(nh) * Math.cos(ne), Math.sin(ne), Math.cos(nh) * Math.cos(ne)).multiplyScalar(ns); p.addScaledVector(v, dt)
  return clamp(-Math.atan(dh * ns / 9.8), -1.3, 1.3)
}

export type PigeonState = 'flock' | 'stray' | 'flee' | 'driven' | 'run' | 'fall' | 'down' | 'held' | 'gone'
export interface Pigeon { id: number; k: Kind; p: THREE.Vector3; v: THREE.Vector3; slot: THREE.Vector3; r: number[]; st: PigeonState; phase: number; bank: number; limp: number; alert: number; jink: number; jv: number; cool: number; t: number; hide: boolean; spin: number }
export type Kind = 'pigeon' | 'duck' | 'snipe' | 'starling'
/** 每種獵物怎麼飛、怎麼逃、要多快才撞得下來 */
export interface Quarry { id: Kind; name: string; who: string; n: number; stray: number; cruise: number; flee: number; up: number; need: number; wary: number; loose: number; beat: number; hit: number; tip: string; route: number[][] }
const RIVER = [[-1500, 330], [-1210, 450], [-1022, 518], [-830, 658], [-638, 762], [-446, 810], [-254, 882], [-62, 846], [130, 826], [322, 742], [514, 622], [322, 742], [130, 826], [-62, 846], [-254, 882], [-446, 810], [-638, 762], [-830, 658], [-1022, 518], [-1210, 450], [-1500, 330], [-1760, 420]]
export const QUARRY: Record<Kind, Quarry> = {
  // 崖邊夜棲處 ↔ 河谷草地的日常路線
  pigeon: { id: 'pigeon', name: '鴿群', who: '鴿子', n: 26, stray: 3, cruise: 10.5, flee: 19, up: 62, need: 27, wary: 1, loose: 7, beat: 22, hit: 1.7, tip: '瞄準前方的圓圈', route: [[-1130, 700], [-760, 640], [-380, 760], [-90, 520], [-300, 180], [-640, 60], [-900, -260], [-1330, -420], [-1520, 40], [-1430, 430]] },
  duck: { id: 'duck', name: '綠頭鴨', who: '鴨子', n: 11, stray: 2, cruise: 15.5, flee: 25, up: 44, need: 39, wary: .72, loose: 1.6, beat: 36, hit: 1.9, tip: '鴨子很重，時速要過 140', route: RIVER },
  snipe: { id: 'snipe', name: '田鷸', who: '田鷸', n: 7, stray: 2, cruise: 12, flee: 21, up: 40, need: 27, wary: 1.25, loose: 8, beat: 44, hit: 1.6, tip: '等牠急轉完，再補最後一下', route: [[-1010, 700], [-760, 800], [-470, 900], [-180, 960], [90, 900], [250, 800], [20, 760], [-250, 800], [-520, 720], [-800, 610]] },
  starling: { id: 'starling', name: '椋鳥', who: '椋鳥', n: 4, stray: 4, cruise: 15, flee: 15.5, up: 90, need: 17, wary: .8, loose: 3, beat: 50, hit: 1.6, tip: '趁牠還沒飛回鳥群', route: [[0, 0]] },
}
const nrm = new V3()
/** 被擊落的獵物：下墜、落地，落在陡坡就一路滾到平緩處，不會卡在崖壁上撿不到 */
export function tumble(q: Pigeon, dt: number, t: number, emit: (e: string, d?: any) => void) {
  if (q.st === 'fall') {
    q.v.y -= 9.8 * dt; const s = q.v.length(); q.v.multiplyScalar(Math.exp(-s * .12 * dt)); q.p.addScaledVector(q.v, dt); q.limp = damp(q.limp, 1, 7, dt); q.spin += dt * 5.5; q.phase += dt * .7
    const h = surfaceAt(q.p.x, q.p.z); if (q.p.y < h + .12) { q.p.y = h + .12; q.v.set(0, 0, 0); q.st = 'down'; q.t = 0; emit('landed', q) }
  } else if (q.st === 'down') {
    if (heightAt(q.p.x, q.p.z) < 0) { q.v.set(0, 0, 0); q.p.y = .1 + Math.sin(t * 1.4) * .15; q.p.x += .4 * dt }
    else { normalAt(q.p.x, q.p.z, 3, nrm); const h = hyp(nrm.x, nrm.z), w = nrm.y < .89 ? Math.min(q.t * 4, 7) : 0
      if (w > .1) { q.v.set(nrm.x / h * w, 0, nrm.z / h * w); q.p.addScaledVector(q.v, dt); q.p.y = surfaceAt(q.p.x, q.p.z) + .12; q.spin += dt * w } else q.v.set(0, 0, 0) }
    if (q.t > 110) { q.st = 'gone'; q.hide = true; q.t = 0; emit('lost', q) }
  }
}
export class Flock {
  birds: Pigeon[] = []; c = new V3(); cv = new V3(1, 0, 0); wp = 0; active = false; private alone = 0; k: Quarry = QUARRY.pigeon; stay: THREE.Vector3 | null = null; private sa = 0; private r = rng(31)
  constructor(n = 26) { for (let i = 0; i < n; i++) { const r = [this.r() - .5, this.r() - .5, this.r() - .5]; this.birds.push({ id: i, k: 'pigeon', p: new V3(), v: new V3(), slot: new V3(), r, st: 'gone', phase: this.r() * 6, bank: 0, limp: 0, alert: 0, jink: 0, jv: 0, cool: 0, t: 0, hide: true, spin: 0 }) } }
  alt(x: number, z: number) { return Math.max(surfaceAt(x, z), surfaceAt(x + 90, z), surfaceAt(x - 90, z), surfaceAt(x, z + 90), surfaceAt(x, z - 90)) + this.k.up }
  /** 讓鴿群留在附近兜圈子（合作狩獵時不會越飛越遠） */
  loiter() { this.stay ??= this.c.clone().addScaledVector(this.cv, 9) }
  off() { this.active = false; this.stay = null; for (const q of this.birds) { q.hide = true; q.st = 'gone' } }
  spawn(i: number, kind: Kind = 'pigeon') {
    const k = this.k = QUARRY[kind], R = k.route, n0 = this.wp = ((i % R.length) + R.length) % R.length, [x, z] = R[n0], n = R[(n0 + 1) % R.length]; this.c.set(x, this.alt(x, z), z); this.cv.set(n[0] - x, 0, n[1] - z).normalize().multiplyScalar(k.cruise); this.active = true; this.stay = null
    this.heading()
    for (const q of this.birds) {
      const m = q.id - k.stray, s = m & 1 ? 1 : -1, w = (m + 1) >> 1; q.k = kind
      if (kind === 'duck') q.slot.set(s * w * 2.3, q.r[1] * 1.4, -w * 2.0 + q.r[2]); else q.slot.set(q.r[0] * 22, q.r[1] * 8, q.r[2] * 17)   // 鴨子排成人字，其他鬆散成群
      q.st = q.id < k.stray ? 'stray' : 'flock'; q.p.copy(this.c).add(this.slotOf(q, 0)); q.v.copy(this.cv); q.alert = q.limp = q.cool = q.jink = 0; q.t = 0; q.hide = q.id >= k.n; if (q.hide) q.st = 'gone'
    }
  }
  /** 椋鳥：鳥群被衝散時，讓幾隻落單的飛出來 */
  burst(c: THREE.Vector3, dir: THREE.Vector3) {
    this.k = QUARRY.starling; this.active = true; this.c.copy(c); this.cv.copy(dir)
    for (const q of this.birds) { q.hide = q.id >= 4; q.k = 'starling'; q.alert = q.limp = q.jink = 0; q.cool = 1; q.t = 0; q.st = q.hide ? 'gone' : 'flee'; if (q.hide) continue; q.p.copy(c).addScaledVector(dir, 26 + q.id * 10).add(a.set((q.id - 1.5) * 11, -20 - q.id * 5, q.r[0] * 18)); q.v.copy(dir).multiplyScalar(15).setY(-5) }
  }
  /** 伴侶從下方驅趕：最近的兩隻往上、往空曠處飛 */
  drive(from: THREE.Vector3) { const L = this.birds.filter(q => !q.hide && (q.st === 'flock' || q.st === 'stray')).sort((x, y) => x.p.distanceToSquared(from) - y.p.distanceToSquared(from)).slice(0, 2); for (const q of L) { q.st = 'driven'; q.t = 0; q.alert = 0 } return L }
  private cos = 1; private sin = 0
  private heading() { const h = Math.atan2(this.cv.x, this.cv.z); this.cos = Math.cos(h); this.sin = Math.sin(h) }
  private slotOf(q: Pigeon, t: number) {
    const s = q.slot, L = this.k.loose, x = s.x + noise2(t * .35 + q.id * 7, 1) * L, y = s.y + noise2(t * .4 + q.id * 3, 9) * L * .43, z = s.z + noise2(t * .3 + q.id * 5, 5) * L
    const o = q.id % 3, lag = q.st === 'stray' ? -34 - o * 17 : 0, side = q.st === 'stray' ? (o - 1) * 16 : 0
    return b.set(this.cos * (x + side) + this.sin * (z + lag), y - (lag ? 5 : 0), -this.sin * (x + side) + this.cos * (z + lag))
  }
  step(dt: number, t: number, f: Falcon, lock: Pigeon | null, ttc: number, easy: number, emit: (e: string, d?: any) => void) {
    if (!this.active) return
    const k = this.k, free = k.id !== 'starling'
    if (free) {
      let [wx, wz] = k.route[this.wp]; if (this.stay) { this.sa += dt * .085; wx = this.stay.x + Math.cos(this.sa) * 150; wz = this.stay.z + Math.sin(this.sa) * 150 }
      // 整群遇襲會抱團側閃
      const near = this.c.distanceTo(f.pos), scare = f.tuck > .5 && near < 130 ? 1 : 0
      a.set(wx, this.alt(wx, wz), wz); c.copy(a)
      if (scare) { c.copy(this.c).sub(f.pos).setY(0).normalize().multiplyScalar(80).add(this.c); c.y = this.c.y - 12 }
      c.y = lerp(c.y, this.alt(this.c.x + this.cv.x * 4, this.c.z + this.cv.z * 4), .8)
      steer(this.c, this.cv, c, scare ? k.flee : k.cruise, scare ? .9 : .4, 5, dt)
      const fl = surfaceAt(this.c.x, this.c.z) + 24; if (this.c.y < fl) this.c.y = damp(this.c.y, fl, 3, dt)
      if (!this.stay && hyp(this.c.x - wx, this.c.z - wz) < 130) this.wp = (this.wp + 1) % k.route.length
    }
    if (free) this.heading()
    // 落單的都躲起來了：過幾秒就有一隻自然落後，玩家不會在天上空等
    if (free) { this.alone = this.birds.some(q => !q.hide && (q.st === 'stray' || q.st === 'flee' || q.st === 'driven')) ? 0 : this.alone + dt; if (this.alone > 5) { this.alone = 0; const g = this.birds.filter(q => !q.hide && q.st === 'flock'), q = g[g.length - 1]; if (q) { q.st = 'stray'; q.alert = 0 } } }
    for (const q of this.birds) {
      if (q.id >= k.n && q.st === 'gone') continue
      q.t += dt
      switch (q.st) {
        case 'flock': case 'stray': {
          const s = b.copy(this.slotOf(q, t)).add(this.c), d = s.distanceTo(q.p), ahead = s.addScaledVector(this.cv, 1.2)
          q.bank = damp(q.bank, steer(q.p, q.v, ahead, k.cruise + clamp(d * .28, 0, 9), 1.7, 9, dt), 6, dt); q.phase += dt * (k.beat + clamp(d, 0, 8)) / 6.283
          // 發現獵隼：從背後高處、快速接近時反應最慢
          if (q === lock) {
            const r2 = a.copy(f.pos).sub(q.p), dist = r2.length(); r2.divideScalar(dist)
            const seen = clamp(1.25 - r2.y * 1.0 - (r2.dot(b.copy(q.v).normalize()) < 0 ? .35 : -.2), .15, 1.3)
            if (dist < 190) q.alert += dt * seen * k.wary * smooth(190, 40, dist) * (f.speed > 26 ? 1 : .5) * (1.25 - easy)
            if (q.alert > .55) { q.st = 'flee'; q.t = 0; q.cool = .25; emit('alert', q) }
          }
          break
        }
        case 'driven': {   // 被伴侶趕上來的：迎著風往高處飛，九秒內沒出手就回群
          c.copy(q.p).addScaledVector(q.v, 3).setY(q.p.y + 16); q.bank = damp(q.bank, steer(q.p, q.v, c, 12, .7, 8, dt), 6, dt); q.phase += dt * 30 / 6.283
          if (q.t > 13) { q.st = q.id < k.stray ? 'stray' : 'flock' } break
        }
        case 'flee': {
          const dF = a.copy(q.p).sub(f.pos), dist = dF.length(); dF.setY(0).normalize()
          const goal = c.copy(q.p).addScaledVector(dF, 90)
          if (k.id === 'duck') {                       // 鴨子只想回到水面
            let bd = 1e9; for (const p of world.river) { const d = hyp(p[0] - q.p.x - dF.x * 60, p[1] - q.p.z - dF.z * 60); if (d < bd) { bd = d; goal.set(p[0], 0, p[1]) } } if (q.p.x < -1250) goal.set(q.p.x + dF.x * 80 - 30, 0, q.p.z + dF.z * 80); goal.y = surfaceAt(goal.x, goal.z) + 1
          } else if (k.id === 'starling') { if (q.t < 14) { goal.copy(q.p).addScaledVector(dF, 60); goal.x += (q.id - 1.5) * 26; goal.y = Math.max(surfaceAt(q.p.x, q.p.z) + 22, q.p.y - 24) } else goal.copy(this.c) }   // 落單的先往低處逃，過一陣子才飛回大群
          else {                                       // 往低處、樹林或崖腳逃
            let best = -1; for (let h8 = 0; h8 < 8; h8++) { const h = h8 / 8 * 6.283, x = q.p.x + Math.sin(h) * 130, z = q.p.z + Math.cos(h) * 130, s = forestAt(x, z) + .5 * (Math.sin(h) * dF.x + Math.cos(h) * dF.z); if (s > best) { best = s; goal.set(x, 0, z) } }
            goal.y = surfaceAt(goal.x, goal.z) + (k.id === 'snipe' ? 30 : lerp(26, 9, forestAt(goal.x, goal.z)))
          }
          q.cool -= dt; q.jink = Math.max(0, q.jink - dt)
          if (k.id === 'snipe') { if (q.cool <= 0 && dist < 150) { q.jink = .30; q.jv = q.jv > 0 ? -1 : 1; q.cool = .95 + easy * .5; if (dist < 60) emit('jink', q) } }   // 田鷸：左、右、左、右，節奏固定
          else if (q.cool <= 0 && ((ttc < .62 && ttc > 0) || dist < 16) && lock === q) { q.jink = .34; q.jv = this.r() < .5 ? -1 : 1; q.cool = 1.0 + easy * 1.4 + this.r() * .5; if (this.r() < easy * .55) q.jink = .12; emit('jink', q) }
          const bk = steer(q.p, q.v, goal, k.flee * (1 - .3 * clamp((easy - .85) / .35)), q.jink > 0 ? .4 : 1.5, 12, dt)
          if (q.jink > 0) { const s = q.v.length(); b.set(-q.v.z, 0, q.v.x).normalize().multiplyScalar(q.jv * 26 * dt); q.v.add(b).setLength(s); q.v.y -= 5 * dt }
          q.bank = damp(q.bank, q.jink > 0 ? q.jv * 1.35 : bk, 9, dt); q.phase += dt * (k.beat + 12) / 6.283
          if (k.id === 'duck' ? q.p.y < surfaceAt(q.p.x, q.p.z) + 5.5 && (hyp(goal.x - q.p.x, goal.z - q.p.z) < 40 || q.p.x < -1250 && q.t > 5) : k.id === 'starling' ? q.t > 14 && q.p.distanceTo(this.c) < 20 : forestAt(q.p.x, q.p.z) > .5 && q.p.y < heightAt(q.p.x, q.p.z) + 12) { q.st = 'gone'; q.hide = true; q.t = 0; emit('sheltered', q) }
          else if (free && (dist > 260 && q.t > 5 || q.t > 22)) { q.st = q.id < k.stray ? 'stray' : 'flock'; q.alert = 0 }
          break
        }
        case 'fall': case 'down': tumble(q, dt, t, emit); break
        case 'gone': if (free && q.t > 14 && this.c.distanceTo(f.pos) > 90) { q.st = q.id < k.stray ? 'stray' : 'flock'; q.hide = false; q.limp = 0; q.alert = 0; q.p.copy(this.c).add(this.slotOf(q, t)).addScaledVector(this.cv, -5); q.v.copy(this.cv); q.p.y = Math.max(q.p.y, surfaceAt(q.p.x, q.p.z) + 20) } break
      }
      if (q.st === 'flock' || q.st === 'stray' || q.st === 'flee' || q.st === 'driven') { const h = surfaceAt(q.p.x, q.p.z) + 4; if (q.p.y < h) { q.p.y = h; q.v.y = Math.max(q.v.y, 2) } }
    }
  }
}

/** 守巢時金鵰保持在你前方多遠：太遠就只剩幾個像素 */ const LEAD = 130
export type EagleMode = 'off' | 'patrol' | 'steal' | 'leave' | 'raid' | 'rage' | 'stunned'
export class Eagle {
  /** 重試時俯衝命中的判定再放寬一點（公尺） */ ease = 0; soft = 0
  p = new V3(); v = new V3(0, 0, 14); bank = 0; phase = 0; flap = 0; mode: EagleMode = 'off'; hp = 3; t = 0; cool = 0; ang = 0; tuck = 0; talons = 0; diving = false; near = 0; private to = new V3(); private lvl = 0; private brave = 0
  spawn(mode: EagleMode, p: THREE.Vector3) { this.mode = mode; this.p.copy(p); this.v.set(0, 0, 14); this.t = 0; this.cool = 2; this.diving = false; this.near = 0; this.lvl = p.y }
  /** 回傳巢穴受到的威脅增量 */
  step(dt: number, t: number, f: Falcon, home: THREE.Vector3, emit: (e: string, d?: any) => void, canHit = true) {
    if (this.mode === 'off') return 0
    this.t += dt; this.cool = Math.max(0, this.cool - dt); let sp = 15, turn = .8, danger = 0, flap = 0
    const d = this.p.distanceTo(f.pos), to = this.to
    switch (this.mode) {
      case 'patrol': this.ang += dt * .16; to.set(home.x + 700 + Math.cos(this.ang) * 260, 0, home.z + 350 + Math.sin(this.ang) * 260); to.y = surfaceAt(to.x, to.z) + 210; break
      case 'steal': {
        const tt = clamp(d / 34, 0, 2.2); to.copy(f.pos).addScaledVector(f.vel, tt * .8); sp = d > 200 ? 30 : lerp(19, 27.5, smooth(20, 170, d)); turn = 1.25; flap = 1
        if (this.p.y > f.pos.y + 25) sp += 5
        if (this.t > 26 || !f.carry && this.t > 3) this.mode = 'leave', this.t = 0
        break
      }
      case 'leave': to.copy(this.p).sub(home).setY(0).normalize().multiplyScalar(400).add(this.p); to.y = surfaceAt(to.x, to.z) + 260; sp = 20; flap = .7; if (this.t > 20) this.mode = 'off'; break
      case 'raid': {
        // 在巢崖外側和你對峙：總是繞到你前方、比你低一點的地方，隔一陣子撲向岩架
        this.ang += dt * .55
        if (this.diving) { to.copy(home).add(b.set(-3, 2, 0)); sp = 20; turn = 1.7; if (this.p.distanceTo(home) < 24) { danger = 1; this.talons = 1; sp = 7; this.near += dt } if (this.t > 13 || this.near > 5.5) { this.diving = false; this.t = 0; this.near = 0 } }
        else {
          const l = hyp(f.vel.x, f.vel.z) || 1, hx = f.vel.x / l, hz = f.vel.z / l, w = Math.sin(this.ang) * 45, hd = hyp(this.p.x - f.pos.x, this.p.z - f.pos.z); to.set(f.pos.x + hx * LEAD + hz * w, 0, f.pos.z + hz * LEAD - hx * w)
          const cx = home.x - 110, ox = to.x - cx, oz = to.z - home.z, o = hyp(ox, oz), R = 210; if (o > R) { to.x = cx + ox / o * R; to.z = home.z + oz / o * R }
          if (f.tuck < .3 && f.vel.y > -12) this.lvl = clamp(f.pos.y - 42, home.y + 4, home.y + 78); else if (this.brave > .7) to.copy(f.pos); this.brave = f.tuck > .3 ? this.brave + dt : 0; to.y = this.lvl + Math.sin(t * .4) * 4; sp = f.tuck > .3 ? 11.5 : lerp(25, 13, smooth(LEAD * .53, LEAD, hd)); /* 你衝下來，牠就轉身迎戰 */ turn = 1; flap = .35; if (this.t > 20) { this.diving = true; this.t = 0; emit('eagleDive') } }
        break
      }
      case 'rage': to.copy(f.pos).addScaledVector(f.vel, clamp(d / 40, 0, 1.4)); sp = 25; turn = 1.35; flap = 1; if (this.t > 7) { this.mode = 'raid'; this.t = 0; this.diving = false } break
      case 'stunned': this.v.y -= 7 * dt; this.p.addScaledVector(this.v, dt); this.bank += dt * 5; this.v.multiplyScalar(Math.exp(-.3 * dt)); if (this.t > 1.5) { this.bank = 0; this.mode = this.hp > 0 ? 'rage' : 'leave'; this.t = 0; this.v.y = 2 } break
    }
    if (this.mode !== 'stunned') {
      const h = surfaceAt(to.x, to.z) + 8; if (to.y < h) to.y = h
      this.bank = damp(this.bank, steer(this.p, this.v, to, sp, turn, 9, dt), 5, dt)
      const g = surfaceAt(this.p.x, this.p.z) + 5; if (this.p.y < g) { this.p.y = g; this.v.y = Math.max(this.v.y, 3) }
    }
    const face = a.copy(f.pos).sub(this.p).normalize().dot(b.copy(this.v).normalize())
    this.talons = damp(this.talons, d < 26 && face > .3 || this.diving && danger ? 1 : 0, 4, dt); this.flap = damp(this.flap, flap, 3, dt); this.phase += dt * lerp(4, 15, this.flap); this.tuck = damp(this.tuck, this.v.y < -9 ? .55 : 0, 3, dt)
    // 接觸：隼高速俯衝命中 → 金鵰受創；否則被抓傷
    if (d < (f.speed > 30 - 8 * this.soft && f.pos.y > this.p.y ? 4.6 + this.ease : 2.9) && this.cool <= 0 && this.mode !== 'leave' && this.mode !== 'stunned' && f.invuln <= 0) {
      const close = a.copy(f.vel).sub(this.v).length(), above = f.pos.y > this.p.y - .5 || f.vel.y < -8
      if (canHit && f.speed > 30 - 8 * this.soft && close > 20 - 7 * this.soft && above) { this.hp--; this.mode = 'stunned'; this.t = 0; this.cool = 3; f.invuln = 1.5; this.v.addScaledVector(f.vel, .22); emit('eagleHit', this.hp) }
      else if (this.mode !== 'patrol') { this.cool = 5; f.invuln = 1.5; f.stamina = Math.max(0, f.stamina - .26); f.air.multiplyScalar(.6); emit('eagleGrab'); if (this.mode === 'steal') { this.mode = 'leave'; this.t = 0 } }
    }
    return danger * dt
  }
}

export interface Crow { p: THREE.Vector3; v: THREE.Vector3; bank: number; phase: number; o: number; cool: number }
export class Crows {
  birds: Crow[] = []; mode: 'off' | 'roost' | 'mob' | 'leave' = 'off'; t = 0; home = new V3()
  constructor(n = 7) { for (let i = 0; i < n; i++) this.birds.push({ p: new V3(), v: new V3(0, 0, 9), bank: 0, phase: i, o: i, cool: i * .5 }) }
  place(x: number, z: number) { this.mode = 'roost'; this.t = 0; this.home.set(x, surfaceAt(x, z) + 34, z); for (const q of this.birds) { q.p.copy(this.home).add(a.set(Math.cos(q.o) * 14, q.o, Math.sin(q.o) * 14)); q.v.set(Math.sin(q.o) * 8, 0, Math.cos(q.o) * 8) } }
  step(dt: number, t: number, f: Falcon, emit: (e: string, d?: any) => void) {
    if (this.mode === 'off') return
    this.t += dt; const d = this.home.distanceTo(f.pos)
    if (this.mode === 'roost' && d < 230 && !f.perched && this.t > 6) { this.mode = 'mob'; this.t = 0; emit('crows') }
    if (this.mode === 'mob' && (this.t > 24 || f.speed > 30 && this.birds.every(q => q.p.distanceTo(f.pos) > 30) || f.perched)) { this.mode = 'leave'; this.t = 0; emit('crowsGone') }
    if (this.mode === 'leave' && this.t > 12) { this.mode = 'roost'; this.t = -80 }
    for (const q of this.birds) {
      const w = t * (.5 + q.o * .03) + q.o * .9
      if (this.mode === 'mob') { c.set(Math.cos(w * 2) * 3.2, 1.6 + Math.sin(w * 3) * 1.4, Math.sin(w * 2.3) * 3.2).add(f.pos).addScaledVector(f.vel, .35) } else c.copy(this.home).add(b.set(Math.cos(w) * 26, Math.sin(w * 1.7) * 5, Math.sin(w) * 26))
      const dd = q.p.distanceTo(f.pos), sp = this.mode === 'mob' ? clamp(10 + dd * .35, 12, 21.5) : 10
      q.bank = damp(q.bank, steer(q.p, q.v, c, sp, 2.2, 10, dt), 6, dt); q.phase += dt * lerp(12, 20, this.mode === 'mob' ? 1 : 0) / 6.283; q.cool -= dt
      const g = surfaceAt(q.p.x, q.p.z) + 3; if (q.p.y < g) q.p.y = g
      if (this.mode === 'mob' && dd < 2.3 && q.cool <= 0 && f.invuln <= 0) { q.cool = 2.4; f.stamina = Math.max(0, f.stamina - .03); emit('peck', q); q.v.addScaledVector(a.copy(q.p).sub(f.pos).normalize(), 9) }
    }
  }
}
export const nestPos = () => new V3(world.nest[0] - 6.5, world.nest[1], world.nest[2])
void windAt
