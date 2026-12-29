import { Quaternion, Vector3 } from '@babylonjs/core/Maths/math.vector'
import type { Game } from './game'
import { cutterS, makeCargo, makeTrawler } from '../ships/ship'
import { makeReef, PAD, PADH } from '../ships/island'
import { HOSP, RIG, type WindFarm } from '../ships/structures'
import type { WeatherMod } from '../sea/env'
import { boarding, boardPatient, brake, douse, FIRES, hospital } from './events'
import { RIGAT, type Zone } from './places'
import { VALLEY_MISSIONS } from './valley'
import { bits, breath, clamp, hdist, lerp, smooth, V } from '../core/math'
import { eyeMission } from './eye'
import { turbineTop } from './offshore'
import { rotorWind } from './wash'
import { freight } from './sling'
import { save, store } from '../core/save'
export type Kit = 'std' | 'tank' | 'double' | 'calm'
export type Step = Generator<() => boolean, void, unknown>
export interface Mission { id: string; no: string; name: string; weather: string; place: string; need: number; total: number; reward: number; par: number; fuel: number; /** 起飛時油箱幾成滿 */ fill?: number; /** 每日出勤的日期 */ key?: string; /** 今天帶的裝備 */ kit?: Kit; run: (g: Game, scene: boolean) => Step; /** 沒寫就是主線 */ kind?: 'story' | 'daily' | 'patrol'; mod?: WeatherMod; zones?: Zone[]; power?: boolean; anchorage?: boolean; offshore?: boolean; eye?: boolean; /** 從檢查點重來時保留已救的人 */ staged?: boolean; finish?: (g: Game, t: number) => void }
const HQ = '基地', SW = '救生員', DOC = '醫官', wait = (g: Game, s: number) => { const t = g.time; return () => g.time - t > s }
export const padTop = PAD.y + PADH
export const home = function* (g: Game, line: string): Step {
  const t0 = g.time, lim = 40 + hdist(g.fl.pos, PAD) / 15, on = () => g.landed && g.can('ldown') && hdist(g.fl.pos, PAD) < 11 // 「輕鬆」：自己降落過以後，飛太久還沒降落才直接播回家的短畫面
  g.radio(HQ, line); g.goal('回家', () => V(PAD.x, padTop + 1, PAD.z), 12); yield () => on() || (g.soft && g.can('ldown') && g.time - t0 > lim); if (!on()) { g.goal('', null); g.goHome(); yield () => g.homeDone }
}
/** 最後一個人上來就算完成：看一眼直升機飛回機坪 */
export const homeward = function* (g: Game, line: string): Step { g.goal('', null); g.radio(HQ, line); yield wait(g, 1.5); g.goHome(); yield () => g.homeDone }
function* hoistAll(g: Game, done: () => boolean): Step { yield () => done() }
export const MISSIONS: Mission[] = [
  { id: 'm1', no: '01', name: '第一趟救援', weather: 'clear', place: '北方三島海域', need: 1, total: 2, reward: 350, par: 150, fuel: 460, staged: true,
    *run(g, scene) {
      const s = g.firstCutter ?? (yield* bits(cutterS(g.scene))); g.firstCutter=undefined; s.pos.set(166, 0, -21); s.heading = 0.75; g.addShip(s, 0); yield breath; const b = g.saved('釣客') ? null : g.victim('swimmer', '釣客', null, V(236, 0, 46)); if (b) { b.drift.set(0.12, 0, 0.10); b.found = false }
      yield breath
      // 第一個人：船尾就有人揮手。靠近後按一次吊鉤，接人與收索連著做完
      const a = g.saved('水手') ? null : g.victim('crew', '水手', s, V(0, s.deckY(-13) + 0.12, -13), 'wave'); if (scene || !a) g.place(V(150, 36, -34), 0.85); else {
        g.enter(a.center(), 72, 30, PAD, 5); g.ride = g.soft && !save.done.m1; g.radio(HQ, '船上有人受傷，去接他！', '救他！'); g.goal('救人', () => (a.state === 'wait' ? a.center() : null), 12)
        yield () => g.aboard >= 1 && !g.winch.out; g.ride = false; g.praise(); g.checkpoint(); yield wait(g, 0.2)
      }
      // 第二個人：看著橘煙自己飛過去
      if (b && b.state === 'wait') { b.found = true; g.fx.smokeAt = b.pos; g.radio(HQ, '還有一個！看那道橘煙。', '還有一個') } g.goal('救人', () => (b && b.state === 'wait' ? b : g.nearestWaiting())?.center() ?? null, 12)
      yield () => (g.waiting() === 0 && !g.winch.out) || g.enough(1, 90); g.fx.smokeAt = null; yield* homeward(g, g.aboard > 1 ? '兩個都在，回家！' : '做得好，回家。') } },
  { id: 'm2', staged: true, no: '02', name: '漁船擱淺', weather: 'dusk', place: '沉船角礁區', need: 1, total: 2, reward: 650, par: 170, fuel: 430,
    *run(g, scene) {
      const at = V(-430, 0, 560), s = makeTrawler(g.scene), rf = makeReef(g.scene, g.ocean, at, 0.6, 2); g.extra.push(rf); s.pos.copyFrom(at); s.heading = 0.6; s.list = 0.27; s.trim = 0.10; s.sink = -0.7; s.response = 0.30; g.addShip(s, 0); yield breath
      const y = s.deckY(1.5), a = g.victim('oilskin', '船長', s, V(0.3, y + 4.52, 3.6), 'wave'), c = g.victim('crew', '甲板員', null, V(at.x + 48, 0, at.z - 26)); c.drift.set(0.35, 0, 0.30); c.light(true)
      if (scene) g.place(V(-330, 34, 440), -0.7); else { g.enter(at, 300, 48); g.radio(HQ, '漁船觸礁，兩個人！快！', '兩個人！') }
      g.goal('去救漁船', () => at, 60); yield () => hdist(g.fl.pos, at) < 140; g.checkpoint(); g.radio('順漁發', '有人掉進海裡了！'); g.goal('救人', () => { const w = g.nearestWaiting(); return w ? w.center() : at }, 12); const TL = 300 * g.ease; g.setTimer(TL, '船體解體')
      let big = false; const t0 = g.time; g.tick = (dt) => { const k = Math.min(g.soft ? 0.8 : 2, (g.time - t0) / TL); s.list = lerp(s.list, 0.27 + 0.20 * k + (big ? 0.16 : 0), dt * 0.7); s.sink = lerp(s.sink, -0.7 + 1.5 * k, dt); if (!big && (g.aboard >= 1 || k > 0.55)) { big = true; g.bigWave(at); g.radio(SW, '瘋狗浪！小心桅杆！', '瘋狗浪！') } if (k >= 1) if (a.state === 'wait') g.lose(a, '船體解體') }
      yield* hoistAll(g, () => (g.waiting() === 0 && !g.winch.out) || g.enough(1, 75)); g.setTimer(0); g.tick = null; if (g.aboard === 0) { g.fail('沒有人獲救'); return } yield* homeward(g, g.aboard === 2 ? '兩個都在，回家！' : '盡力了，回來吧。') } },
  { id: 'm3', staged: true, no: '03', name: '暴雨夜搜', weather: 'night', mod:{moonlight:true}, place: '外海搜索區', need: 1, total: 2, reward: 900, par: 420, fuel: 480,
    *run(g, scene) {
      const lkp = V(-260, 0, 700), cur = V(0.30, 0, 0.17), mins = 16, off = V(cur.x * 60 * mins, 0, cur.z * 60 * mins), c = lkp.add(off), a0 = Math.random() * 6.28, d0 = 45 + Math.random() * 45, p1 = V(c.x + Math.cos(a0) * d0, 0, c.z + Math.sin(a0) * d0), p2 = V(c.x - Math.cos(a0 + 0.7) * (d0 + 20), 0, c.z - Math.sin(a0 + 0.7) * (d0 + 20))
      const a = g.victim('crew', '二副', null, p1), b = g.victim('crew', '水手', null, p2); for (const v of [a, b]) { v.drift.set(cur.x, 0, cur.z); v.found = false; v.light(true) } { const u = lkp.subtract(PAD); u.y = 0; u.normalize(); const T: Vector3[] = []; for (let d = 205; d > 20; d -= 38) T.push(lkp.subtract(u.scale(d))); for (let k = 1; k < 9; k++) T.push(lkp.add(off.scale(k / 8.6))); g.trail(T, lkp) } /* 漂流物和求救燈從眼前一路排到搜索區 */
      g.chart = { lkp, cur, mins, r: 150 }; g.spotOn(g.can('light')); if (scene) g.place(lkp.add(V(40, 55, -60)), 1.05); else { g.enter(lkp, 280, 46); g.radio(HQ, '兩個人落海，跟著燈找。', '找人') } { let f = g.time + 2.5; g.tick = () => { if (g.time > f) { f = g.time + 22; g.flare(p1) } } } /* 遠遠就看得到信號彈 */
      g.goal('去落海點', () => lkp, 60); yield () => hdist(g.fl.pos, lkp) < 130 || g.anyFound(); g.checkpoint(); if (!g.anyFound()) { g.radio(HQ, '開熱像，人會發亮。'); g.goal('把人找出來', () => (g.anyFound() ? null : g.seek(c)), 150) }
      let f1 = g.time + 16, n = 0; g.tick = () => { const v = a.state === 'wait' && !a.found ? a : b.state === 'wait' && !b.found ? b : null; if (v && g.time > f1 && n < 4) { n++; f1 = g.time + 48; g.flare(v.pos); if (n === 1) g.radio(SW, '信號彈！在那邊！', '信號彈！') } }
      yield () => g.anyFound(); g.goal('吊起來', () => { const w = g.nearestWaiting(); return w ? w.center() : c }, 12); g.setTimer(330 * g.ease, '失溫'); const t0 = g.time; const old = g.tick; let lookFor = false; g.tick = (dt) => { old?.(dt); const need = g.waiting() > 0 && !g.nearestWaiting() && !g.winch.riders.length; if (need !== lookFor) { lookFor = need; if (need) { g.radio(HQ, '還有一個人！', '還有一個'); g.goal('找另一個人', () => g.seek(c), 150) } else if (g.waiting() > 0) g.goal('吊起來', () => { const w = g.nearestWaiting(); return w ? w.center() : g.seek(c) }, 12) } if (g.time - t0 > 330 * g.ease) for (const v of [a, b]) if (v.state === 'wait') g.lose(v, '失溫') }
      yield () => (g.waiting() === 0 && !g.winch.out) || g.enough(1, 90); g.tick = null; g.setTimer(0); g.chart = null; if (!g.aboard) { g.fail('沒有人獲救'); return } yield* home(g, '跟著燈塔回家。') } },
  { id: 'm4', staged: true, no: '04', name: '海源輪的最後一吊', weather: 'typhoon', place: '颱風暴風圈', need: 3, total: 7, reward: 1600, par: 480, fuel: 620,
    *run(g, scene) {
      const at = V(260, 0, 820), s = makeCargo(g.scene); s.pos.copyFrom(at); s.heading = -0.5; s.list = 0.16; s.trim = 0.02; g.addShip(s, 0, 9); yield breath; const y = s.deckY(-40), by = y + 11.2, cy = s.deckY(0) + 1.12 + 2.62, fy = s.deckY(41)
      const br = [g.victim('crew', '輪機長', s, V(8.5, by + 0.1, -41.9), 'wave'), g.victim('crew', '二管輪', s, V(8.4, by + 0.1, -40.6), 'cling')], mid = [g.victim('crew', '水手長', s, V(3.4, cy, -5.6), 'wave'), g.victim('oilskin', '廚師', s, V(5.0, cy, -7.6), 'cling')], bow = [g.victim('oilskin', '實習生', s, V(1.2, fy + 0.15, 40.5), 'wave'), g.victim('crew', '大副', s, V(-0.6, fy + 0.15, 41.8), 'cling')]
      br.forEach((v) => (v.group = '船橋')); mid.forEach((v) => (v.group = '貨櫃')); bow.forEach((v) => (v.group = '船頭')); g.spotOn(true)
      if (scene) g.place(V(170, 62, 690), 0.6); else { g.enter(at, 420, 70); g.radio(HQ, '貨輪要翻了，七個人！', '七個人！') }
      g.goal('去救貨輪', () => at, 70); yield () => hdist(g.fl.pos, at) < 170; g.checkpoint(); g.radio('海源輪', '貨櫃上的先救！'); const T = { 貨櫃: 200 * g.ease, 船橋: 280 * g.ease, 船頭: 390 * g.ease } as Record<string, number>, t0 = g.time; g.groups = Object.keys(T).map((k) => ({ name: k, left: () => (g.soft ? Infinity : T[k] - (g.time - t0)), n: () => { let n = 0; for (const v of g.victims) if (v.group === k && v.state === 'wait') n++; return n }, at: () => { const v = g.victims.find((q) => q.group === k && q.state === 'wait'); return v ? v.center() : null } }))
      g.goal('救人', () => g.groups.find((q) => q.n() > 0)?.at() ?? g.nearestWaiting()?.center() ?? at, 12); let slid = false, warn = 0, fl = 2
      g.tick = (dt) => { const e = g.time - t0, k = Math.min(g.soft ? 0.75 : 1.2, e / T.船頭); s.list = lerp(s.list, 0.16 + 0.30 * smooth(0, 1, k) + (slid ? 0.06 : 0), dt * 0.4); s.trim = lerp(s.trim, 0.02 + 0.13 * smooth(0.15, 1, k), dt * 0.4); s.sink = lerp(s.sink, 0.5 + 3.4 * k, dt * 0.4); if (e > warn) { warn = e + 14 + Math.random() * 12; g.snd.creak(clamp(1.4 - hdist(g.fl.pos, at) / 200)); }
        if (e > fl) { fl = e + 24; g.flare(s.toWorld(V(16 - Math.random() * 32, 0, 30 - Math.random() * 60))) } /* 船員一直打信號彈，照亮整艘船 */
        for (const q of g.groups) { const l = q.left(); if (l < 0) for (const v of g.victims) if (v.group === q.name && v.state === 'wait') g.lose(v, q.name === '貨櫃' ? '被貨櫃掃落' : '被海水吞沒') } if (!slid && e > T.貨櫃 && !(g.soft && mid.some((v) => v.state === 'wait'))) { slid = true; g.slide(s); g.radio(SW, '貨櫃滑了！小心！', '小心！') } }
      yield () => (g.waiting() === 0 && !g.winch.out) || g.enough()
      if (g.aboard < 2) { g.fail('救的人太少'); return } if (g.aboard < 6 && g.soft) { g.groups = []; g.tick = null; yield* homeward(g, '夠了，回來吧。'); return } // 「輕鬆」：救到兩個人就能過
      // 高潮：船長最後離船
      const cap = g.victim('captain', '船長', s, V(0.4, s.deckY(44) + 0.15, 45.6), 'wave'); g.groups = []; g.checkpoint(); g.radio('船長', '都走了嗎？……那麼，該我了。'); g.goal('接船長', () => cap.center(), 12); g.setTimer(120 * g.ease, '沉沒'); if (g.snd.music) g.snd.music.intensity = 1; const t1 = g.time, l0 = s.list, r0 = s.trim, k0 = s.sink; let gu = g.time + 9
      g.tick = (dt) => { const k = Math.min(g.soft ? 0.8 : 1, (g.time - t1) / (120 * g.ease)); s.list = lerp(s.list, l0 + 0.18 * k, dt * 0.5); s.trim = lerp(s.trim, r0 + 0.34 * k * k, dt * 0.5); s.sink = lerp(s.sink, k0 + 5 * k * k, dt * 0.5); g.boil(s, k); if (g.time > gu) { gu = g.time + 13 + Math.random() * 5; g.hint('強陣風！'); g.env.triggerGust(13) } if ((k >= 1 || (g.soft && g.time - t1 > 90)) && cap.state === 'wait') g.lose(cap, '與船同沉') }
      yield () => cap.state !== 'wait'; if (cap.state === 'hook') g.radio(SW, '抓到船長了！快走！', '快走！'); yield () => !g.winch.out; g.setTimer(0); const t2 = g.time, l1 = s.list, r1 = s.trim, k1 = s.sink; g.radio(HQ, '全員離船。'); g.goal('拉高！', null); g.cine(s.pos, 15)
      g.tick = (dt) => { const k = clamp((g.time - t2) / 14); s.list = lerp(s.list, l1 + 0.3 * k, dt); s.trim = r1 + (1.05 - r1) * k * k; s.sink = k1 + 62 * k * k * k; g.boil(s, 1.6 * (1 - k * 0.4)) }; g.snd.creak(1.3); yield wait(g, 14.5); g.tick = null } },
  { id: 'm5', staged: true, no: '05', name: '風機上的人', weather: 'gold', place: '離岸風場', need: 1, total: 2, reward: 1300, par: 190, fuel: 560, zones: ['farm'],
    *run(g, scene) {
      const F = g.zone('farm') as WindFarm, i = 5, at = F.deck(i), sea = V(F.at[i].x - 70, 0, F.at[i].z - 95), vs = [g.victim('crew', '維修技師', F, F.deck(i, 0, -6.4).subtract(F.pos), 'wave')], w = g.victim('crew', '船務員', null, sea); w.drift.set(0.12, 0, -0.10); w.light(true); g.fx.smokeAt = w.pos
      g.enter(F.at[i], 230, 104, V(F.at[i].x - Math.sin(F.yaw) * 300, 0, F.at[i].z - Math.cos(F.yaw) * 300)); /* 從機尾那一側進場，不必繞過葉片 */ if (!scene) { g.radio(HQ, '風機上一個，海裡一個。', '兩個人！') }
      const T: Record<string, number> = { 海上: 250 * g.ease, 機艙: 330 * g.ease }; vs.forEach((v) => (v.group = '機艙')); w.group = '海上'; g.goal('去風場', () => V(at.x, 60, at.z), 60); yield () => hdist(g.fl.pos, at) < 330; g.checkpoint(); const t0 = g.time; g.groups = Object.keys(T).map((k) => ({ name: k, left: () => (g.soft ? Infinity : T[k] - (g.time - t0)), n: () => { let n = 0; for (const v of g.victims) if (v.group === k && v.state === 'wait') n++; return n }, at: () => null })); g.radio('維修技師', '小陳掉下去了！')
      g.tick = () => { const e = g.time - t0; if (e > T.海上 && w.state === 'wait') g.lose(w, '失溫了'); if (e > T.機艙) for (const v of vs) if (v.state === 'wait') g.lose(v, '被葉片掃落') }; yield* brake(g, F, i, [...vs, w], at); g.groups = []; g.fx.smokeAt = null; g.tick = null; if (!g.aboard) { g.fail('沒有人獲救'); return }
      g.checkpoint(1+g.aboard); F.spin[i] = 1.3; g.snd.creak(1.4); g.radio(SW, '葉片要斷了！快走！', '快走！'); { const e = V(F.at[i].x - Math.sin(F.yaw) * 190, g.fl.pos.y, F.at[i].z - Math.cos(F.yaw) * 190); g.goal('快離開', () => e, 12) } /* 往機尾那一側飛出去 */ yield () => hdist(g.fl.pos, F.at[i]) > 75 || g.fl.pos.y > 150 || g.fl.pos.y < 26; const c = F.at[i]; F.snap_(i); g.snd.crash(); g.shakeBy(1.2); g.cine(V(c.x, 52, c.z), 7.5); let hit = false; g.tick = () => { const p = F.fallen; if (!hit && p && p.y < 4) { hit = true; g.fx.splash(V(p.x, 1, p.z), 260, 22, 1.4); g.snd.splash(1.8); g.snd.thud(1) } }; yield wait(g, 7.4); g.tick = null; yield* homeward(g, g.aboard === 2 ? '回來吧，晚餐還熱著。' : '盡力了，回來吧。') } },
  { id: 'm6', no: '06', name: '海神平台大火', weather: 'grey', place: '海神平台', need: 1, total: 6, reward: 1700, par: 420, fuel: 640, zones: ['rig'], staged: true,
    *run(g) {
      if (g.stage > 1) { g.place(V(-600, 70, -330), 1.07); yield* home(g, '一個都沒少。回家。'); return }
      const R = g.zone('rig'), at = () => V(RIGAT.x, RIG.deck, RIGAT.z), f0 = g.flame(R.toWorld(RIG.flare), 3.6, false); void f0; const L = FIRES.slice(0, g.soft ? 3 : 5).map((p) => g.flame(R.toWorld(p), 5, true, 2)); if (g.stage) { for (const f of L) f.k = f.shown = 0; g.place(V(RIGAT.x + 210, 66, RIGAT.z + 120), -2.1) } else { g.enter(RIGAT, 370, 58); g.radio(HQ, '平台失火！用吊桶滅火。', '失火！'); yield* douse(g, L, at, 390 * g.ease, true); g.checkpoint(1) }
      const P = g.pad(R.toWorld(RIG.pad), '海神平台', 10.5), jobs = ['平台經理', '鑽井工', '起重技師', '安全主管', '廚師', '機電技師'], ps = jobs.map((j, k) => g.npc(k % 2 ? 'oilskin' : 'crew', V(P.p.x - 7.6 - (k >> 1) * 1.2, P.p.y, P.p.z - 3.6 + (k % 2) * 1.3 + (k >> 1) * 0.5), 1.57, k === 0 ? 'wave' : 'stand')); g.radio('平台經理', '油槽要炸了！來接我們！'); g.goal('降落平台', () => V(P.p.x, P.p.y + 1, P.p.z), 12); let T = g.time + 150 * g.ease; g.setTimer(150 * g.ease, '油槽爆炸'); let blown = false; const f1 = g.flame(R.toWorld(V(-12, RIG.deck + 0.4, -3)), 5.5), f2 = g.flame(R.toWorld(V(4, RIG.deck + 0.4, 11)), 5); f1.shown = f2.shown = 0
      g.tick = () => { if (g.time > T && !blown && !g.soft) { blown = true; g.fail('油槽爆炸') } }; yield () => g.landed && g.padAt === P && g.can('ldown'); g.radio(SW, '低頭跑！'); yield* boarding(g, P, '降落平台', ps.map((n, k) => ({ n, at: k * (g.soft ? 0.9 : 1.5), hop: () => g.hop(n, jobs[k]) }))); g.radio('平台經理', '全員上機！走走走！'); { const a = P.p.subtract(RIGAT); a.y = 0; a.normalize().scaleInPlace(185); const e = V(RIGAT.x + a.x, P.p.y + 25, RIGAT.z + a.z); g.goal('快飛走！', () => e, 12) } yield () => hdist(g.fl.pos, RIGAT) > 150; blown = true; g.setTimer(0); g.tick = null; g.checkpoint(2)
      g.snd.crash(); g.shakeBy(1.6); g.env.bang(); const B = [V(-10, RIG.deck, 0), V(3, RIG.deck, 9), V(-20, RIG.deck, -9), V(2, RIG.deck + 6, -10), V(-14, RIG.deck + 8, 5)].map((p) => { const f = g.flame(R.toWorld(p), 13); f.shown = 0.3; return f }); void B; g.fx.splash(V(RIGAT.x, 22, RIGAT.z), 220, 26, 1.5); g.cine(V(RIGAT.x, 26, RIGAT.z), 8); yield wait(g, 0.9); g.snd.crash(); yield wait(g, 7); yield* home(g, '一個都沒少。回家。') } },
  { id: 'm7', no: '07', name: '午夜後送', weather: 'moon', place: '海神平台到港都', need: 1, total: 1, reward: 1500, par: 240, fuel: 620, zones: ['rig', 'city'], staged: true,
    *run(g) {
      const R = g.zone('rig'), P = g.pad(R.toWorld(RIG.pad), '海神平台', 10.5); g.spotOn(true); if (g.stage) g.place(V(P.p.x + 30, P.p.y + 26, P.p.z - 40), Math.atan2(HOSP.at.x - P.p.x, HOSP.at.z - P.p.z)); else { g.enter(P.p, 420, 62); g.radio(HQ, '平台有人心臟病發。', '送醫院'); yield* boardPatient(g, P, '鑽井工'); g.checkpoint(1) }
      yield* hospital(g, '鑽井工'); g.radio(DOC, '今晚港都的燈，有一盞是他家的。') } },
]
void Quaternion; void Vector3
MISSIONS.push(...VALLEY_MISSIONS)

