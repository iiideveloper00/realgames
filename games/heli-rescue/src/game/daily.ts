import { TransformNode } from '@babylonjs/core/Meshes/transformNode'
import { powerPier } from '../ships/sling'
import { eyeMission } from './eye'
import { topRescue, topSite } from './offshore'
import { anchorage } from './wash'
import { station } from './sling'
import { hdist, rng, V } from '../core/math'
import { dayKey, hasFac, logRescue, save, store, FACS, type DayRec } from '../core/save'
import type { WeatherMod } from '../sea/env'
import { PAD } from '../ships/island'
import { OPS, placeOf, wait, type Op, type OpId } from './events'
import type { Game } from './game'
import { camp, VOPS } from './valley'
import { home, padTop, type Kit, type Mission } from './missions'
export const SKY: Record<string, string> = { gold: '黃昏金光', grey: '陰天長浪', clear: '晴空', moon: '滿月夜', mist: '海霧', dusk: '颱風外圍', night: '夜雨', flood: '山區豪雨', ridge: '山區放晴', vnight: '山區夜雨' }
interface Cond { id: string; text: string; mod: WeatherMod; fuel: number }
const CONDS: Cond[] = [{ id: 'none', text: '', mod: {}, fuel: 1 }, { id: 'gust', text: '陣風特別強', mod: { gust: 1.7, wind: 1.2 }, fuel: 1 }, { id: 'swell', text: '浪比平常高', mod: { hs: 1.45 }, fuel: 1 }, { id: 'fog', text: '能見度差', mod: { fog: 2.6 }, fuel: 1 }, { id: 'fuel', text: '只加了七成油', mod: {}, fuel: 0.72 }]
export interface Goal { text: string; ic: 'man' | 'clock' | 'hull' | 'pad' | 'steady' | 'heart'; ok: (g: Game, t: number) => boolean }
export interface Plan { key: string; seed: number; weather: string; cond: Cond; ops: Op[]; goals: Goal[]; par: number; title: string; kit: Kit; /** 整天都在山谷 */ valley?: boolean; power?: boolean; anchorage?: boolean; offshore?: boolean; eye?: boolean }
const hash = (s: string) => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return (h >>> 0) % 1000003 }
const shuffle = <T>(r: () => number, L: T[]) => { const a = [...L]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a }
const LEAD: OpId[] = ['turbine', 'capsize', 'medevac', 'yacht', 'rigfire', 'sick', 'drift', 'shipfire', 'trawler'], SKIES = ['gold', 'grey', 'clear', 'moon', 'mist', 'dusk', 'night']
export const toDate = (key: string) => { const [y, m, d] = key.split('-').map(Number); return new Date(y, m - 1, d) }
export const addDays = (key: string, n: number) => { const d = toDate(key); d.setDate(d.getDate() + n); return dayKey(d) }
/** 日期就是種子：同一天不管開幾次、在哪台手機都一樣。七種天候、九種主事件各自輪完一輪才會重複 */
/** 山谷開放了沒：飛過溪谷暴洪 */
export const valleyOpen = () => !!save.done.m8
/** 山谷的日子：每三天一次，開放之後才會排到 */
function valleyPlan(key: string, day: number, seed: number, r: () => number): Plan {
  const weather = ['flood', 'ridge', 'vnight'][Math.floor(day / 3) % 3], L = weather === 'vnight' ? ['ledge', 'relay'] as const : weather === 'ridge' ? ['ledge', 'flood', 'ledge'] as const : ['flood', 'ledge'] as const, ops = L.map((k) => VOPS[k]), sum = ops.reduce((a, o) => a + o.par, 0) + 60, T = Math.ceil(sum * 1.3 / 30) * 30, med = weather === 'vnight'
  const ex: Goal[] = [{ text: '機身 ≥90%', ic: 'hull', ok: (g) => g.hp >= 90 }, med ? { text: '病患 ≥70%', ic: 'heart', ok: (g) => g.vitals_ >= 70 } : { text: '貼壁零打滑', ic: 'steady', ok: (g) => g.slips === 0 }]
  // 曾經飛過的日期沿用當初的地點，舊版紀錄沒這一欄就是原來的屋頂。
  const old = save.resume?.key === key ? save.resume : save.daily[key]
  const power = weather === 'ridge' && (old ? !!old.power : !!save.done.m14)
  return { key, seed, weather, power, cond: CONDS[0], ops, par: sum, kit: med ? 'calm' : 'std', valley: true, title: `${SKY[weather]}・${ops[0].name}`, goals: [{ text: '一個人都不能少', ic: 'man', ok: (g) => g.lostN === 0 && g.names.length >= g.total }, { text: `${Math.floor(T / 60)}:${T % 60 ? '30' : '00'} 返航`, ic: 'clock', ok: (_g, t) => t <= T }, ex[Math.floor(r() * ex.length)]] }
}
export function planFor(key = dayKey()): Plan {
  const dt = toDate(key), day = Math.floor(Date.UTC(dt.getFullYear(), dt.getMonth(), dt.getDate()) / 864e5), seed = hash(key), r = rng(seed + 11); for (let i = 0; i < 3; i++) r(); const deck = <T>(L: T[], salt: number) => shuffle(rng(Math.floor(day / L.length) * 131 + salt), L)[day % L.length]
  const old = save.daily[key], re = save.resume?.key === key ? !!save.resume.valley : old ? !!old.valley : valleyOpen(); /* 山谷開放那天已經飛到一半、或已經有成績：那一天還是原來那一份，成績和星星才對得上 */ if (re && day % 3 === 1) return valleyPlan(key, day, seed, r)
  const booked=save.resume?.key===key?save.resume:old
  if(booked?booked.eye:save.done.m20 && day%12===8){
    const m=eyeMission(true)
    return {key,seed,weather:m.weather,eye:true,cond:CONDS[0],par:m.par,title:m.name,kit:'std',
      ops:[{id:'eye',name:m.name,tag:'hoist',par:m.par,run:g=>m.run(g,false)}],
      goals:[{text:'全員平安',ic:'man',ok:g=>g.aboard===3},{text:'4:30 返航',ic:'clock',ok:(_,t)=>t<=m.par},
        {text:'穩定跟飛',ic:'steady',ok:g=>!g.pilot?.used && !g.eye?.misses}]}
  }
  const weather = deck(SKIES, 7), dark = weather === 'moon' || weather === 'night', cs = CONDS.filter((c) => !(c.id === 'fog' && (weather === 'mist' || dark)) && !(c.id === 'swell' && (weather === 'dusk' || weather === 'night')) && !(c.id === 'gust' && weather === 'night')), cond = cs[Math.floor(r() * cs.length)]
  let lead = deck(LEAD, 23); if (dark && (lead === 'drift' || lead === 'trawler')) lead = 'search'; const ops: Op[] = [OPS[lead as keyof typeof OPS]], all = Object.values(OPS).filter((o) => !o.dark || dark), zone = (o: Op) => (o.id === 'rigfire' || o.id === 'medevac' ? 'rig' : o.id)
  const want = r() < 0.35 ? 3 : 2; while (ops.length < want || ops.reduce((a, o) => a + o.par, 0) < 235) { const c = all.filter((o) => ops.every((p) => p.tag !== o.tag && zone(p) !== zone(o))); if (!c.length || ops.length > 2) break; ops.push(c[Math.floor(r() * c.length)]) } ops.sort((a, b) => +(a.tag === 'med') - +(b.tag === 'med')) // 後送最後做，醫院離基地最遠
  const sum = ops.reduce((a, o) => a + o.par, 0) + 70, T = Math.ceil(sum * 1.3 / 30) * 30, has = (t: string) => ops.some((o) => o.tag === t), hoists = ops.filter((o) => o.tag === 'hoist' || o.tag === 'search' || o.tag === 'raft').length
  const ex: Goal[] = [{ text: '機身 ≥90%', ic: 'hull', ok: (g) => g.hp >= 90 }, { text: '降落誤差 <2m', ic: 'pad', ok: (g) => g.landErr < 2 }]; if (hoists) ex.push({ text: '平穩吊掛兩次', ic: 'steady', ok: (g) => g.smooth >= 2 }); if (has('med')) ex.push({ text: '病患 ≥70%', ic: 'heart', ok: (g) => g.vitals_ >= 70 })
  // 保留每日抽籤順序。單人落海搭配無吊救事件時，改考機身完好。
  if (hoists === 1 && ops.some(o=>o.id==='drift') && !ops.some(o=>o.id==='shipfire')) ex[2]=ex[0]
  const previous = save.resume?.key===key ? save.resume : old
  const port = ops.some(o=>o.id==='shipfire') && (previous ? !!previous.anchorage : !!save.done.m16)
  const offshore = ops.some(o=>o.id==='turbine') && (previous ? !!previous.offshore : !!save.done.m18)
  return { key, seed, weather, offshore, anchorage:port, cond, ops, par: sum, kit: has('med') ? 'calm' : hoists > 1 || has('raft') ? 'double' : 'std', title: `${SKY[weather]}・${ops[0].name}`, goals: [{ text: '一個人都不能少', ic: 'man', ok: (g) => g.lostN === 0 && g.names.length >= g.total }, { text: `${Math.floor(T / 60)}:${T % 60 ? '30' : '00'} 返航`, ic: 'clock', ok: (_g, t) => t <= T }, ex[Math.floor(r() * ex.length)]] }
}
/** 按實際完成的日期集章。同日重飛只更新星等，漏掉的日期不佔格。 */
export function flightBadges() {
  const keys=Object.keys(save.daily).filter(k=>k>='1970-01-01' && dayKey(toDate(k))===k && save.daily[k]).sort()
  const total=keys.length
  const start=total ? Math.floor((total-1)/7)*7 : 0
  return { wings:Math.floor(total/7), stamps:keys.slice(start).map(key=>{
    const p=planFor(key)
    return { key, icon:p.anchorage ? 'wind' : p.power ? 'sling' : p.ops[0].id, gold:save.daily[key].g===3 }
  }) }
}
/** 做完前 n 件之後，上一個現場在哪裡。舊的續飛紀錄沒存，照當天的種子重算，下一個現場才會在同一片海 */
export function fromOf(p: Plan, n: number) { let at = V(); if(p.eye && n)return V(320,42,1445); for (let i = 0; i < n && i < p.ops.length; i++) at = p.offshore && p.ops[i].id==="turbine" ? topSite() : p.anchorage && p.ops[i].id==="shipfire" ? V(anchorage[0],0,anchorage[1]) : placeOf(p.ops[i].id, rng(p.seed + 101 * (i + 1)), at); return at }
/** 飛行輔助調越低，分數越高 */
export const bonus = () => 1 + save.assist * 0.2
export function dailyMission(p: Plan): Mission {
  return { id: 'day', offshore:p.offshore, anchorage:p.anchorage, power: p.power, key: p.key, kit: p.kit, kind: 'daily', no: '', name: p.title, weather: p.weather, mod: p.cond.mod, place: p.valley ? '青嵐溪谷' : '外海', need: 0, total: 0, reward: 0, par: p.par, fuel: Math.max(640, p.par * 2.3), fill: p.cond.fuel, /* 油量照當天任務長度給：任務多的日子也要讓慢慢飛的人飛得完 */ zones: p.valley ? (p.ops.some((o) => o.id === 'relay') ? ['valley', 'city'] : ['valley']) : ['rig', 'farm', 'city'], staged: true,
    *run(g) {
      if (p.power) {
        const pier = new TransformNode('powerPier', g.scene)
        g.extra.push(pier); powerPier(g, g.valley!.at(...station), pier)
      }
      if (g.env.w.sunI < 0.8) g.spotOn(true); if (p.valley) { const v = g.valley!; if (g.stage) g.place(v.river(120, 64), Math.PI); else { g.enterValley(560, 120, 60); g.radio('基地', '今天進山，小心風。') } } else if (g.stage) g.place(V(60, 62, 100), 0.5); else { g.place(V(PAD.x, padTop + 1.98, PAD.z), 1.5); g.radio('基地', p.cond.text ? p.cond.text + '，小心。' : '出發吧，祝順風。'); g.goal('起飛', null); yield () => g.fl.pos.y > padTop + 9 && g.can('lup') }
      for (let i = Math.min(g.stage, p.ops.length); i < p.ops.length; i++) { g.opN = i; if (p.offshore && p.ops[i].id === 'turbine') yield* topRescue(g); else yield* p.ops[i].run(g, rng(p.seed + 101 * (i + 1))); g.checkpoint(i + 1); if (i < p.ops.length - 1) yield wait(g, 1.6) } if (p.valley && p.ops[p.ops.length - 1].id !== 'relay') yield* camp(g, '都完成了，下來喝熱茶。'); else if (p.valley) { g.goal('', null); yield wait(g, 1); g.goHome(); yield () => g.homeDone } else yield* home(g, '都完成了，回來吃飯。') },
    ...(p.eye?{eye:true,place:'颱風眼',zones:[],mod:{hs:6},total:3,fill:.24,run:(g:Game)=>p.ops[0].run(g,rng(p.seed))}:{}),
    finish(g, t) {
      const ok = p.goals.map((q) => q.ok(g, t)), n = ok.filter(Boolean).length, mul = bonus(), score = Math.round((g.score + n * 250 + Math.max(0, p.par * 1.4 - t) * 2 + g.hp * 2) * mul / 10) * 10, old = save.daily[p.key] as DayRec | undefined, money = Math.round((140 + g.names.length * 55 + n * 80) * (old ? 0.4 : 1) * (hasFac('mast') ? 1.25 : 1) * mul / 10) * 10, best = score > save.dbest
      save.daily[p.key] = { s: Math.max(score, old?.s ?? 0), g: Math.max(n, old?.g ?? 0), n: Math.max(g.names.length, old?.n ?? 0), t: Math.min(t, old?.t ?? 1e9), ...(p.valley ? { valley: true } : {}), ...(p.eye ? {eye:true} : {}), ...(p.offshore ? {offshore:true} : {}), ...(p.anchorage ? {anchorage:true} : {}), ...(p.power ? { power: true } : {}) }; save.dbest = Math.max(save.dbest, score); save.money += money; if (save.resume?.key === p.key) save.resume = null; logRescue(g.names, ''); g.hud.dayResult(g, { plan: p, ok, score, best, old: old?.s ?? 0, money, t })
    } }
}
/** 自由巡邏：事件一件接一件，想回家就回家；回基地會加油、修理，並把人登記下來 */
export function patrolMission(weather: string): Mission {
  return { id: 'patrol', staged: true, kind: 'patrol', no: '', name: '自由巡邏', weather, place: '外海', need: 0, total: 0, reward: 0, par: 0, fuel: 560, zones: ['rig', 'farm', 'city'],
    *run(g) {
      const gust0 = g.env.w.gust, dark = g.env.w.sunI < 0.8, all = Object.values(OPS).filter((o) => !o.dark || dark); if (dark) g.spotOn(true); g.opN = g.stage; g.place(V(PAD.x, padTop + 1.98, PAD.z), 1.5); g.radio('基地', '想回家就回家。'); g.goal('起飛', null); yield () => g.fl.pos.y > padTop + 9 && g.can('lup'); let last: string[] = []
      for (let i = g.stage; ; i++) { const c = all.filter((o) => !last.includes(o.id) && !(last[last.length - 1] === 'rigfire' && o.id === 'medevac') && !(last[last.length - 1] === 'medevac' && o.id === 'rigfire') && !(i === 0 && o.par > 160)), o = c[Math.floor(Math.random() * c.length)]; last = [...last, o.id].slice(-3); g.from = hdist(g.fl.pos, V()) > 900 ? g.fl.pos.scale(0.4) : g.fl.pos.clone(); g.from.y = 0; g.opN = i; yield* o.run(g, Math.random); g.opN = i + 1; g.checkpoint(i + 1); g.env.w.gust = Math.min(gust0 * 1.8, g.env.w.gust * 1.07); g.env.dirty = true; g.hud.pop(`✓ ${i + 1}`, o.name)
        if (g.fuel / g.fuelMax < 0.38) { g.radio('基地', '回來加油。'); g.goal('回來加油', () => V(PAD.x, padTop + 1, PAD.z), 12); yield () => g.landed && g.padAt?.site === -1 && g.can('ldown'); g.goal('加油中', null); yield () => g.fuel > g.fuelMax * 0.95 || !g.landed } yield wait(g, g.pilot ? .8 : 4) } },
    finish(g, t) { const n = g.opN, money = Math.round((g.names.length * 60 + n * 90) * (g.down ? 0.7 : 1) / 10) * 10, best = g.score > save.patrol.best; save.patrol.n = Math.max(save.patrol.n, n); save.patrol.best = Math.max(save.patrol.best, g.score); save.money += money; logRescue(g.names.slice(g.credited), ''); g.hud.patrolResult(g, { n, money, best, t }) } }
}
/** 大鍵按下去飛什麼：飛到一半的 → 教學與第二關 → 今天的出勤 → 還沒飛過的任務 → 自由巡邏。玩家不必自己選 */
export function nextFlight(M: Mission[]): Mission {
  const id = save.ongoing
  if (id && save.flights?.[id]) {
    const m = id === 'patrol' ? patrolMission(save.flights[id].weather) : M.find(m => m.id === id)
    if (m) return m
  }
  if(save.done.m18 && !save.done.m19)return M.find(m=>m.id==='m19')!
  if(save.done.m19 && !save.done.m20)return M.find(m=>m.id==='m20')!
  if (save.done.m17 && !save.done.m18) return M.find(m=>m.id==='m18')!
  if (save.done.m15) {
    const id = save.washLast && save.wash?.[save.washLast] ? save.washLast :
      save.wash?.m16 || !save.done.m16 ? 'm16' : save.wash?.m17 || !save.done.m17 ? 'm17' : null
    if (id && (!save.cargoLast || save.washLast)) return M.find(m=>m.id===id)!
  }
  if (save.done.m13) {
    const id = save.cargoLast && save.cargo?.[save.cargoLast] ? save.cargoLast : save.cargo?.m14 || !save.done.m14 ? 'm14' : save.cargo?.m15 || !save.done.m15 ? 'm15' : null
    if (id) return M.find(m => m.id === id)!
  }
  if (save.done.m12 && (save.signals || (!save.done.m13 && !save.resume))) return M.find(m => m.id === 'm13')!
  if (save.resume) return dailyMission(planFor(save.resume.key)); const n = M.find((m) => !save.done[m.id]); if (n?.id === 'm1' || n?.id === 'm2' || n?.id === 'm8') return n /* 新地方開放了：先帶去看 */
  const t = planFor(); return !save.daily[t.key] ? dailyMission(t) : n ?? patrolMission(['gold', 'clear', 'moon', 'mist', 'grey'][Math.floor(Math.random() * 5)])
}
/** 下一個要蓋的設施 */
export const nextFac = () => { let b: (typeof FACS)[number] | null = null; for (const f of FACS) if (!save.fac[f.k] && (!f.after || save.done[f.after]) && (!b || f.need < b.need)) b = f; return b }
/** 救到一定人數會收到的信 */
export const LETTERS: [number, string, string][] = [[5, '阿水嬸', '留了魚丸給你！'], [15, '宜庭，小三', '我畫了救援燈。'], [30, '海神平台', '我們又看到你了！'], [50, '順漁發船長', '新船畫了直升機！'], [80, '護理站', '他能自己走了。'], [120, '不具名', '我一直有抓緊。']]
export function newLetter() { const l = LETTERS.find(([n], i) => i >= save.mile && save.saved >= n); if (!l) return null; save.mile = LETTERS.indexOf(l) + 1; store(); return l }
