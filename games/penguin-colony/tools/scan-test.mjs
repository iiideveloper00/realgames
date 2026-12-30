// CPU only. The actual pack stays in memory, including inside the worker.
import assert from 'node:assert/strict'
import {Worker as Thread} from 'node:worker_threads'
import {resolveObjectURL} from 'node:buffer'
import {readFileSync} from 'node:fs'
import {basename} from 'node:path'
import {buildSync} from 'esbuild'
import * as T from 'three'
import sim from './bundle.mjs'

buildSync({stdin:{contents:['shelf','scan','land','penguin','warm','upload','sea','glsl','fx','sky'].map(s=>'export * from "./src/render/'+s+'.ts"').join('\n')+'\nexport * from "./src/pace.ts"',resolveDir:process.cwd()},packages:'external',platform:'node',bundle:true,format:'esm',outfile:'dist-test/scan.mjs'})
const {prepareShelf,disposeScanLoader,names,buildLand,Crowd,Sea,U,Prints,Puffs,flakes,Path,skyMesh,GpuTimer,stage,strips,budget,warmDraws}=await import('../dist-test/scan.mjs')
const pack=readFileSync('dist/scan/penguin-colony.pak')
assert(pack.equals(readFileSync('public/scan/penguin-colony.pak'))&&pack.length<=10000000)
globalThis.Worker=class {
  constructor(url){
    this.ready=resolveObjectURL(url).text().then(src=>{
      const worker=new Thread(`
        const {parentPort}=require('node:worker_threads')
        globalThis.self=globalThis
        self.location={href:'blob:local'}
        self.addEventListener=(name,cb)=>parentPort.on(name,data=>cb({data}))
        self.postMessage=(data,list)=>parentPort.postMessage(data,list)
        self.addEventListener('message',e=>self.onmessage?.(e))
        ${src}`,{eval:true})
      worker.on('message',data=>this.onmessage?.({data}))
      worker.on('error',e=>{throw e})
      return worker
    })
  }
  postMessage(data,list){this.ready.then(w=>w.postMessage(data,list))}
  addEventListener(name,cb){this['on'+name]=cb}
  terminate(){this.ready.then(w=>w.terminate())}
}
globalThis.ProgressEvent=class extends Event{constructor(n,o){super(n);Object.assign(this,o)}}
let corrupt=false
globalThis.fetch=async(url,opt)=>{
  if(url instanceof Request){
    const file=basename(new URL(url.url).pathname)
    assert(['basis_transcoder.js','basis_transcoder.wasm'].includes(file))
    return new Response(readFileSync('node_modules/three/examples/jsm/libs/basis/'+file))
  }
  assert.equal(url,'./scan/penguin-colony.pak')
  const [,a,b]=/bytes=(\d+)-(\d+)/.exec(opt.headers.Range).map(Number)
  const data=pack.slice(a,b+1)
  if(corrupt&&a===16)return new Response(new Uint8Array(data.length),{status:206})
  return new Response(data,{status:206})
}
const renderer={extensions:{has:n=>n==='WEBGL_compressed_texture_etc',get:()=>null}}
let shelf
try{
  corrupt=true
  assert.equal(await prepareShelf(renderer),null)
  corrupt=false
  shelf=await prepareShelf(renderer)
  assert(shelf)
}finally{disposeScanLoader()}
assert.equal(shelf.group.children.length,28)
for(const mesh of shelf.group.children.slice(0,27)){
  assert(mesh.geometry.index.count>0)
  for(const key of ['colorTex','detailTex']){
    const t=mesh.material.uniforms[key].value
    assert(t.image.width===512&&t.image.height===512&&t.mipmaps.length===10)
    assert(t.mipmaps.reduce((n,m)=>n+m.data.byteLength,0)<=budget)
  }
}
console.log('PASS pack size, corrupt index fallback, 27 LOD meshes and 18 Basis textures')
for(const raw of [false,true])for(let w=1024;w>=1;w/=2){
  const bytes=raw?w*w*4:Math.ceil(w/4)**2*16
  let next=0
  for(const s of strips(w,w,bytes,raw)){
    assert.equal(s.start,next);assert(s.end-s.start<=budget);next=s.end
    if(!raw)assert(s.y%4===0&&(s.h%4===0||w<4))
  }
  assert.equal(next,bytes)
}
// Exercise the real staging loop with a CPU sink, including the fallback
// when the platform cannot transcode Basis to a compressed GPU format.
for(const raw of [true,false]){
  const w=1024,n=3,size=w*w*n*(raw?4:1),bytes=new Uint8Array(size)
  const tex=raw?new T.DataArrayTexture(bytes,w,w,n):new T.CompressedArrayTexture(
    [{width:w,height:w,data:bytes}],w,w,n,T.RGBA_ETC2_EAC_Format)
  const totals=[]
  globalThis.requestAnimationFrame=cb=>{totals.push(0);cb(0)}
  const sink=(...args)=>{totals[totals.length-1]+=args.at(-1).byteLength}
  const r={getContext:()=>({texSubImage3D:sink,compressedTexSubImage3D:sink}),
    properties:{get:()=>({__webglTexture:{}})},state:{bindTexture(){},unbindTexture(){}},
    initTexture:t=>assert(!t.source.dataReady)}
  await stage(r,tex)
  assert(tex.source.dataReady&&Math.max(...totals)<=budget)
  assert.equal(totals.reduce((sum,v)=>sum+v,0),size)
}
let started=0
let busy=true
const timer=new GpuTimer({getExtension:()=>({}),getQuery:()=>busy?{}:null,createQuery:()=>({}),beginQuery:()=>started++})
timer.begin(0,()=>{})
busy=false
globalThis.__gpuProbe=true
timer.begin(500,()=>{})
delete globalThis.__gpuProbe
assert.equal(started,0)
timer.begin(1000,()=>{});assert.equal(started,1)
console.log('PASS block alignment, upload limits and external query exclusion')

