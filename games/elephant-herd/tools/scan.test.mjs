// In-memory only. Actual pack, range reads, CRC, Worker, Basis and production distribution.
import {Worker as Thread} from 'node:worker_threads'
import {resolveObjectURL} from 'node:buffer'
import {readFileSync,readdirSync} from 'node:fs'
import {basename} from 'node:path'
import assert from 'node:assert/strict'
import * as T from 'three'
import {load,done} from './load.mjs'
import {Game,assets,saves,land} from './fixtures.mjs'
globalThis.Worker = class {
  constructor(url) {
    this.ready = resolveObjectURL(url).text().then(source => {
      const thread = new Thread(`
        const { parentPort }=require('node:worker_threads')
        globalThis.self=globalThis
        self.location={href:'blob:local'}
        self.addEventListener=(name,cb)=>parentPort.on(name,data=>cb({data}))
        self.postMessage=(data,list)=>parentPort.postMessage(data,list)
        self.addEventListener('message',e=>self.onmessage?.(e))
        ${source}
      `,{eval:true})
      thread.on('message',data => this.onmessage?.({ data }))
      thread.on('error',e => { console.error(e); this.onerror?.({preventDefault(){}}) })
      return thread
    })
  }
  postMessage(data,list) { this.ready.then(t=>t.postMessage(data,list)) }
  addEventListener(name,cb) { this['on'+name]=cb }
  terminate() { this.ready.then(t=>t.terminate()) }
}

globalThis.ProgressEvent = class extends Event {
  constructor(name,init) { super(name); Object.assign(this,init) }
}

