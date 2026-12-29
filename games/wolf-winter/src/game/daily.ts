/** 每日雪地：同一天、同一個種子，所有手機長得一樣。純函式，離線可算，也能單獨測試。 */
import type { RegionId } from '../render/field'
export type TripType = 'hare' | 'elk' | 'musk' | 'gorge' | 'patrol' | 'cub' | 'floe' | 'sow' | 'stand' | 'ski' | 'rush' | 'herding' | 'pass' | 'raven' | 'ford' | 'haven'
/** 新篇章「春天」 */ export const SPRING: boolean = (globalThis as any).__spring !== false
/** 春天的場次：雪退了多少、河開了多少、花開了多少（0–1） */
export const THAW: Partial<Record<TripType, [number, number, number]>> = { ford: [.47,1,.32], haven: [.56,1,.42], cub: [.72, 1, .8], floe: [.62, 1, .3], sow: [.8, 1, .7], stand: [.82, 1, .5] }
/** 故事裡的春天只會往前走：每一章都比上一章再化一點、再綠一點（巢穴的 denThaw 夾在中間） */
export const SEASON: Record<number, [number, number, number]> = { 7: [.60, 1, .42], 8: [.64, 1, .45], 9: [.76, 1, .6], 10: [.82, 1, .66], 11: [.96, 1, .95] }
export type Mod = 'fog' | 'deep' | 'gale' | 'cold' | 'moon' | 'duo'
export type GoalId = 'done' | 'noHurt' | 'warm' | 'quiet' | 'fast' | 'clean' | 'pack'
export type Trip = { key: string; type: TripType; region: RegionId; sky: string; mods: Mod[]; goals: GoalId[]; par: number; seed: number; hard: boolean; story?: number }
/** 首通與自選共用尋蹤規則，舊檢查點仍用 story 辨識。 */
export const isRelay = (t: Trip) => t.story === 11 || t.key === 'free-relay'
export const isChorus = (t: Trip) => t.story === 12 || t.key === 'free-chorus'
export const TYPE: Record<TripType, { name: string; verb: string; where: RegionId[]; par: number; need: number; goals: GoalId[]}> = {
  ford: { name:'新家・融雪', verb:'送回三隻', where:['bend'], par:156, need:1, goals:['noHurt','fast'] },
  haven: { name:'新家・星河', verb:'五隻團圓', where:['bend'], par:230, need:1, goals:['quiet','fast'] },
  raven: { name: '渡鴉帶路', verb: '全家飽餐', where: ['pine'], par: 220, need: 1, goals: ['fast','quiet'] },
  herding: { name: '圍攏野牛', verb: '離開薄冰', where: ['bend'], par: 94, need: 2, goals: ['fast','clean'] },
  pass: { name: '風雪山隘', verb: '全群越嶺', where: ['gorge'], par: 184, need: 2, goals: ['fast','clean'] },
  ski: { name: '雪崩谷・初滑', verb: '滑到谷底', where: ['gorge'], par: 93, need: 1, goals: ['fast', 'clean'] },
  rush: { name: '飛越冰河', verb: '全家脫險', where: ['gorge'], par: 162, need: 2, goals: ['fast', 'clean'] },
  hare: { name: '雪兔追獵', verb: '抓三隻', where: ['pine', 'north', 'home', 'east'], par: 300, need: 3, goals: ['clean', 'fast', 'quiet', 'warm'] },
  elk: { name: '合力獵鹿', verb: '獵一頭', where: ['meadow', 'east'], par: 330, need: 1, goals: ['noHurt', 'fast', 'pack', 'quiet', 'warm'] },
  musk: { name: '打破方陣', verb: '打散', where: ['tundra'], par: 360, need: 1, goals: ['noHurt', 'pack', 'fast', 'warm'] },
  gorge: { name: '雪崩谷', verb: '救出來', where: ['gorge'], par: 260, need: 1, goals: ['noHurt', 'quiet', 'fast', 'warm'] },
  patrol: { name: '領地巡守', verb: '巡四棵樹', where: ['pine', 'home', 'north', 'east', 'ford', 'meadow'], par: 330, need: 4, goals: ['noHurt', 'fast', 'pack', 'warm'] },
  cub: { name: '帶幼狼出門', verb: '教會牠們', where: ['slope', 'home'], par: 300, need: 3, goals: ['pack', 'fast', 'noHurt'] },
  floe: { name: '浮冰', verb: '叼回來', where: ['bend'], par: 210, need: 2, goals: ['noHurt', 'fast', 'warm'] },
  sow: { name: '兩家人', verb: '叼回來', where: ['slope'], par: 240, need: 1, goals: ['noHurt', 'pack', 'fast'] },
  stand: { name: '守住新領地', verb: '守住', where: ['home'], par: 330, need: 1, goals: ['noHurt', 'pack', 'fast'] },
}
export const MODS: Record<Mod, string> = { fog: '凍霧', deep: '新雪', gale: '陣風', cold: '酷寒', moon: '滿月', duo: '兩隻狼' }
const GOAL: Record<GoalId, string> = { done: '', noHurt: '不受傷', warm: '不受凍', quiet: '不嚎叫', fast: '', clean: '少撲空', pack: '同伴平安' }
/** 目標的短詞；圖示在巢穴那邊配 */
export const elapsed = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds) % 60).padStart(2, '0')}`
export const herding = (t: Trip) => t.type === 'herding' || t.type === 'pass'
export const downhill = (t: Trip) => t.type === 'ski' || t.type === 'rush'
export const goalText = (t: Trip, g: GoalId) => (t.type==='ford' && g==='noHurt' ? '不落水' : (t.type === 'raven' || t.type==='haven') && g === 'quiet' ? '沒驚動熊' : (herding(t) || downhill(t)) && g === 'clean' ? '失誤至多兩次' : isChorus(t) && g === 'done' ? '合拍六次' : isChorus(t) && g === 'clean' ? '失誤至多兩次' : g === 'done' ? isRelay(t) ? '全員到家' : TYPE[t.type].verb : g === 'fast' ? elapsed(t.par) : t.type === 'floe' && g === 'noHurt' ? '不落水' : isRelay(t) && g === 'pack' ? '途中不放下' : GOAL[g])
/** mulberry32 */
export const rng = (a: number) => () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
export const hash = (s: string) => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h >>> 0 }
const shuffle = <T,>(a: readonly T[], r: () => number) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [b[i], b[j]] = [b[j], b[i]] } return b }
// —— 日期一律用手機當地時間
export const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
export const dayNo = (key: string) => { const [y, m, d] = key.split('-').map(Number); return Math.round(Date.UTC(y, m - 1, d) / 864e5) }
export const keyOf = (n: number) => { const d = new Date(n * 864e5); return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}-${String(d.getUTCDate()).padStart(2, '0')}` }
export const nice = (key: string) => { const [, m, d] = key.split('-').map(Number); return `${m}/${d}` }
const ALL: TripType[] = ['hare', 'elk', 'patrol', 'musk', 'gorge'], ALL7: TripType[] = [...ALL, 'cub', 'floe'], DAY0 = SPRING ? dayNo('2026-12-27') : Infinity
/** 五天一輪、每輪洗牌：相鄰兩天絕不重複 */
function typeOf(n: number, old = false): TripType { if (n >= DAY0 && !old) return week(n - DAY0); const B = Math.floor(n / 5), bag = (b: number) => shuffle(ALL, rng(hash('bag' + b))), a = bag(B), p = bag(B - 1); if (a[0] === p[4]) [a[0], a[1]] = [a[1], a[0]]; return a[((n % 5) + 5) % 5] }
/** 春天來了以後七天一輪 */
function week(n: number): TripType { const bag = (b: number) => { const a = shuffle(ALL7, rng(hash('spring' + b))), last: TripType = b ? tail(b - 1) : typeOf(DAY0 - 1); if (a[0] === last) [a[0], a[1]] = [a[1], a[0]]; return a }, tail = (b: number) => shuffle(ALL7, rng(hash('spring' + b)))[6]; return bag(Math.floor(n / 7))[n % 7] }
/** 還沒解鎖高地與峽谷的人，那兩天改走別的 */
export function daily(key: string, open: readonly TripType[] = ALL, was?: { k?: TripType }): Trip { if (was?.k) return make(key, was.k, hash('day' + key)); const n = dayNo(key), old = !!was; if (old) open = open.filter((q) => ALL.includes(q)); let t = typeOf(n, old)
  if (!old && t === 'floe') {
    const slot = Math.floor((n-DAY0)/7)%3
    if (slot===1 && open.includes('ford')) t='ford'
    if (slot===2 && open.includes('haven')) t='haven'
  }
  if (!old && t === 'patrol' && open.includes('raven') && Math.floor((n-DAY0)/7)%2 === 0) t = 'raven'
  if (!old && t === 'gorge' && open.includes('ski') && Math.floor((n - DAY0) / 7) % 2 === 0) t = 'ski'
  if (!old && t === 'musk' && open.includes('herding')) {
    const week = Math.floor((n-DAY0)/7)%3
    if (week!==2) t = week===1 && open.includes('pass') ? 'pass' : 'herding'
  }
  if (!open.includes(t)) { const alt = open.filter((q) => q !== typeOf(n - 1, old) && q !== typeOf(n + 1, old)); t = (alt.length ? alt : open)[hash(key) % (alt.length || open.length)] } return make(key, t, hash('day' + key)) }
