import type { Tier } from '../render/stage'
import type { RegionId } from '../render/field'
import type { Trip } from '../game/daily'
export type Trait = 'coat' | 'legs' | 'nose'
/** 同伴傳下來的本領 */
export type Gift = 'swift' | 'brave' | 'calm' | 'keen' | 'warm'
export type Member = { id: string; name: string; coat: string; stage: 0 | 1 | 2; grow: number; gift: Gift | null; from: 'first' | 'born' | 'lone'; trips: number }
/** 出獵中途離開時記住的進度 */
export type Running = { T: Trip; cp: number; stat: Record<string, number>; prep: string; party: string[] }
export type SaveData = {
  v: 2; m: number; cp: number; traits: Trait[]; food: number; time: number; hunts: number; done: boolean; seen: string[]
  den: boolean; pack: Member[]; party: string[]; land: Partial<Record<RegionId, number>>; book: Record<string, { d: string; img?: string }>; days: Record<string, { s: number; p: number }>; best: Record<string, number>; nights: number; meat: number; litters: number; run: Running | null; prep: string; /** 每個按鈕用過幾次；用熟了就不再寫字 */ used: Record<string, number>; /** 上次玩到哪裡的小圖 */ last?: string
  tier: Tier | 'auto'; autoTier: Tier | null; music: number; fx: number; voice: number; sens: number; buzz: boolean
}
const KEY = 'wolf-winter.v2', OLD = 'wolf-winter.v1'
export const FIRST: Member[] = [
  { id: 'frost', name: '細雪', coat: 'white', stage: 2, grow: 60, gift: 'swift', from: 'first', trips: 0 }, { id: 'fir', name: '黑杉', coat: 'black', stage: 2, grow: 60, gift: 'brave', from: 'first', trips: 0 }, { id: 'iron', name: '鐵尾', coat: 'iron', stage: 2, grow: 60, gift: 'calm', from: 'first', trips: 0 },
  { id: 'chestnut', name: '小栗', coat: 'sand', stage: 0, grow: 0, gift: null, from: 'born', trips: 0 }, { id: 'fog', name: '小霧', coat: 'mist', stage: 0, grow: 0, gift: null, from: 'born', trips: 0 },
]
const fresh = (): SaveData => ({ v: 2, m: 0, cp: 0, traits: [], food: .55, time: 0, hunts: 0, done: false, seen: [], den: false, pack: FIRST.map((m) => ({ ...m })), party: ['frost', 'fir', 'iron'], land: {}, book: {}, days: {}, best: {}, nights: 0, meat: 0, litters: 0, run: null, prep: '', used: {}, tier: 'auto', autoTier: null, music: .7, fx: .9, voice: .9, sens: 1, buzz: true })
export const S: SaveData = fresh()
/** 第一階段的存檔升級：故事進度、成長、設定全部留著；舊檔不動，當備份 */
export function migrate(o: any): SaveData {
  const s = fresh(); for (const k of ['m', 'cp', 'food', 'time', 'hunts', 'music', 'fx', 'sens'] as const) if (Number.isFinite(o?.[k])) (s as any)[k] = o[k]; for (const k of ['traits', 'seen'] as const) if (Array.isArray(o?.[k])) (s as any)[k] = o[k]; s.done = !!o?.done; if (['auto', 'low', 'mid', 'high'].includes(o?.tier)) s.tier = o.tier; s.autoTier = o?.autoTier || null
  s.m = Math.max(0, Math.min(4, s.m | 0)); if (s.m >= 3 || s.done) s.den = true; if (s.m >= 4 || s.done) { s.m = Math.max(4, s.m); s.cp = 0; s.done = true }     // 已經走完故事：從巢穴接第五章
  if (s.m >= 1) s.land.pine = 1; if (s.m >= 2) s.land.meadow = 1 + Math.min(2, Math.max(0, s.hunts - 1)); if (s.m >= 3) { s.land.ford = 1; s.land.home = 1 } if (s.m >= 4) s.land.east = 1; s.meat = s.hunts * 4; const seen = (at: number, ids: string[]) => { if (s.m >= at) for (const i of ids) s.book[i] = { d: '' } }; seen(1, ['r-pine', 'rival']); seen(2, ['elk', 'old', 'r-meadow']); seen(3, ['r-ford', 'r-home', 'aurora']); seen(4, ['bear', 'storm', 'dawn', 'r-east']); for (const p of s.pack) if (p.stage === 0) p.grow = Math.min(20, s.hunts * 4)
  return s
}
export function load() {
  try { const j = JSON.parse(localStorage.getItem(KEY) || 'null'); if (j && j.v === 2) { Object.assign(S, fresh(), j); return S } } catch { /* 壞檔往下找舊檔 */ }
  try { const o = JSON.parse(localStorage.getItem(OLD) || 'null'); if (o && o.v === 1) { Object.assign(S, migrate(o)); save() } } catch { /* 都壞了就當新局 */ } return S
}
export function save() { try { localStorage.setItem(KEY, JSON.stringify(S)) } catch { // 空間滿了：先丟掉見聞錄的照片，進度一定要留住
  try { delete S.last; for (const k in S.book) delete S.book[k].img; localStorage.setItem(KEY, JSON.stringify(S)) } catch { /* 私密模式 */ } } }
/** 新遊戲：保留設定 */
export function reset() { const { tier, autoTier, music, fx, voice, sens, buzz } = S; delete S.last; Object.assign(S, fresh(), { tier, autoTier, music, fx, voice, sens, buzz }); save() }
