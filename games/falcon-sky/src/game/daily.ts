import { rng } from '../core/math'
import type { SeasonK } from '../world/atmos'
import { G, Goal, HOMES, Mission, MISSIONS, TASKS, TaskId, raidFail, toNest } from './missions'
import { life } from './save'

const p2 = (n: number) => String(n).padStart(2, '0')
export const dayKey = (d: Date) => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`
/** 用本機日期算出第幾天；跨時區、離線都一樣 */
export const dayNum = (d: Date) => Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5)
// 七個完成日展開一輪羽冠，不必連續。沿用已去重的歷史天數。
export function dayFan(days: number) {
  const n = Math.max(0, Math.floor(days))
  return { feathers: n ? (n - 1) % 7 + 1 : 0, season: Math.floor(Math.max(0, n - 1) / 7) % 4, awards: Math.min(4, Math.floor(n / 7)) }
}
/** 每輪把清單洗一次牌再逐日發：一輪內不重複，換輪時也不會連兩天一樣 */
export function deal<T>(L: T[], day: number, salt: number): T {
  const n = L.length, shuf = (b: number) => { const r = rng(b * 7919 + salt), a = L.map((_, i) => i); for (let i = n - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1));[a[i], a[j]] = [a[j], a[i]] } return a }
  const b = Math.floor(day / n), a = shuf(b); if (n > 2 && a[0] === shuf(b - 1)[n - 1]) [a[0], a[1]] = [a[1], a[0]]; return L[a[((day % n) + n) % n]]
}
const SKY: Record<SeasonK, string[]> = { spring: ['day', 'mist', 'warm', 'storm', 'dusk'], summer: ['day', 'warm', 'storm', 'dusk', 'mist'], autumn: ['warm', 'mist', 'dusk', 'storm', 'clear'], winter: ['snow', 'clear', 'dusk', 'mist', 'snow'] }
export const SKY_NAME: Record<string, [string, string]> = { day: ['晴', '晴空下的'], warm: ['午後暖陽', '暖陽裡的'], mist: ['晨霧', '晨霧裡的'], storm: ['暴風雨', '暴風雨中的'], dusk: ['黃昏', '黃昏的'], clear: ['冷而清澈', '冷冽的'], snow: ['細雪', '細雪中的'], night: ['夜', '夜裡的'], glow: ['日出', '日出的'], falls: ['金色飛瀑', '飛瀑前的'], gold: ['金色黃昏', '金色黃昏的'], sail: ['晴', '晴空下的'] }
/** 走過遷徙的那幾章以後，有一半的日子會在南方；其他日子和以前一模一樣 */
const SOUTH: { a: TaskId | null; at: number; sky: string[] }[] = [{ a: 'strait', at: 8, sky: ['clear', 'sail', 'dusk'] }, { a: null, at: 0, sky: [] }, { a: 'marsh', at: 9, sky: ['glow', 'warm', 'dusk', 'clear'] }, { a: null, at: 0, sky: [] }, { a: 'tower', at: 10, sky: ['gold', 'night', 'clear', 'dusk'] }, { a: null, at: 0, sky: [] }]
const WIND: [string, number][] = [['微風', 3.2], ['和風', 5], ['強風', 7.6]]
const ALL: TaskId[] = ['pigeon', 'chase', 'duck', 'pair', 'eagle', 'snipe', 'murmur', 'teach'], EASY: TaskId[] = ['pigeon', 'duck', 'chase', 'snipe']

export interface Plan { key: string; date: Date; a: TaskId | 'edge' | 'talon' | 'beacon' | 'festival'; b: TaskId | 'edge' | 'talon' | 'beacon' | 'festival'; mood: string; wind: [string, number]; season: SeasonK; title: string; goals: Goal[]; mission: Mission }
/** 當天的一局：獵物、天候、風、兩個挑戰條件都由日期決定；季節看家族走到哪裡。again 是當天已經飛過幾次：再飛一次就換另一種獵物 */
export function planFor(date: Date, pts: number, again = 0, story = 0): Plan {
  const day = dayNum(date), r = rng(day * 31 + 5), L = life(pts), n = Math.floor(r() * 100)
  let a = deal(ALL, day, 11); if (a === 'teach' && L.i !== 4 && L.i !== 3) a = 'duck'; if (a === 'murmur' && L.s === 'summer') a = 'snipe'; if (a === 'pair' && L.i < 1) a = 'pigeon'
  const eb = EASY.filter(x => x !== a); let b = eb[Math.floor(r() * eb.length)]; const wind = deal(WIND, day, 23); let mood = deal(SKY[L.s], day, 37); if (a === 'murmur') mood = 'dusk'
  const S = deal(SOUTH, day, 53); if (S.a && story > S.at) { a = S.a; mood = S.sky[Math.floor(rng(day * 17 + 3)() * S.sky.length)] }
  // 舊檔今天的 m 至多 14，原題與星等保持不變。通過霧崖後每六天飛一趟海蝕門。
  if (story >= 15 && day % 6 === 0) {
    const mission = MISSIONS[story >= 16 && day % 12 === 0 ? 15 : 14]
    return { key: dayKey(date), date, a: 'edge', b: 'edge', mood: mission.mood, wind, season: mission.season, title: mission.name, goals: mission.goals, mission }
  }
  if (story >= 17 && day % 6 === 3) {
    const mission = MISSIONS[story >= 18 && day % 12 === 3 ? 17 : 16]
    return { key: dayKey(date), date, a: 'talon', b: 'talon', mood: mission.mood, wind, season: mission.season, title: mission.name, goals: mission.goals, mission }
  }
  if (story >= 19 && day % 6 === 1) {
    const mission = MISSIONS[18]
    return { key:dayKey(date), date, a:'beacon', b:'beacon', mood:mission.mood, wind:['強風', mission.wind!], season:mission.season, title:mission.name, goals:mission.goals, mission }
  }
  if (story >= 20 && day % 6 === 4) {
    const mission = MISSIONS[story >= 21 && day % 12 === 4 ? 20 : 19]
    return {key:dayKey(date), date, a:'festival', b:'festival', mood:mission.mood, wind:[mission.festival===2?'強風':'微風',mission.wind!], season:mission.season, title:mission.name, goals:mission.goals, mission}
  }
  const no = new Set([...TASKS[a].no, ...TASKS[b].no, ...(b === 'chase' ? ['clean'] : [])]), long = Math.max(TASKS[a].par, TASKS[b].par); if (a === 'chase' || b === 'chase') no.add('speed')
  const pool: Goal[] = [G.speed([240, 260, 280][n % 3]), G.first(1), G.clean(2), G.quick(Math.round(long / 60 + .5)), G.save(80), G.low(), G.style([180, 240, 300][n % 3]), G.skim(), G.safe()].filter(g => !no.has(g.id))
  const g1 = deal(pool, day, 41), rest = pool.filter(g => g !== g1), g2 = rest[Math.floor(r() * rest.length)], goals = [g1, g2], crow = r() < .5; if (again % 2) { [a, b] = [b, a]; if (S.a && story > S.at) mood = deal(SKY[L.s], day, 37) } const A = TASKS[a], title = A.place, season: SeasonK = A.south && L.s === 'winter' ? 'autumn' : L.s
  if (mood === 'dusk' && (a === 'snipe' || a === 'chase' || a === 'pigeon')) mood = 'gold'   // 貼著地面和樹林飛：日落後太暗，改成還有陽光的黃昏
  const mission: Mission = A.south ? { name: title, sub: A.what, mood, season, easy: .68, par: A.par, goals, wind: wind[1], place: 1, look: 4, ...A.south, start: s => A.start?.(s, n), steps: A.steps(n) } : {
    name: title, sub: A.what, mood, season: L.s, easy: .68, par: A.par, goals, wind: wind[1], reach: 3300, raid: a === 'eagle',
    start: s => { if (crow || a === 'pigeon') s.crows.place(-640, 330); A.start?.(s, n); if (L.i === 4 && a !== 'teach') s.kids.spawn(2, s.falcon.pos) }, always: a === 'eagle' ? raidFail : undefined,
    steps: [...A.steps(n), toNest(a === 'teach' ? '回到崖上' : a === 'eagle' ? '回巢看看孩子' : '帶獵物回巢', a !== 'teach' && a !== 'eagle')],
  }
  return { key: dayKey(date), date, a, b, mood, wind, season, title, goals, mission }
}
