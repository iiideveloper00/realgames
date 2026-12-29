import * as T from 'three'
import {KTX2Loader} from 'three/addons/loaders/KTX2Loader.js'
import {later} from './later'
import {rng} from './math'

let loader:KTX2Loader
/** Several Android drivers advertise ASTC but refuse its layered uploads. */
export function initKtx(renderer:T.WebGLRenderer) {
  loader=new KTX2Loader().setTranscoderPath('./basis/').setWorkerLimit(2).detectSupport(renderer)
  const gl=renderer.getContext() as WebGL2RenderingContext
  if (!gl.getExtension('WEBGL_compressed_texture_astc')) return
  const old=gl.getParameter(gl.TEXTURE_BINDING_2D_ARRAY)
  const probe=gl.createTexture()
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
const full=new Set<string>()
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
  if (!slots.has(name)) {
    const slot={value:setup(fallback(name.endsWith('_n')),name)}
    slots.set(name,slot)
    const url='./tex/s/'+name+'.webp'
    const small=new T.TextureLoader()
    small.loadAsync(url).catch(()=>small.loadAsync(url)).then(tex=>later(()=>{
      if (slots.get(name)!==slot || full.has(name)) return tex.dispose()
      slot.value.dispose()
      slot.value=setup(tex,name)
    })).catch(()=>{})
  }
  return slots.get(name)!
}
/** Chapter-only maps may finish decoding after their owner has gone. */
export function releaseTile(name:string) {
  slots.get(name)?.value.dispose()
  slots.delete(name)
  full.delete(name)
}
/** No transcoders or large textures are required before the first playable frame. */
export async function upgrade() {
  for (const [name,slot] of slots) {
    try {
      const tex=await loader.loadAsync('./tex/'+name+'.ktx2')
      later(()=>{
        if (slots.get(name)!==slot) return tex.dispose()
        slot.value.dispose()
        slot.value=setup(tex,name)
        full.add(name)
      })
    } catch { /* retain small map */ }
  }
}
