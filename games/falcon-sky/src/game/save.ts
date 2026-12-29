import { planFor } from './daily'
import { MISSIONS } from './missions'
import type { SeasonK } from '../world/atmos'

/** 還開著的舊版分頁會一直把舊進度寫回 LEGACY，所以新版換一個位置；LAB 是測試入口用的，永遠不碰玩家的進度 */
export const KEY = 'falcon-sky-2', LEGACY = 'falcon-sky-1', LAB = 'falcon-sky-lab'
export interface Save {
  v: number; mission: number; stage: number; best: number; prey: number; dist: number; done: boolean; invert: boolean; quality: number; /** 省電：30 格、低解析度 */ eco: boolean; music: number; sfx: number; /** 暫停頁那條總音量 */ vol: number; tips: number
  pts: number; days: number; today: { k: string; bits: number; best: number; n: number; p?: number; /** 今天第一次打開時，主線走到哪裡 */ m?: number }; /** 前幾天的完整紀錄：日期調回去時，題目和星星要對得上 */ dates?: Record<string, Save['today']>; hist: Record<string, number>; stars: number[]; fam: { n: number; y: number }[]; fe: number; cnt: Record<string, number>; trait: number; top: number
  /** 支線獨立於主線，日期或題目改變時不沿用。 */
  flights?: Partial<Record<'north' | 'south' | 'daily', { key: string; at: NonNullable<Save['at']> }>>
  /** 主線這一章做到第幾步（共幾步、已經飛了幾秒） */ at?: { i: number; s: number; n: number; t: number; v?: number; delivery?: number; fed?: boolean | null; st?: Record<string, number> }
}
export const freshSave = (): Save => ({ v: 2, mission: 0, stage: 0, best: 0, prey: 0, dist: 0, done: false, invert: false, quality: -1, eco: false, music: .7, sfx: 1, vol: 1, tips: 0, pts: 0, days: 0, today: { k: '', bits: 0, best: 0, n: 0 }, hist: {}, stars: [], fam: [], fe: 0, cnt: {}, trait: 0, top: 0 })
// ---------- 學會的動作：第一次出現時，一定等玩家自己做過 ----------
export type Move = 'steer' | 'tuck' | 'pull' | 'circle' | 'brake' | 'sprint' | 'drop' | 'ring' | 'fling' | 'herd' | 'aim' | 'repel' | 'split' | 'pass' | 'bank'
/** 每個動作第一次出現在哪一章（從 0 算）；走過那一章的人都算會了，舊存檔不用重學。煞車在第一章最後就教，但以前沒教過，舊存檔到燈塔那一章還會再教一次 */
const FIRST: Record<Move, number> = { steer: 0, tuck: 0, pull: 0, circle: 0, brake: 8, sprint: 4, drop: 7, ring: 8, fling: 8, herd: 9, aim: 1, repel: 3, split: 7, pass: 6, bank: 13 }
export const knows = (s: Save, k: Move) => (s.cnt['m_' + k] ?? Number(s.mission > FIRST[k])) > 0
// 無法辨識的主槽保留原文，不能把容錯讀出的新遊戲存回去。
export function usableSlot(raw: string | null) {
  if (raw === null) return true
  try {
    const s = JSON.parse(raw)
    return Number.isInteger(s?.mission) && s.mission >= 0 && s.mission <= MISSIONS.length &&
      (s.v === undefined || s.v === 1 || s.v === 2)
  } catch { return false }
}
/** 讀檔；第一階段的舊檔沒有 v，補上新欄位並把已完成的章節換成星等與家族 */
export function parseSave(raw: string | null, legacy = false): Save {
  const f = freshSave(); let o: any; try { o = JSON.parse(raw ?? '{}') } catch { return f }
  if (!o || typeof o !== 'object') return f
  const s: Save = { ...f, ...o, today: { ...f.today, ...o.today }, hist: { ...o.hist }, cnt: { ...o.cnt }, stars: Array.isArray(o.stars) ? o.stars : [], fam: Array.isArray(o.fam) ? o.fam : [], v: 2 }
  for (const k of ['mission', 'stage', 'best', 'prey', 'dist', 'pts', 'days', 'fe', 'trait', 'top', 'tips', 'vol'] as const) if (!Number.isFinite(s[k])) s[k] = f[k]
  if (!Number.isInteger(s.mission) || s.mission < 0 || s.mission > MISSIONS.length) s.mission = 0
  if (![0,1,2,-1].includes(s.quality)) s.quality = f.quality
  if (![0,1,2].includes(s.trait)) s.trait = 0
  for (const k of ['vol','sfx','music'] as const) if (!Number.isFinite(s[k]) || s[k] < 0 || s[k] > 1) s[k] = f[k]
  if (s.cnt.south !== undefined && s.cnt.south !== 1) s.cnt.south = 0
  if (!s.flights || typeof s.flights !== 'object' || Array.isArray(s.flights)) delete s.flights
  s.fam = s.fam.filter(a => Number.isInteger(a?.n) && a.n >= 0)
  for (const k of ['bits','n','best'] as const) if (!Number.isFinite(s.today[k])) s.today[k] = 0
  if (typeof s.today.k !== 'string') s.today.k = ''
  if (!Number.isFinite(s.today.p)) delete s.today.p
  if (!Number.isFinite(s.today.m)) delete s.today.m
  s.dates = Object.fromEntries(Object.entries(o.dates ?? {}).filter((e: any) => e[1] && Number.isFinite(e[1].bits) && Number.isFinite(e[1].n)).map((e: any) => [e[0], { ...f.today, ...e[1], k: e[0] }]))
  // -1 捕獲時已計數。-2 缺 fed 的兩版無法區分，保留未知，續玩時不重發。
  const a = o.at
  s.at = a && [a.i, a.s, a.n, a.t].every(Number.isFinite) && a.i === s.mission && Number.isInteger(a.s) &&
    (a.s > 0 || (a.i === 13 || MISSIONS[a.i]?.sea || MISSIONS[a.i]?.catchRun) && a.s === 0) && a.s < a.n ? {
      i: a.i, s: a.s, n: a.n, t: a.t, v: Number.isFinite(a.v) ? a.v : 0, delivery: a.delivery ? 1 : undefined,
      fed: typeof a.fed === 'boolean' ? a.fed : MISSIONS[a.i]?.steps[a.s]?.carry ? (legacy ? true : null) : undefined,
      st: Object.fromEntries(Object.entries(a.st ?? {}).filter(e => Number.isFinite(e[1]))) as Record<string, number>
    } : undefined
  if (raw && !o.v && s.mission > 0) {
    for (let i = 0; i < Math.min(s.mission, 4); i++) s.stars[i] = 1
    if (s.prey) s.cnt.pigeon = s.prey; if (s.done) { s.mission = Math.max(s.mission, 4); s.stage = Math.max(s.stage, 4); s.fam = [0, 1, 2].map(n => ({ n, y: 0 })); s.cnt.eagle = 3 }
    s.pts = Math.min(s.mission, 4) * 2
  }
  return s
}

