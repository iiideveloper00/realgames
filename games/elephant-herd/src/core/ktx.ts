import { WebGLUtils } from 'three/src/renderers/webgl/WebGLUtils.js'
import * as THREE from 'three'
import { KTX2Loader } from 'three/examples/jsm/loaders/KTX2Loader.js'
import { grab, watch } from './net'
/** 壓縮貼圖：在背景執行緒轉成這台手機認得的格式，直接送進顯示卡，不必解成整張點陣圖 */
let L: KTX2Loader
export const basisLoader=()=>L
/** 安卓的瀏覽器核心會拒收「多層 ASTC 貼圖」（three.js #29539），單張卻正常，電腦上測不出來。先用最小的一張試，不收就改用 ETC2 */
export function astcLayersOk(gl: WebGL2RenderingContext) {
  if (!gl.getExtension('WEBGL_compressed_texture_astc')) return true
  const T = gl.TEXTURE_2D_ARRAY, old = gl.getParameter(gl.TEXTURE_BINDING_2D_ARRAY), t = gl.createTexture(); for (let i = 0; i < 9 && gl.getError(); i++); gl.bindTexture(T, t)
  gl.compressedTexImage3D(T, 0, 0x93B0, 4, 4, 2, 0, new Uint8Array(32)); const ok = gl.getError() === 0; gl.bindTexture(T, old); gl.deleteTexture(t); return ok
}
export function ktxInit(r: THREE.WebGLRenderer) { L = new KTX2Loader().setTranscoderPath('./basis/').setWorkerLimit((navigator.hardwareConcurrency ?? 4) >= 6 ? 3 : 2).detectSupport(r)
  const config=(L as unknown as {workerConfig:{astcSupported:boolean;astcHDRSupported?:boolean;bptcSupported:boolean;etc2Supported:boolean}}).workerConfig
  if(config.astcSupported&&!astcLayersOk(r.getContext() as WebGL2RenderingContext)){
    config.astcSupported=false;config.astcHDRSupported=false
    if(config.etc2Supported)config.bptcSupported=false
  }
  ;(L as unknown as { init(): void }).init() }
/** 下載交給 grab，轉檔也有看門：轉檔程式起不來時會回報，不會一直等。同一個檔案同時被要兩次就共用 */
const fly = new Map<string, Promise<THREE.CompressedTexture>>()
const load = (url: string) => { let p = fly.get(url); if (!p) { p = grab(url).then((b) => watch(new Promise<THREE.CompressedTexture>((ok, no) => L.parse(b, ok, no)))); fly.set(url, p); const off = () => { fly.delete(url) }; p.then(off, off) } return p }
/** 先拿到貼圖物件（還沒有內容），檔案到了再填進去：材質和幾何可以先做 */
export function ktxSlot(url: string, srgb: boolean, max = 4096) {
  const t = new THREE.CompressedTexture([], 1, 1); t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = 4; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter
  /* 同一個檔案同時被要兩次時，載入器給的是同一張：各自包一份再裁 */
  const ready = load(url).then((o) => { const M = o.mipmaps!.map(m=>({...m})); let w = o.image.width, h = o.image.height; while (M.length > 1 && M[0].width > max) { M.shift(); w = M[0].width; h = M[0].height } t.mipmaps = M; t.image = { width: w, height: h } as never; t.format = o.format; t.type = o.type; t.needsUpdate = true; return once(t) })
  return { t, ready }
}
export const ktx = (url: string, srgb: boolean, max = 4096) => ktxSlot(url, srgb, max).ready
/** 送進顯示卡之後，記憶體裡那一份就不留了（資源被系統收走時整頁重新載入） */
const once = <T extends THREE.CompressedTexture>(t: T) => {
  t.userData.bytes = t.mipmaps!.reduce((n,m)=>n+m.data.byteLength,0)
  // A cached sky or another slot may still be streaming these same mip records.
  // Release this owner's list only. Never null the data in someone else's record.
  t.onUpdate = () => { t.mipmaps = []; t.onUpdate = null }
  return t
}
/** 好幾張同尺寸的壓縮貼圖疊成一個陣列貼圖（地面四層） */
export async function ktxArray(urls: string[], srgb: boolean, max: number) {
  const T = await Promise.all(urls.map((u) => ktx(u, srgb, max))), a = T[0]
  if(T.some(t=>t.format!==a.format || t.image.width!==a.image.width || t.image.height!==a.image.height || t.mipmaps!.length!==a.mipmaps!.length))throw Error('KTX2 array format mismatch')
  const mm = a.mipmaps!.map((m, i) => { const n = m.data!.byteLength, d = new Uint8Array(n * T.length); T.forEach((t, k) => { const s = t.mipmaps![i].data!; d.set(new Uint8Array(s.buffer, s.byteOffset, s.byteLength), k * n) }); return { data: d, width: m.width, height: m.height } })
  const t = new THREE.CompressedArrayTexture(mm as unknown as THREE.CompressedTextureMipmap[], a.mipmaps![0].width, a.mipmaps![0].height, T.length, a.format as THREE.CompressedPixelFormat, a.type); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.anisotropy = 2; t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.needsUpdate = true; return once(t)
}

