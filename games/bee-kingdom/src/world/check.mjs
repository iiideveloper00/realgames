// node src/world/check.mjs：不建立 WebGL context，不依賴其他組的模擬、模型或 UI。
import assert from 'node:assert/strict'
import { registerHooks,stripTypeScriptTypes } from 'node:module'
import { readFileSync,readdirSync,statSync } from 'node:fs'
import * as T from 'three'

registerHooks({
  resolve(id,ctx,next) {
    if(ctx.parentURL?.endsWith('.ts') && id.startsWith('.') && !id.endsWith('.ts'))id+='.ts'
    return next(id,ctx)
  },
  load(url,ctx,next){
    if(!url.endsWith('.ts'))return next(url,ctx)
    return {format:'module',shortCircuit:true,source:stripTypeScriptTypes(readFileSync(new URL(url),'utf8'),{mode:'transform'})}
  }
})
const {preview}=await import('./preview.ts')
const {makeMeadow}=await import('./meadow.ts')
const {Air}=await import('../render/air.ts')
const {Trail,Ring}=await import('../render/trail.ts')
const {Fx}=await import('../render/fx.ts')
const {Pace,Budget,GpuTimer}=await import('../render/pace.ts')
const {Engine}=await import('../render/engine.ts')
const {QUALITY,Post}=await import('../render/post.ts')
const {BRANCH,HOME,NEWHOME,plant}=await import('../game/field.ts')
// 只建材質，不開 WebGL。檢查合成步驟有綁到深度與露珠參數。
const post=new Post({extensions:{has:()=>false},getContext:()=>({getInternalformatParameter:()=>[]})})
for(const name of ['tD','uNear','uFar','uLens','uDew','uLight','uEvening','uRain']){
  assert.ok(post.last.uniforms[name],name)
}
assert.equal(post.last.uniforms.uDew,post.air.uniforms.uDew)
const camera=new T.PerspectiveCamera(52,2.1,.055,6500)
const view=makeMeadow(null,preview('fly'))
await view.ready
view.setTier(QUALITY.mid)
let passes=0
while(!view.more())assert.ok(++passes<120)
const scene=view.scene
// 兩種草格、兩棵橡樹及林緣都在同一批，透明邊緣由 MSAA 覆蓋率處理。
const masks=scene.children.filter(o=>o.material?.uniforms?.mask)
assert.equal(masks.length,1)
const foliage=masks[0],groups=[0,0,0]
assert.ok(foliage.material.alphaToCoverage && foliage.material.depthWrite && !foliage.material.transparent)
for(let i=0;i<foliage.count;i++){
  const attr=foliage.instanceColor
  groups[attr.getX(i)===1?2:attr.getZ(i)===19?0:1]++
}
assert.deepEqual(groups,[1653,1608,540+430+304])
const checked=new Set()
scene.traverse(o=>{
  if(!o.geometry || checked.has(o.geometry))return
  const g=o.geometry,p=g.attributes.position
  for(const a of Object.values(g.attributes))assert.ok(a.array.every(Number.isFinite))
  if(g.index)for(const i of g.index.array)assert.ok(i<p.count)
  checked.add(g)
})
function draw(s) {
  camera.position.copy(s.cam.p)
  camera.lookAt(s.cam.look)
  camera.fov=s.cam.fov
  camera.updateProjectionMatrix()
  camera.updateMatrixWorld()
  view.update(s,1/60,camera)
}
let peak=0,draws=0
function budget(name,s) {
  draw(s)
  let tris=0,calls=0
  scene.traverseVisible(o=>{
    if(!o.geometry)return
    const n=o.isInstancedMesh?o.count:1,g=o.geometry
    if(o.isInstancedMesh){
      assert.ok(n<=o.instanceMatrix.count)
      assert.ok(o.instanceMatrix.array.every(Number.isFinite))
    }
    // 保守地把視錐外的批次和每一格的投影都算進來。
    const copies=o.castShadow?2:1
    if(o.isMesh)tris+=n*copies*(g.index?.count??g.attributes.position.count)/3
    calls+=copies
  })
  if(name)console.log(name,calls,'calls',tris,'tris')
  peak=Math.max(peak,tris)
  draws=Math.max(draws,calls)
  assert.ok(tris<=200000 && calls<=60)
}
for(const name of ['daisy','poppy','sunflower','foxglove','tree','fly','storm','dusk','low','high','out','dew','rainfly'])budget(name,preview(name))
for(const p of [BRANCH.hang,NEWHOME.out]){
  const s=preview('tree')
  s.cam.p.copy(p);s.cam.look.copy(p).add(new T.Vector3(0,.5,-1))
  budget('landmark',s)
}
// 花盤密度增加，但不超過舊的 364 × 30 面，鏡位不動不重送矩陣。
const sunflower=preview('sunflower')
draw(sunflower)
const disk=scene.children.filter(o=>o.visible && o.castShadow && o.isInstancedMesh && o.count>1)
assert.equal(disk.length,2)
assert.ok(disk.reduce((n,o)=>n+o.count,0)>364)
assert.ok(disk.reduce((n,o)=>n+o.count*o.geometry.index.count/3,0)<=364*30)
const matrices=disk.map(o=>o.instanceMatrix.version)
draw(sunflower)
assert.deepEqual(disk.map(o=>o.instanceMatrix.version),matrices)
const s=preview('daisy'),f=s.flowers[0]
const rain=preview('storm')
draw(rain)
const streaks=scene.children.find(o=>o.isInstancedMesh && o.material.transparent && o.geometry.type==='PlaneGeometry')
assert.ok(streaks?.visible && streaks.count>400 && !streaks.material.depthWrite)
assert.ok(new Set(streaks.instanceColor.array).size>streaks.count*2)
const splashes=scene.children.find(o=>o.isPoints && o.material.uniforms.rain)
assert.ok(splashes.visible && splashes.geometry.drawRange.count>=4)
const grassRain=preview('low')
grassRain.weather.rain=grassRain.weather.storm=1
grassRain.flowers=[]
draw(grassRain)
assert.ok(splashes.visible && splashes.geometry.drawRange.count>=4)
assert.ok(splashes.geometry.attributes.position.array.every(Number.isFinite))
draw(s)
assert.equal(streaks.visible,false)
assert.equal(splashes.visible,false)
// 洞緣和洞底保持在原本的位置，兩棵樹洞口方向相反。
const trunks=scene.children.filter(o=>o.isMesh && !o.isInstancedMesh && o.geometry.attributes.part?.array.includes(6))
assert.equal(trunks.length,2)
for(const [i,home] of [HOME,NEWHOME].entries()){
  const {part,position}=trunks[i].geometry.attributes
  const bounds=new T.Box3(),p=new T.Vector3()
  for(let j=0;j<part.count;j++)if(part.getX(j)===5)bounds.expandByPoint(p.fromBufferAttribute(position,j))
  assert.ok(bounds.containsPoint(home.hole))
  assert.ok(bounds.getCenter(p).distanceTo(home.hole)<1.5)
}
rain.bee.p=new T.Vector3()
rain.flowers.push(...plant({id:4,x:215,z:-970,r:175,n:6,kind:'foxglove'},12,rain.flowers.length))
for(const flower of rain.flowers)for(let i=0;i<5;i++){
  rain.cam.p.copy(flower.p).add(new T.Vector3(6*Math.sin(i*1.25),2,6*Math.cos(i*1.25)))
  rain.bee.p.copy(flower.p)
  rain.cam.look.copy(flower.p)
  budget('',rain)
}
console.log(rain.flowers.length*5,'extra views, worst',peak,'tris,',draws,'calls')
draw(s)
let hero
scene.traverseVisible(o=>{if(o.castShadow && o.isInstancedMesh && o.count===1)hero=o})
assert.ok(hero)
const m=new T.Matrix4()
hero.getMatrixAt(0,m)
assert.ok(new T.Vector3().setFromMatrixPosition(m).distanceTo(f.p)<.001)
assert.equal(hero.instanceColor.getY(0),1)
// 不動的光點不重傳。採蜜時只亮度改變，換花再回來也要恢復正確的花蕊。
const glow=scene.children.find(o=>o.isPoints && o.geometry.attributes.power).geometry.attributes
const rods=scene.children.find(o=>o.visible && o.castShadow && o.count===172)
const still=[glow.position.version,glow.power.version,rods.instanceMatrix.version]
draw(s)
assert.deepEqual([glow.position.version,glow.power.version,rods.instanceMatrix.version],still)
f.nectar=0
draw(s)
assert.equal(glow.position.version,still[0])
assert.equal(glow.power.updateRanges[0].count,2)
assert.equal(rods.instanceMatrix.version,still[2])
assert.equal(rods.instanceColor.getY(171),hero.instanceColor.getY(0))
for(let i=1;i<36;i++)draw(s)
assert.equal(hero.instanceColor.getY(0),0)
draw(sunflower)
assert.ok(!rods.visible && disk.every(o=>o.visible))
draw(s)
assert.ok(rods.visible && disk.every(o=>!o.visible))
assert.equal(rods.instanceColor.getY(0),0)

