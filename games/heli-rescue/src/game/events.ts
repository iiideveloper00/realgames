import type { Vector3 } from '@babylonjs/core/Maths/math.vector'
import { hdist, lerp, V } from '../core/math'
import { hasFac, save } from '../core/save'
import type { Outfit, Pose } from '../people/human'
import { makeCargo, makeTrawler, type Ship } from '../ships/ship'
import { HOSP, makeCapsized, makeYacht, RIG, type WindFarm } from '../ships/structures'
import type { Flame } from '../sea/fire'
import type { Game, Npc, Pad } from './game'
import type { Step } from './missions'
import { areaAt, seaSpot } from './places'
import type { Victim } from './victim'
const HQ = '基地', SW = '救生員', DOC = '醫官'
export const wait = (g: Game, s: number) => { const t = g.time; return () => g.time - t > s }
import { anchorage } from './wash'
export type OpId = 'eye' | 'drift' | 'yacht' | 'trawler' | 'capsize' | 'search' | 'turbine' | 'rigfire' | 'shipfire' | 'medevac' | 'sick' | 'flood' | 'ledge' | 'relay'
/** 一件出勤事件：par 是熟手大概要幾秒，zone 是同一處設施不連續出現 */
export interface Op { id: OpId; name: string; par: number; tag: 'hoist' | 'fire' | 'med' | 'raft' | 'search'; dark?: boolean; run: (g: Game, r: () => number) => Step }
const pick = <T>(r: () => number, L: T[]) => L[Math.floor(r() * L.length) % L.length]
const deal = <T>(r: () => number, L: T[], n: number) => { const a = [...L]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a.slice(0, n) }
const JOBS = ['釣客', '甲板員', '輪機員', '大副', '廚師', '潛水教練', '實習生', '船東', '機工', '觀測員', '研究員', '攝影師']
const chill = (s: number) => s * (hasFac('med') ? 1.2 : 1) * (save.assist === 0 ? 1.25 : 1)
const near = (g: Game, vs: Victim[]) => { let b: Victim | null = null, d = 1e9; for (const v of vs) if (v.state === 'wait' && v.found && !v.goTo) { const q = hdist(v.pos, g.fl.pos); if (q < d) { d = q; b = v } } return b }
const live = (vs: Victim[]) => { let n = 0; for (const v of vs) if (v.state === 'wait' || v.state === 'hook') n++; return n }
/** 把這批人都接走（或錯過）為止 */
function* pickup(g: Game, vs: Victim[], at: () => Vector3, T = 0, why = ''): Step {
  const t0 = g.time, old = g.tick; if (T) g.setTimer(T, why); let seek = false; const name = '把人吊上來', aim = () => near(g, vs)?.center() ?? null
  g.goal(name, aim, 12); g.tick = (dt) => { old?.(dt); if (T && g.time - t0 > T) for (const v of vs) if (v.state === 'wait' && !v.goTo) g.lose(v, why === '失溫' ? '失溫了' : '被大浪捲走'); const need = live(vs) > 0 && !near(g, vs) && !g.winch.out && !vs.some((v) => v.goTo && v.state === 'wait'); if (need !== seek) { seek = need; if (need) g.goal('找另一個人', () => g.seek(at()), 90); else g.goal(name, aim, 12) } }
  yield () => (live(vs) === 0 && !g.winch.out) || (!!g.groups.length && g.enough(1, 75)); g.tick = old; if (T) g.setTimer(0); g.fx.smokeAt = null
}
/** 落水的人：找到之前不標位置 */
function overboard(g: Game, r: () => number, at: Vector3, n: number, spread: number, jobs: string[], found = false) { const c = V((r() - 0.5) * 0.5, 0, (r() - 0.5) * 0.5); return jobs.slice(0, n).map((k, i) => { const a = r() * 6.28, d = spread * (0.35 + 0.65 * r()), v = g.victim(i % 2 ? 'oilskin' : 'crew', k, null, V(at.x + Math.sin(a) * d, 0, at.z + Math.cos(a) * d)); v.drift.copyFrom(c); v.found = found; v.light(true); return v }) }
const aboard = (g: Game, s: Ship, o: Outfit, job: string, p: Vector3, pose: Pose) => g.victim(o, job, s, p, pose)
/** 下一個現場：從上一個現場往外找，同一天每次都一樣 */
/** 每種出勤的現場在哪裡（和 run 開頭用同一個隨機順序） */
export function placeOf(id: string, r: () => number, from: Vector3) { return id === 'turbine' ? V(430, 0, 330) : id === 'rigfire' || id === 'medevac' ? V(-520, 0, -120) : id === 'search' ? seaSpot(r, from, 330, 620) : id === 'shipfire' ? seaSpot(r, from, 420, 820) : VOP.has(id) ? from : seaSpot(r, from) }
const VOP = new Set(['ledge', 'relay', 'flood'])
const sp = (g: Game, r: () => number, a?: number, b?: number) => (g.from = seaSpot(r, g.from, a, b))
const day = (g: Game) => g.env.w.sunI > 0.5

