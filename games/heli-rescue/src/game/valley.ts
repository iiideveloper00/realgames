import { station } from './sling'
import type { Vector3 } from '@babylonjs/core/Maths/math.vector'
import { breath, clamp, damp, hdist, lerp, smooth, V } from '../core/math'
import { save } from '../core/save'
import type { Outfit } from '../people/human'
import { makeBus, makeHut } from '../ships/valley'
import { boarding, boardPatient, hospital, wait, type Op } from './events'
import type { Game, Npc } from './game'
import type { Mission, Step } from './missions'
import type { Victim } from './victim'
import { WallHover } from './wall'
// 紅橋沿 X 軸，橋面半寬 4.3 m，橫向預留 2 m 給起落架。
const HQ = '基地', SW = '救生員', CAMP = '營地'
/** 從海上飛進山谷的入口（河口外） */
const mouth = (g: Game) => g.valley!.river(740, 0)
/** 飛回山上的營地降落；「輕鬆」太久沒降落就直接播回家的畫面 */
export function* camp(g: Game, line: string): Step {
  const v = g.valley!, P = g.pad(v.camp.add(V(0, 0.08, 0)), CAMP, 9.6); g.radio(CAMP, line); g.goal('回家', () => V(P.p.x, P.p.y + 1, P.p.z), 12); for (let i = 0; i < 3; i++) g.npc((['crew', 'captain', 'oilskin'] as const)[i], V(P.p.x - 12.5, P.p.y, P.p.z - 3 + i * 2), 1.57, 'wave')
  const t0 = g.time, lim = 40 + hdist(g.fl.pos, P.p) / 12
  const on = () => g.landed && g.can('ldown') && g.padAt === P
  const late = () => g.soft && g.can('ldown') && g.time - t0 > lim
  for (;;) {
    yield () => on() || late()
    if (!on()) {
      g.hud.les.assisted = 2; g.radio(CAMP, '帶你回營地。', '協助返航'); yield wait(g, 1.5)
      if (!on()) { g.goal('', null); g.goHome(P); yield () => g.homeDone && g.landed && g.padAt === P; return }
    }
    const since = g.time
    yield () => !on() || g.time - since >= 1.6
    if (on()) break
  }
  g.goal('', null)
}
/** 岩棚上的人：站在靠山的那一側 */
function stand(g: Game, i: number, who: [Outfit, string][]) {
  const v = g.valley!, L = v.ledges[i]; return who.map(([o, name], k) => { const a = (k - (who.length - 1) / 2) * 2.1 + 1.2, d = L.deep * 0.62 + (k % 2) * 0.9, n: Npc = g.npc(o, v.at(L.p[0] - L.n[0] * d, L.p[1] + 0.02, L.p[2] + a), L.n[0] > 0 ? 1.57 : -1.57, 'wave'); n.ph = k * 1.3; return { n, name } })
}
/** 貼壁接人：飛到岩棚旁邊、往岩壁輕推住，直到人都上來 */
export function* perch(g: Game, i: number, who: [Outfit, string][], gusty: number, line: string): Step {
  const v = g.valley!, W = (g.wall = new WallHover(g, v, v.ledges[i], stand(g, i, who), gusty)), n = who.length, at = g.aboard; g.radio(HQ, line, g.mission?.id === 'm12' ? '岩壁兩人' : ''); g.goal('飛到岩壁旁', () => W.tgt, 24)
  yield () => W.cap; g.goal('貼住岩壁', () => (W.cap ? null : W.tgt), 24); const teach = !save.tips.wall
  yield () => W.on && g.can('rwall'); if (g.hud.les.knows('rwall')) { save.tips.wall = 1; if (teach) g.praise() } yield () => W.done; void n; void at; g.goal('離開', null); g.radio(SW, n > 1 ? '都上來了，走！' : '上來了，走！', '走！'); const t0 = g.time; yield () => !W.cap || (g.can('rout') && g.time - t0 > 7); /* 自己往外推過一次之後，卡住才幫忙離開 */ if (W.cap) { g.aid = true; W.release() } W.dispose(); g.wall = null; g.tick = null; yield wait(g, 0.6)
}
const chain = (a: ((dt: number) => void) | null, b: (dt: number) => void) => (dt: number) => { a?.(dt); b(dt) }
const lift = (g: Game, vs: Victim[]) => { const w = g.nearestWaiting(); return w && vs.includes(w) ? w.center() : vs.find((v) => v.state === 'wait')?.center() ?? null }
const left = (vs: Victim[]) => { let n = 0; for (const v of vs) if (v.state === 'wait' || v.state === 'hook') n++; return n }
/** 屋頂上的人 */
const onRoof = (g: Game, p: Vector3, o: Outfit, nm: string, dx = 0, dz = 0, pose: 'wave' | 'cling' = 'wave') => g.victim(o, nm, g.valley!, V(p.x + dx, p.y + 0.02, p.z + dz), pose)
/** 離河心最近、水位漲上來前還來得及的兩層平屋頂 */
const roof = (g: Game, z: number) => { const v = g.valley!; let b = v.roofs[0], d = 1e9; for (const r of v.roofs) { if (r.p.y < 5) continue; const q = Math.abs(r.p.z - z) + Math.abs(r.p.x - v.land.river(r.p.z)) * 0.3; if (q < d) { d = q; b = r } } return b }
/** 漂走的鐵皮屋：順著河往下 */
function hut(g: Game, z0: number, v0: number) { const v = g.valley!, s = makeHut(g.scene); let z = z0; s.pos.copyFrom(v.river(z, 0)); s.heading = 0.5; g.addShip(s, 0, 3.2); const move = (dt: number) => { const k = z > 360 ? 0.25 : 1; z = Math.min(430, z + v0 * k * dt); const x = v.land.river(z) + Math.sin(z * 0.03) * 9, p = v.at(x, 0, z); s.pos.x = p.x; s.pos.z = p.z; s.heading += dt * 0.05 * k }; return { s, move } }
/** 水慢慢漲：從 a 漲到 b，花 T 秒 */
const rise = (g: Game, a: number, b: number, T: number) => { const t0 = g.time; return () => { g.flood = lerp(a, b, smooth(0, 1, (g.time - t0) / (T * (g.soft ? 1.6 : 1)))) } }

