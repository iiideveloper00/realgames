// 每日火星日的排程：用手機的日期當種子，離線也算得出來。純邏輯，單元測試直接測這裡。
import { rngOf } from '../geo'
export type DType = 'rally' | 'meteor' | 'land' | 'cave' | 'devil' | 'repair' | 'shower'
export type WxId = 'clear' | 'frost' | 'haze' | 'night' | 'noon' | 'dusk'
export type CondId = 'half' | 'thin' | 'wide' | 'spring' | 'turbo' | 'few' | 'dark' | 'gust' | 'lean' | 'fast' | 'early' | 'big'
export interface Day { n: number; key: string; type: DType; wx: WxId; cond: CondId; seed: number }
/** how：開場時用三個圖示說明怎麼玩 */
export const TYPES: Record<DType, { n: string; i: string; how: string[] }> = {
  rally: { n: '急件快遞', i: 'flag', how: ['wheel', 'flag', 'box'] }, meteor: { n: '找隕石', i: 'scan', how: ['scan', 'hand', 'home'] }, land: { n: '空投導引', i: 'jet', how: ['jet', 'down', 'star'] },
  cave: { n: '地底測繪', i: 'rope', how: ['beacon', 'scan', 'rope'] }, devil: { n: '追塵捲風', i: 'wind', how: ['wheel', 'wind', 'check'] }, repair: { n: '搶修日', i: 'valve', how: ['valve', 'plug', 'dish'] },
  shower: { n: '隕石雨', i: 'meteor', how: ['warn', 'meteor', 'hand'] },
}
export const WX: Record<WxId, { n: string; i: string; hour: number; storm: number; frost: number }> = {
  clear: { n: '晴', i: 'sun', hour: 9.4, storm: 0, frost: 0 }, frost: { n: '霜', i: 'frost', hour: 7.1, storm: 0, frost: 1 }, haze: { n: '塵', i: 'wind', hour: 14, storm: .3, frost: 0 }, night: { n: '夜', i: 'moon', hour: 21, storm: 0, frost: .25 }, noon: { n: '正午', i: 'sun', hour: 12.3, storm: .06, frost: 0 }, dusk: { n: '黃昏', i: 'dusk', hour: 16.5, storm: .03, frost: 0 },
}
export const CONDS: Record<CondId, { n: string; i: string }> = {
  half: { n: '電量四成', i: 'bat' }, thin: { n: '氧氣六成', i: 'o2' }, wide: { n: '寬胎', i: 'wheel' }, spring: { n: '彈跳', i: 'jump' }, turbo: { n: '強力馬達', i: 'boost' },
  few: { n: '三盞燈', i: 'beacon' }, dark: { n: '沒有頭燈', i: 'lamp' }, gust: { n: '強陣風', i: 'wind' }, lean: { n: '燃料少', i: 'jet' }, fast: { n: '進場快', i: 'down' }, early: { n: '時間短', i: 'clock' }, big: { n: '大隕石', i: 'meteor' },
}
const WOK: Record<DType, WxId[]> = { rally: ['clear', 'frost', 'haze', 'night', 'noon', 'dusk'], meteor: ['clear', 'frost', 'haze', 'night', 'dusk'], land: ['clear', 'haze', 'night', 'noon', 'dusk', 'frost'], cave: ['clear', 'noon', 'night', 'haze'], devil: ['clear', 'noon', 'haze'], repair: ['clear', 'noon', 'dusk', 'frost'], shower: ['night', 'dusk', 'clear', 'frost'] }
const COK: Record<DType, CondId[]> = { rally: ['half', 'wide', 'spring', 'turbo'], meteor: ['half', 'thin', 'wide', 'spring'], land: ['gust', 'lean', 'fast'], cave: ['few', 'dark', 'thin'], devil: ['half', 'spring', 'turbo', 'wide'], repair: ['early', 'half', 'thin'], shower: ['big', 'spring', 'turbo', 'wide'] }
const ALL = Object.keys(TYPES) as DType[], NT = ALL.length, EPOCH = 20780
/** 從 1970-01-01 起算的本地日數：過了自己手機的午夜就是新的一天 */
export const dayNo = (d = new Date()) => Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5)
export const keyOf = (n: number) => new Date(n * 864e5).toISOString().slice(0, 10)
const memo: { t: DType; w: WxId; c: CondId }[] = []
/** 每七天把七種任務洗牌一次；天候與條件只要求跟前一天不同 */
function raw(n: number) {
  const N = Math.max(0, n - EPOCH); for (let i = memo.length; i <= N; i++) {
    const b = Math.floor(i / NT), shuf = (k: number) => { const r = rngOf(k * 977 + 13), a = [...ALL]; for (let j = NT - 1; j > 0; j--) { const q = Math.floor(r() * (j + 1)); [a[j], a[q]] = [a[q], a[j]] } return a }, p = shuf(b); const y = memo[i - 1]; if (i % NT === 0 && y && p[0] === y.t) p.push(p.shift()!); if (i % NT && y) { const used = memo.slice(b * NT, i).map(o => o.t); if (used.includes(p[i % NT]) || p[i % NT] === y.t) p[i % NT] = ALL.find(t => !used.includes(t) && t !== y.t) ?? ALL.find(t => !used.includes(t))! }
    const t = p[i % NT], r = rngOf(i * 7919 + 5), pick = <T>(a: T[], no?: T) => { const q = a.filter(x => x !== no); return q[Math.floor(r() * q.length)] }; memo.push({ t, w: pick(WOK[t], y?.w), c: pick(COK[t], y?.c) })
  } return memo[N]
}
/** can：玩家目前能玩哪些（還沒走到熔岩管或還沒蓋通訊塔時，換成別的任務） */
export function dayAt(n: number, can: (t: DType) => boolean = () => true): Day {
  const o = raw(n), seed = n * 131 + 7; if (can(o.t)) return { n, key: keyOf(n), type: o.t, wx: o.w, cond: o.c, seed }
  // 換掉的這天也要跟前一天、後一天都不一樣
  const y = n > EPOCH ? dayAt(n - 1, can) : null, z = raw(n + 1), r = rngOf(seed), pick = <T>(a: T[], p?: T, q?: T) => { const b = a.filter(x => x !== p && x !== q), c = b.length ? b : a.filter(x => x !== p); return c[Math.floor(r() * c.length)] }
  const t = pick(ALL.filter(can), y?.type, z.t); return { n, key: keyOf(n), type: t, wx: pick(WOK[t], y?.wx, z.w), cond: pick(COK[t], y?.cond, z.c), seed }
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
