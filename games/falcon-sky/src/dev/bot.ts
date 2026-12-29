import * as THREE from 'three'
import { clamp, wrapPi } from '../core/math'
import { topAt as surfaceAt } from '../world/terrain'
import { canopy } from '../world/trees'
import { thermals } from '../world/wind'
import type { Sim } from '../game/sim'

/** 只用搖桿、收翅、煞車操作的自動玩家：驗證任務打得過，也拿來拍畫面 */
export class Bot {
  climbing = false; dive = false; log: string[] = []
  private to = new THREE.Vector3()
  private side = 1; private sp = false
  /** 沿著海崖迎風面來回飛 */
  private ridge(s: Sim, out: THREE.Vector3) {
    const f = s.falcon; if (f.pos.z - s.nest.z > 230) this.side = -1; if (f.pos.z - s.nest.z < -230) this.side = 1
    const z = f.pos.z + this.side * 45; let x = s.nest.x - 300; while (x < s.nest.x + 400 && surfaceAt(x, z) < 70) x += 8
    out.set(x - 14, 0, z)
  }
  drive(s: Sim) {
    const f = s.falcon, i = s.input; i.tuck = i.brake = false; i.x = i.y = 0
    if (s.phase !== 'fly') return
    if (s.cruise?.storm || s.cruise?.festival) { if (s.cruise.ready) s.cruise.tap(); return }
    if (s.sea) { i.swipe = s.sea.ready && s.sea.eta <= .54 ? (s.step % 2 ? -1 : 1) : 0; return }
    if (s.airCatch) { const a = s.airCatch; i.swipe = a.ready && a.eta <= .56 ? a.drift + 2 : 0; return }
    if (s.cur.bank) { if (s.stepT > .65) i.x = s.cur.bank * .8; return }
    { const h = s.must; if (h === 'brake' && s.teach === 'brake') { i.brake = true; return } if (s.wind > 0 && !s.homing) { i.x = s.way === 4 ? -.8 : .8; return } if (h === 'steer') { i.x = .8; i.y = .15; return } }   // 第一次玩：照著手指做
    if (f.wallT > 0 && !s.chasing) { i.y = .8; return }   // 剛撞牆：先直飛離開再轉
    if (s.falcon.perched) { if (s.falcon.stamina > .8) i.y = 1; return }
    const goal = this.to, m = s.marker, clear = f.pos.y - Math.max(surfaceAt(f.pos.x + f.vel.x * 1.6, f.pos.z + f.vel.z * 1.6), surfaceAt(f.pos.x + f.vel.x * .7, f.pos.z + f.vel.z * .7))
    const head = (p: THREE.Vector3) => { const e = wrapPi(Math.atan2(p.x - f.pos.x, p.z - f.pos.z) - Math.atan2(f.air.x, f.air.z)); i.x = clamp(-e * 1.8, -1, 1); return Math.abs(e) }
    const id = s.cur.id
    const thermal = () => {   // 找最近的熱氣流繞圈
      let b = thermals[0], bd = 1e9; for (const q of thermals) { const d = Math.hypot(q.x - f.pos.x, q.z - f.pos.z) + (Math.hypot(q.x - s.nest.x, q.z - s.nest.z) > s.radius - 100 ? 9e3 : 0); if (d < bd) { bd = d; b = q } }
      const lean = (f.pos.y - 120) * .1, cx = b.x + lean, cz = b.z + lean * .16, dx = cx - f.pos.x, dz = cz - f.pos.z, d = Math.hypot(dx, dz)
      if (d > 70) { head(goal.set(cx, 0, cz)); i.y = clamp((b.w > 0 && clear < 70 ? .7 : .1)) } else { const side = Math.sign(dx * -f.air.z + dz * f.air.x) || 1; i.x = side * clamp(.35 + d / 60, 0, .95); i.y = .05 }
    }
    if (s.ring.on) {   // 盤旋：把圈子推向光柱，夠高了就收翅
      const R = s.ring, q = R.q!, k = s.mission.wander ?? 12; if (s.free || s.cur.id === 'sail' || s.cur.id === 'break' || s.cur.id === 'reach' && R.t > 4) { i.tuck = R.t > .6; return }
      void q; void k; const dx = R.core.x - R.c.x, dz = R.core.z - R.c.z, d = Math.hypot(dx, dz), sy = Math.sin(R.yaw), cy = Math.cos(R.yaw); if (d > 2.5) { const m = clamp(d / 8, .2, 1) / d; i.y = (dx * sy + dz * cy) * m; i.x = (-dx * cy + dz * sy) * m } return
    }
    if (s.chasing && s.runner.city) { const q = s.runner.q, g = s.runner.lead(f.pos), d = q.p.distanceTo(f.pos); head(goal.set(g[0], q.p.y, g[1])); i.tuck = d > 11 && f.stamina > (this.sp ? .08 : .45) && Math.abs(i.x) < .7; this.sp = i.tuck; return }
    if (id === 'reach' && s.ring.near(s) && f.pos.distanceTo(m!.p) < 60) { i.x = .9; i.y = .1; return }
    if (id === 'herd') {   // 繞到鳥群後面，再往孩子的方向壓
      head(goal.copy(s.behind() ?? s.murmur.c)); i.y = clamp((34 - f.pos.y) / 20, -.5, 1); return
    }
    if (id === 'land') { head(goal.copy(s.nest)); const d = Math.hypot(s.nest.x - f.pos.x, s.nest.z - f.pos.z), dy = m!.p.y + 6 - f.pos.y; i.y = clamp(dy / Math.max(d, 30) * 3 + .05, -.6, 1); if (f.pos.y - s.nest.y > 45 + d * .42 && Math.abs(i.x) < .8) { i.tuck = true; return } if (d < 90 && Math.abs(i.x) > .9 && f.agl > 20) { i.x = 0; i.y = .3 } i.brake = d < 80 && f.speed > 13 && dy < 8; return }
    if (id === 'lead') { head(goal.copy(s.away)); i.y = clamp((s.away.y - f.pos.y) / 40, -.4, .6); return }
    if (s.chasing) {   // 貼樹冠：咬住、該衝就衝、前方有高樹就閃
      const q = s.runner.q, d = q.p.distanceTo(f.pos); head(goal.copy(q.p).addScaledVector(q.v, clamp(d / 40, 0, 1))); i.tuck = d > 13 && f.stamina > (this.sp ? .08 : .45) && Math.abs(i.x) < .8; this.sp = i.tuck; i.y = 0
      const h = Math.atan2(f.vel.x, f.vel.z), bad = (o: number) => { let n = 0; for (const T of [.35, .6, .9]) n += canopy(f.pos.x + Math.sin(h + o) * f.speed * T, f.pos.y, f.pos.z + Math.cos(h + o) * f.speed * T).deep; return n }
      const b0 = bad(0); if (b0 > .1) i.x = clamp(i.x + (bad(.22) < bad(-.22) ? -.7 : .7), -1, 1); return
    }
    if (id === 'lift') { thermal(); if (clear < 90) i.y = Math.max(i.y, f.stamina > .15 ? .8 : 0); return }
    if (id === 'drop') { i.brake = Math.floor(s.t * 3) % 2 === 0; i.y = .3; return }
    if (id === 'watch') { i.y = .2; return }
    if (id === 'split') { const M = s.murmur, d = M.c.distanceTo(f.pos); if (this.dive && f.pos.y < M.c.y + (f.tuck > .4 ? -20 : 14)) this.dive = false; if (!this.dive && f.pos.y > M.c.y + 48) this.dive = true; if (this.dive) { goal.copy(M.c).addScaledVector(M.v, d / 32); const a = head(goal), sl = (goal.y - f.pos.y) / Math.max(20, Math.hypot(goal.x - f.pos.x, goal.z - f.pos.z)); i.tuck = a < .7 && (sl < -.38 || f.tuck > .4); i.y = i.tuck ? clamp((sl + 1.1), -.6, .8) : sl < -.9 ? -.4 : .1 } else if (Math.hypot(M.c.x - f.pos.x, M.c.z - f.pos.z) < 520 && f.stamina > (this.sp ? .25 : .6)) { this.sp = true; if (Math.hypot(M.c.x - f.pos.x, M.c.z - f.pos.z) < 110) i.x = .6; else head(M.c); i.y = 1 } else { this.sp = false; thermal() } }
    else if (id === 'steer') { i.x = Math.sin(s.t * 1.2) > 0 ? .8 : -.8; i.y = .15 }
    else if (id === 'find' || id === 'climb') thermal()
    else if (id === 'stoop') { head(goal.set(s.nest.x - 900, 0, s.nest.z - 300)); i.tuck = Math.abs(i.x) < .7 && f.pos.y > 70 }
    else if (id === 'pull') i.y = 1
    else if (m) {
      goal.copy(m.kind === 'flock' ? s.flock.c : m.kind === 'eagle' ? s.eagle.p : m.kind === 'swarm' ? s.murmur.c : m.p)
      if (m.kind === 'nest') { const a = head(goal); const d = Math.hypot(goal.x - f.pos.x, goal.z - f.pos.z), dy = goal.y + 4 - f.pos.y; i.y = clamp(dy / Math.max(d, 30) * 3 + .05, -.5, 1); if (d < 120 && a > .9) { i.x = 0; i.y = .5 } i.brake = d < 90 && a < .4 && f.speed > 16 && dy < 10 }
      else if (id === 'seek' && s.runner.on) { head(goal); const top = Math.max(goal.y + 22, ...[1, 2.5, 4, 6].map(T => surfaceAt(f.pos.x + f.vel.x * T, f.pos.z + f.vel.z * T) + 28)); i.y = clamp((top - f.pos.y) / 25, -.5, 1) }
      else if (m.kind === 'mate' || id === 'pass') { const M = s.mate, d = M.p.distanceTo(f.pos); goal.copy(M.p).addScaledVector(M.v, clamp(d / 25, 0, 2.5)); goal.y -= id === 'pass' ? 7 : 0; head(goal); i.y = clamp((goal.y - f.pos.y) / Math.max(18, d) * 2.4 + .1, -.8, 1); i.brake = d < 40 && f.speed > 18 && goal.y < f.pos.y + 4 }
      else if (m.kind === 'swarm') { if (f.pos.y > goal.y + 110) this.climbing = false; if (f.pos.y < goal.y + 50) this.climbing = true; if (this.climbing) thermal(); else { head(goal); i.y = 0 } }
      else if (m.kind === 'prey') {
        // 獵物在崖腳或山壁另一側：先飛到開闊那一側再下去
        const x0 = goal.x, z0 = goal.z, y0 = goal.y, wall = [.25, .45, .65, .85].some(t => surfaceAt(f.pos.x + (x0 - f.pos.x) * t, f.pos.z + (z0 - f.pos.z) * t) > f.pos.y + (y0 - f.pos.y) * t - 1), steep = f.pos.y - y0 > Math.hypot(x0 - f.pos.x, z0 - f.pos.z) * .9 + 12
        if (wall || steep) { let lo = 1e9, an = 0; for (let k = 0; k < 12; k++) { const a = k * .5236, h = Math.max(surfaceAt(x0 + Math.sin(a) * 60, z0 + Math.cos(a) * 60), surfaceAt(x0 + Math.sin(a) * 110, z0 + Math.cos(a) * 110)) + Math.hypot(x0 + Math.sin(a) * 110 - f.pos.x, z0 + Math.cos(a) * 110 - f.pos.z) * .1; if (h < lo) { lo = h; an = a } } goal.set(x0 + Math.sin(an) * 110, Math.max(y0, lo) + 30, z0 + Math.cos(an) * 110) }
        head(goal); const d = goal.distanceTo(f.pos); i.y = clamp((goal.y + 1 - f.pos.y) / Math.max(12, Math.hypot(goal.x - f.pos.x, goal.z - f.pos.z)) * 2.2, -1, 1); i.brake = f.speed > 20 && d < 150 }
      else if (m.kind === 'flock' && s.flock.k.id === 'starling') { head(goal); const sl = (goal.y + 6 - f.pos.y) / Math.max(15, Math.hypot(goal.x - f.pos.x, goal.z - f.pos.z)); i.tuck = sl < -.3 && Math.abs(i.x) < .7; i.y = i.tuck ? clamp((sl + 1.1), -.6, .8) : clamp(sl * 2 + .35, -.6, .9) }
      else if (m.kind === 'flock') { const need = goal.y + (s.flock.k.id === 'duck' ? 135 : s.mate.mode === 'escort' ? 82 : 100), hd = Math.hypot(goal.x - f.pos.x, goal.z - f.pos.z); if (f.pos.y > need + 12) this.climbing = false; if (f.pos.y < need) this.climbing = true
        if (this.climbing && hd < 560 && f.stamina > (this.sp ? .2 : .6)) { this.sp = true; if (hd < 170) i.x = .7; else head(goal); i.y = 1 } else if (this.climbing) { this.sp = false; thermal() } else { head(goal.clone().addScaledVector(s.flock.cv, 5)); i.y = 0 } }
      else if (m.kind === 'eagle') {
        if (this.dive && (f.pos.y < goal.y - 6 || f.agl < 28 || s.eagle.mode === 'stunned')) this.dive = false
        if (!this.dive && f.pos.y > goal.y + 75) this.dive = true
        if (this.dive) { const a = head(s.lead); const dy = s.lead.y - f.pos.y, dd = Math.hypot(s.lead.x - f.pos.x, s.lead.z - f.pos.z); i.tuck = dy / dd < -.5 && a < .6; i.y = i.tuck ? 0 : 0 }
        else if (s.mission.place) { head(goal); i.y = f.stamina > (this.sp ? .15 : .6) ? 1 : .05; this.sp = i.y > .5; if (Math.hypot(goal.x - f.pos.x, goal.z - f.pos.z) < 50) i.x = .8 }
        else { this.ridge(s, goal); head(goal); i.y = f.stamina > .35 ? .7 : .1 }
      }
    }
    if (s.lock && !s.eagleLock) {
      const a = head(s.lead), dy = s.lead.y - f.pos.y, dd = Math.hypot(s.lead.x - f.pos.x, s.lead.z - f.pos.z), sl = dy / Math.max(dd, 1)
      i.tuck = (sl < -.32 && a < .5) || (dy < -60 && a < .5 && dd < 420) || (f.tuck > .5 && sl < -.12 && f.speed > 30); i.y = i.tuck ? clamp((sl + 1.2) * .9, -.4, 1) : dy < -50 ? -.3 : .5
      if (s.flock.k.id === 'starling') { if (!i.tuck) i.y = clamp(sl * 2 + .4, -.6, .9) }
      else if (!i.tuck && f.speed < 25 && f.pos.y < s.lock.p.y + 85) { const d = f.pos.distanceTo(s.lock.p); if (d < 150) this.ridge(s, goal); head(d < 150 ? goal : s.lead); i.y = f.stamina > .2 ? .8 : .1 }
    }
    // 前方會撞到比自己高的地形：往低的那側轉開
    const vh = Math.atan2(f.air.x, f.air.z), ah = (o: number, T: number) => surfaceAt(f.pos.x + Math.sin(vh + o) * f.speed * T, f.pos.z + Math.cos(vh + o) * f.speed * T)
    if (f.speed < 40 && id !== 'pass' && !(id === 'reach' && s.mission.gust) && (m?.kind !== 'prey' || ah(0, 1) > f.pos.y + 8) && !(m?.kind === 'nest' && f.pos.distanceTo(s.nest) < 60) && Math.max(ah(0, 1), ah(0, 2.2)) > f.pos.y + f.air.y - 6) { i.x = ah(.9, 1.6) < ah(-.9, 1.6) ? -1 : 1; i.y = .8; i.tuck = false }
    if (clear < 26 && !(m?.kind === 'nest' && f.pos.distanceTo(s.nest) < 130) && m?.kind !== 'prey') { i.y = 1; i.tuck = clear < 14 ? false : i.tuck && !!s.lock }
    if (f.stamina < .12 && clear > 8 && !i.tuck) i.y = Math.min(i.y, .1)   // 沒體力就順著滑翔，不硬拍
  }
}