// 不建立 renderer，只記錄每格是否要求更新陰影。同一物理步可重用，換局與換場不能沿用。
const engine=Object.assign(Object.create(Engine.prototype),{
  tick:0,gpu:{end(){}},cam:camera,dynamic:{free:true},renderer:{shadowMap:{}},post:{air:{update(){}},render(){}}
})
function shadow(state,world=scene){
  engine.render(world,state)
  return engine.renderer.shadowMap.needsUpdate
}
assert.deepEqual([shadow(s),shadow(s),shadow(s)],[true,false,false])
draw(sunflower)
assert.deepEqual([shadow(sunflower),shadow(sunflower)],[false,true])
sunflower.time+=1/60
draw(sunflower)
assert.deepEqual([shadow(sunflower),shadow(sunflower)],[false,false])
sunflower.weather.sun+=.01
draw(sunflower)
assert.deepEqual([shadow(sunflower),shadow(sunflower)],[false,true])
assert.equal(shadow(sunflower,new T.Scene()),true)
const ring=new Ring()
s.target={p:f.p,place:'meadow',r:5,dist:30,icon:'flower'}
s.bee.p=f.p.clone().addScalar(20)
draw(s)
ring.update(f.p,f.n,5,0)
assert.ok(ring.mesh.visible && ring.mesh.scale.x<=f.r)
const edge=f.p.clone().addScaledVector(new T.Vector3().crossVectors(f.n,new T.Vector3(1,0,0)).normalize(),f.r*.71)
s.target.p=edge
draw(s)
ring.update(edge,new T.Vector3(0,1,0),5,.5)
assert.ok(ring.mesh.scale.x+edge.distanceTo(f.p)<=f.r+.0001)
assert.ok(new T.Vector3(0,0,1).applyQuaternion(ring.mesh.quaternion).distanceTo(f.n)<.0001)
s.target.p=f.p
s.bee.p.copy(f.p)
draw(s)
ring.update(f.p,f.n,5,1)
assert.ok(!ring.mesh.visible)
const dew=preview('dew'),air=new Air()
draw(dew)
air.update(dew,camera)
const water=air.uniforms.uDew.value
assert.ok(Math.abs(water.x)+Math.abs(water.y)<1e-4 && water.z<0 && water.w===dew.dew.r)
delete dew.dew
draw(dew)
air.update(dew,camera)
assert.equal(water.w,0)
const path={n:3,pts:new Float32Array([1,2,3,4,6,3,4,6,12])}
const trail=new Trail()
trail.update(path,1,1)
assert.equal(trail.mesh.geometry.attributes.tangentD.getW(5),14)
const fx=new Fx()
const g=fx.group.geometry
for(let i=0;i<6;i++)fx.emit('collect',f.p,2)
assert.equal(g.attributes.position.count,400)
const pos=g.attributes.position,ver=pos.version
assert.ok(pos.updateRanges.every(r=>r.start+r.count<=288*3))
assert.equal(pos.updateRanges.reduce((sum,r)=>sum+r.count,0),6*60*3)
fx.update(1/60,s,camera)
assert.equal(pos.version,ver)
// 後製清熱區與粒子使用同一條風向，停止搧風時清除狀態，不要多傳頂點。
const fan=preview('fly')
fan.place='hive'
fan.airflow={on:true,from:new T.Vector3(-1,-2,0),to:new T.Vector3(1,2,0),k:.8}
camera.position.set(0,0,6);camera.lookAt(0,0,0);camera.updateMatrixWorld()
air.update(fan,camera);fx.update(1/60,fan,camera)
const flow=air.uniforms.uFlow.value, wind=fx.group.material.uniforms
assert.ok(flow.x<flow.z && flow.y<flow.w && Number.isFinite(flow.length()))
assert.ok(wind.source.value.equals(fan.airflow.from) && wind.destination.value.equals(fan.airflow.to))
assert.equal(air.uniforms.uBreeze.value,.8)
fan.airflow.on=false
air.update(fan,camera);fx.update(1/60,fan,camera)
assert.equal(wind.breeze.value,0)
assert.equal(air.uniforms.uBreeze.value,0)
assert.equal(pos.version,ver)
// Probe ownership must block both beginQuery and endQuery.
let busy=true,queries=0
const timer=new GpuTimer({getExtension:()=>({TIME_ELAPSED_EXT:1}),isContextLost:()=>false,
  getQuery:()=>busy,createQuery:()=>({}),beginQuery:()=>queries++,endQuery:()=>queries++})