// 同一天的兩種獵物輪替共用獎勵，比對初次出題的組合、挑戰順序和門檻。
function samePlan(x: Save['today'], y: Save['today']) {
  if (x.k !== y.k || !Number.isFinite(x.p) || !Number.isFinite(y.p)) return false
  if (x.p === y.p && x.m === y.m) return true
  const date = new Date(x.k + 'T12:00:00')
  if (!Number.isFinite(date.getTime())) return false
  const a = planFor(date, x.p!, 0, x.m), b = planFor(date, y.p!, 0, y.m)
  return a.a === b.a && a.b === b.b && a.goals.every((g,i) => g.id === b.goals[i].id && g.v === b.goals[i].v)
}

/** 新槽有效後以它為準。舊分頁的點數或章節不能覆蓋新版檢查點、教學及每日紀錄。 */
export function pickSave(now: string | null, old: string | null) {
  if (!old || !usableSlot(old)) return now
  const b = parseSave(old, true)
  try { if (!now || !Number.isFinite(JSON.parse(now)?.mission)) return JSON.stringify(b) } catch { return JSON.stringify(b) }
  const a = parseSave(now)
  if (!Number.isInteger(b.mission) || b.mission < 0 || b.mission > MISSIONS.length) return now
  const steps = MISSIONS[b.mission]?.steps
  const at = b.at && steps?.length === b.at.n && steps[b.at.s] ? b.at : undefined
  const advance = !a.at && (b.mission > a.mission || b.mission === a.mission && !!at)
  if (!advance && !b.today.k && !Object.keys(b.hist).length && !Object.keys(b.dates!).length) return now
  // 各自扣掉另一邊已有的獎勵，再比較兩份完整進度，不重加共同的底分。
  const extra = (x: number, y: number) => {
    const bits = x & ~y
    return Number(!!x && !y) + (bits & 1) + (bits >> 1 & 1) + (bits >> 2 & 1)
  }
  let fromA = 0, fromB = 0
  for (let i = 0; i < MISSIONS.length; i++) {
    fromA += extra(a.stars[i], b.stars[i]); fromB += extra(b.stars[i], a.stars[i])
  }
  const days = (s: Save) => ({ ...s.dates, ...(s.today.k ? { [s.today.k]: s.today } : {}) })
  const ad = days(a), bd = days(b)
  let countA = 0, countB = 0, daysB = 0, dailyA = 0, dailyB = 0
  for (const k of new Set([...Object.keys(a.hist), ...Object.keys(b.hist), ...Object.keys(ad), ...Object.keys(bd)])) {
    const x = ad[k], y = bd[k], ax = a.hist[k] | x?.bits, by = b.hist[k] | y?.bits
    if (x && y && samePlan(x, y)) {
      x.bits |= y.bits; x.best = Math.max(x.best, y.best); x.n = Math.max(x.n, y.n)
    } else if (!x && y) (a.dates ??= {})[k] = y
    // 題目不同時只合併領獎遮罩，不把別題的星星畫在本題上。
    if (ax || by) a.hist[k] = ax | by
    dailyA += extra(ax, by); dailyB += extra(by, ax)
    if (ax) countA++
    if (by) countB++
    if (by && !ax) daysB++
  }
  // 日期只存六十天，不能從缺少的日期推斷另一份一定沒有領過。
  const complete = countA === a.days && countB === b.days
  if (complete) {
    a.days += daysB; fromA += dailyA; fromB += dailyB
  }
  for (const records of [a.dates!, a.hist]) {
    const keys = Object.keys(records).sort()
    while (keys.length > 60) delete records[keys.shift()!]
  }
  // 進行中的新版檢查點優先。僅接回可核對的每日獎勵，不採用舊頁的主線或總分。
  if (!advance) { if (complete && dailyB) grow(a, dailyB); return JSON.stringify(a) }
  for (const k of ['mission', 'stage', 'prey', 'best', 'dist', 'top', 'days'] as const) a[k] = Math.max(a[k], b[k])
  if (at) a.at = at // 舊版可能存到兩個檢查點中間，由 Sim.resume 回退並校正時間。
  a.done ||= b.done; a.fe |= b.fe
  if (b.fam.length > a.fam.length) a.fam.push(...b.fam.slice(a.fam.length))
  const total = Math.max(a.pts + fromB, b.pts + fromA)
  a.pts = Math.max(a.pts, b.pts); grow(a, total - a.pts)
  b.stars.forEach((bits, i) => { a.stars[i] |= bits })
  for (const [k, v] of Object.entries(b.cnt)) {
    if (k === 'south' || !Number.isFinite(v)) continue
    if (k.startsWith('m_')) a.cnt[k] ??= v
    else a.cnt[k] = Math.max(a.cnt[k] ?? 0, v)
  }
  return JSON.stringify(a)
}
/** 換到某一天的紀錄：手上這一天收起來；那天玩過就原封不動拿出來。只剩星星、不知道當時題目的，只留「飛過了」 */
export function dayOf(s: Save, k: string) {
  if (s.today.k === k) return s.today; const D = s.dates ??= {}; if (s.today.k) D[s.today.k] = { ...s.today }
  s.today = D[k] ?? { k, bits: s.hist[k] ? 1 : 0, best: 0, n: 0, p: s.pts, m: s.mission }; delete D[k]
  const ks = Object.keys(D).sort(); while (ks.length > 60) delete D[ks.shift()!]; return s.today
}