export const OPS: Record<Exclude<OpId, 'eye' | 'flood' | 'ledge' | 'relay'>, Op> = {
  drift: { id: 'drift', name: '落海搜救', par: 95, tag: 'search', *run(g, r) {
    const at = sp(g, r), nm = areaAt(at), n = r() < 0.6 ? 2 : 1; g.newSite(nm); g.total += n; const vs = overboard(g, r, at, n, 75, deal(r, JOBS, n)); if (day(g)) g.fx.smokeAt = vs[0].pos
    g.radio(HQ, `${nm}，${n > 1 ? '兩' : '一'}個人落海。`, '找人'); g.goal(`飛往${nm}`, () => at, 90); yield () => hdist(g.fl.pos, at) < 170 || vs.some((v) => v.found)
    if (!vs.some((v) => v.found)) { g.radio(SW, day(g) ? '找橘色煙霧！' : '找閃燈！'); g.goal('把人找出來', () => g.seek(at), 90); yield () => vs.some((v) => v.found) } yield* pickup(g, vs, () => at, chill(200), '失溫') } },
  yacht: { id: 'yacht', name: '帆船失控', par: 120, tag: 'hoist', *run(g, r) {
    const at = sp(g, r), nm = areaAt(at); g.newSite(nm); g.total += 2; const s = makeYacht(g.scene); s.pos.copyFrom(at); s.heading = r() * 6.28; s.list = 0.10; s.response = 1.15; g.addShip(s, 0, 2.5); const y = s.deckY(-4), J = deal(r, JOBS, 2), vs = [aboard(g, s, 'oilskin', J[0], V(-0.6, y + 0.12, -4.6), 'wave'), aboard(g, s, 'crew', J[1], V(0.75, y + 0.12, -3.0), 'cling')]
    g.radio(HQ, '帆船進水，從船尾進去。'); g.goal('去救帆船', () => s.pos, 50); yield () => hdist(g.fl.pos, s.pos) < 120; const t0 = g.time, T = 230 * g.ease, old = g.tick; g.tick = (dt) => { old?.(dt); const k = Math.min(g.soft ? 1 : 1.4, (g.time - t0) / T); s.sink = lerp(s.sink, 0.9 * k, dt); s.list = lerp(s.list, 0.10 + 0.25 * k, dt) }; try { yield* pickup(g, vs, () => s.pos, T, '沉沒') } finally { g.tick = old } } },
  trawler: { id: 'trawler', name: '漁船進水', par: 120, tag: 'hoist', *run(g, r) {
    const at = sp(g, r), nm = areaAt(at); g.newSite(nm); g.total += 2; const s = makeTrawler(g.scene); s.pos.copyFrom(at); s.heading = r() * 6.28; s.list = 0.16; g.addShip(s, 0); const vs = [aboard(g, s, 'oilskin', '船長', V(0.3, s.deckY(1.5) + 4.52, 3.6), 'wave'), aboard(g, s, 'crew', '輪機員', V(0.2, s.deckY(8.2) + 0.12, 8.2), 'cling')]
    g.radio(HQ, '漁船進水，兩個人。', '兩個人！'); g.goal('去救漁船', () => s.pos, 50); yield () => hdist(g.fl.pos, s.pos) < 120; const t0 = g.time, T = 230 * g.ease, old = g.tick; let wave = false; g.tick = (dt) => { old?.(dt); const k = Math.min(g.soft ? 1 : 1.4, (g.time - t0) / T); s.sink = lerp(s.sink, 1.7 * k, dt); s.list = lerp(s.list, 0.16 + 0.18 * k + (wave ? 0.08 : 0), dt * 0.7); if (!wave && k > 0.35) { wave = true; g.bigWave(s.pos) } }; try { yield* pickup(g, vs, () => s.pos, T, '沉沒') } finally { g.tick = old } } },
  capsize: { id: 'capsize', name: '小艇翻覆', par: 130, tag: 'raft', *run(g, r) {
    const at = sp(g, r), nm = areaAt(at); g.newSite(nm); const s = makeCapsized(g.scene); s.pos.copyFrom(at); s.heading = r() * 6.28; g.addShip(s, 0, 2.5); const J = deal(r, JOBS, 5), hull = [aboard(g, s, 'crew', J[0], V(0, 0.62, 0.6), 'cling'), aboard(g, s, 'oilskin', J[1], V(0.1, 0.60, -1.5), 'wave')], sea = overboard(g, r, V(at.x + 22, 0, at.z + 14), 3, 11, J.slice(2), true), vs = [...hull, ...sea]; g.total += 5
    g.radio(HQ, '小艇翻了，先投救生筏！', '先投筏'); g.goal('去救小艇', () => s.pos, 50); yield () => hdist(g.fl.pos, s.pos) < 130; const centre = V(), mid = () => { let x = 0, z = 0, n = 0; for (const v of sea) if (v.state === 'wait' && !v.goTo) { x += v.pos.x; z += v.pos.z; n++ } return n ? centre.set(x / n, 0.5, z / n) : null }; g.raftDrop(true); let drops = 0; g.goal('投到人旁邊', mid, 25); if (!save.tips.raft) { save.tips.raft = 1; g.hint('飛低點') }
    g.onRaft = (b, mine) => { drops++; const w = sea.filter((v) => v.state === 'wait' && !v.goTo && hdist(v.pos, b.pos) < 38); w.forEach((v, i) => (v.goTo = { ship: b, seat: V(Math.sin(i * 2.1) * 0.85, 0.42, Math.cos(i * 2.1) * 0.85) })); const d = mid(); if (!w.length) { if (mine) g.hud.les.miss('raft'); g.hint(drops > 2 ? '用吊的' : '太遠', true) } else { if (mine) g.hud.les.got('raft'); g.radio(SW, '游過去了，漂亮！', '漂亮！'); g.score += 120 } if (d && drops > 2) g.raftDrop(false); if (!d) g.raftDrop(false) }
    const T = chill(210), t0 = g.time, old = g.tick, got = new Set<Victim>(); g.setTimer(T, '失溫'); g.tick = (dt) => { old?.(dt); for (const v of sea) if (v.state === 'safe' && !got.has(v)) { got.add(v); g.take(v.name); g.snd.good(); g.hud.pop(`${v.name}上筏`, `${got.size} / 3`) } if (g.time - t0 > T) for (const v of vs) if (v.state === 'wait' && !v.goTo) g.lose(v, '失溫了') }
    yield () => !mid() || drops > 2; g.raftDrop(false); g.goal('吊起船上的人', () => near(g, vs)?.center() ?? null, 12); yield () => live(vs) === 0 && !g.winch.out; g.onRaft = null; g.setTimer(0); g.tick = old; if (got.size) g.radio(HQ, '筏上的交給巡護艇。') } },
  search: { id: 'search', name: '夜間漂流搜索', par: 160, tag: 'search', dark: true, *run(g, r) {
    const lkp = sp(g, r, 330, 620), nm = areaAt(lkp), a = r() * 6.28, kn = 0.20 + r() * 0.14, cur = V(Math.sin(a) * kn, 0, Math.cos(a) * kn), mins = 9 + Math.floor(r() * 8), c = V(lkp.x + cur.x * 60 * mins, 0, lkp.z + cur.z * 60 * mins); g.newSite(nm); g.total += 2; const vs = overboard(g, r, c, 2, 70, deal(r, JOBS, 2)); for (const v of vs) v.drift.copyFrom(cur)
    g.chart = { lkp, cur, mins, r: 110 }; if (!g.can('light')) g.spotOn(false); g.radio(HQ, '兩個人落海，順著紅線找。', '找人'); g.goal('去落海點', () => lkp, 60); yield () => hdist(g.fl.pos, lkp) < 120 || vs.some((v) => v.found); if (!vs.some((v) => v.found)) { g.goal('把人找出來', () => g.seek(c), 120); /* 引導直接指向熱像鍵 */ } let f = g.time + 22, n = 0; const old = g.tick; g.tick = (dt) => { old?.(dt); const v = vs.find((x) => x.state === 'wait' && !x.found); if (v && g.time > f && n < 5) { n++; f = g.time + 38; g.flare(v.pos) } }
    yield () => vs.some((v) => v.found); yield* pickup(g, vs, () => c, chill(240), '失溫'); g.tick = old; g.chart = null } },
  turbine: { id: 'turbine', name: '風機救援', par: 130, tag: 'hoist', *run(g, r) {
    const F = g.zone('farm') as WindFarm, i = [1, 2, 5, 6, 9, 10][Math.floor(r() * 6)], J = deal(r, ['維修技師', '風機工程師', '潛水教練', '實習技師'], 2); g.newSite('離岸風場'); g.from = V(430, 0, 330); g.total += 2; F.reset(); const at = F.deck(i), vs = [-1, 1].map((k, j) => aboard(g, F, j ? 'oilskin' : 'crew', J[j], F.deck(i, k * 1.3, -6 - j * 1.2).subtract(F.pos), j ? 'cling' : 'wave')); vs.forEach((v) => (v.group = '機艙'))
    yield* brake(g, F, i, vs, at) } },
  rigfire: { id: 'rigfire', name: '平台滅火', par: 150, tag: 'fire', *run(g, r) {
    const R = g.zone('rig'); g.newSite('海神平台'); g.from = V(-520, 0, -120); const S = deal(r, FIRES, 3).map((p) => g.flame(R.toWorld(p), 4.6, true, 2)); g.flame(R.toWorld(RIG.flare), 3.4, false).k = 1; g.radio(HQ, '平台失火，三處！', '失火！'); yield* douse(g, S, () => R.pos, 260 * g.ease); g.radio('海神平台', '火滅了！謝謝你們。') } },
  shipfire: { id: 'shipfire', name: '貨輪失火', par: 200, tag: 'fire', *run(g, r) {
    const at = sp(g, r, 420, 820); if (g.mission?.anchorage) { at.set(anchorage[0],0,anchorage[1]); g.from.copyFrom(at) } const nm = g.mission?.anchorage ? '東南錨地' : areaAt(at); g.newSite(nm); g.total += 2; const s = makeCargo(g.scene); s.pos.copyFrom(at); s.heading = r() * 6.28; s.list = 0.03; g.addShip(s, 0, 9); const cy = s.deckY(0) + 3.8, L = [V(-2, cy, 10), V(3, cy, -4), V(-3, cy, -20)], S = L.map((p) => { const f = g.flame(s.toWorld(p), 5, true, 1.7); f.follow = () => s.toWorld(p); return f }), fy = s.deckY(41), J = deal(r, JOBS, 2), vs = [aboard(g, s, 'oilskin', J[0], V(1.2, fy + 0.15, 40.5), 'wave'), aboard(g, s, 'crew', J[1], V(-0.6, fy + 0.15, 41.8), 'cling')]
    g.radio(HQ, '貨輪失火，船頭有兩個人。', '失火！'); yield* douse(g, S, () => s.pos, 220 * g.ease, false, 105); yield* pickup(g, vs, () => s.pos, 200 * g.ease, '濃煙嗆昏') } },
  medevac: { id: 'medevac', name: '平台後送', par: 160, tag: 'med', *run(g, r) {
    const R = g.zone('rig'), nm = pick(r, ['鑽井工', '平台廚師', '起重技師', '安全主管']); g.newSite('海神平台'); g.from = V(-520, 0, -120); g.total += 1; const P = g.pad(R.toWorld(RIG.pad), '海神平台', 10.5); g.radio(HQ, '平台有病人，送醫院。', '送醫院'); yield* boardPatient(g, P, nm); yield* hospital(g, nm) } },
  sick: { id: 'sick', name: '海上急症', par: 170, tag: 'med', *run(g, r) {
    const at = sp(g, r), nm = areaAt(at); g.newSite(nm); g.total += 1; const s = makeTrawler(g.scene); s.pos.copyFrom(at); s.heading = r() * 6.28; g.addShip(s, 0); const v = aboard(g, s, 'oilskin', '老船長', V(0.2, s.deckY(8.2) + 0.12, 8.2), 'cling'); g.radio(HQ, '老船長胸口痛，送醫院！', '送醫院'); g.goal('去救漁船', () => s.pos, 50); yield () => hdist(g.fl.pos, s.pos) < 120; yield* pickup(g, [v], () => s.pos); g.names.pop(); g.aboard--; yield* hospital(g, '老船長') } },
}
/** 平台上會起火的地方（平台座標）：避開井架與吊車的上方 */
const FIRES = [V(-1, RIG.deck + 4.1, -13.5), V(2.5, RIG.deck + 3.1, 13.5), V(-23.5, RIG.deck + 0.1, -4.5), V(-4, RIG.deck + 0.3, -7), V(-21.5, RIG.deck + 2.9, -13)]
export { FIRES }
/** 風機煞車打滑：葉片停一陣、轉一陣 */
export function* brake(g: Game, F: WindFarm, i: number, vs: Victim[], at: Vector3): Step {
  F.spin[i] = 0; let on = false, next = 1e9; const old = g.tick; g.radio(HQ, '風機頂有人，從尾端靠近。'); g.goal('飛上風機', () => at, 40); g.tick = (dt) => { old?.(dt); if (g.time > next) { on = !on; next = g.time + (on ? 5 : 11 + Math.random() * 6); if (on) { g.snd.creak(1.2); g.radio('技師', '葉片在轉！別過來！') } } F.spin[i] = lerp(F.spin[i], on ? 0.75 : 0, dt * 0.9) }
  yield () => hdist(g.fl.pos, at) < 130; next = g.time + 7; if (!save.tips.farm) { save.tips.farm = 1; g.hint('紅平台') } yield* pickup(g, vs, () => at); g.tick = old
}
/** 吊桶滅火，直到火都熄了或消防船接手 */
export function* douse(g: Game, S: Flame[], at: () => Vector3, T: number, story = false, R = 78): Step {
  if (g.soft && story) T = 1e9
  const active: Flame[] = [], left = () => { active.length = 0; for (const f of S) if (f.k > 0) active.push(f); return active }, n = S.length; g.goal('飛往火場', at, 60); yield () => hdist(g.fl.pos, at()) < 260; g.bucket(true); let tip = -1, few = n, lastT = g.time, help = false; const dip = V(), t0 = g.time, old = g.tick; g.setTimer(T, story ? '火勢失控' : '消防船抵達'); const tick = (dt: number) => { old?.(dt); const w = g.winch, L = left(), st = !w.out || (w.water < 0.55 && !w.dumping) ? 1 : 2; if (L.length < few) { few = L.length; lastT = g.time } if ((g.soft || g.hud.les.skipped('act')) && L.length && g.can('act') && g.time - lastT > 45) { const f = L[L.length - 1]; g.aid = true; if (!help) { help = true; g.radio(HQ, '消防船來幫忙了。') } f.k -= dt * 0.35; if (Math.random() < dt * 8) g.fire.puff(f.p, 6); if (f.k < 0.12) { f.k = 0; g.fire.puff(f.p, 34); g.snd.steam() } } /* 「輕鬆」太久沒滅掉一處，消防船幫忙噴一處 */ for (const f of L) if (!w.dumping && f.k > 0) f.k = Math.min(1, f.k + dt * 0.010); if (st !== tip) { tip = st; if (st === 1) { const c = at(), x = g.fl.pos.x - c.x, z = g.fl.pos.z - c.z, l = Math.hypot(x, z) || 1; dip.set(c.x + x / l * R, 0, c.z + z / l * R); g.goal('去舀水', () => dip, 14) } else g.goal('澆熄它！', () => { const L = left(); let b: Flame | null = null, d = 1e9; for (const f of L) { const q = hdist(f.p, g.winch.pos); if (q < d) { d = q; b = f } } return b ? b.p : null }, 12) } }; g.tick = tick
  yield () => !left().length || g.time - t0 > T; const out = n - left().length; save.stat.fires += out; g.setTimer(0); g.tick = old; if (story && left().length) { g.fail('平台保不住了'); yield () => false } if (left().length) { g.radio(HQ, '消防船到了，交給他們。'); for (const f of S) f.k = Math.min(f.k, 0.0) } g.goal('收起吊桶', null); g.setAction(null); g.bucketIn(); yield () => !g.winch.out; g.bucket(false)
}
/** 停在機坪等人上機：停著才跑，太早離地就停下來等，目標變回「降落」，再停好就接著上。stop：不等了（橋斷了） */
export function* boarding(g: Game, P: Pad, land: string, L: { n: Npc; /** 第幾秒開始跑 */ at: number; out?: number; hop: () => void }[], stop = () => false): Step {
  let on: boolean | null = null, off = 0, n = 0; const t0 = g.time, old = g.tick, to = () => V(P.p.x, P.p.y + 1, P.p.z)
  const set = (v: boolean) => { if (on !== null && !v) g.hint('等他！', true); on = g.sit = v; if (v) g.goal('停穩別動', null); else g.goal(land, to, 12) }
  for (const q of L) q.n.done = () => { n++; q.hop() }
  set(true); g.tick = (dt) => { old?.(dt); const here = g.landed && g.padAt === P; off = here ? 0 : off + dt; const v = here || (!!on && off < 0.6); if (v !== on) set(v); for (const q of L) { if (!q.n.done) continue; if (here && g.time > t0 + q.at) q.n.to ??= () => g.landed && g.padAt === P ? g.door(q.out) : null; else if (q.n.to) { q.n.to = null; q.n.h.pose = q.n.idle } } }
  yield () => n >= L.length || stop(); for (const q of L) if (q.n.done) { q.n.to = q.n.done = null; q.n.h.pose = q.n.idle } g.sit = false; g.tick = old
}
/** 降落在平台，病患和醫護跑步登機 */
export function* boardPatient(g: Game, P: Pad, nm: string): Step {
  const a = g.npc('crew', V(P.p.x - 8.6, P.p.y, P.p.z + 2.6), 1.6), b = g.npc('oilskin', V(P.p.x - 9.4, P.p.y, P.p.z + 1.2), 1.6); g.goal('降落平台', () => V(P.p.x, P.p.y + 1, P.p.z), 12); yield () => g.landed && g.padAt === P && g.can('ldown'); g.radio(HQ, '別動，讓他們上來。', '別動'); a.speed = b.speed = 2.4; yield* boarding(g, P, '降落平台', [{ n: a, at: 0, out: 2, hop: () => g.hop(a) }, { n: b, at: 0, out: 2.54, hop: () => g.hop(b) }]); void nm
}
/** 病患後送：生命跡象會被粗魯的動作拖垮；途中會心律不整 */
export function* hospital(g: Game, nm: string): Step {
  g.zone('city'); const at = HOSP.at.add(HOSP.pad), P = g.pad(at, '港都醫院', 11.5); g.patient = { name: nm, hp: 90, vf: false, steady: 0, need: 3.2, shocks: 0, t: 0, beat: 0 }; g.radio(DOC, '病人上來了，飛輕一點。'); g.goal('送到醫院', () => V(at.x, at.y + 1, at.z), 12); const d0 = hdist(g.fl.pos, at), old = g.tick; let n = 0; if (!save.tips.vit) { save.tips.vit = 1; g.hint('輕輕推') }
  g.tick = (dt) => { old?.(dt); const p = g.patient; if (!p || p.vf) return; const k = hdist(g.fl.pos, at) / d0; if ((n === 0 && k < 0.70) || (n === 1 && k < 0.34)) { n++; p.vf = true; p.steady = 0; g.snd.bad(); g.radio(DOC, n === 1 ? '放手！我要電擊！' : '又來了！再穩住一次！', '放手！') } }
  yield () => g.landed && g.padAt === P && g.can('ldown') && !g.patient?.vf; const p = g.patient!; g.patient = null; g.tick = old; for (let i = 0; i < 2; i++) { const q = g.npc(i ? 'crew' : 'captain', V(at.x - 10.5, at.y, at.z - 7 + i * 1.6), 1); q.to = () => g.door(2 + i * 0.7); q.done = () => { q.to = () => V(at.x - 10.8, at.y, at.z - 8 + i) } } save.stat.patients++; g.names.push({ r: nm, w: g.place_ }); g.aboard++; g.score += 250 + Math.round(p.hp * 5); g.vitals_ = p.hp; g.snd.good(); g.hud.pop('✓', `♥ ${Math.round(p.hp)}`); g.radio(DOC, p.hp > 70 ? '他說謝謝你。' : '趕上了，交給我們。'); g.goal('停穩別動', null); yield wait(g, 1.5); const before = g.fuel; g.fuel = Math.min(g.fuelMax, before + g.fuelMax * 0.25); g.hud.pop('⛽ +' + Math.round((g.fuel - before) / g.fuelMax * 100) + '%'); yield wait(g, 2.5)
}
