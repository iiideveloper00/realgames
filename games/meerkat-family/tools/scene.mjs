/** CPU 上走真正的佈景與動物批次。只計幾何，不建立視窗、WebGL 或 GPU context。 */
import {readFileSync} from 'node:fs'
import {registerHooks} from 'node:module'
import {fileURLToPath} from 'node:url'
import ts from 'typescript'
import * as T from 'three'
import assert from 'node:assert/strict'
const compact=process.argv.includes('--shaders')?
  (await import('../vite.config.ts')).default.plugins.find(p=>p.name==='compact-shaders').transform:null
registerHooks({
  resolve(id,ctx,next){
    if(id.startsWith('.')&&ctx.parentURL?.endsWith('.ts')&&!id.endsWith('.ts'))id+='.ts'
    return next(id,ctx)
  },
  load(url,ctx,next){
    if(!url.endsWith('.ts'))return next(url,ctx)
    const source=readFileSync(fileURLToPath(url),'utf8')
    return {format:'module',shortCircuit:true,source:ts.transpileModule(compact?.(source,url)??source,{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ESNext}}).outputText}
  }
})
Object.assign(globalThis,{innerWidth:915,innerHeight:412,devicePixelRatio:2.625,location:{search:''}})
const {dimensions,Pressure,Timer,Post}=await import('../src/render/post.ts')
const {fitScan}=await import('../src/render/scan.ts')
assert.deepEqual(['high','mid','low'].map(q=>dimensions(q,915,412,2.625)),[
  {width:1830,height:824,canvas:2},{width:1418,height:639,canvas:2},{width:1007,height:453,canvas:1.5}])
