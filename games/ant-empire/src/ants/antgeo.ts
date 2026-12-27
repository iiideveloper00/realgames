import * as THREE from 'three'
import { V, smooth, clamp } from '../core/math'
import { loft, blob, ball, pipe, hairs, join, mirror, rgb, type Col } from './parts'

export type PartName = 'thorax' | 'head' | 'gaster' | 'mand' | 'scape' | 'funi' | 'femur' | 'tibia' | 'tarsus'
export const PARTS: PartName[] = ['thorax', 'head', 'gaster', 'mand', 'scape', 'funi', 'femur', 'tibia', 'tarsus']
/** 每種零件有幾個 */
export const COUNT: Record<PartName, number> = { thorax: 1, head: 1, gaster: 1, mand: 2, scape: 2, funi: 2, femur: 6, tibia: 6, tarsus: 6 }
export const HIPS: [number, number][] = [[0.46, 0.7], [0.46, 0.08], [0.44, -0.52]]
export const NECK = V(0, 0.12, 1.0), WAIST = V(0, -0.02, -1.5), SOCKET = V(0.21, 0.28, 1.12), JAW = V(0.27, -0.14, 1.32)

const body: Col = (_x, y) => { const k = 0.8 + 0.5 * smooth(-0.4, 0.5, y); return [0.125 * k, 0.036 * k, 0.016 * k] }
const amber: Col = (_x, _y, _z, t) => { const k = 0.75 + 0.6 * Math.abs(t - 0.5); return [0.24 * k, 0.078 * k, 0.026 * k] }
const gold: Col = (_x, _y, _z, t) => [0.2 + t * 0.09, 0.115 + t * 0.055, 0.05]