const seen=new WeakSet(),sent=new WeakSet(),prepared=new WeakSet(),light={value:new T.Matrix4()}
const camera=new T.PerspectiveCamera(58,915/412,.06,900),dir=new T.Vector3()
const crowd=new Crowd(460,light),sea=new Sea()
const scene=new T.Scene()
const path=new Path(),prints=new Prints(),tracks=new Prints(),puffs=new Puffs()
scene.add(shelf.group,crowd.group,sea.group,prints.mesh,tracks.mesh,puffs.mesh,path.mesh,path.ring,flakes(1100),skyMesh())
globalThis.requestAnimationFrame=fn=>fn(0)
let peak=0,maxCalls=0,maxUpload=0
const mock={setRenderTarget(){},compileAsync(){},setScissor(){},setScissorTest(){},render(root){
  let cost=0
  root.traverseVisible(m=>{
    if(!m.geometry)return
    prepared.add(m.material)
    assert(!m.frustumCulled&&m.geometry.instanceCount!==0)
    const g=m.geometry
    for(const a of [g.index,...Object.values(g.attributes)]){
      if(!a)continue
      const b=a.data??a
      if(!sent.has(b)){sent.add(b);cost+=b.array.byteLength}
    }
  })
  maxUpload=Math.max(cost,maxUpload);assert(cost<=budget,String(cost))
}}
const all=new Set()
console.log('Unique submitted anchors inside camera frustum and 8m, including aurora and sea finales')
console.log('level',names.join(' '))
for(let l=1;l<=6;l++){
  const game=new sim.Game()
  game.start(l,{count:420})
  const place=game.frame.place,land=buildLand(place,light,true)
  scene.add(land.group);shelf.reset(place);tracks.seedTrail(place)
  const counts=names.map(()=>new Set())
  await warmDraws(mock,scene,camera,{},seen)
  for(let slot=0;slot<(l===3||l===6?5:4);slot++){
    game.start(l,{count:420})
    if(slot>0)game.seek(Math.min(2,slot-1),slot>=3)
    if(slot===3&&l===3)game.step(4.4)
    if(slot===4)game.step(l===3?7.5:8.95)
    const f=game.frame,c=f.cam,pos=camera.position
    pos.set(c.x,c.y,c.z);camera.fov=c.fov;camera.updateProjectionMatrix()
    camera.lookAt(c.tx,c.ty,c.tz);camera.updateMatrixWorld()
    camera.getWorldDirection(dir)
    const tan=Math.tan(c.fov*Math.PI/360)*Math.hypot(1,camera.aspect)
    shelf.update(pos,dir,tan,f.under)
    U.uUnder.value=+f.under;U.uFocus.value.set(game.x,game.y,game.z)
    crowd.update(f.birds,pos,dir,tan,15,U.uFocus.value,f.t,l===3&&slot>=3)
    sea.update(f)
    if(!f.under)for(const [i,m] of shelf.group.children.slice(0,27).entries()){
      const a=m.geometry.attributes.base
      for(let j=0;j<m.geometry.instanceCount;j++){
        const p=new T.Vector3(a.getX(j),a.getY(j),a.getZ(j)),d=p.distanceTo(pos),key=p.toArray().join(',')
        const ndc=p.project(camera)
        if(Math.max(Math.abs(ndc.x),Math.abs(ndc.y),Math.abs(ndc.z))>1)continue
        all.add(names[Math.floor(i/3)])
        if(d<=8)counts[Math.floor(i/3)].add(key)
      }
    }
    for(const m of land.group.children){
      if(m.userData.under)m.visible=f.under
      if(m.userData.top)m.visible=!f.under
    }
    let tris=4000,calls=7
    for(const root of [scene,...(f.under?[]:[crowd.shadow])])root.traverseVisible(m=>{
      const g=m.geometry
      if(!g)return
      const n=g.instanceCount??1
      if(n){tris+=n*(g.index?.count??g.attributes.position.count)/3;calls++}
    })
    if(slot===4)console.log('finale',l,'triangles',tris,'calls',calls)
    peak=Math.max(peak,tris);maxCalls=Math.max(maxCalls,calls)
  }
  console.log(l,counts.map(set=>set.size).join(' '))
  if(l===1){
    // Follow phone_penguin-colony.json, then simulate seven seconds of the slide.
    game.start(1);game.seek(1)
    for(let j=0;j<400&&game.s.stage!==2;j++){
      const a=game.goal
      game.step(.1,{...sim.idle,btn:!!a.act,tapWorld:{x:a.x,z:a.z,marker:true}})
      game.evs.length=0
    }
    assert.equal(game.s.stage,2)
    const initial=game.z
    for(let j=0;j<420;j++){
      game.step(1/60)
      for(const e of game.evs)if(e.t==='slide')prints.add(e.x,e.y,e.z,e.yaw,.29,.62,1,game.frame.t,'march')
      prints.flush();path.update(game.frame);game.evs.length=0
      const f=game.frame,c=f.cam
      camera.position.set(c.x,c.y,c.z);camera.lookAt(c.tx,c.ty,c.tz);camera.getWorldDirection(dir)
      const tan=Math.tan(c.fov*Math.PI/360)*Math.hypot(1,camera.aspect)
      U.uFocus.value.set(game.x,game.y,game.z)
      shelf.update(camera.position,dir,tan,false)
      crowd.update(f.birds,camera.position,dir,tan,15,U.uFocus.value,f.t)
      scene.traverseVisible(m=>{
        if(!m.geometry||m.geometry.instanceCount===0)return
        assert(prepared.has(m.material))
        for(const a of [m.geometry.index,...Object.values(m.geometry.attributes)])if(a)assert(sent.has(a.data??a))
      })
    }
    assert(game.z-initial>20)
    console.log('PASS slide 420 ticks, distance',Math.round(game.z-initial),'m, no new scene buffers or materials')
  }
  scene.remove(land.group);land.dispose()
}
console.log('sampled',all.size,'/9, peak triangles',peak,'calls',maxCalls,'warm bytes',maxUpload)
assert.deepEqual(names.filter(n=>!all.has(n)),[])
assert(peak<=300000&&maxCalls<=110)
console.log('PASS six levels, scan submissions and scene budgets')
