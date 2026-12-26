// 開往冰崖的車道：繞過裂縫與平頂山。路線上的大石頭在載入時就清掉，車子才不會撞上。
export const PATH: [number, number][] = [[-54, 20], [-50, 66], [-22, 130], [-56, 220], [-64, 330], [-58, 372], [0, 386], [70, 384]]
/** 熔岩管天窗坑、降落場的位置 */
export const PIT: [number, number] = [-140, -30], PAD: [number, number] = [-44, -22]
export const RAD = [9, 14, 24, 24, 22, 20, 24, 24]
const L: [number, number][] = [[-13, -3], ...PATH, [92, 380]]
/** 離車道多遠（公尺） */
export function roadDist(x: number, z: number) {
  let b = 1e9
  for (let i = 1; i < L.length; i++) { const [ax, az] = L[i - 1], dx = L[i][0] - ax, dz = L[i][1] - az, t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz))); b = Math.min(b, Math.hypot(x - ax - dx * t, z - az - dz * t)) }
  return b
}
