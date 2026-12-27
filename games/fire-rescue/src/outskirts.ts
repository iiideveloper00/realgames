// 「城外」三關的平面圖與劇本參數。座標單位公尺；x 向東、z 向南。動作在 game/ops.ts，佈景在 render/places.ts。
import type { PropDef } from './sim/level.ts'
import type { MissionDef } from './missions.ts'
const P = (t: string, x: number, z: number, r = 0, o: Partial<PropDef> = {}): PropDef => ({ t, x, z, r, ...o }), B = (x: number, z: number, w: number, d: number, h: number) => P('block', x, z, 0, { w, d, h })
/** 任務六：地下停車場。電動車一直復燃，用絞盤拖出來泡水 */
export const M6: MissionDef = {
  drive: { seed: 103, len: 760, rain: 0, dense: 1 }, id: 'park', no: '六', title: '電動車火警', place: '青山社區・地下一樓', street: 'park', radio: '電動車燒起來了！', need: 2, par: 200, reward: 6, hose: 48,
  level: {
    id: 'park', w: 44, d: 22, h: 2.9, growth: 0.5, prerun: 26, maxBurn: 60,
    rooms: [
      { id: 'ramp', x: 0.5, z: 7, w: 16, d: 10, h: 4.2, floor: 'concrete', wall: 'concrete', out: true },
      { id: 'hA', x: 16.75, z: 2.5, w: 8, d: 17, floor: 'concrete', wall: 'concrete', name: '停車區', lamp: 'tube' }, { id: 'hB', x: 24.75, z: 2.5, w: 8, d: 17, floor: 'concrete', wall: 'concrete', name: '停車區', lamp: 'tube' }, { id: 'hC', x: 32.75, z: 2.5, w: 8, d: 17, floor: 'concrete', wall: 'concrete', name: '停車區', lamp: 'tube' },
      { id: 'lobby', x: 41, z: 7.5, w: 2.5, d: 4.5, h: 2.6, floor: 'tile', wall: 'tile', name: '電梯間', lamp: 'round' }, { id: 'booth', x: 41, z: 13, w: 2.5, d: 4, h: 2.6, floor: 'tile', wall: 'plaster', name: '管理室', lamp: 'round' },
    ],
    doors: [{ id: 'mouth', x: 16.625, z: 11, ax: 'z', w: 7, h: 2.6, kind: 'gap', out: true }, { id: 'lift', x: 40.875, z: 10, ax: 'z', w: 1, kind: 'steel' }, { id: 'booth', x: 40.875, z: 14.75, ax: 'z', w: 0.9, kind: 'wood' }], wins: [],
    props: [
      P('ev', 31, 11), P('bath', 12.1, 11), B(4.75, 11, 8, 2.5, 3), B(12.1, 13, 0.25, 0.25, 1), B(12.6, 7.2, 0.6, 0.4, 1.9),
      ...[7.5, 14.5].flatMap((z) => [P('pillar', 24.75, z), P('pillar', 32.75, z)]),
      P('carx', 18.66, 5.1, 90, { v: 1 }), P('carx', 26.52, 5, 90, { v: 2 }), P('car', 31.76, 5.1, 90, { v: 0 }), P('car', 34.38, 4.9, 90, { v: 3 }), P('carx', 39.62, 5, 90, { v: 6 }), P('carx', 21.28, 16.9, 270, { v: 4 }), P('car', 29.14, 17, 270, { v: 7 }), P('carx', 37, 16.9, 270, { v: 1 }),
      P('scooter', 17.6, 18.9, 0), P('scooter', 40, 13.3, 90, { v: 1 }), P('boxes2', 23.6, 3), P('ext', 40.6, 8.6, 0, { v: 1 }), P('hydrant', 24.75, 2.75), P('boxes', 34.4, 18.8),
      P('exitsign', 41.05, 10, 90), P('plant', 43.1, 7.9), P('bench', 42.6, 11.7, 180, { w: 1.4, d: 0.5 }), P('desk', 42.6, 13.35), P('chair', 42.5, 14.1, 180), P('tv', 43.2, 15.6, 270, { w: 1 }), P('locker', 42.2, 16.7, 180), P('slips', 41.6, 15.6, 20),
    ],
    victims: [{ id: 'clerk', kind: 'adult', x: 37.4, z: 9.2, r: 70, state: 'down', name: '李小姐', life: 320, look: 3 }, { id: 'agong', kind: 'elder', x: 42.4, z: 9.3, r: 250, state: 'sit', name: '阿公', life: 420, look: 1 }, { id: 'pet', kind: 'cat', x: 42.9, z: 14.9, r: 240, state: 'sit', name: '管理室的貓', life: 480, hidden: true }],
    ignite: [{ x: 31, z: 11, r: 1.6, burn: 0.9 }, { x: 31.8, z: 6.2, r: 0.5, burn: 0.5 }], pre: { hA: { s: 0.7, T: 90, dens: 0.6 }, hB: { s: 1.15, T: 190, dens: 0.95 }, hC: { s: 1.15, T: 170, dens: 0.95 } },
    spawn: { x: 14.2, z: 14.6, yaw: -1.25 }, exits: [{ x: 0.5, z: 7, w: 15.5, d: 10 }],
  },
}
/** 任務七：山區民宿。沒有消防栓，自己把溪水拉過來 */
export const M7: MissionDef = {
  weather: 'wind', drive: { seed: 131, len: 700, rain: 0, dense: 0.55 }, id: 'inn', no: '七', title: '山霧民宿', place: '青嵐溪・山霧民宿', street: 'inn', radio: '這裡沒有消防栓！', need: 3, par: 270, reward: 7, hose: 42, fire: true,
  level: {
    id: 'inn', w: 27, d: 28, h: 2.85, growth: 0.55, prerun: 34, maxBurn: 42,
    rooms: [
      { id: 'yard', x: 0.5, z: 14.5, w: 26, d: 13, h: 9, floor: 'soil', wall: 'plank', out: true, skin: [2.9, 21.6, 3.05] },
      { id: 'lob', x: 9.5, z: 9, w: 5, d: 5.25, floor: 'wood', wall: 'plank', name: '玄關', lamp: 'round' }, { id: 'din', x: 3, z: 9, w: 6.25, d: 5.25, floor: 'wood', wall: 'plank', name: '餐廳', lamp: 'round' }, { id: 'kit', x: 3, z: 2, w: 6.25, d: 6.75, floor: 'tile', wall: 'tile', name: '廚房', lamp: 'tube' },
      { id: 'cor', x: 9.5, z: 7, w: 12, d: 1.75, floor: 'wood', wall: 'plank', name: '走廊', lamp: 'tube' }, { id: 'r1', x: 9.5, z: 2, w: 5.5, d: 4.75, floor: 'wood', wall: 'plank', name: '杉房', lamp: 'round' }, { id: 'r2', x: 15.25, z: 2, w: 6.25, d: 4.75, floor: 'wood', wall: 'plank', name: '楓房', lamp: 'round' }, { id: 'r3', x: 14.75, z: 9, w: 6.75, d: 5.25, floor: 'wood', wall: 'plank', name: '櫻房', lamp: 'round' },
    ],
    doors: [
      { id: 'front', x: 12, z: 14.375, ax: 'x', w: 1.25, kind: 'wood', out: true }, { id: 'ld', x: 9.375, z: 11.5, ax: 'z', w: 1.75, h: 2.3, kind: 'gap' }, { id: 'dk', x: 6, z: 8.875, ax: 'x', w: 1, kind: 'wood' }, { id: 'lc', x: 12, z: 8.875, ax: 'x', w: 1.75, h: 2.3, kind: 'gap' },
      { id: 'c1', x: 12, z: 6.875, ax: 'x', w: 1, kind: 'wood' }, { id: 'c2', x: 17.25, z: 6.875, ax: 'x', w: 1, kind: 'wood', locked: true }, { id: 'c3', x: 17, z: 8.875, ax: 'x', w: 1, kind: 'wood', open: true },
    ],
    wins: [{ x: 5.75, z: 14.375, ax: 'x', w: 2.25, sill: 0.9 }, { x: 18.5, z: 14.375, ax: 'x', w: 2.25, sill: 0.9 }, { x: 12, z: 1.875, ax: 'x', w: 1.75, sill: 0.9 }, { x: 18.5, z: 1.875, ax: 'x', w: 1.75, sill: 0.9 }, { x: 2.875, z: 5, ax: 'z', w: 1.25, sill: 1.15 }],
    props: [
      B(6.6, 24.2, 8, 2.5, 3), B(25.6, 26.4, 0.25, 0.25, 2), ...[7.6, 16.4, 21].map((x) => B(x, 15.92, 0.25, 0.25, 2)),
      P('logs', 19.7, 14.85), P('logs', 23.6, 17.2, 90), P('logs', 3.6, 14.85), P('logs', 17.8, 25.6), P('logs', 14.4, 20.4, 90), P('bench', 8.9, 15.1), P('plant', 14.4, 15), P('plant', 10.3, 15),
      P('counter', 10.1, 12.6, 90, { w: 1.6 }), P('photos', 9.5, 9.8, 90, { v: 1 }), P('shoe', 13.9, 13.95, 180), P('rug', 12, 11.6, 90), P('sofa1', 14, 10.3, 270), P('clock', 13.6, 9, 0), P('slips', 11, 13.3, 30),
      P('dining', 5, 11, 90), P('chair', 4.1, 10.7, 90), P('chair', 5.9, 11.3, 270), P('dining', 5.2, 13.2), P('chair', 4.2, 13.2, 90), P('altar', 8.2, 9.3), P('plant', 3.4, 9.4), P('pic', 3, 12.2, 90, { v: 2 }), P('curtain', 5.75, 14.1, 180, { v: 1, w: 2.25 }),
      P('stove', 5, 2.35), P('hood', 5, 2.35), P('counter', 3.7, 2.35), P('sink', 6.2, 2.35), P('counter', 7.3, 2.35), P('cabinet', 6.6, 2.2, 0, { v: 1 }), P('fridge', 8.85, 3.2, 270), P('gas', 8.95, 4.3), P('table', 5.6, 5.4, 0, { w: 1.6, d: 0.8, h: 0.8 }), P('shelf', 3.2, 7.6, 90), P('boxes2', 8.8, 8.3),
      P('bed', 13.9, 3.2, 0), P('ward', 10.25, 2.4), P('desk', 14.6, 5.9, 270), P('curtain', 12, 2.15, 0, { v: 1, w: 1.75 }), P('pic', 9.5, 5.2, 90, { v: 0 }), P('slips', 12.2, 4.8, 60, { v: 1 }),
      P('bed', 20.4, 3.2, 0), P('bed1', 16, 3.2, 0), P('ward', 20.8, 6.4, 180), P('curtain', 18.5, 2.15, 0, { v: 1, w: 1.75 }), P('toys', 18.6, 4.6), P('pic', 15.25, 5.6, 90, { v: 3 }),
      P('bed', 20.4, 10.2, 0), P('bed', 20.4, 13, 180), P('ward', 15.2, 12.8, 90), P('table', 17.6, 12.8, 0), P('curtain', 18.5, 14.1, 180, { v: 1, w: 2.25 }), P('exitsign', 12, 9.05, 0), P('ext', 9.8, 8.4, 0, { v: 1 }), P('rug', 16.2, 7.9), P('bench', 14.6, 7.3, 0, { w: 1.5, d: 0.5 }), P('boxes2', 19.6, 7.4),
    ],
    victims: [
      { id: 'boss', kind: 'adult', x: 7.2, z: 6.6, r: 200, state: 'down', name: '老闆娘', life: 380, look: 5 }, { id: 'hiker', kind: 'adult', x: 11.6, z: 3.7, r: 40, state: 'down', name: '登山客', life: 420, look: 6 }, { id: 'girl', kind: 'child', x: 18.8, z: 5.6, r: 200, state: 'sit', name: '小禾', life: 420, look: 1 },
      { id: 'shiba', kind: 'dog', x: 8.5, z: 13.5, r: 140, state: 'sit', name: '柴犬', life: 520, look: 1, hidden: true },
    ],
    ignite: [{ x: 20.4, z: 12.4, r: 0.6, burn: 0.9 }, { x: 17.6, z: 12.8, r: 0.5, burn: 0.7 }, { x: 16.4, z: 7.9, r: 0.8, burn: 0.7 }], late: [{ x: 19.7, z: 14.85, r: 0.35, burn: 0.7 }], pre: { lob: { s: 0.7, T: 85, dens: 0.6 }, cor: { s: 1.25, T: 185, dens: 0.95 }, r3: { s: 1, T: 260, dens: 0.9 } },
    spawn: { x: 12, z: 20.4, yaw: 0, pitch: -0.02 }, exits: [{ x: 0.5, z: 16.5, w: 26, d: 11 }],
  },
}
/** 任務八：隧道。開風機、派隊友、把油罐車拖出來 */
export const M8: MissionDef = {
  drive: { seed: 167, len: 860, rain: 0, dense: 0.8 }, id: 'tunnel', no: '八', title: '青嵐隧道', place: '台 119 線・青嵐隧道', street: 'tunnel', radio: '全部隊伍，進隧道！', need: 3, par: 240, reward: 9, hose: 60,
  level: {
    id: 'tunnel', w: 62.5, d: 11, h: 5.2, growth: 0.45, prerun: 24, maxBurn: 60,
    rooms: [
      { id: 'mouth', x: 0.5, z: 0.5, w: 19, d: 10, h: 5.2, floor: 'asphalt', wall: 'concrete', out: true, skin: [0, 0, 0] },
      ...[0, 1, 2, 3].map((i) => ({ id: 't' + i, x: 19.75 + i * 10.5, z: 0.5, w: 10.5, d: 10, floor: 'asphalt' as const, wall: 'tile' as const, name: '隧道', lamp: 'none' as const })),
    ],
    doors: [{ id: 'mouth', x: 19.625, z: 5.5, ax: 'z', w: 10, h: 5.15, kind: 'gap', out: true }], wins: [],
    props: [
      B(5.2, 2.5, 8, 2.5, 3), B(4.9, 8, 8, 2.5, 3), B(21.4, 0.7, 0.75, 0.4, 1.7), P('tanker', 45, 8), P('car', 40.5, 3, 0, { v: 2 }), P('car', 46, 3, 0, { v: 1 }), P('car', 35, 3, 0, { v: 7 }), P('car', 52.5, 8, 0, { v: 4 }), P('carx', 29.4, 2.9, 0, { v: 0 }), P('carx', 59.2, 8, 0, { v: 3 }), P('carx', 57.4, 3, 0, { v: 5 }), P('boxes2', 38, 1.4), P('ext', 36.9, 0.85, 0, { v: 1 }),
    ],
    victims: [{ id: 'driver', kind: 'adult', x: 49.6, z: 3.1, r: 60, state: 'down', name: '司機大哥', life: 340, look: 7 }, { id: 'ama', kind: 'elder', x: 55.6, z: 9.5, r: 200, state: 'sit', name: '阿嬤', life: 440, look: 0 }, { id: 'kid', kind: 'child', x: 60.7, z: 4.4, r: 250, state: 'sit', name: '小宇', life: 480 }],
    ignite: [{ x: 40.5, z: 3, r: 1, burn: 0.9 }, { x: 52.5, z: 8, r: 0.9, burn: 0.7 }], pre: { t0: { s: 1.3, T: 90, dens: 0.6 }, t1: { s: 2.3, T: 210, dens: 1 }, t2: { s: 2.7, T: 260, dens: 1.1 }, t3: { s: 2.5, T: 170, dens: 1 } },
    spawn: { x: 12.6, z: 5.6, yaw: -Math.PI / 2, pitch: 0 }, exits: [{ x: 0.5, z: 0.5, w: 18.5, d: 10 }],
  },
}
export const OUTER = ['park', 'inn', 'tunnel']
