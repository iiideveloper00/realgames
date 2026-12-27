import { hdist, V } from '../core/math'
import type { Vector3 } from '@babylonjs/core/Maths/math.vector'
export type Zone = 'rig' | 'farm' | 'city' | 'valley'
/** 青嵐溪谷：西南方的山，河往北邊的海流 */
export const VALLEY = V(-1900, 0, -2100)
export const inValley = (p: { x: number; z: number }, m = 0) => Math.abs(p.x - VALLEY.x) < 760 + m && Math.abs(p.z - VALLEY.z) < 760 + m
/** 海神平台、離岸風場的位置（港都在 structures.ts 的 HOSP.at） */
export const RIGAT = V(-900, 0, -500)
export const FARM = Array.from({ length: 12 }, (_, i) => V(770 + (i % 4) * 185 + (i >> 2) * 40, 0, 60 + (i >> 2) * 225 + (i % 4) * 26))
const BAD: [number, number, number][] = [[0, 0, 340], [RIGAT.x, RIGAT.z, 330], [1060, 300, 560], [230, -1330, 950]]
/** 海域：名字固定在同一個地方，地圖、無線電、目標說的才會是同一處 */
export const SEAS: [string, number, number][] = [['燈塔外海', 40, 400], ['北礁外海', 130, 930], ['沉船角', -440, 620], ['鯨背淺灘', -960, 800], ['三角浪口', -860, 130], ['烏石水道', -420, -230], ['深溝漁場', -430, -860], ['白帆灣口', 330, -780], ['黑潮線', 960, -420], ['東流場', 470, -160], ['霧角外側', 700, 980]]
/** 這個位置叫什麼 */
export function areaAt(p: { x: number; z: number }) { if (Math.hypot(p.x, p.z) < 260) return '基地'; if (Math.hypot(p.x - RIGAT.x, p.z - RIGAT.z) < 260) return '海神平台'; if (p.x > 680 && p.x < 1640 && p.z > -30 && p.z < 680) return '離岸風場'; if (inValley(p)) return '青嵐溪谷'; if (p.z < -1080 && Math.abs(p.x - 230) < 950) return '港都'; let b = '外海', d = 700; for (const [n, x, z] of SEAS) { const q = Math.hypot(p.x - x, p.z - z); if (q < d) { d = q; b = n } } return b }
/** 找一塊空的海面：離上一個現場不太遠，也不會撞上島、平台、風場 */
export function seaSpot(r: () => number, from: Vector3, a = 380, b = 780) { for (let i = 0; i < 60; i++) { const t = r() * 6.283, d = a + r() * (b - a), p = V(from.x + Math.sin(t) * d, 0, from.z + Math.cos(t) * d); if (Math.hypot(p.x, p.z) < 1150 && BAD.every(([x, z, k]) => Math.hypot(p.x - x, p.z - z) > k)) return p } const L = [V(-430, 0, 560), V(420, 0, 620), V(-520, 0, 200), V(520, 0, -330)]; return L.sort((p, q) => Math.abs(hdist(p, from) - 500) - Math.abs(hdist(q, from) - 500))[0].clone() }
