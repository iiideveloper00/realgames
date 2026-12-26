import type { Snap } from './game/snap'
export type RoomId = 'granary' | 'queen' | 'nursery' | 'barracks' | 'scent' | 'garden' | 'track'
export interface RoomRec { id: RoomId; slot: number; lv: number }
export interface DayRec { stars: number; score: number; time: number; team: string }
export interface Save {
  v: 2; mission: number; ch2: number; chap: 0 | 1; food: number; total: number; workers: number; soldiers: number; rooms: RoomRec[]; delivered: number; lost: number; quality: 'auto' | 'low' | 'mid' | 'high'; music: number; sfx: number; voice: number; buzz: boolean; time: number
  /** 任務星等與最佳秒數：0–3 草地、4–6 廚房 */
  stars: number[]; best: number[]; days: Record<string, DayRec>; dbest: Record<string, number>; seen: string[]; team: string; tips: string[]
  /** 還沒玩完的那一局 */
  snap: Snap | null
}
const K = 'ant-empire-save'
export const fresh = (): Save => ({ v: 2, mission: 0, ch2: 0, chap: 0, food: 4, total: 0, workers: 9, soldiers: 0, rooms: [{ id: 'queen', slot: 4, lv: 1 }, { id: 'granary', slot: 0, lv: 1 }], delivered: 0, lost: 0, quality: 'auto', music: 0.7, sfx: 0.9, voice: 0.9, buzz: true, time: 0, stars: [0, 0, 0, 0, 0, 0, 0], best: [0, 0, 0, 0, 0, 0, 0], days: {}, dbest: {}, seen: [], team: 'worker', tips: [], snap: null })
/** 第一階段存檔：巢室搬到同樣的位置，累計糧食用現有糧食加上運回的份數估，過關的任務先給一顆星 */
const OLD: Record<string, number> = { granary: 0, queen: 4, nursery: 1, barracks: 2, scent: 3 }, REWARD = [9, 20, 30, 94]
export function migrate(raw: unknown): Save {
  const f = fresh(); if (!raw || typeof raw !== 'object') return f; const o = raw as { v?: number; mission?: number; food?: number; delivered?: number; rooms?: unknown }
  if (o.v === 1) {
    const done = Math.max(0, Math.min(4, o.mission ?? 0)), rooms = (Array.isArray(o.rooms) ? (o.rooms as string[]) : ['queen', 'granary']).filter((r) => r in OLD).map((r) => ({ id: r as RoomId, slot: OLD[r], lv: 1 })); for (const r of ['queen', 'granary']) if (!rooms.some((x) => x.id === r)) rooms.push({ id: r as RoomId, slot: OLD[r], lv: 1 })
    return { ...f, ...(raw as Partial<Save>), v: 2, rooms, total: Math.max(o.food ?? 0, REWARD.slice(0, done).reduce((a, b) => a + b, 0), (o.delivered ?? 0) * 5), stars: f.stars.map((_x, i) => (i < done ? 1 : 0)), best: f.best, days: {}, dbest: {}, tips: [], snap: null, seen: ['seed', 'dew', 'leg', 'cookie', 'antlion', 'rival', 'spider', 'berry'].slice(0, [0, 2, 3, 6, 8][done]) }
  }
  if (o.v !== 2) return f; const s = { ...f, ...(raw as Partial<Save>), v: 2 as const }; s.rooms = (Array.isArray(s.rooms) ? s.rooms : f.rooms).filter((r) => r && typeof r.slot === 'number'); if (!s.rooms.some((r) => r.id === 'queen')) s.rooms = f.rooms; if (!s.snap?.run || !Array.isArray(s.snap.items)) s.snap = null; return s
}
export function load(): Save { try { return migrate(JSON.parse(localStorage.getItem(K) ?? 'null')) } catch { return fresh() } }
export function store(s: Save) { try { localStorage.setItem(K, JSON.stringify(s)) } catch { /* 無痕模式存不了就算了 */ } }