const pak=readFileSync('public/scan/elephant-herd.pak')
const baseRequest=globalThis.Request
globalThis.Request=class extends baseRequest{
  constructor(url,...args){super(typeof url==='string'?new URL(url,'https://local.invalid/'):url,...args)}
}
globalThis.fetch=async(url,opts)=>{
  if(url instanceof baseRequest)return new Response(readFileSync('public/basis/'+basename(url.url)))
  if(url==='tex/puff.ktx2')return new Response(readFileSync('public/'+url))
  if(url==='broken')return new Response(null,{status:404})
  const [,a,b]=/bytes=(\d+)-(\d+)/.exec(opts.headers.Range).map(Number)
  return new Response(pak.subarray(a,b+1),{status:206,headers:{'Content-Range':'bytes '+a+'-'+b+'/'+pak.length}})
}
const {ktxInit,basisLoader,streamTextures,STREAM_BYTES}=await load('/src/core/ktx.ts')
const {savanna,names,terrainNames}=await load('/src/render/savanna.ts')
const {loadScan}=await load('/src/render/scan.ts')
let peak=0,frame=0,total=0
const upload=(...args)=>{const bytes=args.at(-1).byteLength;total+=bytes;frame+=bytes;peak=Math.max(peak,frame)}
globalThis.requestAnimationFrame=cb=>{frame=0;cb()}
const gl={getExtension:()=>null,compressedTexSubImage2D:upload,compressedTexSubImage3D:upload}
const properties=new WeakMap()
const renderer={extensions:{has:k=>k==='WEBGL_compressed_texture_etc',
  get:()=>({COMPRESSED_SRGB8_ETC2:1,COMPRESSED_RGB8_ETC2:2,COMPRESSED_RGBA8_ETC2_EAC:3,COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:4})},
  getContext:()=>gl,state:{activeTexture(){},bindTexture(){}},
  properties:{get(t){if(!properties.has(t))properties.set(t,{});return properties.get(t)}},
  initTexture(t){assert(!t.source.dataReady);this.properties.get(t).__webglTexture={}}
}
try{
  assert(pak.length<=10_000_000)
  ktxInit(renderer)
  assert.equal(await loadScan('broken'),null)
  // Two consumers share one Basis decode. Releasing the first slot must
  // not invalidate another pending upload, including its smallest mip.
  const {ktx}=await load('/src/core/ktx.ts')
  const [preview,full]=await Promise.all([ktx('tex/puff.ktx2',false,64),ktx('tex/puff.ktx2',false)])
  const stream=streamTextures(renderer)
  await stream(preview)
  assert(full.mipmaps.every(m=>m.data.byteLength>0))
  await stream(full)
  const sent=total
  await stream(full);assert.equal(total,sent)
  console.log('ok shared mips, repeat upload')
  total=frame=peak=0
  const bundle=await savanna(stream)
  assert(bundle,'pack, worker or transcode failed')
  assert(peak<=STREAM_BYTES&&total>9_000_000)
  assert.equal(bundle.maps.col.image.depth,3)
  console.log('ok pack',pak.length,'stream',total,'peak bytes/frame',peak)
  const {view}=bundle
  for(const row of view.batches){
    const m=row[0].material,s={...T.ShaderLib.standard,uniforms:{}}
    m.onBeforeCompile(s)
    assert(s.vertexShader.includes('vBase')&&s.fragmentShader.includes('habitat('))
    assert.equal(s.uniforms.tCol.value,bundle.maps.col)
    assert(s.uniforms.tCol.value.isCompressedArrayTexture)
    assert.equal(m.map.colorSpace,T.SRGBColorSpace)
    assert.equal(m.normalMap.colorSpace,T.NoColorSpace)
    assert.equal(row.length,3)
    for(const b of row)assert(b.geometry.index.count>0)
  }
  const foot=view.batches[6][0].geometry.attributes.position
  let sx=0,sz=0,n=0
  for(let i=0;i<foot.count;i++)if(foot.getY(i)<.36){sx+=foot.getX(i);sz+=foot.getZ(i);n++}
  assert(n&&Math.hypot(sx,sz)/n<.001,'dead tree root must align with push pivot')
  const g=new Game(assets,saves.fresh()),all=new Set()
  console.log('8m peak per cue |', [...terrainNames,...names].join(' '))
  for(let level=1;level<=7;level++){
    const peak=Array(10).fill(0)
    for(let step=1;step<=3;step++){
      g.play(level,false)
      if(step>1)g.jump(step)
      for(let f=0;f<120;f++)g.tick(1/60)
      const {x,z,tx,tz}=g.cam,d=Math.hypot(tx-x,tz-z)||1,dx=(tx-x)/d,dz=(tz-z)/d
      view.update(x,z,dx,dz,g.props.find(p=>p.kind==='snag'&&p.on),true)
      const count=Array(10).fill(0)
      for(const s of view.distribution.selected)if(s.d<=8)count[s.id+3]++
      if(g.props.some(p=>p.kind==='snag'&&p.on&&Math.hypot(x-p.x,z-p.z)<=8))count[9]++
      // Continuous layers count once if any exposed surface in the near sector uses them.
      for(let i=-16;i<=16;i++)for(let j=-16;j<=16;j++){
        if(i*i+j*j>256||i*dx+j*dz<.45*Math.hypot(i,j))continue
        const u=x+i/2,v=z+j/2,h=land.ground(u,v)
        if(land.depthAt(u,v,g.wells)>.015)continue
        const bare=land.LAND[((Math.round(v)+256)*513+Math.round(u)+256)*4+2]/150
        const water=v< -60?land.WATER.river:u<0?land.WATER.pond:-9
        const wet=bare>.44&&(h-water<.72||g.wells.some(w=>Math.hypot(w.x-u,w.z-v)<1.5*w.r))||bare>1.02
        if(bare>.34||wet)count[0]=1
        if(bare<.70&&!wet)count[1]=1
        if(wet)count[2]=1
      }
      let tris=0,calls=0
      view.group.traverseVisible(o=>{if(o.geometry){tris+=o.geometry.index.count/3*o.count;calls++}})
      assert(tris<=91000&&calls<=22)
      for(const [i,n] of count.entries())if(n){all.add(i);peak[i]=Math.max(peak[i],n)}
    }
    console.log('level',level,peak.join(' '))
  }
  assert.equal(all.size,10,'missing slots '+[...terrainNames,...names].filter((_,i)=>!all.has(i)))
  for(const dir of ['tex','tex/lo','ele','ele/lo'])for(const name of readdirSync('public/'+dir)){
    if(!name.endsWith('.ktx2'))continue
    const file=readFileSync('public/'+dir+'/'+name)
    for(const offset of [20,24])assert.equal(file.readUInt32LE(offset)%4,0,name)
  }
  for(const key of Object.keys((await load('/src/render/mood.ts')).MOODS))
    assert.equal(readFileSync('public/env/'+key+'.bin').length,43692)
  console.log('ok 10 slots, all KTX2 dimensions, 7 environments')
  // CPU RGBA transcode checks the actual upper hemisphere, including every mip.
  basisLoader().dispose()
  ktxInit({...renderer,extensions:{has:()=>false}})
  for(const key of ['day','dawn','dusk','storm','after']){
    const bytes=readFileSync('public/tex/sky_'+key+'.ktx2')
    const t=await new Promise((ok,no)=>basisLoader().parse(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),ok,no))
    assert.equal(t.format,T.RGBAFormat)
    assert.equal(t.mipmaps.length,11)
    let min=255
    for(const {data,width,height} of t.mipmaps){
      const step=Math.max(1,Math.floor(height/50))
      for(let y=height>>1;y<height;y+=step){
        let sum=0
        for(let x=0;x<width;x++){
          const i=(y*width+x)*4
          sum+=data[i]+data[i+1]+data[i+2]
        }
        min=Math.min(min,sum/(width*3))
      }
    }
    assert(min>8,key+' black sky')
    console.log('ok sky',key,'11 mips minimum upper row mean',min.toFixed(1))
    t.dispose()
  }
}finally{basisLoader()?.dispose();await done()}
