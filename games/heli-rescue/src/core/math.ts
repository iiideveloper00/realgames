import { Vector3 } from '@babylonjs/core/Maths/math.vector'
import { lerp } from './num'
export * from './num'
/** 與幀率無關的趨近 */
export const damp = (a: number, b: number, rate: number, dt: number) => lerp(a, b, 1 - Math.exp(-rate * dt))
export const wrapPi = (a: number) => { while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI; return a }
export const DEG = Math.PI / 180
export const V = (x = 0, y = 0, z = 0) => new Vector3(x, y, z)
/** 這一格就用完的向量：循環取用，不配置記憶體。不可以存起來、也不可以傳給會留著它的函式 */
const ring = Array.from({ length: 256 }, () => new Vector3()); let ri = 0
export const T3 = (x = 0, y = 0, z = 0) => ring[(ri = (ri + 1) & 255)].set(x, y, z)
export const hdist = (a: { x: number; z: number }, b: { x: number; z: number }) => Math.hypot(a.x - b.x, a.z - b.z)
/** 把一件重活切成小段：每做滿 ms 毫秒就讓瀏覽器畫一格、收一次觸控 */
const gate = new MessageChannel(), queue: (() => void)[] = []; gate.port1.onmessage = () => queue.shift()?.()
/** 讓出一下主執行緒；setTimeout 連續用會被瀏覽器硬加 4 毫秒，切很多段時很可觀 */
export const rest = () => new Promise<void>((f) => { queue.push(f); gate.port2.postMessage(0) })
/** 必要下載逾時或斷線時，略過快取再試一次。 */
export async function download(url: string) {
  for (let attempt = 0; ; attempt++) {
    const controller = new AbortController(), timer = setTimeout(() => controller.abort(), 18000)
    try {
      const r = await fetch(url, { signal: controller.signal, cache: attempt ? 'reload' : 'default' })
      if (!r.ok) throw new Error(url + ' ' + r.status)
      return await r.arrayBuffer()
    } catch (e) { if (attempt) throw e }
    finally { clearTimeout(timer) }
  }
}
export const bitmap = async (url: string) => createImageBitmap(new Blob([await download(url)]))
export async function slice<T>(g: Generator<unknown, T>, ms = 12): Promise<T> { let t = performance.now(); for (;;) { const r = g.next(); if (r.done) return r.value; if (performance.now() - t > ms) { await rest(); t = performance.now() } } }
/** 任務開場佈置到一半的記號：讓瀏覽器先畫一格 */
export const breath = () => true
/** 在任務程式裡分段造東西 */
export function* bits<T>(g: Generator<unknown, T>): Generator<() => boolean, T, unknown> { for (;;) { const r = g.next(); if (r.done) return r.value; yield breath } }
/** 一口氣做完 */
export function whole<T>(g: Generator<unknown, T>): T { for (;;) { const r = g.next(); if (r.done) return r.value } }