let begins=0,busy=true
const probe=new Timer({getExtension:()=>({}),getParameter:()=>false,getQuery:()=>busy,createQuery:()=>({}),beginQuery(){begins++},endQuery(){}})
probe.begin(1000,16);assert.equal(begins,0)
busy=false;globalThis.window={__gpuProbe:{}}
probe.begin(1300,16);assert.equal(begins,0)
delete globalThis.window
probe.begin(1600,16);probe.end();assert.equal(begins,1)
const {gateCards,fitUpload,upload}=await import('../src/render/ktx.ts')
{
  globalThis.requestAnimationFrame=f=>setImmediate(f)
  let calls=0,errors=[1282,0,0]
  const gl={NO_ERROR:0,getError:()=>errors.shift()??0}
  const r={getContext:()=>gl,initTexture(){calls++}}
  const sand=new T.CompressedTexture([{width:4,height:4,data:new Uint8Array(16)}],4,4)
  const warn=console.warn,prior=[]
  try{console.warn=(...args)=>prior.push(args);await upload(r,sand)}finally{console.warn=warn}
  assert.deepEqual(prior,[['GL before texture upload',1282]])
  assert.equal(calls,1)
  errors=[0,1281,0,0]
  await upload(r,sand)
  assert.equal(calls,3)
  errors=[0,1281,0,1281]
  await assert.rejects(upload(r,sand),/texture upload 1281/)
  assert.equal(calls,5)
  console.log('舊 GL 錯誤隔離、重新上傳與持續失敗保護通過')
}
const hidden=new T.Mesh(new T.PlaneGeometry(),new T.MeshLambertMaterial({map:new T.Texture()}))
hidden.material.map.userData.pending=true
gateCards(hidden);assert(!hidden.material.visible)
const huge={image:{},mipmaps:[1024,512,256].map(w=>({width:w,height:w,data:new Uint8Array(w*w)}))}
assert.equal(fitUpload(huge),327680);assert.equal(huge.image.width,512)
console.log('未就緒卡片隱藏、貼圖預算、探針互斥通過')
const pressure=new Pressure()
for(let i=0;i<30;i++)assert(!pressure.sample(100*i,19,16.67))
assert(!pressure.sample(3000,2,16.67))
for(let i=31;i<=60;i++)assert(!pressure.sample(100*i,19,16.67))
assert(pressure.sample(6100,19,16.67))
assert(!pressure.sample(6200,19,16.67))
assert(!pressure.sample(15000,19,16.67))
console.log('三級解析度、GPU 連續超時與中斷重算通過')
const sample=new T.BoxGeometry(2,1,3)
const data={positions:[...sample.attributes.position.array],normals:[...sample.attributes.normal.array],uv:[...sample.attributes.uv.array],indices:[...sample.index.array]}
const fitted=fitScan('twig',data,new T.BoxGeometry(4,2,1))
fitted.computeBoundingBox()
assert.deepEqual(fitted.boundingBox.getSize(new T.Vector3()).toArray(),[4,2,1])
assert.throws(()=>fitScan('twig',{...data,indices:[0,2,999]},sample))
assert.throws(()=>fitScan('twig',{...data,indices:Array(120).fill(1)},sample))
console.log('掃描模型尺寸、索引與面數保護通過')
const {ground}=await import('../src/game/world.ts')
const {Game}=await import('../src/game/game.ts')
const {Stage}=await import('../src/render/stage.ts')
const {SPECIES}=await import('../src/animal/species.ts')
const {unpack}=await import('../src/animal/unpack.ts')
const {casters}=await import('../src/render/shared.ts')
const fake={info:{},getContext:()=>({getExtension:()=>null,getInternalformatParameter:()=>[]}),setPixelRatio(){},shadowMap:{render(){}},initTexture(){},setSize(w,h){this.domElement={width:w,height:h}},properties:{get:()=>({})}}
{
  // Exercise the real allocation, viewport and resolve decisions with CPU stubs.
  const gl={R11F_G11F_B10F:1,RGBA16F:2,DEPTH_COMPONENT24:3,
    getExtension:name=>name==='EXT_color_buffer_float'?{}:null,
    getInternalformatParameter:()=>[4,2]}
  const r={...fake,info:{reset(){}},getContext:()=>gl,setRenderTarget(){},render(){}}
  const post=new Post(r)
  post.resize(915,412)
  const {rt,resolution}=post
  assert.equal(rt.samples,4);assert.equal(rt.texture.type,T.UnsignedInt101111Type);assert.equal(rt.texture.format,T.RGBFormat)
  assert.equal(post.a.texture.type,T.HalfFloatType)
  let t=0
  resolution.tick(0,.016)
  function run(hz,seconds){
    for(let i=0;i<hz*seconds;i++){
      t+=1000/hz
      if(resolution.tick(t,1/hz))post.viewport()
    }
  }
  run(50,2);run(60,2);run(50,2)
  assert.equal(resolution.scale,1)
  run(50,2);assert.equal(resolution.scale,.95)
  run(50,18);assert.equal(resolution.scale,.75)
  assert.deepEqual(rt.viewport.toArray(),[0,0,1373,618])
  assert(rt.scissorTest&&rt.scissor.equals(rt.viewport))
  run(60,4);assert.equal(resolution.scale,.75)
  run(60,25);assert.equal(resolution.scale,1)
  assert.equal(post.rt,rt);assert.equal(rt.samples,4);assert(!rt.scissorTest)
  assert.deepEqual(rt.viewport.toArray(),[0,0,1830,824])
  const events=[],motes=new T.Mesh(),scene=new T.Scene(),cam=new T.PerspectiveCamera()
  Object.assign(gl,{DRAW_FRAMEBUFFER:1,COLOR_ATTACHMENT0:'color',DEPTH_ATTACHMENT:'depth',
    invalidateFramebuffer(target,attachments){assert.equal(target,1);events.push(attachments.join('+'))}})
  let target
  r.setRenderTarget=t=>{target=t}
  r.render=s=>{
    if(s!==scene){assert(!target?.samples);return}
    assert.equal(target,rt)
    if(target.resolveDepthBuffer)assert.equal(motes.renderOrder,0)
    motes.onAfterRender()
    events.push(rt.resolveDepthBuffer?'resolve both':'resolve color')
  }
  post.render(scene,cam,3,0,motes)
  assert.deepEqual(events.splice(0),['resolve color'])
  r.properties={get:()=>({__webglMultisampledFramebuffer:{}})}
  post.render(scene,cam,3,0,motes)
  assert.deepEqual(events.splice(0),['depth','resolve color','color'])
  assert.equal(motes.renderOrder,0)
  post.render(scene,cam,3,.14,motes)
  assert.deepEqual(events,['resolve both','color+depth'])
  gl.getInternalformatParameter=(_,fmt)=>fmt===1?[2]:[4,2]
  const fallback=new Post(r);fallback.resize(915,412)
  assert.equal(fallback.rt.texture.type,T.HalfFloatType);assert.equal(fallback.rt.samples,4)
  console.log('連續低幀降至 0.75、穩定回升、沿用 4× 畫布、HDR 回退與深度合併通過')
}
for(const name of ['kit','meerkat']){
  const raw=readFileSync('dist/models/'+name+'.bin')
  SPECIES[name]=unpack(name,raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength))
  for(const {jw} of SPECIES[name].lods)for(let i=0;i<jw.length;i+=4){
    for(let j=1;j<4;j++)assert(jw[i+j-1]||!jw[i+j],'nonzero influence after zero weight')
  }
}
const g=new Game(),tex=new T.Texture(),maps={eagle:tex,sand:tex,soil:tex,bark:tex,clay:tex,grass:tex,scale:tex,tree:tex,bush:tex,leaf:tex}
const {U}=await import('../src/render/shared.ts')
U.uND.value=U.uNoise.value=tex
Object.assign(maps,{groundN:tex,scale_n:tex,bark_n:tex,soil_n:tex})
const stage=new Stage(g,fake,tex,maps)
{
  const {land}=stage,t=land.wear
  land.tread(-2,8)
  const v=t.version
  land.tread(-2,8);land.tread(120,8)
  assert.equal(t.version,v)
  land.tread(2,8)
  assert.equal(t.updateRanges.length,2)
  assert.deepEqual(land.trackBounds.toArray(),[156.5,171.5,164.5,173.5])
  for(const {start,count} of t.updateRanges){
    assert.equal(count,4);assert.equal(t.image.data[start],255)
  }
  t.clearUpdateRanges()
  console.log('踩平沙紋只更新新落腳處，重踏與越界不重傳')
}
if(process.argv.includes('--shaders')){
  const {checkShaders}=await import('./shaders.mjs')
  checkShaders(stage,g,'preview')
  const {checkScans}=await import('./scans.mjs')
  await checkScans(stage,g)
  checkShaders(stage,g,'scanned')
  process.exit(0)
}
let reportScans
if(process.argv.includes('--scans')){
  const {checkScans}=await import('./scans.mjs')
  reportScans=await checkScans(stage,g)
}
// Build the patched strings with real Three chunks, without compiling on a GPU.
const seen=new Set()
stage.scene.traverse(o=>{
  const mat=o.material
  if(!mat||seen.has(mat)||!(mat.isMeshLambertMaterial||mat.isMeshBasicMaterial))return
  seen.add(mat)
  const tpl=mat.isMeshBasicMaterial?T.ShaderLib.basic:T.ShaderLib.lambert
  const shader={vertexShader:tpl.vertexShader,fragmentShader:tpl.fragmentShader,uniforms:{}}
  mat.onBeforeCompile(shader,fake)
  for(const [key,uniform] of Object.entries(shader.uniforms)){
    assert(!uniform.value?.value?.isTexture,'nested texture uniform '+key)
  }
  assert(!shader.vertexShader.includes('#C')&&!shader.fragmentShader.includes('#C'))
})
console.log(seen.size,'份材質替換與貼圖插槽通過')
let peak=0,calls=0,frames=0,jumpPeak=0,jumpCalls=0
const cpu={}
for(const [name,o] of Object.entries({herd:stage.herd,grass:stage.grass,wild:stage.wild,fx:stage.fx,sky:stage.sky})){
  const update=o.update.bind(o)
  cpu[name]=0
  o.update=(...args)=>{const b=performance.now();update(...args);cpu[name]+=performance.now()-b}
}
// Account for dynamic attributes and skeletons on the CPU. Driver traffic and
// uniforms still need the production trace. Clear ranges as a real draw would.
const versions=new Map()
let uploadPeak=0,peakAt=''
function traffic(){
  let bytes=g.count*63*8
  const wear=stage.land.wear
  for(const range of wear.updateRanges)bytes+=range.count
  wear.clearUpdateRanges()
  function check(a){
    if(a.isInterleavedBufferAttribute)a=a.data
    if(!a.version||versions.get(a)===a.version)return
    versions.set(a,a.version)
    bytes+=a.updateRanges.length?a.updateRanges.reduce((n,r)=>n+r.count*a.array.BYTES_PER_ELEMENT,0):a.array.byteLength
    a.clearUpdateRanges()
  }
  stage.scene.traverse(o=>{
    if(!o.isMesh)return
    if(o.instanceMatrix&&o.instanceMatrix.version)check(o.instanceMatrix)
    for(const a of Object.values(o.geometry.attributes))if(a.isInstancedBufferAttribute||a.isInterleavedBufferAttribute)check(a)
  })
  stage.scene.traverseVisible(o=>{if(o.isSkinnedMesh){o.skeleton.update();bytes+=o.skeleton.boneTexture.image.data.byteLength}})
  if(process.env.DETAIL&&bytes>18500)console.log('upload',g.level,g.kind,bytes,stage.grass.near.count)
  if(bytes>uploadPeak){uploadPeak=bytes;peakAt=g.level+' '+g.kind}
}
function count(){
  stage.scene.updateMatrixWorld(true)
  const cast=casters(stage.scene)
  let n=3,c=3;const parts=[]
  for(const shadow of [false,true]){
    cast.visible=shadow
    stage.scene.traverseVisible(o=>{
      if(!o.isMesh||shadow&&!o.castShadow||!shadow&&o.parent===cast)return
      if(!shadow&&o.frustumCulled&&!stage.fr.intersectsObject(o))return
      const geo=o.geometry
      const instances=o.isInstancedMesh?o.count:geo.isInstancedBufferGeometry?geo.instanceCount:1
      if(o.isInstancedMesh)assert(instances<=o.instanceMatrix.count)
      if(!instances)return
      n+=(geo.index?.count||geo.attributes.position.count)*instances/3
      if(process.env.DETAIL)parts.push([o.material.customProgramCacheKey().slice(0,14),shadow?'shadow':'color',Math.round((geo.index?.count||geo.attributes.position.count)*instances/3),instances])
      c++
    })
    cast.visible=false
  }
  if(process.env.DETAIL&&n>peak)console.log(n,parts.filter(p=>p[2]>5000))
  if(g.kind==='highest'&&g.hero.lift>1.2){
    jumpPeak=Math.max(jumpPeak,n);jumpCalls=Math.max(jumpCalls,c)
  }
  peak=Math.max(peak,n);calls=Math.max(calls,c);frames++
}
for(const [l,i] of [[0,0],[1,0],[1,1],[1,11],[1,16],[1,17],[1,19],[2,0],[2,1],[2,3],[2,7],[2,12],[2,13],[2,15],[2,16],[3,2],[3,19],[3,20],[4,1],[4,27],[4,29],[5,1],[5,3],[5,24],[5,27],[5,29],[5,30]]){
  if(l)g.play(l,i)
  for(let j=0;j<36;j++){
    if(g.den&&j===2){g.press();g.press();g.press()}
    g.tick(1/30);stage.frame++;stage.update(1/30);traffic()
    if(g.carried>=0){
      const a=stage.herd.all[g.carried].rig,b=stage.herd.all[0].rig.mouth
      assert(Math.hypot(a.pos.x-b.x,a.pos.z-b.z)<.001)
    }
    if(j%5===0)count()
  }
  const stats=stage.herd.stats()
  for(const m of stage.herd.all)if(m.shown&&m.dist>=6*m.scale)assert.equal(m.n,1)
  if(l===1&&i===0)assert(stage.herd.all[0].n>=4)
  if(g.kind==='imitate')assert.equal(stage.herd.all[0].n,2)
  if(!g.den){
    const tiles=stage.land.tiles.filter(o=>o.visible).sort((a,b)=>a.renderOrder-b.renderOrder)
    let near=0
    for(const tile of tiles){
      const d=tile.geometry.boundingBox.distanceToPoint(stage.view.cam.position)
      assert(d>=near&&tile.renderOrder>0&&tile.renderOrder<stage.sky.mesh.renderOrder)
      near=d
    }
    assert(tiles.length>0)
  }
  if(g.den)assert.equal(stats.shown,g.count)
  console.log(l,i,g.kind,stats.shown,'隻入鏡',peak,calls)
}
// Match the standing views in the phone script. Project the actual supporting
// joint rather than assuming that seeing the animal's center is enough.
for(const step of [3,7,12]){
  g.play(2,step);g.intro=0
  if(g.snake){g.yaw+=g.delta;g.hero.yaw=g.yaw;g.guide()}
  for(let i=0;i<330;i++)g.tick(1/60)
  stage.update(1/60)
  const rig=stage.herd.all[0].rig
  for(const joint of ['head','toeL','toeR','tail4']){
    const p=rig.P[rig.sp.bi[joint]].clone().multiplyScalar(rig.scale).applyQuaternion(rig.bodyQ).add(rig.org).project(stage.view.cam)
    assert(Math.abs(p.x)<1&&Math.abs(p.y)<1&&p.z<1,[step,joint,p.x,p.y].join(' '))
  }
}
console.log('第二關三個站哨鏡頭的頭、後腳、支撐尾節入鏡')
for(const [step,seconds] of [[1,7],[24,1],[29,11]]){
  g.play(5,step);g.intro=0
  for(let i=0;i<seconds*60;i++)g.tick(1/60)
  for(const [w,h] of [[640,300],[915,412],[812,375]]){
    stage.view.resize(w,h);stage.view.update(g)
    let n=0
    for(const a of g.actors){
      if(a.sink>1)continue
      const pos=new T.Vector3(a.x,ground(a.x,a.z)+a.lift+.6,a.z).project(stage.view.cam)
      assert(Math.abs(pos.x)<.98&&Math.abs(pos.y)<.98&&pos.z<1,[g.kind,w,n,pos.x,pos.y].join(' '))
      n++
    }
    assert.equal(n,step===29?18:14)
  }
  console.log(g.kind,'三尺寸全員中心入鏡')
}
// The near flank must not loom into the lens. Check extremities throughout
// the arc and the actual cobra head relative to the landing point.
g.play(5,24);g.intro=0
assert.equal(g.kind,'highest')
for(let i=1;i<=156;i++){
  g.tick(1/60);stage.update(1/60)
  if(i%6)continue
  for(const [w,h] of [[640,300],[915,412],[812,375]]){
    stage.view.resize(w,h);stage.view.update(g)
    const cam=stage.view.cam,depth=[]
    for(const m of stage.herd.all){
      if(!m.visible)continue
      const r=m.rig
      depth.push(-r.pos.clone().applyMatrix4(cam.matrixWorldInverse).z)
      for(const joint of ['head','toeL','toeR','tail4']){
        const q=r.P[r.sp.bi[joint]].clone().multiplyScalar(r.scale).applyQuaternion(r.bodyQ).add(r.org).project(cam)
        assert(Math.max(Math.abs(q.x),Math.abs(q.y))<.97&&q.z<1,[i,w,joint,q.x,q.y].join(' '))
      }
    }
    assert.equal(depth.length,14)
    assert(Math.max(...depth)<1.8*Math.min(...depth))
    if(i>=114){
      const a=g.hero,foot=new T.Vector3(a.x,ground(a.x,a.z),a.z).project(cam)
      const head=stage.wild.snake.head.clone().project(cam)
      assert(stage.wild.snake.mesh.visible&&Math.abs(head.x)<.9&&head.y<.9&&head.y-foot.y>.4)
    }
  }
}
console.log('最高跳三尺寸全程頭腳尾入鏡，落點與蛇頭分開')
console.log('動態屬性與骨架上傳估計峰值',uploadPeak,'bytes',peakAt)
assert(uploadPeak<=20000,'動態資料上傳過量 '+peakAt)
console.log('各段累計 CPU 毫秒',Object.fromEntries(Object.entries(cpu).map(([k,v])=>[k,v.toFixed(2)])))
console.log('第五關最高蹦跳',jumpPeak,'三角形',jumpCalls,'批')
assert(jumpPeak>0&&jumpPeak<=280000&&jumpCalls<=100)
console.log(frames,'次取樣，三角形估計峰值',peak,'繪製批次',calls)
assert(peak<=280000&&calls<=100)
// MessageChannel (src/render/field.ts)
await reportScans?.()
process.exit(0)
