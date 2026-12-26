// 存檔：每到一個任務步驟就存一份，失敗時從同一份立刻重來。第一階段的舊存檔會自動升級，進度不會消失。
import type { Sim } from '../base/sim'
export interface Cable { a: number; b: number; seed: number }
export interface Save {
  v: number; step: number; sim: Sim; hour: number; sol: number; hero: [number, number, number]; rover: { p: [number, number, number]; bat: number; ice: number; free: boolean }; cables: Cable[]; sci: string[]; sp: number; flags: Record<string, number>; storm: number; time: number; crate: boolean; score: { off: string[]; min: number }; set: { eye: boolean }
  /** 第二階段：熔岩管、基地計畫、每日任務、六輪車配備、上次離開的時間 */
  cave: { in: boolean; lights: number[][]; finds: string[] }; proj: string[]; harvest: number; days: Record<string, number>; best: Record<string, number>; load: number; seen: number
}
export const extra = () => ({ cave: { in: false, lights: [], finds: [] }, proj: [], harvest: 0, days: {}, best: {}, load: 0, seen: 0 })
/** v1（第一階段）→ v2：步驟 0–24 完全沿用；舊版最後一步「自由探索」的編號 25，剛好接上第五個任務的開頭 */
export function migrate(s: any): Save | null {
  if (!s || typeof s !== 'object' || !s.sim || !(s.v === 1 || s.v === 2)) return null
  const o = { ...extra(), ...s, v: 2 } as Save; o.cave = { ...extra().cave, ...(s.cave ?? {}) }; if (s.v === 1) o.step = Math.min(25, Math.max(0, s.step | 0)); return o
}
const K = 'mars-base.v1'
export const load = (): Save | null => { try { const t = localStorage.getItem(K), s = JSON.parse(t ?? 'null'); if (s?.v === 1 && t && !localStorage.getItem(K + '.bak')) localStorage.setItem(K + '.bak', t); return migrate(s) } catch { return null } }
export const store = (s: Save) => { try { s.seen = Date.now(); localStorage.setItem(K, JSON.stringify(s)) } catch { /* 無痕模式等情況：照玩，只是不存 */ } }
export const wipe = () => { try { localStorage.removeItem(K); localStorage.removeItem('mars-base.shot') } catch { /* 同上 */ } }
