// node --experimental-transform-types src/bees/check.mjs；只讀幾何與姿勢，不建立 WebGL 或碰存檔。
import { registerHooks } from 'node:module'
import assert from 'node:assert/strict'
import * as T from 'three'
registerHooks({resolve(id,ctx,next){
  if(ctx.parentURL?.endsWith('.ts')&&id.startsWith('.')&&!id.endsWith('.ts'))id+='.ts'
  return next(id,ctx)
}})
const {HeroBee}=await import('./hero.ts')
const {CrowdView}=await import('./crowd.ts')
const {SwarmView}=await import('./swarm.ts')
const {Queen,flightBody,sunlight}=await import('./queen.ts')
const {Hornet}=await import('./hornet.ts')
const {makeHive}=await import('../hive/hive.ts')
const {worker}=await import('./workers.ts')
const vec=()=>new T.Vector3()
const cam=new T.PerspectiveCamera()
function count(o){
  let faces=0,draws=0
  o.traverseVisible(m=>{
    const g=m.geometry
    if(!g)return
    const n=g.instanceCount??1
    if(!n)return
    faces+=(g.index?.count??g.attributes.position.count)/3*n;draws++
    for(const a of Object.values(g.attributes))assert.ok(a.array.every(Number.isFinite))
    if(g.index)assert.ok(g.index.array.every(i=>i<g.attributes.position.count))
  })
  return {faces,draws}
}
const hero=new HeroBee(),b=flightBody(),anchor=vec()
b.mode='walk';b.v.z=-.88;b.pollen=b.nectar=b.basket=1
for(let i=0;i<120;i++){
  b.p.z=-.88*i/60;b.stride=i/60
  hero.update(b,1/60,i/60,sunlight)
  for(const m of hero.bones)assert.ok(m.elements.every(Number.isFinite))
  if(i===36)anchor.copy(hero.feet[0].pos)
  if(i===57)assert.ok(hero.feet[0].pos.equals(anchor))
}
console.log('hero + foot lock',count(hero.group));assert.ok(count(hero.group).faces<=30000)
const solid=hero.body.children[0].geometry.attributes.info
let strands=0
for(let i=0;i<solid.count;i++){
  if(solid.getZ(i)===1 && solid.getY(i)>solid.getY(i-1) && (i===solid.count-1 || solid.getZ(i+1)!==1 || solid.getY(i+1)<solid.getY(i)))strands++
}
console.log('strands / grains',Math.round(strands),hero.body.children[2].geometry.instanceCount)
assert.ok(strands>=5000&&strands<=7500)
// 花田來源只在採集增加時換色，離田後維持；籃子沿後腳生長。
const {PATCHES}=await import('../game/field.ts')
const colors=new Set()
b.basket=0
hero.update(b,1/60,2,sunlight)
for(const patch of PATCHES){
  b.p.set(patch.x,120,patch.z)
  b.basket+=.25
  hero.update(b,1/60,2,sunlight)
  const color=hero.shell.uniforms.basketColor.value.clone()
  colors.add(color.toArray().join(','))
  assert.ok(Math.abs(new T.Vector3().setFromMatrixScale(hero.bones[32]).z-Math.sqrt(b.basket))<1e-5)
  b.p.set(0,120,-38);hero.update(b,1/60,2,sunlight)
  assert.ok(hero.shell.uniforms.basketColor.value.equals(color))
}
assert.equal(colors.size,4)
console.log('basket growth + four flower colors OK')
const crowd=new CrowdView(),F=(n=1)=>new Float32Array(200*n)
const c={cap:200,n:200,pos:F(3),quat:F(4),wing:F(),stride:F(),waggle:F(),heat:F(),scale:F(),pollen:F(),seed:F()}
for(let i=0;i<200;i++)c.quat[i*4+3]=1
c.wing.fill(1)
const lod=[0,1,2,3].map(i=>worker(i).index.count/3)
console.log('swarm / far / mid / near',lod)
assert.ok(lod[0]>=12&&lod[0]<=24&&lod[1]>=60&&lod[1]<=90)
// 舊版 30 隻都進入中級時溢位。測試每個級別滿載，並檢查上傳範圍與翅膀。
for(const [z,level] of [[-42,0],[-15,1],[-6,2]]){
  for(let i=0;i<c.n;i++)c.pos[3*i+2]=z
  crowd.update(c,cam,2)
  const expected=level===2?[0,190,10]:level===1?[0,200,0]:[200,0,0]
  assert.deepEqual(crowd.sets.map(b=>b.obj.geometry.instanceCount),expected)
  const batch=crowd.sets[level]
  assert.deepEqual(crowd.sets.map(b=>b.wings.geometry.instanceCount),expected)
  for(const {attr} of [batch.p,batch.q,batch.action,batch.tone]){
    for(const {start,count} of attr.updateRanges)assert.ok(start+count<=attr.array.length)
  }
}
for(let i=0;i<c.n;i++)c.pos[3*i+2]=-1.59
crowd.update(c,cam,2)
assert.equal(count(crowd.group).draws,0)
c.wing.fill(0)
crowd.update(c,cam,2)
assert.equal(crowd.core.visible,true)
assert.equal(crowd.core.material.uniforms.heat.value,0)
c.heat.fill(.75)
crowd.update(c,cam,2)
assert.equal(crowd.core.material.uniforms.heat.value,.75)
c.heat.fill(0);c.wing.fill(1)
crowd.update(c,cam,2)
assert.equal(crowd.core.visible,false)
console.log('screen LOD + upload bounds + near fade + ball OK')
const swarm=new SwarmView()
const river={on:true,count:3000,path:[vec(),vec().set(1,1,1)],head:1,length:2,spread:4,gather:0,hang:vec(),pour:1,origin:vec()}
river.origin.z=-80
for(const gather of [0,.5,1]){
  river.gather=gather;swarm.update(river,2,cam)
  assert.equal(swarm.obj.geometry.instanceCount,0)
  assert.ok(swarm.frontFaces>=70 && swarm.frontFaces<=110)
  assert.ok(swarm.front.geometry.instanceCount>=700 && count(swarm.group).faces<=80000)
  console.log('rounded',gather,swarm.front.geometry.instanceCount,swarm.frontFaces,count(swarm.group))
}
river.origin.z=0
for(const gather of [0,.82,1]){
  river.gather=gather;swarm.update(river,3,cam)
  assert.equal(swarm.core.visible,gather>.42)
  console.log('swarm',gather,count(swarm.group));assert.ok(count(swarm.group).faces<=80000)
  if(!gather)assert.equal(swarm.obj.geometry.instanceCount+swarm.front.geometry.instanceCount,3000)
}
// 洞口近景與中景不能重複畫同一隻，兩批的翅膜也必須跟著換級。
river.origin.set(0,120,-38);river.hang.set(268,205,-326)
river.pour=.67;river.head=25*river.pour;river.gather=0
cam.position.set(-8,123,-53);cam.lookAt(0,120,-42);cam.updateMatrixWorld()
swarm.update(river,1.8,cam)
const ids=new Set()
assert.equal(swarm.near.geometry.instanceCount,12)
for(const [body,film] of [[swarm.near,swarm.nearFilm],[swarm.front,swarm.frontFilm]]){
  const {attributes,instanceCount}=body.geometry
  assert.equal(instanceCount,film.geometry.instanceCount)
  assert.equal(attributes.identity,film.geometry.attributes.identity)
  for(let j=0;j<instanceCount;j++)ids.add(attributes.identity.getX(j))
}
assert.equal(ids.size,swarm.front.geometry.instanceCount+12)
assert.ok(count(swarm.group).faces<=80000)
const body=swarm.front.geometry
const tail=body.attributes.position.array.findIndex((z,i)=>i%3===2&&z>.78)
assert.ok(tail>=0)
assert.equal(body.index.array.filter(i=>i===(tail-2)/3).length,8)
river.origin.copy(river.hang).add(new T.Vector3(-46,-14,0))
river.head=188;river.pour=1
swarm.update(river,4,cam)
assert.equal(swarm.front.geometry.instanceCount+swarm.obj.geometry.instanceCount,3000)
assert.equal(swarm.near.geometry.instanceCount,0)
c.n=12;c.wing.fill(1);c.heat.fill(0)
cam.position.set(0,0,0);cam.quaternion.identity()
for(let i=0;i<12;i++)c.pos[3*i+2]=-12-i
crowd.update(c,cam,4,true)
assert.deepEqual(crowd.sets.map(b=>b.obj.geometry.instanceCount),[0,0,12])
console.log('jet LOD, closed abdomen and dusk migration OK')
const colony={version:1,bees:3000,sheets:4,kind:new Uint8Array(1728),fill:new Float32Array(1728),tint:new Float32Array(1728)}
for(let i=0;i<1500;i++)colony.kind[i]=i%7+1
b.p.set(0,0,0)
const s={bee:b,crowd:c,time:2,colony,weather:{heat:1},dance:{on:true,center:vec(),length:4,angle:1,run:.5},airflow:{on:true,from:vec(),to:vec(),k:1}}
const view=makeHive(null,s),queen=new Queen(),hornet=new Hornet()
// 透光用蠟壁本身的顏色，不能讓後排六角格經由 MSAA 的缺口透出來。
const cups=view.scene.getObjectByProperty('isGroup',true).children.find(o=>o.material?.uniforms?.cells)
assert.ok(cups.material.depthWrite && !cups.material.transparent && !cups.material.alphaToCoverage)
queen.update({on:true,p:vec(),q:new T.Quaternion()},1)
hornet.update({on:true,p:vec(),q:new T.Quaternion(),mode:'dizzy',heat:1,t:1},1)
count(hornet.group)
c.n=90
for(let i=0;i<c.n;i++){
  const radius=1.15*Math.sqrt(i+1),angle=i*2.3999632
  c.pos.set([Math.cos(angle)*radius,Math.sin(angle)*radius*.8,0],3*i)
}
cam.aspect=915/412;cam.fov=52;cam.updateProjectionMatrix()
cam.position.set(0,0,7.3)
crowd.update(c,cam,2)
view.scene.add(hero.group,crowd.group,queen.group)
view.update(s,1/60,cam)
const budget=count(view.scene)
console.log('1500 cells + hero + queen + 90 crowd',budget)
assert.ok(budget.faces<=220000&&budget.draws<=50)
const g=view.scene.children[0].children[0].geometry,buf=g.attributes.cell.data
const floor=view.scene.children[0].children.find(o=>o!==cups && o.material?.uniforms?.cells).geometry
assert.equal(floor.attributes.position,g.attributes.position)
assert.equal(floor.attributes.cell,g.attributes.cell)
assert.equal(g.index.count+floor.index.count,54*3)
const common=[...new Set(g.index.array)].filter(i=>floor.index.array.includes(i))
assert.deepEqual(common.sort((a,b)=>a-b),[18,19,20,21,22,23])
for(const i of common)assert.equal(g.attributes.position.getZ(i),5)
console.log('shared six-vertex cup seam OK')
const nursery=view.scene.children[0].children[1].geometry
assert.equal(nursery.instanceCount,112)
for(let i=0;i<nursery.instanceCount;i++)assert.equal(nursery.attributes.cell.getX(i),5)
buf.clearUpdateRanges()
colony.tint[0]=.5;view.update(s,1/60,cam)
assert.equal(buf.updateRanges.length,0)
colony.version++;view.update(s,1/60,cam)
assert.equal(buf.updateRanges.length,1)
colony.kind[0]=0;colony.version++;view.update(s,1/60,cam);assert.equal(g.instanceCount,1499)
assert.equal(floor.instanceCount,g.instanceCount)
colony.kind[0]=1;colony.version++;view.update(s,1/60,cam);assert.equal(g.instanceCount,1500)
console.log('colony incremental edits OK')
const lights=view.scene.children[0].children[0].material.uniforms
s.airflow.on=false
view.update(s,1/60,cam)
assert.equal(lights.passes.value,1)
s.time=0
view.update(s,1/60,cam)
assert.equal(lights.passes.value,0)
console.log('cooling trail + replay reset OK')
for(const z of [4.7,8.6,10.4,12,15,21,28]){
  cam.position.z=z
  crowd.update(c,cam,2)
  view.update(s,1/60,cam)
  const stats=count(view.scene)
  console.log('hive distance',z,stats)
  assert.ok(stats.faces<=220000&&stats.draws<=50)
}
view.dispose();hero.dispose();crowd.dispose();queen.dispose();hornet.dispose();swarm.dispose()
