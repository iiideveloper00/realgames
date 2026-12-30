import * as T from 'three'
import {KTX2Loader} from 'three/addons/loaders/KTX2Loader.js'
import {shareBasis} from '../render/scan'
import {rng} from './math'

let loader:KTX2Loader
/** Several Android drivers advertise ASTC but refuse its layered uploads. */
export function initKtx(renderer:T.WebGLRenderer) {
  loader=new KTX2Loader().setTranscoderPath('./basis/').setWorkerLimit(2).detectSupport(renderer)
  shareBasis(loader)
  const gl=renderer.getContext() as WebGL2RenderingContext
  if (!gl.getExtension('WEBGL_compressed_texture_astc')) return
  const old=gl.getParameter(gl.TEXTURE_BINDING_2D_ARRAY)
  const probe=gl.createTexture()
  for (let i=0;i<9 && gl.getError();i++);
  gl.bindTexture(gl.TEXTURE_2D_ARRAY,probe)
  gl.compressedTexImage3D(gl.TEXTURE_2D_ARRAY,0,0x93b0,4,4,2,0,new Uint8Array(32))
  const invalid=gl.getError()!==gl.NO_ERROR
  gl.bindTexture(gl.TEXTURE_2D_ARRAY,old)
  gl.deleteTexture(probe)
  if (invalid) {
    const config=(loader as unknown as {workerConfig:Record<string,boolean>}).workerConfig
    config.astcSupported=false
    config.astcHDRSupported=false
    config.etc2Supported=true
  }
}
const slots=new Map<string,{value:T.Texture}>()

/** Tileable mineral flecks and matching tangent normals for offline launches. */
function fallback(normal:boolean) {
  const random=rng(71)
  const data=new Uint8Array(128*128*4)
  for (let i=0;i<data.length;i+=4) {
    const x=(i/4)%128,y=Math.floor(i/512)
    const grain=random()-.5
    const v=grain*68+Math.sin(x*.245+Math.sin(y*.147)*2)*11+Math.sin(y*.54)*8
    data.set(normal?[128+grain*76,128+(random()-.5)*70,246,255]:[175+v,106+v*.8,61+v*.52,255],i)
  }
  return new T.DataTexture(data,128,128)
}
function setup(tex:T.Texture,name:string) {
  tex.wrapS=tex.wrapT=T.RepeatWrapping
  tex.colorSpace=name.endsWith('_n')?T.NoColorSpace:T.SRGBColorSpace
  tex.magFilter=T.LinearFilter
  if (tex instanceof T.DataTexture) tex.generateMipmaps=true
  tex.minFilter=T.LinearMipmapLinearFilter
  tex.needsUpdate=true
  return tex
}
export function tile(name:string) {
  if (!slots.has(name)) slots.set(name,{value:setup(fallback(name.endsWith('_n')),name)})
  return slots.get(name)!
}

const layers=['wall','mud','ground','comb']
function blank(normal:boolean) {
  const data=new Uint8Array(16)
  for (let i=0;i<4;i++) data.set(normal?[128,128,190,255]:[162,123,84,255],i*4)
  const t=new T.DataArrayTexture(data,1,1,4)
  t.colorSpace=normal?T.NoColorSpace:T.SRGBColorSpace
  t.needsUpdate=true
  return t
}
export const earthColor={value:blank(false) as T.Texture}
export const earthSurface={value:blank(true) as T.Texture}
function stack(maps:T.CompressedTexture[]) {
  const first=maps[0]
  if (!first.isCompressedTexture || maps.some(t=>t.format!==first.format ||
    t.image.width!==first.image.width || t.image.height!==first.image.height ||
    t.mipmaps!.length!==first.mipmaps!.length)) throw Error('incompatible texture layers')
  const levels=first.mipmaps!.map(({width,height},i)=>{
    const bytes=maps.map(t=>t.mipmaps![i].data as Uint8Array)
    const data=new Uint8Array(bytes[0].byteLength*maps.length)
    bytes.forEach((b,j)=>data.set(b,j*bytes[0].byteLength))
    return {width,height,data}
  })
  return new T.CompressedArrayTexture(levels,first.image.width,first.image.height,maps.length,first.format,first.type)
}
// A stalled transcoder must not hold the loading screen indefinitely.
function decode(url:string) {
  return new Promise<T.CompressedTexture>((resolve,reject)=>{
    let expired=false
    const timeout=setTimeout(()=>{expired=true;reject(Error('KTX2 timeout'))},30000)
    loader.load(url,tex=>{
      clearTimeout(timeout)
      if(expired) tex.dispose()
      else resolve(tex)
    },undefined,error=>{clearTimeout(timeout);reject(error)})
  })
}
async function fetchMap(name:string,small=false) {
  const local='./tex/'+(small?'small_':'')+name+'.ktx2'
  return decode(local)
}
function install(r:T.WebGLRenderer,slot:{value:T.Texture},tex:T.Texture,name:string) {
  const old=slot.value
  setup(tex,name)
  r.initTexture(tex)
  slot.value=tex
  old.dispose()
}
export const assets={progress:0,full:false,failed:[] as string[]}
async function earth(r:T.WebGLRenderer,small:boolean) {
  try {
    const pair=await Promise.all(['','_n'].map(async suffix=>
      stack(await Promise.all(layers.map(n=>fetchMap(n+suffix,small))))))
    install(r,earthColor,pair[0],'earth')
    install(r,earthSurface,pair[1],'earth_n')
  } catch { assets.failed.push(small?'preview':'earth') }
}
async function load(r:T.WebGLRenderer,name:string) {
  try { install(r,tile(name),await fetchMap(name),name) }
  catch { assets.failed.push(name) }
  finally { if (name!=='pano_gold') assets.progress+=1/20 }
}
let previews:Promise<unknown>,full:Promise<void>|undefined
export function preview(r:T.WebGLRenderer) {
  previews=Promise.all([earth(r,true),load(r,'pano_gold')])
  return previews
}
/** No queued callbacks can replace a map after this barrier. */
export function upgrade(r:T.WebGLRenderer) {
  return full??=(async()=>{
    await previews
    await Promise.all([earth(r,false).then(()=>{assets.progress+=8/20}),...['wood','shale','leaf','cuticle','hide'].flatMap(n=>[load(r,n),load(r,n+'_n')]),
      load(r,'pano_storm'),load(r,'wing')])
    assets.full=true
  })()
}
