import assert from 'node:assert/strict'
import {build} from 'esbuild'
// Geometry and transforms only. No canvas, WebGL context or browser.
const {outputFiles}=await build({
  stdin:{contents:`
    export * from "./src/render/terrain"
    export * from "./src/render/scenery"
    export {shareBasis} from "./src/render/scan"
    export {GpuTimer} from "./src/render/timer"
    export * from "./src/render/litter"
    export * from "./src/core/scans"
    export * from "./src/render/anatomy"
    export * from "./src/render/chapter"
    export * from "./src/render/defence"
    export * from "./src/gen/nets"
    export * from "./src/render/tower"
    export * from "./src/render/engine"
    export {section} from "./src/gen/section"
    export * from "./src/render/insects"
    export * from "./src/render/fx"
    export * from "./src/render/mudmat"
    export * from "./src/sim/level"
    export * from "./src/sim/save"
    export * from "./src/core/math"
    export * as T from "three"
  `,resolveDir:process.cwd()},
  write:false,bundle:true,platform:'node',format:'esm',
  define:{'import.meta.url':JSON.stringify(import.meta.url)}
})
// Stub the optional image transport only. Three uses the same loader for all maps.
globalThis.document={createElementNS:()=>({addEventListener(){},removeEventListener(){}})}
const scene=await import('data:text/javascript;base64,'+Buffer.from(outputFiles[0].contents).toString('base64'))
const {T,anatomy,Engine,Tower,Insects,Effects,levels,controls,fresh,V,section}=scene
// Assemble shader patches against this installed Three version, without WebGL.
const checked=new Set()
function checkShaders(root) {
  root.traverse(o=>{
    for (const m of [o.material,o.customDepthMaterial]) {
      if (!m || checked.has(m)) continue
      checked.add(m)
      const src=m.isMeshStandardMaterial?T.ShaderLib.standard:m.isMeshDepthMaterial?T.ShaderLib.depth:
        m.isMeshLambertMaterial?T.ShaderLib.lambert:m.isShaderMaterial?m:T.ShaderLib.basic
      const shader={vertexShader:src.vertexShader,fragmentShader:src.fragmentShader,uniforms:{}}
      m.onBeforeCompile(shader,{})
      if(m.customProgramCacheKey()==='elephant-legs') {
        assert.ok(shader.fragmentShader.includes('float folds='))
        assert.ok(shader.fragmentShader.indexOf('float weight=')<shader.fragmentShader.indexOf('weight*sin(folds)'))
      }
      for(const code of [shader.vertexShader,shader.fragmentShader]){
        assert.ok(!code.includes('\\n') && !code.includes('undefined'),m.customProgramCacheKey())
        assert.equal(code.split('{').length,code.split('}').length)
      }
    }
  })
}
for(const species of ['worker','soldier','king','queen','alate','matabele']) {
  const counts=[]
  for(let i=0;i<4;i++) {
    const g=anatomy(species,i)
    for(const a of Object.values(g.attributes)) assert.ok(a.array.every(Number.isFinite))
    counts.push(g.index.count/3)
    g.dispose()
  }
  console.log(species,counts.join('/'))
}
for(const [w,h] of [[640,300],[915,412],[844,390]]) {
  for(const left of [true,false]) {
    const x=left?32:w-124,y=h-124
    assert.ok(x>=20 && x+104<=w-20 && y>76)
    assert.ok(x>=28 || y>=h/2+29 || x+104<=28)
  }
}
if(process.argv.includes('--scans')) {
  const {checkScans}=await import('./scan_test.mjs')
  await checkScans(scene)
}
const tower=new Tower()
tower.applyScans()
tower.request=plan=>tower.receive(section(plan))
const camera=new T.PerspectiveCamera(52,915/412,.16,320)
for (const cm of [0,6,42,60,140,300]) {
  tower.set(cm,cm===0?0:cm===6?1:6,[])
  tower.update(1,camera)
  tower.scene.updateMatrixWorld()
  if(cm<=6) assert.equal(tower.beds.count,0)
  if(cm===300) {
    assert.ok(tower.beds.count>0 && tower.beds.instanceMatrix.array.every(Number.isFinite))
    assert.ok(tower.beds.parent.visible)
    if(scene.models.size) assert.ok(tower.shell?.visible && tower.shell.parent.visible)
    const workers=tower.termites
    const x=workers.buffer.array[0]
    tower.update(2,camera)
    assert.ok(workers.mesh.geometry.instanceCount>=40 && workers.buffer.array[0]!==x)
    console.log('Live galleries',workers.mesh.geometry.instanceCount,'workers')
  }
  tower.scene.traverse(o=>{
    if(o.geometry?.attributes.position) assert.ok(o.geometry.attributes.position.array.every(Number.isFinite))
  })
}
for (const [kind,cm] of [['chimney',30],['sunrise',60],['flight',300]]) {
  tower.flightMode(kind==='flight')
  tower.prepare(cm,[])
  const span=kind==='flight'?14:6
  for (let t=0;t<=span;t+=.25) {
    tower.vista(kind,t,span,camera)
    if(kind==='flight' && t===0) {
      const seed=tower.flock.cloud.geometry.attributes.seed
      const bands=new Set(),cohort=new Set()
      for(let i=0;i<seed.count;i++) if(seed.getY(i)<0) {
        bands.add(seed.getX(i))
        cohort.add(seed.getZ(i))
      }
      assert.ok(bands.size>=3 && cohort.size>=800)
      const tip=new T.Vector3(0,tower.stature,0).project(camera)
      assert.ok(Math.abs(tip.x)<1 && Math.abs(tip.y)<1 && tip.z<1)
      console.log('Opening swarm',cohort.size,'in',bands.size,'depth bands')
    }
    assert.ok(camera.matrixWorld.elements.every(Number.isFinite))
  }
  checkShaders(tower.scene)
  let tris=3,calls=3
  tower.scene.traverseVisible(o=>{
    const g=o.geometry,n=o.isInstancedMesh?o.count:g?.instanceCount??1
    if (!g?.attributes.position || !n) return
    const passes=1+Number(o.castShadow)
    if (!o.isPoints) tris+=passes*(g.index??g.attributes.position).count*n/3
    calls+=passes
  })
  console.log('Vista',kind,'faces',tris,'draws',calls)
  assert.ok(tris<=280000 && calls<=100)
}
const g=levels[0](fresh()),input=controls()
const insects=new Insects(g),fx=new Effects()
const firstLitter=new scene.Litter(),firstBlocks=new Map()
firstLitter.reset(g)
let firstFaces=0,firstCalls=0
const engine=Object.assign(Object.create(Engine.prototype),{
  camera,axis:new V(),forward:new V(),frame:new V(0,1,0),locked:false
})
g.auto=true
let bad=0,shortest=Infinity,peak=0
const p=new V()
for(let i=0;i<5400 && !g.done;i++) {
  g.tick(1/60,input)
  engine.chase(g,input,1/60)
  if(i%4!==0) continue
  insects.update(g,camera,0)
  fx.update(g)
  firstLitter.track(g)
  for(const k of g.field.dirty) firstBlocks.set(k,scene.mesh(g.field,k).indices.length/3)
  g.field.dirty.clear()
  const geo=[...firstBlocks.values()].filter(Boolean)
  let all=geo.reduce((a,b)=>a+2*b,3),calls=geo.length*2+3
  for(const root of [insects.group,fx.group,firstLitter.group]) root.traverseVisible(o=>{
    const b=o.geometry,n=o.isInstancedMesh?o.count:b?.instanceCount??1
    if(!b?.attributes.position || !n) return
    const passes=1+Number(o.castShadow)
    if(!o.isPoints) all+=passes*(b.index??b.attributes.position).count*n/3
    calls+=passes
  })
  firstFaces=Math.max(firstFaces,all)
  firstCalls=Math.max(firstCalls,calls)
  p.set(camera.position.x,camera.position.y,camera.position.z)
  if(!(g.field.sample(p)>0)) bad++
  shortest=Math.min(shortest,p.dist(g.hero.p))
  let tris=0
  insects.group.traverse(o=>{
    if(o.geometry) tris+=o.geometry.index.count/3*o.geometry.instanceCount
  })
  peak=Math.max(peak,tris)
}
console.log('Roof including relay faces',firstFaces,'draws',firstCalls)
assert.ok(firstFaces<=280000 && firstCalls<=100)
console.log('Camera inside mud',bad,'min radius',shortest.toFixed(1),'peak insect faces',peak)
assert.ok(g.done && bad===0 && shortest>5 && peak<200000)
// Follow the projected direction using the live camera axes, including the
// 180-degree turn between collection and delivery.
for (const aspect of [640/300,915/412,844/390]) {
  const run=levels[0](fresh())
  const stick=controls()
  const v=new V()
  camera.aspect=aspect
  camera.updateProjectionMatrix()
  for (let i=0;i<5500 && !run.done;i++) {
    engine.chase(run,stick,1/60)
    v.copy(run.goal.p).add(run.hero.p,-1)
    const x=v.dot(stick.right),y=v.dot(stick.up)
    const power=Math.hypot(x,y)||1
    stick.x=x/power
    stick.y=y/power
    stick.press=run.near
    run.tick(1/60,stick)
  }
  console.log('Camera steering',aspect.toFixed(3),run.time.toFixed(2),run.done)
  assert.ok(run.done && run.save.learned.move && run.save.learned.scoop && run.save.learned.stick)
}
// Exercise the actual chapter cameras, controls and geometry without a renderer.
const dates=[]
for (let day=1;day<=366 && dates.filter(Boolean).length<4;day++) {
  const date=new Date(Date.UTC(2027,0,day)).toISOString().slice(0,10)
  const plan=scene.dailyPlan(date)
  if (plan.shape===plan.guest) dates[plan.shape]??=date
}
assert.equal(dates.filter(Boolean).length,4)
for (const level of [2,3,4,5,6,7,8,9,10]) {
  for (const aspect of [640/300,915/412,844/390]) {
    const run=level>=7?scene.daily(fresh(),dates[level-7]):levels[level-1](fresh()),stick=controls()
    const room=new T.Scene(),sun=scene.lighting(room,true)
    const chapter=level>=5 && level<=6?new scene.Defence(run,room,sun):new scene.Chapter(run,room,sun)
    let sawSource=false,sawPlacement=false
    camera.aspect=aspect
    camera.updateProjectionMatrix()
    engine.resetCamera()
    let short=Infinity,inside=0,faces=0,draws=0,assisted=false
    const actors=new Insects(run),effects=new Effects()
    const litter=new scene.Litter()
    litter.reset(run)
    room.add(actors.group,effects.group,litter.group)
    checkShaders(room)
    const v=new V(),chunks=new Map()
    for (let i=0;i<10800 && !run.done;i++) {
      engine.chase(run,stick,1/60)
      v.copy(run.goal.p).add(run.hero.p,-1)
      const x=v.dot(stick.right),y=v.dot(stick.up),r=Math.hypot(x,y)||1
      stick.x=x/r
      stick.y=y/r
      stick.press=run.near
      run.tick(1/60,stick)
      if (run.save.assisted && !assisted) console.log('Rescue at',level,run.count,run.time)
      assisted ||= run.save.assisted
      if(i%15) continue
      chapter.update(room)
      if (run.level===4 && !run.busy && !run.fixing) {
        const line=chapter.line
        if (!run.carrying) {
          assert.equal(line.count,0)
          sawSource=true
        } else {
          const m=new T.Matrix4(),p=run.goal.p
          line.getMatrixAt(0,m)
          assert.ok(new T.Vector3().setFromMatrixPosition(m).distanceTo(new T.Vector3(p.x,p.y+.48,p.z))<.001)
          assert.ok(m.getMaxScaleOnAxis()>.4)
          for(let j=1;j<line.count;j++) {
            line.getMatrixAt(j,m)
            assert.ok(m.getMaxScaleOnAxis()<.15)
          }
          sawPlacement=true
        }
      }
      chapter.camera(camera)
      actors.update(run,camera,0)
      litter.track(run)
      effects.update(run)
      assert.ok(camera.matrixWorld.elements.every(Number.isFinite))
      if (!run.busy) {
        v.copy(camera.position)
        short=Math.min(short,v.dist(run.hero.p))
        if (run.field.sample(v)<-.1) inside++
      }
      for(const k of run.field.dirty) chunks.set(k,scene.mesh(run.field,k).indices.length/3)
      run.field.dirty.clear()
      const geo=[...chunks.values()].filter(Boolean)
      let tris=geo.reduce((a,b)=>a+2*b,3),calls=geo.length*2+3
      room.traverseVisible(o=>{
        if (!o.geometry) return
        const g=o.geometry,n=o.isInstancedMesh?o.count:g.instanceCount??1
        if(!n) return
        const passes=1+Number(o.castShadow)
        if (!o.isPoints) tris+=passes*(g.index??g.attributes.position).count*n/3
        calls+=passes
      })
      faces=Math.max(faces,tris)
      draws=Math.max(draws,calls)
    }
    console.log('Chapter',level<7?level:('daily-'+run.day.shape+'-'+run.day.guest),aspect.toFixed(3),run.time.toFixed(2),run.done,'assisted',assisted,'stars',run.stars,'inside',inside,'min',short.toFixed(1),'faces',faces,'draws',draws)
    assert.ok(run.done && run.save.learned.move && run.save.learned[level===5?'bang':level===6?'hatch':level===3?'dig':'stick'+run.capacity])
    assert.ok(!assisted && inside===0 && short>5 && faces<=280000 && draws<=100)
    if (run.level===4) assert.ok(sawSource && sawPlacement)
    chapter.dispose()
    assert.ok(!chapter.group.parent)
  }
}

