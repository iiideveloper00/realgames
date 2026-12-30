// CPU only. Decode the production package in memory using the actual browser
// worker code and Basis WASM. No GL context, snapshots or decoded files.
import {Sim,save,input,play} from './test.mjs'
import {Worker as Thread} from 'node:worker_threads'
import {resolveObjectURL} from 'node:buffer'
import {readFileSync} from 'node:fs'
import {basename} from 'node:path'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
import * as T from 'three'
const {forest,scans}=await import('../src/world/scan.ts')
const {initScan,loadScan,disposeScanLoader}=await import('../src/render/scan.ts')
const {lighting}=await import('../src/world/materials.ts')
const {textures}=await import('../src/world/tex.ts')
const {Engine}=await import('../src/render/engine.ts')
export async function packed(scene,light){
  const bytes=readFileSync('public/scan/bee-kingdom.pak')
  assert(bytes.length<=10000000)
  const old={Worker:globalThis.Worker,fetch:globalThis.fetch,ProgressEvent:globalThis.ProgressEvent}
  globalThis.Worker=class {
    constructor(url){
      this.ready=resolveObjectURL(url).text().then(source=>{
        const thread=new Thread(`
          const {parentPort}=require('node:worker_threads')
          globalThis.self=globalThis
          self.location={href:'blob:local'}
          self.addEventListener=(name,cb)=>parentPort.on(name,data=>cb({data}))
          self.postMessage=(data,list)=>parentPort.postMessage(data,list)
          self.addEventListener('message',e=>self.onmessage?.(e))
          ${source}`,{eval:true,execArgv:[]})
        thread.on('message',data=>this.onmessage?.({data}))
        thread.on('error',e=>{console.error(e);this.onerror?.({preventDefault(){}})})
        return thread
      })
    }
    postMessage(data,list){this.ready.then(t=>t.postMessage(data,list))}
    addEventListener(name,cb){this['on'+name]=cb}
    terminate(){this.ready.then(t=>t.terminate())}
  }
  globalThis.ProgressEvent=class extends Event{constructor(name,p){super(name);Object.assign(this,p)}}
  globalThis.fetch=async (url,options)=>{
    if(url instanceof Request)return new Response(readFileSync('public/basis/'+basename(url.url)))
    if(url==='missing')return new Response(null,{status:404})
    const [,a,b]=/bytes=(\d+)-(\d+)/.exec(options.headers.Range).map(Number)
    return new Response(bytes.subarray(a,b+1),{status:206})
  }
  const model=forest(scene,light)
  try{
    initScan({extensions:{has:name=>name==='WEBGL_compressed_texture_etc',get:()=>null}},'https://local.invalid/basis/')
    assert.equal(await loadScan('missing'),null)
    const source=await loadScan('pack')
    assert(source)
    try{await model.attach(source)}finally{source.finish()}
    return model
  }finally{
    disposeScanLoader()
    Object.assign(globalThis,old)
  }
}
if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href){
  const scene=new T.Scene(),light=lighting(textures().uniforms),model=await packed(scene,light)
  const g=new Sim(save.newSave(),7),controls=input()
  const engine={cam:new T.PerspectiveCamera(52,915/412,.055,6500),post:{},applyCam:Engine.prototype.applyCam}
  controls.aspect=915/412
  console.log('Max simultaneous instances within 800 cm of the camera, sampled every 15 ticks in meadow')
  console.log('level',...scans)
  const totals=scans.map(()=>0)
  for(const level of [...save.levels,'daily']){
    g.start(level)
    const peak=scans.map(()=>0)
    for(let i=0;i<60*360&&g.state.phase!=='won';i++){
      play(g,controls);g.step(1/60,controls)
      const s=g.state
      s.events.length=0
      if(i%15||s.place!=='meadow')continue
      engine.applyCam(s.cam)
      model.update(engine.cam,1)
      const counts=scans.map(()=>0)
      counts[8]=Number(!!light.floorColor.value && !!light.floorRelief.value)
      for(const o of scene.children){
        if(!o.visible||!o.name)continue
        const k=scans.indexOf(o.name)
        assert(k>=0 && o.material.uniforms.albedo.value && o.material.uniforms.detailMap.value)
        const attr=o.geometry.attributes.anchor
        const n=o.isInstancedMesh?o.count:o.geometry.instanceCount
        assert(n<=(attr??o.instanceMatrix).count)
        for(let j=0;j<n;j++){
          const p=attr?new T.Vector3(attr.getX(j)/8,attr.getY(j)/64,attr.getZ(j)/8):
            new T.Vector3().fromArray(o.instanceMatrix.array,16*j+12)
          if(p.distanceTo(engine.cam.position)<=800)counts[k]++
        }
      }
      counts.forEach((n,k)=>peak[k]=Math.max(n,peak[k]))
    }
    assert.equal(g.state.phase,'won',level)
    peak.forEach((n,k)=>totals[k]+=n)
    console.log(level,...peak)
    for(const [i,n] of peak.entries())if(!n)console.log('  absent:',scans[i],'outside sampled meadow camera range')
  }
  assert(totals.every(n=>n>0))
  model.dispose()
  console.log('OK: 9 packed assets, 7 routes, fallback and Basis decoding')
}
