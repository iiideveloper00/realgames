// 選關地圖：三張俯瞰圖，和每一關目標落在圖上的位置（百分比）。位置依 tools/bake.mjs map 微調，讓小螢幕也按得到
export interface Chart { img: string; nest: [number, number]; /** 自由活動的按鈕放哪裡（巢和第一關太近時移開） */ free?: [number, number]; at: [number, number][] }
export const CHARTS: Chart[] = [
  { img: 'map_yard', nest: [54, 61], free: [40, 50], at: [[60, 48], [79.5, 76.5], [19.5, 74], [73, 21]] },
  { img: 'map_kitchen', nest: [35.3, 46], at: [[80, 48.5], [42, 82.5], [19, 17]] },
  { img: 'map_pot', nest: [42.7, 49.9], free: [40, 25], at: [[54, 54], [90, 60], [33.4, 62.5], [77, 13], [14, 40], [14, 77], [54, 83], [90, 85], [58, 14], [13, 14], [34, 87.4], [72, 86], [72, 39]] },
]
