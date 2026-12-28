/** need＝還沒拿到時顯示的圖示與數量。車庫收藏：塗裝、汽笛、車輛的解鎖條件。全靠玩出來，沒有抽獎，也不會過期。 */
import { townLv, type Save } from './save.ts'
export const PAINT: Record<string, [number, number, number]> = { cedar: [.30,.079,.026], amber: [.72, .235, .021], green: [.022, .085, .058], navy: [.018, .045, .15], red: [.27, .022, .016], plum: [.1, .022, .062], cream: [.62, .5, .3], night: [.016, .017, .021] }
export const HORN: Record<string, number[]> = { three: [392, 493.9, 587.3, 784], low: [261.6, 329.6, 392, 523.3], twin: [523.3, 659.3, 784, 1046.5], old: [349.2, 415.3, 523.3, 698.5] }
export type Item = { id: string, kind: 'paint' | 'horn' | 'car', name: string, ok: (s: Save) => boolean, show?: string, need?: [string, number?] }
export const stamps = (s: Save) => Object.values(s.days).reduce((a, d) => a + d.filter(q => q > 0).length, 0)
export const towns = (s: Save) => Object.values(s.town).reduce((a, n) => a + townLv(n), 0)
const got = (id: string) => (s: Save) => s.got.includes(id), st = (n: number) => (s: Save) => stamps(s) >= n, tw = (n: number) => (s: Save) => towns(s) >= n
export const GARAGE: Item[] = [
  { id: 'green', kind: 'paint', name: '林務綠', ok: () => true },
  { id: 'navy', kind: 'paint', name: '海軍藍', ok: st(3), need: ['stamp', 3] },
  { id: 'red', kind: 'paint', name: '朱砂紅', ok: st(9), need: ['stamp', 9] },
  { id: 'cream', kind: 'paint', name: '米麩黃', ok: tw(8), need: ['town', 8] },
  { id: 'plum', kind: 'paint', name: '梅子紫', ok: st(21), need: ['stamp', 21] },
  { id: 'amber', kind: 'paint', name: '救援橙', ok: s => !!s.stars.r2, need: ['map'] },
  { id: 'cedar', kind: 'paint', name: '紅檜棕', ok: s => !!s.stars.t2, need: ['map'] },
  { id: 'night', kind: 'paint', name: '夜行黑', ok: st(45), need: ['stamp', 45] },
  { id: 'three', kind: 'horn', name: '三音汽笛', ok: () => true },
  { id: 'low', kind: 'horn', name: '低音汽笛', ok: st(6), need: ['stamp', 6] },
  { id: 'old', kind: 'horn', name: '老調汽笛', ok: tw(5), need: ['town', 5] },
  { id: 'twin', kind: 'horn', name: '高音汽笛', ok: tw(14), need: ['town', 14] },
  { id: 'coach', kind: 'car', name: '檜木客車', ok: () => true, show: 'coach' },
  { id: 'med', kind: 'car', name: '醫藥急件車', ok: s => !!s.stars.m3, show: 'med', need: ['map'] },
  { id: 'mail', kind: 'car', name: '郵便車', ok: got('mail'), show: 'mail', need: ['day'] },
  { id: 'log', kind: 'car', name: '運木車', ok: got('log'), show: 'log1', need: ['day'] },
  { id: 'clear', kind: 'car', name: '除障車', ok: got('clear'), show: 'work', need: ['day'] },
  { id: 'view', kind: 'car', name: '雲海觀景車', ok: s => s.up.view > 0, show: 'view', need: ['tools'] },
  { id: 'market', kind: 'car', name: '市集車', ok: got('market'), show: 'market', need: ['day'] },
  { id: 'plow', kind: 'car', name: '雪犁號', ok: got('plow'), show: 'plow', need: ['flake'] },
  { id: 'diesel', kind: 'car', name: '山嵐號', ok: s => s.up.diesel > 0, show: 'diesel', need: ['tools'] },
]
export const unlocked = (s: Save) => GARAGE.filter(q => q.ok(s)).map(q => q.id)