timer.begin(1);timer.end()
busy=false
globalThis.__gpuProbe={}
timer.begin(100);timer.end()
delete globalThis.__gpuProbe
assert.equal(queries,0)
timer.begin(200);timer.end()
assert.equal(queries,2)

// Count the actual slices passed to a CPU stub, including array layers and tiny mips.
const {uploadTexture}=await import('../render/upload.ts')
let frameBytes=0,peakBytes=0,sent=0,expected=0
const record=(...args)=>{
  const part=args.at(-1)
  frameBytes+=part.byteLength
  sent+=part.byteLength
  peakBytes=Math.max(peakBytes,frameBytes)
}
const handle={},gl={isContextLost:()=>false,compressedTexSubImage3D:record,compressedTexSubImage2D:record}
const stub={getContext:()=>gl,properties:{get:()=>({__webglTexture:handle})},
  extensions:{get:()=>({COMPRESSED_RGBA8_ETC2_EAC:1})},state:{bindTexture(){},unbindTexture(){}},
  initTexture:t=>assert.equal(t.source.dataReady,false)}
globalThis.requestAnimationFrame=fn=>{frameBytes=0;fn(0)}
for(const layers of [1,3]){
  const mips=[]
  for(let w=1024;w>=1;w/=2){
    const data=new Uint8Array(layers*Math.ceil(w/4)**2*16)
    expected+=data.byteLength
    mips.push({data,width:w,height:w})
  }
  const tex=layers===1?new T.CompressedTexture(mips,1024,1024,T.RGBA_ETC2_EAC_Format):
    new T.CompressedArrayTexture(mips,1024,1024,layers,T.RGBA_ETC2_EAC_Format)
  await uploadTexture(stub,tex)
  assert(tex.source.dataReady)
}
delete globalThis.requestAnimationFrame
assert.equal(sent,expected)
assert(peakBytes<=500000)
console.log('OK: GPU timer exclusion, staged texture bytes per RAF',peakBytes)
const pace=new Pace()
const budgetGPU=new Budget()
for(let i=0;i<30;i++)assert.equal(budgetGPU.sample(i*100,19),false)
assert.equal(budgetGPU.sample(3000,19),true)
for(let i=0;i<70;i++)assert.equal(budgetGPU.sample(3100+i*100,i%20===0?7:20),false)
assert.equal(budgetGPU.sample(13000,24),false)
Object.assign(globalThis,{innerWidth:915,innerHeight:412,devicePixelRatio:2.625})
const mock={extensions:{has:()=>true},getContext:()=>({getInternalformatParameter:()=>[4,2]}),
  setPixelRatio(v){this.cv=v},setSize(){}}
