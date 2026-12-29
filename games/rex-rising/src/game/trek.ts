import * as THREE from 'three'
import { G, clamp, lerp, smooth, wrap, damp, TAU } from '../core/g'
import { ground } from '../world/terrain'
import { RX, PLAIN, DEN2, bigZ } from '../world/south'
import { Danger } from './fx'
import { Cancel, type Game } from './game'
import type { Missions } from './missions'
import type { Actor, Kind } from './actor'
import * as B from './brains'
import { save, meet, win, claimReunion, saveEcho } from './save'
import { buzz } from '../core/haptic'
/** 第三章「大遷徙」：渡河 → 雷雨夜 → 孩子的家 → 南方巨龍。新動作：叼起孩子（可以游泳）、和孩子夾擊 */
export const TREK_NAMES = ['渡河', '雷雨夜', '孩子的家', '南方巨龍', '歸隊', '回聲']
const [PX, PZ] = PLAIN, [SX, SZ] = DEN2
const to = (a: Actor, s: string) => { a.state = s; a.t = 0 }
const ahead = (a: { x: number; z: number; yaw: number }, d: number, side = 0) => ({ x: a.x + Math.sin(a.yaw) * d + Math.cos(a.yaw) * side, z: a.z + Math.cos(a.yaw) * d - Math.sin(a.yaw) * side })
/** 離巢最久的孩子的名字；還沒有孩子離巢的人，用預設的 */
export const elder = () => save.h.fam.grown[0]?.n ?? '阿嶽'
// ---------------------------------------------------------------- 恐龍的行為
/** 古鱷：浮在水面只露背脊。有人下水就靠過來，先在水面亮出一道預告，再整隻撲過去；撲空會愣住，這時可以咬 */
export function croc(o: { hx: number; hz: number; dmg?: number; wait?: number; hp?: number }): B.Brain {
  let cd = o.wait ?? 0.6, hit = false; const w = Math.random() * 9, wet = (x: number, z: number, m = -1.1) => ground(x, z) < m
  return (a, dt) => { const g = a.g, p = g.player, d = a.dist(p), T = a.data; cd -= dt
    if (!T.init) { T.init = true; a.hp = a.max = o.hp ?? 2; T.y = T.y1 = -0.3; a.onBite = () => { if (a.state === 'gone') return null; a.hp--; a.threat(null); g.audio.play('mosa', { x: a.x, z: a.z, vol: 0.6, rate: 1.7 }); g.fx.splash(a.x, a.z, 2.2); if (a.hp <= 0) { to(a, 'gone'); a.leap = null; a.target.jaw = 0; g.hud.pop('claw', 'good'); g.hp = Math.min(1, g.hp + 0.15) } else { to(a, 'rest'); a.t = 1 } return 'crit' } }
    const pw = wet(p.x, p.z, -0.7) || !!p.leap && d < 16
    if (a.state === 'idle' || a.state === 'stalk') { a.target.jaw = 0; T.roll = 0; let x = o.hx + Math.sin(a.t * 0.21 + w) * 9, z = o.hz + Math.cos(a.t * 0.33 + w) * 2.5, sp = 1.6; if (pw && d < 46) { x = p.x; z = p.z; sp = d > 13 ? 6.2 : 2.4; T.y = -0.42 } else T.y = -0.26; a.wantYaw = Math.atan2(x - a.x, z - a.z); const n = ahead(a, 4.5); a.wantSp = wet(n.x, n.z) ? sp : 0.4; if (!wet(n.x, n.z) && !pw) a.wantYaw += 1.2
      if (Math.random() < dt * 9) { const q = ahead(a, -2 - Math.random() * 3); g.fx.p(q.x, 0.05, q.z, { s: 0.5, gs: 1.1, life: 0.9, a: 0.3, c: [0.75, 0.82, 0.82] }) }
      if (pw && d < 15 && cd <= 0 && !g.lock) { to(a, 'aim'); hit = false; a.threat(new Danger(g.scene, 'lane', a.x, a.z, a.to(p), 15, 1.7, 1.25)); g.audio.play('growl', { x: a.x, z: a.z, vol: 0.8, rate: 0.75 }) } return }
    if (a.state === 'aim') { a.stop(); T.y = -0.75; const D = a.danger!; if (D.left > 0.55) { const lead = 0.4, y = Math.atan2(p.x + Math.sin(p.yaw) * p.sp * lead - a.x, p.z + Math.cos(p.yaw) * p.sp * lead - a.z); a.wantYaw = y; D.set(a.x, a.z, y) } if (Math.random() < dt * 24) { const q = ahead(a, Math.random() * 3); g.fx.p(q.x, 0.05, q.z, { s: 0.35, gs: 0.7, life: 0.6, a: 0.5, c: [0.8, 0.86, 0.86] }) }
      if (D.left <= 0) { to(a, 'lunge'); a.yaw = a.wantYaw = D.yaw; a.target.jaw = 1.8; T.y0 = -0.7; let L = 13; while (L > 4 && !wet(a.x + Math.sin(a.yaw) * L, a.z + Math.cos(a.yaw) * L, -0.2)) L--; a.jumpTo(a.x + Math.sin(a.yaw) * L, a.z + Math.cos(a.yaw) * L, 0.55, 1.5); g.fx.splash(a.x, a.z, 3); g.audio.play('bigsplash', { x: a.x, z: a.z, vol: 0.8, rate: 1.25 }) } return }
    if (a.state === 'lunge') { const q = ahead(a, 2.4); if (!hit && a.t < 0.6 && Math.hypot(q.x - p.x, q.z - p.z) < p.r + 1.5 && !p.leap) { hit = true; g.hurt(o.dmg ?? 0.14, a, 8) } if (a.t > 0.25) a.target.jaw = 0.2; if (a.t > 0.62) { a.threat(null); to(a, 'rest'); g.fx.splash(a.x, a.z, 2.6) } return }
    if (a.state === 'rest') { a.stop(); T.y = -0.05; T.thrash = 5; a.target.jaw = 0.7 + Math.sin(a.t * 7) * 0.3; if (a.t > 2.1) { T.thrash = 0; to(a, 'stalk'); cd = 2.1 } return }
    if (a.state === 'gone') { T.roll = damp(T.roll ?? 0, 2.6, 2, dt); T.y = -3.4; a.wantSp = 3; a.data.safe = 1e9; if (a.t > 3) g.later(0, () => { if (g.actors.includes(a)) g.remove(a) }) }
  }
}
/** 雷打在地上：先亮圈，再一道閃電劈下來，旁邊的樹會倒 */
export function bolt(g: Game, x: number, z: number, dur = 1.5, dmg = 0.16) {
  const d = new Danger(g.scene, 'circle', x, z, 0, 5.2, Math.PI, dur, 0xbfd8ff); g.hazards.add(d); const end = () => { g.hazards.delete(d); d.end() }; let t0 = g.time
  void g.until(() => { d.update(Math.max(0, g.time - t0)); t0 = g.time; return d.left <= 0 }).then(() => { const c = g.cam.position; end(); g.weather.strike(c, Math.atan2(x - c.x, z - c.z), Math.max(12, Math.hypot(x - c.x, z - c.z))); g.audio.play('bomb', { x, z, vol: 1, ref: 30, rate: 1.2 }); g.addShake(0.6, x, z); buzz('heavy'); g.fx.spark(x, ground(x, z) + 0.6, z, 3, [3.2, 3.6, 4.6], 22); g.fx.dust(x, z, 3, 12, 0.6); const p = g.player; if (Math.hypot(p.x - x, p.z - z) < 5.2 + p.r * 0.4) g.hurt(dmg, { x, z }, 7); let n = 0; g.plants.near(x, z, 9, (t) => { if (n++ < 1 && t.kind.name !== 'fern') { g.plants.break(t, t.x - x || 1, t.z - z || 1, 5); g.audio.play('treefall', { x: t.x, z: t.z, vol: 0.9, ref: 26 }) } }) }).catch((e) => { end(); if (!(e instanceof Cancel)) throw e })
}
/** 一群埃德蒙頓龍從旁邊衝過去：先亮出那一條，再跑 */
export function rushing(g: Game, x: number, z: number, y: number, n = 7, dmg = 0.16, L = 74, dur = 1.9) {
  const s = ahead({ x, z, yaw: y }, -L / 2), d = new Danger(g.scene, 'lane', s.x, s.z, y, L, 4.6, dur), end = () => { g.hazards.delete(d); d.end() }; g.hazards.add(d); g.audio.play('honk', { x: s.x, z: s.z, vol: 1, ref: 40 })
  const H = Array.from({ length: n }, (_, i) => { const q = ahead({ ...s, yaw: y }, -i * 3.4, (i % 3 - 1) * 3), h = g.spawn('edmonto', 0.85 + (i % 3) * 0.08, q.x, q.z, y); h.solid = false; h.swims = true; h.brain = null; return h }); let hit = false, t0 = g.time
  void g.until(() => { d.update(Math.max(0, g.time - t0)); t0 = g.time; return d.left <= 0 }).then(async () => { const p = g.player; for (const h of H) { h.sp = h.run * 0.8; h.brain = (a) => { a.wantYaw = y; a.wantSp = a.run * 1.15; if (!hit && a.gap(p.x, p.z) < p.r * 0.6 && !p.leap) { hit = true; g.hurt(dmg, a, 9) } if (Math.random() < 0.02) g.addShake(0.12, a.x, a.z) } } await g.wait(0.4); g.hazards.delete(d); await g.wait(5); d.end(); for (const h of H) if (g.actors.includes(h)) g.remove(h) }).catch((e) => { end(); if (!(e instanceof Cancel)) throw e })
}
/** 夾擊的對手：一次只盯著一個。盯著孩子時側面全露；怒吼可以把牠引過來，閃開之後換孩子撲上去 */
export function torn(o: { mate: Actor; hp: number; dmg: number; first?: 'mate' | 'me'; onHp: (f: number) => void; onDown: () => void; onTurn?: (me: boolean) => void }): B.Brain {
  const R = 27; let me = o.first === 'me', cd = 1.2, run = 0, taunt = 0, bit = 0, hit = false
  const edge = (a: Actor) => Math.hypot(a.x - PX - 8, (a.z - PZ) * 1.6)
  const swap = (a: Actor, m: boolean) => { if (me !== m) { me = m; o.onTurn?.(m) } a.data.me = m }
  const need = (a: Actor) => !a.g.coach.done('taunt')
  const last = (a: Actor) => a.hp <= 1 && need(a)
  const take = (a: Actor, n: number) => { const g = a.g; a.hp = Math.max(need(a) ? 1 : 0, a.hp - n); /* 還沒學會把牠引過來：留一口氣 */ a.hurtT = 0.3; o.onHp(Math.max(0, a.hp) / a.max); g.audio.play('bellow', { x: a.x, z: a.z, vol: 0.8, rate: 1.1 }); if (a.hp <= 0 && !a.dead) { a.threat(null); a.dead = true; o.onDown() } }
  return (a, dt) => { if (a.dead) return; const g = a.g, p = g.player, k = o.mate, T = me ? p : k; taunt -= dt
    if (!a.data.init) { a.data.init = true; a.hp = a.max = o.hp; a.data.me = me; a.onBite = (z) => { const open = a.state === 'rec' || a.stun > 0; if (z === 'front' && !open) return 'block'; if (a.state === 'charge') return null; const n = z !== 'front' && (open || !me) ? 2 : 1; bit += n; take(a, n); if (!a.dead && bit >= 4 && !last(a)) { bit = 0; a.stun = 0; swap(a, true); a.threat(null); to(a, 'turn'); cd = 0.9; g.later(0.3, () => { if (!a.dead) { p.knock(a, 14); g.addShake(0.3); g.audio.play('thud', { vol: 0.7, rate: 0.8 }) } }) } return n > 1 ? 'crit' : 'hit' }
      a.data.onRoar = () => { swap(a, true); taunt = 7; bit = 0; if (a.state !== 'charge' && a.state !== 'rec') { a.threat(null); to(a, 'turn'); cd = 0.7 } return true } }
    /* 孩子：對手盯著我時就從後面繞過去；盯著牠時一邊吼一邊閃 */
    if (k.brain === null && !k.leap && a.state !== 'grab') { const y = a.yaw + (me ? Math.PI : 0) + Math.sin(g.time * 0.5) * 0.5, D = a.S * (me ? 7 : 9.5); if (Math.hypot(a.x + Math.sin(y) * D - k.x, a.z + Math.cos(y) * D - k.z) > 2.4) k.go(a.x + Math.sin(y) * D, a.z + Math.cos(y) * D, k.run * 0.75); else { k.stop(); k.face(a) } }
    if (a.state === 'idle') to(a, 'turn')
    if (a.state === 'turn' && me && taunt <= 0 && last(a)) swap(a, false)
    if (a.state === 'turn') { a.target.lower = 0.25; cd -= dt; const off = edge(a) > 30 && cd > -7; if (off) a.go(PX + 8, PZ, a.run * 0.6); else a.face(T); const d = a.dist(T); if (!off) a.wantSp = d > 15 ? a.walk * 1.8 : 0; if (!off && cd <= 0 && d < R && Math.abs(wrap(a.to(T) - a.yaw)) < 0.35) { to(a, 'aim'); g.audio.play('growl', { x: a.x, z: a.z, vol: 0.9, rate: 1.1 }); a.threat(new Danger(g.scene, 'lane', a.x, a.z, a.yaw, R, a.r * 1.25, me ? 1.2 : 2.6, me ? undefined : 0xc9a06a)); if (!me) k.roar(1.4, 'roar', 0.5) } }
    else if (a.state === 'aim') { a.stop(); a.target.lower = 1; const D = a.danger!; if (D.left > 0.5) { a.face(T); D.set(a.x, a.z, a.yaw) } if (Math.random() < dt * 5) { const b = ahead(a, a.S * 1.6); g.fx.dust(b.x, b.z, 1.1, 3) } if (D.left < 0.3 && !me && !k.leap) k.jumpTo(k.x + Math.cos(a.yaw) * 7, k.z - Math.sin(a.yaw) * 7, 0.5, 0.8); if (D.left <= 0) { to(a, 'charge'); run = 0; hit = false; a.sp = a.run * 0.55; a.solid = false; g.audio.play('bellow', { x: a.x, z: a.z, vol: 0.9, rate: 1.2 }) } }
    else if (a.state === 'charge') { a.wantSp = a.run * 1.12; a.wantYaw = a.yaw; run += a.sp * dt; const f = ahead(a, a.front * 0.8); if (!hit && Math.hypot(f.x - p.x, f.z - p.z) < p.r + a.r * 1.15 + 0.3 && !p.leap) { hit = true; g.hurt(o.dmg, a, 12) } if (run > R * 0.9 || a.t > 0.6 && a.sp < 2.5 || run > 6 && edge(a) > 40 && Math.sin(a.yaw) * (a.x - PX - 8) + Math.cos(a.yaw) * (a.z - PZ) * 1.6 > 0 /* 別衝進岩洞和河裡 */) { a.threat(null); a.solid = true; to(a, me ? 'grab' : 'rec'); a.data.recT = 2.6; bit = 0; g.fx.dust(a.x, a.z, a.S * 2.2, 9, 0.5)
      if (me) { /* 撲空了：孩子趁機跳上去 */ const b = ahead(a, -a.S * 1.5, a.S * 1.6); k.wantYaw = k.to(a); k.jumpTo(b.x, b.z, 0.6, 2.6); g.audio.play('growl_juv', { x: k.x, z: k.z, vol: 1, rate: 0.8 }) } } }
    else if (a.state === 'grab') { a.wantSp = 0; a.target.lower = 0.4; a.target.jaw = 0.7; if (a.t > 0.62 && !a.data.did) { a.data.did = true; k.wantYaw = k.yaw = k.to(a); k.strike(1); g.slow(0.35, 0.35); g.addShake(0.45, a.x, a.z); g.fx.spark(a.x, ground(a.x, a.z) + a.S * 2.6, a.z, 1.4, [1.5, 0.95, 0.5]); take(a, 2); if (a.dead) return; a.stun = 2.4; g.hud.pop('duo', 'good') } if (a.t > 3) { a.data.did = false; a.target.jaw = 0; to(a, 'turn'); cd = 1; if (taunt <= 0) swap(a, false) } }
    else if (a.state === 'rec') { a.wantSp = 0; a.target.lower = 0.45; if (a.t > a.data.recT) { to(a, 'turn'); cd = 1.0; if (taunt <= 0) swap(a, Math.random() < 0.35) } }
  }
}
/** 和孩子一起打一隻，打到牠認輸 */
export async function pinch(m: Missions, k: Actor, t: Actor, nm: string, hp: number, tick?: (dt: number) => void) {
  const g = m.g, p = g.player; let down = false, hint = 0, lit = false; k.brain = null; k.solid = false; g.focus = t; g.hud.boss(nm, 1); const eye = (me: boolean) => { g.hud.pop(me ? 'eye' : 'claw', me ? 'bad' : 'good'); lit = !me; /* 吼是把牠從孩子那邊引過來 */ g.coach.skillAs = me ? null : 'taunt'; m.goal('', me ? null : { x: 0, z: 0, near: 6, h: 4.6, a: t }) }
  t.brain = torn({ mate: k, hp, dmg: 0.2, first: 'mate', onHp: (f) => g.hud.boss(nm, f), onDown: () => { down = true }, onTurn: eye }); eye(false)
  g.tick = (dt) => { tick?.(dt); /* 一直沒咬牠：比一下吼叫鈕，把牠引過來 */ hint += dt; if (g.skillCd > 0 || t.data.me) { if (hint > 9) lit = false; hint = 0 } else if (hint > 9 || !g.coach.known('taunt')) lit = true; /* 太遠牠聽不到：先走近，鈕才亮 */ p.data.skillGlow = lit && t.dist(p) < 31 }
  await g.until(() => down); g.tick = null; p.data.skillGlow = false; g.coach.skillAs = null; k.leap = null; k.brain = (a) => { a.stop(); a.face(t) }; await m.yields(t, t.kind === 'rex' ? 'growl' : 'bellow')
}
/** 阿拉摩龍：踩踏（前面一大圈）、甩尾（後面一大片）；咬夠了會跪下，吼一聲全家一起撲上去。三輪 */
export function titan(o: { allies: Actor[]; onHp: (f: number) => void; onKneel: (n: number) => void; /** 沒趁機撲上去，牠又站起來了 */ onRise: () => void; onPile: (n: number) => void; onDown: () => void }): B.Brain {
  let cd = 2, n = 0, bites = 0, side = 1, hit = false
  return (a, dt) => { const g = a.g, p = g.player, S = a.S, d = a.dist(p); cd -= dt; const T = a.target
    if (!a.data.init) { a.data.init = true; a.data.finish = o.onDown; /* 量結尾用 */ to(a, 'walk'); a.onBite = () => { if (a.state === 'kneel' || a.state === 'pile' || a.state === 'down') return 'armor'; bites += a.state === 'rec' ? 2 : 1; g.audio.play('bellow', { x: a.x, z: a.z, vol: 0.7, rate: 0.6, ref: 40 }); if (bites >= 6 + n * 2 && a.state !== 'stomp' && a.state !== 'tail') { bites = 0; a.threat(null); to(a, 'kneel'); g.addShake(0.7, a.x, a.z); g.audio.play('boom', { x: a.x, z: a.z, vol: 0.8, rate: 0.7, ref: 40 }); g.fx.dust(a.x, a.z, S * 2.4, 14, 0.5); o.onKneel(n) } return a.state === 'rec' ? 'crit' : 'hit' }
      a.data.onRoar = () => { if (a.state !== 'kneel') return; to(a, 'pile'); hit = false; o.onPile(n); return true } }
    if (a.state === 'walk') { T.pitch = 0; T.tailSwing = 0; T.crouch = 0; T.fall = 0; const cx = PX + 6, cz = PZ - 2; if (Math.hypot(cx - a.x, (cz - a.z) * 1.7) > 15) a.wantYaw = Math.atan2(cx - a.x, cz - a.z); else a.wantYaw = a.to(p) + 0.9 * side; a.wantSp = a.walk; a.rig.lookYaw = clamp(wrap(a.to(p) - a.yaw), -1.2, 1.2); if (cd <= 0 && d < S * 9) { const z = Math.abs(wrap(a.to(p) - a.yaw)); hit = false; if (z < 1.75) { to(a, 'stomp'); const q = ahead(a, S * 2.0, S * 0.5 * Math.sign(wrap(a.to(p) - a.yaw) || 1)); a.threat(new Danger(g.scene, 'circle', q.x, q.z, 0, S * 4.0, Math.PI, 1.7)); g.audio.play('strain', { x: a.x, z: a.z, vol: 1, rate: 0.55, ref: 40 }) } else { to(a, 'tail'); side = wrap(a.to(p) - a.yaw) > 0 ? 1 : -1; a.threat(new Danger(g.scene, 'arc', a.x - Math.sin(a.yaw) * S * 1.2, a.z - Math.cos(a.yaw) * S * 1.2, a.yaw + Math.PI, S * 6.2, 1.15, 1.5)); g.audio.play('strain', { x: a.x, z: a.z, vol: 1, rate: 0.6, ref: 40 }) } } }
    else if (a.state === 'stomp') { a.stop(); const D = a.danger; T.pitch = D && D.left > 0.22 ? -0.30 : 0.06; if (D && D.left <= 0) { if (D.has(p.x, p.z, p.r * 0.4) && !p.leap) g.hurt(0.2, a, 14); const q = D; g.addShake(1, q.x, q.z); buzz('heavy'); g.audio.play('boom', { x: q.x, z: q.z, vol: 1, rate: 0.75, ref: 44 }); g.audio.play('thud', { vol: 1, rate: 0.5 }); for (let i = 0; i < 14; i++) { const w = i / 14 * TAU; g.fx.dust(q.x + Math.sin(w) * S * 3, q.z + Math.cos(w) * S * 3, S * 1.2, 2, 0.5) } a.threat(null); if (n > 0 && !a.data.twice) { /* 第二輪起連踩兩下 */ a.data.twice = true; const r = ahead(a, S * 2.0, -S * 0.9); a.t = 0; a.threat(new Danger(g.scene, 'circle', r.x, r.z, 0, S * 4.4, Math.PI, 1.35)) } else { a.data.twice = false; to(a, 'rec') } } }
    else if (a.state === 'tail') { a.stop(); const D = a.danger!; T.tailSwing = D.left > 0.3 ? -side : side * 1.6; if (D.left <= 0) { if (D.has(p.x, p.z, p.r * 0.4) && !p.leap) g.hurt(0.18, a, 16); g.audio.play('tailwhoosh', { x: a.x, z: a.z, vol: 1, rate: 0.6, ref: 40 }); g.addShake(0.45, a.x, a.z); for (let i = 0; i < 10; i++) { const w = a.yaw + Math.PI + (i / 9 - 0.5) * 2.2; g.fx.dust(a.x + Math.sin(w) * S * 5, a.z + Math.cos(w) * S * 5, S, 2, 0.45) } a.threat(null); to(a, 'rec') } }
    else if (a.state === 'rec') { a.stop(); T.pitch = 0; T.tailSwing = 0; T.lower = 0.35; if (a.t > 2.8 - n * 0.35) { T.lower = 0; to(a, 'walk'); cd = 1.5 - n * 0.3; side = -side } }
    else if (a.state === 'kneel') { a.stop(); T.crouch = 1.5; T.lower = 0.6; T.pitch = 0.08; /* 第一次會一直等到玩家自己按 */ if (a.t > 9 && g.coach.known('pile')) { o.onRise(); T.lower = 0; bites = 2; to(a, 'walk'); cd = 1.2 } }
    else if (a.state === 'pile') { a.stop(); if (a.t > 0.75 && !hit) { hit = true; n++; o.onHp(1 - n / 3); a.hurtT = 0.4; g.slow(0.25, 0.5); g.addShake(0.9); g.audio.play('bellow', { x: a.x, z: a.z, vol: 1, rate: 0.5, ref: 60 }); for (const k of o.allies) { k.strike(1); g.fx.spark(k.x + Math.sin(k.yaw) * k.front, ground(k.x, k.z) + 3.4, k.z + Math.cos(k.yaw) * k.front, 1.5, [1.5, 0.95, 0.5]) } if (n >= 3) { to(a, 'down'); a.dead = true; o.onDown(); return } }
      if (a.t > 2.3) { for (const k of o.allies) { const y = a.to(k); k.jumpTo(a.x + Math.sin(y) * S * 6, a.z + Math.cos(y) * S * 6, 0.6, 1.6) } T.lower = 0; T.crouch = 0; bites = 0; g.audio.play('bellow', { x: a.x, z: a.z, vol: 1, rate: 0.55, ref: 60 }); g.addShake(0.6); to(a, 'walk'); cd = 1.3 } }
  }
}
/** 家人圍著巨龍打轉、佯攻 */
const orbit = (t: Actor, i: number, n: number): B.Brain => (a) => { const q = a.g.time * 0.10 + (i / n) * TAU, D = t.S * 5.6, x = t.x + Math.sin(q) * D, z = t.z + Math.cos(q) * D; if (Math.hypot(x - a.x, z - a.z) > 4) a.go(x, z, a.run * 0.7); else { a.stop(); a.face(t); if (Math.random() < 0.004) a.roar(1.6, 'roar', 0.4) } }
/** 孩子站在岸邊：看著你、偶爾叫 */
export const wait = (snd = 'chirp1'): B.Brain => { let t = 1 + Math.random() * 2; return (a, dt) => { const p = a.g.player; a.stop(); a.face(p); a.rig.lookPitch = -0.35; a.target.jaw = t < 0.35 ? 0.9 : 0; if ((t -= dt) <= 0) { t = 2.4 + Math.random() * 2; a.g.audio.play(snd, { x: a.x, z: a.z, vol: 0.7, ref: 16, rate: 0.95 + Math.random() * 0.2 }) } } }
const near = (g: Game, x: number, z: number, r: number) => Math.hypot(g.player.x - x, g.player.z - z) < r
// ---------------------------------------------------------------- 關卡
export const TREK: ((m: Missions, cont: boolean) => Promise<void>)[] = [
  // 10 渡河
  async (m) => {
    const g = m.g, Z = bigZ(RX), p = m.setup(false, 'adult', RX - 2, Z - 52, 0.03, 1, 'dawn'); G.uFogP.value.x = .0082; p.swims = true; g.audio.loop('amb', 'amb_sea', 0.4); const n1 = save.h.fam.names[1]
    // 龍群排成一列涉水，從旁邊慢慢過河
    const H = Array.from({ length: 7 }, (_, i) => { const a = g.spawn('edmonto', 0.86 + (i * 0.37 % 1) * 0.22, RX + 23 + (i % 2) * 4, Z - 62 + i * 14, 0); a.swims = true; a.brain = (q) => { q.go(RX + 24 + (i % 2) * 5, q.z + 12, q.walk * 1.5); if (q.z > Z + 66) q.brain = B.graze(PX + 26 + i * 5, PZ + 6 + (i % 3) * 7, 9) }; return a }); void H
    const kid = (x: number, z: number, s: number) => { const k = g.spawn('baby', s, x, z, 2.9); k.solid = false; k.swims = true; k.brain = wait(); return k }, A = kid(RX - 3.4, Z - 33, 0.21), C = kid(RX + 2.4, Z - 34.5, 0.2)
    const done: Actor[] = [], far = { x: RX, z: Z + 37, near: 6, h: 2.6 }; g.hud.pips(0, 2)
    const over = async () => { await g.until(() => g.held !== null && p.z > bigZ(p.x) + 33 && !p.afloat); const k = g.putDown()!; done.push(k); g.hud.pips(done.length, 2); g.audio.play('win', { vol: 0.6 }); g.addGrow(0); for (let i = 0; i < 14; i++) g.fx.p(k.x, ground(k.x, k.z) + 0.6, k.z, { vx: (Math.random() - 0.5) * 4, vy: 2 + Math.random() * 2, vz: (Math.random() - 0.5) * 4, s: 0.08, life: 0.6, a: 0.7, c: [0.8, 0.86, 0.9], g: 9 }); k.target.shake = 1; g.later(0.9, () => { k.target.shake = 0 }); return k }
    const land = (a: Actor) => { const o = m.goal('', { ...far, x: clamp(a.x, RX, 82) })!; o.z = bigZ(o.x) + 37 }
    // 第一隻：走到旁邊，按下去叼起來
    m.goal('渡河', { x: A.x, z: A.z, near: 4, h: 1.7, a: A, icon: 'lift' }); g.liftable = [A]; void m.at(() => g.ctx === 'lift', () => g.slow(0.5, 0.8)); await g.until(() => g.held === A); land(p)
    // 走近水邊鱷魚就浮出來；第一條深槽一隻，過了沙洲再一隻
    const c1 = g.spawn('croc', 0.64, RX + 20, bigZ(RX + 20) - 13.5, -1.4); c1.brain = croc({ hx: RX + 14, hz: Z - 13.5, wait: 1.2, dmg: 0.1 }); const c2 = g.spawn('croc', 0.7, RX - 24, bigZ(RX - 24) + 14.5, 1.4); c2.brain = croc({ hx: RX - 14, hz: Z + 14.5, wait: 0.4 })
    void m.at(() => p.afloat, () => { meet('croc'); g.fx.splash(p.x, p.z, 3); g.audio.play('bigsplash', { vol: 0.7 }) }); const k0 = await over(); k0.brain = wait('chirp2')
    // 回頭接第二隻：牠等不及，自己跳下水，被水流往下游帶
    m.goal('', { x: C.x, z: C.z, near: 4, h: 1.7, a: C, icon: 'lift' }); g.liftable = [C]; await g.until(() => p.z < bigZ(p.x) + 5 || g.held === C)
    if (g.held !== C) { m.say(`${n1}下水了`, 2.6); g.audio.play('chirp_hurt', { vol: 0.9 }); C.brain = (a) => { if (!save.precise && a.dist(p) < p.front + p.S*3) { a.stop(); return } a.go(a.x + 1, bigZ(a.x) - 13, a.run * 0.6); a.x = Math.min(a.x, RX + (save.precise ? 46 : 10)); if (Math.random() < 0.12) g.fx.dust(a.x, a.z, 0.6, 2); a.target.jaw = 0.6 + Math.sin(a.t * 9) * 0.5; if (a.t > 1.1) { a.t = 0; g.audio.play('chirp_hurt', { x: a.x, z: a.z, vol: 0.8, ref: 22 }) } }; const q = Math.atan2(RX + 1 - C.x, Z - 14 - C.z); C.yaw = C.wantYaw = q; C.jumpTo(RX + 4, bigZ(RX + 4) - 15, 0.8, 1.4); g.later(0.8, () => g.fx.splash(C.x, C.z, 1.4))
      const c3 = g.spawn('croc', 0.6, RX + 58, bigZ(RX + 58) - 13.5, -1.5); c3.brain = croc({ hx: RX + 50, hz: bigZ(RX + 50) - 13.5, wait: 0.6 }) }
    await g.until(() => g.held === C); g.slow(0.3, 0.6); land(p); const lg = { x: clamp(p.x, RX, 82), z: 0 }; k0.brain = B.walkTo(lg.x + 3, bigZ(lg.x) + 39, k0.run * 0.8, () => { k0.brain = wait('chirp2') }); await over(); g.objective = null; g.hud.objective('')
    for (const q of g.actors) if (q.kind === 'croc') { q.threat(null); to(q, 'gone') } 
    // 收尾：兩個孩子在腳邊甩水，前面是沒見過的平原
    const [a, b] = done; [a, b].forEach((k, i) => { k.leap = null; k.place(p.x + (i ? 2.6 : -3.0), p.z - 1.2 - i * 1.1, 0.2); k.brain = (q) => { q.stop(); q.wantYaw = 0.15 + Math.sin(q.t * 0.7 + i * 2) * 0.5; q.target.shake = q.t < 1.4 ? 1 : 0; q.target.jaw = Math.max(0, Math.sin(q.t * 2.3 + i * 2)) ** 6 * 0.8 } }); g.lock = true; g.invuln = 99; g.hud.cine(true); p.wantYaw = 0.1; const x0 = p.x, z0 = p.z, cp = g.cam.position.clone(); g.cineT = 0; g.cine = (t, pos, look) => { const k = smooth(0, 3.4, t); pos.set(lerp(cp.x, x0 - 5.5, k), lerp(cp.y, ground(x0, z0) + 1.9, k), lerp(cp.z, z0 - 8.5, k)); look.set(lerp(x0, x0 - 0.8, k), ground(x0, z0) + lerp(3, 2.7, k), lerp(z0 + 2, z0 + 6, k)); return 54 }
    await g.wait(1.6); p.roar(2.4, 'roar', 1); g.addShake(0.5); m.say('對岸沒有腳印', 4); await g.wait(3.6); await m.cut()
  },
  // 11 雷雨夜
  async (m) => {
    const g = m.g, p = m.setup(false, 'adult', SX + 9, SZ + 1, 1.5, 1, 'gale'); g.weather.set('storm', true); g.audio.loop('music', 'm_night', 0.5); g.skillMax = 3
    const S = [[-18, 246], [60, 270]].map(([x, z], i) => { const k = g.spawn('baby', 0.21 - i * 0.01, SX + 3 + i, SZ + 2.4 - i * 4, 1.5); k.solid = false; return { k, x, z, on: false, seen: -9 } })
    // 開場：一道雷劈在洞口，孩子嚇得跑進黑暗裡
    g.lock = true; g.hud.cine(true); g.cineT = 0; g.cine = (t, pos, look) => { pos.set(SX + 27 - t * 0.7, ground(SX + 20, SZ) + 2.1, SZ + 8 - t * 0.5); look.set(SX + 4, ground(SX, SZ) + 2.6, SZ); return 50 }; await g.wait(1.2); bolt(g, SX + 24, SZ - 8, 0.05, 0); await g.wait(0.25); g.audio.play('chirp_hurt', { vol: 1 }); for (const q of S) q.k.brain = B.walkTo(SX + 40, q.z - 4 + S.indexOf(q) * 6, q.k.run); await g.wait(1.25)
    for (const q of S) { q.k.brain = null; q.k.place(q.x, q.z, Math.random() * 6); q.k.brain = (a) => { a.stop(); a.target.crouch = g.time - q.seen < 3 ? 0 : 0.9; if (g.time - q.seen < 3) a.face(p) } } g.cine = null; p.place(SX + 18, SZ, 1.5); g.cy = p.yaw; g.snapCam(); g.hud.cine(false); g.lock = false; g.hud.pips(0, 2)
    let back = 0, nb = 6, last = g.time, lit = 0; const home = { x: SX + 14, z: SZ, near: 5, h: 5 }, lost = () => S.filter((q) => !q.on && g.held !== q.k)
    g.liftable = S.map(q => q.k); g.hud.objective('找孩子'); const teach = (on: boolean) => { p.data.skillGlow = on }; g.coach.skillAs = 'call'; teach(true); let asked = true
    /* 吼一聲，孩子會回應：叫聲從那個方向傳來，那裡亮起來一下 */
    g.onSkill = () => { teach(false); asked = false; last = g.time; if (g.held) return; const q = lost().sort((a, b) => a.k.dist(p) - b.k.dist(p))[0]; if (!q) return; g.later(0.9, () => { if (q.on || g.held === q.k) return; q.seen = g.time; g.audio.play('chirp1', { x: q.k.x, z: q.k.z, vol: 1, ref: 60 }); g.objective = { x: q.k.x, z: q.k.z, near: 4, h: 1.8, icon: 'lift', a: q.k }; lit = g.time + 5; g.liftable = [q.k] }) }
    g.tick = (dt) => { const held = g.held; if (held) { if (g.objective?.x !== home.x) g.objective = { ...home } } else if (g.objective && g.objective.x === home.x) g.objective = null; /* 回應過的孩子一直標著，不會走到一半沒了方向 */
      for (const q of S) if (!q.on && held !== q.k && g.time - q.seen < 3.2 && Math.random() < dt * 26) g.fx.p(q.k.x + (Math.random() - 0.5), ground(q.k.x, q.k.z) + 0.4, q.k.z + (Math.random() - 0.5), { vy: 3 + Math.random() * 3, s: 0.34, gs: -0.05, life: 1.6, a: 0.9, c: [2.0, 1.4, 0.6] })
      if (!held && !g.objective && g.time - last > 8 && !asked) { asked = true; teach(true) }
      if ((nb -= dt) <= 0) { nb = held ? 3.6 : 5.2; const q = Math.random() < 0.6 ? 0.9 : -0.6, f = 10 + p.sp * 1.5, v = ahead(p, f, q * 6); if (ground(v.x, v.z) > 0.7 && !near(g, SX, SZ, 24) && Math.hypot(v.x - SX, v.z - SZ) > 22) bolt(g, v.x, v.z, 1.5) } }
    /* 龍群受驚，迎面衝過來；叼著第二隻回家時再來一次 */ const band = (z: number) => clamp(z, 250, 276); void m.at(() => back === 1 && p.x > 4, () => { rushing(g, p.x + 24, band(p.z), -Math.PI / 2); g.addShake(0.4) }); void m.at(() => back === 1 && g.held === S[1].k && p.x < 40, () => { rushing(g, p.x - 24, band(p.z), Math.PI / 2); g.addShake(0.4) }); g.onLift = () => { last = g.time }
    while (back < 2) { await g.until(() => !!g.held && near(g, home.x, home.z, 7)); const k = g.putDown()!, q = S.find((v) => v.k === k)!; q.on = true; k.brain = B.walkTo(SX - 3.4, SZ + (back ? 2.2 : -2.2), 2, (a) => { a.brain = wait('chirp2') }); back++; g.hud.pips(back, 2); g.audio.play('win', { vol: 0.6 }); g.objective = null; last = g.time; asked = true; if (back < 2) { g.skillCd = 0; /* 馬上就能再叫下一隻 */ teach(true) } }
    g.tick = null; g.onSkill = undefined; teach(false); g.coach.skillAs = null; g.hazards.clear(); g.lock = true; g.invuln = 99; g.hud.cine(true); p.wantYaw = 1.5; const x0 = SX + 1, z0 = SZ; p.brain = null; p.data.auto = true; p.go(x0, z0, p.walk); g.cineT = 0; const cp = g.cam.position.clone()
    g.cine = (t, pos, look) => { const k = smooth(0, 3, t); pos.set(lerp(cp.x, SX + 13, k), lerp(cp.y, ground(SX, SZ) + 2.2, k), lerp(cp.z, SZ + 6, k)); look.set(SX, ground(SX, SZ) + lerp(4, 2.6, k), SZ); return 48 }; await g.until(() => Math.hypot(p.x - x0, p.z - z0) < 2.5 || g.cineT > 3); p.stop(); p.wantYaw = 1.6; p.target.lower = 0.9; p.target.eat = 0.4; for (const [i, q] of S.entries()) q.k.brain = B.walkTo(p.x + 3.6, p.z + (i ? 1.7 : -1.7), 2, (a) => { a.brain = (b) => { b.stop(); b.wantYaw = 1.3; b.target.crouch = 0.8 } })
    m.say('雷聲遠了', 3.4); g.weather.set('clear'); g.sky.set('dawn', 5); g.fx.mood('dawn'); await g.wait(4.8); g.skillMax = 9; p.data.auto = false; await m.cut()
  },
  // 12 孩子的家：和長大離巢的孩子夾擊
  async (m) => {
    const g = m.g, p = m.setup(false, 'adult', PX - 34, PZ - 4, 1.4, 1, 'day'), nm = elder(); const k = g.spawn('rex', 0.86, PX + 16, PZ + 2, 1.2, { tint: [1.16, 1.02, 0.86] }), t = g.spawn('trike', 1.16, PX + 34, PZ + 4, -1.6, { tint: [1.05, 0.9, 0.82] }); k.solid = false; k.brain = (a) => { a.stop(); a.face(t); a.target.lower = 0.4 }; t.brain = (a) => { a.stop(); a.face(k); a.target.lower = 0.8 }; for (const [i, [x, z]] of [[40, 22], [48, 14], [-10, 24], [-2, 30]].entries()) { const h = g.spawn('edmonto', 0.9 + i * 0.05, PX + x, PZ + z - 8, i); h.brain = B.graze(h.x, h.z, 8) }
    const es = [0, 1, 2, 3].map((i) => g.props.egg(PX + 4 + Math.cos(i * 1.6) * 0.7, PZ - 14 + Math.sin(i * 1.6) * 0.7, 0.25, 0.6)); m.keepEggs(es.map((e) => e.m)); m.goal(nm, { x: 0, z: 0, near: 12, h: 5.4, a: k }); await g.until(() => k.dist(p) < 25)
    // 相認：孩子回頭叫一聲，三角龍就衝過來了
    g.lock = true; g.hud.cine(true); g.objective = null; p.wantYaw = p.to(k); g.cineT = 0; const a0 = p.to(k), mx = k.x, mz = k.z; g.cine = (q, pos, look) => { const b = a0 + 2.5 - q * 0.05; pos.set(mx + Math.sin(b) * 11, ground(mx, mz) + 2.4, mz + Math.cos(b) * 11); look.set(mx, ground(mx, mz) + 3.1, mz); return 50 }; k.brain = (a) => { a.stop(); a.face(p); a.target.lower = 0 }; await g.wait(0.8); m.say(`${nm}長大了`, 3.4); k.roar(1.8, 'roar', 0.7); await g.wait(2.4); g.audio.play('bellow', { x: t.x, z: t.z, vol: 1, rate: 0.85 }); await g.wait(0.7); g.cine = null; g.cy = a0; g.snapCam(); g.hud.cine(false); g.lock = false; g.audio.loop('music', 'm_boss', 0.5)
    m.goal('', { x: 0, z: 0, near: 28, h: 4.6, a: t }); const t0 = g.time; await g.until(() => t.dist(p) < 30 || g.time - t0 > 60)
    await pinch(m, k, t, '三角龍', 17); g.audio.loop('music', 'm_family', 0.55)
    // 牠的巢：一窩蛋
    m.goal('', { x: PX + 4, z: PZ - 14, near: 7, h: 3 }); k.brain = B.walkTo(PX + 8.5, PZ - 13, k.walk * 1.7, (a) => { a.brain = (b) => { b.stop(); b.wantYaw = b.to({ x: PX + 4, z: PZ - 14 }); b.target.eat = 0.35 } }); await g.until(() => near(g, PX + 4, PZ - 14, 9)); g.objective = null; g.lock = true; g.hud.cine(true); p.stop(); const b0 = Math.atan2(p.x - PX - 4, p.z - PZ + 14); p.wantYaw = b0 + Math.PI; p.target.lower = 0.8; p.target.eat = 0.3; g.cineT = 0; g.cine = (q, pos, look) => { const b = b0 + 1.4 + q * 0.03; pos.set(PX + 4 + Math.sin(b) * 8, ground(PX + 4, PZ - 14) + 0.9, PZ - 14 + Math.cos(b) * 8); look.set(PX + 4, ground(PX + 4, PZ - 14) + 1.5, PZ - 14); return 50 }; await g.wait(0.8); m.say('新的一窩', 3.6); g.audio.play('win', { vol: 0.7 }); g.hud.pop('egg', 'good'); await g.wait(3.6); p.target.lower = p.target.eat = 0; await m.cut()
  },
  // 13 南方巨龍
  async (m) => {
    const g = m.g, p = m.setup(false, 'adult', PX - 46, PZ - 6, 1.35, 1, 'dusk'); g.audio.loop('music', 'm_coast', 0.5); meet('titan')
    const fam = ([['rex', 0.98, -8, -5, [0.92, 0.94, 0.9]], ['rex', 0.86, -5, 7, [1.16, 1.02, 0.86]], ['rex', 0.8, -13, 4, [0.86, 0.8, 0.78]]] as [Kind, number, number, number, [number, number, number]][]).map(([kd, s, x, z, c], i) => { const a = g.spawn(kd, s, p.x + x, p.z + z, 1.35, { tint: c }); a.solid = false; a.brain = B.follow(() => p, 7 + i * 3, i % 2 ? 6 : -6); return a })
    // 巨龍排成一列，從頭上走過去
    const T = [2.3, 2.5, 2.1, 2.42].map((s, i) => { const a = g.spawn('titan', s, PX + 46 - i * 21, PZ + 6 - (i % 2) * 4, 1.5, { tint: i === 3 ? [1.12, 1.0, 0.9] : [1, 1, 1] }); a.solid = i === 3; a.brain = (q) => { q.wantYaw = 1.5; q.wantSp = q.walk * 1.3 }; return a }), t = T[3]
    m.goal('', { x:t.x, z:t.z, h:11, a:t, icon:'bite' })
    g.lock = true; g.hud.cine(true); g.cineT = 0; p.place(PX + 10, PZ - 15, 0.4); const cx = PX + 14, cz = PZ - 11, cy = ground(cx, cz); g.cine = (q, pos, look) => { const k = smooth(0, 2.5, q); pos.set(cx + 4 - q * 0.4, cy + 1.3, cz - 1); look.set(lerp(PX + 6, PX + 44, k), cy + lerp(8, 11, k), PZ + 6); return 62 }; for (const [s, u] of [[0.35, 1], [.95, 0.8], [1.5, 1], [2.1, 0.7]]) g.later(s, () => { if (!g.cine) return; g.addShake(0.35 * u); g.audio.play('boom', { vol: 0.5 * u, rate: 0.6 }) }); await g.wait(1.2); g.audio.play('bellow', { vol: 0.9, rate: 0.45 }); m.say('老龍走不動了', 3.4); await g.wait(1.55)
    g.cine = null; g.cy = p.to(t); g.snapCam(); g.hud.cine(false); g.lock = false; for (const q of T.slice(0, 3)) { q.brain = (a) => { a.wantYaw = 1.57; a.wantSp = a.run * 0.9; if (a.x > PX + 78) g.later(0, () => { if (g.actors.includes(a)) g.remove(a) }) } }
    let down = false; const nmT = '阿拉摩龍'; g.focus = null; m.goal('南方巨龍', { x: 0, z: 0, near: 20, h: 11, a: t }); fam.forEach((a, i) => { a.brain = orbit(t, i, 3) }); g.zoomTo = 1.4; g.vista = 1; g.skillMax = 4
    t.brain = titan({ allies: fam, onHp: (f) => g.hud.boss(nmT, f), onDown: () => { down = true },
      onKneel: () => { g.unqueue(); g.skillCd = 0; p.data.skillGlow = true; g.coach.skillAs = 'pile'; g.slow(0.4, 0.7); g.audio.play('win', { vol: 0.4 }) },
      onRise: () => { p.data.skillGlow = false; g.coach.skillAs = null; g.coach.slip('pile') },
      onPile: (n) => { p.data.skillGlow = false; g.coach.skillAs = null; g.invuln = Math.max(g.invuln, 2.6); fam.forEach((a, i) => { const w = t.yaw + (i - 1) * 1.5 + 1.5, D = t.r + a.front * 0.75; a.brain = (q) => { q.stop(); q.face(t) }; a.wantYaw = w + Math.PI; a.jumpTo(t.x + Math.sin(w) * D, t.z + Math.cos(w) * D, 0.7, 3.4); g.audio.play('roar', { x: a.x, z: a.z, vol: 0.5, rate: 1 + i * 0.12, ref: 30 }) }); g.hud.pop('duo', 'good'); const b = p.to(t) + 1.0, d0 = t.dist(p); g.cineT = 0; g.cine = (q, pos, look) => { const w = b + q * 0.12, D = Math.max(24, d0 * 1.1); pos.set(t.x - Math.sin(w) * D, ground(t.x, t.z) + 4.2, t.z - Math.cos(w) * D); look.set(t.x, ground(t.x, t.z) + 5.5, t.z); return 54 }; g.later(n < 2 ? 2.4 : 9, () => { if (down) return; g.cine = null; g.cy = p.to(t); g.snapCam(); fam.forEach((a, i) => { a.brain = orbit(t, i, 3) }) }) } })
    void m.at(() => t.dist(p) < 40, () => { g.hud.boss(nmT, 1); g.audio.loop('music', 'm_boss', 0.6) })
    // 腳邊的弱點：側邊一直亮著，看得到要咬哪裡
    g.tick = (dt) => { if (!g.cine) g.aim(t, dt, 1.3); const o = g.objective; if (o && t.dist(p) < 30) { o.near = 4; o.h = 5.2 } if (Math.random() < dt * 2 && t.state === 'walk') g.addShake(0.1, t.x, t.z) }
    await g.until(() => down); g.tick = null; g.lock = true; g.invuln = 99; p.stop(); g.hud.boss(null); g.objective = null; g.hud.objective(''); g.hud.cine(true); g.slow(0.35, 2.2); t.brain = null; t.stop(); t.target = { fall: 0.5, lower: 1, crouch: 1.2 }; g.audio.play('bellow', { vol: 1, rate: 0.4 }); g.audio.loop('music', null, 0, 1.2); await g.wait(1.0); t.target = { fall: 1, lower: 0.6 }; fam.forEach((a) => { const y = t.to(a); a.jumpTo(t.x + Math.sin(y) * t.S * 6.4, t.z + Math.cos(y) * t.S * 6.4, 0.7, 1.4) }); await g.wait(0.75); g.addShake(1); buzz('heavy'); g.audio.play('boom', { vol: 1, rate: 0.5 }); g.audio.play('thud', { vol: 1, rate: 0.4 }); for (let i = 0; i < 26; i++) { const w = i / 26 * TAU; g.fx.dust(t.x + Math.sin(w) * 9, t.z + Math.cos(w) * 9, 4, 3, 0.55) } await g.wait(2.4)
    // 兩個家族合在一起；龍群往南走
    await m.cut(); m.goal('', { x:PX, z:PZ+20, a:fam[0], h:5, icon:'duo' }); /* 先走的巨龍還沒離場也一起收掉 */ for (const a of [...g.actors]) if (a !== p && !fam.includes(a)) g.remove(a); const X = PX - 6, Zc = PZ + 4; p.place(X, Zc, 0.2); p.wantYaw = 0.2; fam.forEach((a, i) => { a.brain = null; a.leap = null; a.place(X + [6.5, -7, -12][i], Zc + [1, 1.5, -2.5][i], [-0.3, 0.4, 0.5][i]); a.brain = (q) => { q.stop(); q.rig.lookYaw = Math.sin(q.t * 0.5 + i) * 0.5 } }); for (let i = 0; i < 5; i++) { const b = g.spawn('baby', 0.19 + (i % 2) * 0.03, X - 1 + (i - 2) * 1.9, Zc + 4.6 + (i % 2) * 1.1, 0.1 + i * 0.2); b.solid = false; b.brain = (q) => { /* 這麼遠看不出絨毛，五隻各少畫三層 */ for (const f of q.d.fur) f.visible = false; q.stop(); q.wantYaw = 0.3 + Math.sin(q.t * 0.4 + i) * 0.7; q.target.jaw = Math.max(0, Math.sin(q.t * 2 + i * 2)) ** 6 * 0.8 } } for (let i = 0; i < 5; i++) { const h = g.spawn(i < 2 ? 'titan' : 'edmonto', i < 2 ? 2.3 : 1, X - 34 + i * 13, Zc - (i < 2 ? 24 : 16 + (i % 2) * 4), 1.5); h.solid = false; h.data.far = true; h.brain = (q) => { q.wantYaw = 1.5; q.wantSp = q.walk } }
    g.sky.set('dusk'); g.fx.mood('dusk'); g.hud.fade(0, 1.2); g.audio.loop('music', 'm_family', 0.7); g.cineT = 0; g.cine = (q, pos, look) => { const u = Math.min(q, 24), w = 0.06 - u * 0.025; pos.set(X - 2 + Math.sin(w) * 17, ground(X, Zc) + 3.2 + u * 0.10, Zc + Math.cos(w) * 17); look.set(X - 2, ground(X, Zc) + 3.5, Zc - 4); return 46 }; await g.wait(1.4); m.say('兩家同行', 4.4); await g.wait(1.6); p.roar(2.6, 'roar', 1); g.addShake(0.5); fam.forEach((a, i) => g.later(0.5 + i * 0.35, () => a.roar(2.2, 'roar', 0.6))); await g.wait(4)
    await m.checkpoint(() => { save.far = true; win('spine') }); g.audio.play('win'); await m.farewell()
  },
  // 14 歸隊。帶隊沿兩岸找回三隻少年龍，再叼著最小的回家。
  async (m) => {
    const g = m.g, p = m.setup(false, 'adult', SX, SZ, Math.PI, 1, 'dawn')
    p.swims = true
    g.skillMax = 3
    g.audio.loop('amb', 'amb_sea', 0.4)
    g.hud.pips(0, 4)
    const family: Actor[] = []
    const ford = [-68, 0, 68]
    for (const x of ford) {
      const z = bigZ(x) + (x ? 13 : -13)
      const a = g.spawn('croc', 0.6, x + 9, z, -1.5)
      const ambush = croc({ hx: x, hz: z, dmg: 0.08 })
      a.brain = (q, dt) => {
        ambush(q, dt)
        // 每個渡口只撲一次。避免慢行的隊伍被同一條鱷魚反覆逼回河中。
        if (q.state === 'rest') { q.threat(null); to(q, 'gone') }
      }
    }
    // 剛歸隊的孩子跟在身後，隊尾落後時放慢，游出深槽再加速。
    const pace = () => {
      let gap = 0
      for (const k of family) gap = Math.max(gap, k.dist(p))
      p.data.wade = lerp(0.43, 0.3, smooth(12, 24, gap))
    }
    for (const [x, z] of [[-68, 162], [76, 267], [72, 164]]) {
      const kid = g.spawn('juv', 0.38 + family.length * 0.04, x, z, 0)
      kid.solid = false; kid.swims = true; kid.brain = wait('chirp2')
      m.goal('歸隊', { x, z, near: 8, h: 2.7, a: kid, icon: 'duo' })
      let joined = false
      g.coach.skillAs = 'rally'
      g.tick = pace
      g.onSkill = () => {
        if (joined || !g.canRally()) return
        joined = true
        g.coach.learn('rally')
        g.hud.pop('duo', 'good')
        g.audio.play('chirp2', { vol: 0.85 })
      }
      await g.until(() => joined)
      g.coach.clearHelp('rally')
      p.data.skillGlow = false
      family.push(kid)
      kid.brain = B.kid(4 + family.length * 2, family.length % 2 ? 3 : -3)
      g.hud.pips(family.length, 4)
      if (family.length === 2) { g.weather.set('rain'); g.sky.set('dusk', 6) }
    }
    g.onSkill = undefined; g.coach.skillAs = null; g.tick = pace
    const baby = g.spawn('baby', 0.2, -6, 166, 1.5)
    baby.solid = false; baby.brain = wait()
    g.liftable = [baby]
    m.goal('接幼龍', { x: baby.x, z: baby.z, near: 3, h: 1.8, a: baby, icon: 'lift' })
    await g.until(() => g.held === baby)
    m.goal('回巢', { x: SX, z: SZ, near: 7, h: 3, icon: 'nest' })
    await g.until(() => g.held === baby && m.near(SX, SZ, 9) && !p.afloat)
    g.putDown(); g.tick = null; g.lock = true; g.invuln = 99
    const active = () => g.player === p && g.actors.includes(p)
    for (;;) {
      const result = await claimReunion(active, g)
      if (!active()) throw new Cancel()
      if (g.paused) await g.until(() => !g.paused)
      if (result === 'invalid') { m.onEnd?.(); throw new Cancel() }
      if (result !== 'failed') break
      let retry = false
      g.hud.card('<h2>無法存檔</h2><button id="retrySave">重試</button>')
      document.getElementById('retrySave')!.onclick = () => { retry = true }
      await g.until(() => retry || g.input.keyAct())
      g.hud.card(null)
    }
    g.objective = null; g.hud.pips(4, 4); g.weather.set('clear')
    g.audio.play('win'); g.audio.loop('music', 'm_family', 0.6)
    await g.wait(2)
    await m.farewell()
  },
  // 15 回聲。少年龍先示範一串動作，玩家照順序回應。答錯只重示範當拍。
  async (m) => {
    const g = m.g, p = m.setup(false, 'adult', PX, PZ, Math.PI, 1, 'dawn')
    const kid = g.spawn('juv', 0.55, p.x + 4, p.z - 10, -0.38)
    kid.solid = false
    const active = () => g.player === p && g.actors.includes(p)
    const groups = ['BR', 'RBB', 'BRRB']
    const saved = save.tut?.['echo:step'] ?? 0
    let step = saved >= 9 ? 0 : Math.max(0, Math.floor(saved))
    let start = 0
    const echo: NonNullable<Game['echo']> = { cue: null, answer: () => {} }
    g.echo = echo; g.hud.root.classList.add('echo')
    const perform = (a: Actor, bite: boolean) => {
      if (bite) { a.strike(1); g.audio.play('snap', { vol: 0.7 }) }
      else a.roar(0.85, a === p ? 'roar' : 'growl_juv', 0.65)
    }
    for (const row of groups) {
      if (step >= start + row.length) { start += row.length; continue }
      const show = (i: number) => {
        g.hud.echo(row, step - start, i)
        m.goal('', { a: kid, x: kid.x, z: kid.z, near: 0, h: 3.8, icon: row[i] === 'B' ? 'bite' : 'roar' })
      }
      for (let i = step - start; i < row.length; i++) {
        show(i); perform(kid, row[i] === 'B'); await g.wait(1.05)
      }
      while (step < start + row.length) {
        const i = step - start, bite = row[i] === 'B', op = bite ? 'echoBite' : 'echoRoar'
        show(i); echo.cue = op
        let correct = false
        echo.answer = b => {
          if (b !== bite) { g.coach.urge(5); perform(kid, bite); g.hud.pop('again'); return }
          echo.cue = null; g.objective = null; g.hud.echo(row, i, -1)
          correct = true; perform(p, bite); g.coach.learn(op)
        }
        await g.until(() => correct)
        g.coach.clearHelp(op)
        for (;;) {
          const result = await saveEcho(step + 1, active, g)
          if (!active()) throw new Cancel()
          if (g.paused) await g.until(() => !g.paused)
          if (result === 'invalid') { m.onEnd?.(); throw new Cancel() }
          if (result === 'saved') break
          let retry = false
          g.hud.card('<h2>無法存檔</h2><button id="retrySave">重試</button>')
          document.getElementById('retrySave')!.onclick = () => { retry = true }
          await g.until(() => retry || g.input.keyAct())
          g.hud.card(null)
        }
        step++; g.hud.echo(row, step - start, -1)
        g.audio.play('chirp2'); g.hud.pop('foot', 'good'); await g.wait(0.95)
      }
      start += row.length
    }
    g.objective = null; g.lock = true; g.audio.play('win')
    await m.farewell()
  },
]
void G; void THREE
