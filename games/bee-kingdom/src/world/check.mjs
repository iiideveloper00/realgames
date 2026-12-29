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
const {Pace}=await import('../render/pace.ts')
const {Engine}=await import('../render/engine.ts')
const {QUALITY,Post}=await import('../render/post.ts')
const {BRANCH,HOME,NEWHOME,plant}=await import('../game/field.ts')
// 只建材質，不開 WebGL。檢查合成步驟有綁到深度與露珠參數。
const post=new Post({extensions:{has:()=>false}})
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
  tick:0,cam:camera,dynamic:{free:true},renderer:{shadowMap:{}},post:{air:{update(){}},render(){}}
})
function shadow(state,world=scene){
  engine.render(world,state)
  return engine.renderer.shadowMap.needsUpdate
}
assert.deepEqual([shadow(s),shadow(s),shadow(s)],[true,false,false])
assert.deepEqual([shadow(sunflower),shadow(sunflower)],[false,true])
sunflower.time+=1/60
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
const pace=new Pace()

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
assert.ok(webp<=1600000 && bytes<=8000000)
view.dispose()
console.log(checked.size,'geometries, webp',webp,'all',bytes,'bytes')
console.log('OK: geometry, 15 budgets, pollen ring, optional dew, landing, nectar, path, particle uploads, pace, texture sizes, rain, entrances, airflow')


