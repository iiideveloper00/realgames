// 門口的謝禮：救過的人愈多，東西一樣一樣多起來。只看總共救了幾個，不會不見、也不催人。
import type { Save } from './save.ts'
export type Gift = 'draw' | 'flower' | 'balloon' | 'toy' | 'light'
/** 累積救到幾個（人和動物），送哪一樣 */
export const GIFTS: [number, Gift][] = [[2, 'draw'], [4, 'flower'], [7, 'draw'], [10, 'draw'], [14, 'balloon'], [18, 'draw'], [23, 'draw'], [28, 'toy'], [34, 'draw'], [42, 'light']]
/** 全部送完以後，每多救八個就換一張新的畫 */
const MORE = 8, LAST = GIFTS[GIFTS.length - 1][0], WALL = 6
/** 一共救了幾個；舊存檔沒有總數，照每一關的紀錄補 */
export const rescued = (s: Save) => Math.max((s.saved || 0) + (s.pets || 0), [...Object.values(s.best), ...Object.values(s.days)].reduce((a, b) => a + Math.max(1, b.saved || 0), 0))
export interface Gifts { /** 收到第幾樣 */ n: number; /** 牆上六個位置各貼第幾張畫（-1＝空的） */ draw: number[]; has: Set<Gift>; /** 最新的一樣；畫的話在哪個位置 */ last: Gift | null; at: number }
export function gifts(c: number): Gifts {
  const g: Gifts = { n: 0, draw: Array<number>(WALL).fill(-1), has: new Set(), last: null, at: -1 }; let d = 0; const put = (k: Gift) => { g.n++; g.last = k; g.has.add(k); if (k === 'draw') { g.at = d % WALL; g.draw[g.at] = d++ } else g.at = -1 }
  for (const [q, k] of GIFTS) if (c >= q) put(k); for (let q = LAST + MORE; c >= q; q += MORE) put('draw'); return g }
