// 選關地圖：兩張俯瞰圖，和每一關目標落在圖上的位置（百分比）。位置由 tools/bake.mjs map 算出來
export interface Chart { img: string; nest: [number, number]; at: [number, number][] }
export const CHARTS: [Chart, Chart] = [
  { img: 'map_yard', nest: [54, 61], at: [[62.5, 47], [79.5, 76.5], [19.5, 74], [72, 28.5]] },
  { img: 'map_kitchen', nest: [35.3, 46], at: [[80, 48.5], [42, 82.5], [19, 17]] },
]
