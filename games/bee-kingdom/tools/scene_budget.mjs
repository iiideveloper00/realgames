// Static geometry accounting only. No renderer, GL, RAF, DOM or GPU.
import {Sim,save,input,play} from './test.mjs'
import {PerspectiveCamera} from 'three'
import assert from 'node:assert/strict'
const {Stage}=await import('../src/ui/stage.ts')
const {Engine}=await import('../src/render/engine.ts')
const {QUALITY}=await import('../src/render/post.ts')
const {makeMeadow}=await import('../src/world/meadow.ts')
const {makeHive}=await import('../src/hive/hive.ts')
const {seek}=await import('../src/ui/seek.ts')
const withScans=process.argv.includes('--scans')
const g=new Sim(save.newSave(),7)
const mock={cam:new PerspectiveCamera(52,915/412,.055,6500),post:{},applyCam:Engine.prototype.applyCam}
const stage=new Stage(mock)
for(const [key,make] of [['meadow',makeMeadow],['hive',makeHive]]){
  const view=make(null,g.state)
  view.setTier(QUALITY.high)
  while(!view.more()){}
  if(key==='meadow'&&withScans){
    const {packed}=await import('./scan_check.mjs')
    const light=view.scene.children.find(o=>o.material?.uniforms?.scanFade && o.material.uniforms.sunDir).material.uniforms
    const forest=await packed(view.scene,light),update=view.update
    view.update=(s,dt,cam)=>{forest.update(cam,dt);update(s,dt,cam)}
  }
  stage.views[key].view=view
}
const controls=input()
controls.aspect=915/412
for(const [level,part] of [['first','orient'],['dance','parade'],['first','collect'],['dance','run'],['fan','fanning'],['rain','shelter'],['hornet','ball'],['swarm','pour'],['swarm','migration']]){
  g.start(level)
  seek(g,{part,skipIntro:true},controls.aspect)
  let calls=0,tris=0,maxBytes=0
  const attrs=new Map()
  for(let frame=0;frame<600;frame++){
    play(g,controls)
    g.step(1/60,controls)
    const scene=stage.update(g.state,1/60)
    g.state.events.length=0
    let draws=6,faces=6,bytes=0
    function add(a){
      if(!a)return
      a=a.data??a
      if(attrs.get(a)===a.version)return
      if(attrs.has(a)){
        bytes+=a.updateRanges.length?a.updateRanges.reduce((s,r)=>s+r.count*a.array.BYTES_PER_ELEMENT,0):a.array.byteLength
      }
      attrs.set(a,a.version)
      a.clearUpdateRanges()
    }
    scene.traverseVisible(o=>{
      const geo=o.geometry
      if(!geo)return
      const n=o.isInstancedMesh?o.count:geo.instanceCount??1
      if(!n)return
      const copies=o.castShadow?2:1
      draws+=copies
      if(o.isMesh)faces+=copies*n*Math.min(geo.drawRange.count,(geo.index?.count??geo.attributes.position.count)-geo.drawRange.start)/3
      for(const a of Object.values(geo.attributes))add(a)
      add(o.instanceColor);add(o.instanceMatrix)
    })
    calls=Math.max(calls,draws);tris=Math.max(tris,faces);maxBytes=Math.max(maxBytes,bytes)
  }
  console.log(level,part,calls,'calls',tris,'triangles',maxBytes,'updated attribute bytes')
  assert.ok(calls<=100 && tris<=280000 && maxBytes<=20000)
}