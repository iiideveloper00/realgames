import * as THREE from 'three'
import { KTX2Loader } from 'three/examples/jsm/loaders/KTX2Loader.js'
import { grab, watch } from './net'
import { smallLevels, splitTexture } from './opening'
/** 壓縮貼圖：在背景執行緒轉成這台手機認得的格式，直接送進顯示卡，不必解成整張點陣圖 */
let L: KTX2Loader
let started: Promise<unknown>
export function ktxInit(r: THREE.WebGLRenderer) {
  renderer = r
  L = new KTX2Loader().setTranscoderPath('./basis/').setWorkerLimit((navigator.hardwareConcurrency ?? 4) >= 6 ? 3 : 2).detectSupport(r)
  const loader = L as unknown as { init(): Promise<unknown>; transcoderPending: Promise<unknown> | null; workerConfig: {astcSupported:boolean;etc2Supported:boolean} }
  if (loader.workerConfig.etc2Supported) loader.workerConfig.astcSupported=false
  started = watch(loader.init()).catch(()=>{
    loader.transcoderPending=null
    return watch(loader.init())
  })
  started.catch(()=>{})
}
/** 下載交給 grab，轉檔也有看門：轉檔程式起不來時會回報，不會一直等。同一個檔案同時被要兩次就共用 */
const fly = new Map<string, Promise<THREE.CompressedTexture>>()
const prefix = new Map<string, ArrayBuffer>()
const upgrades: (() => Promise<void>)[] = []
const split = (url:string) => import.meta.env.VITE_PACKED && splitTexture(url)
async function bytes(url:string, full:boolean) {
  if (!split(url)) return grab(url)
  if (!full) {
    const b = await grab(url+'.base')
    prefix.set(url,b.slice(0))
    smallLevels(b,url,true)
    return b
  }
  const a=prefix.get(url)!, b=await grab(url+'.more',2)
  const all=new Uint8Array(a.byteLength+b.byteLength)
  all.set(new Uint8Array(a)); all.set(new Uint8Array(b),a.byteLength)
  return all.buffer
}
function load(url:string, full=false) {
  const key=full ? url+'.more' : url
  let p=fly.get(key)
  if (!p) {
    p=Promise.all([bytes(url,full),started]).then(([b])=>watch(new Promise<THREE.CompressedTexture>((ok,no)=>L.parse(b,ok,no))))
    fly.set(key,p)
    const off=()=>{fly.delete(key)}
    // 地面與岩石共用同一檔，補圖做完才釋放。
    p.then(split(url) ? undefined : off,off)
  }
  return p
}
// 同一個佇列也供後來載入的恐龍使用，每個畫面至多上傳一張貼圖。
const queue: (()=>void)[]=[]
export function upload(draw:()=>void) {
  return new Promise<void>((ok,no)=>{
    queue.push(()=>{try { draw(); ok() } catch(e){ no(e) }})
    if(queue.length===1) requestAnimationFrame(pump)
  })
}
function pump() {
  queue.shift()!()
  if(queue.length) requestAnimationFrame(pump)
}
let renderer: THREE.WebGLRenderer
function upgrade(t:THREE.CompressedTexture, make:()=>Promise<THREE.CompressedTexture>) {
  upgrades.push(async()=>{
    const next=await make()
    await upload(()=>{
      // 維持同一個 sampler、材質與色域。只重新配置貼圖儲存空間。
      t.dispose()
      t.mipmaps=next.mipmaps; t.image=next.image
      t.format=next.format; t.type=next.type; t.needsUpdate=true
      renderer.initTexture(once(t))
    })
  })
}
export async function finishTextures() {
  for(const job of upgrades.splice(0)) {
    try { await job() } catch { /* 斷線仍保留小圖 */ }
  }
  prefix.clear()
  for(const url of fly.keys()) if(split(url)) fly.delete(url)
}
/** 先拿到貼圖物件（還沒有內容），檔案到了再填進去：材質和幾何可以先做 */
export function ktxSlot(url: string, srgb: boolean, max = 4096, full=false, layer=false) {
  const t = new THREE.CompressedTexture([], 1, 1); t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = 4; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter
  /* 同一個檔案同時被要兩次時，載入器給的是同一張：各自包一份再裁 */
  if (!layer && !full && split(url)) upgrade(t,()=>ktxSlot(url,srgb,max,true).ready)
  const ready = load(url,full).then((o) => { const M = o.mipmaps!.map(m=>({...m})); let w = o.image.width, h = o.image.height; while (M.length > 1 && M[0].width > max) { M.shift(); w = M[0].width; h = M[0].height } t.mipmaps = M; t.image = { width: w, height: h } as never; t.format = o.format; t.type = o.type; t.needsUpdate = true; return once(t) })
  return { t, ready }
}
export const ktx = (url: string, srgb: boolean, max = 4096) => ktxSlot(url, srgb, max).ready
/** 送進顯示卡之後，記憶體裡那一份就不留了（資源被系統收走時整頁重新載入） */
const once = <T extends THREE.CompressedTexture>(t: T) => { let n = 0; for (const m of t.mipmaps!) n += m.data!.byteLength; t.userData.bytes = n; t.onUpdate = () => { for (const m of t.mipmaps!) (m as { data: unknown }).data = null; t.onUpdate = null }; return t }
/** 好幾張同尺寸的壓縮貼圖疊成一個陣列貼圖（地面四層） */
export async function ktxArray(urls: string[], srgb: boolean, max: number, full=false):Promise<THREE.CompressedArrayTexture> {
  const T = await Promise.all(urls.map((u) => ktxSlot(u,srgb,max,full,true).ready)), a = T[0], mm = a.mipmaps!.map((m, i) => { const n = m.data!.byteLength, d = new Uint8Array(n * T.length); T.forEach((t, k) => { const s = t.mipmaps![i].data!; d.set(new Uint8Array(s.buffer, s.byteOffset, s.byteLength), k * n) }); return { data: d, width: m.width, height: m.height } })
  const t = new THREE.CompressedArrayTexture(mm as unknown as THREE.CompressedTextureMipmap[], a.mipmaps![0].width, a.mipmaps![0].height, T.length, a.format as THREE.CompressedPixelFormat, a.type); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.anisotropy = 4; t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.needsUpdate = true
  if (!full && split(urls[0])) upgrade(t,()=>ktxArray(urls,srgb,max,true))
  return once(t)
}