export interface PartGeo { solid: THREE.BufferGeometry; hair: THREE.BufferGeometry | null }
/** lv：3 主角特寫、2 近處同伴、1 中距離、0 遠處與影子 */
export function antGeometry(lv: 0 | 1 | 2 | 3): Record<PartName, PartGeo> {
  const q = lv >= 2, k4 = (a: number, b: number, c: number, d: number) => [a, b, c, d][lv], S = k4(6, 8, 14, 23), s = k4(1, 1, 2, 5), hn = lv === 3 ? 0.85 : 0.36, hw = lv === 3 ? 1 : 1.6
  const H = (g: THREE.BufferGeometry, n: number, len: number, seed: number, w = 0.0062, lean = V(0, 0.1, -0.7), keep?: (p: THREE.Vector3) => boolean) => (q ? hairs(g, Math.round(n * hn), len, w * hw, lean, gold, seed, keep) : null), P = (solid: THREE.BufferGeometry, ...h: (THREE.BufferGeometry | null)[]): PartGeo => ({ solid, hair: h.some(Boolean) ? join(...h) : null })
  const th = loft([[1.12, 0.12, 0.1, 0.1], [0.98, 0.1, 0.24, 0.23], [0.72, 0.1, 0.42, 0.4], [0.42, 0.12, 0.46, 0.45], [0.12, 0.1, 0.38, 0.4], [-0.1, 0.02, 0.32, 0.32], [-0.34, 0.03, 0.35, 0.36], [-0.66, 0, 0.35, 0.35], [-0.92, -0.08, 0.25, 0.25], [-1.08, -0.16, 0.1, 0.1]], S, s, body, 0.3)
  const node = loft([[-1.0, -0.17, 0.08, 0.08], [-1.14, -0.08, 0.13, 0.17], [-1.25, 0.0, 0.17, 0.3], [-1.36, -0.05, 0.12, 0.19], [-1.55, -0.06, 0.075, 0.075]], k4(5, 6, 9, 16), s, body, 0.26)
  const coxa = HIPS.flatMap(([x, z]) => mirror((m) => pipe([V(m * 0.2, -0.1, z), V(m * 0.33, -0.24, z + 0.02), V(m * 0.43, -0.36, z + 0.02), V(m * x, -0.42, z)], [0.18, 0.18, 0.14, 0.07], k4(4, 5, 7, 12), body, 0.3)))
  const spine = q ? mirror((m) => pipe([V(m * 0.16, 0.24, -0.78), V(m * 0.2, 0.36, -0.98)], [0.05, 0.004], 7, body)) : []
  const thorax = P(join(th, node, ...(lv ? coxa : []), ...spine), H(th, 230, 0.17, 1), H(node, 24, 0.13, 2))

  const hd = blob((d) => {
    const back = smooth(0.1, -1, d.z), front = smooth(0, 1, d.z); let x = d.x * 0.7 * (1 + 0.12 * back) * (1 - 0.24 * front), y = d.y * (0.45 - 0.05 * front), z = d.z * 0.76 + 0.72
    z += 0.2 * back * Math.exp(-((d.x / 0.38) ** 2)); if (d.y > 0) y += 0.03 * Math.exp(-((d.x / 0.12) ** 2)) * front; y -= 0.05 * front
    // 觸角窩與唇基
    y -= 0.05 * Math.exp(-(((Math.abs(x) - 0.2) / 0.08) ** 2) - ((z - 1.1) / 0.09) ** 2) * (d.y > 0 ? 1 : 0)
    return V(x, y, z)
  }, k4(8, 12, 22, 40), k4(6, 8, 16, 30), body, 0.3)
  const eye: Col = () => [0.012, 0.01, 0.011]
  const eyes = mirror((m) => ball(m * 0.605, 0.13, 0.8, 0.09, 0.155, 0.19, k4(5, 6, 10, 18), k4(4, 5, 8, 14), eye, 0.09)), sock = q ? mirror((m) => ball(m * SOCKET.x, SOCKET.y - 0.02, SOCKET.z, 0.085, 0.05, 0.085, k4(0, 0, 8, 12), k4(0, 0, 5, 8), amber, 0.25)) : []
  const palp = q ? mirror((m) => pipe([V(m * 0.12, -0.3, 1.2), V(m * 0.15, -0.42, 1.42), V(m * 0.1, -0.5, 1.58)], [0.032, 0.028, 0.014], 7, amber)) : []
  const clyp = q ? ball(0, 0.0, 1.32, 0.3, 0.13, 0.17, k4(0, 0, 10, 18), k4(0, 0, 7, 12), body, 0.24) : null
  const head = P(join(hd, ...eyes, ...sock, ...palp, clyp), H(hd, 210, 0.13, 3, 0.0075, V(0, 0.1, 0.45), (p) => Math.abs(p.x) < 0.56), clyp && H(clyp, 26, 0.2, 9, 0.008, V(0, 0, 0.9)))

  const seg = (z: number) => { const k = clamp((-z - 0.2) / 0.52, 0, 3.99), f = k - Math.floor(k); return 1 + 0.045 * smooth(0, 0.93, f) * (1 - smooth(0.95, 1, f)) }
  const gcol: Col = (_x, y, z) => { const k = clamp((-z - 0.2) / 0.52, 0, 3.99), f = k - Math.floor(k), e = smooth(0.86, 0.95, f), d = 0.8 + 0.4 * smooth(-0.6, 0.7, y); return [(0.085 + e * 0.26) * d, (0.034 + e * 0.115) * d, (0.02 + e * 0.035) * d] }
  const gs = loft([[0.04, 0, 0.07, 0.07], [-0.1, 0, 0.22, 0.2], [-0.34, 0.03, 0.6, 0.55], [-0.8, 0.05, 0.88, 0.82], [-1.35, 0.03, 0.88, 0.82], [-1.85, -0.04, 0.62, 0.58], [-2.25, -0.12, 0.26, 0.25], [-2.46, -0.17, 0.06, 0.06], [-2.52, -0.18, 0.01, 0.01]], k4(7, 10, 18, 32), k4(1, 2, 4, 9), gcol, 0.21, (_t, _a, z) => seg(z))
  const gaster = P(gs, H(gs, 420, 0.19, 4, 0.006, V(0, 0, -1.5)))

  // 大顎：上下對稱，左右用繞 z 轉 180 度共用
  const mand = P(blob((d) => { const t = (d.z + 1) / 2, w = 0.15 * (1 - t * 0.55), bend = -0.34 * t * t, teeth = t > 0.45 ? 0.03 * Math.sin(t * 42) * (d.x < 0 ? 1 : 0) : 0; return V(0.06 + d.x * w + bend + teeth, d.y * 0.075 * (1 - t * 0.5), -0.06 + t * 0.74) }, k4(4, 6, 9, 16), k4(4, 6, 12, 22), (_x, _y, z) => { const k = 1 - smooth(0.3, 0.68, z) * 0.75; return [0.34 * k, 0.12 * k, 0.04 * k] }, 0.22))
  const L = (R: [number, number][], n: number, col: Col, gl = 0.34) => loft(R.map(([z, r]) => [z, 0, r, r]), k4(3, 5, Math.ceil(n * 0.6), n), k4(1, 1, 1, 3), col, gl)
  const sc = L([[0, 0.03], [0.05, 0.05], [0.5, 0.046], [0.9, 0.062], [1, 0.03]], 9, amber), scape = P(sc, H(sc, 40, 0.07, 5, 0.005, V(0, 0, 0.6)))
  const fr: [number, number][] = [[0, 0.02]]; const nb = k4(1, 1, 6, 11); for (let i = 0; i < nb; i++) { const a = i / nb, w = 0.04 + 0.02 * a; fr.push([a + 0.02 / nb + 0.004, w * 0.55], [a + 0.55 / nb, w], [a + 0.92 / nb, w * 0.92]) } fr.push([1, 0.008])
  const fu = loft(fr.map(([z, r]) => [z, -0.1 * z * z, r, r]), k4(3, 5, 5, 9), k4(1, 1, 1, 2), amber, 0.5), funi = P(fu, H(fu, 90, 0.055, 6, 0.004, V(0, 0, 0.5)))
  const fe = L([[0, 0.05], [0.06, 0.085], [0.3, 0.135], [0.6, 0.12], [0.9, 0.075], [0.97, 0.082], [1, 0.03]], 12, amber, 0.26), femur = P(fe, H(fe, 46, 0.12, 7, 0.0065, V(0, 0, 0.7)))
  const ti = L([[0, 0.04], [0.04, 0.066], [0.3, 0.075], [0.75, 0.088], [0.95, 0.08], [1, 0.03]], 10, amber, 0.32), tibia = P(join(ti, q ? pipe([V(0, -0.05, 0.94), V(0, -0.15, 1.02)], [0.02, 0.003], 5, amber) : null), H(ti, 60, 0.11, 8, 0.0065, V(0, 0, 0.8)))
  const tr: [number, number][] = [[0, 0.02]]; if (!q) tr.push([0.3, 0.05], [0.8, 0.036]); else for (let i = 0; i < 4; i++) { const a = 0.02 + i * 0.23, b = a + 0.2; tr.push([a, 0.032], [b, 0.052 - i * 0.004], [b + 0.015, 0.03]) } tr.push([1, 0.02])
  const ta = L(tr, 7, amber, 0.4), tarsus = P(join(ta, ...(lv === 3 ? mirror((m) => pipe([V(m * 0.01, 0, 0.98), V(m * 0.045, 0.03, 1.04), V(m * 0.065, -0.015, 1.1)], [0.014, 0.011, 0.002], 4, rgb(0.1, 0.05, 0.02))) : [])), H(ta, 46, 0.06, 9, 0.0045, V(0, -0.3, 0.6)))
  return { thorax, head, gaster, mand, scape, funi, femur, tibia, tarsus }
}
