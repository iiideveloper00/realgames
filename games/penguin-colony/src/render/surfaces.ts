import * as THREE from 'three'
import { KTX2Loader } from 'three/examples/jsm/loaders/KTX2Loader.js'
import { stage } from './upload'
import { initScan } from './scan'
import { U } from './glsl'

// RG = slope, B = linear albedo variation with cavity AO, A = roughness.
export const layers = ['drift','firn','powder','blue','strata','keel','mantle','breast',
  'wing','down','foot','scale','basalt','gravel','shell','seal','water','rime']
const limits:Record<string,number>={peak:1350,cliff:1350,calf:144,chip:24,stone:28,crust:20,shard:24}
const models=new Map<string,THREE.BufferGeometry>()
export function scanModel(slot:string){return models.get(slot)?.clone()}

export function scanGeometry(slot:string,data:{position:number[],index:number[]}) {
  const p=data.position,ix=data.index
  if(!Object.hasOwn(limits,slot)||!Array.isArray(p)||!Array.isArray(ix)||p.length%3||!ix.length||
     ix.length%3||ix.length>limits[slot]*3||p.length>ix.length*3||
     !p.every(x=>Number.isFinite(x)&&Math.abs(x)<=1.25)||
     !ix.every(i=>Number.isInteger(i)&&i>=0&&i<p.length/3))throw Error(slot)
  const g=new THREE.BufferGeometry()
  g.setAttribute('position',new THREE.Float32BufferAttribute(p,3))
  g.setIndex(ix);g.computeVertexNormals()
  return g
}

const local=(s:string)=> {
  if(!/^[\w-]+(?:\/[\w-]+)*\.(ktx2|json)$/.test(s))throw Error('scan path')
  return './scan/'+s
}
async function json(url:string) {
  const r=await fetch(url,{signal:AbortSignal.timeout(8000)})
  if(!r.ok)throw Error(url)
  return r.json()
}
async function scans(){
  const m=await json('./scan/scan.json').catch(()=>null)
  if(!m)return {}
  await Promise.allSettled(Object.keys(limits).map(async key=>{
    if(m.models?.[key])models.set(key,scanGeometry(key,await json(local(m.models[key]))))
  }))
  return (m.materials??{}) as Record<string,string>
}

// Some Android WebViews expose ASTC but reject the array upload.
function arrayASTC(gl:WebGL2RenderingContext) {
  const target=gl.TEXTURE_2D_ARRAY,old=gl.getParameter(gl.TEXTURE_BINDING_2D_ARRAY),tmp=gl.createTexture()
  gl.bindTexture(target,tmp)
  gl.compressedTexImage3D(target,0,0x93b0,4,4,2,0,new Uint8Array(32))
  const ok=gl.getError()===gl.NO_ERROR
  gl.bindTexture(target,old);gl.deleteTexture(tmp)
  return ok
}
function stack(images:THREE.CompressedTexture[]){
  const first=images[0]
  const mips=first.mipmaps!.map(({width,height},i)=>{
    const row=first.mipmaps![i].data.byteLength
    const data=new Uint8Array(row*images.length)
    images.forEach((t,j)=>{
      const src=t.mipmaps![i].data
      if(t.format!==first.format||src.byteLength!==row)throw Error('KTX2 layer mismatch')
      data.set(new Uint8Array(src.buffer,src.byteOffset,src.byteLength),j*row)
    })
    return {width,height,data}
  })
  // Desktop software renderers can lack all block compression formats.
  if(Number(first.format)===THREE.RGBAFormat){
    const t=new THREE.DataArrayTexture(mips[0].data,mips[0].width,mips[0].height,images.length)
    t.generateMipmaps=true
    return t
  }
  return new THREE.CompressedArrayTexture(mips as never,mips[0].width,mips[0].height,images.length,first.format as THREE.CompressedPixelFormat,first.type)
}
export class Surfaces {
  size=0
  private loader=new KTX2Loader().setWorkerLimit(2)
  constructor(private r:THREE.WebGLRenderer){
    this.loader.detectSupport(r)
    const config=(this.loader as unknown as {workerConfig:Record<string,boolean>}).workerConfig
    const gl=r.getContext() as WebGL2RenderingContext
    if(config.astcSupported&&!arrayASTC(gl)){
      config.astcSupported=config.astcHDRSupported=false
      if(config.etc2Supported)config.bptcSupported=config.dxtSupported=false
    }
  }
  startScans(){initScan(this.r,'',this.loader)}
  private async read(url:string,size:number){
    const t=await new Promise<THREE.CompressedTexture>((resolve,reject)=>{
      const timeout=setTimeout(()=>reject(Error('KTX2 timeout: '+url)),45000)
      this.loader.loadAsync(url).then(result=>{
        clearTimeout(timeout);resolve(result as THREE.CompressedTexture)
      },err=>{clearTimeout(timeout);reject(err)})
    })
    if(t.image.width!==size||t.image.height!==size||t.mipmaps?.length!==Math.log2(size)+1)throw Error(url)
    return t
  }
  async load(full:boolean,progress:(k:number)=>void){
    const size=full?1024:128
    if(this.size>=size)return false
    const scan:Record<string,string>=full?await scans():{}
    const names=['noise','ice',...layers]
    let done=0
    const images=await Promise.all(names.map(async name=>{
      const original=()=>this.read('./tex/'+(full?'':'preview/')+name+'.ktx2',size)
      let t:THREE.CompressedTexture
      if(typeof scan[name]==="string"&&layers.includes(name)){
        try{
          t=await this.read(local(scan[name]),size)
          if(t.colorSpace===THREE.SRGBColorSpace||t.format===THREE.RGB_ETC2_Format)throw Error(name)
        }catch{t=await original()}
      }else t=await original()
      progress(.05+.4*(++done/names.length))
      return t
    }))
    const slots=[U.uNoiseT,U.uIceT,U.uSurface]
    const textures=[images[0],images[1],stack(images.slice(2))]
    for(const t of textures){
      t.colorSpace=THREE.NoColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping
      t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter
      t.needsUpdate=true;await stage(this.r,t)
    }
    slots.forEach((s,i)=>{s.value?.dispose();s.value=textures[i]})
    this.size=size
    return models.size>0
  }
}
