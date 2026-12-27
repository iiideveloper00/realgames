// 自動存檔（localStorage）。欄位只增不改，舊檔缺的補預設；第 1 版的進度原樣帶上來。
import { measuring, qs } from '../qa.ts'
import { draw } from './meta.ts'
import { oldKind } from '../daily.ts'
export interface Best { stars: number; time: number; saved: number }
export interface DayRec { stars: number; time: number; saved: number; bonus?: boolean; /** 那天是哪種現場（換過輪替表，舊的沒記） */ kind?: string }
export interface Save {
  v: number; up: { air: number; gear: number; pump: number; /** 絞盤 */ tow: number }; pts: number; best: Record<string, Best>; facts: string[]; runs: number; saved: number; pets: number; seen: Record<string, number>
  set: { music: number; sfx: number; voice: number; sens: number; tier: number; /** 省電：30 格＋低解析度 */ eco: number }
  /** 各關累計發放額，兩頁同時過不同關時只補尚未計入的差額。 */
  awards?: Record<string, { xp: number; pts: number }>
  /** 同一分頁的第 n 趟包含前 n-1 趟，只保留最新總計。 */
  trips?: Record<string, { n: number; xp: number; pts: number; saved: number; pets: number; calls: number }>
  /** 首通額外經驗、基本點數與星數。每日按日期和現場分開。 */
  prizes?: Record<string, { xp: number; pts: number; stars: number; bonus: boolean; legacy?: boolean }>
  /** 第 2 版 */
  xp: number; cards: number[]; days: Record<string, DayRec>; chal: Record<string, string[]>; drive: { runs: number; clean: number; early: number }; ladder: { runs: number; best: number; saved: number }; /** 臨時出勤：下一件的編號、完成幾件 */ call: { no: number; done: number }; /** 消防車塗裝 */ truck: number; /** 車庫裡展示的車 */ veh: number; /** 兜風最快幾秒 */ joy: Record<string, number>; /** 上次救到誰、哪一關：首頁的小圖 */ last: { who: string[]; pic: string }; /** 救過的人和動物：會來消防隊門口 */ met: string[]
}
export const KEY = 'fire-rescue'
/** 同一份再存一次。更新前就開著的舊分頁只認得上面那個，整份寫回來也蓋不到這一份 */ export const KEEP = KEY + '.keep'
export const fresh = (): Save => ({ v: 2, up: { air: 0, gear: 0, pump: 0, tow: 0 }, pts: 0, best: {}, facts: [], runs: 0, saved: 0, pets: 0, seen: {}, set: { music: 0.6, sfx: 0.9, voice: 1, sens: 1, tier: -1, eco: 0 }, xp: 0, cards: [], days: {}, chal: {}, drive: { runs: 0, clean: 0, early: 0 }, ladder: { runs: 0, best: 0, saved: 0 }, call: { no: 0, done: 0 }, truck: 0, veh: 0, joy: {}, last: { who: [], pic: '' }, met: [] })
const num = (v: unknown, d: number) => (typeof v === 'number' && Number.isFinite(v) ? v : d)
export function migrate(o: unknown): Save {
  const f = fresh(); if (!o || typeof o !== 'object') return f; const s = o as Partial<Save>, r: Save = { ...f, ...s, v: f.v, up: { ...f.up, ...s.up }, set: { ...f.set, ...s.set }, best: { ...s.best }, seen: { ...s.seen }, facts: [...(s.facts ?? [])], cards: [...(s.cards ?? [])], days: { ...s.days }, chal: { ...s.chal }, drive: { ...f.drive, ...s.drive }, ladder: { ...f.ladder, ...s.ladder }, call: { ...f.call, ...s.call }, joy: { ...s.joy }, last: { who: Array.isArray(s.last?.who) ? s.last.who.filter((w) => typeof w === 'string').slice(0, 3) : [], pic: typeof s.last?.pic === 'string' ? s.last.pic : '' }, met: Array.isArray(s.met) ? [...new Set(s.met.filter((w) => typeof w === 'string'))].slice(0, 24) : [] }; r.veh = Math.max(0, Math.min(2, num(r.veh, 0) | 0)); r.call.no = Math.max(0, num(r.call.no, 0) | 0)
  for (const k of ['air', 'gear', 'pump', 'tow'] as const) r.up[k] = Math.max(0, Math.min(3, num(r.up[k], 0) | 0)); r.pts = Math.max(0, num(r.pts, 0)); r.runs = num(r.runs, 0); r.saved = num(r.saved, 0); r.pets = num(r.pets, 0)
  if (s.awards) {
    r.awards = {}
    for (const [key, a] of Object.entries(s.awards)) {
      if (Object.hasOwn(Object.prototype, key) || !a) continue
      r.awards[key] = { xp: Math.max(0, num(a.xp, 0)), pts: Math.max(0, num(a.pts, 0)) }
    }
  }
  for (const field of ['trips', 'prizes'] as const) {
    const entries = s[field]
    if (!entries) continue
    const clean = Object.entries(entries).filter(([k, v]) => !Object.hasOwn(Object.prototype, k) && v && typeof v === 'object' &&
      (field === 'trips' ? ['n','xp','pts','saved','pets','calls'] : ['xp','pts','stars'])
        .every(f => Number.isSafeInteger(Reflect.get(v,f)) && Reflect.get(v,f) >= 0))
    Object.assign(r, { [field]: Object.fromEntries(clean) })
  }
  // 第 1 版沒有經驗值與手冊：依既有戰績補發
  if (!(s.v && s.v >= 2)) { r.xp = r.saved * 10 + r.pets * 5 + Object.values(r.best).reduce((a, b) => a + (b.stars ?? 0) * 4, 0); r.cards = ['kitchen', 'apartment', 'warehouse'].flatMap((k, i) => (r.facts.includes(k) || r.best[k] ? [i] : [])) }
  r.xp = num(r.xp, 0); r.truck = Math.max(0, num(r.truck, 0) | 0)
  // 每日紀錄只留最近 60 天；沒記是哪種現場的，照那一版的輪替表補上
  for (const k in r.days) { const d = r.days[k]; if (!d || typeof d !== 'object') delete r.days[k]; else if (!d.kind) r.days[k] = { ...d, kind: oldKind(k) } } const ks = Object.keys(r.days).sort(); for (const k of ks.slice(0, Math.max(0, ks.length - 60))) delete r.days[k]
  return r }
