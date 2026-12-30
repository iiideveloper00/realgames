// CPU budget regression. Count submitted ranges, including one shadow refresh.
// Does not instantiate WebGLRenderer or estimate frame time.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import * as T from 'three'
import {unpack} from '../../_shared/scan/pak.mjs'
import {load,done} from './load.mjs'
import {assets,Game,saves} from './fixtures.mjs'
const originalRandom=Math.random
try{
  const {rng}=await load('/src/core/g.ts')
  Math.random=rng(120)
  const modules={}
  for(const name of ['scene','gland','flora','grass','birds','water','puffs','sky','scatter','mood'])
    Object.assign(modules,await load('/src/render/'+name+'.ts'))
  const {Scene3,Terrain,FloraView,Grass,Birds,Water,Puffs,Sky,Scatter,MOODS}=modules
  const {Herd,decodeBeast}=await load('/src/ele/asset.ts')
  const tex=new T.Texture()
  function flock(name,cap){
    const b=fs.readFileSync('public/ele/'+name+'.bin'),h=JSON.parse(b.subarray(4,4+b.readUInt32LE()).toString())
    const a=decodeBeast(name,b.buffer.slice(b.byteOffset,b.byteOffset+b.length),tex,tex)
    if(name==='adult')assert(a.ranges[0][1]>h.idx[0])
    assert.equal(a.ranges.at(-1)[0]+a.ranges.at(-1)[1],a.index.count)
    for(const i of a.index.array)assert(i<a.at.position.count)
    return new Herd(a,cap,assets[name]?tex:null,2)
  }
  const g=new Game(assets,saves.fresh())
  const sc=Object.assign(Object.create(Scene3.prototype),{
    cam:new T.PerspectiveCamera(52,915/412,.06,900),post:{},m:structuredClone(MOODS.dawn),
    sun:new T.DirectionalLight(),r:{},first:true,ringT:[9,9,9,9],ringI:0,odd8:0,lk:[0,0],
    herds:{adult:flock('adult',14),juv:flock('juv',5),calf:flock('calf',5)},
    wild:Object.fromEntries(['lion','zebra','impala'].map(n=>[n,{h:flock(n,7),q:[],t:[]}])),
    terrain:new Terrain(),grass:new Grass(),flora:new FloraView(tex),sky:new Sky(),water:new Water(tex),
    scatter:new Scatter(),puffs:new Puffs(tex),birds:new Birds()
  })
  sc.sky.set=async()=>{}
  const {Savanna,names}=await load('/src/render/savanna.ts')
  const {slots,bytes}=unpack(fs.readFileSync('public/scan/elephant-herd.pak'))
  // Read only draw counts. The actual transcode and geometry are covered by scan.test.
  sc.scans=new Savanna(names.map(name=>slots.find(s=>s.name===name).lod.map(id=>{
    const g=new T.BufferGeometry()
    g.setIndex(new T.BufferAttribute(new Uint16Array(bytes[id].readUInt32LE(4)),1))
    const b=new T.InstancedMesh(g,new T.MeshBasicMaterial(),128)
    b.castShadow=(name.startsWith('dead_tree')||name.startsWith('granite'))&&g.index.count>1200
    return b
  })))
  sc.flora.scanned=sc.grass.scanned=true;sc.scatter.useScans()
  const roots=[sc.scans.group,modules.distantHerd(sc.wild.zebra.h,true),modules.distantHerd(sc.wild.impala.h,false),sc.terrain.mesh,sc.grass.group,sc.flora.group,sc.sky.mesh,sc.water.mesh,sc.water.wells,
    sc.scatter.group,sc.puffs.group,sc.puffs.markers,sc.birds.mesh,
    ...Object.values(sc.herds).map(h=>h.group),...Object.values(sc.wild).map(w=>w.h.group)]
  // Simulate consumption of update ranges. Excludes uniforms, driver overhead and first allocation.
  let delta=0,scanDelta=0
  modules.initLand()
  modules.setRenderer({
    properties:{get:()=>({__webglTexture:true})},state:{activeTexture(){},bindTexture(){}},
    getContext:()=>({pixelStorei(){},texSubImage2D(t,level,x,y,w,h,f,ty,data){
      delta+=w*h*(data instanceof Float32Array?8:4)
    }})
  })
  const buffers=new Set()
  for(const root of roots)root.traverse(o=>{
    if(o.isInstancedMesh)buffers.add(o.instanceMatrix)
    if(o.geometry)for(const a of Object.values(o.geometry.attributes))buffers.add(a.data??a)
  })
  for(const h of [...Object.values(sc.herds),...Object.values(sc.wild).map(w=>w.h)])buffers.add(h.tex)
  function consume(){
    scanDelta=0
    for(const a of buffers){
      for(const r of a.updateRanges){
        const bytes=r.count*(a.array??a.image.data).BYTES_PER_ELEMENT
        if(a.isInstancedBufferAttribute&&a.itemSize===16)scanDelta+=bytes
        else delta+=bytes
      }
      a.clearUpdateRanges()
    }
  }
  const seen=new Set()
  for(const root of roots)root.traverse(o=>{
    const m=o.material
    if(!m||m.isShaderMaterial||seen.has(m))return
    seen.add(m)
    const lib=m.isMeshStandardMaterial?'standard':m.isMeshLambertMaterial?'lambert':'basic'
    const s={...T.ShaderLib[lib],uniforms:{}}
    m.onBeforeCompile(s)
    for(const src of [s.vertexShader,s.fragmentShader]){
      assert(!src.includes('${'))
      assert.equal(src.split('{').length,src.split('}').length)
    }
  })
  for(const [level,step,big] of [[1],[2],[2,3],[3,2],[4,3],[5,3],[6,3],[6,3,true]]){
    g.play(level,false)
    if(step)g.jump(step,big)
    if(level===6&&!big)for(const a of g.actors)a.on=true
    sc.cut()
    let maxTri=0,maxCalls=0,maxBytes=0,maxInstances=0
    for(let f=0;f<(big?640:125);f++){
      g.tick(1/60)
      delta=0
      sc.update(g,1/60)
      assert(Math.hypot(g.cam.x-g.p.x,g.cam.z-g.p.z)>=1.5+2.1*g.p.S)
      for(const kind of ['zebra','impala','lion']){
        const {h}=sc.wild[kind],data=h.tex.image.data
        for(let row=0;row<h.count;row++){
          const k=row*(h.a.skel.n+1)*8
          assert(Math.hypot(data[k]+data[k+4]/16384-g.cam.x,data[k+2]+data[k+6]/16384-g.cam.z)>1.5)
        }
      }
      consume()
      if(f>0){maxBytes=Math.max(maxBytes,delta);maxInstances=Math.max(maxInstances,scanDelta)}
      let calls=3,tri=3
      function count(o){
        const a=o.geometry,n=o.isInstancedMesh?o.count:a.isInstancedBufferGeometry?a.instanceCount:1
        if(!n)return
        const indices=Math.min(a.drawRange.count,a.index?.count??a.attributes.position.count)
        if(indices){calls++;tri+=n*indices/3}
      }
      for(const root of roots)root.traverseVisible(o=>{
        if(!o.geometry)return
        count(o)
        if(o.castShadow){o.onBeforeShadow();count(o);o.onAfterShadow()}
      })
      maxTri=Math.max(tri,maxTri);maxCalls=Math.max(calls,maxCalls)
    }
    console.log('level',level,step??1,big?'reunion':'','CPU range estimate',maxCalls,Math.ceil(maxTri),maxBytes,"delta bytes +",maxInstances,"instance bytes")
    assert(maxCalls<=100&&maxTri<=280000&&maxBytes<=20000&&maxInstances<=18000)
  }
}finally{Math.random=originalRandom;await done()}