// 巡護艇循信號彈接人。燈亮才可回應，錯過會再閃，航時照算。
MISSIONS.push({
  id: 'm13', no: '13', name: '燈號定位', weather: 'clear', place: '北方三島海域',
  need: 4, total: 4, reward: 900, par: 28, fuel: 460,
  *run(g) {
    const points = [[-18, 48], [24, 59], [-32, 71], [13, 40]]
    const names = ['船員甲', '船員乙', '船員丙', '船員丁']
    g.place(V(350, 24, -320), 0)
    const start = save.signals?.n ?? 0
    g.hp = save.signals?.hp ?? g.hp
    g.fuel = g.fuelMax * (save.signals?.fuel ?? 1)
    for (let i = 0; i < start; i++) g.take(names[i])
    const people = []
    for (const [x, z] of points.slice(start)) {
      people.push(g.victim('swimmer', names[start + people.length], null, V(350 + x, 0, -320 + z)))
      yield breath
    }
    for (const v of people) {
      const began = g.time
      let hit = false, auto = false, tried = false, misses = 0, rounds = 0, until = 0, next = began + (g.aboard ? 1.4 + g.aboard * 0.45 : 0.4)
      const ready = () => !hit && g.time < until
      g.goal('燈號', () => v.center())
      g.groups = [{ name: '燈號', n: () => 4 - g.aboard, at: () => v.center(), left: () => Math.max(0, (ready() ? until : next) - g.time) }]
      g.setAction({ icon: 'lamp', label: '回應燈號', ready, fn: mine => { hit = true; auto = !mine }, miss: () => { tried = true }, nearMiss: () => { if (++misses >= 3) tried = true } })
      yield () => {
        if (!hit && g.time >= next) {
          // 每個人重新計時，第一次錯過就延長，20 秒後再放寬。
          until = g.time + (g.time - began >= 20 ? 10 : rounds++ ? 6 : 4.5 - g.aboard * 0.45)
          next = until + 2
          v.light(true); g.snd.clip()
        }
        if (!ready()) v.light(false)
        // 代按後必須有新的嘗試，不能放著一路過關。按早了也能再獲援助。
        if (!g.pilot && ready() && (tried || !save.signals?.lastAuto) && g.time - began >= (tried ? 45 : 65)) {
          auto = g.act()
          if (auto) g.hud.les.assisted = 2
        }
        return hit
      }
      v.light(false); v.state = 'aboard'; v.human.root.setEnabled(false)
      g.flare(v.pos); g.take(v.name); g.snd.good()
      if (g.aboard < 4) {
        save.signals = { n: g.aboard, t: g.elapsed, hp: g.hp, fuel: g.fuel / g.fuelMax, assisted: auto || !!save.signals?.assisted, lastAuto: auto }
        store()
      }
    }
    g.setAction(null); g.groups = []; g.goal('', null)
  },
})

MISSIONS.push(freight('m14'), freight('m15'), rotorWind('m16'), rotorWind('m17'), turbineTop, eyeMission(false), eyeMission(true))