/** 上次讀到（或寫進去）的樣子：再寫之前比一下，被別的分頁改過就先合起來 */ const base = new WeakMap<Save, string | null>()
function combined(raw: string | null, backup: string | null) {
  const read = (t: string | null) => { try { const o = JSON.parse(t ?? 'null'); return o && typeof o === 'object' ? migrate(o) : null } catch { return null } }
  const a = read(raw), b = raw === backup ? null : read(backup)
  return a && b ? merge(b, a) : a ?? b
}
export function load(): Save {
  if (qs.has('fresh')) return fresh()
  const get = (k: string) => { try { return localStorage.getItem(k) } catch { return null } }
  const raw = get(KEY), s = combined(raw, get(KEEP)) ?? fresh(); base.set(s, raw); return s
}
/** 存不進去（隱私模式、空間滿了）：照樣能玩，首頁說一聲 */ export const bad = { save: false }
export function store(s: Save) {
  if (measuring) return
  try {
    const cur = localStorage.getItem(KEY), backup = localStorage.getItem(KEEP)
    // 舊版蓋回主檔時，另一頁可能還沒收到通知。先救回備份才寫兩份。
    if (cur !== base.get(s) || backup !== cur) {
      const b = combined(cur, backup)
      if (b) {
        const m = merge(s, b)
        Object.assign(m, { set: s.set, truck: s.truck, veh: s.veh, last: s.last })
        absorb(s, m)
      }
    }
    const raw = JSON.stringify(s); localStorage.setItem(KEY, raw); base.set(s, raw); bad.save = false
    try { localStorage.setItem(KEEP, raw) } catch { /* 空間只夠一份 */ }
  } catch { bad.save = true }
}
function priorScore(s: Save, id: string): DayRec | undefined {
  const [,date,kind] = id.split('/')
  return date ? (s.days[date]?.kind === kind ? s.days[date] : undefined) : s.best[id]
}
/** 兩個分頁各玩各的：合起來，誰都不會蓋掉誰。經驗多的那份當底（一樣多就用剛存的），星數、救過的人這些取聯集 */
export function merge(mine: Save, their: Save): Save {
  /* 同一天、兩種現場（兩版的輪替表不同）：不能把這邊的星數掛到那邊的題目上，留星多的那一份 */
  let [hi, lo] = their.xp >= mine.xp ? [their, mine] : [mine, their]
  // 舊分頁沒有流水號。共同首通時先用舊帳當底，再逐筆補有流水號的出勤。
  // 只接一次，之後舊分頁再送來同一份時，不可重算或用它覆蓋後續購買。
  if (hi.trips && !lo.trips && Object.entries(hi.prizes ?? {}).some(([id,p]) =>
    p.xp && !p.legacy && priorScore(lo,id))) {
    const recorded = Object.values(hi.trips).reduce((sum,t) => sum+t.xp,0)
      + Object.values(hi.prizes ?? {}).reduce((sum,p) => sum+p.xp,0)
    if (lo.xp > hi.xp - recorded) [hi,lo] = [lo,hi]
  }
  const r = structuredClone(hi), un = <T>(a: T[], b: T[]) => [...new Set([...a, ...b])], rec = (a: Record<string, DayRec>, b: Record<string, DayRec>) => { for (const k in b) { const p = a[k], q = b[k]; if (!p || (p.kind && q.kind && p.kind !== q.kind)) { if (!p || q.stars > p.stars) a[k] = { ...q }; continue } p.stars = Math.max(p.stars, q.stars); p.time = Math.min(p.time, q.time); p.saved = Math.max(p.saved, q.saved); if (q.bonus) p.bonus = true; if (q.kind && !p.kind) p.kind = q.kind } }
  // 兩邊都有舊帳才能算出舊版的差額。
  if (r.awards && lo.awards) for (const [k, q] of Object.entries(lo.awards)) {
    const p = (r.awards ??= {})[k] ??= { xp: 0, pts: 0 }
    for (const field of ['xp', 'pts'] as const) {
      if (q[field] > p[field]) { r[field] += q[field] - p[field]; p[field] = q[field] }
    }
  }
  let extra = 0
  for (const [id, q] of Object.entries(lo.trips ?? {})) {
    const p = (r.trips ??= {})[id]
    if (p && p.n >= q.n) continue
    for (const k of ['xp','pts','saved','pets'] as const) r[k] += q[k] - (p?.[k] ?? 0)
    r.call.done += q.calls - (p?.calls ?? 0)
    extra += q.n - (p?.n ?? 0)
    r.trips[id] = { ...q }
  }
  for (const [id, q] of Object.entries(lo.prizes ?? {})) {
    const p = (r.prizes ??= {})[id], old = priorScore(r,id)
    const stars = p?.stars ?? old?.stars ?? 0, bonus = p?.bonus ?? old?.bonus ?? false
    // 同時首通按低星先過、高星再補星。舊版已有成績時，每多一星只多一半的經驗。
    const premium = p?.xp ?? (old && q.xp ? Math.max(0, q.xp + 2 * (stars - q.stars)) : 0)
    const xp = p || old ? Math.min(premium, q.xp || premium) : q.xp
    r.xp += xp - premium
    r.pts += (p || old ? 0 : q.pts) + Math.max(0, q.stars - stars) + Number(q.bonus && !bonus)
    r.prizes[id] = { xp, pts:p?.pts ?? q.pts, stars:Math.max(stars,q.stars), bonus:bonus || q.bonus }
    if (p?.legacy || q.legacy || (!p && old && q.xp)) r.prizes[id].legacy = true
  }
  for (const [id, list] of Object.entries(lo.chal)) for (const k of list)
    if (!r.chal[id]?.includes(k) && lo.prizes?.[id]) r.pts++
  const target = r.cards.length + extra
  rec(r.best, lo.best); rec(r.days, lo.days); r.cards = un(r.cards, lo.cards); r.facts = un(r.facts, lo.facts); r.met = un(r.met, lo.met).slice(0, 24); for (const k in lo.chal) r.chal[k] = un(r.chal[k] ?? [], lo.chal[k]); for (const k in lo.seen) r.seen[k] = Math.max(r.seen[k] ?? 0, lo.seen[k]); for (const k in lo.joy) r.joy[k] = Math.min(r.joy[k] ?? 1e9, lo.joy[k])
  while (r.cards.length < target) {
    const card = draw(r, '')
    if (!card.fresh) break
    r.cards.push(card.i)
  }
  for (const k of ['runs', 'saved', 'pets'] as const) r[k] = Math.max(r[k], lo[k]); for (const k of ['no', 'done'] as const) r.call[k] = Math.max(r.call[k], lo.call[k]); for (const k of ['runs', 'clean', 'early'] as const) r.drive[k] = Math.max(r.drive[k], lo.drive[k]); for (const k of ['runs', 'saved'] as const) r.ladder[k] = Math.max(r.ladder[k], lo.ladder[k]); if (lo.ladder.best) r.ladder.best = Math.min(r.ladder.best || 1e9, lo.ladder.best)
  /* 買過的裝備不會不見：另一份還沒買的，把等級補上，點數照價錢扣掉 */ for (const k of ['air', 'gear', 'pump', 'tow'] as const) while (r.up[k] < lo.up[k]) r.pts = Math.max(0, r.pts - cost(r.up[k]++)); return r }
