import * as T from 'three'
import {KTX2Loader} from 'three/addons/loaders/KTX2Loader.js'
import {limit} from '../core/limit'
import {U} from './shared'


export type Maps=Record<string,T.Texture>
const names=['sand','clay','sand_n','clay_n','bark','bark_n','grass','leaf','tree','bush','soil','soil_n','scale','scale_n','eagle']
const loaders=new WeakMap<T.WebGLRenderer,KTX2Loader>()
// Android WebView can advertise ASTC while rejecting compressed array layers.
export function astcLayersOk(gl:WebGL2RenderingContext){
  if(!gl.getExtension('WEBGL_compressed_texture_astc'))return false
  const target=gl.TEXTURE_2D_ARRAY,old=gl.getParameter(gl.TEXTURE_BINDING_2D_ARRAY),tmp=gl.createTexture()
  gl.bindTexture(target,tmp)
  gl.compressedTexImage3D(target,0,0x93b0,4,4,2,0,new Uint8Array(32))
  const ok=gl.getError()===gl.NO_ERROR
  gl.bindTexture(target,old);gl.deleteTexture(tmp)
  return ok
}
export function loader(r:T.WebGLRenderer){
  let k=loaders.get(r)
  if(k)return k
  k=new KTX2Loader().setWorkerLimit(2).detectSupport(r)
  const cfg=(k as any).workerConfig,gl=r.getContext() as WebGL2RenderingContext
  if(/Android/i.test(navigator.userAgent)||cfg.astcSupported){
    cfg.astcSupported=astcLayersOk(gl)
    if(!cfg.astcSupported&&gl.getExtension('WEBGL_compressed_texture_etc')){
      cfg.etc2Supported=true;cfg.bptcSupported=cfg.dxtSupported=cfg.etc1Supported=false
    }
  }
  loaders.set(r,k)
  return k
}
export async function ktx(r:T.WebGLRenderer,name:string,url='./tex/'+name+'.ktx2'){
  const t=await limit(loader(r).loadAsync(url),20000)
  t.name=name
  t.colorSpace=name.endsWith('_n')||['strand','noise','slope'].includes(name)?T.NoColorSpace:T.SRGBColorSpace
  t.wrapS=t.wrapT=['tree','leaf','bush','eagle','coat'].includes(name)?T.ClampToEdgeWrapping:T.RepeatWrapping
  t.minFilter=T.LinearMipmapLinearFilter;t.anisotropy=2
  return t
}
export async function fields(r:T.WebGLRenderer){
  const [noise,slope]=await Promise.all([ktx(r,'noise'),ktx(r,'slope')])
  U.uNoise.value=noise;U.uND.value=slope
  r.initTexture(noise);r.initTexture(slope)
}
// Sand and clay share one sampler. Packed RG = normal XY, B = roughness, A = cavity AO.
export function layers(a:T.CompressedTexture,b:T.CompressedTexture){
  if(a.format!==b.format||a.image.width!==b.image.width||a.image.height!==b.image.height||a.mipmaps!.length!==b.mipmaps!.length)throw Error('incompatible terrain maps')
  const mips=a.mipmaps!.map((m,i)=>{
    const left=m.data as unknown as Uint8Array,right=b.mipmaps![i].data as unknown as Uint8Array
    const data=new Uint8Array(left.byteLength+right.byteLength)
    data.set(left);data.set(right,left.byteLength)
    return {data,width:m.width,height:m.height}
  })
  const t=new T.CompressedArrayTexture(mips as any,a.image.width,a.image.height,2,a.format as any,a.type as any)
  t.wrapS=t.wrapT=T.RepeatWrapping;t.minFilter=T.LinearMipmapLinearFilter;t.needsUpdate=true
  return t
}
// One queue for scans and detail. Retain complete mip chains within the frame allowance.
export function fitUpload(t:T.CompressedTexture){
  const m=t.mipmaps!
  let bytes=m.reduce((n,q)=>n+q.data.byteLength,0)
  while(m.length>1&&(bytes>458752||m[0].width%4||m[0].height%4))bytes-=m.shift()!.data.byteLength
  if(bytes>458752||m[0].width%4||m[0].height%4)throw Error('texture budget')
  t.image.width=m[0].width;t.image.height=m[0].height
  return bytes
}
let queue=Promise.resolve()
// Serialize the synchronous portions only. A pending shader must not block texture decoding.
export function detailFrame(){
  const turn=queue.then(next)
  queue=turn.catch(()=>{})
  return turn
}
export function upload(r:T.WebGLRenderer,t:T.Texture){
  fitUpload(t as T.CompressedTexture)
  const job=queue.then(async()=>{
    const gl=r.getContext()
    for(let attempt=0;attempt<2;attempt++){
      await next()
      // GL errors stick across frames. A failed draw during warm-up must not
      // invalidate the first successful detail upload.
      for(let i=0;i<8;i++){
        const prior=gl.getError()
        if(prior===gl.NO_ERROR)break
        if(prior===gl.CONTEXT_LOST_WEBGL||i===7)throw Error('GL unavailable '+prior)
        console.warn('GL before texture upload',prior)
      }
      r.initTexture(t)
      const error=gl.getError()
      if(error===gl.NO_ERROR)return
      // Clear Three's cached texture version before retrying on a fresh frame.
      t.dispose()
      const {width,height}=(t as T.CompressedTexture).image
      if(attempt||error===gl.CONTEXT_LOST_WEBGL)throw Error('texture upload '+error+' '+width+'x'+height+' format '+t.format)
      t.needsUpdate=true
    }
  })
  queue=job.catch(()=>{})
  return job
}
const next=()=>new Promise<void>(resolve=>requestAnimationFrame(()=>resolve()))
function missingCard(name:string){
  if(!['grass','tree','bush','leaf'].includes(name))throw Error(name)
  const blank=new T.DataTexture(new Uint8Array(4),1,1)
  blank.userData.pending=true
  return blank
}
export function gateCards(scene:T.Scene){
  scene.traverse(o=>{
    const mat=(o as T.Mesh).material as T.MeshLambertMaterial
    if(mat?.map?.userData.pending)mat.visible=false
  })
}
export async function textures(r:T.WebGLRenderer){
  const maps:Maps={}
  await Promise.all(names.map(async name=>{
    const get=()=>ktx(r,name,'./tex/preview/'+name+'.ktx2')
    maps[name]=await get().catch(get).catch(()=>missingCard(name))
  }))
  maps.groundN=layers(maps.sand_n as T.CompressedTexture,maps.clay_n as T.CompressedTexture)
  for(const [name,t] of Object.entries(maps))if(!['sand_n','clay_n'].includes(name)){
    if(t.userData.pending)continue
    r.initTexture(t)
    if(r.getContext().getError()!==0){maps[name]=missingCard(name);t.dispose()}
  }
  return maps
}
// References include custom uniforms and shadow depth materials. Keep the old map until
// its replacement has been transcoded and uploaded successfully.
export async function sharpen(r:T.WebGLRenderer,scene:T.Scene,maps:Maps){
  const bindings=new Map<T.Texture,((t:T.Texture)=>void)[]>()
  function track(o:any,k:string){
    if(!o?.[k]?.isTexture)return
    const preview=o[k],list=bindings.get(preview)??[]
    list.push(t=>{
      if(o[k]!==preview)return // A scan may already have replaced this material's map.
      if(k==='map'&&o[k].userData.pending)o.visible=true
      o[k]=t
    });bindings.set(o[k],list)
  }
  scene.traverse(o=>{
    for(const mat of [(o as T.Mesh).material,(o as T.Mesh).customDepthMaterial]){
      if(!mat||Array.isArray(mat))continue
      track(mat,'map')
      for(const u of Object.values(mat.userData.slots??{}))track(u,'value')
    }
  })

  const swap=async (key:string,t:T.Texture)=>{
    await upload(r,t)
    const old=maps[key];maps[key]=t
    for(const set of bindings.get(old)??[])set(t)
    old.dispose()
  }
  let complete=true
  const get=(name:string)=>ktx(r,name)
  let cursor=0
  const tasks=names.filter(k=>!['clay_n','sand_n'].includes(k)).concat('groundN')
  async function work(){
    while(cursor<tasks.length){
      const k=tasks[cursor++]
      try{
        let t:T.Texture
        if(k==='groundN'){
          const [sand,clay]=await Promise.all([get('sand_n'),get('clay_n')])
          await detailFrame()
          // Trim before allocating and copying the combined array.
          fitUpload(sand);fitUpload(clay)
          t=layers(sand,clay)
        }else t=await get(k)
        await swap(k,t)
      }catch(e){complete=false;console.warn('Retaining preview',k,e)}
    }
  }
  await Promise.all([work(),work()])

  return complete
}
