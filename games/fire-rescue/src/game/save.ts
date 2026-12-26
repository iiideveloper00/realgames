// 自動存檔（localStorage）。欄位只增不改，舊檔缺的補預設；第 1 版的進度原樣帶上來。
export interface Best { stars: number; time: number; saved: number }
export interface DayRec { stars: number; time: number; saved: number; bonus?: boolean }
export interface Save {
  v: number; up: { air: number; gear: number; pump: number }; pts: number; best: Record<string, Best>; facts: string[]; runs: number; saved: number; pets: number; seen: Record<string, number>
  set: { music: number; sfx: number; voice: number; sens: number; tier: number }
  /** 第 2 版 */
  xp: number; cards: number[]; days: Record<string, DayRec>; chal: Record<string, string[]>; drive: { runs: number; clean: number; early: number }; ladder: { runs: number; best: number; saved: number }; /** 臨時出勤：下一件的編號、完成幾件 */ call: { no: number; done: number }; /** 消防車塗裝 */ truck: number; /** 車庫裡展示的車 */ veh: number; /** 兜風最快幾秒 */ joy: Record<string, number>; /** 上次救到誰、哪一關：首頁的小圖 */ last: { who: string[]; pic: string }; /** 救過的人和動物：會來消防隊門口 */ met: string[]
}
const KEY = 'fire-rescue'
export const fresh = (): Save => ({ v: 2, up: { air: 0, gear: 0, pump: 0 }, pts: 0, best: {}, facts: [], runs: 0, saved: 0, pets: 0, seen: {}, set: { music: 0.6, sfx: 0.9, voice: 1, sens: 1, tier: -1 }, xp: 0, cards: [], days: {}, chal: {}, drive: { runs: 0, clean: 0, early: 0 }, ladder: { runs: 0, best: 0, saved: 0 }, call: { no: 0, done: 0 }, truck: 0, veh: 0, joy: {}, last: { who: [], pic: '' }, met: [] })
const num = (v: unknown, d: number) => (typeof v === 'number' && Number.isFinite(v) ? v : d)
export function migrate(o: unknown): Save {
  const f = fresh(); if (!o || typeof o !== 'object') return f; const s = o as Partial<Save>, r: Save = { ...f, ...s, v: f.v, up: { ...f.up, ...s.up }, set: { ...f.set, ...s.set }, best: { ...s.best }, seen: { ...s.seen }, facts: [...(s.facts ?? [])], cards: [...(s.cards ?? [])], days: { ...s.days }, chal: { ...s.chal }, drive: { ...f.drive, ...s.drive }, ladder: { ...f.ladder, ...s.ladder }, call: { ...f.call, ...s.call }, joy: { ...s.joy }, last: { who: Array.isArray(s.last?.who) ? s.last.who.filter((w) => typeof w === 'string').slice(0, 3) : [], pic: typeof s.last?.pic === 'string' ? s.last.pic : '' }, met: Array.isArray(s.met) ? [...new Set(s.met.filter((w) => typeof w === 'string'))].slice(0, 14) : [] }; r.veh = Math.max(0, Math.min(2, num(r.veh, 0) | 0)); r.call.no = Math.max(0, num(r.call.no, 0) | 0)
  for (const k of ['air', 'gear', 'pump'] as const) r.up[k] = Math.max(0, Math.min(3, num(r.up[k], 0) | 0)); r.pts = Math.max(0, num(r.pts, 0)); r.runs = num(r.runs, 0); r.saved = num(r.saved, 0); r.pets = num(r.pets, 0)
  // 第 1 版沒有經驗值與手冊：依既有戰績補發
  if (!(s.v && s.v >= 2)) { r.xp = r.saved * 10 + r.pets * 5 + Object.values(r.best).reduce((a, b) => a + (b.stars ?? 0) * 4, 0); r.cards = ['kitchen', 'apartment', 'warehouse'].flatMap((k, i) => (r.facts.includes(k) || r.best[k] ? [i] : [])) }
  r.xp = num(r.xp, 0); r.truck = Math.max(0, num(r.truck, 0) | 0)
  // 每日紀錄只留最近 60 天
  const ks = Object.keys(r.days).sort(); for (const k of ks.slice(0, Math.max(0, ks.length - 60))) delete r.days[k]
  return r }
export function load(): Save { try { return migrate(JSON.parse(localStorage.getItem(KEY) ?? 'null')) } catch { return fresh() } }
export function store(s: Save) { try { localStorage.setItem(KEY, JSON.stringify(s)) } catch { /* 隱私模式：不存也能玩 */ } }
/** 一救到就記住：沒打完就離開，牠還是會在消防隊門口等你 */
export const keep = (s: Save, who: string) => { if (!s.met.includes(who)) { s.met.push(who); store(s) } }