/** 每個有成績的日期點亮一顆星，補走算原日期，舊版備份不重複計。 */
export function dayStars(days: Record<string,{s:number;p:number}>) {
  let count=0
  for (const key in days) {
    const d=days[key]
    if (/^\d{4}-\d\d-\d\d$/.test(key) && d?.p>0 && (d.s&1)) count++
  }
  // 第八、十五天從第一顆開始換色，已經得到的星星一直在。
  return Array.from({length:7},(_,i)=>Math.min(3,Math.floor((count+6-i)/7)))
}
/** 自選出獵：天候與條件每次重抽 */
export const wild = (type: TripType, seed: number) => make('free-' + type, type, seed)
export function make(key: string, type: TripType, seed: number): Trip {
  if (type==='ford'||type==='haven') return {key,type,region:'bend',sky:type==='ford'?'morning':'night',mods:[],goals:['done',...TYPE[type].goals],par:TYPE[type].par,seed,hard:false}
  if (type === 'raven') return { key, type, region:'pine', sky:'dawn', mods:[], goals:['done','quiet','fast'], par:TYPE.raven.par, seed, hard:false }
  if (type === 'herding' || type === 'pass') return { key, type, region: TYPE[type].where[0], sky: type === 'pass' ? 'storm' : seed % 2 ? 'morning' : 'dawn', mods: [], goals: ['done','fast','clean'], par: TYPE[type].par, seed, hard: false }
  if (type === 'ski' || type === 'rush') return { key, type, region: 'gorge', sky: seed % 2 ? 'morning' : 'dusk', mods: [], goals: ['done', 'fast', 'clean'], par: TYPE[type].par, seed, hard: false }
  if (THAW[type]) { const r = rng(seed), T = TYPE[type]; return { key, type, region: T.where[Math.floor(r() * T.where.length)], sky: ['spring', 'spring', 'morning', 'dusk'][Math.floor(r() * 4)], mods: type === 'floe' && r() < .4 ? ['cold'] : [], goals: ['done', ...shuffle(T.goals, r).slice(0, 2)], par: T.par, seed, hard: false } }
  const r = rng(seed), T = TYPE[type], region = T.where[Math.floor(r() * T.where.length)], sky = shuffle(['morning', 'noon', 'dusk', 'dawn', 'night'], r)[0]; const pool: Mod[] = (['deep', 'gale', 'cold', 'duo', 'fog'] as Mod[]).filter((m) => !(type === 'gorge' && (m === 'fog' || m === 'duo')) && !(type === 'elk' && m === 'fog') && !(type === 'musk' && m === 'deep')); const mods: Mod[] = []; if (sky === 'night') mods.push('moon'); if (r() < .72) mods.push(shuffle(pool, r)[0]); const rest = shuffle(T.goals.filter((g) => !(g === 'warm' && !mods.some((m) => m === 'gale' || m === 'cold') && r() < .6)), r).slice(0, 2)
  return { key, type, region, sky: mods.includes('fog') ? 'fog' : sky, mods, goals: ['done', ...rest], par: T.par, seed, hard: false }
}
/** 「長夜」挑戰：再加一個條件、時間更緊，分數一倍半 */
export function harder(t: Trip): Trip {
  if (t.type === 'raven') return { ...t, hard:true, par:195 }
  if (herding(t) || t.type==='ford' || t.type==='haven') return { ...t, hard: true, par: Math.round(t.par*.90) }
  if (downhill(t)) return { ...t, hard: true, mods: ['gale'], par: Math.round(t.par * .88) }
  if (THAW[t.type]) return { ...t, hard: true, par: Math.round(t.par * .8 / 10) * 10, mods: t.mods.length ? t.mods : ['cold'] }; const pool = (['cold', 'gale', 'deep', 'duo'] as Mod[]).filter((m) => !t.mods.includes(m) && !(t.type === 'gorge' && m === 'duo') && !(t.type === 'musk' && m === 'deep')); return { ...t, hard: true, par: Math.round(t.par * .8 / 10) * 10, mods: [...t.mods, pool[t.seed % pool.length]] } }
