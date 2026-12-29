// 每日火星日的排程：用手機的日期當種子，離線也算得出來。純邏輯，單元測試直接測這裡。
import { rngOf } from '../geo'
export type DType = 'rally' | 'meteor' | 'land' | 'cave' | 'devil' | 'repair' | 'shower' | 'star'
export type WxId = 'clear' | 'frost' | 'haze' | 'night' | 'noon' | 'dusk'
export type CondId = 'half' | 'thin' | 'wide' | 'spring' | 'turbo' | 'few' | 'dark' | 'gust' | 'lean' | 'fast' | 'early' | 'big'
export interface Day { n: number; key: string; type: DType; wx: WxId; cond: CondId; seed: number }
/** how：開場時用三個圖示說明怎麼玩 */
export const TYPES: Record<DType, { n: string; i: string; how: string[] }> = {
  rally: { n: '急件快遞', i: 'flag', how: ['wheel', 'flag', 'box'] }, meteor: { n: '找隕石', i: 'scan', how: ['scan', 'hand', 'home'] }, land: { n: '空投導引', i: 'jet', how: ['jet', 'down', 'star'] },
  cave: { n: '地底測繪', i: 'rope', how: ['beacon', 'scan', 'rope'] }, devil: { n: '追塵捲風', i: 'wind', how: ['wheel', 'wind', 'check'] }, repair: { n: '搶修日', i: 'valve', how: ['valve', 'plug', 'dish'] },
  shower: { n: '隕石雨', i: 'meteor', how: ['warn', 'meteor', 'hand'] }, star: { n: '星光夜行', i: 'star', how: ['star', 'wheel', 'box'] },
}
export const WX: Record<WxId, { n: string; i: string; hour: number; storm: number; frost: number }> = {
  clear: { n: '晴', i: 'sun', hour: 9.4, storm: 0, frost: 0 }, frost: { n: '霜', i: 'frost', hour: 7.1, storm: 0, frost: 1 }, haze: { n: '塵', i: 'wind', hour: 14, storm: .3, frost: 0 }, night: { n: '夜', i: 'moon', hour: 21, storm: 0, frost: .25 }, noon: { n: '正午', i: 'sun', hour: 12.3, storm: .06, frost: 0 }, dusk: { n: '黃昏', i: 'dusk', hour: 16.5, storm: .03, frost: 0 },
}
export const CONDS: Record<CondId, { n: string; i: string }> = {
  half: { n: '電量四成', i: 'bat' }, thin: { n: '氧氣六成', i: 'o2' }, wide: { n: '寬胎', i: 'wheel' }, spring: { n: '彈跳', i: 'jump' }, turbo: { n: '強力馬達', i: 'boost' },
  few: { n: '三盞燈', i: 'beacon' }, dark: { n: '沒有頭燈', i: 'lamp' }, gust: { n: '強陣風', i: 'wind' }, lean: { n: '燃料少', i: 'jet' }, fast: { n: '進場快', i: 'down' }, early: { n: '時間短', i: 'clock' }, big: { n: '大隕石', i: 'meteor' },
}
const WOK: Record<DType, WxId[]> = { rally: ['clear', 'frost', 'haze', 'night', 'noon', 'dusk'], meteor: ['clear', 'frost', 'haze', 'night', 'dusk'], land: ['clear', 'haze', 'night', 'noon', 'dusk', 'frost'], cave: ['clear', 'noon', 'night', 'haze'], devil: ['clear', 'noon', 'haze'], repair: ['clear', 'noon', 'dusk', 'frost'], shower: ['night', 'dusk', 'clear', 'frost'], star: ['night', 'haze', 'frost'] }
const COK: Record<DType, CondId[]> = { rally: ['half', 'wide', 'spring', 'turbo'], meteor: ['half', 'thin', 'wide', 'spring'], land: ['gust', 'lean', 'fast'], cave: ['few', 'dark', 'thin'], devil: ['half', 'spring', 'turbo', 'wide'], repair: ['early', 'half', 'thin'], shower: ['big', 'spring', 'turbo', 'wide'], star: ['half', 'spring', 'turbo', 'wide'] }
/** 第八種任務（星光夜行）從 2026-12-28 開始排；之前的日子照原來七種的排法，玩過的星星才不會跑到別的任務上 */
export const NEW8 = Date.UTC(2026, 11, 28) / 864e5
const ALL = Object.keys(TYPES) as DType[], OLD = ALL.filter(t => t !== 'star'), EPOCH = 20780
/** 從 1970-01-01 起算的本地日數：過了自己手機的午夜就是新的一天 */
export const dayNo = (d = new Date()) => Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5)
export const keyOf = (n: number) => new Date(n * 864e5).toISOString().slice(0, 10)
type Raw = { t: DType; w: WxId; c: CondId }
/** 每一輪把所有任務洗牌一次；天候與條件只要求跟前一天不同。from：從第幾天開始排，prev：再前一天是什麼 */
function plan(L: DType[], from: number, salt: number, prev: () => Raw | undefined) {
  const memo: Raw[] = [], NT = L.length; return (n: number) => {
    const N = Math.max(0, n - from); for (let i = memo.length; i <= N; i++) {
      const b = Math.floor(i / NT), shuf = (k: number) => { const r = rngOf(k * 977 + 13 + salt), a = [...L]; for (let j = NT - 1; j > 0; j--) { const q = Math.floor(r() * (j + 1)); [a[j], a[q]] = [a[q], a[j]] } return a }, p = shuf(b); const y = i ? memo[i - 1] : prev(); if (i % NT === 0 && y && p[0] === y.t) p.push(p.shift()!); if (i % NT && y) { const used = memo.slice(b * NT, i).map(o => o.t); if (used.includes(p[i % NT]) || p[i % NT] === y.t) p[i % NT] = L.find(t => !used.includes(t) && t !== y.t) ?? L.find(t => !used.includes(t))! }
      const t = p[i % NT], r = rngOf(i * 7919 + 5 + salt), pick = <T>(a: T[], no?: T) => { const q = a.filter(x => x !== no); return q[Math.floor(r() * q.length)] }; memo.push({ t, w: pick(WOK[t], y?.w), c: pick(COK[t], y?.c) })
    } return memo[N]
  }
}
const raw7 = plan(OLD, EPOCH, 0, () => undefined), raw8 = plan(ALL, NEW8, 4409, () => raw7(NEW8 - 1))
/** 玩過的那天記成一小段字，排法以後再改也還是同一個任務 */
export const packDay = (d: Day) => `${d.type},${d.wx},${d.cond}`
export function doneDay(n: number, t?: string): Day | null { const [a, b, c] = (t ?? '').split(','); return a in TYPES && b in WX && c in CONDS ? { n, key: keyOf(n), type: a as DType, wx: b as WxId, cond: c as CondId, seed: seedOf(n) } : null }
const seedOf = (n: number) => n * 131 + 7
/** can：玩家目前能玩哪些（還沒走到熔岩管或還沒蓋通訊塔時，換成別的任務） */
export function dayAt(n: number, can: (t: DType) => boolean = () => true, /** 一律照舊版七種的排法 */ legacy = false): Day {
  const old = legacy || n < NEW8, raw = old ? raw7 : raw8, o = raw(n), seed = seedOf(n); if (can(o.t)) return { n, key: keyOf(n), type: o.t, wx: o.w, cond: o.c, seed }
  // 換掉的這天也要跟前一天、後一天都不一樣
  const y = n > EPOCH ? dayAt(n - 1, can, legacy) : null, z = raw(n + 1), r = rngOf(seed), pick = <T>(a: T[], p?: T, q?: T) => { const b = a.filter(x => x !== p && x !== q), c = b.length ? b : a.filter(x => x !== p); return c[Math.floor(r() * c.length)] }
  const t = pick((old ? OLD : ALL).filter(can), y?.type, z.t); return { n, key: keyOf(n), type: t, wx: pick(WOK[t], y?.wx, z.w), cond: pick(COK[t], y?.cond, z.c), seed }
}
/** 分數越高越好的任務（其他的比時間，越短越好） */
export const UP = new Set<string>(['land', 'shower'])
/** 計時賽：路線固定，可以一直練；跟自己上次最快的影子車一起跑 */
export interface Trial { id: string; n: string; seed: number; gates: number; wx: WxId; gold: number; silver: number }
export const TRIALS: Trial[] = [
  { id: 't0', n: '平原', seed: 4127, gates: 10, wx: 'clear', gold: 92, silver: 118 },
  { id: 't1', n: '環形山', seed: 9203, gates: 16, wx: 'dusk', gold: 140, silver: 180 },
  { id: 'n2', n: '夜間', seed: 9671, gates: 14, wx: 'night', gold: 104, silver: 135 },
]

/** 按完成過的任務日期收藏。同一天跨模式只算一次，漏玩不扣回。 */
export function samples(s: Pick<import('./save').Save,'days'|'flight'|'rappel'|'stormRun'|'phobos'>) {
  const dates=new Set<string>()
  for(const log of [s.days,s.flight?.history,s.rappel?.daily,s.stormRun?.daily,s.phobos?.daily]){
    if(log)for(const day in log)if(day && log[day]>0)dates.add(day)
  }
  if(s.flight?.date && s.flight.daily)dates.add(s.flight.date)
  return Math.min(7,dates.size)
}
