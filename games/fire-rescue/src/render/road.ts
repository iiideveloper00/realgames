// 趕赴路段：40 m 一塊的街廓，循環使用；路口、施工、公園三種變化。車流用 instancing，一種車只多幾次 draw。
import * as THREE from 'three'
import { tree } from './tree.ts'
import { front, roof } from './skyline.ts'
import { Builder } from './geo.ts'
import { mat, patch } from './mats.ts'
import { car } from './truck.ts'
export const CH = 40, HALF = 7.4
export type ChunkKind = 'shop' | 'home' | 'park' | 'cross' | 'tower'
/** 從高處看得到屋頂的場景才擺屋頂和陽台 */ let rich = false
function facades(b: Builder, side: number, x0: number, x1: number, seed: number) { // side +1＝右側（z 正）
  let x = x0, k = seed * 7919 + 13; while (x < x1 - 3) { k = (k * 16807 + 11) % 2147483647; const w = Math.min(x1 - x, 9 + (k % 6)), h = 9 + ((k >> 4) % 5) * 3.2, z = side * (HALF + 3.2 + ((k >> 7) % 3) * 0.4), u = ((k >> 9) % 8) / 8
    const G = 3.05, D = 2.4, zb = z + side * D, up = (mt: string, X: number, Y: number, Z: number, W: number, H: number, uv: number[]) => { if (side > 0) b.quad(mt, [X + W, Y, Z], [-W, 0, 0], [0, H, 0], 1, uv); else b.quad(mt, [X, Y, Z], [W, 0, 0], [0, H, 0], 1, uv) }
    up('facadeW', x, G, z, w, h - G, [u, G / 12.8, u + w / 12.8, h / 12.8])
    // 騎樓：一樓往內縮，店面在裡面，柱子撐著樓上
    const n = Math.max(2, Math.round(w / 3.5)), sw = (w - 0.3) / n; for (let i = 0; i < n; i++) { const q = (k >> (3 + i * 2)) & 7, r = q >> 2; up('shop', x + 0.15 + i * sw, 0.15, zb, sw, G - 0.15, [(q % 4) / 4 + 0.004, 0.754 - r * 0.25, (q % 4) / 4 + 0.246, 0.998 - r * 0.25]) }
    b.quad('concrete', [x, 0.152, side > 0 ? zb : z + 0.9], [w, 0, 0], [0, 0, -(D + 0.9)]); b.quad('concrete', [x, G, side > 0 ? z : zb], [w, 0, 0], [0, 0, D]); for (const c of w > 11.5 ? [x + 0.3, x + w / 2] : [x + 0.3]) b.box('concrete', c, 0.15, z + side * 0.28, 0.52, G - 0.15, 0.5, 0.02); b.box('sodium', x + w / 2, G - 0.09, z + side * 1.3, 1.2, 0.05, 0.12, 0.01)
    for (const e of [x, x + w]) { const f = e === x ? -1 : 1, W = (z0: number, d: number, y: number, H: number) => b.quad('concrete', [e, y, z0 + (f * side > 0 ? 0 : side * d)], [0, 0, (f * side > 0 ? 1 : -1) * side * d], [0, H, 0]); W(z, 7, G, h - G); W(zb, 7 - D, 0, G) } b.box('concrete', x + w / 2, h, z + side * 3, w, 0.5, 6.4, 0.02); if (rich) { roof(b, x, z, w, h, side, k); front(b, x, z, w, h, side, k) } else if (k & 32) { b.box('concrete', x + w * 0.4, h + 0.5, z + side * 3.4, 3, 2.1, 2.6, 0.03); b.cyl('metalD', x + w * 0.4, h + 2.6, z + side * 3.4, 0.62, 0.62, 1.5, 14) } b.box('metalD', x + w / 2, G, z - side * 0.5, w - 0.7, 0.07, 1.05, 0.01)
    // 直式招牌：伸出人行道，兩面都有字
    if (k % 5 !== 2) { const q = (k >> 6) % 8, X = x + w - 0.75, z0 = z - side * 0.15, z1 = z - side * 0.95, lo = Math.min(z0, z1), Y = 4.35 + ((k >> 8) % 3) * 0.35, uv = [q / 8, 0, q / 8 + 0.125, 0.5]; b.box('metalD', X, Y - 0.04, lo + 0.4, 0.15, 3.28, 0.86, 0.02); b.quad('shop', [X - 0.082, Y, lo], [0, 0, 0.8], [0, 3.2, 0], 1, uv); b.quad('shop', [X + 0.082, Y, lo + 0.8], [0, 0, -0.8], [0, 3.2, 0], 1, uv); for (const y of [Y + 0.4, Y + 2.7]) b.box('metalD', X, y, z - side * 0.08, 0.05, 0.05, 0.3, 0.005) }
    // 路邊機車
    for (let i = 0, m = (k >> 10) % 4; i < m; i++) scooter(b, x + 1.4 + i * 0.95 + ((k >> 12) % 3), side * (HALF + 1.15), (side > 0 ? 0.15 : Math.PI + 0.15) + ((k >> i) & 3) * 0.05, (k >> (i + 2)) & 1)
    if (k % 3 !== 1) { const row = (k >> 5) % 8, v0 = 1 - (row + 1) / 8; b.push(x + w / 2, 3.25, z - side * 0.62, side > 0 ? Math.PI : 0); b.quad('sign2', [-2.3, 0, 0], [4.6, 0, 0], [0, 0.8, 0], 1, [0, v0, 1, v0 + 0.125]); b.pop() } if (k % 2) { const ax = x + 1.6 + (k % 4), ay = 4.4; b.box('white', ax, ay, z - side * 0.24, 0.82, 0.58, 0.34, 0.03) } x += w } }
