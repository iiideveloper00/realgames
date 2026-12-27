// 族群成長：累計糧食決定聚落等級，巢室位置影響相鄰加成，標本冊記錄見過的東西
import { I } from '../ui/icons'
import type { RoomId, Save } from '../save'
export const RANKS = [{ at: 0, name: '新巢' }, { at: 60, name: '小聚落' }, { at: 160, name: '草根家族' }, { at: 320, name: '地下小鎮' }, { at: 560, name: '石縫王國' }, { at: 900, name: '萬蟻之城' }, { at: 1400, name: '螞蟻帝國' }, { at: 2000, name: '花盆殖民地' }, { at: 2800, name: '雙巢帝國' }, { at: 3800, name: '天空帝國' }]
export const rankOf = (total: number) => { let k = 0; while (k + 1 < RANKS.length && total >= RANKS[k + 1].at) k++; return k }
export interface RoomDef { id: RoomId; name: string; icon: string; cost: number[]; /** 每一級的效果：圖示＋數字 */ gain: string[] }
export const ROOMS: Record<RoomId, RoomDef> = {
  queen: { id: 'queen', name: '蟻后室', icon: I.crown, cost: [], gain: [''] },
  granary: { id: 'granary', name: '糧倉', icon: I.food, cost: [0, 30, 70], gain: ['', I.food + '+1', I.food + '+2'] },
  nursery: { id: 'nursery', name: '育嬰室', icon: I.egg, cost: [14, 34, 76], gain: [I.ant + '+12', I.ant + '+16', I.ant + '+20'] },
  scent: { id: 'scent', name: '香腺室', icon: I.phero, cost: [18, 36, 72], gain: [I.phero + '×2', I.phero + '×3', I.phero + '×4'] },
  barracks: { id: 'barracks', name: '兵蟻房', icon: I.soldier, cost: [22, 42, 88], gain: [I.soldier + '6', I.soldier + '8', I.soldier + '10'] },
  track: { id: 'track', name: '斥候室', icon: I.speed, cost: [26, 46, 90], gain: [I.speed + '+6%', I.speed + '+10%', I.speed + '+14%'] },
  garden: { id: 'garden', name: '菌圃', icon: I.leaf, cost: [30, 52, 96], gain: [I.food + '+15%', I.food + '+25%', I.food + '+35%'] },
  honey: { id: 'honey', name: '蜜罐室', icon: I.honey, cost: [40, 70, 120], gain: [I.honey + '×1.5', I.honey + '×2', I.honey + '×2.5'] },
}
export const BUILD: RoomId[] = ['nursery', 'scent', 'barracks', 'track', 'garden', 'honey']
/** 還能蓋哪些：蜜罐室要先會放牧蚜蟲 */
export const free = (s: Save) => BUILD.filter((id) => !s.rooms.some((r) => r.id === id) && (id !== 'honey' || s.ch3 > 1))
/** 巢位：剖面圖上的位置與通往主坑道的路。need＝開放這個位置的聚落等級 */
export interface Slot { x: number; y: number; rx: number; ry: number; path: [number, number][]; need: number }
export const SLOTS: Slot[] = [
  { x: -21, y: 9, rx: 10, ry: 5, path: [[0, 13], [-10, 10]], need: 0 }, { x: 24, y: 6, rx: 10.5, ry: 5, path: [[1.5, 8], [12, 6]], need: 0 }, { x: -28, y: -10, rx: 10.5, ry: 5.2, path: [[1, 1], [-14, -5]], need: 0 }, { x: 29, y: -12, rx: 9.5, ry: 4.8, path: [[1, -1], [15, -7]], need: 0 },
  { x: 0, y: -13, rx: 13.5, ry: 6.6, path: [[0, 13], [2, 4], [0, -6]], need: 0 }, { x: -43, y: 1, rx: 7.2, ry: 4.4, path: [[0, 13], [-10, 10], [-33, 5]], need: 1 }, { x: 44.5, y: -2, rx: 6.6, ry: 4.4, path: [[1.5, 8], [12, 6], [36, 2]], need: 2 },
  { x: -45.5, y: -12.5, rx: 6.2, ry: 4.3, path: [[-28, -10], [-38, -12]], need: 3 },
]
const NEAR: [number, number][] = [[0, 1], [0, 2], [0, 5], [2, 5], [1, 3], [1, 6], [3, 6], [2, 4], [3, 4], [2, 7], [5, 7]]
export const PAIRS: { a: RoomId; b: RoomId; id: string; gain: string }[] = [
  { a: 'nursery', b: 'granary', id: 'feed', gain: I.egg + '+50%' }, { a: 'barracks', b: 'queen', id: 'guard', gain: I.soldier + I.heart }, { a: 'scent', b: 'track', id: 'call', gain: I.rally + '+50%' }, { a: 'garden', b: 'granary', id: 'save', gain: I.food + '+10%' },
]
export const lv = (s: Save, id: RoomId) => s.rooms.find((r) => r.id === id)?.lv ?? 0
export const pairOn = (s: Save, id: string) => { const p = PAIRS.find((q) => q.id === id)!, a = s.rooms.find((r) => r.id === p.a)?.slot, b = s.rooms.find((r) => r.id === p.b)?.slot; return a !== undefined && b !== undefined && NEAR.some(([x, y]) => (x === a && y === b) || (x === b && y === a)) }

