import type { TransformNode } from '@babylonjs/core/Meshes/transformNode'

/** 會動的東西（車、拖車、探測器、火箭、居民）：整組用一顆球判斷在不在鏡頭裡，不在就整組不送進引擎檢查 */
export const group = (n: TransformNode, r: number) => { (n as any).cr = r; for (const m of n.getChildMeshes()) (m as any).who = n }
/** 這一組現在在鏡頭外嗎？同一格只算一次 */
export const outside = (n: any, F: { normal: { x: number; y: number; z: number }; d: number }[], id: number): boolean => {
  if (n.ck === id) return n.off; n.ck = id; const c = n.getWorldMatrix().m, r = -(n.cr ?? 1.5); for (let k = 0; k < 6; k++) { const p = F[k], q = p.normal; if (q.x * c[12] + q.y * (c[13] + .95) + q.z * c[14] + p.d < r) return n.off = true } return n.off = false
}
