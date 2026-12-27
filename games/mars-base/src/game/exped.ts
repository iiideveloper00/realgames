// 第三階段的新篇章「長途遠征」：大峽谷 → 老探測器 → 小聚落。每一步一樣只有一個圖示和三四個字。
import { Vector3 } from '@babylonjs/core/Maths/math.vector'
import type { Game, Spot } from './game'
import type { Step } from './story'
import type { Mini } from './mini'
import type { Save } from './save'
import { StarGaze } from './stargaze'
import { LandMini } from './landing'
import { CAMP, ENTRY, GATE, OLD, PORT } from './trip'
import { INFO, type ModView } from '../base/modules'
import { OBS, PLAZA } from '../base/extras'
import { PAD } from '../world/route'

const V = (x: number, y: number, z: number) => new Vector3(x, y, z), TAU = Math.PI * 2, on = (g: Game, x: number, z: number, h = 0) => V(x, g.w.terrain.height(x, z) + h, z), D = (g: Game, x: number, z: number) => Math.hypot(g.hero.pos.x - x, g.hero.pos.z - z), clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x))
const A = '阿塔', E = '地球', R = '若海', RATE = 1 / 75
const car = (g: Game) => g.mode === 'drive' ? null : g.rover.root.absolutePosition
/** 某一節拖車旁邊的位置：右、前、離地 */
const rel = (g: Game, k: 'a' | 'b', r: number, f: number, h: number) => { const t = g.trip.van![k], s = Math.sin(t.yaw), c = Math.cos(t.yaw), x = t.x + c * r + s * f, z = t.z - s * r + c * f; return V(x, g.w.terrain.surface(x, z) + h, z) }
const night = (g: Game) => { const a = g.w.atmo; if (a.hour > 6 && a.hour < 21.3) { a.hour = 21.4; a.update(0); a.flushEnv() } g.rate = RATE * .15 }
/** 拖車停哪：找一條前後三十幾公尺、沒有東西擋著的平地 */
export function lane(g: Game): [number, number, number] {
  const T = g.w.terrain; let best: [number, number, number] = [-22, -28, -2.4], bs = 1e9
  for (let i = 0; i < 48; i++) for (const r of [17, 21, 25, 29]) for (const k of [-1, 1]) {
    const a = i / 48 * TAU, x = Math.sin(a) * r, z = Math.cos(a) * r, y = a + k * Math.PI / 2, s = Math.sin(y), c = Math.cos(y), y0 = T.surface(x, z); let q = r * .08
    for (let f = -9; f <= 26 && q < bs; f += 2.5) { const px = x + s * f, pz = z + c * f; for (const m of g.S.sim.mods) if (Math.hypot(m.x - px, m.z - pz) < INFO[m.kind].r + 3.2) q += 60; for (const o of [g.crate, g.crate2]) if (Math.hypot(o.x - px, o.z - pz) < 4.5) q += 60; if (Math.abs(pz - 25.5) < 9 && Math.abs(px - 6) < 58 || Math.hypot(px - PAD[0], pz - PAD[1]) < 12 || Math.hypot(px + 31, pz + 33) < 4 || Math.hypot(px - OBS[0], pz - OBS[1]) < 7 || Math.hypot(px - PLAZA[0], pz - PLAZA[1]) < 9) q += 60; q += Math.abs(T.surface(px, pz) - y0) * .5 + (g.w.rocks.free(px, pz, 2.2) ? 0 : .8) }
    if (q < bs) { bs = q; best = [x, z, Math.atan2(s, c)] }
  } return best
}
/** 清出車道 */
export const sweep = (g: Game, p: [number, number, number]) => { for (let f = -9; f <= 26; f += 3) g.w.rocks.clear(p[0] + Math.sin(p[2]) * f, p[1] + Math.cos(p[2]) * f, 2.6); g.w.rockBody() }
/** 車子要停的地方：車尾剛好對到拖桿 */
const hookAt = (g: Game) => { const v = g.trip.van!, t = v.tongue(); return on(g, t.x + Math.sin(v.a.yaw) * 2, t.z + Math.cos(v.a.yaw) * 2) }
/** 看完星星站到開闊的地方：面向要去的方向，背後五公尺都沒有車子擋鏡頭 */
const clearing = (g: Game, yaw: number) => {
  const r = g.rover.root.absolutePosition, v = g.trip.van!, s = Math.sin(yaw), c = Math.cos(yaw), B: [number, number, number][] = [[r.x, r.z, 2.6], [v.a.x, v.a.z, 3.2], [v.b.x, v.b.z, 3.2]]; let best: [number, number] | null = null, bs = 1e9
  for (let i = 0; i < 24; i++) for (const R of [4, 5.5, 7, 9]) { const a = i / 24 * TAU, x = r.x + Math.sin(a) * R, z = r.z + Math.cos(a) * R; let q = R; for (const [bx, bz, br] of B) for (const k of [0, 1.7, 3.4, 5.2]) if (Math.hypot(x - s * k - bx, z - c * k - bz) < br) q += 50; if (q < bs) { bs = q; best = [x, z] } }
  if (best && bs < 50) { g.hero.teleport(on(g, best[0], best[1]), yaw); g.yaw = yaw; g.pitch = -.02; g.snap() }
}
const gaze = (g: Game, o: ConstructorParameters<typeof StarGaze>[0]): Spot[] => [{ id: 'gaze', p: () => g.trip.porch(), r: 6, icon: 'star', label: '看星星', pri: 1, ok: () => true, run: () => { const e = g.trip.porch(8.5, 1.5); e.y += 1.7; g.startMini(new StarGaze({ eye: e /* 走遠一點看，遮陽棚才不會擋住天空 */, ...o, done: r => { clearing(g, o.az === undefined ? 0 : Math.atan2(GATE[0] - g.hero.pos.x, GATE[1] - g.hero.pos.z)); o.done(r) }, az: o.az === undefined ? undefined : Math.atan2(GATE[0] - g.hero.pos.x, GATE[1] - g.hero.pos.z) })) } }]
const old = (g: Game) => g.trip.old!, oldAt = (g: Game) => V(old(g).pos.x, g.w.terrain.height(old(g).pos.x, old(g).pos.z), old(g).pos.z)

