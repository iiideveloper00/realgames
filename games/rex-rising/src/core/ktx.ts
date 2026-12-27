import * as THREE from 'three'
import { KTX2Loader } from 'three/examples/jsm/loaders/KTX2Loader.js'
import { grab, watch } from './net'
/** 壓縮貼圖：在背景執行緒轉成這台手機認得的格式，直接送進顯示卡，不必解成整張點陣圖 */
let L: KTX2Loader
export function ktxInit(r: THREE.WebGLRenderer) { L = new KTX2Loader().setTranscoderPath('./basis/').setWorkerLimit((navigator.hardwareConcurrency ?? 4) >= 6 ? 3 : 2).detectSupport(r); (L as unknown as { init(): void }).init() }
/** 下載交給 grab，轉檔也有看門：轉檔程式起不來時會回報，不會一直等。同一個檔案同時被要兩次就共用 */
const fly = new Map<string, Promise<THREE.CompressedTexture>>()
const load = (url: string) => { let p = fly.get(url); if (!p) { p = grab(url).then((b) => watch(new Promise<THREE.CompressedTexture>((ok, no) => L.parse(b, ok, no)))); fly.set(url, p); const off = () => { fly.delete(url) }; p.then(off, off) } return p }
/** 先拿到貼圖物件（還沒有內容），檔案到了再填進去：材質和幾何可以先做 */
export function ktxSlot(url: string, srgb: boolean, max = 4096) {
  const t = new THREE.CompressedTexture([], 1, 1); t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = 4; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter
  /* 同一個檔案同時被要兩次時，載入器給的是同一張：各自包一份再裁 */
  const ready = load(url).then((o) => { const M = o.mipmaps!.slice(); let w = o.image.width, h = o.image.height; while (M.length > 1 && M[0].width > max) { M.shift(); w = M[0].width; h = M[0].height } t.mipmaps = M; t.image = { width: w, height: h } as never; t.format = o.format; t.type = o.type; t.needsUpdate = true; return once(t) })
  return { t, ready }
}
export const ktx = (url: string, srgb: boolean, max = 4096) => ktxSlot(url, srgb, max).ready
/** 送進顯示卡之後，記憶體裡那一份就不留了（資源被系統收走時整頁重新載入） */
const once = <T extends THREE.CompressedTexture>(t: T) => { let n = 0; for (const m of t.mipmaps!) n += m.data!.byteLength; t.userData.bytes = n; t.onUpdate = () => { for (const m of t.mipmaps!) (m as { data: unknown }).data = null; t.onUpdate = null }; return t }
/** 好幾張同尺寸的壓縮貼圖疊成一個陣列貼圖（地面四層） */
export async function ktxArray(urls: string[], srgb: boolean, max: number) {
  const T = await Promise.all(urls.map((u) => ktx(u, srgb, max))), a = T[0], mm = a.mipmaps!.map((m, i) => { const n = m.data!.byteLength, d = new Uint8Array(n * T.length); T.forEach((t, k) => { const s = t.mipmaps![i].data!; d.set(new Uint8Array(s.buffer, s.byteOffset, s.byteLength), k * n) }); return { data: d, width: m.width, height: m.height } })
  const t = new THREE.CompressedArrayTexture(mm as unknown as THREE.CompressedTextureMipmap[], a.mipmaps![0].width, a.mipmaps![0].height, T.length, a.format as THREE.CompressedPixelFormat, a.type); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.anisotropy = 4; t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.needsUpdate = true; return once(t)
}
