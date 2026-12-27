import * as THREE from 'three'
import { clamp, damp, lerp, smooth, wrapPi, hyp } from '../core/math'
import { surfaceAt } from '../world/terrain'
import { thermals } from '../world/wind'
import type { Sim } from './sim'

const V3 = THREE.Vector3
export interface Mote { p: THREE.Vector3; on: boolean; t: number }
/** 指路的風：往目標的路上飄著幾根發亮的羽毛，隔三秒左右就碰得到一根；五秒沒有更靠近，方向也會被輕輕帶過去 */
export class Trail {
  motes: Mote[] = Array.from({ length: 5 }, () => ({ p: new V3(), on: false, t: 0 }))
  /** 0..1：迷路的程度，鏡頭、風帶和幫忙轉向都看它 */ lost = 0; /** 風帶的濃度 */ show = 0; /** 連續接到幾根，音會越來越高 */ run = 0; got = 0
  to = new V3(); private key = ''; private best = 0; private t = 0; private back = 0; private on = false; private wait = 0; private h = 0; private yaw = 0
  reset() { for (const m of this.motes) m.on = false; this.lost = this.show = this.run = this.got = this.t = this.wait = 0; this.key = ''; this.on = false }
  /** 盤旋時不需要指路 */ rest(dt: number) { for (const m of this.motes) m.on = false; this.on = false; this.lost = damp(this.lost, 0, 3, dt); this.show = damp(this.show, 0, 3, dt) }
  step(dt: number, s: Sim) {
    const f = s.falcon, c = s.cur, m = s.marker, key = s.mi + ':' + s.step, first = s.mi <= 1 && !s.save.done
    const T = m && c.id !== 'pass' && c.id !== 'lift' && c.id !== 'watch' && !s.chasing && !s.lock && !s.fallen && !f.perched ? m.p : null, d = T ? hyp(T.x - f.pos.x, T.z - f.pos.z) : 0, ring = c.id === 'climb' && f.thermal > .25
    const h = Math.atan2(f.vel.x, f.vel.z); this.yaw = damp(this.yaw, clamp(wrapPi(h - this.h) / Math.max(dt, 1e-3), -2, 2), 8, dt); this.h = h
    if (key !== this.key) { this.key = key; this.best = d; this.t = 0; this.on = false; for (const q of this.motes) q.on = false }
    if (T && d > 130) { if (d < this.best - 15) { this.best = d; this.t = 0 } else if (d > this.best + 260) this.best = d - 40; else this.t += d > this.best + 25 ? dt * 2 : dt; if (this.t > 5 && !this.on) { this.on = true; this.best = d } } else this.t = 0
    // 守巢：金鵰離開視野一秒，就把頭帶回來
    const foe = !!T && m!.kind === 'eagle' && c.id === 'eagle'
    if (foe) { const E = s.eagle.p, x = E.x - f.pos.x, z = E.z - f.pos.z, k = (x * f.vel.x + z * f.vel.z) / (hyp(x, z) * hyp(f.vel.x, f.vel.z) + 1e-3); this.back = k < .72 ? this.back + dt : 0; this.on = this.back > 1 || this.on && k < .93 } else this.back = 0
    if (!foe && this.on && (!T || d < 130 || d < this.best * .55 && this.t < 1)) this.on = false
    this.lost = damp(this.lost, this.on ? 1 : 0, this.on ? foe ? 2.6 : 1.2 : 1.6, dt); if (ring) this.to.set(thermals[0].x + f.vel.x * 1.6, f.pos.y + 62, thermals[0].z + f.vel.z * 1.6); else if (T) this.to.copy(c.id === 'herd' && s.kids.post && !s.behind() ? s.kids.post : T)   // 已經在鳥群後面：羽毛穿過鳥群、一路飄到孩子那邊，看得出要往哪壓
    const guide = !!T && d > 45 || ring; this.show = damp(this.show, ring ? .7 : !guide ? 0 : this.on ? 1 : first || s.help > .4 ? .55 : 0, 1.5, dt)
    // 接到、錯過
    let ahead = 0, keep: Mote | null = null; const V = Math.max(f.speed, 9), R = 5 + 6 * Math.max(s.help, first ? .45 : 0)
    for (const q of this.motes) {
      if (!q.on) continue; q.t += dt; const e = D.copy(q.p).sub(f.pos), l = e.length(), front = e.dot(f.vel) / V
      if (l < R + V * dt) { q.on = false; this.run++; this.got++; f.stamina = Math.min(f.staminaMax, f.stamina + .06); s.emit('mote', { p: q.p.clone(), n: this.run }); this.wait = 1; continue }
      if (l < R + 13) q.p.addScaledVector(e, -Math.min(1, dt * 2.6))   // 快碰到時自己靠過來
      if (front < -6 || q.t > 16 || !guide) { q.on = false; if (front < -6) this.run = 0; continue }
      if (front > l * .77 && l < 165) { ahead++; if (l < V * 2.4) keep = q }   // 要在視野裡才算；轉開了就重新鋪
    }
    this.wait -= dt; if (!guide || ahead > 1 || this.wait > 0) return; this.wait = ahead ? .5 : .8
    // 順著現在轉彎的樣子先往前鋪，再慢慢彎向目標：一直壓著搖桿轉的人，眼前也看得到
    const q = thermals[0], near = ring && hyp(q.x - f.pos.x, q.z - f.pos.z) < 26, gap = ring ? clamp(V * 1.9, 32, 62) : clamp(V * 2.6, 40, 80), tilt = clamp(f.vel.y / V, -.6, .4), y1 = ring ? 0 : clamp(this.to.y, f.pos.y - d * .5, f.pos.y + d * .22), k0 = clamp(this.yaw / V, -.045, .045), tight = ring ? 1 / (Math.max(40, V * V / 12) * (near ? 1.5 : 1)) : 1 / 46
    let a = this.h, x = f.pos.x, z = f.pos.z, w = 0, end = false; const free = this.motes.filter(m0 => m0 !== keep); for (const m0 of free) m0.on = false   // 眼前快碰到的那根不動
    free.forEach((m0, n) => {
      if (end || ring && n > 3) return; const stop = V * 1.25 + gap * (keep ? n + 1 : n)
      while (w < stop) { const gx = (ring ? q.x : this.to.x) - x, gz = (ring ? q.z : this.to.z) - z, e = wrapPi(Math.atan2(gx, gz) - a); if (!ring && hyp(gx, gz) < 22) { end = true; return } a += lerp(k0, clamp(e * .05, -tight, tight), smooth(V * .5, V * 2.4, w)) * 5; x += Math.sin(a) * 5; z += Math.cos(a) * 5; w += 5 }
      const t = clamp(w / Math.max(d, 1)), dive = tilt * Math.min(w, V * 1.6) * .8; if (w < 380) this.put(m0, x, ring ? f.pos.y + dive + w * .16 : lerp(f.pos.y - 1 + dive, y1, smooth(0, 1, t)), z, ring ? 10 : 15)
    })
  }
  private put(q: Mote, x: number, y: number, z: number, up: number) { q.p.set(x, Math.max(y, surfaceAt(x, z) + up), z); q.on = true; q.t = 0 }
}
const D = new V3()