export type Stat = { t: number; hurt: number; mate: number; howl: number; miss: number; cold: number; nice: number; extra?: number }
export const stat0 = (): Stat => ({ t: 0, hurt: 0, mate: 0, howl: 0, miss: 0, cold: 1, nice: 0 })
export const met = (t: Trip, s: Stat, g: GoalId) => (g === 'done' ? true : g === 'noHurt' ? s.hurt === 0 : g === 'warm' ? s.cold >= .5 : g === 'quiet' ? (t.type === 'raven' || t.type==='haven' ? s.miss === 0 : s.howl === 0) : g === 'fast' ? s.t <= t.par : g === 'clean' ? s.miss <= 2 : isRelay(t) ? s.miss === 0 : s.mate === 0)
export function score(t: Trip, s: Stat) { const stars = t.goals.map((g) => met(t, s, g)); const base = 500, paws = stars.filter(Boolean).length * 150, time = Math.max(0, Math.round((t.par * 1.5 - s.t) * 1.2)), style = s.nice * 60, safe = Math.max(0, 120 - s.hurt * 60 - s.miss * 15); const sum = Math.round((base + paws + time + style + safe) * (t.hard ? 1.5 : 1) / 5) * 5; return { stars, bits: stars.reduce((b, v, i) => b | (v ? 1 << i : 0), 0), sum } }