// ---------- 一年：飛得越多，季節往前走，巢裡的孩子也跟著長大 ----------
export const YEAR = 28, NAMES = ['岩角', '海霧', '長風', '赤楊', '早潮', '星礁', '白浪', '松影', '遠汀', '初雪', '流雲', '石南', '晚霞', '細雨', '北岬', '銀波', '青嵐', '野莓', '孤帆', '月灣', '雷聲', '雲杉', '飛沫', '朝露']
/** look：0 蛋 1 絨毛 2 大一點的雛鳥 3 長羽的幼鳥 4 空巢 */
const LIFE: { at: number; s: SeasonK; look: number; name: string; now: string; next: string }[] = [
  { at: 0, s: 'spring', look: 0, name: '春・抱卵', now: '三顆蛋，靜靜地等著', next: '雛鳥破殼' },
  { at: 3, s: 'spring', look: 1, name: '春・絨毛', now: '雛鳥睜開眼睛了', next: '長大一圈' },
  { at: 7, s: 'summer', look: 2, name: '夏・長羽', now: '絨毛底下冒出了羽管', next: '站上崖邊' },
  { at: 10, s: 'summer', look: 3, name: '夏・練翅', now: '幼鳥在崖邊拍著翅膀', next: '第一次離巢' },
  { at: 14, s: 'autumn', look: 4, name: '秋・學飛', now: '孩子們離巢了，跟著你學打獵', next: '各自遠行' },
  { at: 21, s: 'winter', look: 4, name: '冬・相守', now: '孩子們飛遠了，崖上剩下你和伴侶', next: '新的春天' },
]
export const SEASON_NAME: Record<SeasonK, string> = { spring: '春', summer: '夏', autumn: '秋', winter: '冬' }
export function life(pts: number) {
  const y = Math.floor(pts / YEAR), d = pts - y * YEAR; let i = LIFE.length - 1; while (LIFE[i].at > d) i--
  const L = LIFE[i], end = LIFE[i + 1]?.at ?? YEAR; return { ...L, i, year: y + 1, left: end - d, k: (d - L.at) / (end - L.at), from: L.at / YEAR, all: d / YEAR }
}
export type Life = ReturnType<typeof life>
/** 加成長點數；跨過「離巢」時把孩子記進家族 */
export function grow(s: Save, n: number) {
  const a = life(s.pts), out: string[] = []; for (let k = 0; k < n; k++) { s.pts++; const l = life(s.pts), p = life(s.pts - 1); if (l.i !== p.i || l.year !== p.year) { out.push(l.i === 0 ? `第 ${l.year} 年的春天` : l.now); if (l.i === 4) for (let q = 0; q < 3; q++) s.fam.push({ n: s.fam.length % NAMES.length, y: l.year }) } }
  return { from: a, to: life(s.pts), news: out }
}