/** 機車：車頭朝 -z */
function scooter(b: Builder, x: number, z: number, ry: number, c: number) { const P = c ? 'white' : 'metalD'; b.push(x, 0.15, z, ry); for (const w of [-0.62, 0.6]) b.cyl('metalD', 0.05, 0.24, w, 0.24, 0.24, 0.1, 16, 0, Math.PI / 2); b.box(P, 0, 0.3, 0.42, 0.3, 0.4, 0.86, 0.09); b.box(P, 0, 0.26, -0.12, 0.3, 0.08, 0.5, 0.03); b.push(0, 0.34, -0.42, 0, -0.32); b.box(P, 0, 0, 0, 0.4, 0.62, 0.09, 0.04); b.pop(); b.box('metalD', 0, 0.7, 0.36, 0.27, 0.12, 0.74, 0.05); b.box(P, 0, 0.93, -0.3, 0.24, 0.2, 0.2, 0.07); b.tube('metalD', [[-0.34, 1.03, -0.16], [0, 1.07, -0.26], [0.34, 1.03, -0.16]], 0.018, 6, 5); for (const s of [-1, 1]) { b.tube('metalD', [[s * 0.24, 1.05, -0.22], [s * 0.3, 1.24, -0.24]], 0.008, 3, 4); b.sphere('metalD', s * 0.31, 1.28, -0.24, 0.06, [1, 0.75, 0.3], 8, 6) } b.box('taill', 0, 0.52, 0.86, 0.14, 0.06, 0.03, 0.01); b.pop() }
/** 幾段街景合成一組：同一種材質只畫一次 */
export const chunks = (list: [number, ChunkKind, number][], high = false, accident = false) => { const b = new Builder(); rich = high; for (const [x, k, s] of list) { b.push(x); chunk(k, s, b); b.pop() } rich = false
  if(accident){
    // 道路兩端的街廓與公園後方的住宅，沿用原有窗光貼圖，一起併入街景。
    for(let j=0;j<7;j++){
      const x=31+j*8,z=26+(j*7%5)*2,h=9+(j*11%6)*3.2
      b.quad('facadeW',[x+9,0,z],[-9,0,0],[0,h,0],1,[j*.17,0,j*.17+.7,h/12.8])
      b.quad('facadeW',[x,0,z],[0,0,7],[0,h,0])
      b.box('concrete',x+4.5,h,z+3.5,9.2,.34,7.25)
    }
    for(const side of [-1,1]){
      const x=side>0?120:-80
      b.quad('facadeW',[x,0,-side*23],[0,0,46*side],[0,19,0],1,[0,0,3.59,1.48])
      for(let i=0;i<4;i++){
        const xx=40+i*2.2+.17*(i%2),z=side*(5.6-i*.34)
        b.box('metalD',xx,0,z,.47,.045,.47,.012)
        b.cyl('orange',xx,.04,z,.185,.035,.67,10)
        b.cyl('reflect',xx,.33,z,.126,.098,.12,10)
      }
    }
    for(let i=0;i<12;i++){
      const x=40.7+i*3.45
      b.box('metalD',x,.72,11.4,.052,.67,.052,.005)
      b.box('metalD',x+1.72,1.34,11.4,3.48,.055,.06,.009)
      b.box('markW',x,.93,11.36,.069,.13,.05,.004)
    }
  }
  return b.build() }
