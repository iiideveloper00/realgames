import * as T from 'three'
import { KTX2Loader } from 'three/examples/jsm/loaders/KTX2Loader.js'
import { uploadTexture } from '../render/upload'
import { loadReflection } from '../render/reflection'

const terrain=['soil','moss','leaf','bark','stone','lichen','litter','grass']
const flora=['daisy','poppy','sunflower','foxglove','disc']
const withRelief=(names:string[])=>names.concat(names.map(n=>n+'_n'))
type Slot={value:T.Texture}
const subscribers=new Map<string,Set<Slot>>()
const cache=new Map<string,T.Texture>()
let loading:Promise<void>|undefined
export function materialSlot(name:string,slot:Slot,placeholder:T.Texture){
  const slots=subscribers.get(name)??new Set<Slot>()
  subscribers.set(name,slots)
  slots.add(slot)
  slot.value=cache.get(name)??placeholder
  placeholder.addEventListener('dispose',()=>slots.delete(slot))
}
function configure(t:T.Texture){
  t.colorSpace=T.NoColorSpace
  t.wrapS=t.wrapT=T.RepeatWrapping
  t.minFilter=T.LinearMipmapLinearFilter
  t.magFilter=T.LinearFilter
  t.needsUpdate=true
  return t
}
function layersOk(gl:WebGL2RenderingContext){
  if(!gl.getExtension('WEBGL_compressed_texture_astc'))return false
  const target=gl.TEXTURE_2D_ARRAY,prev=gl.getParameter(gl.TEXTURE_BINDING_2D_ARRAY),test=gl.createTexture()
  gl.bindTexture(target,test)
  gl.compressedTexImage3D(target,0,0x93b0,4,4,2,0,new Uint8Array(32))
  const ok=gl.getError()===gl.NO_ERROR
  gl.bindTexture(target,prev);gl.deleteTexture(test)
  return ok
}
export function stack(textures:T.CompressedTexture[]){
  const first=textures[0]
  const mipmaps=first.mipmaps!.map((m,k)=>{
    const stride=m.data.byteLength,data=new Uint8Array(stride*textures.length)
    textures.forEach((t,i)=>{
      const layer=t.mipmaps![k]
      if(t.format!==first.format || layer.width!==m.width || layer.height!==m.height ||
        layer.data.byteLength!==stride)throw Error('KTX2 array mismatch')
      data.set(layer.data as Uint8Array,i*stride)
    })
    return {data,width:m.width,height:m.height}
  })
  return configure(new T.CompressedArrayTexture(mipmaps,mipmaps[0].width,mipmaps[0].height,
    textures.length,first.format as T.CompressedPixelFormat,first.type))
}
export function loadMaterials(r:T.WebGLRenderer){
  return loading??=load(r)
}
async function load(r:T.WebGLRenderer){
  const loader=new KTX2Loader().setTranscoderPath('./basis/').setWorkerLimit(2).detectSupport(r)
  const config=(loader as unknown as {workerConfig:Record<string,boolean>}).workerConfig
  if(config.astcSupported && !layersOk(r.getContext() as WebGL2RenderingContext)){
    config.astcSupported=config.astcHDRSupported=false
  }
  if(!config.astcSupported && config.etc2Supported)config.bptcSupported=config.dxtSupported=false
  // Bark serves both the terrain array and the interior wall. Decode it only once.
  const jobs=new Map<string,Promise<T.CompressedTexture>>()
  function get(name:string){
    let p=jobs.get(name)
    if(!p){
      p=loader.loadAsync('./tex/'+name+'.ktx2')
      jobs.set(name,p)
    }
    return p
  }
  async function publish(name:string,t:T.Texture){
    configure(t)
    if(name.startsWith('back_')){t.wrapS=t.wrapT=T.ClampToEdgeWrapping}
    await uploadTexture(r,t as T.CompressedTexture)
    cache.set(name,t)
    for(const slot of subscribers.get(name)??[])slot.value=t

  }
  const groups=[['terrain',withRelief(terrain)],['petals',withRelief(flora)]] as const
  const single=['back_day','back_dusk','wax','wax_n','wing','wing_n','cells','cells_n','bark','bark_n','foliage']
  try{
    void loadReflection(r)
    const packs=groups.map(async ([key,names])=>[key,stack(await Promise.all(names.map(get)))] as const)
    const maps=single.map(async key=>[key,await get(key)] as const)
    // Let uploads overlap worker decoding, but never upload two arrays in the same frame.
    let next=Promise.resolve()
    await Promise.all([...packs,...maps].map(async entry=>{
      const [key,t]=await entry
      await (next=next.then(()=>publish(key,t)))
    }))
  }finally{loader.dispose()}
}

export function textures(){
  function slot(key:string,array=false){
    const t=array?new T.DataArrayTexture():new T.Texture(),s:Slot={value:t}
    materialSlot(key,s,t)
    return s
  }
  const uniforms={terrainMap:slot('terrain',true),petalMap:slot('petals',true),dayMap:slot('back_day'),duskMap:slot('back_dusk')}
  return {uniforms,ready:Promise.resolve(),dispose(){
    for(const [key,slots] of subscribers)for(const s of Object.values(uniforms))if(slots.delete(s)&&!slots.size){
      cache.get(key)?.dispose();cache.delete(key)
    }
  }}
}
export type Maps=ReturnType<typeof textures>['uniforms']