// Allocate immutable storage through three, then populate whole compression block rows.
// All detail jobs share the same frame allowance, including the three-layer terrain.
export const STREAM_BYTES=448*1024
export function* slices(width:number,height:number,bytes:number,raw=false){
  const block=raw?1:4,rows=Math.ceil(height/block),pitch=bytes/rows
  const step=Math.floor(STREAM_BYTES/pitch)
  if(!Number.isInteger(pitch)||step<1)throw Error('invalid block pitch')
  for(let i=0;i<rows;i+=step){
    const n=Math.min(rows-i,step)
    yield {y:i*block,h:Math.min(height-i*block,n*block),start:i*pitch,length:n*pitch}
  }
}
export function streamTextures(r:THREE.WebGLRenderer){
  const gl=r.getContext() as WebGL2RenderingContext,utils=new WebGLUtils(gl,r.extensions)
  let queue=Promise.resolve(),left=0
  async function reserve(n:number){
    if(n>left){
      await new Promise<void>(ok=>requestAnimationFrame(()=>ok()))
      left=STREAM_BYTES
    }
    left-=n
  }
  async function send(t:THREE.Texture){
    const props=r.properties.get(t) as {__webglTexture?:WebGLTexture}
    if(props.__webglTexture)return
    if(!(t instanceof THREE.CompressedTexture)){
      const size=t.image as {width:number;height:number}
      await reserve(size.width*size.height*8)
      r.initTexture(t);return
    }
    const array=t instanceof THREE.CompressedArrayTexture,depth=array?t.image.depth:1
    const target=array?gl.TEXTURE_2D_ARRAY:gl.TEXTURE_2D
    const format=utils.convert(t.format,t.colorSpace),raw=Number(t.format)===THREE.RGBAFormat
    if(!format)throw Error('unsupported texture')
    const finish=t.onUpdate, levels=t.mipmaps!
    if(!levels.length)throw Error('missing texture storage after upload')
    t.onUpdate=null;t.source.dataReady=false
    try{r.initTexture(t)}finally{t.source.dataReady=true;t.onUpdate=finish}
    const handle=props.__webglTexture
    if(!handle)throw Error('no texture storage')
    for(const [level,m] of levels.entries()){
      const bytes=m.data!.byteLength/depth
      for(let layer=0;layer<depth;layer++)for(const part of slices(m.width,m.height,bytes,raw)){
        await reserve(part.length)
        const data=new Uint8Array(m.data!.buffer,m.data!.byteOffset+layer*bytes+part.start,part.length)
        r.state.activeTexture(gl.TEXTURE0);r.state.bindTexture(target,handle)
        if(raw){
          if(array)gl.texSubImage3D(target,level,0,part.y,layer,m.width,part.h,1,format,gl.UNSIGNED_BYTE,data)
          else gl.texSubImage2D(target,level,0,part.y,m.width,part.h,format,gl.UNSIGNED_BYTE,data)
        }else if(array)gl.compressedTexSubImage3D(target,level,0,part.y,layer,m.width,part.h,1,format,data)
        else gl.compressedTexSubImage2D(target,level,0,part.y,m.width,part.h,format,data)
      }
    }
    finish?.(t)
  }
  return (t:THREE.Texture)=>{
    const job=queue.then(()=>send(t))
    queue=job.catch(()=>{})
    return job
  }
}
