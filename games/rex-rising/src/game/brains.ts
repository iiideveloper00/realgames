import { clamp, wrap, TAU, damp, lerp, smooth } from '../core/g'
import { ground } from '../world/terrain'
import { Danger } from './fx'
import type { Actor } from './actor'
import type { Game } from './game'
/** 各種恐龍的行為。每個函式回傳一個每幀執行的 brain */
export type Brain = (a: Actor, dt: number) => void
const to = (a: Actor, s: string) => { a.state = s; a.t = 0; if (s === 'rec') a.data.open2 = 0 }
/** 每次破綻最多咬兩口，之後對手甩身把主角頂開，戰鬥才有來回 */
const shove = (a: Actor) => { a.data.open2 = (a.data.open2 ?? 0) + 1; if (a.data.open2 < 2) return false; const g = a.g, p = g.player; a.stun = 0; g.later(0.32, () => { if (a.dead) return; p.knock(a, 15 * Math.sqrt(p.S)); g.fx.dust(p.x, p.z, p.S * 1.6, 7); g.audio.play('thud', { vol: 0.7, rate: 0.8 }); g.addShake(0.3) }); return true }
const ahead = (a: Actor, d: number) => ({ x: a.x + Math.sin(a.yaw) * d, z: a.z + Math.cos(a.yaw) * d })
/** 在家附近散步、低頭吃草、抬頭張望 */
export function graze(hx: number, hz: number, R: number): Brain {
  let tx = hx, tz = hz, left = Math.random() * 4, mode = 0
  return (a, dt) => { left -= dt; if (left <= 0) { mode = Math.random() < 0.4 ? 1 : Math.random() < 0.75 ? 0 : 2; left = 3 + Math.random() * 5; if (mode === 1) { const q = Math.random() * TAU, r = R * Math.sqrt(Math.random()); tx = hx + Math.cos(q) * r; tz = hz + Math.sin(q) * r } if (mode === 2 && Math.random() < 0.35) a.g.audio.play(a.kind === 'edmonto' ? 'honk' : 'bellow', { x: a.x, z: a.z, vol: 0.45, ref: 16, rate: 0.9 + Math.random() * 0.25 }) }
    a.target.eat = mode === 0 ? 0.92 : 0; a.target.jaw = mode === 0 ? 0.22 + 0.22 * Math.sin(a.t * 6) : 0; if (mode === 1 && Math.hypot(tx - a.x, tz - a.z) > a.r * 2) a.go(tx, tz, a.walk * 0.85); else a.stop(); a.rig.lookYaw = mode === 2 ? Math.sin(a.t * 0.8) * 0.7 : 0 }
}
/** 帶著走到某處，到了就停 */
export function walkTo(x: number, z: number, sp: number, done?: (a: Actor) => void): Brain { let d = false; return (a) => { if (d) { a.stop(); return } if (Math.hypot(x - a.x, z - a.z) < a.r * 1.6 + 0.4) { d = true; a.stop(); done?.(a) } else a.go(x, z, sp) } }
/** 衝過頭多遠（正值＝主角已在身後） */
const past = (a: Actor) => -((a.g.player.x - a.x) * Math.sin(a.yaw) + (a.g.player.z - a.z) * Math.cos(a.yaw))
/** 視線：回傳 0..1 的可見程度 */
function sees(a: Actor, g: Game, R: number, half: number) { const p = g.player, d = a.dist(p); if (d > R) return 0; const an = Math.abs(wrap(a.to(p) - a.yaw - a.rig.lookYaw * 0.8)); const near = d < a.S * 7; if (an > (near ? half * 1.5 : half)) return 0; return clamp(1.25 - d / R, 0.25, 1) }
export const spot = { v: 0, src: null as Actor | null }
/** 巡邏的迅猛龍：沿路點走、停下來嗅；看到幼龍就追，躲進蕨叢或倒木會跟丟 */
export function patrol(pts: number[][], R = 8.5): Brain {
  let i = 0, pause = 0, see = 0, lost = 0, cd = 0, lx = 0, lz = 0
  return (a, dt) => {
    const g = a.g, p = g.player; cd -= dt; const v = g.hidden && a.dist(p) > 1.1 ? 0 : sees(a, g, R, 0.72)
    if (a.state === 'idle') { see = clamp(see + (v > 0 ? v * dt * 1.25 : -dt * 0.42), 0, 1)
      if (pause > 0) { pause -= dt; a.stop(); a.rig.lookYaw = Math.sin(a.t * 1.9) * 1.0; if (Math.random() < dt * 0.3) g.audio.play('chatter', { x: a.x, z: a.z, vol: 0.5, ref: 6 }) } else { a.rig.lookYaw = Math.sin(a.t * 0.9) * 0.35; const q = pts[i]; a.go(q[0], q[1], a.walk * 0.92); if (Math.hypot(q[0] - a.x, q[1] - a.z) < 0.9) { i = (i + 1) % pts.length; pause = 1.4 + Math.random() * 1.6 } }
      if (v > 0 && see > 0.35) { a.stop(); a.rig.lookYaw = clamp(wrap(a.to(p) - a.yaw), -1.1, 1.1); a.wantYaw = a.yaw + clamp(wrap(a.to(p) - a.yaw), -0.4, 0.4) }
      if (see >= 1) { to(a, 'chase'); lost = 0; g.audio.play('screech', { x: a.x, z: a.z, vol: 0.9, ref: 9 }); g.hud.pop('eye', 'bad') } }
    else if (a.state === 'chase') { see = 1; a.rig.lookYaw = 0; if (g.hidden && a.dist(p) > 0.9) lost += dt; else { lost = Math.max(0, lost - dt * 2); lx = p.x; lz = p.z } a.go(lx, lz, a.t < 0.5 ? 0 : 3.15); if (a.strikeT < 0 && cd <= 0 && a.gap(p.x, p.z) < a.S * 3.6 && Math.abs(wrap(a.to(p) - a.yaw)) < 0.7) { a.strike(); cd = 2.1; a.data.hit = 0.2 } if (lost > 0.9 || a.t > 16) { to(a, 'search') } }
    else { see = Math.max(0, see - dt * 0.4); a.stop(); a.rig.lookYaw = Math.sin(a.t * 2.6) * 1.2; if (v > 0.2 && a.t > 0.6) { see += dt * 1.8; if (see >= 1) to(a, 'chase') } if (a.t > 3.2) { see = 0; pause = 0; to(a, 'idle') } }
    if (a.data.hit !== undefined && a.strikeT >= 0) { a.data.hit -= dt; if (a.data.hit <= 0) { a.data.hit = undefined; if (a.gap(p.x, p.z) < a.S * 3.2) { if (g.hurt(0.34, a, 2.6)) to(a, 'search'); g.audio.play('snap', { x: a.x, z: a.z, rate: 1.7 }) } } }
    if (see >= spot.v) { spot.v = see; spot.src = a }
  }
}
/** 守蛋的鴨嘴龍媽媽：繞巢踱步，盯到幼龍就抬腳踩 */
export function guardNest(nx: number, nz: number, R: number): Brain {
  let ang = 0.4, see = 0, pause = 2, cd = 0
  return (a, dt) => {
    const g = a.g, p = g.player; cd -= dt; const near = Math.hypot(p.x - nx, p.z - nz) < 15, v = g.hidden || !near ? 0 : sees(a, g, 13, 0.85)
    if (a.state === 'stomp') { a.stop(); a.wantYaw = a.to(p); const u = a.t / 1.15; a.target.pitch = u < 0.75 ? -0.26 * Math.sin(Math.min(1, u / 0.6) * 1.57) : 0.05; if (a.danger && a.danger.left <= 0 && !a.data.did) { a.data.did = true; const d = a.danger; g.audio.play('thud', { x: d.x, z: d.z, vol: 1, rate: 0.75 }); g.addShake(0.75, d.x, d.z); g.fx.dust(d.x, d.z, 1.3, 10, 0.6); if (d.has(p.x, p.z, 0.05)) g.hurt(0.34, d, 3.4) } if (a.t > 1.6) { a.target.pitch = 0; a.threat(null); see = 0.3; cd = 1.6; to(a, 'idle') } }
    else { see = clamp(see + (v > 0 ? v * dt * 0.95 : -dt * 0.35), 0, 1); pause -= dt; const alert = see > 0.3 && v > 0
      if (alert) { a.stop(); a.face(p); a.target.eat = 0.35; a.rig.lookYaw = 0 } else if (pause > 0) { a.stop(); a.target.eat = 0.1; a.rig.lookYaw = Math.sin(a.t * 0.9) * 0.9 } else { const wa = ang + 0.35, x = nx + Math.cos(wa) * R, z = nz + Math.sin(wa) * R; a.target.eat = 0; a.rig.lookYaw = 0; a.go(x, z, a.walk * 0.8); if (Math.hypot(x - a.x, z - a.z) < 3) { ang = wa; if (Math.random() < 0.3) { pause = 2.2 + Math.random() * 2; a.t = 0 } } }
      if (see >= 1 && cd <= 0) { to(a, 'stomp'); a.data.did = false; g.audio.play('honk', { x: a.x, z: a.z, vol: 0.9, rate: 0.85, ref: 20 }); a.threat(new Danger(g.scene, 'circle', p.x, p.z, 0, 1.25, Math.PI, 1.0)) } }
    if (see >= spot.v) { spot.v = see; spot.src = a }
  }
}
/** 帶頭跑的獵物：一直在鏡頭前方跑給你追，越跑越累；拉太遠就停下來回頭叫，跑到畫面外會自己繞回來 */
export function lure(o: { hx: number; hz: number; R: number; k: number | (() => number); snd: string; side?: number; ahead?: number; rate?: number; tire?: number }): Brain {
  let call = 0.6, n = Math.random() * 9, out = 0, w = 0, tired = 0; const sd = o.side ?? 0
  return (a, dt) => { const g = a.g, p = g.player, d = a.dist(p), off = wrap(p.to(a) - g.cy); call -= dt; w += dt; if (!g.playing || g.lock) return; const far = p.S * 26 + 5, near = o.ahead ?? p.S * 13
    if (Math.abs(off) > 0.62) out += dt; else out = Math.max(0, out - dt * 3); a.target.jaw = 0; a.rig.lookYaw = 0
    // 停在前面回頭看：等你靠近
    if (d > far && Math.abs(off) < 0.5 && w > 1.5 || a.state === 'wait' && d > near * 0.95 && Math.abs(off) < 0.62) { if (a.state !== 'wait') { to(a, 'wait'); call = Math.min(call, 0.5) } a.stop(); a.wantYaw = p.to(a) + 0.9; a.rig.lookYaw = clamp(wrap(a.to(p) - a.yaw), -1.2, 1.2); if (call <= 0) { call = 2.2; a.data.jw = 0.7; g.audio.play(o.snd, { x: a.x, z: a.z, vol: 0.9, ref: 18, rate: (o.rate ?? 1) * (0.95 + Math.random() * 0.2) }) } a.data.jw = Math.max(0, (a.data.jw ?? 0) - dt); a.target.jaw = a.data.jw > 0 ? 1 : 0; return }
    if (a.state !== 'flee') to(a, 'flee'); tired = Math.min(1, tired + dt / (o.tire ?? 8))
    // 往鏡頭正前方跑，左右蛇行；快跑出場地就彎回來
    const f = near + 5 + 3 * Math.sin(n + w * 0.7), s = Math.sin(n + w * 1.25) * near * 0.42 + sd * near * smoothK(2.2 - w); let x = p.x + Math.sin(g.cy) * f + Math.cos(g.cy) * s, z = p.z + Math.cos(g.cy) * f - Math.sin(g.cy) * s; const hd = Math.hypot(x - o.hx, z - o.hz); if (hd > o.R) { const k = o.R / hd; x = o.hx + (x - o.hx) * k; z = o.hz + (z - o.hz) * k }
    const L = Math.hypot(x - a.x, z - a.z); if (L < 1.5) { x = a.x + Math.sin(a.yaw) * 4; z = a.z + Math.cos(a.yaw) * 4 } const v = p.run * (typeof o.k === 'number' ? o.k : o.k()) * (1 - tired * 0.62) * (out > 0.8 ? 1.35 : 1); a.go(x, z, d < near * 0.6 ? v * 1.08 : Math.min(v, L * 1.6 + p.sp * 0.75)) }
}
/** 會耍花招的獵物：第一次快撲到時急轉彎甩開你，第二次跳過倒木，第三次才真的追得上 */
export function tricky(o: { hx: number; hz: number; R: number; logs: { x: number; z: number; yaw: number; len: number }[]; onTrick: (n: number) => void; onCaught: () => void }): Brain {
  const fast = lure({ hx: o.hx, hz: o.hz, R: o.R, k: 1.06, snd: 'screech', rate: 1.15, tire: 1e9 }), run = lure({ hx: o.hx, hz: o.hz, R: o.R, k: 1.0, snd: 'screech', rate: 1.15, tire: 5 }), last = lure({ hx: o.hx, hz: o.hz, R: o.R, k: () => lerp(1.04, 0.42, smooth(5.8, 8.8, tt)) * (tt > 12 ? 0.55 : 1), snd: 'screech', rate: 1.15, tire: 1e9 }); let ph = 0, cut = 0, cy = 0, L: (typeof o.logs)[0] | null = null, sd = 1, wait = 0, over = 0, tt = 0
  return (a, dt) => { const g = a.g, p = g.player, d = a.dist(p)
    if (!a.data.trick) { a.data.trick = true; a.onBite = () => { if (a.dead || a.leap || g.time < (a.data.safe ?? 0)) return null
      if (ph === 2 && tt > 6.5) { o.onCaught(); return 'crit' }
      // 咬掉幾根羽毛，牠一個急轉彎甩開
      a.data.safe = g.time + 2.4; cut = 0.95; if (ph === 2) tt = Math.max(tt, 4.4); const side = Math.sin(p.to(a) - p.yaw) >= 0 ? 1 : -1; cy = p.yaw + side * 1.75; a.data.fluff = 14; if (ph === 0) { ph = 1; tt = 0; L = null; o.onTrick(1) } return 'hit' } }
    if (!g.playing || g.lock) return; const fl = a.data.fluff ?? 0; if (fl > 0) { a.data.fluff = fl - 1; g.fx.p(a.x, ground(a.x, a.z) + a.S * 3.2, a.z, { vx: (Math.random() - 0.5) * 2.4, vz: (Math.random() - 0.5) * 2.4, vy: 1 + Math.random() * 1.6, s: 0.07 + Math.random() * 0.06, gs: 0, life: 1.8, a: 0.95, c: fl % 3 ? [0.32, 0.17, 0.08] : [0.62, 0.55, 0.45], g: 1.7 }) }
    if (cut > 0) { cut -= dt; a.target.jaw = cut > 0.55 ? 1 : 0; a.wantYaw = cy; a.yaw += clamp(wrap(cy - a.yaw), -dt * 11, dt * 11); a.wantSp = p.run * 1.25; a.sp = Math.max(a.sp, p.run * 0.9); if (Math.random() < dt * 22) g.fx.dust(a.x, a.z, a.S * 2.6, 2, 0.5); return }
    if (ph === 0) return run(a, dt); /* 追丟了就早點累 */ tt += dt * (ph === 2 && d > 12 ? 2 : 1)
    if (ph === 1 && !over && tt > 10) { ph = 2; tt = 0; o.onTrick(2) }
    if (ph === 1) {
      if (!L && tt < 2.6) return fast(a, dt)
      // 挑一根順路的倒木，衝過去跳過它
      if (!L) { let b = 1e9; for (const l of o.logs) { const q = Math.hypot(l.x - a.x, l.z - a.z), s = Math.abs(q - 19) * 0.8 + Math.abs(wrap(Math.atan2(l.x - p.x, l.z - p.z) - g.cy)) * 9; if (s < b) { b = s; L = l } } const l = L!; sd = (a.x - l.x) * Math.cos(l.yaw) - (a.z - l.z) * Math.sin(l.yaw) >= 0 ? 1 : -1 }
      const l = L!, nx = Math.cos(l.yaw), nz = -Math.sin(l.yaw), q = (a.x - l.x) * nx + (a.z - l.z) * nz, f = (a.x - l.x) * Math.sin(l.yaw) + (a.z - l.z) * Math.cos(l.yaw)
      if (!over) { const ax = l.x + nx * sd * 3.1, az = l.z + nz * sd * 3.1, near = Math.hypot(a.x - ax, a.z - az)
        // 還沒跟上就停在倒木前回頭叫，等人追來再跳給你看
        if (near < 1.4 || q * sd < 2.6 && q * sd > 1 && Math.abs(f) < l.len * 0.4) { if (d > 11 && wait < 4) { wait += dt; a.stop(); a.wantYaw = Math.atan2(-nx * sd, -nz * sd); a.rig.lookYaw = clamp(wrap(a.to(p) - a.yaw), -1.2, 1.2); if (wait % 2 < dt) g.audio.play('screech', { x: a.x, z: a.z, vol: 0.9, ref: 18, rate: 1.15 }); return } a.rig.lookYaw = 0; over = g.time; a.yaw = a.wantYaw = Math.atan2(-nx * sd, -nz * sd); a.jumpTo(a.x - nx * sd * (q * sd + 3), a.z - nz * sd * (q * sd + 3), 0.62, 1.75); a.data.safe = g.time + 1.4; g.audio.play('screech', { x: a.x, z: a.z, vol: 0.9, rate: 1.3 }); g.fx.dust(a.x, a.z, a.S * 3, 6); return }
        a.go(ax, az, p.run * (d < 8 ? 1.15 : 0.98)); return }
      // 跳過去以後往前跑；主角也跳過來（或繞過來）就進最後一段
      a.go(a.x - nx * sd * 6, a.z - nz * sd * 6, p.run * 0.75); const pq = ((p.x - l.x) * nx + (p.z - l.z) * nz) * sd; if (pq < -0.6 || d < 6 || g.time - over > 3.5) { ph = 2; tt = 0; o.onTrick(2) } return }
    last(a, dt) }
}
const smoothK = (x: number) => clamp(x / 2.2)
/** 逃跑的小獵物：蛇行閃躲、越跑越累 */
export function prey(hx: number, hz: number, R: number): Brain {
  const calm = graze(hx, hz, 6); let e = 1, z0 = Math.random() * 9
  return (a, dt) => { const g = a.g, p = g.player, d = a.dist(p); if (a.state === 'idle') { calm(a, dt); if (d < 13 && (p.sp > p.walk * 1.15 || d < 6)) { to(a, 'flee'); a.target.eat = 0; g.audio.play('screech', { x: a.x, z: a.z, vol: 0.7, rate: 1.2, ref: 9 }); for (const o of g.actors) if (o !== a && o.data.prey && !o.dead && o.dist(a) < 9 && o.state === 'idle') { to(o, 'flee'); o.target.eat = 0 } } return }
    e = Math.max(0.55, e - dt * 0.03); let y = Math.atan2(a.x - p.x, a.z - p.z) + Math.sin(a.t * 2.1 + z0) * 0.75; const hd = Math.hypot(a.x - hx, a.z - hz); if (hd > R) y += wrap(Math.atan2(hx - a.x, hz - a.z) - y) * clamp((hd - R) / 14); if (ground(a.x + Math.sin(y) * 5, a.z + Math.cos(y) * 5) < 0.15) y += 1.3
    a.go(a.x + Math.sin(y) * 9, a.z + Math.cos(y) * 9, d > 24 ? 3 : 8.1 * e); if (d > 34) to(a, 'idle') }
}
/** 鴨嘴龍群：受驚一起跑，繞著草原，之後冷靜下來 */
export function herd(cx: number, cz: number, R: number, hx: number, hz: number, k = 1): Brain {
  const calm = graze(hx, hz, 7); let kick = 0
  return (a, dt) => { const g = a.g, p = g.player, d = a.dist(p); kick -= dt
    if (a.state === 'kick') { a.stop(); const u = a.t / 0.75; a.target.pitch = u > 0.8 ? 0.22 : -0.05; if (a.t > 0.75 && !a.data.did) { a.data.did = true; g.audio.play('tailwhoosh', { x: a.x, z: a.z, vol: 0.8 }); const D = a.danger; if (D?.has(p.x, p.z, p.r * 0.5)) g.hurt(0.22, a, 6) } if (a.t > 1.15) { a.target.pitch = 0; a.threat(null); to(a, 'flee') } return }
    if (a.state === 'idle') { calm(a, dt); if (d < 17 && (p.sp > p.walk * 1.2 || d < 9) && !(a.data.quiet && d > 6) || a.data.alarm) { a.data.alarm = false; a.target.eat = 0; to(a, 'flee'); if (Math.random() < 0.5) g.audio.play('honk', { x: a.x, z: a.z, vol: 0.9, ref: 20, rate: 0.95 + Math.random() * 0.2 }); for (const o of g.actors) if (o.kind === 'edmonto' && o.state === 'idle' && o.dist(a) < 40) o.data.alarm = true } return }
    const q = Math.atan2(a.z - cz, a.x - cx) + (a.data.dir ?? 1) * 0.55, r = R + ((a.data.o ?? 0) as number); let tx = cx + Math.cos(q) * r, tz = cz + Math.sin(q) * r; if (d < 12) { tx += ((a.x - p.x) / d) * 14; tz += ((a.z - p.z) / d) * 14 }
    a.go(tx, tz, a.run * k * (d < 30 ? 1 : 0.6)); if (a.t > 9 && d > 30) to(a, 'idle')
    if (a.data.kicks && kick <= 0 && d < a.S * 7.5 && a.zone(p) === 'rear') { kick = 4.6; a.data.did = false; to(a, 'kick'); const b = ahead(a, -a.S * 3.4); a.threat(new Danger(g.scene, 'circle', b.x, b.z, 0, a.S * 2.9, Math.PI, 0.75)) }
  }
}
/** 三角龍：低頭刨地 → 直線衝撞 → 煞車時露出側面 */
export function charger(o: { hp: number; dmg: number; R?: number; guard?: { x: number; z: number; r: number }; every?: number; grap?: boolean; onHp?: (f: number) => void; onDown?: () => void }): Brain {
  const R = o.R ?? 27; let cd = 1.6, run = 0; const calm = graze(o.guard?.x ?? 0, o.guard?.z ?? 0, 6)
  return (a, dt) => { if (a.dead) return; /* 瞄準到一半被打倒 */
    const g = a.g, p = g.player, d = a.dist(p); if (!a.data.init) { a.data.init = true; a.hp = a.max = o.hp; a.data.grap = !!o.grap
      a.onBite = (z) => { const rec = a.state === 'rec' || a.stun > 0; if (z === 'front' && !rec) { if (!o.grap || a.state !== 'turn' && a.state !== 'aim' || g.time - (a.data.gt ?? -99) < 8) return 'block'; g.grapple(a, 0.135, (ok) => { a.data.gt = g.time; a.data.recT = 3; a.solid = true; to(a, ok ? 'rec' : 'turn'); cd = 1.4 }); return 'lock' } if (a.state === 'charge') return null; const dm = rec && z !== 'front' ? 2 : 1; a.hp -= dm; o.onHp?.(a.hp / a.max); g.audio.play('bellow', { x: a.x, z: a.z, vol: 0.8, rate: 1.1 }); if (a.hp <= 0) { a.threat(null); a.dead = true; o.onDown?.() } else if (!rec) { a.threat(null); to(a, 'turn'); cd = 0.7 } else if (shove(a)) { a.target.jaw = 0; to(a, 'turn'); cd = 1.3 } return dm > 1 ? 'crit' : 'hit' }
      a.data.onRoar = () => { if (a.state === 'aim' || a.state === 'turn' || a.state === 'idle') { a.threat(null); a.stun = 2.1; to(a, 'rec'); a.data.recT = 2.2; a.target.lower = 0; return true } return false } }
    if (a.state === 'idle') { if (o.guard) { calm(a, dt); if (Math.hypot(p.x - o.guard.x, p.z - o.guard.z) < o.guard.r && d < 26) { a.target.eat = 0; to(a, 'turn') } } else if (d < 34) { to(a, 'turn'); a.target.eat = 0; g.audio.play('bellow', { x: a.x, z: a.z, vol: 1, rate: 0.8, ref: 26 }) } return }
    if (a.state === 'turn') { a.target.lower = 0.25; cd -= dt; a.face(p); a.wantSp = d > 17 ? a.walk * 1.5 : 0; if (o.guard && d > 40) { to(a, 'idle'); a.target.lower = 0 } if (cd <= 0 && d < R * 0.95 && Math.abs(wrap(a.to(p) - a.yaw)) < 0.35) { to(a, 'aim'); a.data.open = 0; g.audio.play('growl', { x: a.x, z: a.z, vol: 0.9, rate: 1.1 }); a.threat(new Danger(g.scene, 'lane', a.x, a.z, a.yaw, R, a.r * 1.25, 1.2)) } }
    else if (a.state === 'aim') { a.stop(); a.target.lower = 1; const D = a.danger!; if (D.left > 0.5) { a.face(p); D.set(a.x, a.z, a.yaw) } else a.wantYaw = a.yaw; if (Math.random() < dt * 5) { const b = ahead(a, a.S * 1.6); g.fx.dust(b.x, b.z, 1.1, 3) } if (D.left <= 0) { to(a, 'charge'); run = 0; a.sp = a.run * 0.55; a.solid = false; g.audio.play('bellow', { x: a.x, z: a.z, vol: 0.9, rate: 1.2 }) } }
    else if (a.state === 'charge') { const s0 = a.sp; a.wantSp = a.run * 1.12; a.wantYaw = a.yaw; run += a.sp * dt; const f = ahead(a, a.front * 0.8); if (Math.hypot(f.x - p.x, f.z - p.z) < p.r + a.r * 1.15 + 0.3 && !p.leap) g.hurt(o.dmg, a, 11 * Math.sqrt(p.S)); g.addShake(0.06 * dt * 60 * 0.3, a.x, a.z); if (run > R * 0.92 || (run > 9 && past(a) > 6) || (a.t > 0.5 && s0 < 2.5)) { a.threat(null); to(a, 'rec'); a.solid = true; a.data.recT = 3.3 + (a.data.open ? 1.1 : 0); g.fx.dust(a.x, a.z, a.S * 2.2, 9, 0.5) } }
    else if (a.state === 'rec') { a.wantSp = 0; a.target.lower = 0.45; a.target.jaw = 0.5; if (a.t > a.data.recT) { a.target.jaw = 0; to(a, 'turn'); cd = o.every ?? 1.5 } }
  }
}
/** 甲龍：慢慢轉身把尾巴對著你，靠近就橫掃；掃完有空檔 */
export function clubber(o: { hp: number; dmg: number; onHp?: (f: number) => void; onDown?: () => void }): Brain {
  let cd = 1.2, side = 1
  return (a, dt) => { if (a.dead) return; /* 瞄準到一半被打倒 */
    const g = a.g, p = g.player, d = a.dist(p); if (!a.data.init) { a.data.init = true; a.hp = a.max = o.hp; a.onBite = () => { const rec = a.state === 'rec'; if (!rec) { cd = Math.min(cd, 0.5); return 'armor' } a.hp -= 2; o.onHp?.(a.hp / a.max); g.audio.play('bellow', { x: a.x, z: a.z, vol: 0.8, rate: 0.75 }); if (a.hp <= 0) { a.threat(null); a.dead = true; o.onDown?.() } else if (shove(a)) { a.target.jaw = 0; to(a, 'turn'); cd = 1.2 } return 'crit' }; a.data.onRoar = () => { if (a.state !== 'turn') return false; a.data.slow = 1.6; return true } }
    a.data.slow = Math.max(0, (a.data.slow ?? 0) - dt)
    if (a.state === 'idle') { a.target.eat = 0.7; a.stop(); if (d < 24) { a.target.eat = 0; to(a, 'turn'); g.audio.play('bellow', { x: a.x, z: a.z, vol: 1, rate: 0.62, ref: 26 }) } return }
    if (a.state === 'turn') { cd -= dt * (a.data.slow ? 0.25 : 1); a.wantYaw = a.data.slow ? a.yaw : a.to(p) + Math.PI; a.target.lower = 0.5; a.target.tailLift = 0.5; a.target.tailSwing = Math.sin(a.t * 2.2) * 0.35; a.stop(); const back = Math.abs(wrap(a.to(p) + Math.PI - a.yaw)); if (!a.data.slow && cd <= 0 && d < 12.5 && back < 1.1) { to(a, 'wind'); side = Math.random() < 0.5 ? 1 : -1; a.data.open = 0; g.audio.play('growl', { x: a.x, z: a.z, rate: 0.9, vol: 0.8 }); a.threat(new Danger(g.scene, 'arc', a.x, a.z, a.yaw + Math.PI, 11.5, 1.2, 1.15)) } }
    else if (a.state === 'wind') { a.stop(); a.target.tailSwing = -side * Math.min(1.15, a.t * 1.6); a.target.tailLift = 0.2; a.wantYaw = a.yaw; const D = a.danger!; if (D.left <= 0.12 && !a.data.wh) { a.data.wh = true; g.audio.play('tailwhoosh', { x: a.x, z: a.z, vol: 1 }) } if (D.left <= 0) { a.data.wh = false; if (D.has(p.x, p.z, p.r * 0.5)) g.hurt(o.dmg, a, 11); a.threat(null); to(a, 'swing'); const b = ahead(a, -a.S * 6); g.fx.dust(b.x, b.z, 2.4, 9, 0.55); g.addShake(0.35, b.x, b.z) } }
    else if (a.state === 'swing') { a.target.tailSwing = side * 1.25; if (a.t > 0.42) { to(a, 'rec'); a.data.recT = 2.7 + (a.data.open ? 1.1 : 0) } }
    else if (a.state === 'rec') { a.stop(); a.target.tailSwing = damp(a.target.tailSwing ?? 0, 0, 1.6, dt); a.target.tailLift = -0.35; a.target.lower = 0; a.target.jaw = 0.5; if (a.t > a.data.recT) { a.target.jaw = 0; cd = 0.9; to(a, 'turn') } }
  }
}
/** 敵對暴龍：撲咬、衝撞、怒吼對決，三段變化 */
export function rival(o: { hp: number; onHp: (f: number) => void; onDown: () => void; onRoarOff: (a: Actor) => void }): Brain {
  let cd = 1.5, last = '', combo = 0, roars = 0, run = 0
  return (a, dt) => { if (a.dead) return; /* 瞄準到一半被打倒 */ const ph0 = () => 3 - Math.ceil((a.hp / a.max) * 3)
    const g = a.g, p = g.player, d = a.dist(p); if (!a.data.init) { a.data.init = true; a.hp = a.max = o.hp
      a.onBite = (z) => { const rec = a.state === 'rec' || a.stun > 0; if (a.state === 'charge' || a.state === 'roaroff') return null; /* 剛開打時搶先咬到就是咬到，角力留到後面 */ const first = a.state === 'bite' && z === 'front' && a.hp > a.max * 0.87; if (first) { a.threat(null); a.strikeT = -1; a.target.strike = a.target.jaw = 0; to(a, 'rec'); a.data.recT = 1.1 } else if (a.state === 'bite' && z === 'front') { if (g.time - (a.data.gt ?? -99) < 7) return 'block'; a.data.gt = g.time; g.grapple(a, 0.13 + ph0() * 0.012, (ok) => { a.data.recT = 2.7; a.data.gt = g.time; to(a, ok ? 'rec' : 'stalk'); cd = 1 }); return 'lock' } const dm = rec || first ? 2 : 1; a.hp -= dm; o.onHp(a.hp / a.max); g.audio.play('growl', { x: a.x, z: a.z, vol: 0.9, rate: 1.2 }); if (a.hp <= 0) { a.threat(null); a.dead = true; o.onDown() } else if (rec) { if (shove(a)) { a.target.jaw = 0; a.target.lower = 0; to(a, 'stalk'); cd = 1.1 } } else { cd = Math.min(cd, 0.55) } return dm > 1 ? 'crit' : 'hit' }
      a.data.onRoar = () => { if (a.state === 'roaroff') { a.data.won = true; return true } else if (a.state === 'aim' || a.state === 'bite') { a.threat(null); a.stun = 1.5; a.data.recT = 1.6; to(a, 'rec'); return true } return false } }
    const f = a.hp / a.max, ph = f > 0.67 ? 0 : f > 0.34 ? 1 : 2
    if (a.state === 'idle') { a.stop(); a.face(p); return }
    if (a.state === 'stalk') { cd -= dt; const an = wrap(a.to(p) - a.yaw); if (d > 11) a.go(p.x, p.z, d > 20 ? a.run * 0.75 : a.walk * 1.3); else { a.face(p); a.wantSp = d < 7 ? 0 : a.walk * 0.5 }
      if (ph > roars && a.t > 0.6) { roars = ph; g.unqueue(); to(a, 'roaroff'); a.data.won = false; a.roar(2.6, 'roar_rival', 1); g.roarWave(a, 0); g.addShake(0.6); o.onRoarOff(a); return }
      if (cd <= 0 && Math.abs(an) < 0.5) { if (ph > 0 && last !== 'c' && d > 8 && d < 24) { last = 'c'; to(a, 'aim'); a.data.open = 0; g.audio.play('growl', { x: a.x, z: a.z, vol: 1, rate: 0.9 }); a.threat(new Danger(g.scene, 'lane', a.x, a.z, a.yaw, 25, a.r * 1.5, 1.05)) } else if (d < 11.5) { last = 'b'; combo = ph === 2 ? 1 : 0; to(a, 'bite'); a.data.open = 0; g.audio.play('growl', { x: a.x, z: a.z, vol: 0.8, rate: 1.1 }); a.threat(new Danger(g.scene, 'arc', a.x, a.z, a.yaw, 9.2, 0.62, ph === 2 ? 0.82 : 0.98)) } else if (cd < -3) last = '' } }
    else if (a.state === 'bite') { a.stop(); const D = a.danger!; if (D.left > 0.42) { a.face(p); D.set(a.x, a.z, a.yaw) } else a.wantYaw = a.yaw; a.target.strike = -0.5; a.target.jaw = 0.8; if (D.left < 0.3 && a.strikeT < 0) { a.strike(); a.target.strike = a.target.jaw = 0 } if (a.strikeT > 0.2 && D.left < 0.25 && D.left > -0.02) { const v = 11 * dt; a.x += Math.sin(a.yaw) * v; a.z += Math.cos(a.yaw) * v } if (D.left <= 0) { g.audio.play('snap', { x: a.x, z: a.z, vol: 1 }); if (D.has(p.x, p.z, p.r * 0.4)) g.hurt(0.24, a, 9); a.threat(null); if (combo > 0) { combo--; to(a, 'bite'); a.data.open = 0; a.threat(new Danger(g.scene, 'arc', a.x, a.z, a.yaw, 9.2, 0.7, 0.95)) } else { to(a, 'rec'); a.data.recT = 1.9 + (a.data.open ? 1.2 : 0) } } }
    else if (a.state === 'aim') { a.stop(); a.target.crouch = 0.35; const D = a.danger!; if (D.left > 0.45) { a.face(p); D.set(a.x, a.z, a.yaw) } else a.wantYaw = a.yaw; if (D.left <= 0) { a.target.crouch = 0; to(a, 'charge'); run = 0; a.sp = a.run * 0.6; a.solid = false; a.target.jaw = 1.2 } }
    else if (a.state === 'charge') { a.wantSp = a.run * 1.5; a.sp = Math.min(a.wantSp, a.sp + dt * 14); a.wantYaw = a.yaw; run += a.sp * dt; const h = ahead(a, a.front * 0.8); if (Math.hypot(h.x - p.x, h.z - p.z) < p.r + a.r * 1.25 + 0.4 && !p.leap) g.hurt(0.28, a, 12); if (run > 23 || (run > 9 && past(a) > 6)) { a.threat(null); a.solid = true; a.target.jaw = 0; to(a, 'rec'); a.data.recT = 2.4 + (a.data.open ? 1.2 : 0); g.fx.dust(a.x, a.z, 2.4, 9, 0.5) } }
    else if (a.state === 'roaroff') { a.stop(); a.face(p); if (a.data.won && a.t > 0.4) { a.roarT = -1; a.stun = 3.2; a.data.recT = 3.4; to(a, 'rec'); g.hud.pop('roar', 'good') } else if (a.t > 3.6 && g.coach.done('counter')) { g.coach.slip('counter'); g.hurt(0.12, a, 6); g.hud.pop('roar', 'bad'); to(a, 'stalk'); cd = 1 } }
    else if (a.state === 'rec') { a.stop(); a.target.jaw = 0.45; a.target.lower = 0.35; if (a.t > a.data.recT) { a.target.jaw = 0; a.target.lower = 0; to(a, 'stalk'); cd = ph === 2 ? 0.5 : 0.95 } }
  }
}
/** 成年階段的迅猛龍：圍著轉、趁機輕咬，怕怒吼 */
export function pest(o: { cx: number; cz: number; away: () => void }): Brain {
  let q = Math.random() * TAU, cd = 3 + Math.random() * 4
  return (a, dt) => {
    const g = a.g, p = g.player, d = a.dist(p); if (!a.data.init) { a.data.init = true; const out = () => { if (a.state === 'out') return; to(a, 'out'); a.target.eat = 0; g.audio.play('screech', { x: a.x, z: a.z, vol: 0.8, rate: 0.95 + Math.random() * 0.4, ref: 16 }); o.away(); return true }; a.data.onRoar = out; a.onBite = () => { if (!g.coach.done('roar')) { p.data.skillGlow = true; return null } out(); a.kx *= 0; return 'hit' } }
    if (a.state === 'out') { const y = Math.atan2(a.x - p.x, a.z - p.z) + Math.sin(a.t * 3 + q) * 0.4; a.target.lower = 0; a.go(a.x + Math.sin(y) * 9, a.z + Math.cos(y) * 9, 8.5); if (a.t > 9 || d > 75) { a.dead = true; g.remove(a) } return }
    cd -= dt; if (d > 16) { q += dt * 0.12; const x = o.cx + Math.cos(q) * 4.2, z = o.cz + Math.sin(q) * 4.2; if (Math.hypot(x - a.x, z - a.z) > 1.2) { a.target.eat = 0; a.go(x, z, a.walk) } else { a.stop(); a.target.eat = 0.7 } return }
    a.target.eat = 0; q += dt * 0.5 * (a.data.dir ?? 1); const R = cd < 0 ? 1 : 7.5, x = p.x + Math.cos(q) * R, z = p.z + Math.sin(q) * R; a.go(x, z, cd < 0 ? 7 : 4.4); if (Math.random() < dt * 0.25) g.audio.play('chatter', { x: a.x, z: a.z, vol: 0.6, ref: 12 }); if (cd < 0 && a.gap(p.x, p.z) < p.r + a.S * 2.2) { a.strike(); g.hurt(0.05, a, 0.5); cd = 5 + Math.random() * 3 } else if (cd < -3) cd = 3
  }
}
/** 跟著某隻走 */
export function follow(t: () => Actor, off: number, side: number): Brain { return (a) => { const p = t(), s = Math.sin(p.yaw), c = Math.cos(p.yaw), x = p.x - s * off + c * side, z = p.z - c * off - s * side, d = Math.hypot(x - a.x, z - a.z); if (d > a.r * 2 + 0.6) a.go(x, z, Math.min(6.8, a.walk + d * 0.7)); else { a.stop(); a.rig.lookYaw = Math.sin(a.t * 0.7 + side) * 0.7; a.rig.lookPitch = 0.4 } } }

