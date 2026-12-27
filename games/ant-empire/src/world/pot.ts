// 第三張地圖：陽台上的大花盆。盆土、積水、低垂的大葉子（蚜蟲的牧場）、插在土裡的木牌、盆外的欄杆與天空。
import * as THREE from 'three'
import { V, rng, smooth, noise2, lerp, fbm, hyp } from '../core/math'
import { bakeHeights, patchHeights, groundH, addBlob, addBox, water, wet } from './sdf'
import { L, MAP, NEST, PITS, mask, nextGroup, resetLayout, herb, tuft, deadLeaf, claim, free, setHoneyStem, leafW, type Leaf } from './layout'
import { begin, Q, paint, box, lathe, ao, props, waterPart } from './props'
import type { Part } from '../gen/pack'

/** 盆壁內側的半徑、盆緣的高度 */
export const RIM = 424, LIP = 50
/** 花盆裡的定點 */
export const B = {
  dock: V(98, 0, 34), far: V(194, 0, 34), petals: [V(-150, 0, -190), V(-26, 0, -284), V(66, 0, -178)],
  /** 牧場葉：對岸、巢邊、西側 */ pads: [V(262, 0, 26), V(-72, 0, 118), V(-226, 0, 26)], tag: V(-196, 0, 214), nest2: V(286, 0, -128), stem: V(-262, 0, -150),
}
export interface Pad { leaf: Leaf; c: THREE.Vector3; r: number }
export const pads: Pad[] = []
/** 在牧場葉的範圍裡：不撒碎石 */
export const onPad = (x: number, z: number, m = 0) => pads.some((p) => hyp(x - p.c.x, z - p.c.z) < p.r + m)
/** 木牌：斜插在土裡，走得上去，尖端是起飛的地方 */
export const board = { a: V(), b: V(), dir: V(), q: Q() }
export const cx3 = (z: number) => 128 + 14 * Math.sin(z * 0.011 + 1.1) + 4 * Math.sin(z * 0.037), hw3 = (z: number) => 33 + 5 * Math.sin(z * 0.019 + 0.4)
/** 離水邊多遠；負的在水裡 */
const shore = (x: number, z: number) => Math.abs(x - cx3(z)) - hw3(z)
function terrain(x: number, z: number) {
  const d = hyp(x, z), e = shore(x, z), d2 = hyp(x - B.nest2.x, z - B.nest2.z)
  let h = fbm(x * 0.009 + 3, z * 0.009, 3) * 11 * smooth(40, 150, d) + fbm(x * 0.045, z * 0.045 + 7, 3) * 3.4 * smooth(18, 60, d) + fbm(x * 0.15, z * 0.15, 2) * 1.4
  h += smooth(372, RIM, d) * 7; h = lerp(h, 0.2, smooth(30, 5, e)); h -= 3.4 * smooth(0, -13, e)
  h += 11 * (1 + 0.07 * MAP.mound) * Math.exp(-((d / (25 + MAP.mound * 1.1)) ** 2)) + noise2(x * 0.22, z * 0.22) * 1.1 * Math.exp(-((d / 34) ** 2)) - 17 * smooth(8.5, 2.5, d)
  if (MAP.mound2) h += rise(d2, MAP.mound2)
  return h
}
/** 第二個巢的土丘：k 是長到幾成（1＝剛挖好，之後跟著聚落再長高） */
export const rise = (d: number, k: number) => 8.5 * k * Math.exp(-((d / (15 + k * 7)) ** 2)) - 12 * Math.min(1, k) * smooth(6.6, 2, d)