/** 還在地底，或手上有買了還沒放的東西 */
const busy = (g: Game) => g.cave.on || !!g.build || !!g.cable || !!g.S.flags.wip || !!g.S.flags.wipx
/** 第一次看到拖車 */
const meet = (g: Game) => {
  const a = g.w.atmo; if (a.hour < 8 || a.hour > 15.5) { a.hour = 14.6; a.update(0); a.flushEnv() }
  g.play([{ d: 5, p0: rel(g, 'a', 6.4, 7.2, 1.5), p1: rel(g, 'a', 5.4, 4.6, 1.9), l0: rel(g, 'a', 0, -1, 1.4), l1: rel(g, 'a', 0, -2.6, 1.3) }], () => { g.hud.banner('', '大峽谷'); g.hud.say(R, '拖車改好了！我們要出遠門囉！') })
}
export const FAR: Step[] = [
  // ── 大峽谷 ──
  { id: 'hitch', m: 7, i: 'wheel', mi: g => g.mode === 'drive' ? 'plug' : 'wheel', t: '掛上拖車', at: g => car(g) ?? hookAt(g),
    enter: (g, r) => {
      const t = g.S.trip, first = !t.van && !t.hook; g.trip.make(); g.trip.load().catch(() => { /* 出發時會再抓 */ }); if (first) { t.van = lane(g); g.trip.dress() } if (t.van) sweep(g, t.van); if (r && !first) return; if (busy(g)) { g.S.flags.hi = 1; return } meet(g)
    }, tick: g => { if (g.S.flags.hi && !busy(g) && g.mode === 'walk' && !g.frozen) { delete g.S.flags.hi; meet(g) } if (g.mode !== 'drive' || g.S.trip.hook) return; const p = hookAt(g), q = g.rover.root.absolutePosition; if (Math.hypot(p.x - q.x, p.z - q.z) > 4.6 || Math.abs(g.rover.speed) > 8) return; const v = g.trip.van!, y = v.a.yaw; g.rover.teleport(V(p.x, g.w.terrain.surface(p.x, p.z) + 1, p.z), y); g.S.trip.hook = true; g.S.trip.van = null; v.hook(g.rover); g.yaw = y; g.snd.clunk(); g.jolt(.5) }, done: g => g.S.trip.hook,
    exit: g => { const v = g.trip.van!, y = v.a.yaw, s = Math.sin(y), c = Math.cos(y), p = g.rover.root.absolutePosition; g.snd.ok(); g.valet = { x: p.x + s * 25, z: p.z + c * 25, yaw: y, t: 0 }; g.play([{ d: 2.6, p0: rel(g, 'a', 3.1, 4.6, .8), p1: rel(g, 'a', 3.0, 5.6, .9), l0: rel(g, 'a', 0, 2.6, .7), l1: rel(g, 'a', 0, 4.4, .8), fov: .8 }, { d: 3.4, p0: rel(g, 'b', -4.5, -3, 2.6), p1: rel(g, 'b', -5.2, -1, 3.6), l0: rel(g, 'a', 0, 16, 1), l1: rel(g, 'a', 0, 27, 1.4) }], () => { g.valet = null; g.rover.throttle = 0 }) } },
  { id: 'gorge', m: 7, i: 'flag', t: '開進大峽谷', sleep: false, at: g => { const w = g.w.terrain.canyon?.route[g.S.flags.wg ?? 1]; return car(g) ?? (w ? on(g, w[0], w[1]) : null) },
    enter: (g, r) => {
      if (!g.trip.on) { g.w.atmo.hour = 16.1; void g.trip.go(() => { g.S.flags.wg = 1; g.trip.enter([ENTRY[0] + 3.4, ENTRY[1], ENTRY[2]], [...ENTRY]) }, () => g.begin()); return } g.S.flags.wg ??= 1; if (r) return
      g.play([{ d: 6.2, p0: on(g, -20, -500, 30), p1: on(g, -34, -474, 13), l0: V(-60, 4, -250), l1: V(-52, -34, -330), fov: .84 }], () => { g.hud.say(R, '哇……好大！') })
    }, tick: g => {
      if (!g.trip.on) return; const P = g.w.terrain.canyon.route, f = g.S.flags; let w = f.wg ?? 1; const a = g.w.atmo; for (let i = w; i < 8; i++) if (D(g, P[i][0], P[i][1]) < (i > w ? 11 : 14)) { w = i + 1; f.wg = w; g.snd.beep(); if (w === 4) g.hud.say(A, '岩壁一層一層的，好像蛋糕。'); if (w === 5) { g.trip.slide!.start((P[4][0] + P[5][0]) / 2, (P[4][1] + P[5][1]) / 2); g.snd.alarm(9, true); g.hud.say(A, '落石！小心！') } if (w === 7) g.hud.say(R, '天黑了，找地方過夜吧。'); break }
      g.rate = a.hour < 16.2 + 1.6 * clamp((w - 1) / 6) ? RATE * 6 : RATE * .3
    }, done: g => g.trip.on && (g.S.flags.wg ?? 1) >= 8, exit: g => { delete g.S.flags.wg; g.rate = RATE } },
  { id: 'camp', m: 7, i: 'home', t: '紮營過夜', sleep: false, at: g => car(g) ?? on(g, CAMP[0], CAMP[1]), done: g => { const p = g.rover.root.absolutePosition; return Math.hypot(p.x - CAMP[0], p.z - CAMP[1]) < 14 && Math.abs(g.rover.speed) < 3.2 }, tick: (g, dt) => { if (g.mode === 'drive' && g.knows('brake') && D(g, CAMP[0], CAMP[1]) < 11) g.rover.ease(dt) },
    exit: g => {
      if (g.mode === 'drive') g.leave(); g.S.trip.camp = g.trip.van!.camp = 1; g.trip.crew(); g.snd.hiss(1); g.snd.clunk(); const a = g.w.atmo; a.hour = Math.max(17.9, Math.min(18.3, a.hour)); g.rate = (21.4 - a.hour) / 8.4; 
      g.play([{ d: 3.8, p0: rel(g, 'a', 8.4, 4.4, 1.3), p1: rel(g, 'a', 7.0, 3.2, 1.5), l0: rel(g, 'a', .6, -.6, 1.5), l1: rel(g, 'a', 1, -.6, 1.5) }, { d: 5, p0: rel(g, 'a', 11, -8, 1.2), p1: rel(g, 'a', 12.4, -9.4, 1.0), l0: rel(g, 'a', 0, 0, 2.4), l1: rel(g, 'a', -2, 6, 9), fov: .86 }], () => { a.hour = 21.4; g.hero.teleport(g.trip.porch(4.6, -1.2) /* 車停穩了才算位置 */, 0); g.yaw = 0; g.pitch = -.05 })
    } },
  { id: 'stars', m: 7, i: 'star', t: '看星星', gentle: .4, sleep: false, at: g => g.trip.porch(), enter: (g, r) => { night(g); if (!r) { g.hud.say(R, '老探測器在正北邊。'); g.hud.say(R, '火星上指南針沒用，看星星吧。') } }, spots: g => gaze(g, { cg: 'cyg', first: true, done: () => { g.S.flags.sg = 1 } }), done: g => !!g.S.flags.sg,
    exit: g => { delete g.S.flags.sg; g.S.flags.sky = 1; g.S.flags.cg_cyg = 1; g.S.sp += 3; g.hud.award(['star', ['sci', '+3']]) } },
  { id: 'follow', m: 7, i: 'star', t: '跟著星光走', gentle: .6, sleep: false, at: g => g.mode !== 'drive' && D(g, OLD[0], OLD[1]) > 40 ? g.rover.root.absolutePosition : D(g, OLD[0], OLD[1]) < 48 ? on(g, OLD[0], OLD[1]) : on(g, g.trip.guide!.at.x, g.trip.guide!.at.z), mi: g => D(g, OLD[0], OLD[1]) < 48 ? 'scan' : 'star',
    enter: g => { night(g); g.trip.guide!.show('cyg', OLD[0], OLD[1]) }, tick: (g, dt) => { if (g.mode === 'drive' && g.knows('brake') && D(g, OLD[0], OLD[1]) < 13) g.rover.ease(dt) }, done: g => D(g, OLD[0], OLD[1]) < 14 && (g.mode === 'walk' || Math.abs(g.rover.speed) < 3.2), exit: g => g.trip.guide!.hide() },
  // ── 老探測器 ──
  { id: 'brush', m: 8, i: 'brush', t: '擦掉沙子', gentle: .4, sleep: false, at: oldAt, enter: (g, r) => { night(g); if (!r) { g.hud.banner('', '老探測器'); g.hud.say(A, '沙子裡……有眼睛！') } },
    spots: g => [{ id: 'sand', p: () => old(g).pos, r: 3.8, icon: 'brush', label: '擦掉沙子', hold: 3.2, pri: 1, ok: () => g.S.trip.old < 1, run: () => { old(g).clean = 1; g.S.trip.old = 1; g.snd.loop('brush', false); g.snd.ok() }, tick: (k, dt) => { const o = old(g), p = o.pos; o.clean = Math.max(o.clean, k * .96); g.snd.loop('brush', k > 0); if (Math.random() < dt * 22) g.w.dust.puff(p.x + (Math.random() - .5) * 1.4, p.y + .9, p.z + (Math.random() - .5) * 1.4, (Math.random() - .5) * 2, .5 + Math.random() * .6, (Math.random() - .5) * 2, { s: .2, gs: .8, a: .28, life: 1.3, g: 1.6 }) } }], done: g => g.S.trip.old >= 1 },
  { id: 'wake', m: 8, i: 'plug', t: '幫它接電', gentle: .4, sleep: false, at: oldAt, enter: night, spots: g => [{ id: 'jump', p: () => old(g).pos, r: 3.8, icon: 'plug', label: '接電', hold: 1.8, pri: 1, ok: () => g.S.trip.old < 2, run: () => { g.S.trip.old = 2 }, tick: (_, dt) => { if (Math.random() < dt * 14) g.spark(V(old(g).pos.x, old(g).pos.y + .8, old(g).pos.z), 2) } }], done: g => g.S.trip.old >= 2,
    exit: g => { const o = old(g), l = V(o.pos.x, o.pos.y + 1.15, o.pos.z), h = o.face(.5, 0, -2.1); g.hero.teleport(V(h.x, g.w.terrain.height(h.x, h.z), h.z), Math.atan2(o.pos.x - h.x, o.pos.z - h.z)) /* 站到旁邊看它醒來，不擋鏡頭 */; o.wake = 1; g.snd.powerUp(); g.play([{ d: 5.4, p0: o.face(3.0, .9, .9), p1: o.face(1.9, 1.15, .35), l0: l.add(V(0, -.35, 0)), l1: l, fov: .62 }], () => { o.follow = true; o.happy = 1; g.after(1600, () => { o.happy = 0 }); g.snd.medal(); g.hud.say(A, '它睡了二十年，醒了！') }) } },
  { id: 'haul', m: 8, i: 'rope', t: '帶它回家', gentle: .4, sleep: false, at: g => rel(g, 'b', 0, -3.6, 0), enter: (g, r) => { if (r && g.S.trip.old === 2) delete g.S.flags.hl /* 吊到一半離開的，回來重拉一次 */; night(g) }, spots: g => [{ id: 'haul', p: () => rel(g, 'b', 0, -3.2, 0), r: 5, icon: 'rope', label: '拉上車', hold: .8, pri: 1, ok: () => g.S.trip.old === 2 && !g.S.flags.hl, run: () => { g.S.flags.hl = 1; if (g.mode === 'drive') g.leave(); g.snd.powerUp(); g.trip.haul(() => { g.snd.ok() }); g.play([{ d: 3.6, p0: rel(g, 'b', 5.2, -5.6, 1.5), p1: rel(g, 'b', 4.6, -3.6, 1.8), l0: rel(g, 'b', 0, -3, .8), l1: rel(g, 'b', 0, -1.2, 1.2) }], () => {}) } }], done: g => g.S.trip.old >= 3 && g.mode !== 'cine', exit: g => { delete g.S.flags.hl } },
  { id: 'stars2', m: 8, i: 'star', t: '找出口', gentle: .4, sleep: false, at: g => g.trip.porch(), enter: (g, r) => { night(g); g.w.atmo.stormTarget = .16; if (!r) g.hud.say(R, '風沙來了！只看得到幾顆星星。') }, spots: g => gaze(g, { cg: 'uma', az: 0, dim: true, cloud: .5, done: () => { g.S.flags.sg = 1 } }), done: g => !!g.S.flags.sg, exit: g => { delete g.S.flags.sg; g.S.flags.cg_uma = 1 } },
  { id: 'gate', m: 8, i: 'star', t: '開出峽谷', gentle: .5, sleep: false, at: g => g.mode !== 'drive' ? g.rover.root.absolutePosition : D(g, GATE[0], GATE[1]) < 55 ? on(g, GATE[0], GATE[1]) : on(g, g.trip.guide!.at.x, g.trip.guide!.at.z), mi: g => D(g, GATE[0], GATE[1]) < 55 ? 'flag' : 'star', enter: g => { night(g); g.w.atmo.stormTarget = .16; g.trip.guide!.show('uma', GATE[0], GATE[1]) }, done: g => g.mode === 'drive' && D(g, GATE[0], GATE[1]) < 15,
    exit: g => { g.trip.guide!.hide(); const a = g.w.atmo; a.stormTarget = 0; a.stormRate = .4; a.hour = 5.9; g.rate = 1.35 / 9; const p = g.rover.root.absolutePosition, y = Math.atan2(g.rover.fwd.x, g.rover.fwd.z); g.valet = { x: p.x + Math.sin(y) * 22, z: p.z + Math.cos(y) * 22, yaw: y, t: 0 }; g.play([{ d: 4.4, p0: on(g, p.x + 9, p.z + 14, 1.8), p1: on(g, p.x + 8, p.z + 17, 2.6), l0: on(g, p.x, p.z - 4, 1.5), l1: on(g, p.x + 2, p.z + 4, 1.4) }, { d: 5, p0: on(g, p.x + 14, p.z + 30, 13), p1: on(g, p.x + 15, p.z + 36, 17), l0: V(20, -40, 180), l1: V(10, -30, 60), fov: .84 }], () => { g.valet = null; g.rate = RATE; a.stormRate = .06; g.hud.say(R, '天亮了。我們回家！') }) } },
  // ── 小聚落 ──
  { id: 'crew', m: 11, i: 'jet', t: '接新鄰居', gentle: .4, sleep: false, at: () => null,
    enter: (g, r) => {
      if (g.trip.on) { void g.trip.go(() => { const t = g.S.trip; g.trip.leave(); if (g.mode === 'drive') g.leave(true); t.hook = false; t.camp = 0; if (t.old !== 4) g.S.sp += 6 /* 和「到家了」同一刻入帳，換場換到一半關掉也不會漏 */; t.old = 4; t.van = lane(g); sweep(g, t.van); const p = t.van, s = Math.sin(p[2]), c = Math.cos(p[2]); g.dressUp(); g.trip.dress(); g.rover.teleport(V(p[0] + s * 9, g.w.terrain.surface(p[0] + s * 9, p[1] + c * 9) + 1, p[1] + c * 9), p[2]); g.hero.teleport(on(g, 1.2, -10.5), -2.6); g.yaw = -2.6; g.snap(); g.w.atmo.hour = 8.2 }, () => { g.hud.award(['scan', 'home', ['sci', '+6']]); g.begin() }); return }
      g.trip.port(); if (r) return; g.hud.banner('', '小聚落'); g.hud.say(E, '新鄰居快到了，幫他們降落！')
    }, tick: g => { if (g.trip.on || g.S.flags.rk || g.mode !== 'walk' || g.frozen || g.hud.popping || g.stepT < (g.S.flags.lt ? 1.5 : 5)) return; g.S.flags.lt = 1; g.trip.port(); g.startMini(new LandMini({ pad: PORT, from: [34, 24], h: 190, wind: .3, fuel: 1.3, vy: -14, big: 1.75, done: () => { g.S.flags.rk = 1; g.S.flags.folk = 2; g.trip.town() } }, g.trip.rocket!)) }, done: g => !!g.S.flags.rk && g.mode === 'walk',
    exit: g => { delete g.S.flags.lt; const v = (x: number, h: number, z: number) => { const X = PORT[0] + x, Z = PORT[1] + z; return V(X, g.w.terrain.surface(X, Z) + h, Z) }; g.play([{ d: 5.4, p0: v(13, 1.4, 12), p1: v(10.5, 1.6, 10.5), l0: v(0, 4.4, 0), l1: v(1.8, 2.6, 1.8), fov: .84 }], () => { g.snd.big(); g.hud.say(E, '第二批居民，平安降落！') }) } },
  { id: 'homes', m: 11, i: 'home', t: '蓋新家', foot: true, gentle: .6, sleep: false, at: g => { const v = fresh(g); if (v) return v.port(); const s = plot(g); return on(g, s[0], s[1]) },
    enter: g => { g.S.flags.h0 ??= g.S.sim.mods.filter(m => m.kind === 'hab' && m.linked).length }, tick: g => { const v = fresh(g), s = plot(g), d = D(g, s[0], s[1]); if (!v && !g.build && d < 9 && g.mode === 'walk') g.startBuild('hab'); else if (!v && g.build && d > 22) g.endBuild(); if (v && !v.m.linked) g.offerCable(v.m.id, 'c_h') }, done: g => g.S.flags.h0 !== undefined && g.S.sim.mods.filter(m => m.kind === 'hab' && m.linked).length > g.S.flags.h0,
    exit: g => { delete g.S.flags.h0; delete g.S.flags.c_h; SITE = null; g.S.flags.town = 1; g.trip.town(); const a = g.w.atmo; a.hour = 17.1; g.rate = 1.0 / 8; g.play([{ d: 8, p0: on(g, 24, -26, 4), p1: on(g, 19, -30, 8), l0: V(-4, 2, 0), l1: V(-8, 2, 2), fov: .84 }], () => { g.rate = RATE; g.snd.big(); g.hud.award(['home', 'two', 'star']); a.hour = 18.2 }) } },
  { id: 'fuel', m: 11, i: 'drop', t: '幫火箭加水', gentle: .6, sleep: false, at: g => on(g, PORT[0] + 6.5, PORT[1] + 6.5), enter: (g, r) => { const a = g.w.atmo; if (!r) { a.hour = 9.2; a.update(0); a.flushEnv(); g.hud.say(E, '火箭加滿水，就能飛回來。') } g.trip.port() }, spots: g => [{ id: 'fuel', p: () => on(g, PORT[0] + 5.6, PORT[1] + 5.6), r: 4.6, icon: 'drop', label: '加水', hold: 2.8, pri: 1, ok: () => !g.S.flags.fl, run: () => { g.S.flags.fl = 1; g.snd.hiss(1.4); g.snd.ok() }, tick: (k, dt) => { void k; if (Math.random() < dt * 24) { const q = Math.random() * TAU, y = g.w.terrain.surface(PORT[0], PORT[1]) + 7 + Math.random() * 4; g.w.dust.puff(PORT[0] + Math.cos(q) * 1.5, y, PORT[1] + Math.sin(q) * 1.5, Math.cos(q) * 1.2, -.4, Math.sin(q) * 1.2, { s: .5, gs: 1.4, a: .2, c: 3, life: 1.8, g: .6 }) } } }], done: g => !!g.S.flags.fl, exit: g => { delete g.S.flags.fl } },
  { id: 'launch', m: 11, i: 'jet', t: '發射！', gentle: .5, sleep: false, at: g => on(g, SAFE[0], SAFE[1]), enter: g => { g.trip.port() }, spots: g => [{ id: 'fire', p: () => on(g, SAFE[0], SAFE[1]), r: 4.6, icon: 'jet', label: '點火', pri: 1, ok: () => (g.S.flags.rk ?? 0) < 2, run: () => g.startMini(new Launch(() => g.startMini(new LandMini({ pad: PORT, from: [30, -26], h: 200, wind: .5, fuel: 1.35, vy: -17, big: 1.6, done: () => { g.S.flags.rk = 2; g.trip.port() } }, g.trip.rocket!)))) }], done: g => (g.S.flags.rk ?? 0) >= 2 && g.mode === 'walk',
    exit: g => { g.tuneT = g.t + 26; g.S.sp += 10; const p = on(g, SAFE[0], SAFE[1]), a = Math.atan2(PORT[0] - p.x, PORT[1] - p.z), s = Math.sin(a), c = Math.cos(a), at = (r: number, f: number, h: number) => on(g, p.x + c * r + s * f, p.z - s * r + c * f, h); g.hero.teleport(at(0, 0, 0), a); g.trip.gather(at); g.play([{ d: 5, p0: at(3.4, -5.4, 1.5), p1: at(2.2, -4.6, 1.7), l0: at(-1, 8, 2.4), l1: at(-1, 16, 4.6), fov: .8 }, { d: 5, p0: at(-3.6, 5.2, 1.2), p1: at(-2.6, 5.4, 1.4), l0: at(.4, 0, 1.3), l1: at(.4, 0, 1.4), fov: .7 }], () => { g.snd.medal(); g.hud.award(['jet', 'check', ['sci', '+10']]); g.hud.say(E, '謝謝你們，火星小鎮！') }) } },
]
/** 站在這裡看發射：離火箭五十公尺 */
const SAFE = PLAZA
const fresh = (g: Game): ModView | undefined => [...g.views.values()].find(v => v.m.kind === 'hab' && !v.m.linked && v.m.id !== 1)
/** 新家蓋哪：離基地最近、蓋得下的空地 */
let SITE: [number, number] | null = null
const plot = (g: Game) => { if (SITE && (g.build || !g.siteCheck('hab', SITE[0], SITE[1]))) return SITE; for (let r = 11; r < 29; r += 1.5) for (let i = 0; i < 28; i++) { const a = 3.6 + i / 28 * TAU, x = Math.sin(a) * r, z = Math.cos(a) * r; if (!g.siteCheck('hab', x, z)) return SITE = [x, z] } return SITE = [20, -20] }

