import * as THREE from 'three'
import { KTX2Loader } from 'three/examples/jsm/loaders/KTX2Loader.js'

/** 壓縮貼圖：在背景執行緒轉成這支手機的晶片直接能讀的格式（ASTC／ETC2／BC7），一個像素一個位元組 */
let K: KTX2Loader | null = null
export function initKtx(r: THREE.WebGLRenderer) { K = new KTX2Loader().setWorkerLimit(2).detectSupport(r); void K.init() }
/** 轉碼的執行緒如果死掉不會回報：等太久就當作失敗，畫面才走得到「再試一次」 */
const one = (b: ArrayBuffer) => new Promise<THREE.CompressedTexture>((ok, no) => { const t = setTimeout(() => no(new Error('貼圖轉碼逾時')), 40000); K!.parse(b, x => { clearTimeout(t); ok(x as THREE.CompressedTexture) }, e => { clearTimeout(t); no(e) }) })
/** 一包貼圖（tools/make_ktx2.mjs 打包）：拆開後各自轉碼 */
export async function loadPack(url: string): Promise<THREE.CompressedTexture[]> {
  const r = await fetch(url); if (!r.ok) throw new Error(`${url} ${r.status}`); const b = await r.arrayBuffer(), h = new DataView(b), n = h.getUint32(0, true), L: ArrayBuffer[] = []; let o = 4 + n * 4
  for (let i = 0; i < n; i++) { const l = h.getUint32(4 + i * 4, true); L.push(b.slice(o, o + l)); o += (l + 3) & ~3 }
  return Promise.all(L.map(one))
}
export function setup<T extends THREE.Texture>(t: T, aniso: number, repeat = false) { t.colorSpace = THREE.NoColorSpace; t.wrapS = t.wrapT = repeat ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.anisotropy = aniso; t.needsUpdate = true; return t }
/** 同尺寸的幾張疊成陣列貼圖 */
export function stack(L: THREE.CompressedTexture[], aniso: number) {
  const M = L[0].mipmaps!.map((m, k) => { const s = L.map(t => t.mipmaps![k].data as unknown as Uint8Array), d = new Uint8Array(s.reduce((a, x) => a + x.byteLength, 0)); let o = 0; for (const x of s) { d.set(x, o); o += x.byteLength } return { data: d, width: m.width, height: m.height } })
  const t = new THREE.CompressedArrayTexture(M as any, M[0].width, M[0].height, L.length, L[0].format as any, L[0].type as any); return setup(t, aniso, true)
}
/** 貼圖佔多少顯示記憶體（MB）：壓縮的照實際位元組，其他照格式算 */
export function texMB(L: Iterable<THREE.Texture>) {
  let n = 0; const S = new Set(L); for (const t of S) { const m = t.mipmaps as { data: ArrayBufferView }[] | undefined; if ((t as any).isCompressedTexture && m?.length) { for (const k of m) n += k.data?.byteLength ?? 0; continue }
    const im = t.image as any; if (!im) continue; const B = t.type === THREE.HalfFloatType ? 8 : t.type === THREE.FloatType ? 16 : t.format === THREE.RedFormat ? 1 : t.format === THREE.RedIntegerFormat || t.format === THREE.RGFormat ? 2 : 4; n += (im.width || im.videoWidth || 0) * (im.height || 0) * (im.depth || 1) * B * (t.generateMipmaps ? 1.333 : 1) }
  return n / 1048576
}
