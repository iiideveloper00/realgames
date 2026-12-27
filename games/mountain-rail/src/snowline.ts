/** 雪山線的地點資料：雪人插旗的位置。種樹時會讓開，不要引用三維。 */
import { DS, Path } from './route.ts'
export type FigKind = 'man' | 'hare' | 'bear' | 'dino' | 'train'
/** s＝里程、x＝離軌道多遠（右為正） */
export type Fig = { id: string, s: number, x: number, k: FigKind, r?: number }
export const FIGS: Fig[] = [
  { id: 'a1', s: 505, x: 15, k: 'man' }, { id: 'a2', s: 565, x: -14, k: 'hare' }, { id: 'a3', s: 628, x: 15, k: 'bear' }, { id: 'a4', s: 805, x: 14, k: 'man' }, { id: 'a5', s: 885, x: 16, k: 'dino' }, { id: 'a6', s: 970, x: 15, k: 'hare' }, { id: 'a7', s: 1045, x: 14, k: 'bear' },
  { id: 'b1', s: 1265, x: -13, k: 'hare' }, { id: 'b2', s: 1335, x: -13, k: 'man' }, { id: 'b3', s: 1425, x: 13, k: 'dino' }, { id: 'b4', s: 1512, x: -13, k: 'bear' }, { id: 'b5', s: 1596, x: 14, k: 'man' },
  { id: 'c1', s: 2432, x: 12, k: 'hare' }, { id: 'c2', s: 2512, x: 13, k: 'man' }, { id: 'c3', s: 2760, x: 13, k: 'bear' }, { id: 'c4', s: 2870, x: 13, k: 'dino' }, { id: 'c5', s: 2985, x: -13, k: 'man' }, { id: 'c6', s: 3105, x: 14, k: 'train', r: 2.2 },
]
/** 這些地方不種樹：雪人和它跟軌道之間 */
export const CLEARING: [number, number, number][] = FIGS.flatMap(f => [[1, 7], [.55, 5]].map(([k, r]): [number, number, number] => { const p = DS as Path, t = p.at(p.th, f.s), q = p.pos(f.s, { x: 0, y: 0, z: 0 }); return [q.x + Math.cos(t) * f.x * k, q.z + Math.sin(t) * f.x * k, r] }))