export function chunk(kind: ChunkKind, seed: number, into?: Builder) {
  const b = into ?? new Builder(), L = CH; b.quad('asphalt', [0, 0, HALF], [L, 0, 0], [0, 0, -HALF * 2]); const M = (x: number, z: number, w: number, d: number) => b.quad('markW', [x, 0.012, z + d / 2], [w, 0, 0], [0, 0, -d])
  if (kind === 'cross') { // 路口：斑馬線、停止線、橫向道路、紅燈
    b.quad('asphalt', [12, 0.004, 40], [16, 0, 0], [0, 0, -80]); for (const x of [9.2, 27.6]) for (let z = -6.8; z < 7; z += 1.1) M(x, z, 3.2, 0.5); M(7.6, 3.7, 0.35, 7); M(32, -3.7, 0.35, 7); for (const s of [-1, 1]) { b.box('concrete', 5, 0, s * (HALF + 1.6), 10, 0.15, 3.2, 0.03); b.box('concrete', 35, 0, s * (HALF + 1.6), 10, 0.15, 3.2, 0.03); facades(b, s, 0, 10.5, seed + s); facades(b, s, 29.5, 40, seed + 5 + s); M(0, 0, 7, 0.14); M(33, 0, 7, 0.14)
      const px = s > 0 ? 29 : 11, pz = s * (HALF + 0.7); b.cyl('metalD', px, 0, pz, 0.09, 0.07, 5.6, 10); b.tube('metalD', [[px, 5.4, pz], [px, 5.7, pz - s * 1.4], [px, 5.75, pz - s * 4.6]], 0.05, 8, 6); b.box('black', px, 5.35, pz - s * 4.2, 0.24, 0.42, 1.25, 0.05); const f = s > 0 ? -1 : 1; b.cyl('taill', px + f * 0.13, 5.56, pz - s * 4.6, 0.13, 0.13, f * 0.03, 18, 0, -1.571); b.cyl('metalD', px + f * 0.13, 5.56, pz - s * 4.2, 0.13, 0.13, f * 0.03, 18, 0, -1.571); b.cyl('metalD', px + f * 0.13, 5.56, pz - s * 3.8, 0.13, 0.13, f * 0.03, 18, 0, -1.571) } }
  else { b.box('concrete', L / 2, 0, HALF + 1.6, L, 0.15, 3.2, 0.03); b.box('concrete', L / 2, 0, -HALF - 1.6, L, 0.15, 3.2, 0.03); M(0, 0.09, L, 0.1); M(0, -0.09, L, 0.1); for (const z of [3.6, -3.6]) for (let x = 1; x < L; x += 8) M(x, z, 4, 0.12); M(0, 7.05, L, 0.1); M(0, -7.05, L, 0.1)
    if (kind === 'tower') { facades(b, -1, 0, 8.3, seed); facades(b, -1, 31.7, L, seed + 2) } else facades(b, -1, 0, L, seed); if (kind === 'park') { b.box('concrete', L / 2, 0, HALF + 4, L, 0.75, 0.3, 0.03); b.quad('foliage', [0, 0.2, 60], [L, 0, 0], [0, 0, -50]); for (let x = 3; x < L; x += 7.5) tree(b, x, HALF + 5.4 + (x % 3), 3.9, 1.65, 34); facades(b, 1, 0, 0, 0) } else facades(b, 1, 0, L, seed + 3); if (kind === 'home') for (const x of [8, 28]) tree(b, x, -HALF - 0.9, 3.9, 1.65, 34) }
  for (const [x, s] of [[20, 1], [0.6, -1]] as const) if (kind !== 'cross') { const z = s * (HALF + 0.6); b.cyl('metalD', x, 0, z, 0.08, 0.055, 7, 8); b.tube('metalD', [[x, 6.9, z], [x, 7.4, z - s * 0.6], [x, 7.5, z - s * 2]], 0.04, 8, 5); b.box('metalD', x, 7.4, z - s * 2.2, 0.26, 0.1, 0.7, 0.03); b.box('sodium', x, 7.385, z - s * 2.2, 0.2, 0.03, 0.56, 0.01) }
  return into ? new THREE.Group() : b.build() }