for (const name of ['chimney','elephant','sunrise','eye','tongue','plug','flight']) {
  const g=levels[name==='chimney'?2:['eye','tongue'].includes(name)?4:['plug','flight'].includes(name)?5:3](fresh())
  g.spectacle(name)
  const room=new T.Scene()
  const chapter=new (g.level>=5?scene.Defence:scene.Chapter)(g,room,scene.lighting(room,true))
  const input=controls()
  for (let frame=0;frame<780;frame++) {
    g.tick(1/60,input)
    if (frame%15) continue
    chapter.update(room)
    chapter.camera(camera)
    assert.ok(camera.matrixWorld.elements.every(Number.isFinite))
    if(name==='tongue' && g.tongue>0) {
      const predator=chapter.predator
      assert.ok(predator.muzzle.visible && predator.tongue.visible)
      if(frame===60) {
        assert.ok(chapter.sky.visible && chapter.sky.material.map)
        // Probe the whole muzzle so a projecting cap cannot hide the wells.
        const muzzle=predator.muzzle
        muzzle.updateMatrixWorld(true)
        const depth=x=>{
          const ray=new T.Raycaster(new T.Vector3(x,.06,10).applyMatrix4(muzzle.matrixWorld),
            new T.Vector3(0,0,-1).transformDirection(muzzle.matrixWorld))
          return ray.intersectObject(muzzle,true)[0].distance
        }
        for(const sign of [-1,1]) {
          assert.ok(depth(sign*1.68)>Math.max(depth(sign*.7),depth(sign*2.64))+.5)
        }
        assert.ok([...g.stolen].some(i=>g.colony.ants[i].size>0))
      }
      const path=predator.tongue.userData.path
      const lip=predator.tongue.userData.lipPoint
      const socket=.0014*path.x*path.x-21
      assert.ok(lip.z-socket>11 && lip.y>1 && predator.shafts.visible)
      const root=new T.Vector3(0,0,-29).applyMatrix4(predator.muzzle.matrix)
      assert.ok(root.z<socket-5 && predator.rubble.count>0)
      const mouth=predator.tongue.userData.lipPoint.clone().applyMatrix4(predator.muzzle.matrix.clone().invert())
      assert.ok(mouth.distanceTo(new T.Vector3(0,-4.14,4.02))<.001)
    }
    assert.ok(g.busy && !g.done)
  }
  if (name==='chimney') {
    input.tap=true
    g.tick(1/60,input)
    assert.ok(g.done)
  }
  chapter.dispose()
  console.log('Inspection scene',name,'pass')
}