/** at＝在哪裡遇得到：[章, 關]；沒寫關卡的是自由覓食或每日遠征 */
export const ALBUM: { id: string; name: string; fact: string; at: [0 | 1 | 2, number | 'free' | 'day'] }[] = [
  { id: 'seed', at: [0, 0], name: '草籽', fact: '收穫蟻的存糧' }, { id: 'dew', at: [0, 0], name: '蜜露', fact: '蚜蟲給的糖水' }, { id: 'crumb', at: [0, 1], name: '碎屑', fact: '比一隻工蟻還重' },
  { id: 'leg', at: [0, 1], name: '蚱蜢腿', fact: '一跳二十倍身長' }, { id: 'cookie', at: [0, 2], name: '餅乾角', fact: '甜味會一路傳開' }, { id: 'berry', at: [0, 3], name: '野莓果肉', fact: '每小粒都有一顆籽' },
  { id: 'cocoon', at: [0, 'day'], name: '蟻繭', fact: '不是蛋，是蛹' }, { id: 'sugar', at: [1, 0], name: '方糖', fact: '夠全巢吃好幾天' }, { id: 'cheese', at: [1, 1], name: '起司塊', fact: '洞是發酵的氣泡' }, { id: 'nut', at: [1, 'free'], name: '花生', fact: '鑽進土裡長大' },
  { id: 'spider', at: [0, 3], name: '跳蛛', fact: '八隻眼，不結網' }, { id: 'antlion', at: [0, 2], name: '蟻獅', fact: '長大會變蟻蛉' }, { id: 'rival', at: [0, 2], name: '灰敵蟻', fact: '碰碰觸角就認得' }, { id: 'beetle', at: [1, 2], name: '步行蟲', fact: '背甲咬不穿' },
  { id: 'robot', at: [1, 1], name: '掃地機器人', fact: '會走路的房子' }, { id: 'giant', at: [0, 'free'], name: '巨人的鞋', fact: '一步抵螞蟻百步' }, { id: 'bridge', at: [1, 0], name: '蟻橋', fact: '用身體搭的橋' }, { id: 'flip', at: [1, 2], name: '四腳朝天', fact: '翻倒就爬不起來' },
  { id: 'petal', at: [2, 0], name: '花瓣', fact: '顏色是給蜜蜂看的' }, { id: 'raft', at: [2, 0], name: '花瓣浮橋', fact: '紅火蟻抱團漂浮' }, { id: 'bigdrop', at: [2, 0], name: '大雨滴', fact: '一滴比螞蟻重十倍' },
  { id: 'aphid', at: [2, 1], name: '蚜蟲', fact: '螞蟻養的乳牛' }, { id: 'lady', at: [2, 2], name: '瓢蟲', fact: '一天吃五十隻蚜蟲' }, { id: 'princess', at: [2, 3], name: '新蟻后', fact: '翅膀一生只用一次' },
]
