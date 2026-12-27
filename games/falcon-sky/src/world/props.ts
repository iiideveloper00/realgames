import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { rng } from '../core/math'
import { inject } from './atmos'
import { CROWN, LEDGE } from './towers'

/** 南方的落腳處：海角燈塔、濕地裡的舊木樁、大樓窗台和樓頂的石簷。全部併成一個模型，只畫一次 */
export const LAMP = { x: 24, y: 24, z: -760 }
type P = THREE.BufferGeometry
const tint = (g: P, c: number, f: (x: number, y: number, z: number, n: THREE.Vector3) => number = () => 1) => { const p = g.attributes.position, m = g.attributes.normal, a = new Float32Array(p.count * 3), k = new THREE.Color(c), n = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { n.fromBufferAttribute(m, i); const s = f(p.getX(i), p.getY(i), p.getZ(i), n); a[i * 3] = k.r * s; a[i * 3 + 1] = k.g * s; a[i * 3 + 2] = k.b * s } g.setAttribute('color', new THREE.BufferAttribute(a, 3)); g.deleteAttribute('uv'); return g }
export function makeProps() {
  const L: P[] = [], r = rng(8), cyl = (r0: number, r1: number, h: number, s = 28, k = 1, open = false) => new THREE.CylinderGeometry(r1, r0, h, s, k, open), at = (g: P, x: number, y: number, z: number) => { g.translate(x, y, z); return g }
  // 燈塔：白塔身、兩道紅帶、露臺欄杆、燈室
  const { x, y, z } = LAMP, tower = cyl(3.5, 2.25, 21, 40, 42, true); tower.computeVertexNormals(); L.push(at(tint(tower, 0xe9e4da, (px, py, pz) => (Math.abs(py - 5.2) < 1.8 || Math.abs(py + 3.4) < 1.8 ? .0 : 1) * (.86 + .14 * Math.sin(px * 3 + py * .9 + pz * 2)) || .0001), x, y + 10, z))
  { const c = L[0].attributes.color as THREE.BufferAttribute; for (let i = 0; i < c.count; i++) if (c.getX(i) < .001) c.setXYZ(i, .42, .055, .04) }
  L.push(at(tint(cyl(2.3, 3.0, .7, 40), 0xd8d2c6), x, y + 20.2, z), at(tint(cyl(2.95, 2.95, .16, 40), 0x6b6a66), x, y + 20.6, z))
  for (const [ry, t] of [[21.14, .045], [20.92, .022]]) { const g = new THREE.TorusGeometry(2.6, t, 8, 64); g.rotateX(Math.PI / 2); L.push(at(tint(g, 0x2c3134), x, y + ry, z)) } for (let i = 0; i < 20; i++) { const a = i / 20 * 6.2832; L.push(at(tint(cyl(.022, .022, .56, 6), 0x2c3134), x + Math.sin(a) * 2.6, y + 20.9, z + Math.cos(a) * 2.6)) }
  L.push(at(tint(cyl(1.42, 1.42, .7, 24), 0xe9e4da), x, y + 21, z), at(tint(cyl(1.25, 1.25, 1.9, 48, 44, true), 0xffd58a, (px, py) => { const v = Math.abs(py) / .95, l = v < .74 ? (.42 + .58 * Math.abs(Math.sin(py * 21))) * (1.15 - v * .7) : .10, a = Math.atan2(px, 1); return l * (.8 + .2 * Math.cos(a * 6)) }), x, y + 22.3, z)); for (let i = 0; i < 10; i++) { const a = i / 10 * 6.2832; L.push(at(tint(cyl(.05, .05, 1.9, 5), 0x7d2118), x + Math.sin(a) * 1.32, y + 22.3, z + Math.cos(a) * 1.32)) }
  { const d = new THREE.SphereGeometry(1.62, 24, 10, 0, 6.2832, 0, Math.PI / 2); d.scale(1, .72, 1); L.push(at(tint(d, 0x7d2118), x, y + 23.25, z), at(tint(cyl(.07, .03, 1.5, 6), 0x2c3134), x, y + 25.1, z)) }
  // 守燈人的小屋
  { const b = new THREE.BoxGeometry(9, 3.4, 5.4), ro = new THREE.CylinderGeometry(.02, 4.2, 2.3, 4, 1); ro.rotateY(Math.PI / 4); ro.scale(1.65, 1, 1.02); L.push(at(tint(b, 0xe2dccf), x - 14, y + 1.7, z + 6), at(tint(ro.toNonIndexed(), 0x6e2a1c, (_x, _y, _z, n) => .8 + .3 * n.y), x - 14, y + 4.5, z + 6)); for (const wx of [-2.8, 0, 2.8]) L.push(at(tint(new THREE.BoxGeometry(1, 1.2, .08), 0x20282c), x - 14 + wx, y + 1.9, z + 8.72)) }
  // 濕地裡的舊碼頭木樁：[離主樁的 x, z, 樁頂高, 粗]
  for (const [dx, dz, top, w] of POSTS) { const g = new THREE.CylinderGeometry(w, w * 1.12, top + 3.4, 11, 9), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const py = p.getY(i), a = Math.atan2(p.getX(i), p.getZ(i)), k = 1 + .07 * Math.sin(a * 5 + dx * 9) + .04 * Math.sin(a * 11 + py * 1.3); p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); if (py > top / 2) p.setY(i, py + (Math.sin(a * 2 + dx) * .02)) } g.computeVertexNormals(); L.push(at(tint(g, 0x6a5a48, (px, py, pz, n) => (n.y > .8 ? 1.25 : .62 + .5 * (Math.sin(Math.atan2(px, pz) * 13 + py * .4) * .5 + .5)) * (py + top / 2 - 1.7 + .0 < 1.1 ? .45 : 1)), -420 + dx, (top - 3.4) / 2, 420 + dz)) }
  { const g = new THREE.BoxGeometry(2.6, .14, .3); g.rotateY(.42); L.push(at(tint(g, 0x5d4f40), -420.4, 3.3, 420.3)) }
  // 窗台與樓頂：石材的凸簷、滴水線，近看有厚度
  for (const [cx, cy, cz, w, d, out] of [[LEDGE.x, LEDGE.y - .4, LEDGE.z + .36, 14.2, 2.72, -1], [CROWN.x, CROWN.y - .4, CROWN.z + .36, 13.2, 2.72, -1]]) { const s = new THREE.BoxGeometry(w, .34, d, 28, 1, 6), q = s.attributes.position; for (let i = 0; i < q.count; i++) q.setY(i, q.getY(i) + (q.getY(i) > 0 ? (r() - .5) * .008 : 0)); L.push(at(tint(s, 0xe0d6c4, (px, py) => .86 + .14 * Math.sin(px * 2.3 + py * 9)), cx, cy - .17, cz), at(tint(new THREE.BoxGeometry(w - .3, .22, d * .7), 0x8f877a), cx, cy - .45, cz - out * .1)); for (let i = 0; i < 4; i++) L.push(at(tint(new THREE.BoxGeometry(.28, .5, d * .55), 0x9b9385), cx + (i - 1.5) * w * .27, cy - .75, cz - out * .18)) }
  const g = mergeGeometries(L.map(q => { const n = q.index ? q.toNonIndexed() : q; for (const k of Object.keys(n.attributes)) if (!['position', 'normal', 'color'].includes(k)) n.deleteAttribute(k); return n }))!, m = new THREE.Mesh(g, stone()); m.receiveShadow = true; m.castShadow = false; return m
}
/** 頂點顏色再乘上石材的斑駁和雨痕：近看不會像塑膠 */
function stone() { const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .86 }); m.onBeforeCompile = s => { inject(s); s.fragmentShader = s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
{ vec3 w = vFogRay + cameraPosition; float a = textureLod(tNoise, w.xz * .31 + w.y * .11, 0.0).b, b = texture2D(tNoise, w.xz * 2.3 + w.yy * 1.7).g, c = textureLod(tNoise, vec2(w.x * .9 + w.z * .7, w.y * .06), 0.0).b; diffuseColor.rgb *= (.62 + .76 * a) * (.72 + .56 * b) * mix(1.0, .72 + .5 * c, .6); }`) }; return m }
/** 木樁：主樁站獵隼，其餘站孩子 */
export const POSTS = [[0, 0, 5.2, .17], [1.02, .42, 4.72, .15], [-.92, .62, 4.36, .16], [.30, -1.12, 4.95, .14], [-1.9, -.5, 3.4, .17], [2.1, -.6, 2.9, .15]]
