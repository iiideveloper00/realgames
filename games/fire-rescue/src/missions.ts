// 三個任務的平面圖、受困者與劇本參數。座標單位公尺；x 向東、z 向南。
import type { LevelDef, PropDef } from './sim/level.ts'
import { M6, M7, M8 } from './outskirts.ts'
export interface MissionDef { cushion?: 'alley' | 'mall'; harbor?: boolean; ridge?: 'cabin' | 'village'; variant?: number; boom?: 'family' | 'roof'; /** 從車庫開出去兜風：哪一台 */ joy?: 'pump' | 'ladder' | 'rescue'; /** 雲梯救援：高樓外牆 */ tower?: { seed: number }; /** 車禍救援 */ crash?: { seed: number; hard?: boolean }; weather?: 'clear' | 'rain' | 'storm' | 'wind'; /** 趕赴路段 */ drive?: { seed: number; len: number; rain: number; dense: number }; id: string; no: string; title: string; place: string; radio: string; level: LevelDef; need: number; par: number; reward: number; street: 'home' | 'stair' | 'yard' | 'station' | 'park' | 'inn' | 'tunnel'; hose: number; /** 還要把火滅掉 */ fire?: boolean; /** 救出 after 人後全員撤離倒數 */ evac?: { after: number; sec: number; who: string; flare?: LevelDef['ignite'] } }
const P = (t: string, x: number, z: number, r = 0, o: Partial<PropDef> = {}): PropDef => ({ t, x, z, r, ...o })
export const M1: MissionDef = {
  id: 'kitchen', no: '一', title: '廚房火警', place: '老街 27 號・一樓住家', street: 'home',
  radio: '阿嬤受困', need: 1, par: 160, reward: 3, hose: 31, fire: true,
 
  level: {
    id: 'kitchen', w: 16, d: 28, h: 2.8, growth: 0.85, prerun: 34,
    rooms: [
      { id: 'street', x: 0.5, z: 16.25, w: 15, d: 11, h: 9, floor: 'asphalt', wall: 'facade', out: true },
      { id: 'living', x: 3, z: 10, w: 6, d: 6, floor: 'terrazzo', wall: 'plaster', name: '客廳', lamp: 'round' },
      { id: 'dining', x: 3, z: 6, w: 6, d: 3.75, floor: 'terrazzo', wall: 'plaster', name: '飯廳', lamp: 'tube' },
      { id: 'kitchen', x: 3, z: 1.5, w: 6, d: 4.25, floor: 'tile', wall: 'tile', name: '廚房', lamp: 'tube' },
      { id: 'bed', x: 9.25, z: 6, w: 4.25, d: 4.5, floor: 'wood', wall: 'plaster', name: '臥室', lamp: 'round' },
    ],
    doors: [
      { id: 'front', x: 5, z: 16.125, ax: 'x', w: 1, kind: 'steel', out: true }, { id: 'arch', x: 6, z: 9.875, ax: 'x', w: 1.75, h: 2.3, kind: 'gap' },
      { id: 'kit', x: 5.25, z: 5.875, ax: 'x', w: 1, kind: 'wood' }, { id: 'bed', x: 9.125, z: 7.25, ax: 'z', w: 1, kind: 'wood' },
    ],
    wins: [{ x: 7, z: 1.375, ax: 'x', w: 1.5, sill: 1.15, top: 2.1 }, { x: 7.4, z: 16.125, ax: 'x', w: 1.75, sill: 0.9, top: 2.2 }, { x: 13.625, z: 8.5, ax: 'z', w: 1.25, sill: 0.95, top: 2.1 }],
    props: [
      P('stove', 7, 1.85), P('counter', 5.9, 1.85), P('counter', 4.9, 1.85), P('sink', 3.75, 1.85), P('counter', 8.35, 1.85), P('hood', 7, 1.85), P('cabinet', 5.4, 1.7, 0, { v: 2 }), P('cabinet', 8.3, 1.7, 0, { v: 1 }), P('fridge', 8.6, 3.2, 270), P('gas', 8.7, 4.6), P('table', 4, 4.4, 0, { w: 0.8, d: 0.6, h: 0.75 }), P('curtain', 7, 1.62, 0, { w: 0, d: 0 }),
      P('dining', 4.3, 8.4, 90), P('chair', 4.3, 7.35, 0), P('chair', 4.95, 8.6, 270), P('chair', 3.65, 8.4, 90), P('shelf', 3.35, 7.2, 90), P('altar', 8.2, 9.4, 180), P('plant', 3.4, 9.3),
      P('sofa', 3.65, 13, 90), P('sofa1', 5.4, 14.9, 180), P('table', 5.3, 13, 90), P('rug', 5.2, 13, 90), P('tv', 8.65, 13, 270), P('shoe', 6.4, 15.75, 180), P('plant', 8.5, 15.4), P('shelf', 3.3, 10.8, 90), P('pic', 3, 13, 90, { v: 0 }), P('pic', 7.6, 10, 0, { v: 1 }), P('pic', 9, 11.2, 270, { v: 2 }), P('photos', 3, 15, 90, { v: 3 }), P('photos', 8.1, 6, 0, { v: 1 }), P('clock', 3.9, 6, 0), P('slips', 5.6, 15.2, 170), P('slips', 9.9, 8.2, 80, { v: 1 }), P('toys', 7.7, 12.1, 40), P('exitsign', 0, 0, 0, { v: -1 }),
      P('bed', 12, 9.2, 180), P('ward', 12.4, 6.45), P('desk', 10.2, 10.1, 180), P('chair', 10.2, 9.5, 0), P('curtain', 13.4, 8.5, 90, { v: 1 }), P('pic', 9.25, 9.2, 90, { v: 3 }),
      P('scooter', 11, 17.1, 0), P('scooter', 12.2, 17.2, 0, { v: 1 }), P('plant', 3.3, 16.7), P('plant', 7.4, 16.6), P('hydrant', 1.2, 17.3, 90), P('boxes', 6.95, 18, 14), P('boxes2', 6.7, 6.6, 0),
    ].filter((p) => p.v !== -1),
    victims: [{ id: 'ama', kind: 'elder', x: 11.2, z: 7.6, r: 200, state: 'sit', name: '阿嬤', life: 230 }, { id: 'cat', kind: 'cat', x: 7.9, z: 10.6, r: 60, state: 'sit', name: '橘貓', life: 400, hidden: true }],
    ignite: [{ x: 7, z: 1.85, r: 0.35, burn: 0.8 }], late: [{ x: 6.95, z: 18.1, r: 0.4, burn: 0.95 }, { x: 6.7, z: 6.6, r: 0.5, burn: 0.7 }],
    spawn: { x: 5.25, z: 21.6, yaw: 0.03, pitch: -0.09 }, exits: [{ x: 0.5, z: 17, w: 15, d: 10.5 }],
  },
}
export const M2: MissionDef = {
  drive: { seed: 11, len: 640, rain: 0, dense: 0.8 }, id: 'apartment', no: '二', title: '公寓濃煙', place: '安和社區・三樓', street: 'stair',
  radio: '3樓・3人', need: 3, par: 270, reward: 4, hose: 29,
 
  level: {
    id: 'apartment', w: 26, d: 16, h: 2.7, growth: 0.5, prerun: 60,
    rooms: [
      { id: 'stair', x: 0.5, z: 6.5, w: 3.25, d: 4.75, floor: 'terrazzo', wall: 'plaster', name: '樓梯間', lamp: 'round' },
      { id: 'cor1', x: 4, z: 8, w: 9.5, d: 1.75, floor: 'terrazzo', wall: 'tile', name: '走廊', lamp: 'tube' }, { id: 'cor2', x: 13.5, z: 8, w: 9.5, d: 1.75, floor: 'terrazzo', wall: 'tile', name: '走廊', lamp: 'tube' },
      { id: 'aL', x: 4, z: 3.5, w: 5, d: 4.25, floor: 'tile', wall: 'plaster', name: '甲戶客廳', lamp: 'round' }, { id: 'aB', x: 9.25, z: 3.5, w: 3.5, d: 4.25, floor: 'wood', wall: 'plaster', name: '甲戶臥室', lamp: 'round' },
      { id: 'bL', x: 13, z: 3.5, w: 5.5, d: 4.25, floor: 'wood', wall: 'plaster', name: '乙戶客廳', lamp: 'round' }, { id: 'bB', x: 18.75, z: 3.5, w: 4.25, d: 4.25, floor: 'wood', wall: 'plaster', name: '乙戶臥室', lamp: 'round' },
      { id: 'cL', x: 4, z: 10, w: 6, d: 4.5, floor: 'tile', wall: 'plaster', name: '丙戶客廳', lamp: 'round' }, { id: 'dL', x: 14, z: 10, w: 5, d: 4.5, floor: 'wood', wall: 'plaster', name: '丁戶客廳', lamp: 'round' }, { id: 'dB', x: 19.25, z: 10, w: 3.75, d: 4.5, floor: 'wood', wall: 'plaster', name: '丁戶臥室', lamp: 'round' },
    ],
    doors: [
      { id: 'fire', x: 3.875, z: 8.875, ax: 'z', w: 1, kind: 'steel' }, { id: 'A', x: 6, z: 7.875, ax: 'x', w: 1, kind: 'steel', locked: true }, { id: 'Ab', x: 9.125, z: 5.5, ax: 'z', w: 0.9, kind: 'wood' },
      { id: 'B', x: 15, z: 7.875, ax: 'x', w: 1, kind: 'wood', open: true }, { id: 'Bb', x: 18.625, z: 5.75, ax: 'z', w: 0.9, kind: 'wood' }, { id: 'C', x: 7.5, z: 9.875, ax: 'x', w: 1, kind: 'wood' },
      { id: 'D', x: 15.5, z: 9.875, ax: 'x', w: 1, kind: 'wood', locked: true }, { id: 'Db', x: 19.125, z: 12.75, ax: 'z', w: 0.9, kind: 'wood', open: true },
    ],
    wins: [{ x: 0.375, z: 8.8, ax: 'z', w: 1, sill: 1.1, top: 2 }, { x: 6, z: 3.375, ax: 'x', w: 1.75, sill: 0.9 }, { x: 11, z: 3.375, ax: 'x', w: 1.25, sill: 0.9 }, { x: 16, z: 3.375, ax: 'x', w: 2, sill: 0.9 }, { x: 21, z: 3.375, ax: 'x', w: 1.5, sill: 0.9 }, { x: 7, z: 14.625, ax: 'x', w: 1.75, sill: 0.9 }, { x: 16.5, z: 14.625, ax: 'x', w: 1.75, sill: 0.9 }, { x: 21, z: 14.625, ax: 'x', w: 1.25, sill: 0.9 }],
    props: [
      P('shoe', 9, 8.2), P('bike', 11.6, 8.25), P('boxes2', 20.5, 8.3), P('boxes2', 21.2, 8.3), P('ext', 4.3, 9.55, 0, { v: 1 }), P('exitsign', 4.05, 8.875, 90), P('shoe', 17.6, 9.55, 180), P('plant', 13.2, 9.5),
      P('sofa', 4.7, 5.3, 90), P('table', 6, 5.3, 90), P('tv', 8.6, 4.4, 270), P('dining', 7.2, 6.6, 90, { w: 0.9, d: 0.75 }), P('curtain', 6, 3.65, 0, { v: 1 }), P('pic', 4, 6.8, 90, { v: 0 }), P('photos', 9, 6.6, 270, { v: 0 }), P('slips', 6.2, 7.3, 190), P('shelf', 8.5, 3.75),
      P('bed', 11.7, 4.7, 0), P('ward', 10.1, 7.4, 180), P('curtain', 11, 3.65, 0, { v: 1, w: 1.25 }), P('pic', 12.75, 6.4, 270, { v: 2 }),
      P('sofa', 13.7, 5, 90), P('table', 15.2, 5, 90), P('rug', 15.2, 5), P('tv', 18.1, 4.4, 270), P('shelf', 13.5, 7.4, 180), P('curtain', 16, 3.65, 0, { w: 2 }), P('dining', 17, 6.5), P('chair', 16.4, 5.85), P('pic', 13, 6.4, 90, { v: 3 }), P('photos', 16.9, 7.75, 180, { v: 2 }), P('slips', 14.8, 7, 170, { v: 2 }), P('desk', 13.8, 3.85),
      P('bed', 21.9, 4.7, 0), P('ward', 19.6, 3.85), P('desk', 19.8, 7.4, 180), P('curtain', 21, 3.65, 0, { v: 1 }), P('pic', 23, 6.6, 270, { v: 0 }),
      P('sofa', 4.7, 12.3, 90), P('table', 6, 12.3, 90), P('tv', 9.55, 12.3, 270), P('dining', 7.9, 13.8), P('counter', 4.6, 14.15, 180), P('sink', 5.6, 14.15, 180), P('fridge', 9.55, 14, 270), P('plant', 9.5, 10.5), P('pic', 4, 11, 90, { v: 1 }), P('clock', 9, 10, 0), P('slips', 7.6, 10.6, 10, { v: 1 }), P('curtain', 7, 14.35, 180, { v: 1 }),
      P('sofa', 16.6, 14, 180), P('tv', 14.4, 12.4, 90), P('rug', 16.4, 12.4), P('shelf', 18.6, 10.2), P('toys', 15.4, 13.4), P('curtain', 16.5, 14.4, 180, { v: 1 }),
      P('bed1', 22.3, 11.1, 0), P('ward', 20.3, 10.35), P('desk', 20, 14.1, 180), P('toys', 21.2, 12.8), P('pic', 23, 12.8, 270, { v: 1 }), P('curtain', 21, 14.4, 180, { v: 1, w: 1.25 }),
    ],
    weak: [{ x: 15.75, z: 11.25, w: 2.25, d: 1.75 }],
    victims: [
      { id: 'agong', kind: 'elder', x: 10, z: 5.3, r: 90, state: 'sit', name: '阿公', life: 420, look: 1 }, { id: 'ming', kind: 'adult', x: 20.4, z: 5.8, r: 20, state: 'down', name: '林先生', life: 300 },
      { id: 'kid', kind: 'child', x: 21.1, z: 11.4, r: 270, state: 'sit', name: '小宇', life: 330, hidden: true }, { id: 'dog', kind: 'dog', x: 8.9, z: 11.2, r: 200, state: 'sit', name: '黑狗', life: 460, hidden: true },
    ],
    ignite: [{ x: 13.7, z: 5, r: 0.5, burn: 0.9 }, { x: 16, z: 3.65, r: 0.4, burn: 0.8 }, { x: 17.6, z: 12.4, r: 0.4, burn: 0.25 }],
    pre: { dL: { s: 0.5, T: 160, dens: 0.6 } },
    spawn: { x: 1.6, z: 9.3, yaw: -Math.PI / 2 }, exits: [{ x: 0.5, z: 6.5, w: 3.25, d: 4.75 }],
  },
}
export const M3: MissionDef = {
  weather: 'rain', drive: { seed: 29, len: 780, rain: 0.75, dense: 1.05 }, id: 'warehouse', no: '三', title: '倉庫爆燃', place: '港東倉儲・三號倉', street: 'yard',
  radio: '小心爆燃！', need: 3, par: 330, reward: 6, hose: 52, evac: { after: 2, sec: 80, who: 'w3' },
 
  level: {
    id: 'warehouse', w: 35, d: 31, h: 6, growth: 0.62, prerun: 45,
    rooms: [
      { id: 'yard', x: 0.5, z: 20.25, w: 34, d: 10, h: 9, floor: 'asphalt', wall: 'steel', out: true },
      { id: 'nw', x: 1, z: 1, w: 11, d: 9.5, floor: 'concrete', wall: 'steel', name: '貨架區', lamp: 'high' }, { id: 'ne', x: 12, z: 1, w: 11, d: 9.5, floor: 'concrete', wall: 'steel', name: '貨架區', lamp: 'high' },
      { id: 'sw', x: 1, z: 10.5, w: 11, d: 9.5, floor: 'concrete', wall: 'steel', name: '卸貨區', lamp: 'high' }, { id: 'se', x: 12, z: 10.5, w: 11, d: 9.5, floor: 'concrete', wall: 'steel', name: '卸貨區', lamp: 'high' },
      { id: 'hall', x: 23.25, z: 8, w: 2, d: 12, h: 2.8, floor: 'concrete', wall: 'plaster', name: '辦公走道', lamp: 'tube' },
      { id: 'store', x: 23.25, z: 1, w: 10.5, d: 6.75, h: 3.2, floor: 'concrete', wall: 'concrete', name: '化學品庫房', lamp: 'tube' },
      { id: 'off1', x: 25.5, z: 14.25, w: 8.25, d: 5.75, h: 2.8, floor: 'tile', wall: 'plaster', name: '辦公室', lamp: 'tube' }, { id: 'off2', x: 25.5, z: 8, w: 8.25, d: 6, h: 2.8, floor: 'tile', wall: 'plaster', name: '監控室', lamp: 'tube' },
    ],
    doors: [
      { id: 'main', x: 6.5, z: 20.125, ax: 'x', w: 3.5, h: 3.5, kind: 'roller', open: true, out: true }, { id: 'side', x: 24.25, z: 20.125, ax: 'x', w: 1, kind: 'steel', out: true }, { id: 'hs', x: 23.125, z: 17, ax: 'z', w: 1, kind: 'steel' },
      { id: 'st', x: 24.25, z: 7.875, ax: 'x', w: 1.1, kind: 'steel' }, { id: 'o1', x: 25.375, z: 17, ax: 'z', w: 0.9, kind: 'wood' }, { id: 'o2', x: 25.375, z: 10.5, ax: 'z', w: 0.9, kind: 'wood', locked: true }, { id: 'hn', x: 23.125, z: 9.25, ax: 'z', w: 1, kind: 'steel' },
    ],
    wins: [{ x: 29.5, z: 20.125, ax: 'x', w: 2, sill: 0.9 }, { x: 33.875, z: 11, ax: 'z', w: 1.75, sill: 0.9 }, { x: 5, z: 0.875, ax: 'x', w: 2.5, sill: 3.8, top: 5 }, { x: 16, z: 0.875, ax: 'x', w: 2.5, sill: 3.8, top: 5 }],
    props: [
      P('rack', 3.4, 2.4), P('rack', 6.2, 2.4), P('rack', 9, 2.4), P('rack', 14, 2.4), P('rack', 16.8, 2.4), P('rack', 19.6, 2.4), P('rack', 3.4, 6.4), P('rack', 6.2, 6.4), P('rack', 9, 6.4), P('rack', 14.6, 6.4), P('rack', 17.4, 6.4), P('rack', 20.2, 6.4),
      P('pillar', 12, 5), P('pillar', 12, 10.5), P('pillar', 12, 16), P('pallet', 2.2, 11.6), P('pallet', 3.7, 11.5), P('pallet', 9.6, 12.4), P('pallet', 15, 11.8, 90), P('pallet', 16.4, 12, 90), P('pallet', 20.6, 11.4), P('pallet', 21.8, 13.2), P('boxes', 14.6, 18.6), P('boxes', 15.9, 18.9), P('boxes2', 2, 15.5), P('forklift', 9.8, 16.4, 20), P('drum', 21.9, 18.6), P('drum', 22.4, 19.2), P('ducts', 12, 10),
      P('drum', 26, 1.8), P('drum', 26.7, 1.8), P('drum', 26.3, 2.5), P('drum', 31.6, 2), P('drum', 32.3, 2), P('pallet', 29, 2), P('pallet', 32.4, 5.6), P('shelf', 23.6, 3.4, 90), P('shelf', 23.6, 4.5, 90), P('locker', 28.2, 7.3, 180), P('locker', 29.2, 7.3, 180), P('boxes', 30.8, 6.9),
      P('desk', 28, 15, 0), P('desk', 30, 15, 0), P('chair', 28, 15.8, 180), P('chair', 30, 15.7, 170), P('shelf', 33.5, 17, 270), P('sofa', 29.6, 19.2, 180), P('plant', 32.9, 19.4), P('fridge', 26, 19.4, 180), P('pic', 33.75, 18.4, 270, { v: 2 }),
      P('desk', 31.6, 8.5), P('desk', 32.9, 8.5), P('tv', 29.6, 8.35), P('locker', 26.4, 8.4), P('locker', 27.4, 8.4), P('chair', 31.7, 9.4, 180), P('sofa', 29, 13.4, 180), P('boxes', 26.5, 13.3), P('exitsign', 24.25, 19.95, 180), P('ext', 23.5, 18.4, 0, { v: 1 }),
      P('pallet', 12.5, 21.4), P('forklift', 15.6, 22.4, 100, { w: 0, d: 0 }), P('hydrant', 32.5, 20.9), P('drum', 19.2, 20.9), P('drum', 20, 21),
    ].filter((p) => !(p.t === 'forklift' && p.r === 100)),
    victims: [
      { id: 'w1', kind: 'adult', x: 11.2, z: 8.6, r: 120, state: 'down', name: '搬運員阿凱', life: 300, look: 2 }, { id: 'w2', kind: 'adult', x: 32.8, z: 3.6, r: 250, state: 'down', name: '庫管小芳', life: 340, look: 3 },
      { id: 'w3', kind: 'adult', x: 31.4, z: 11.2, r: 180, state: 'sit', name: '警衛老吳', life: 600, look: 4, hidden: true },
    ],
    ignite: [{ x: 9, z: 2.4, r: 0.6, burn: 0.8 }, { x: 14.6, z: 6.4, r: 0.5, burn: 0.6 }, { x: 26.3, z: 1.9, r: 0.4, burn: 0.25 }],
    pre: { store: { T: 430, s: 2.7, o2: 0.3, gas: 0.85, dens: 1.2 }, hall: { s: 0.3, T: 60, dens: 0.4 } },
    spawn: { x: 6.5, z: 25.6, yaw: 0 }, exits: [{ x: 0.5, z: 21, w: 34, d: 9 }],
  },
}
/** 任務四：雲梯。場景由 seed 產生，level 只是佔位 */
export const M4: MissionDef & { tower: { seed: number }; drive: NonNullable<MissionDef['drive']> } = { id: 'tower', no: '四', title: '雲梯救援', place: '河堤大樓・九層', radio: '窗口有人！', level: M1.level, need: 6, par: 135, reward: 3, street: 'home', hose: 0, tower: { seed: 7 }, drive: { seed: 41, len: 700, rain: 0, dense: 1 } }
/** 任務五：車禍。場景由 seed 產生 */
export const M5: MissionDef & { crash: { seed: number }; drive: NonNullable<MissionDef['drive']> } = { id: 'crash', no: '五', title: '車禍救援', place: '中山路', radio: '車內受困', level: M1.level, need: 3, par: 100, reward: 3, street: 'home', hose: 0, crash: { seed: 7 }, drive: { seed: 77, len: 700, rain: 0, dense: 1.1 } }
export { M6, M7, M8 }
// 回到公寓。第一人抵達樓梯間才引燃走廊另一端，第二趟要在倒數內穿過危樓。
export const M9: MissionDef = {
  id: 'relay', no: '九', title: '雙戶急援', place: '安和社區・五樓', street: 'stair',
  radio: '兩戶受困', need: 2, par: 240, reward: 6, hose: 29,
  evac: { after: 1, sec: 120, who: 'kid', flare: [{ x: 12, z: 8.25, r: 0.35, burn: 0.88 }] },
  level: {
    ...M2.level, victims: [M2.level.victims[0], M2.level.victims[2]],
    props: [...M2.level.props.filter(p => p.t !== 'bike'), P('boxes2', 12, 8.25)],
    ignite: M2.level.ignite.slice(0, 2),
  },
}
export const M10: MissionDef = {
  id:'pipes', no:'十', title:'接通水線', place:'安和社區・機房', street:'stair',
  radio:'', need:0, par:45, reward:4, hose:29,
  level:{...M2.level, victims:[], spawn:{x:5.1,z:8.9,yaw:-Math.PI/2,pitch:-0.06}},
}
export const M11: MissionDef = {
  ...M10, id:'family', no:'十一', title:'三樓一家', place:'安和社區・三樓',
  boom:'family', tower:{seed:11}, need:3, par:95, reward:5,
}
export const M12: MissionDef = {
  ...M11, id:'roof', no:'十二', title:'末班雲梯', place:'星港大樓・屋頂',
  boom:'roof', tower:{seed:12}, need:5, par:165, reward:7,
}
export const M13:MissionDef={
  ...M10, id:'cabin', no:'十三', title:'山屋防線', place:'山火前線・松林山屋',
  ridge:'cabin', par:84, reward:6,
}
export const M14:MissionDef={
  ...M13, id:'village', no:'十四', title:'守到天亮', place:'山火前線・溪谷村',
  ridge:'village', par:156, reward:8,
}
export const M15:MissionDef={
  ...M10, id:'harbor', no:'十五', title:'港邊貨輪', place:'星港・貨櫃碼頭',
  harbor:true, need:3, par:210, reward:8, weather:'rain',
}
export const M16:MissionDef={
  ...M10, id:'alley', no:'十六', title:'氣墊接貓', place:'安和老公寓・三樓',
  cushion:'alley', need:2, par:130, reward:6,
}
export const M17:MissionDef={
  ...M10, id:'mall', no:'十七', title:'暮色百貨', place:'星港老百貨・頂樓',
  cushion:'mall', need:5, par:220, reward:9, weather:'wind',
}
export const MISSIONS: MissionDef[] = [M1, M2, M3, M4, M5, M6, M7, M8, M9, M10, M11, M12, M13, M14, M15, M16, M17]
