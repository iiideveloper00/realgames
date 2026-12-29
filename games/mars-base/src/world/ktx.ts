// KTX2 壓縮貼圖：下載後在背景執行緒轉成手機晶片的原生格式（ASTC／ETC2，電腦上是 BC7），顯示記憶體只要原本的八分之一到四分之一，主執行緒不用解碼。
import { registerTextureLoader } from '@babylonjs/core/Materials/Textures/Loaders/textureLoaderManager'
import type { InternalTexture } from '@babylonjs/core/Materials/Textures/internalTexture'
import type { Engine } from '@babylonjs/core/Engines/engine'
import { bin } from '../pre'
interface Lv { w: number; h: number; d: Uint8Array }
type F = [number, number]   // [轉檔器的格式, WebGL 的格式]
const wait = new Map<number, { timeout: number; ok: (r: { L: Lv[]; gl: number; size:number }) => void; no: (e: Error) => void }>(); let ws: Worker[] = [], id = 0, U: F[], E: F[], left = 0, timer = 0
export const texBytes = new WeakMap<InternalTexture, number>()
export function useKtx(e: Engine) {
  const c = e.getCaps() as any, ast: F = [10, 37808], bc7: F = [7, 36492], raw: F = [13, 0]
  U = c.astc ? [ast, ast] : c.bptc ? [bc7, bc7] : c.etc2 ? [[0, 37492], [1, 37496]] : c.s3tc ? [[2, 33776], [3, 33779]] : [raw, raw]
  E = c.etc2 ? [[0, 37492], [1, 37496]] : c.bptc ? [bc7, bc7] : c.s3tc ? [[2, 33776], [3, 33779]] : c.astc ? [ast, ast] : [raw, raw]
  boot(); registerTextureLoader('.ktx2', () => ({ supportCascades: false, loadCubeData() { /* 用不到 */ }, loadData(data: ArrayBufferView | ArrayBuffer, t: InternalTexture, cb: (w: number, h: number, mip: boolean, comp: boolean, done: () => void, fail?: boolean) => void) {
    const buf = data instanceof ArrayBuffer ? data : data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength) as ArrayBuffer
    const head = buf.slice(0)
    turn(buf).then(({ L, gl, size }) => {
      if(head.byteLength<size) pending.push({t,head,size})
      let n = 0; for (const l of L) n += l.d.byteLength; texBytes.set(t, n); if (gl) t.format = gl; cb(L[0].w, L[0].h, true, true, () => { L.forEach((l, i) => gl ? e._uploadCompressedDataToTextureDirectly(t, gl, l.w, l.h, l.d, 0, i) : e._uploadDataToTextureDirectly(t, l.d, 0, i)) }) }, err => { console.error(err); cb(1, 1, false, false, () => {}, true) })
  } }))
}
// 只在可操作後抓尾段，最多兩張在途。原材質與 InternalTexture 都不更換。
const pending:{t:InternalTexture;head:ArrayBuffer;size:number}[]=[]
let loading=0
const uploads:Generator[]=[]
export function streamMaps(engine:Engine){
  if(uploads.length && uploads[0].next().done)uploads.shift()
  if(!pending.length || loading+uploads.length>=2)return
  const {t,head,size}=pending.shift()!
  if(!t._hardwareTexture)return
  loading++
  bin(t.url.split('?')[0]+'.part',size-head.byteLength).then(tail=>{
    const bytes=new Uint8Array(size)
    bytes.set(new Uint8Array(head));bytes.set(new Uint8Array(tail),head.byteLength)
    return turn(bytes.buffer)
  }).then(({L,gl})=>uploads.push(upload(engine,t,L,gl)))
    .catch(e=>console.warn('保留小圖',t.url,e)).finally(()=>loading--)
}
// 另建一張完整貼圖才交換。一次最多 256 KiB，壓縮格式按 4×4 區塊切列。
function* upload(engine:Engine,t:InternalTexture,L:Lv[],format:number){
  const gl=engine._gl, target=gl.TEXTURE_2D, tex=gl.createTexture()
  if(!tex)return
  const h=t._hardwareTexture
  let bytes=0
  for(let level=0;level<L.length;level++){
    const {w,h:height,d}=L[level]
    bytes+=d.length
    const block=format?4:1, rows=Math.ceil(height/block), stride=d.length/rows
    const batch=Math.max(1,Math.floor(262144/stride))
    for(let i=0;i<rows;i+=batch){
      if(!h || !h.underlyingResource || t._hardwareTexture!==h){gl.deleteTexture(tex);return}
      engine._bindTextureDirectly(target,null,true)
      gl.bindTexture(target,tex)
      if(!level&&!i){
        gl.texStorage2D(target,L.length,format||gl.RGBA8,w,height)
        gl.texParameteri(target,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)
        gl.texParameteri(target,gl.TEXTURE_MAG_FILTER,gl.LINEAR)
      }
      const slice=d.subarray(i*stride,Math.min(rows,i+batch)*stride), count=Math.min(batch*block,height-i*block)
      if(format)gl.compressedTexSubImage2D(target,level,0,i*block,w,count,format,slice)
      else gl.texSubImage2D(target,level,0,i,w,count,gl.RGBA,gl.UNSIGNED_BYTE,slice)
      gl.bindTexture(target,null)
      if(i+batch<rows || level+1<L.length)yield
    }
  }
  const old=h!.underlyingResource
  h!.set(tex)
  t.width=t.baseWidth=L[0].w;t.height=t.baseHeight=L[0].h
  t._cachedWrapU=t._cachedWrapV=t._cachedAnisotropicFilteringLevel=null
  texBytes.set(t,bytes)
  engine.resetTextureCache()
  gl.deleteTexture(old)
}
function boot() { if (ws.length) return; ws = [0].map(() => { const w = new Worker('./basis/worker.js'); w.onmessage = ({ data: d }) => { const q = wait.get(d.id); if (!q) return; clearTimeout(q.timeout); wait.delete(d.id); if (--left === 0) { clearTimeout(timer); timer = window.setTimeout(bye, 8000) } d.err ? q.no(new Error(d.err)) : q.ok(d) }; w.onerror = () => { for (const q of wait.values()) { clearTimeout(q.timeout); q.no(new Error('貼圖轉檔程式開不起來')) } wait.clear(); left = 0; clearTimeout(timer); bye() /* 壞掉的執行緒收掉，下次重開 */ }; return w }) }
/** 都轉完了就收掉背景執行緒，把轉檔器佔的記憶體還給手機 */
function bye() { if (left) return; for (const w of ws) w.terminate(); ws = [] }
function turn(buf: ArrayBuffer) { boot(); clearTimeout(timer); return new Promise<{ L: Lv[]; gl: number; size:number }>((ok, no) => { const i = id++; const timeout = window.setTimeout(() => { const q = wait.get(i); if (!q) return; wait.delete(i); left = Math.max(0, left - 1); q.no(new Error('貼圖轉檔太久')) ; bye() }, 40000); wait.set(i, { ok, no, timeout }); left++; ws[i % ws.length].postMessage({ id: i, buf, u: U, e: E }, [buf]) }) }
