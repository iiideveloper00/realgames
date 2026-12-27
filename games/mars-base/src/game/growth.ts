// 基地計畫：用科學點數一項一項蓋下去，做完看得到變化。順序固定，下一個目標永遠只有一個。
import type { ModKind } from '../base/sim'
export interface Proj { id: string; t: string; icon: string; sp: number; kind?: ModKind }
export const PROJ: Proj[] = [
  { id: 'path', t: '步道燈', icon: 'beacon', sp: 3 },
  { id: 'gh2', t: '二號溫室', icon: 'leaf', sp: 5, kind: 'greenhouse' },
  { id: 'mast', t: '氣象站', icon: 'wind', sp: 5 },
  { id: 'dome', t: '觀景圓頂', icon: 'dusk', sp: 8, kind: 'dome' },
  { id: 'tree', t: '第一棵樹', icon: 'tree', sp: 6 },
  { id: 'camp', t: '地底前哨', icon: 'box', sp: 12 },
  { id: 'hab2', t: '二號居住艙', icon: 'two', sp: 15, kind: 'hab' },
  // 第三階段：小聚落慢慢變成小鎮
  { id: 'avenue', t: '發射場大道', icon: 'lamp', sp: 14 },
  { id: 'obs', t: '天文台', icon: 'star', sp: 18 },
  { id: 'plaza', t: '小鎮廣場', icon: 'flag', sp: 24 },
]
export const nextProj = (done: string[]) => PROJ.find(p => !done.includes(p.id)) ?? null