export const VALLEY_MISSIONS: Mission[] = [
  { id: 'm8', no: '08', name: '溪谷暴洪', weather: 'flood', place: '青嵐溪谷', need: 3, total: 6, reward: 1700, par: 330, fuel: 620, staged: true, zones: ['valley'],
    *run(g, scene) {
      const v = g.valley!, S = v.school.p, r = roof(g, 190), a = scene ? [] : [onRoof(g, S, 'oilskin', '校長', -1.2, 1.4), onRoof(g, S, 'crew', '工友', 0.6, -1.6, 'cling')], at = v.toWorld(S); yield breath
      const b = ([['captain', '阿公', -0.8, 1.0, 'wave'], ['oilskin', '阿嬤', 0.4, -0.4, 'cling']] as const).filter((q) => !g.saved(q[1])).map(([o, nm, x, z, pose]) => onRoof(g, r.p, o, nm, x, z, pose)) /* 可以先來救他們；救過的重來時不會再出現 */, bp = v.toWorld(r.p), rs = rise(g, g.stage * 0.6, 2.5, 260 - g.stage * 70); yield breath
      if (g.stage > 1) { const p = v.river(r.p.z + 70, r.p.y + 26); g.place(p, Math.atan2(bp.x - p.x, bp.z - p.z)) } else if (scene) g.place(V(at.x + 40, at.y + 26, at.z + 60), Math.PI + 0.6); else { g.enterValley(640, 262, 52); void mouth; g.radio(HQ, '溪水暴漲，有人困在屋頂！', '屋頂！') }
      g.tick = rs; if (!scene) { g.goal('救人', () => (left(a) ? lift(g, a) ?? at : at), 12); yield () => (left(a) === 0 && !g.winch.out) || g.enough(1, 90, a); g.checkpoint(); g.praise(); yield wait(g, 0.8) }
      if (g.stage < 2) { const n0 = g.aboard, H = hut(g, 96, 1.5), c = [g.victim('crew', '水電師傅', H.s, V(-0.6, 2.3, 1.2), 'wave'), g.victim('oilskin', '水電學徒', H.s, V(0.5, 2.3, -1.4), 'cling')]; g.tick = chain(rs, H.move); g.radio(SW, '房子漂走了！上面有人！', '漂走了！'); g.goal('救人', () => lift(g, c) ?? H.s.pos, 12); yield () => (left(c) === 0 && !g.winch.out) || g.enough(n0 + 1, 80, c); g.checkpoint(2); g.tick = rs; yield wait(g, 0.8) } const n1 = g.aboard
      g.radio(HQ, '最後一家，水快淹上去了。', '最後一家'); g.goal('救人', () => lift(g, b) ?? bp, 12); yield () => (left(b) === 0 && !g.winch.out) || g.enough(n1 + 1, 80, b); if (!g.aboard) { g.fail('沒有人獲救'); return } yield* camp(g, g.aboard >= 6 ? '一個都沒少！回營地。' : '辛苦了，回營地。') } },
  { id: 'm9', no: '09', name: '峭壁單輪', weather: 'ridge', place: '青嵐溪谷', need: 3, total: 5, reward: 1800, par: 300, fuel: 560, staged: true, zones: ['valley'],
    *run(g, scene) {
      const v = g.valley!; if (g.stage > 1) g.place(v.river(-160, 98), Math.PI); else if (scene) g.place(v.river(20, 58), Math.PI); else { g.enterValley(290, -20, 60); yield* perch(g, 0, [['crew', '登山客']], 0.1, '山崩斷了路，岩棚上有人。'); g.checkpoint() }
      if (g.stage < 2) { yield* perch(g, 1, [['oilskin', '山屋主人'], ['crew', '嚮導']], 0.45, '上游還有兩個，鷹嘴岩。'); g.checkpoint(2) } yield* perch(g, 2, [['captain', '巡山員'], ['crew', '巡山員']], 0.85, '最後兩個。那裡風很大。'); yield* camp(g, '五個都在，下來喝熱茶。') } },
  { id: 'm10', no: '10', name: '夜間接力', weather: 'vnight', place: '青嵐溪谷', need: 2, total: 3, reward: 2100, par: 330, fuel: 700, staged: true, zones: ['valley', 'city'],
    *run(g, scene) {
      const v = g.valley!; g.spotOn(true); v.night(1); const P = g.pad(v.camp.add(V(0, 0.08, 0)), CAMP, 9.6); if (g.stage > 1) g.place(v.at(v.meta.camp[0], v.meta.camp[1] + 26, v.meta.camp[2]), 0.8); else if (scene) g.place(v.at(v.meta.camp[0] - 60, v.meta.camp[1] + 34, v.meta.camp[2] - 60), 0.8); else { g.enterValley(-60, -335, 74); yield* perch(g, 3, [['crew', '溯溪隊員'], ['oilskin', '溯溪教練']], 0.4, '瀑布口有兩個人，天黑了。'); g.checkpoint() }
      if (g.stage < 2) { g.radio(CAMP, '有急診病人，醫官在營地等。', '接醫官'); yield* boardPatient(g, P, '急診病人'); g.checkpoint(2) } yield* hospital(g, '急診病人'); g.goal('', null); g.radio('醫官', '接力成功！'); yield wait(g, 1.2); g.goHome(); yield () => g.homeDone } },
  { id: 'm11', no: '11', name: '潰堤', weather: 'flood', mod: { wind: 0.8 }, place: '青嵐溪谷', need: 4, total: 7, reward: 2600, par: 300, fuel: 640, staged: true, zones: ['valley'],
    *run(g, scene) {
      const v = g.valley!, D = v.damTop, B = v.bridgeAt, vs = scene ? [] : [g.victim('crew', '水利工程師', v, V(D.x - v.pos.x + 2, D.y + 0.05, D.z - v.pos.z), 'wave'), g.victim('oilskin', '監工', v, V(D.x - v.pos.x + 4.4, D.y + 0.05, D.z - v.pos.z + 0.6), 'cling')]; g.flood = 0.6; const bus = makeBus(g.scene); bus.pos.set(B.x - 24, B.y, B.z); bus.heading = Math.PI / 2; g.addShip(bus, 0); const last = g.stage > 1 /* 人都上來了，只剩起飛 */, Q: { n: Npc; name: string }[] = [], J: [Outfit, string][] = [['captain', '司機'], ['oilskin', '阿姨'], ['crew', '導遊'], ['oilskin', '大叔'], ['crew', '學生']]; if (!last) J.forEach(([o, name], i) => Q.push({ n: g.npc(o, V(B.x - 14 + (i % 3) * 1.3, B.y, B.z + (i > 2 ? 1.6 : -1.4)), 1.57, 'wave'), name })); yield breath
      if (last) g.place(V(B.x, B.y + (g.can('lup') ? 13 : 2), B.z), 0); else if (scene) g.place(v.river(-250, 70), 0); else {
        g.enterValley(-170, -432, D.y + 34); g.radio(HQ, '水壩快滿了，壩頂有兩個人！', '兩個人！'); g.goal('救人', () => lift(g, vs) ?? D, 12); g.tick = () => { v.broke = damp(v.broke, 0.25, 0.1, 0.016) }; yield () => (left(vs) === 0 && !g.winch.out) || g.enough(1, 80); g.checkpoint() }
      // 壩破了：浪頭沿著溪谷往下追，下游的橋上還有一車人
      const w = g.waves, P = g.pad(V(B.x, B.y + 0.02, B.z), '紅橋', 8.5, 2.3); let leftDown = false, rightDown = false, z = last ? v.meta.bridge[2] - 85 : -420, up = last, hit = 0, fr = last ? 0 : -446; w.sh = 6.8; w.sw = 34; w.sz = z + v.pos.z /* 水面用世界座標 */; w.sk = last ? 1 : 0; if (last) v.broke = 1; else { g.radio(SW, '壩要垮了！快走！', '快走！'); g.snd.crash(); g.shakeBy(1.4); g.cine(v.at(v.land.river(-400), 20, -400), 4.4) }
      const by = v.meta.bridge[2], roar = (dt: number) => {
        v.broke = damp(v.broke, 1, 0.5, dt); w.sk = last ? 1 : damp(w.sk, smooth(-350, -280, z), 3, dt); /* 浪從壩腳往外才慢慢長高，不和瀑布疊在一起 */ if (fr < -320) { /* 壩頂先破，水牆順著壩面灌下去，水頭帶著一大團水霧 */ const k = g.cine_ ? g.cineT_ : 9; fr += dt * 40 * smooth(0.4, 1.4, k); v.burst.front(fr); z = Math.min(z, fr + 20); if (k > 0.5 && Math.random() < dt * 26) { const x = v.land.river(fr) + (Math.random() - 0.5) * 38, p = v.at(x, 0, fr - Math.random() * 14); p.y = Math.max(v.land.h(p.x, p.z), 1) + 3; g.fx.splash(p, 34, 14, 1.3, 0, 8) } } const me = g.fl.pos.z - v.pos.z, hold = (!up || (g.soft && !g.can('lup'))) && z > by - 105; /* 浪在橋的上游等：玩家還沒停好就慢慢逼近，「輕鬆」會一直等；還沒自己拉高過，也等他拉起來 */ z += dt * (hold ? (g.soft ? 0 : 1.2) : Math.min(up ? 26 : 21, Math.max(14, up ? 20 : (me - 70 - z) * 0.35))); w.sz = z + v.pos.z; g.flood = lerp(0.6, 3.2, smooth(-300, 700, z))
        if (Math.random() < dt * 9) { const x = v.land.river(z) + (Math.random() - 0.5) * 34, p = v.at(x, 0, z + 3); if (hdist(p, g.cam.globalPosition) < 420) { p.y = w.height(p.x, p.z); g.fx.splash(p, 26, 11, 1.6, 0, 6) } } const d = Math.abs(me - z); if (d < 130) g.shakeBy(0.35 * (1 - d / 130))
        if (z > by - 6 && !hit) { hit = g.time; v.drop(1); g.snd.crash(); g.shakeBy(1.6); P.r = 0; bus.sink = 0; if (g.soft === false) for (const q of Q) q.n.h.root.setEnabled(false) } if (hit) { const k = g.time - hit; if (k > 0.5 && !leftDown) { v.drop(0); leftDown = true } if (k > 0.8 && !rightDown) { v.drop(2); rightDown = true } if (k > 0.35) { bus.pos.y -= dt * Math.min(16, 9 * (k - 0.35)); bus.pos.z += dt * 5; bus.trim = Math.min(0.9, (k - 0.35) * 0.5); (bus as any).update(0, w) } } }
      const bridgeGoal = V(B.x, B.y + 1, B.z)
      g.tick = roar; if (!last) { yield () => !g.cine_; g.goal('降落紅橋', () => bridgeGoal, 12); g.radio(HQ, '橋上還有一車人，趕在浪前面！', '追浪！'); yield () => (g.landed && g.padAt === P && g.can('ldown')) || !!hit
      if (!hit) { g.radio(SW, '快上來！快！', '快！'); let n = 0; for (const q of Q) q.n.speed = 4.2; yield* boarding(g, P, '降落紅橋', Q.map((q, i) => ({ n: q.n, at: i * 0.55, out: 1.9 + (i % 2) * 0.3, hop: () => { n++; g.hop(q.n, q.name) } })), () => !!hit); if (n >= Q.length) g.checkpoint(2) /* 只上來一半橋就斷了：重來要從接人開始 */ } }
      up = true; g.radio(SW, '浪來了！起飛！', '起飛！'); g.goal('拉高！', null); yield () => (g.fl.pos.y > B.y + 10 && (!g.soft || g.can('lup'))) || !!hit; g.goal('', null); if (g.landed && hit) g.push(0, 9, 0); yield () => !!hit; g.cine(V(B.x, 4, B.z), 5.2); yield wait(g, 5.4); g.goal('回營地', () => null); if (g.aboard < 3 && !g.soft) { g.fail('來不及了'); return }
      yield* camp(g, g.aboard >= 7 ? '七個都回來了。你做到了！' : '回來就好。') ; w.sk = 0 } },
  { id: 'm12', no: '12', name: '逆流接應', weather: 'flood', place: '青嵐溪谷', need: 5, total: 7, reward: 2400, par: 240, fuel: 600, staged: true, zones: ['valley'],
    *run(g) {
      const v = g.valley!, B = v.bridgeAt, S = v.school.p
      const river = rise(g, g.stage * 0.7, 2.5, 230 - g.stage * 65)
      const roofCrew = g.stage ? [] : [
        onRoof(g, S, 'crew', '教練', -1, 1.4), onRoof(g, S, 'oilskin', '隊員', 1, -1.5),
        onRoof(g, S, 'captain', '領隊', -1, -5, 'cling')
      ]
      yield breath
      const bridge = ['巡橋員', '養路工'].map((name, i) => {
        const n = g.npc(i ? 'oilskin' : 'crew', V(B.x - 13, B.y, B.z + (i ? -1.5 : 1.5)), 1.57, 'wave')
        return { n, at: i * 0.8, out: 2, hop: () => g.hop(n, name) }
      })
      yield breath
      if (g.stage === 2) g.place(v.river(-90, 58), 0)
      else if (g.stage === 1) g.place(v.river(-160, 98), Math.PI)
      else g.enterValley(660, 262, 52)
      g.tick = river
      if (!g.stage) {
        g.goal('救人', () => lift(g, roofCrew), 12)
        g.groups = [{ name: '校舍', n: () => left(roofCrew), left: () => Infinity, at: () => lift(g, roofCrew) }]
        let idle = g.time
        yield () => {
          g.handoffSeconds = 0
          if (!left(roofCrew) && !g.winch.out) return true
          const h = g.hand
          if (!g.mayHandOver || g.aboard < 2 || g.winch.out || g.input.winchCmd || g.hold || g.input.look.dx || g.input.look.dy ||
              Math.max(Math.abs(h.fwd), Math.abs(h.right), Math.abs(h.yaw), Math.abs(h.up)) > 0.1) {
            idle = g.time; return false
          }
          const remaining = 90 - (g.time - idle)
          if (remaining <= 0) return g.enough(2, 90, roofCrew)
          if (remaining <= 5) g.handoffSeconds = Math.ceil(remaining)
          return false
        }
        g.checkpoint(1); g.praise(); if (g.aboard === 2) yield wait(g, 2.6)
      }
      if (g.stage < 2) {
        const start = g.aboard
        g.groups = [{ name: '岩壁', n: () => 2 - (g.aboard - start), left: () => Infinity, at: () => g.wall?.tgt ?? null }]
        yield* perch(g, 2, [['crew', '攀岩客'], ['oilskin', '繩索手']], 0.55, '上游還有兩個，一線天。')
        g.checkpoint(2); g.tick = river
      }
      const P = g.pad(V(B.x, B.y + 0.02, B.z), '紅橋', 8.5, 2.3), target = P.p.add(V(0, 1, 0))
      const start = g.aboard
      g.groups = [{ name: '紅橋', n: () => 2 - (g.aboard - start), left: () => Infinity, at: () => target }]
      g.goal('降落紅橋', () => target, 12)
      yield () => g.landed && g.padAt === P && g.can('ldown')
      yield* boarding(g, P, '降落紅橋', bridge); g.groups = []
      g.goal('起飛', null); g.op = 'lup'; g.hud.les.prompt('lup')
      yield () => !g.landed && g.fl.pos.y > B.y + 10 && g.can('lup')
      yield* camp(g, '回來就好。')
    } },
]
const JOB = ['釣客', '獵人', '農夫', '郵差', '攝影師', '老師傅', '護溪隊員', '民宿老闆', '志工', '茶農']
const deal = (r: () => number, n: number) => { const a = [...JOB]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a.slice(0, n) }
const OF: Outfit[] = ['crew', 'oilskin', 'captain']
/** 山谷的每日事件：屋頂、岩棚、接力 */
export const VOPS: Record<'flood' | 'ledge' | 'relay', Op> = {
  flood: { id: 'flood', name: '屋頂救援', par: 120, tag: 'hoist', *run(g, r) {
    const v = g.valley!
    const pier = g.mission?.power
    const H = v.roofs.filter((q) => q.p.y > 2.5), q = pier ? { p: V(...station) } : r() < 0.3 ? v.school : H[Math.floor(r() * H.length)], J = deal(r, 2), vs = J.map((n, i) => onRoof(g, q.p, OF[Math.floor(r() * 3)], n, i ? 0.7 : -0.8, i ? -0.8 : 1.1, i ? 'cling' : 'wave')), at = v.toWorld(q.p); g.newSite(pier ? '山村電站' : '青嵐溪谷'); vs.forEach((x) => (x.site = g.site)); g.total += 2; g.tick = rise(g, g.flood, 1.6, 200); g.radio(HQ, pier ? '電站有兩個人。' : '屋頂上有兩個人。', '兩個人！'); g.goal('救人', () => lift(g, vs) ?? at, 12); const n0 = g.aboard; yield () => (left(vs) === 0 && !g.winch.out) || g.enough(n0 + 1, 75, vs); g.tick = null } },
  ledge: { id: 'ledge', name: '峭壁貼壁', par: 110, tag: 'search', *run(g, r) { const n = 1 + Math.floor(r() * 2), i = [0, 1, 2, 4][Math.floor(r() * 4)]; g.newSite('青嵐溪谷'); g.total += n; yield* perch(g, i, deal(r, n).map((k) => [OF[Math.floor(r() * 3)], k] as [Outfit, string]), 0.2 + r() * 0.6, `${g.valley!.ledges[i].name}有${n > 1 ? '兩' : '一'}個人。`) } },
  relay: { id: 'relay', name: '山區後送', par: 190, tag: 'med', *run(g, r) { g.newSite('青嵐溪谷'); g.total += 1; const nm = deal(r, 1)[0], P = g.pad(g.valley!.camp.add(V(0, 0.08, 0)), CAMP, 9.6); g.radio(CAMP, '營地有病人，送醫院。', '送醫院'); yield* boardPatient(g, P, nm); yield* hospital(g, nm) } },
}
void clamp
