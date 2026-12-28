import * as THREE from 'three'
import type { Game } from './game'
import { clamp, damp, dist, rand, wrap, type Creature, type P2 } from './creature'
import { height, riverDist, riverW, riverX } from '../render/field'
import { rng } from './daily'
import { perk } from './clan'
import { hyp } from '../core/num'

/** 一塊浮冰：lane 是離河心多遠（-1 西岸、1 東岸），z 沿著河往下游（-z）漂 */
export type Floe = { z: number; u: number; r: number; k: number; x: number; y: number; yaw: number; w: number; dip: number; load: number; vx: number; vz: number; tx: number; tz: number; ph: number; /** 這塊不會沉、不會繞回上游 */ own?: boolean; hide?: boolean; /** 四周都跳不到，就先不沉到底 */ hold?: boolean; /** 前面太空了，讓這塊往玩家靠過來 */ pull?: P2 | null }
const LANES = [-.80, -.48, -.16, .16, .48, .80], SPAN = 118, ICE_H = .30, UP = new THREE.Vector3(0, 1, 0)

/** 融冰的河：一排一排往下游漂的浮冰。看得到的那一段才有，漂出去的從另一頭回來 */
export class Floes {
  list: Floe[] = []; /** 水流速度（公尺／秒） */ flow = 1.9; mid = 0; private M = new THREE.Matrix4(); private Q = new THREE.Quaternion(); private Y = new THREE.Quaternion(); private N = new THREE.Vector3(); private A = new THREE.Vector3(); private B = new THREE.Vector3()
  constructor(private g: Game) {}
  /** z：玩家在哪一段河；thin＝冰越來越小（0–1） */
  open(z: number, seed: number, thin = 0) {
    const r = rng(seed); this.mid = z; this.list = []; for (const [i, u] of LANES.entries()) { let s = r() * 9; while (s < SPAN - 5) { const big = r() < .34, k = (big ? 2.5 + r() * .55 : 1.75 + r() * .55) * (1 - thin * .22); this.list.push(this.make(z - SPAN / 2 + s, u + (r() - .5) * .05, k, r() * 6.28)); s += k * 2 + 1.5 + r() * (i === 0 || i === 5 ? 2.2 : 3.4) } }
    while (this.list.length > 47) this.list.splice(Math.floor(r() * this.list.length), 1); this.update(0); this.draw()
  }
  make(z: number, u: number, r: number, ph: number): Floe { return { z, u, r, k: 1, x: 0, y: 0, yaw: ph, w: (Math.sin(ph * 7) * .5) * .14, dip: 0, load: 0, vx: 0, vz: 0, tx: 0, tz: 0, ph } }
  close() { this.list = []; this.indexed = undefined; this.strips.clear(); this.g.stage.spring.floe.flush(0) }
  /** 這一排的水流：河心快、岸邊慢 */
  speed(u: number) { return this.flow * (1.12 - .42 * u * u) }
  // 鹿群會推動 z 和 u，x 與半徑只在 update 更新。岸上查詢直接排除整條河。
  private strips = new Map<number, Floe[]>()
  private indexed?: Floe[]
  private count = 0
  update(dt: number) {
    this.indexed = this.list; this.count = this.list.length
    for (const list of this.strips.values()) list.length = 0
    const support = 1 - perk('bend') * .4
    const t = this.g.env.t; for (const f of this.list) {
      const x0 = f.x, W = riverW(f.z), v = f.own ? -f.vz : this.speed(f.u); f.z -= v * dt; if (!f.own) { if (f.z < this.mid - SPAN / 2) f.z += SPAN; else if (f.z > this.mid + SPAN / 2) f.z -= SPAN }
      if (f.pull) { const a = f.pull.x - f.x, b = f.pull.z - f.z, D = hyp(a, b) || 1; if (D > f.r + 3.4) { f.z += b / D * 1.6 * dt; f.u = clamp(f.u + a / D * 1.6 * dt / (W * .88), -.85, .85) } f.pull = null }
      const e = f.own ? 1 : clamp((SPAN / 2 - Math.abs(f.z - this.mid)) / 5, 0, 1); f.k = clamp(W / 16.5, .74, 1.12); f.x = riverX(f.z) + f.u * W * .88; if (!f.own) f.vz = -v; f.vx = dt > 0 && Math.abs(f.x - x0) < 2 ? (f.x - x0) / dt : 0; f.yaw += f.w * dt
      const R = f.r * f.k, hold = (f.own || R > 2.35 ? .10 : .62 + (2.35 - R) * .5) * support; f.dip = damp(f.dip, f.load > 0 ? Math.min(f.hold ? .74 : 1, f.load * hold) : 0, f.load > 0 ? .8 : 1.6, dt); f.load = Math.max(0, f.load - dt * 3)
      for (let i = Math.floor((f.x - R - .12)/5); i <= Math.floor((f.x + R + .12)/5); i++) {
        let list = this.strips.get(i)
        if (!list) this.strips.set(i, list = [])
        list.push(f)
      }
      f.y = ICE_H * (.55 + e * .45) - (1 - e) * .5 - f.dip * .46 + Math.sin(t * 1.3 + f.ph) * .035; f.tx = damp(f.tx, Math.sin(t * .9 + f.ph * 2) * .022, 2.6, dt); f.tz = damp(f.tz, Math.cos(t * .8 + f.ph * 3) * .022, 2.6, dt)
    }
  }
  /** 踩在哪一塊上；m＝多算一點邊 */
  at(x: number, z: number, m = 0): Floe | null { const strip = this.list === this.indexed && this.list.length === this.count && m >= 0 && m <= .12 ? this.strips.get(Math.floor(x/5)) : this.list; if (!strip) return null; for (const f of strip) { const a = f.x - x, b = f.z - z, R = f.r * f.k * .93 + m; if (a * a + b * b < R * R && f.y > -.12) return f } return null }
  ground(x: number, z: number) { const f = this.at(x, z, .12); return f ? f.y + (x - f.x) * f.tx + (z - f.z) * f.tz : height(x, z) }
  /** 站在上面：跟著漂、壓下去、往踩的那一邊斜 */
  ride(c: Creature, dt: number) {
    const f = c.airborne ? null : this.at(c.pos.x, c.pos.z), was = c.floe; c.floe = f; if (!f) return; c.pos.x += f.vx * dt; c.pos.z += f.vz * dt; const m = c.spec.mass, R = f.r * f.k; f.load = Math.min(3, f.load + dt * 3 + dt * m); f.tx = damp(f.tx, (c.pos.x - f.x) / R * -.10 * Math.min(1.6, m), 5, dt); f.tz = damp(f.tz, (c.pos.z - f.z) / R * -.10 * Math.min(1.6, m), 5, dt)
    if (was !== f) { f.dip = Math.min(1, f.dip + .22 * Math.min(1.5, m)); if (c === this.g.player || dist(c.pos, this.g.player.pos) < 20) { this.g.sound.at('ice' + (Math.random() < .5 ? 1 : 2), c.pos, c === this.g.player ? .8 : .4, rand(.8, 1)); this.g.stage.puffs.splash(this.A.set(c.pos.x, .1, c.pos.z), 10, 2.2, R * .7) } }
  }
  /** 往這個方向跳，落在哪一塊：看起跳後半秒它會漂到哪裡。回傳方向和距離 */
  aim(p: P2, yaw: number, max = 5.5, half = .8): { f: Floe | null; yaw: number; d: number } | null {
    let best: { f: Floe | null; yaw: number; d: number } | null = null, bs = 1e9; const on = this.at(p.x, p.z), T = .52; for (const f of this.list) { if (f === on || f.y < -.05) continue; const x = f.x + f.vx * T, z = f.z + f.vz * T, dx = x - p.x, dz = z - p.z, D = hyp(dx, dz), R = f.r * f.k, a = Math.atan2(dx, dz), off = Math.abs(wrap(a - yaw)), d = Math.max(1.6, Math.min(D, max)); if (off > half || D - R * .72 > max) continue; const s = D + off * 4.2 + (D < 2.2 ? 3 : 0); if (s < bs) { bs = s; best = { f, yaw: a, d: clamp(d, 1.6, max) } } }
    for (const o of [0, .3, -.3, .6, -.6]) for (const d of [3, 4.2, max + .2]) { const x = p.x + Math.sin(yaw + o) * d, z = p.z + Math.cos(yaw + o) * d; if (riverDist(x, z) > .4) { const s = d + Math.abs(o) * 4 + .5; if (s < bs) { bs = s; best = { f: null, yaw: yaw + o, d: Math.min(max + .6, d + .5) } } break } } return best
  }
  /** 往這個方向、跳不到的那些裡面最近的一塊 */
  toward(p: P2, yaw: number, max: number) { let b: Floe | null = null, m = max; const on = this.at(p.x, p.z); for (const f of this.list) { if (f === on || f.own) continue; const D = dist(f, p); if (D < m && Math.abs(wrap(Math.atan2(f.x - p.x, f.z - p.z) - yaw)) < .8) { m = D; b = f } } return b }
  draw() {
    const F = this.g.stage.spring.floe; let n = 0; for (const f of this.list) { if (f.hide || n >= F.max) continue; const R = f.r * f.k; this.N.set(-f.tx, 1, -f.tz).normalize(); this.Q.setFromUnitVectors(UP, this.N).multiply(this.Y.setFromAxisAngle(UP, f.yaw)); F.mesh.setMatrixAt(n++, this.M.compose(this.A.set(f.x, f.y - .05, f.z), this.Q, this.B.set(R * (1 + Math.sin(f.ph * 3) * .09), .95, R * (1 - Math.sin(f.ph * 3) * .09)))) } F.flush(n)
  }
}