/** 除錯跳關：把長途遠征每一步該有的東西補齊 */
export function far(s: Save, id: string, at: (id: string) => boolean) {
  const t = s.trip, i = FAR.findIndex(x => x.id === id), C = [...CAMP] as [number, number]; if (at('hitch')) { t.hook = true; s.rover.bat = 6; s.sim.battery = 12 } if (i >= 1 && i <= 9) { t.in = i > 0; const P: [number, number, number] = i < 2 ? [...ENTRY] : i < 3 ? [2, -64, .6] : i < 5 ? [C[0], C[1], .3] : i < 9 ? [OLD[0] + 3, OLD[1] - 8, .1] : [30, 300, .2]; s.rover.p = P; s.hero = [P[0] + 3.4, P[1], P[2]]; s.hour = i < 2 ? 16.1 : i < 3 ? 17.6 : 21.4 }
  if (i === 1) t.in = false; if (at('camp')) t.camp = id === 'stars' ? 1 : 0; if (at('stars')) { s.flags.sky = 1; s.flags.cg_cyg = 1 } if (at('brush')) t.old = 1; if (at('wake')) t.old = 2; if (at('haul')) t.old = 3; if (at('gate')) { t.old = 4; t.hook = false; t.camp = 0; t.van = [-22, -28, -2.4]; s.flags.cg_uma = 1; s.hour = 9 } if (at('crew')) { s.flags.rk = 1; s.flags.folk = 2 } if (at('homes')) s.flags.town = 1; if (at('launch')) s.flags.rk = 2; if (id === 'launch') s.hero = [SAFE[0] - 3, SAFE[1] + 6, -2.2]; if (id === 'fuel') s.hero = [PORT[0] + 12, PORT[1] + 14, -2.4]
}
/** 點火：按住把推力推到底，火箭離地；升空、分離，都可以點一下跳過 */
export class Launch implements Mini {
  btn = true; private t = 0; private k = 0; private continuous = 0; private release = 0; private ph = 0; private y = 0; private v = 0; private sy = 0; private last = 0; private o = V(0, 0, 0); private off = () => {}
  constructor(private cb: () => void) {}
  start(g: Game) { { const c = g.hero.pos, a = Math.atan2(PORT[0] - c.x, PORT[1] - c.z), s = Math.sin(a), q = Math.cos(a); g.trip.gather((r, f, h) => on(g, c.x + q * r + s * f, c.z - s * r + q * f, h)) } /* 大家先站過來，火箭旁邊不可以有人 */ g.tuneK = 'launch'; g.tuneT = 1e9; const T = g.w.terrain; this.o.set(PORT[0], T.surface(PORT[0], PORT[1]) + .1, PORT[1]); g.trip.rocket!.free(); g.trip.rocket!.stack(true); this.cam(g, true); const f = () => { if (this.ph > 0 && this.t > .8) this.next(g) }; g.w.canvas.addEventListener('pointerdown', f); this.off = () => { g.w.canvas.removeEventListener('pointerdown', f); g.w.atmo.alt = 0; const r = g.trip.rocket!; r.thr = r.thr2 = 0; g.snd.loop('jet', false) } }
  cancelPress() { this.continuous = 0; if (this.t <= 40 && !this.ph) this.k = 0 }
  private next(g: Game) { this.ph++; this.t = 0; if (this.ph === 1) { g.hud.action(null); g.hud.gauge(null); g.hud.gesture(''); g.snd.boom(8); navigator.vibrate?.(120) } if (this.ph === 2) { this.y = 900; this.v = 120 } if (this.ph === 3) { this.sy = 0; g.snd.clunk(); g.snd.thud(.8) } if (this.ph === 4) { const r = g.trip.rocket!; r.thr = r.thr2 = 0; r.stack(false); r.ship.position.y = 12.5; g.snd.loop('jet', false); g.endMini(); this.cb() } }
  private cam(g: Game, snap = false) {
    const c = g.hero.pos, o = this.o, y = o.y + this.y, a = Math.atan2(o.x - c.x, o.z - c.z), s = Math.sin(a), q = Math.cos(a); if (this.ph <= 1 && this.t < 5.2 || this.ph === 0) g.camFix = { p: V(c.x - s * 4.4 + q * 1.1, c.y + 1.75, c.z - q * 4.4 - s * 1.1), l: V(o.x, Math.min(y + 5, o.y + 90 + (y - o.y) * .6), o.z), fov: this.ph ? .74 : .56, k: snap ? 99 : 5 }
    else if (this.ph === 1) g.camFix = { p: V(o.x + 16, y - 16, o.z - 13), l: V(o.x, y + 6, o.z), fov: .8, k: 99 }
    else g.camFix = { p: V(o.x + 21 - this.t * .6, y + 13, o.z - 17), l: V(o.x, y + 8 + Math.min(this.sy, 26) * .16 - Math.max(0, this.t - 2.6) * 1.1, o.z), fov: .8, k: 99 }
  }
  update(g: Game, dt: number, held: boolean) {
    const r = g.trip.rocket!, o = this.o; this.t += dt; const eye = g.w.cam.position, al = clamp((this.y - 70) / 420); g.w.atmo.alt = al * al * (3 - 2 * al)
    if (this.ph === 0) {
      const release = g.hud.input?.releases ?? 0
      if (release !== this.release) { this.release = release; this.cancelPress() }
      if (this.t > 40 && this.t - dt <= 40) g.hud.assisting(); this.continuous = held ? this.continuous + dt : 0
      this.k = clamp(this.t > 40 ? this.k + dt / 3 : this.continuous / 2.6)
      r.thr = this.k * .8; g.jolt(this.k * dt * 9); g.hud.gesture(held ? '' : 'hold', 'press'); g.hud.action({ icon: 'jet', label: '按住' }, this.k, null, 1); const n = Math.ceil(3 - this.k * 3); if (n !== this.last && this.k > 0) { this.last = n; if (n > 0) { g.hud.toast(`<b style="font-size:1.6em">${n}</b>`); g.snd.beep() } } if (this.k >= 1) { if (this.t <= 40) g.learn('launch'); this.next(g) }
    } else if (this.ph === 1) { r.thr = 1; this.v += (1.6 + this.t * 1.1) * dt; this.y += this.v * dt; g.jolt(dt * 9 * Math.exp(-this.y / 160)); r.leg = Math.max(0, 1 - Math.max(0, this.t - 3) / 1.6); if (this.t > 10.5) this.next(g) }
    else if (this.ph === 2) { r.thr = this.t < 2.2 ? 1 : 0; this.y += 60 * dt; if (this.t > 2.8) this.next(g) }
    else if (this.ph === 3) { r.thr2 = this.t > .7 ? 1 : 0; this.sy += (1.5 + Math.max(0, this.t - .7) * 7) * dt; r.ship.position.y = 12.5 + this.sy; r.fin = clamp(this.t - 1.2); this.y += 24 * dt; if (this.t > 5.2) this.next(g) }
    if (this.ph > 3) return; if (this.ph === 1 || this.ph === 0) blast(g, o, r.thr * Math.exp(-this.y / 24)); g.snd.loop('jet', r.thr + r.thr2 > .03, Math.max(r.thr, r.thr2) * (this.ph > 1 ? .5 : 1.2), .8); const w = this.ph === 3 ? Math.sin(Math.min(1, this.t / 5) * 1.2) * .5 : 0; r.set(V(o.x, o.y + this.y, o.z), w, 0); r.update(dt, eye); this.cam(g)
  }
  end() { this.off() }
}
/** 噴流把地上的塵土整圈往外推 */
function blast(g: Game, o: Vector3, k: number) { if (k < .04) return; for (let i = 0; i < 7; i++) if (Math.random() < k) { const q = Math.random() * TAU, v = 9 + 15 * k * Math.random(); g.w.dust.puff(o.x + Math.cos(q) * 3, o.y + .4, o.z + Math.sin(q) * 3, Math.cos(q) * v, .8 + Math.random() * 2, Math.sin(q) * v, { s: 1.3 + k, gs: 3.8, a: .30, life: 2 + Math.random() * 1.6, g: .5, drag: 1.1 }) } }
