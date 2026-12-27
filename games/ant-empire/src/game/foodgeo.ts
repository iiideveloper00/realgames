// 食物模型：草籽、蜜露、麵包屑、蚱蜢後腿、餅乾角、野莓果肉
import * as THREE from 'three'
import { chitin } from '../ants/chitin'
import { M, patch, instDepth } from '../world/materials'
import { gen } from '../gen/gen'
import { unpack } from '../gen/pack'

export type FoodKind = 'seed' | 'dew' | 'crumb' | 'leg' | 'cookie' | 'berry' | 'spider' | 'sugar' | 'cheese' | 'nut' | 'cocoon' | 'beetle' | 'petal'
export interface FoodDef { name: string; big: boolean; need: number; slots: number; value: number; r: number; rx: number; rz: number; h: number }
export const FOOD: Record<FoodKind, FoodDef> = {
  seed: { name: '草籽', big: false, need: 1, slots: 0, value: 4, r: 1.4, rx: 0, rz: 0, h: 1 },
  dew: { name: '蜜露', big: false, need: 1, slots: 0, value: 5, r: 1.4, rx: 0, rz: 0, h: 1.2 },
  crumb: { name: '碎屑', big: false, need: 1, slots: 0, value: 2, r: 1.2, rx: 0, rz: 0, h: 1 },
  leg: { name: '蚱蜢腿', big: true, need: 6, slots: 11, value: 20, r: 7, rx: 5.5, rz: 15, h: 3.4 },
  cookie: { name: '餅乾角', big: true, need: 9, slots: 14, value: 30, r: 9.5, rx: 10.5, rz: 9.5, h: 5 },
  berry: { name: '野莓果肉', big: true, need: 9, slots: 14, value: 34, r: 9, rx: 9.5, rz: 9.5, h: 6 },
  spider: { name: '跳蛛', big: true, need: 12, slots: 16, value: 60, r: 11, rx: 13, rz: 16, h: 7 },
  sugar: { name: '方糖', big: true, need: 6, slots: 12, value: 36, r: 8.5, rx: 8, rz: 8, h: 6.4 },
  cheese: { name: '起司', big: true, need: 8, slots: 14, value: 38, r: 9, rx: 10, rz: 9, h: 6 },
  nut: { name: '花生', big: true, need: 7, slots: 12, value: 30, r: 8, rx: 6.5, rz: 13, h: 5.4 },
  cocoon: { name: '蟻繭', big: false, need: 1, slots: 0, value: 6, r: 1.9, rx: 0, rz: 0, h: 1.3 },
  petal: { name: '花瓣', big: true, need: 5, slots: 10, value: 0, r: 8, rx: 10.5, rz: 15, h: 1.6 },
  beetle: { name: '步行蟲', big: true, need: 11, slots: 16, value: 60, r: 9, rx: 8, rz: 14, h: 5 },
}
/** 同一種食物共用一份模型：不必每次重建，也不會越玩越佔記憶體。還沒算好之前是空的，好了自己出現 */
const made = new Map<FoodKind, THREE.Mesh>(), wait = new Map<FoodKind, Promise<void>>()
let own: Record<string, THREE.Material> | null = null
const mat = (k: string) => (own ??= { ch: chitin(1, 5, 0.05), berry: patch(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.16 }), { trans: 'gTrans=.85; gTransCol=vec3(1.9,.35,.3);', fRough: 'roughnessFactor=.12+.2*vn(vW*3.);' }), silk: patch(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6 }), { trans: 'gTrans=.6; gTransCol=vec3(1.3,1.1,.85);' }) })[k] ?? M[k]
/** 引擎給的：在看不見的地方先畫一次 */
export const foodKit = { adopt: async (_o: THREE.Object3D, _now?: boolean) => {} }
/** 先把這些食物的模型與著色器備好 */
export function readyFood(kinds: FoodKind[], now = false) {
  return Promise.all(kinds.filter((k) => k !== 'dew' && k !== 'spider' && k !== 'beetle').map((k) => { let p = wait.get(k); if (!p) wait.set(k, (p = gen.food('food:' + k).then(async (d) => { const o = new THREE.Mesh(unpack(d.geo), mat(d.m)); o.castShadow = o.receiveShadow = true; o.customDepthMaterial = M.depth as THREE.MeshDepthMaterial; o.name = 'food_' + k; if (POOL.has(k)) { const b = new THREE.InstancedMesh(o.geometry, o.material === M.cookie ? M.cookieI : o.material, 48); b.name = 'bits_' + k; b.castShadow = b.receiveShadow = true; b.frustumCulled = false; b.customDepthMaterial = instDepth; b.setMatrixAt(0, new THREE.Matrix4()); await foodKit.adopt(b, now); b.count = 0; b.visible = false; bits.set(k, b) } else await foodKit.adopt(o, now); made.set(k, o); for (const g of hollow.get(k) ?? []) g.add(o.clone()); hollow.delete(k) }))); return p })).then(() => {})
}
/** 滿地都是的小東西：同一種合成一批畫，不論幾粒都只要一次 */
export const POOL = new Set<FoodKind>(['crumb', 'seed']), bits = new Map<FoodKind, THREE.InstancedMesh>()
const hollow = new Map<FoodKind, THREE.Group[]>()
let dewG: THREE.BufferGeometry | null = null
export function foodMesh(kind: FoodKind): THREE.Object3D {
  if (kind === 'dew') { const o = new THREE.InstancedMesh((dewG ??= new THREE.SphereGeometry(1.45, 32, 24).scale(1, 0.94, 1)), M.dewTint, 1); o.setMatrixAt(0, new THREE.Matrix4()); o.setColorAt(0, new THREE.Color(1.5, 0.78, 0.16)); o.frustumCulled = false; return o } // 和露珠同一套折射，染成琥珀色
  const m = made.get(kind); if (m) return m.clone(); const g = new THREE.Group(); if (hollow.has(kind)) hollow.get(kind)!.push(g); else hollow.set(kind, [g]); void readyFood([kind], true); return g
}
