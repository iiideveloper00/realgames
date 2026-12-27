import * as THREE from 'three'
import { G, current } from './atmos'
import { heightAt, place, surfaceAt, world } from './terrain'
import { BEAM, cityWind } from './towers'
import { clamp, noise2, rng, smooth, hyp } from '../core/math'
import type { Thermal } from './skysea'

/** 風場：海風 + 山坡/海崖迎風面的上升氣流 + 積雲底下的熱氣流 + 陣風 */
export const thermals: Thermal[] = []
export const W0 = new THREE.Vector2(1, .16).normalize()     // 風由海往陸地吹

let h0: number[] = []
/** 教學用的氣流可以搬動；開始新的一局時放回原位 */
export function homeThermal() { const q = thermals[0]; if (q && h0.length) { q.x = h0[0]; q.z = h0[1] } }
export function placeThermals() {
  thermals.length = 0; if (place) { for (const [x, z, r, w, top] of SOUTH) thermals.push({ x, z, r, w, top }); h0 = [thermals[0].x, thermals[0].z]; G.uWind.value.copy(W0); return }
  const [nx, , nz] = world.nest
  // 教學用的第一個氣流固定在巢穴北邊崖頂內側，其餘在向陽的草坡與山腳
  thermals.push({ x: nx + 330, z: nz - 470, r: 78, w: 6.2, top: 840 })
  h0 = [thermals[0].x, thermals[0].z]
  const r = rng(21)
  for (let i = 0; i < 400 && thermals.length < 15; i++) {
    const x = -900 + r() * 4300, z = -3300 + r() * 6600
    if (thermals.some(t => hyp(t.x - x, t.z - z) < 820)) continue
    const h = heightAt(x, z); if (h < 20 || h > 420) continue
    thermals.push({ x, z, r: 62 + r() * 46, w: 4.4 + r() * 2.6, top: 800 + r() * 80 })
  }
  G.uWind.value.copy(W0)
}
/** 南方的熱氣流：海峽上一站接一站，每座島頂上一道；濕地和城市各有幾道 */
const SOUTH = [[70, -2700, 84, 5.4, 330], [-307, -2110, 74, 5.2, 350], [478, -1340, 70, 5.2, 360], [120, -470, 80, 5, 420], [-1502, -1720, 84, 5.4, 380], [1877, -2048, 90, 5.4, 400], [-640, 110, 84, 4.6, 380], [230, 420, 84, 4.6, 380], [-420, 1330, 78, 4.6, 520], [-420, 2320, 72, 5, 520], [BEAM.x, BEAM.z, 66, 5.4, 760], [1500, 900, 90, 5.2, 640], [1850, 2300, 90, 5.2, 660]]
const smoothH = (x: number, z: number) => (surfaceAt(x, z) * 2 + surfaceAt(x + 18, z + 18) + surfaceAt(x - 18, z - 18) + surfaceAt(x + 18, z - 18) + surfaceAt(x - 18, z + 18)) / 6

export interface Air { v: THREE.Vector3; thermal: number; ridge: number; near: Thermal | null }
const air: Air = { v: new THREE.Vector3(), thermal: 0, ridge: 0, near: null }
export function windAt(p: THREE.Vector3, t: number): Air {
  const U = current.wind, st = current.storm
  let w = 0, ridge = 0
  // 迎風坡：往下風方向看地形抬升多少
  const a = smoothH(p.x - W0.x * 45, p.z - W0.y * 45), b = smoothH(p.x + W0.x * 45, p.z + W0.y * 45), c = smoothH(p.x + W0.x * 130, p.z + W0.y * 130)
  const s = Math.max((b - a) / 90, (c - a) / 175), top = Math.max(a, b, c), over = p.y - top
  if (s > 0) ridge = Math.min(U * s * 1.4, 5.6) * (over > 0 ? Math.exp(-over / 95) : 1) * smooth(2, 26, p.y - surfaceAt(p.x, p.z))
  else ridge = Math.max(U * s * .35, -2.2) * Math.exp(-Math.max(over, 0) / 70)
  w += ridge
  let th = 0; air.near = null; let nd = 1e9
  for (const q of thermals) {
    // 熱氣柱被風吹斜
    const lean = (p.y - 120) * .10, dx = p.x - q.x - lean * W0.x, dz = p.z - q.z - lean * W0.y, d = hyp(dx, dz)
    if (d < nd) { nd = d; air.near = q }
    if (d > q.r * 3) continue
    const hgt = smooth(20, 110, p.y - heightAt(q.x, q.z)) * smooth(q.top, q.top - 130, p.y)
    th += (q.w * Math.exp(-((d / q.r) ** 2)) - .7 * Math.exp(-(((d - q.r * 1.75) / (q.r * .5)) ** 2))) * hgt * (1 - .72 * st)
  }
  w += th; if (place) { const c = cityWind(p.x, p.y, p.z); w += c; ridge = Math.max(ridge, c) }
  const g = .35 + st * 2.6, n = noise2(p.x * .011 + t * .55, p.z * .011), n2 = noise2(p.z * .013 - t * .4, p.y * .02 + 40), n3 = noise2(p.x * .02 + 90, p.z * .02 + t * .8)
  air.v.set(W0.x * U * (1 + n * .22) + n2 * g, w + n3 * g * .8 - st * .5, W0.y * U + n * g)
  air.v.multiplyScalar(1); air.thermal = th; air.ridge = Math.max(ridge, 0)
  return air
}
void clamp