const lens=new Post(mock)
for(const [q,w,h,cv] of [[QUALITY.high,1830,824,2],[QUALITY.mid,1418,639,2],[QUALITY.low,1007,453,1.5]]){
  lens.setQuality(q)
  assert.deepEqual([lens.rt.width,lens.rt.height,mock.cv],[w,h,cv])
  assert.equal(lens.rt.texture.type,T.HalfFloatType)
  assert.ok(lens.rt.samples>0 && lens.a.width<=w/4 && lens.b.height<=h/4)
}
assert.equal(lens.shaders(QUALITY.low).length,0)
console.log('OK: quality dimensions, MSAA, quarter blur, low bypass')

const auto=new Budget()
let time=0,scale=1
function feed(count,ms){
  for(let i=0;i<count;i++)scale=auto.frame(time+=ms,ms,scale)
}
feed(149,20)
assert.equal(scale,1)
feed(1,20)
assert.equal(scale,.95)
feed(1000,20)
assert.equal(scale,.75)
feed(1,800) // 背景切回來不算一格
feed(290,1000/60)
assert.equal(scale,.75)
feed(20,1000/60)
assert.equal(scale,.8)
feed(1300,1000/60)
assert.equal(scale,1)
feed(300,1000/56)
assert.equal(scale,1)
const packedLens=new Post({...mock,getContext:()=>({R11F_G11F_B10F:35898,getInternalformatParameter:()=>[4,2]})})
packedLens.setQuality(QUALITY.high)
const rt=packedLens.rt
assert.equal(rt.texture.type,T.UnsignedInt101111Type)
assert.equal(rt.samples,4)
assert.equal(packedLens.a.texture.type,T.HalfFloatType)
// 每格只有主場景使用 MSAA。模擬顯式 blit 與自動合併，後者不可丟掉要讀的顏色。
for(const auto of [false,true]){
  const events=[]
  const gl={R11F_G11F_B10F:35898,getInternalformatParameter:()=>[4],COLOR_ATTACHMENT0:1,DEPTH_ATTACHMENT:2,
    DRAW_FRAMEBUFFER:3,invalidateFramebuffer(target,atts){assert.equal(target,3);events.push(atts)}}
  const renderer={...mock,getContext:()=>gl,extensions:{has:name=>name!=='WEBGL_multisampled_render_to_texture'||auto},
    info:{reset(){},render:{}},setRenderTarget(t){this.target=t},
    render(){if(this.target?.samples)events.push(this.target.resolveDepthBuffer)}}
  const effects=new Post(renderer)
  effects.setQuality(QUALITY.high)
  for(const [dof,outside] of [[true,false],[false,false],[false,true]]){
    events.length=0
    effects.air.uniforms.uEvening.value=outside?0:-1
    effects.render(scene,camera,dof)
    const depth=dof||outside
    assert.deepEqual(events,auto?(depth?[true]:[false,[2]]):[depth,[1,2]])
  }
}
let disposals=0
for(const t of [rt,packedLens.a,packedLens.b,packedLens.c,packedLens.d])t.addEventListener('dispose',()=>disposals++)
packedLens.setScale(.7)
assert.deepEqual(rt.viewport.toArray(),[0,0,1373,618])
assert.ok(rt.scissorTest && rt.scissor.equals(rt.viewport))
assert.equal(packedLens.b.viewport.z,343)
packedLens.setScale(1)
assert.equal(packedLens.rt,rt)
assert.equal(disposals,0)
assert.deepEqual(rt.viewport.toArray(),[0,0,1830,824])
assert.ok(!rt.scissorTest)
console.log('OK: sustained FPS, 0.75 floor, recovery, packed 4x HDR and viewport reuse')

let frames=0
for(let i=1;i<=120;i++)if(pace.due(i*1000/120))frames++
assert.equal(frames,60)
pace.free=true
assert.ok(pace.due(1001))
let webp=0,bytes=0
for(const name of readdirSync('public/tex')){
  const size=statSync('public/tex/'+name).size
  if(name.endsWith('.webp'))webp+=size
  bytes+=size
}
// The old 8 MB limit covered 512px WebP. Full-resolution layers are deferred until Play.
assert.equal(webp,0)
assert.ok(bytes<=40*1024*1024)
assert.ok(rods.instanceColor.array.some((v,i)=>i%3===2 && v<0))
view.dispose()
console.log(checked.size,'geometries, webp',webp,'all',bytes,'bytes')
console.log('OK: geometry, 15 budgets, pollen ring, optional dew, landing, nectar, path, particle uploads, pace, texture sizes, rain, entrances, airflow')


