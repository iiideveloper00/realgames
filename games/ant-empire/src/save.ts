import type { Snap } from './game/snap'
import { dayMission, GOALS } from './game/daily'
import { CH } from './game/missions'
import { seed } from './game/coach'
export type RoomId = 'granary' | 'queen' | 'nursery' | 'barracks' | 'scent' | 'garden' | 'track' | 'honey'
export interface RoomRec { id: RoomId; slot: number; lv: number }
export interface DayRec { stars: number; score: number; time: number; team: string; /** 三顆星各自有沒有拿到 */ met?: boolean[]; /** 花盆目標加進來之前的輪替（舊版玩的） */ old?: boolean }
export interface Save {
  v: 2; mission: number; ch2: number; /** 陽台花盆過了幾關 */ ch3: number; chap: 0 | 1 | 2; food: number; total: number; workers: number; soldiers: number; rooms: RoomRec[]; delivered: number; lost: number; quality: 'auto' | 'low' | 'mid' | 'high'; music: number; sfx: number; voice: number; buzz: boolean; /** 省電：30 格＋低解析度 */ eco: boolean; time: number
  /** 任務星等與最佳秒數：0–3 草地、4–6 廚房、8–12 花盆 */
  stars: number[]; best: number[]; days: Record<string, DayRec>; dbest: Record<string, number>; seen: string[]; team: string; tips: string[]; /** 已經付過糧食、還沒孵出來的卵 */ eggs: number
  /** 還沒玩完的那一局 */
  snap: Snap | null
}
// 舊版會截掉第 13 格。只在第一次讀舊鍵，保留原檔供舊版使用。
const legacy = 'ant-empire-save', K = 'ant-empire-save-v3'
export const fresh = (): Save => ({ v: 2, mission: 0, ch2: 0, ch3: 0, chap: 0, food: 4, total: 0, workers: 9, soldiers: 0, rooms: [{ id: 'queen', slot: 4, lv: 1 }, { id: 'granary', slot: 0, lv: 1 }], delivered: 0, lost: 0, quality: 'auto', music: 0.7, sfx: 0.9, voice: 0.9, buzz: true, eco: false, time: 0, stars: Array(13).fill(0), best: Array(13).fill(0), days: {}, dbest: {}, seen: [], team: 'worker', tips: [], eggs: 0, snap: null })
/** 第一階段存檔：巢室搬到同樣的位置，累計糧食用現有糧食加上運回的份數估，過關的任務先給一顆星 */
const OLD: Record<string, number> = { granary: 0, queen: 4, nursery: 1, barracks: 2, scent: 3 }, REWARD = [9, 20, 30, 94]
export function migrate(raw: unknown): Save {
  const f = fresh(); if (!raw || typeof raw !== 'object') return f; const o = raw as { v?: number; mission?: number; food?: number; delivered?: number; rooms?: unknown }
  if (o.v === 1) {
    const done = Math.max(0, Math.min(4, o.mission ?? 0)), rooms = (Array.isArray(o.rooms) ? (o.rooms as string[]) : ['queen', 'granary']).filter((r) => r in OLD).map((r) => ({ id: r as RoomId, slot: OLD[r], lv: 1 })); for (const r of ['queen', 'granary']) if (!rooms.some((x) => x.id === r)) rooms.push({ id: r as RoomId, slot: OLD[r], lv: 1 })
    return { ...f, ...(raw as Partial<Save>), v: 2, rooms, total: Math.max(o.food ?? 0, REWARD.slice(0, done).reduce((a, b) => a + b, 0), (o.delivered ?? 0) * 5), stars: f.stars.map((_x, i) => (i < done ? 1 : 0)), best: f.best, days: {}, dbest: {}, tips: seed({ mission: done, ch2: 0, ch3: 0, delivered: o.delivered ?? 0 }), snap: null, seen: ['seed', 'dew', 'leg', 'cookie', 'antlion', 'rival', 'spider', 'berry'].slice(0, [0, 2, 3, 6, 8][done]) }
  }
  if (o.v !== 2) return f; const s = { ...f, ...(raw as Partial<Save>), v: 2 as const }; for (const k of ['stars', 'best'] as const) { const a = Array.isArray(s[k]) ? s[k] : []; s[k] = f[k].map((_v, i) => +(a[i] ?? 0) || 0) } /* 舊存檔保留原位置，新關卡補零 */ if (!('ch3' in o) && s.days) for (const [k, d] of Object.entries(s.days)) if (k >= '2026-12-28') d.old = true; s.eggs = Math.max(0, Math.min(3, +s.eggs || 0)); s.ch3 = Math.max(0, Math.min(5, +s.ch3 || 0)); s.rooms = (Array.isArray(s.rooms) ? s.rooms : f.rooms).filter((r) => r && typeof r.slot === 'number'); if (!s.rooms.some((r) => r.id === 'queen')) s.rooms = f.rooms; if (!s.snap?.run || !Array.isArray(s.snap.items)) s.snap = null; if (!Array.isArray(s.tips)) s.tips = []; const r = s.snap?.run
  if (s.snap && r) {
    const mission = r.kind === 'story' && Number.isInteger(r.ch) && Number.isInteger(r.i) ? CH[r.ch]?.[r.i]
      : r.kind === 'day' && r.day && Object.hasOwn(GOALS, r.day.goal) ? dayMission(r.day) : null
    if (!mission || !Number.isInteger(s.snap.step) || !mission.steps[s.snap.step]) s.snap = null
  }
  if (!('ch3' in o) && r?.kind === 'day' && r.day?.key >= '2026-12-28') r.day.old = true
  if (!('ch3' in o) && !s.tips.some((t) => typeof t === 'string' && t.startsWith('k:'))) s.tips = [...s.tips, ...seed(s)] /* 以前的「教過」只是看過；照進度補上學會了哪些 */; return s
}
/** 量測端取得可寫物件或操作遊戲後，本頁直到重載都只用記憶體。 */
let measuring = false
export function isolateMeasurement() { measuring = true }
let previous: string | null = null, source: string | null = null
export function load(): Save {
  try {
    previous = localStorage.getItem(K)
    if (previous !== null) return migrate(JSON.parse(previous))
    // 僅開頁不搬移。第一次正常存檔前，舊分頁也可能更新來源。
    source = localStorage.getItem(legacy)
    return source === null ? fresh() : migrate(JSON.parse(source))
  } catch { return fresh() }
}
/** 別的分頁存了更新的進度：這一頁就不再寫，等使用者回來重新載入 */
let other = false; globalThis.addEventListener?.('storage', (e) => { if (e.key === K && e.newValue !== previous) other = true })
export const behind = () => other
/** 存不進去（空間滿了、無痕模式）：首頁左上角亮一個記號 */
export function store(s: Save) {
  if (measuring || import.meta.env?.MODE && import.meta.env.MODE !== 'production') return true
  if (other) return false
  const failed = () => { globalThis.document?.body.classList.add('nosave'); return false }
  try {
    const raw = JSON.stringify(s)
    const write = () => {
      if (measuring || other) return false
      if (localStorage.getItem(K) !== previous || (previous === null && localStorage.getItem(legacy) !== source)) {
        other = true
        return false
      }
      localStorage.setItem(K, raw)
      previous = raw
      globalThis.document?.body.classList.remove('nosave')
      return true
    }
    // 同源新版分頁共用一把鎖。舊 WebView 沒有 Web Locks 時仍保留寫前比對。
    const locks = globalThis.navigator?.locks
    if (!locks) return write()
    void locks.request(K, write).catch(failed)
    return true
  } catch { return failed() }
}
