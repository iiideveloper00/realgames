/** CPU 上走真正的佈景與動物批次。只計幾何，不建立視窗、WebGL 或 GPU context。 */
import {readFileSync} from 'node:fs'
import {registerHooks} from 'node:module'
import {fileURLToPath} from 'node:url'
import ts from 'typescript'
import * as T from 'three'
import assert from 'node:assert/strict'
registerHooks({
  resolve(id,ctx,next){
    if(id.startsWith('.')&&ctx.parentURL?.endsWith('.ts')&&!id.endsWith('.ts'))id+='.ts'
    return next(id,ctx)
  },
  load(url,ctx,next){
    if(!url.endsWith('.ts'))return next(url,ctx)
    return {format:'module',shortCircuit:true,source:ts.transpileModule(readFileSync(fileURLToPath(url),'utf8'),{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ESNext}}).outputText}
  }
})
Object.assign(globalThis,{innerWidth:915,innerHeight:412,devicePixelRatio:2.625,location:{search:''}})
const {ground}=await import('../src/game/world.ts')
const {Game}=await import('../src/game/game.ts')
const {Stage}=await import('../src/render/stage.ts')
const {SPECIES}=await import('../src/animal/species.ts')
const {unpack}=await import('../src/animal/unpack.ts')
const {casters}=await import('../src/render/shared.ts')
const fake={shadowMap:{render(){}},initTexture(){},setSize(w,h){this.domElement={width:w,height:h}},properties:{get:()=>({})}}
for(const name of ['kit','meerkat']){
  const raw=readFileSync('dist/models/'+name+'.bin')
  SPECIES[name]=unpack(name,raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength))
}
const g=new Game(),tex=new T.Texture(),maps={sand:tex,soil:tex,bark:tex,clay:tex,grass:tex,scale:tex,tree:tex,bush:tex,leaf:tex}
const stage=new Stage(g,fake,tex,maps)
let peak=0,calls=0,frames=0,jumpPeak=0,jumpCalls=0
const cpu={}
for(const [name,o] of Object.entries({herd:stage.herd,grass:stage.grass,wild:stage.wild,fx:stage.fx,sky:stage.sky})){
  const update=o.update.bind(o)
  cpu[name]=0
  o.update=(...args)=>{const b=performance.now();update(...args);cpu[name]+=performance.now()-b}
}
function count(){
  stage.scene.updateMatrixWorld(true)
  const cast=casters(stage.scene)
  let n=0,c=0;const parts=[]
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
    g.tick(1/30);stage.frame++;stage.update(1/30)
    if(g.carried>=0){
      const a=stage.herd.all[g.carried].rig,b=stage.herd.all[0].rig.mouth
      assert(Math.hypot(a.pos.x-b.x,a.pos.z-b.z)<.001)
    }
    if(j%5===0)count()
  }
  const stats=stage.herd.stats()
  if(g.den)assert.equal(stats.shown,g.count)
  console.log(l,i,g.kind,stats.shown,'隻入鏡',peak,calls)
}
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
console.log('各段累計 CPU 毫秒',Object.fromEntries(Object.entries(cpu).map(([k,v])=>[k,v.toFixed(2)])))
console.log('第五關最高蹦跳',jumpPeak,'三角形',jumpCalls,'批')
assert(jumpPeak>0&&jumpPeak<=280000&&jumpCalls<=100)
console.log(frames,'次取樣，三角形估計峰值',peak,'繪製批次',calls)
assert(peak<=280000&&calls<=100)
// MessageChannel (src/render/field.ts)
process.exit(0)
