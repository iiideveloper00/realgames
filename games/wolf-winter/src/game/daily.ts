/** 每日雪地：同一天、同一個種子，所有手機長得一樣。純函式，離線可算，也能單獨測試。 */
import type { RegionId } from '../render/field'
export type TripType = 'hare' | 'elk' | 'musk' | 'gorge' | 'patrol'
export type Mod = 'fog' | 'deep' | 'gale' | 'cold' | 'moon' | 'duo'
export type GoalId = 'done' | 'noHurt' | 'warm' | 'quiet' | 'fast' | 'clean' | 'pack'
export type Trip = { key: string; type: TripType; region: RegionId; sky: string; mods: Mod[]; goals: GoalId[]; par: number; seed: number; hard: boolean; story?: number }
export const TYPE: Record<TripType, { name: string; verb: string; where: RegionId[]; par: number; need: number; goals: GoalId[]}> = {
  hare: { name: '雪兔追獵', verb: '抓三隻', where: ['pine', 'north', 'home', 'east'], par: 300, need: 3, goals: ['clean', 'fast', 'quiet', 'warm'] },
  elk: { name: '合力獵鹿', verb: '獵一頭', where: ['meadow', 'east'], par: 330, need: 1, goals: ['noHurt', 'fast', 'pack', 'quiet', 'warm'] },
  musk: { name: '打破方陣', verb: '打散', where: ['tundra'], par: 360, need: 1, goals: ['noHurt', 'pack', 'fast', 'warm'] },
  gorge: { name: '雪崩谷', verb: '救出來', where: ['gorge'], par: 260, need: 1, goals: ['noHurt', 'quiet', 'fast', 'warm'] },
  patrol: { name: '領地巡守', verb: '巡四棵樹', where: ['pine', 'home', 'north', 'east', 'ford', 'meadow'], par: 330, need: 4, goals: ['noHurt', 'fast', 'pack', 'warm'] },
}
export const MODS: Record<Mod, string> = { fog: '凍霧', deep: '新雪', gale: '陣風', cold: '酷寒', moon: '滿月', duo: '兩隻狼' }
const GOAL: Record<GoalId, string> = { done: '', noHurt: '不受傷', warm: '不受凍', quiet: '不嚎叫', fast: '', clean: '少撲空', pack: '同伴平安' }
/** 目標的短詞；圖示在巢穴那邊配 */
export const goalText = (t: Trip, g: GoalId) => (g === 'done' ? TYPE[t.type].verb : g === 'fast' ? `${Math.floor(t.par / 60)}:${String(t.par % 60).padStart(2, '0')}` : GOAL[g])
/** mulberry32 */
export const rng = (a: number) => () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
export const hash = (s: string) => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h >>> 0 }
const shuffle = <T,>(a: readonly T[], r: () => number) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [b[i], b[j]] = [b[j], b[i]] } return b }
// —— 日期一律用手機當地時間
export const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
export const dayNo = (key: string) => { const [y, m, d] = key.split('-').map(Number); return Math.round(Date.UTC(y, m - 1, d) / 864e5) }
export const keyOf = (n: number) => { const d = new Date(n * 864e5); return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}-${String(d.getUTCDate()).padStart(2, '0')}` }
export const nice = (key: string) => { const [, m, d] = key.split('-').map(Number); return `${m}/${d}` }
const ALL: TripType[] = ['hare', 'elk', 'patrol', 'musk', 'gorge']
/** 五天一輪、每輪洗牌：相鄰兩天絕不重複 */
function typeOf(n: number): TripType { const B = Math.floor(n / 5), bag = (b: number) => shuffle(ALL, rng(hash('bag' + b))), a = bag(B), p = bag(B - 1); if (a[0] === p[4]) [a[0], a[1]] = [a[1], a[0]]; return a[((n % 5) + 5) % 5] }
/** 還沒解鎖高地與峽谷的人，那兩天改走別的 */
export function daily(key: string, open: readonly TripType[] = ALL): Trip { const n = dayNo(key); let t = typeOf(n); if (!open.includes(t)) { const alt = open.filter((q) => q !== typeOf(n - 1) && q !== typeOf(n + 1)); t = (alt.length ? alt : open)[hash(key) % (alt.length || open.length)] } return make(key, t, hash('day' + key)) }
/** 自選出獵：天候與條件每次重抽 */
export const wild = (type: TripType, seed: number) => make('free-' + type, type, seed)
export function make(key: string, type: TripType, seed: number): Trip {
  const r = rng(seed), T = TYPE[type], region = T.where[Math.floor(r() * T.where.length)], sky = shuffle(['morning', 'noon', 'dusk', 'dawn', 'night'], r)[0]; const pool: Mod[] = (['deep', 'gale', 'cold', 'duo', 'fog'] as Mod[]).filter((m) => !(type === 'gorge' && (m === 'fog' || m === 'duo')) && !(type === 'elk' && m === 'fog') && !(type === 'musk' && m === 'deep')); const mods: Mod[] = []; if (sky === 'night') mods.push('moon'); if (r() < .72) mods.push(shuffle(pool, r)[0]); const rest = shuffle(T.goals.filter((g) => !(g === 'warm' && !mods.some((m) => m === 'gale' || m === 'cold') && r() < .6)), r).slice(0, 2)
  return { key, type, region, sky: mods.includes('fog') ? 'fog' : sky, mods, goals: ['done', ...rest], par: T.par, seed, hard: false }
}
/** 「長夜」挑戰：再加一個條件、時間更緊，分數一倍半 */
export function harder(t: Trip): Trip { const pool = (['cold', 'gale', 'deep', 'duo'] as Mod[]).filter((m) => !t.mods.includes(m) && !(t.type === 'gorge' && m === 'duo') && !(t.type === 'musk' && m === 'deep')); return { ...t, hard: true, par: Math.round(t.par * .8 / 10) * 10, mods: [...t.mods, pool[t.seed % pool.length]] } }
export type Stat = { t: number; hurt: number; mate: number; howl: number; miss: number; cold: number; nice: number; extra?: number }
export const stat0 = (): Stat => ({ t: 0, hurt: 0, mate: 0, howl: 0, miss: 0, cold: 1, nice: 0 })
export const met = (t: Trip, s: Stat, g: GoalId) => (g === 'done' ? true : g === 'noHurt' ? s.hurt === 0 : g === 'warm' ? s.cold >= .5 : g === 'quiet' ? s.howl === 0 : g === 'fast' ? s.t <= t.par : g === 'clean' ? s.miss <= 2 : s.mate === 0)
export function score(t: Trip, s: Stat) { const stars = t.goals.map((g) => met(t, s, g)); const base = 500, paws = stars.filter(Boolean).length * 150, time = Math.max(0, Math.round((t.par * 1.5 - s.t) * 1.2)), style = s.nice * 60, safe = Math.max(0, 120 - s.hurt * 60 - s.miss * 15); const sum = Math.round((base + paws + time + style + safe) * (t.hard ? 1.5 : 1) / 5) * 5; return { stars, bits: stars.reduce((b, v, i) => b | (v ? 1 << i : 0), 0), sum } }