export function works() { const b = new Builder(); for (let x = -9; x <= 9; x += 3) { b.cyl('orange', x, 0.02, -1.5, 0.13, 0.03, 0.66, 12); b.cyl('reflect', x, 0.3, -1.5, 0.09, 0.07, 0.12, 12) } for (const x of [-7.5, -2.5, 2.5, 7.5]) { b.box('yellow', x, 0.75, -0.9, 1.9, 0.3, 0.05, 0.01); for (const s of [-0.8, 0.8]) b.box('metalD', x + s, 0, -0.9, 0.05, 1.05, 0.05, 0.01) } b.push(-9.6, 1.0, 0, -Math.PI / 2); b.quad('sign', [-1.5, 0, 0], [3, 0, 0], [0, 0.55, 0], 1, [0, 0.125, 1, 0.25]); b.pop(); b.box('metalD', -9.63, 0, 0, 0.05, 1.6, 3.1, 0.01); b.box('amberl', -9.7, 1.65, -1.2, 0.08, 0.16, 0.2, 0.02); b.box('amberl', -9.7, 1.65, 1.2, 0.08, 0.16, 0.2, 0.02); b.box('concrete', 0, 0, 0.3, 13, 0.3, 1.8, 0.05); return b.build() }
let paintI: THREE.MeshStandardMaterial | null = null
export class Fleet { // 同款車共用 instanced mesh，烤漆顏色走 instanceColor
  meshes: THREE.InstancedMesh[][] = []; g = new THREE.Group(); private n = [0, 0]; private m = new THREE.Matrix4(); private q = new THREE.Quaternion(); private up = new THREE.Vector3(0, 1, 0); private one = new THREE.Vector3(1, 1, 1); private p = new THREE.Vector3(); private c = new THREE.Color()
  constructor(max = 12) { paintI ??= patch(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.3, metalness: 0.35, envMap: mat('paintS').envMap, envMapIntensity: 0.9 }) as THREE.MeshStandardMaterial, { burnable: 0, key: 'pi' }); paintI.envMap = mat('paintS').envMap; for (const kind of [0, 1]) { const src = car('paintS', kind); this.meshes.push(src.children.map((o) => { const s = o as THREE.Mesh, paint = s.material === mat('paintS'), im = new THREE.InstancedMesh(s.geometry, paint ? paintI! : s.material as THREE.Material, max); im.frustumCulled = false; im.count = 0; if (paint) { im.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(max * 3), 3); im.userData.paint = true } this.g.add(im); return im })) } }
  begin() { this.n = [0, 0] }
  put(kind: number, x: number, y: number, z: number, ry: number, color: number) { const i = this.n[kind], L = this.meshes[kind]; if (i >= L[0].instanceMatrix.count) return; this.n[kind]++; this.m.compose(this.p.set(x, y, z), this.q.setFromAxisAngle(this.up, ry), this.one); for (const im of L) { im.setMatrixAt(i, this.m); if (im.userData.paint) im.setColorAt(i, this.c.set(color)) } }
  end() { this.meshes.forEach((L, k) => { for (const im of L) { im.count = this.n[k]; im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true } }) }
}
