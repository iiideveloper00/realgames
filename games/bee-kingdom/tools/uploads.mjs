// node tools/uploads.mjs — 只跑模擬和場景更新，不建立 WebGL context。
import assert from 'node:assert/strict'
import { CompressedTexture,MeshDepthMaterial,PerspectiveCamera,RGBA_ETC2_EAC_Format } from 'three'
import { KTX2Loader } from 'three/examples/jsm/loaders/KTX2Loader.js'
import { Sim,save,input,play } from './test.mjs'
const {Stage}=await import('../src/ui/stage.ts')
const {seek}=await import('../src/ui/seek.ts')
const {Engine}=await import('../src/render/engine.ts')
const {Post,QUALITY}=await import('../src/render/post.ts')

const cam=new PerspectiveCamera(52,915/412,.055,6500)
// 記錄實際預編排程送出的材質，僅驗證覆蓋率，不宣稱已由 GPU 編譯。
const warmed=new Map()
// 貼圖解碼另由 check_ktx2 / scan_check 驗證。以一塊 ETC2 走完預載，不開網路或 WebGL。
const gl={getInternalformatParameter:()=>[4,2],isContextLost:()=>false,
  compressedTexSubImage2D(){},compressedTexSubImage3D(){}}
const handle={}
const renderer={extensions:{has:()=>false,get:()=>({COMPRESSED_RGBA8_ETC2_EAC:1})},
  getContext:()=>gl,properties:{get:()=>({__webglTexture:handle})},state:{bindTexture(){},unbindTexture(){}},
  initTexture(){},getRenderTarget(){return null},setRenderTarget(){},shadowMap:{},render(){},setSize(){},setPixelRatio(){},
  async compileAsync(o,_cam,target){
    if(!warmed.has(target))warmed.set(target,new Set())
    warmed.get(target).add(o.material)
  }}
const engine={cam,renderer,views:new Set(),depth:new MeshDepthMaterial(),post:new Post(renderer),
  tier:QUALITY.mid,warm:Engine.prototype.warm,compile:Engine.prototype.compile,applyCam(c){
  cam.position.copy(c.p)
  cam.lookAt(c.look)
  cam.fov=c.fov
  cam.updateProjectionMatrix()
  cam.updateMatrixWorld()
}}
const stage=new Stage(engine), versions=new WeakMap()
globalThis.requestAnimationFrame=fn=>setImmediate(()=>{stage.more();fn()})
const initial=new Sim(save.newSave()).state
Object.assign(globalThis,{innerWidth:915,innerHeight:412,devicePixelRatio:2.625})
engine.post.setQuality(engine.tier)
const load=KTX2Loader.prototype.loadAsync,fetch=globalThis.fetch
try{
  globalThis.fetch=async()=>new Response(null,{status:404})
  KTX2Loader.prototype.loadAsync=async()=>new CompressedTexture(
    [{data:new Uint8Array(16),width:4,height:4}],4,4,RGBA_ETC2_EAC_Format)
  await stage.prepareAll(initial)
}finally{
  KTX2Loader.prototype.loadAsync=load
  globalThis.fetch=fetch
}

// 同一個緩衝在主體、翅膀、投影間僅更新一次。首次 bufferData 不算 bufferSubData。
function frame(scene){
  let bytes=0,tris=0,calls=0
  function buffer(attr){
    if(!attr)return
    const b=attr.data??attr
    const old=versions.get(b)
    if(old===b.version)return
    versions.set(b,b.version)
    if(old!==undefined){
      if(!b.updateRanges.length)bytes+=b.array.byteLength
      else {
        let end=0
        for(const {start,count} of b.updateRanges.sort((a,b)=>a.start-b.start)){
          assert.ok(start>=0 && start+count<=b.array.length)
          bytes+=Math.max(0,start+count-Math.max(start,end))*b.array.BYTES_PER_ELEMENT
          end=Math.max(end,start+count)
        }
      }
    }
    b.clearUpdateRanges()
  }
  scene.traverseVisible(o=>{
    const g=o.geometry
    if(!g)return
    assert.ok(warmed.get(scene)?.has(o.material),'material missing from warmup: '+o.material.type)
    buffer(o.instanceMatrix)
    buffer(o.instanceColor)
    for(const attr of Object.values(g.attributes))buffer(attr)
    const n=o.isInstancedMesh?o.count:g.isInstancedBufferGeometry?g.instanceCount:1
    if(!n)return
    const copies=o.castShadow?2:1
    calls+=copies
    if(o.isMesh)tris+=copies*n*Math.min(g.drawRange.count,g.index?.count??g.attributes.position.count)/3
  })
  return {bytes,tris,calls}
}

const routes=[['first','orient'],['first','collect'],['dance','parade'],['dance','run'],['fan','fanning'],['rain','shelter'],
  ['hornet','ball'],['swarm','pour'],['swarm','gather'],['swarm','migration'],['rain','flower']]
const frames=1200
let worst=0,avg=0
for(const [level,part] of routes){
  const g=new Sim(save.newSave(),7),i=input()
  i.aspect=cam.aspect
  g.start(level)
  seek(g,{part,skipIntro:true},i.aspect)
  const s=g.state
  let sum=0,peak=0,faces=0,draws=0,at=''
  for(let j=0;j<frames;j++){
    play(g,i)
    g.step(1/60,i)
    const {bytes,tris,calls}=frame(stage.update(s,1/60))
    s.events.length=0
    sum+=bytes
    if(bytes>peak){peak=bytes;at=g.stage+'@'+j}
    faces=Math.max(faces,tris)
    draws=Math.max(draws,calls)
  }
  const mean=sum/frames
  console.log(level,part,'mean',mean.toFixed(0),'peak',peak,'B',at,'tris',faces,'calls',draws)
  assert.ok(faces<=240000 && draws<=60)
  worst=Math.max(worst,peak)
  avg=Math.max(avg,mean)
}
const queued=new Set([...warmed.values()].flatMap(set=>[...set]))
for(const q of Object.values(QUALITY)){
  for(const pass of [...engine.post.shaders(q),engine.post.last])assert.ok(queued.has(pass))
}
assert.ok(avg<=64000 && worst<=200000)
console.log('OK:',routes.length,'x 20 s at 60 Hz, estimated bufferSubData within 64/200 KB')