/** 從第 l 級再升一級要幾點 */ export const cost = (l: number) => l + 2
/** 物件不換（到處都拿著同一個），只換內容 */
function absorb(s: Save, m: Partial<Save>) { const A = s as never as Record<string, unknown>, B = m as never as Record<string, unknown>
  for (const k of Object.keys(B)) { const x = A[k], y = B[k]; if (Array.isArray(x) && Array.isArray(y)) x.splice(0, x.length, ...y); else if (x && y && typeof x === 'object' && typeof y === 'object') { for (const j of Object.keys(x)) if (!(j in y)) delete (x as Record<string, unknown>)[j]; Object.assign(x, y) } else A[k] = y } }
/** 別的分頁存了檔（raw）：合進手上這一份 */
export function sync(s: Save, raw: string | null) {
  if (measuring) return
  if (!raw) return
  let backup: string | null = null
  try { backup = localStorage.getItem(KEEP) } catch { /* 仍可用通知裡的主檔 */ }
  if (raw === backup && raw === base.get(s)) return
  const b = combined(raw, backup); if (!b) return
  const m = merge(s, b); absorb(s, m); base.set(s, raw)
  /* 對方那份缺了什麼（例如還開著的舊版分頁整份寫回來）：補回去 */ if (JSON.stringify(m) !== raw) store(s) }
/** 重新看一眼存檔：從背景回來時用 */ export const resync = (s: Save) => { try { sync(s, localStorage.getItem(KEY)) } catch { /* 隱私模式 */ } }
/** 一救到就記住：沒打完就離開，牠還是會在消防隊門口等你 */
export const keep = (s: Save, who: string) => { if (!s.met.includes(who)) { s.met.push(who); store(s) } }
