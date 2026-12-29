import { clamp, fbm3, lerp, smooth } from '../core/num'
/** 基地設施的整平地：x、地面高、z、整平半徑 */
export const FLAT: Record<string, [number, number, number, number]> = { radar: [-14, 33, -9, 6], fuel: [27, 23.5, 37, 9], med: [2, 27.5, -42, 9], shop: [0, 20.5, 43, 9], dorm: [-33, 19.5, -30, 10], mast: [-50, 25.5, 8, 6], hangar: [61, 18, 9, 10], pier: [66, 2.6, 52, 0] }
const PAD = {x:38,y:15.2,z:-18}, LIGHT = {x:-34,z:22}, hangar = {x:12,z:-4}
/** 火山岩小島：機坪、機棚、燈塔 */
export function isleH(x: number, z: number) {
  const a = Math.atan2(z, x), r = Math.hypot(x * 0.86, z * 1.12), edge = 78 + 17 * fbm3(Math.cos(a) * 1.7 + 4, Math.sin(a) * 1.7, 0.5, 4) * 2 + 9 * Math.sin(a * 3 + 1), t = r / edge
  let h = 19 * smooth(1.10, 0.80, t) + 13 * smooth(0.85, 0.0, t) + (fbm3(x * 0.032 + 3, 0.2, z * 0.032, 5) * 13) * smooth(1.35, 0.9, t) + fbm3(x * 0.14, 1.7, z * 0.14, 4) * 3.2 * smooth(1.5, 0.95, t) * (0.35 + 0.65 * smooth(0.55, 1, t)) - 24 * smooth(0.98, 1.75, t) + 1.2 * smooth(1.2, 0.9, t)
  const f = (p: {x:number,z:number}, y: number, r0: number, r1: number) => { h = lerp(h, y, 1 - smooth(r0, r1, Math.hypot(x - p.x, z - p.z))) }; f(PAD, PAD.y, 17, 34); f(hangar, 16.4, 12, 26); f(LIGHT, 25, 5, 20); for (const k in FLAT) { const q = FLAT[k]; if (q[3]) f({ x: q[0], z: q[2] }, q[1], q[3], q[3] + 9) } return h
}
export function* coast() {
  const n=256, data=new Uint8Array(n*n)
  for(let j=0;j<n;j++){
    for(let i=0;i<n;i++) data[j*n+i]=255*clamp(isleH(((i+.5)/n*2-1)*168,((j+.5)/n*2-1)*168)/60+.5)
    yield
  }
  return data
}