console.log('Shader sources assembled without WebGL',checked.size)
const raw={position:[0,0,0,0,1,0,1,0,0],uv:[0,0,0,1,1,0],normal:[0,0,1,0,0,1,0,0,1],index:[0,1,2]}
assert.equal(scene.geometry('chip',raw).index.count,3)
assert.equal(scene.geometry('chip',{...raw,index:[0,1,3]}),undefined)
assert.equal(scene.geometry('chip',{...raw,index:Array(150).fill(0)}),undefined)
console.log('Scan model bounds pass')
globalThis.Worker=class { postMessage(){} }
const terrain=new scene.Terrain(),field=levels[0](fresh()).field
const chunks=Array.from(field.dirty,k=>scene.mesh(field,k)).filter(c=>c.indices.length)
const original=chunks.sort((a,b)=>b.vertices.length-a.vertices.length)[0]
terrain.reset(field)
terrain.queue.push(original)
while(terrain.uploading) terrain.update(field)
const old=terrain.blocks.get(original.key)
const updated={...original,vertices:original.vertices.slice()}
updated.vertices[0]+=.2
terrain.queue.push(updated)
let frames=0,peakBytes=0
while (terrain.uploading) {
  const bytes=terrain.update(field,true)
  peakBytes=Math.max(bytes,peakBytes)
  assert.ok(bytes<=6144 && ++frames<100)
  if (terrain.uploading) assert.equal(terrain.blocks.get(original.key),old)
}
const replacement=terrain.blocks.get(original.key)
assert.notEqual(replacement,old)
assert.equal(replacement.geometry.attributes.position.getX(0),updated.vertices[0])
assert.equal(replacement.geometry.drawRange.count,original.indices.length)
assert.ok(frames>1)
console.log('Staged mesh swap pass',frames,'frames, max',peakBytes,'bytes')

// A profiler may claim TIME_ELAPSED between poll and begin.
let active=false,queries=0
const gl={getExtension:()=>({TIME_ELAPSED_EXT:1}),getParameter:()=>false,
  getQuery:()=>active,createQuery:()=>({}),getQueryParameter:()=>false,
  beginQuery(){assert.equal(active,false);queries++},endQuery(){}}
const timer=new scene.GpuTimer(gl)
timer.poll({free:true},0)
timer.begin(0)
timer.poll({free:false},300)
active=true
timer.begin(300)
active=false
timer.poll({free:false},600)
globalThis.__gpuProbe={}
timer.begin(600)
timer.poll({free:false},900)
timer.begin(900)
assert.equal(queries,0)
delete globalThis.__gpuProbe
timer.poll({free:false},1200)
timer.begin(1200)
timer.end()
assert.equal(queries,1)
console.log('External query isolation pass')
