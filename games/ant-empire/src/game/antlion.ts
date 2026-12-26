// 蟻獅：漏斗沙坑。坡面會流動，坑底會揚沙把獵物打下來，掉到底就被大顎夾住。
import * as THREE from 'three'
import { V, clamp, lerp, damp } from '../core/math'
import { groundH, SOLID } from '../world/sdf'
import { PITS } from '../world/layout'
import { blob, pipe, hairs, join, mirror, chitin, type Col } from '../ants/parts'
import { Batch } from '../render/batch'
import type { Game } from './game'
import type { Ant } from './colony'

const _m = new THREE.Matrix4(), _r = new THREE.Matrix4(), _e = new THREE.Euler()
export class Antlion {
  private bt: Batch; s = PITS.map(() => ({ up: 0, snap: 0, throwT: 0.6, yaw: Math.random() * 6 })); on = true; private warnT = 0; near = -1
  constructor(private g: Game) {
    const c: Col = (x, y, z) => { const k = 0.8 + 0.3 * Math.sin(z * 5) * Math.sin(x * 7); return [0.4 * k, 0.3 * k, 0.19 * k] }, bd = blob((d) => V(d.x * 2.7 * (1 + 0.05 * Math.sin(d.z * 16)), d.y * 1.9, d.z * 3.6 - 3.4), 26, 24, c, 0.6), hd = blob((d) => V(d.x * 1.35, d.y * 0.8, d.z * 1.25 + 0.7), 22, 14, c, 0.45)
    const body = { solid: join(bd, hd), hair: join(hairs(bd, 320, 0.8, 0.03, V(0, 0.2, -0.4), c, 2), hairs(hd, 90, 0.5, 0.02, V(0, 0, 0.6), c, 3)), n: 1 }
    const j: Col = (_x, _y, _z, t) => [lerp(0.4, 0.07, t), lerp(0.22, 0.03, t), lerp(0.1, 0.015, t)], P = [V(0, 0, 0), V(0.7, 0, 1.5), V(0.75, 0, 3.0), V(0.1, 0, 4.4), V(-0.7, 0, 5.0)], sp = [0.35, 0.55, 0.75].map((u) => { const q = new THREE.CatmullRomCurve3(P).getPoint(u); return pipe([q, q.clone().add(V(-0.75, 0, 0.35))], [0.13, 0.01], 6, j, 0.2) })
    this.bt = new Batch(g.engine.scene, [body, { solid: join(pipe(new THREE.CatmullRomCurve3(P).getPoints(14), [0.36, 0.36, 0.34, 0.33, 0.31, 0.29, 0.27, 0.25, 0.23, 0.2, 0.18, 0.15, 0.12, 0.08, 0.01], 10, j, 0.2), ...sp), n: 2 }], (u) => chitin(1, 5, 0.06, u), 4); this.bt.mesh.name = 'antlion'; void mirror
  }
  inPit(x: number, z: number, m = 0) { for (let i = 0; i < PITS.length; i++) if (Math.hypot(x - PITS[i].x, z - PITS[i].z) < PITS[i].r + m) return i; return -1 }
  avoid(a: Ant, d: THREE.Vector3) { if (a.st === 'trail' || a.st === 'carry' || a.st === 'pit') return; for (const p of PITS) { const x = a.b.c.x - p.x, z = a.b.c.z - p.z, q = Math.hypot(x, z); if (q < p.r + 9) { const k = clamp((p.r + 9 - q) / 7, 0, 2.2), s = Math.sign(x * d.z - z * d.x) || 1; d.x += (x / q) * k - (z / q) * k * s * 0.8; d.z += (z / q) * k + (x / q) * k * s * 0.8 } } }
  update(dt: number) {
    const g = this.g, pl = g.player, c = pl.b.c; this.warnT -= dt; this.near = this.inPit(c.x, c.z, 11); const vis = PITS.some((q) => Math.hypot(q.x - c.x, q.z - c.z) < 130); let n = 0 // 遠處或埋在沙裡就不畫
    PITS.forEach((p, i) => {
      const s = this.s[i], by = groundH(p.x, p.z); s.snap = Math.max(0, s.snap - dt * 2.2); let prey: THREE.Vector3 | null = null
      const d = Math.hypot(c.x - p.x, c.z - p.z); if (d < p.r && !pl.dead && !pl.b.fly && c.y < groundH(c.x, c.z) + 4 && pl.mode === SOLID) {
        prey = c; const k = clamp((p.r - d) / p.r, 0, 1); const ix = (p.x - c.x) / (d || 1), iz = (p.z - c.z) / (d || 1); pl.push.x += ix * dt * (74 + 60 * k); pl.push.z += iz * dt * (74 + 60 * k); if (Math.random() < dt * 24) g.fx.sand(c, ix, iz); g.audio.sand(1); if (this.warnT <= 0) { this.warnT = 6; g.onWarn('pit') }
        if (d < 5.2) { s.snap = 1; pl.hurt(36); if (!pl.dead) { const a = Math.random() * 6.28; pl.fling(V(Math.cos(a) * 62, 74, Math.sin(a) * 62)) } g.audio.play('snap') }
      }
      let caught = 0; for (const a of g.colony.ants) if (a.st === 'pit' && a.goal.x === p.x && a.goal.z === p.z) caught++
      for (const a of g.colony.ants) {
        if (!a.alive || a.st === 'nest' || a.st === 'fly' || a.st === 'held') continue; const x = p.x - a.b.c.x, z = p.z - a.b.c.z, q = Math.hypot(x, z)
        if (a.st === 'pit' && a.goal.x === p.x && a.goal.z === p.z) { prey ??= a.b.c; const v = 8 + 6 * Math.sin(a.t * 5); a.b.c.x += (x / (q || 1)) * v * dt; a.b.c.z += (z / (q || 1)) * v * dt; a.b.f.set(-x / (q || 1), 0.3, -z / (q || 1)).normalize(); a.b.c.y = groundH(a.b.c.x, a.b.c.z) + 1.5; a.b.vel.copy(a.b.f).multiplyScalar(26); a.b.basis(); a.b.gait(dt); if (Math.random() < dt * 14) g.fx.sand(a.b.c, x / q, z / q); if (q < 4.6) { s.snap = 1; a.b.lift = -1; g.colony.kill(a); g.audio.play('snap', 0.6); if (this.warnT <= 0) { this.warnT = 5; g.onWarn('antpit') } } }
        else if (q < p.r + 2 && (d > p.r - 6 || caught > 2) && a.side === 0 && (a.st === 'follow' || a.st === 'attack' || a.st === 'wander' || a.st === 'search')) { const k = (p.r + 2 - q) * Math.min(1, dt * 18) / (q || 1); a.b.c.x -= x * k; a.b.c.z -= z * k } // 你沒帶頭衝進坑，同伴就會沿坑緣繞；一個坑同時最多困住三隻
        else if (q < p.r - 2.5 && a.st !== 'pit' && !a.busy) { a.st = 'pit'; caught++; a.t = 0; a.goal.set(p.x, 0, p.z) } else if (q < p.r - 2.5 && a.st === 'carry') { a.unhaul(); a.st = 'pit'; caught++; a.t = 0; a.goal.set(p.x, 0, p.z) }
      }
      s.up = lerp(s.up, prey ? 1 : 0, damp(prey ? 7 : 1.2, dt)); if (prey) { s.yaw = lerp(s.yaw, Math.atan2(prey.x - p.x, prey.z - p.z), damp(9, dt)); s.throwT -= dt; if (s.throwT <= 0) { s.throwT = 0.95 + Math.random() * 0.5; s.snap = 0.6; const v = V(prey.x - p.x, 0, prey.z - p.z), q = v.length(); v.normalize(); g.fx.sandThrow(V(p.x, by + 2, p.z), v, q); g.audio.play('sandthrow', 0.7); if (prey === c) { pl.push.x -= v.x * 17; pl.push.z -= v.z * 17 } } }
      if (!vis || Math.hypot(p.x - c.x, p.z - c.z) > 150) return; const T = g.engine.time, Y = by - 3.4 + s.up * 3.2; _m.makeRotationFromEuler(_e.set(-0.25 - s.up * 0.2, s.yaw, 0, 'YXZ')).setPosition(p.x, Y, p.z); this.bt.set(n, 0, _m)
      for (const k of [0, 1]) { const open = lerp(0.5 + 0.1 * Math.sin(T * 2 + i), -0.1, s.snap > 0.5 ? (1 - s.snap) * 2 : 0) + s.up * 0.25; _r.makeRotationFromEuler(_e.set(0, k ? -open : open, k ? Math.PI : 0, 'XYZ')).setPosition(k ? -0.55 : 0.55, 0.1, 1.7); this.bt.set(n, 1 + k, _r.premultiply(_m)) } n++
    }); this.bt.flush(n)
  }
}