// ---------- 羽毛收藏：每一根都是真的那種鳥的羽毛 ----------
export interface Feather { name: string; how: string; icon: string; kind: 'pigeon' | 'duck' | 'snipe' | 'starling' | 'eagle' | 'gull' | 'crow' | 'falcon' | 'juvenile'; cell: number; have: (s: Save) => [number, number] }
const c = (k: string, n: number) => (s: Save): [number, number] => [Math.min(s.cnt[k] ?? 0, n), n]
export const FEATHERS: Feather[] = [
  { name: '野鴿的次級飛羽', how: '帶回鴿子×3', icon: 'flock', kind: 'pigeon', cell: 2, have: c('pigeon', 3) },
  { name: '綠頭鴨的翼鏡', how: '帶回綠頭鴨×2', icon: 'flock', kind: 'duck', cell: 2, have: c('duck', 2) },
  { name: '田鷸的尾羽', how: '帶回田鷸×2', icon: 'flock', kind: 'snipe', cell: 4, have: c('snipe', 2) },
  { name: '林鴿的初級飛羽', how: '樹冠追鴿×2', icon: 'tree', kind: 'pigeon', cell: 0, have: c('runner', 2) },
  { name: '椋鳥的星點羽', how: '帶回椋鳥×1', icon: 'swarm', kind: 'starling', cell: 4, have: c('starling', 1) },
  { name: '金鵰的初級飛羽', how: '擊中金鵰×3', icon: 'eagle', kind: 'eagle', cell: 0, have: c('eagle', 3) },
  { name: '海鷗的初級飛羽', how: '貼水飛行×5', icon: 'wave', kind: 'gull', cell: 0, have: c('skim', 5) },
  { name: '烏鴉的次級飛羽', how: '甩開烏鴉×2', icon: 'crow', kind: 'crow', cell: 2, have: c('crows', 2) },
  { name: '伴侶的尾羽', how: '空中接食×2', icon: 'mate', kind: 'falcon', cell: 4, have: c('pass', 2) },
  { name: '幼鳥的第一根羽', how: '教幼鳥接食×2', icon: 'family', kind: 'juvenile', cell: 0, have: c('teach', 2) },
  { name: '自己的初級飛羽', how: '俯衝時速320', icon: 'tuck', kind: 'falcon', cell: 0, have: s => [Math.min(Math.round(s.best), 320), 320] },
  { name: '四季的次級飛羽', how: '飛滿一年', icon: 'day', kind: 'falcon', cell: 2, have: s => [Math.min(s.pts, YEAR), YEAR] },
  { name: '鵟鷹的初級飛羽', how: '隨鷹盤升×3', icon: 'kettle', kind: 'eagle', cell: 1, have: c('kettle', 3) },
  { name: '濱鷸的飛羽', how: '趕水鳥×6', icon: 'reed', kind: 'snipe', cell: 1, have: c('flush', 6) },
  { name: '城裡鴿子的飛羽', how: '樓間追鴿×2', icon: 'city', kind: 'pigeon', cell: 3, have: c('city', 2) },
  { name: '候鳥留下的羽毛', how: '帶離光柱×1', icon: 'light', kind: 'starling', cell: 1, have: c('beam', 1) },
  { name: '海蝕門的銀羽', how: '準時穿縫×12', icon: 'wave', kind: 'gull', cell: 2, have: c('edge', 12) },
  { name: '落日的金羽', how: '準時穿縫×30', icon: 'quill', kind: 'falcon', cell: 3, have: c('edge', 30) },
  { name: '接力的斑羽', how: '準時翻身×4', icon: 'mate', kind: 'juvenile', cell: 3, have: c('talon', 4) },
  { name: '飛瀑的霜羽', how: '準時翻身×18', icon: 'prey', kind: 'falcon', cell: 1, have: c('talon', 18) },
]
/** 檢查有沒有新收集到的羽毛，回傳新的那幾根 */
export function collect(s: Save) { const out: Feather[] = []; FEATHERS.forEach((f, i) => { if (s.fe >> i & 1) return; const [a, b] = f.have(s); if (a >= b) { s.fe |= 1 << i; out.push(f) } }); return out }
export const nextFeather = (s: Save) => FEATHERS.map((f, i) => ({ f, i, h: f.have(s) })).filter(x => !(s.fe >> x.i & 1)).sort((a, b) => b.h[0] / b.h[1] - a.h[0] / a.h[1])[0] ?? null

export const TRAITS = [
  { name: '長翼', sub: '滑翔省力，轉彎稍慢', icon: 'wLong', up: 'wing', dn: 'steer', mod: { drag: .80, dive: .98, turn: .92, tire: .78 } },
  { name: '尖翼', sub: '俯衝更快，拍翅較累', icon: 'wSharp', up: 'tuck', dn: 'wing', mod: { drag: 1, dive: 1.16, turn: 1, tire: 1.12 } },
  { name: '闊尾', sub: '轉彎靈活，俯衝稍慢', icon: 'wBroad', up: 'steer', dn: 'tuck', mod: { drag: 1.04, dive: .93, turn: 1.24, tire: 1 } },
]
