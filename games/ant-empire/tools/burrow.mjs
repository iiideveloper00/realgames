// node tools/burrow.mjs — 使用真模型、貼圖插槽和 Three 相機，不建立 WebGL 或視窗。
import assert from 'node:assert/strict'
import {readFileSync,unlinkSync} from 'node:fs'
import {rolldown} from 'rolldown'
import {pathToFileURL} from 'node:url'
const file='artifacts/tmp/burrow-'+process.pid+'.mjs'
const root=process.cwd().replaceAll('\\','/')
const build=await rolldown({input:'check',platform:'node',plugins:[{name:'check',
  resolveId:id=>id==='check'?id:null,
  load:id=>id==='check'?`
    export {ShaderLib,Vector3,Scene} from 'three'
    export {makeMaterials,TEX,M} from '${root}/src/world/materials.ts'
    export {BurrowScene} from '${root}/src/game/burrowScene.ts'
    export {Flood} from '${root}/src/game/flood.ts'
  `:null}]})
await build.write({file,codeSplitting:false})
process.on('exit',()=>unlinkSync(file))
const {ShaderLib,Vector3,Scene,makeMaterials,TEX,M,BurrowScene,Flood}=await import(pathToFileURL(file))
globalThis.fetch=async path=>({ok:true,blob:()=>({path,bytes:readFileSync('public/'+path)})})
globalThis.createImageBitmap=async pic=>pic
makeMaterials()
const prepared=new Set()
const engine={scene:new Scene(),post:{render(){}},r:{},adopt:async o=>o.traverse(m=>prepared.add(m))}
const sim=new Flood(true,false,2,1), view=new BurrowScene(engine,sim)
await view.prepare()
const field=view.field, wall=view.group.children.find(m=>m.geometry.attributes.position.count>19000)
function shader(mat) {
  const src={...ShaderLib.standard,uniforms:{}}
  mat.onBeforeCompile(src)
  return src
}
const earth=shader(wall.material),rock=shader(M.rock)
for(const [key,t] of Object.entries({
  soil:earth.uniforms.soil.value,soil_n:earth.uniforms.soilN.value,
  rock:rock.uniforms.tA.value,rock_n:rock.uniforms.tN.value,
  bark:M.bark.map,bark_n:M.bark.normalMap,blade:M.blade.map,
  moss:rock.uniforms.tMoss.value,pano:view.water.spray.material.uniforms.tP.value
})) {
  assert.equal(t,TEX[key])
  assert.equal(t.image.path,'./tex/s/'+key+'.webp')
  assert.equal(t.image.bytes.toString('ascii',8,12),'WEBP')
  assert.equal(t.colorSpace,key.endsWith('_n')?'':'srgb')
  if(key!=='pano'&&key!=='blade') assert.equal(readFileSync('public/tex/'+key+'.ktx2').toString('ascii',1,7),'KTX 20')
}
assert.equal(earth.uniforms.cut.value,field.map)
assert.equal(view.stones.material.normalMap,TEX.rock_n)
assert.equal(view.stones.material.map,TEX.rock)
assert.equal(view.timbers.material,M.bark)
assert.match(shader(view.larvae.material).vertexShader,/cos\(z\*17\./)
assert.match(shader(view.ants.sets[1].mesh.material).vertexShader,/partM\(\)/)
assert.ok(earth.fragmentShader.includes('*uv/22.'))
assert.match(earth.fragmentShader,/dampSoil/)
assert.match(earth.fragmentShader,/soilN,uv\*2\.7/)
assert.match(rock.fragmentShader,/float S=34\./)
assert.match(view.water.front.material.fragmentShader,/skyCol\(R\)/)
assert.equal(view.water.front.material.uniforms.stream.value,view.water.mask)
console.log('PASS 土、木、岩、草、天空插槽及色彩空間，剖面 UV 22 和 22/2.7，岩石 34')

const p=wall.geometry.attributes.position, index=wall.geometry.index.array
assert.equal(index.length,208*92*6)
for(let i=0;i<index.length;i+=3) {
  const a=index[i],b=index[i+1],c=index[i+2]
  const nz=(p.getX(b)-p.getX(a))*(p.getY(c)-p.getY(a))-(p.getY(b)-p.getY(a))*(p.getX(c)-p.getX(a))
  assert.ok(nz>0)
}
const point=new Vector3()
// 在筆畫中央橫越斜坡，半格取樣要有漸變，洞底兩側的法線都應朝洞內。
sim.cut([10,12],[30,22])
field.carve(sim.open)
assert.ok(field.at(20,17)>.99)
for(const sign of [-1,1]) {
  const edge=Array.from({length:9},(_,i)=>field.at(20,17+sign*i*.5))
  assert.ok(edge.every((v,i)=>!i||v<=edge[i-1]) && edge.at(-1)<.05)
  assert.ok(edge.filter(v=>v>0&&v<1).length>=2)
}
assert.match(earth.vertexShader,/hole\(p\+a.yx\)-hole\(p-a.yx\)/)
assert.match(earth.vertexShader,/vec2\(2\.,-2\.\)/)
console.log('PASS 斜挖有連續坡面，兩側梯度相反，格子 Y 對應世界 -Y')
let peak=0, calls=0, samples=0
for(let i=0;i<5;i++) {
  sim.build(i)
  sim.stroke(sim.guide); sim.stroke(sim.guide)
  assert.ok(sim.route.length)
  for(const [width,height,l,r] of [[522,320,48,18],[522,320,18,48],[915,412,18,18],[844,390,52,52]]) {
    const sx=(width-l-r)/80,sy=(height-68-16)/36
    for(const f of [0,1,2.8,3.2,4.5,5.4,6.3,8]) {
      sim.flood=f; sim.march=f?sim.end:.23
      view.render(samples++*.016,0,[],l,68,sx,sy,width,height)
      const {cam}=view
      cam.updateMatrixWorld()
      for(const [x,y] of [sim.home,sim.start,...sim.springs.map(a=>a.from)]) {
        point.set(x,-y,-3.6).project(cam)
        if(!f) {
          assert.ok(Math.abs((point.x+1)*width/2-(l+x*sx))<.001)
          assert.ok(Math.abs((1-point.y)*height/2-(68+y*sy))<.001)
        }
        assert.ok(field.at(x,y)>.97)
      }
      for(const x of [-1,1]) for(const y of [-1,1]) {
        point.set(x,y,0).unproject(cam)
        assert.ok(point.x>=-12&&point.x<=92&&point.y>=-120&&point.y<=48)
      }
      if(f>=6.3) for(const x of [-7,7]) for(const y of [-4,4]) {
        point.set(sim.home[0]+x,-sim.home[1]+y,-3.6).project(cam)
        assert.ok(Math.abs(point.x)<1&&Math.abs(point.y)<1)
      }
      let tris=0,n=0
      view.scene.traverseVisible(m=>{
        if(!m.isMesh) return
        assert.ok(prepared.has(m))
        const g=m.geometry, count=m.count??g.instanceCount??1
        tris+=count*(g.index?.count??g.attributes.position.count)/3
        n++
      })
      peak=Math.max(peak,tris); calls=Math.max(calls,n)
    }
  }
}
assert.ok(view.roots.count>0&&peak<=280000&&calls<105)
assert.ok(view.ants.sets[1].mesh.geometry.index.count>300)
assert.ok(view.ants.sets[2].mesh.geometry.index.count>300)
assert.ok(view.ants.sets[1].data.every(Number.isFinite))
assert.equal(view.larvae.count,6)
assert.equal(view.bodies[6].gasterS,2.05)
const workers=view.bodies.slice(0,6)
assert.ok(workers.some(a=>a.f.x<-.3) && workers.some(a=>a.f.x>.3))
const last=workers.map(a=>a.f.clone())
view.render(samples*.016+.05,0,[],18,68,879/80,328/36,915,412)
assert.ok(workers.every((a,i)=>a.feel>1 && a.f.distanceTo(last[i])>0))
assert.ok(view.field.at(0,36)===0)
let released=0
for(const obj of [field.map,view.water.mask,wall.geometry,wall.material,view.ants.sets[1].tex]) obj.addEventListener('dispose',()=>released++)
view.dispose(); assert.equal(released,5)
console.log('PASS',index.length/3,'面朝外，',samples,'組投影與邊界，模型、預熱清單、釋放。場景最高',calls,'次繪製、',peak,'三角形（CPU 推算，未含後製）')

const textures={...TEX}, shared=new Set(Object.values(M)), baseline=engine.scene.children.length
for(let i=0;i<5;i++) {
  prepared.clear()
  const scene=new BurrowScene(engine,new Flood(i%2===0,false,i,1))
  await scene.prepare()
  scene.render(1,0,[],18,68,879/80,328/36,915,412)
  const local=new Set([scene.field.map,scene.water.mask,...[...scene.ants.sets,scene.ants.ghosts].map(b=>b.tex)])
  scene.scene.traverse(m=>{
    if(!m.isMesh) return
    local.add(m.geometry)
    if(!shared.has(m.material)) local.add(m.material)
    if(m.customDepthMaterial) local.add(m.customDepthMaterial)
    if(m.isInstancedMesh) local.add(m)
  })
  for(const item of local) item.addEventListener('dispose',()=>local.delete(item))
  scene.dispose()
  assert.equal(local.size,0)
  assert.equal(scene.scene.children.length,0)
  assert.equal(engine.scene.children.length,baseline)
  assert.deepEqual(Object.keys(TEX),Object.keys(textures))
  for(const [key,t] of Object.entries(textures)) assert.equal(TEX[key],t)
}
console.log('PASS 連續進出五次，場景清空，專用物件與貼圖全數釋放，共用貼圖未更換')