/** 可以被驅趕的似鳥龍：永遠往玩家的反方向跑，彼此靠攏；怒吼會讓牠們直線狂奔 */
export function driven(o: { cx: number; cz: number; R: number; tx?: number; tz?: number }): Brain {
  let calm = graze(o.cx, o.cz, 9), panic = 0, still = 0; const w = Math.random() * 9
  return (a, dt) => { const g = a.g, p = g.player, d = a.dist(p); panic = Math.max(0, panic - dt); a.data.onRoar ??= () => { panic = 2.6; a.data.alarm = true; return true }
    if (a.state === 'idle') { calm(a, dt); if (d < 26 && p.sp > p.walk * 1.05 || d < 15 || a.data.alarm) { a.data.alarm = false; a.target.eat = 0; a.target.jaw = 0; to(a, 'flee'); g.audio.play(Math.random() < 0.5 ? 'squawk1' : 'squawk2', { x: a.x, z: a.z, vol: 0.7, ref: 14, rate: 0.9 + Math.random() * 0.3 }); for (const q of g.actors) if (q.kind === 'ornitho' && q !== a && !q.dead && q.dist(a) < 16 && q.state === 'idle') q.data.alarm = true } return }
    let y = Math.atan2(a.x - p.x, a.z - p.z), sx = 0, sz = 0, n = 0; for (const q of g.actors) if (q.kind === 'ornitho' && q !== a && !q.dead) { const e = q.dist(a); if (e < 24) { sx += q.x; sz += q.z; n++ } if (e < 2.4) { y += Math.sign(wrap(q.to(a) - y)) * 0.25 } } if (n) y += wrap(Math.atan2(sx / n - a.x, sz / n - a.z) - y) * (panic > 0 ? 0.12 : 0.26)
    // 逃命時會往樹叢鑽：方向大致對了就幫一把，趕起來才順
    if (o.tx !== undefined) { const h = wrap(Math.atan2(o.tx - a.x, o.tz! - a.z) - y); if (Math.abs(h) < 2 && Math.hypot(o.tx - a.x, o.tz! - a.z) > 2.5) y += h * 0.5 }
    const hd = Math.hypot(a.x - o.cx, a.z - o.cz); if (hd > o.R) y += wrap(Math.atan2(o.cx - a.x, o.cz - a.z) - y) * clamp((hd - o.R) / 12) * 0.9; if (ground(a.x + Math.sin(y) * 6, a.z + Math.cos(y) * 6) < 0.05) y += Math.sin(w) > 0 ? 1.3 : -1.3; y += Math.sin(a.t * 1.3 + w) * 0.12
    const v = panic > 0 ? a.run : d < 13 ? a.run * 0.86 : d < 24 ? a.run * 0.62 : d < 34 ? a.run * 0.4 : 0; still = v ? 0 : still + dt; a.go(a.x + Math.sin(y) * 9, a.z + Math.cos(y) * 9, v); if (still > 1.6) { still = 0; calm = graze(a.x, a.z, 8); to(a, 'idle') } }
}
/** 跟著爸媽出門的孩子：落後太多就全力追，走散時從鏡頭外補回來 */
export function kid(off: number, side: number): Brain { return (a) => { const g = a.g, p = g.player, s = Math.sin(p.yaw), c = Math.cos(p.yaw), k = 0.6 + p.S * 0.4, x = p.x - s * off * k + c * side * k, z = p.z - c * off * k - s * side * k, d = Math.hypot(x - a.x, z - a.z); if (d > 60 && !g.cine) { a.place(p.x - Math.sin(g.cy) * 26, p.z - Math.cos(g.cy) * 26, p.yaw); return } if (d > 1.4 + a.r * 2) a.go(x, z, Math.min(9.4, Math.max(a.walk, p.sp * 0.95) + Math.max(0, d - 2) * 0.55)); else { a.stop(); a.rig.lookYaw = Math.sin(a.t * 0.7 + side) * 0.7; a.rig.lookPitch = a.S < 0.4 ? 0.3 : 0 } } }
