// CPU only. Decode the deployed pack in memory through the game's Worker and Basis.
import {Worker as Thread} from 'node:worker_threads'
import {resolveObjectURL} from 'node:buffer'
import {readFileSync} from 'node:fs'
import {basename} from 'node:path'
import assert from 'node:assert/strict'
import {KTX2Loader} from 'three/addons/loaders/KTX2Loader.js'

export async function checkScans(scene) {
  const {T,stream,shareBasis,names,models,levels,controls,fresh,Engine,V}=scene
  const pack=readFileSync('public/scan/termite-city.pak')
  assert.ok(pack.length<=10000000)
  globalThis.Worker=class {
    constructor(url) {
      this.ready=resolveObjectURL(url).text().then(source=>{
        const thread=new Thread(`
          const {parentPort}=require('node:worker_threads')
          globalThis.self=globalThis
          self.location={href:'blob:local'}
          self.addEventListener=(name,cb)=>parentPort.on(name,data=>cb({data}))
          self.postMessage=(data,list)=>parentPort.postMessage(data,list)
          self.addEventListener('message',e=>self.onmessage?.(e))
          ${source}
        `,{eval:true})
        thread.on('message',data=>this.onmessage?.({data}))
        thread.on('error',e=>{console.error(e);this.onerror?.({preventDefault(){}})})
        return thread
      })
    }
    postMessage(data,list){this.ready.then(t=>t.postMessage(data,list))}
    addEventListener(name,cb){this['on'+name]=cb}
    terminate(){this.ready.then(t=>t.terminate())}
  }
  globalThis.ProgressEvent=class extends Event {constructor(k,props){super(k);Object.assign(this,props)}}
  let frame=0,max=0,last=-1,uploads=0,requested=0
  globalThis.requestAnimationFrame=fn=>setImmediate(()=>fn(++frame))
  globalThis.fetch=async (url,opts)=>{
    if(url instanceof Request) {
      const file=basename(new URL(url.url).pathname)
      assert.ok(['basis_transcoder.js','basis_transcoder.wasm'].includes(file))
      return new Response(readFileSync('public/basis/'+file))
    }
    assert.equal(url,'./scan/termite-city.pak')
    const [,a,b]=/bytes=(\d+)-(\d+)/.exec(opts.headers.Range).map(Number)
    requested+=Number(b)-Number(a)+1
    return new Response(pack.subarray(a,b+1),{status:206})
  }
  const r={extensions:{has:k=>k==='WEBGL_compressed_texture_etc',get:()=>null},
    initTexture(t){
      assert.ok(frame>last)
      last=frame
      uploads++
      assert.equal((t.image.width|t.image.height)&3,0)
      max=Math.max(max,t.mipmaps.reduce((n,m)=>n+m.data.byteLength,0))
    },async compileAsync(){}}
  const basis=new KTX2Loader().setTranscoderPath('https://localhost/basis/').setWorkerLimit(2).detectSupport(r)
  shareBasis(basis)
  let bytes
  try {
    const peak=await scene.titlePeak(r)
    assert.ok(peak && !models.size && requested<=510000)
    console.log('Title scan ranges',requested,'bytes')
    bytes=await stream(r,new T.Scene(),new T.PerspectiveCamera())
    assert.equal(models.get('peak'),peak)
  }
  finally {basis.dispose()}
  assert.equal(uploads,22)
  assert.ok(max<=500000 && bytes<=440000)
  assert.equal(models.size,8)
  console.log('Scan pack',pack.length,'bytes,',uploads,'textures, max/frame',max,'geometry',bytes)
  scene.reveal.value=1
  const cam=new T.PerspectiveCamera(52,915/412,.16,780)
  const engine=Object.assign(Object.create(Engine.prototype),{
    camera:cam,axis:new V(),forward:new V(),frame:new V(0,1,0),locked:false
  })
  const keys=Object.keys(names),sum=Object.fromEntries(keys.map(k=>[k,0]))
  console.log('Near = 8 worker lengths (64 mm), model instances / ground chunks, camera frustum')
  console.log('Stage',keys.join(' '))
  function report(label,root,field) {
    cam.updateMatrixWorld()
    root.updateMatrixWorld()
    const frustum=new T.Frustum().setFromProjectionMatrix(new T.Matrix4().multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse))
    const counts=Object.fromEntries(keys.map(k=>[k,0]))
    const mat=new T.Matrix4(),p=new T.Vector3(),box=new T.Box3()
    let floor=false
    root.traverseVisible(o=>{
      if(o.material?.customProgramCacheKey?.()==='mud-floor') {
        o.geometry.computeBoundingBox()
        box.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld)
        if(frustum.intersectsBox(box)&&box.distanceToPoint(cam.position)<=64) floor=true
      }
      if(!o.isInstancedMesh || !o.geometry.userData.packed) return
      const id=keys.find(k=>names[k]===o.geometry.name)
      assert.ok(id)
      for(let i=0;i<o.count;i++){
        o.getMatrixAt(i,mat)
        mat.premultiply(o.matrixWorld)
        assert.ok(mat.elements.every(Number.isFinite))
        box.copy(o.geometry.boundingBox).applyMatrix4(mat)
        if(frustum.intersectsBox(box)&&box.distanceToPoint(cam.position)<=64) counts[id]++
      }
    })
    // A layer counts once per non-empty visible terrain block that samples it.
    if(field) for(const key of field.dirty) {
      const {vertices:v,indices}=scene.mesh(field,key)
      if(!indices.length) continue
      let clay=false,ground=false
      for(let i=0;i<v.length;i+=10) {
        p.fromArray(v,i)
        if(p.distanceTo(cam.position)>64 || !frustum.containsPoint(p) || v[i+9]===2) continue
        clay=true
        if(v[i+4]>.62 && !v[i+9]) ground=true
      }
      if(clay) counts.soil++
      if(ground){counts.crack++;counts.chips++}
    }
    if(floor){counts.soil++;counts.crack++;counts.chips++}
    for(const k of keys) sum[k]+=counts[k]
    console.log(label,keys.map(k=>counts[k]).join(' '))
    return counts
  }
  for(let i=0;i<7;i++){
    const g=i===6?scene.daily(fresh(),'2027-01-05'):levels[i](fresh())
    const room=new T.Scene(),sun=scene.lighting(room,true)
    const chapter=i===0?null:i===4||i===5?new scene.Defence(g,room,sun):new scene.Chapter(g,room,sun)
    const litter=new scene.Litter()
    litter.reset(g)
    room.add(litter.group)
    engine.resetCamera()
    engine.chase(g,controls(),1/60)
    chapter?.update(room)
    chapter?.camera(cam)
    const row=report(i===6?'daily':i+1,room,g.field)
    assert.ok(row.soil&&row.crack&&row.chips&&row.stones&&row.wood)
    chapter?.dispose()
  }
  const tower=new scene.Tower()
  tower.applyScans()
  tower.prepare(60,[])
  tower.vista('sunrise',3.8,6,cam)
  report('vista',tower.scene)
  for(const k of keys) assert.ok(sum[k]>0,names[k])
  console.log('11/11 scan slots present')
}

if(basename(process.argv[1])==='scan_test.mjs'){
  const {build}=await import('esbuild')
  const result=await build({
    stdin:{resolveDir:process.cwd(),contents:`
      export {shareBasis} from './src/render/scan'
      export * as T from 'three'
      `+['render/scenery','render/chapter','render/defence','render/litter','render/tower',
        'render/engine','gen/nets','sim/level','sim/save','core/math'].map(p=>'export * from "./src/'+p+'"').join('\n')},
    bundle:true,platform:'node',format:'esm',write:false,define:{'import.meta.url':JSON.stringify(import.meta.url)}
  })
  const scene=await import('data:text/javascript;base64,'+Buffer.from(result.outputFiles[0].contents).toString('base64'))
  await checkScans(scene)
}