/** 牧場葉底下墊土，四周做成緩坡：從哪個方向走過去都會走到葉面上，不會鑽到底下 */
function mound(l: Leaf) {
  const P = l.pts, n = P.length - 1, R = 74, c = P[n >> 1]
  patchHeights(c.x - R, c.z - R, c.x + R, c.z + R, (x, z, h) => {
    let bd = 1e9, y = 0, out = 0; for (let i = 0; i < n; i++) { const a = P[i], b = P[i + 1], vx = b.x - a.x, vz = b.z - a.z, t = Math.min(1, Math.max(0, ((x - a.x) * vx + (z - a.z) * vz) / (vx * vx + vz * vz))), d = hyp(x - a.x - vx * t, z - a.z - vz * t); if (d < bd) { bd = d; const w = leafW((i + t) / n) * l.hw; out = d - w; y = lerp(a.y, b.y, t) + Math.min(d, w) * Math.sin(l.tilt) } }
    return Math.max(h, lerp(y - 0.9, h, smooth(-1, 15, out)))
  })
}
export function buildPot(H?: Float32Array, full = true) {
  begin(full); resetLayout('pot'); PITS.length = 0; pads.length = 0
  Object.assign(mask, { sand: (x: number, z: number) => smooth(0.42, 0.7, noise2(x * 0.03 + 20, z * 0.03)) * 0.4 * smooth(14, 40, shore(x, z)), moss: (x: number, z: number) => smooth(0.05, 0.34, fbm(x * 0.01 + 11, z * 0.01 + 4, 3) + smooth(330, 415, hyp(x, z)) * 0.4 - 0.05) * smooth(34, 80, hyp(x, z)) * smooth(2, 12, shore(x, z)), lod: groundH })
  water.on = true; water.cx = cx3; water.hw = hw3; bakeHeights(H ?? terrain)
  for (const v of Object.values(B)) for (const p of Array.isArray(v) ? v : [v]) p.y = groundH(p.x, p.z)
  NEST.y = groundH(0, 0); const r = rng(20261228)
  claim(0, 0, 50); claim(B.dock.x, B.dock.z, 34); claim(B.far.x, B.far.z, 30); claim(B.nest2.x, B.nest2.z, 44)
  // 花瓣到渡口、巢到牧場、渡口到第二個巢：路上不擺擋路的東西
  const road = (a: THREE.Vector3, b: THREE.Vector3, w: number) => { const n = Math.ceil(a.distanceTo(b) / (w * 1.4)); for (let i = 0; i <= n; i++) claim(lerp(a.x, b.x, i / n), lerp(a.z, b.z, i / n), w) }
  for (const p of B.petals) road(p, B.dock, 17); road(NEST, B.pads[1], 13); road(NEST, B.pads[2], 13); road(B.far, B.pads[0], 15); road(B.far, B.nest2, 15)
  // 牧場葉：貼著地、拱起來的大葉子，螞蟻走得上去
  for (const [i, [az, len, arch]] of [[0.35, 104, 7], [2.72, 96, 6.5], [1.1, 100, 7.5]].entries()) { const c = B.pads[i], leaf = deadLeaf(r, c.x, c.z, az, len, arch, true, 0.1); leaf.hue = 0.1; pads.push({ leaf, c, r: len * 0.5 }); mound(leaf); claim(c.x, c.z, len * 0.5 + 4); ao(c.x, c.z, 30, 0.45) }
  // 木牌
  { const a = -0.42, up = 0.56, l = 74, d = V(Math.cos(a) * Math.cos(up), Math.sin(up), Math.sin(a) * Math.cos(up)), s = V(-Math.sin(a), 0, Math.cos(a)), n = V().crossVectors(s, d).normalize(), base = B.tag.clone().addScaledVector(d, -12), c = base.clone().addScaledVector(d, l), q = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(s, d, V().crossVectors(s, d)))
    board.a.copy(B.tag); board.b.copy(base).addScaledVector(d, l * 2 - 7).addScaledVector(n.y < 0 ? n.negate() : n, 1.6); board.dir.copy(d); board.q.copy(q); box('wood', [2.5, 2.7, 2.7], c, V(13, l, 1.5), 1.3, q); road(B.tag.clone().setY(0), B.tag.clone().add(V(-40, 0, 18)), 16); claim(c.x, c.z, 24); claim(B.tag.x, B.tag.z, 22); claim(board.b.x, board.b.z, 20); ao(B.tag.x + 8, B.tag.z - 3, 22, 0.5) }
  // 盆栽本體：幾根粗莖，大葉子在頭頂遮出光斑
  setHoneyStem(herb(r, B.stem.x, B.stem.z, 330, 9.5, 8)); claim(B.stem.x, B.stem.z, 24); ao(B.stem.x, B.stem.z, 26, 0.6)
  for (const [x, z, h, w, n] of [[34, 262, 270, 7.5, 7], [336, 178, 250, 7, 6], [232, -268, 230, 6, 6], [-120, -330, 210, 5.5, 6], [-352, 128, 220, 6, 6]]) { herb(r, x, z, h, w, n); claim(x, z, 18); ao(x, z, 20, 0.6) }
  // 陶盆壁
  paint(() => lathe([[RIM, -30], [RIM + 1, LIP - 12], [RIM - 3, LIP - 5], [RIM - 2, LIP + 3], [RIM + 4, LIP + 8], [RIM + 15, LIP + 8], [RIM + 24, LIP + 2], [RIM + 25, LIP - 26], [RIM + 18, LIP - 32], [RIM + 6, -290]], 112), 'clay', [1, 1, 1], V(0, 0, 0)); for (let i = 0; i < 46; i++) { const a = (i / 46) * 6.2832; ao(Math.cos(a) * 414, Math.sin(a) * 414, 34, 0.5) }
  for (let z = -390; z <= 390; z += 12) for (const s of [-1, 1]) ao(cx3(z) + s * (hw3(z) + 4), z, 17, 0.42) // 水邊的土是濕的
  // 發泡煉石（陶粒）、珍珠石、樹皮塊
  const round = (x: number, z: number, s: number) => { const o = r() * 9, R = (a: number, b: number, c: number) => 1 + 0.05 * Math.sin(a * 4 + o) * Math.sin(b * 5 + o) + 0.03 * Math.sin(c * 9 + a * 6), c = V(x, groundH(x, z) + s * 0.55, z), q = Q(r() * 6, r() * 6, 0), sc = V(s, s * (0.82 + r() * 0.16), s * (0.9 + r() * 0.16)); addBlob(c, q, sc, R, nextGroup()); L.rocks.push({ c, q, sc, R, tint: new THREE.Color(1.1 + r() * 0.2, 0.52 + r() * 0.1, 0.32), moss: r() < 0.2 ? 0.7 : 0, kind: 'rock' }) }
  for (let i = 0, n = 0; i < 500 && n < 46; i++) { const a = r() * 6.28, d = 60 + Math.sqrt(r()) * 340, x = Math.cos(a) * d, z = Math.sin(a) * d, s = 5 + r() ** 2 * 11; if (d > 398 || wet(x, z) < s + 5 || !free(x, z, s + 1)) continue; round(x, z, s); claim(x, z, s); n++ }
  for (let i = 0, n = 0; i < 700 && n < 120; i++) {
    const a = r() * 6.28, d = 34 + Math.sqrt(r()) * 372, x = Math.cos(a) * d, z = Math.sin(a) * d, s = 1.3 + r() ** 2.4 * 4.4; if (wet(x, z) < s + 2 || onPad(x, z, 3) || (s > 2.6 && !free(x, z, s + 1))) continue; const o = r() * 9, R = (u: number, v: number, w: number) => 1 + 0.16 * Math.sin(u * 3 + o) * Math.sin(v * 3.7 + o) + 0.07 * Math.sin(u * 9 + w * 8), c = V(x, groundH(x, z) + s * 0.4, z), q = Q(r() * 6, r() * 6, 0), sc = V(s, s * (0.7 + r() * 0.3), s * (0.8 + r() * 0.3))
    paint(() => { const g = new THREE.IcosahedronGeometry(1, s > 3 ? 3 : 1), P = g.attributes.position, v = V(); for (let k = 0; k < P.count; k++) { v.fromBufferAttribute(P, k).normalize(); v.multiplyScalar(R(v.x, v.y, v.z)).multiply(sc); P.setXYZ(k, v.x, v.y, v.z) } g.computeVertexNormals(); return g }, 'sugar', [0.95, 0.94, 0.9], c, q); if (s > 2.6) { addBlob(c, q, sc, R, nextGroup()); claim(x, z, s) } n++
  }
  for (let i = 0, n = 0; i < 300 && n < 15; i++) { const a = r() * 6.28, d = 70 + Math.sqrt(r()) * 310, x = Math.cos(a) * d, z = Math.sin(a) * d, w = 7 + r() * 9; if (wet(x, z) < w + 6 || !free(x, z, w)) continue; const h = V(w, 1.5 + r() * 1.6, w * (0.4 + r() * 0.3)), q = Q((r() - 0.5) * 0.4, r() * 6.28, (r() - 0.5) * 0.4), c = V(x, groundH(x, z) + h.y * 0.7, z), t = 0.8 + r() * 0.5; paint(() => { const g = new THREE.BoxGeometry(h.x * 2, h.y * 2, h.z * 2, 9, 2, 6), P = g.attributes.position; for (let k = 0; k < P.count; k++) { const X = P.getX(k), Z = P.getZ(k), e = 1 - 0.25 * Math.abs(X / h.x) ** 4 * Math.abs(Z / h.z) ** 2; P.setXYZ(k, X * (e + 0.1 * noise2(Z * 0.6, x)), P.getY(k) + noise2(X * 0.4 + x, Z * 0.4) * 1.1, Z * (e + 0.14 * noise2(X * 0.5, z))) } g.computeVertexNormals(); return g }, 'wood', [t, t * 0.95, t * 0.9], c, q); addBox(c, q, h, Math.min(1.2, h.y * 0.8), nextGroup()); claim(x, z, w); n++ }
  // 小苗與雜草
  for (let i = 0, n = 0; i < 400 && n < 15; i++) { const x = (r() - 0.5) * 760, z = (r() - 0.5) * 760; if (hyp(x, z) > 386 || wet(x, z) < 9 || !free(x, z, 9)) continue; herb(r, x, z, 40 + r() * 60, 1.1 + r() * 0.7, 3 + Math.floor(r() * 3)); claim(x, z, 10); n++ }
  for (let i = 0, n = 0; i < 600 && n < 19; i++) { const x = (r() - 0.5) * 780, z = (r() - 0.5) * 780; if (hyp(x, z) > 392 || wet(x, z) < 9 || !free(x, z, 9)) continue; tuft(r, x, z, 3 + Math.floor(r() * 4), 46 + r() * 60); claim(x, z, 10); n++ }
  for (const f of L.leaves) if (r() < (f.round ? 0.8 : 1)) for (let k = 0; k < (f.round ? 1 : 4); k++) { const j = 2 + Math.floor(r() * 6), u = (r() - 0.5) * leafW(j / 9) * f.hw * (f.round ? 0 : 1.1), p = f.pts[j].clone().addScaledVector(f.side[j], u), rr = f.round ? 1.6 + r() * 2.4 : 0.6 + r() * 0.8; p.y += Math.abs(u) * Math.sin(f.tilt) + rr * 0.85; L.dew.push({ p, r: rr }) }
  for (const b of L.blades) if (r() < 0.3) { const k = 3 + Math.floor(r() * 5), p = b.pts[k].clone(), rr = 0.7 + r() * 1.3; p.addScaledVector(b.nrm, -rr * 0.5).y += rr * 0.75; L.dew.push({ p, r: rr }) }
}
/** 植物以外的模型：陶盆、木牌、珍珠石、樹皮、水面 */
export const potParts = (): Part[] => [...props('p_', (c) => (hyp(c.x, c.z) < 30 ? '' : c.x > 128 ? 'e' : c.z > 0 ? 's' : 'n')), waterPart(-392, 392, cx3, hw3, terrain, (z) => noise2(z * 0.07, 3) * 1.6)]
/** 緩效肥小珠子與散落的花瓣要擺哪裡（主執行緒擺，兩邊亂數一致） */
export function strewn() {
  const r = rng(77), beads: { p: THREE.Vector3; r: number; k: number }[] = [], petals: { p: THREE.Vector3; a: number; s: number; t: number }[] = []
  for (let i = 0; i < 400 && beads.length < 58; i++) { const a = r() * 6.28, d = 26 + Math.sqrt(r()) * 360, x = Math.cos(a) * d, z = Math.sin(a) * d, s = 1.5 + r() * 1.1; if (wet(x, z) < s + 2) continue; beads.push({ p: V(x, groundH(x, z) + s * 0.72, z), r: s, k: r() }) }
  for (let i = 0; i < 400 && petals.length < 13; i++) { const a = r() * 6.28, d = 80 + Math.sqrt(r()) * 290, x = Math.cos(a) * d, z = Math.sin(a) * d; if (wet(x, z) < 14 || !free(x, z, 8) || B.petals.some((q) => hyp(q.x - x, q.z - z) < 40)) continue; petals.push({ p: V(x, groundH(x, z) + 1.4, z), a: r() * 6.28, s: 0.55 + r() * 0.4, t: (r() - 0.5) * 0.5 }) }
  return { beads, petals }
}
