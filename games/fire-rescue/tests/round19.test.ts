import test from 'node:test'
import assert from 'node:assert/strict'
import { Raycaster, Vector2, Vector3, Mesh, ShaderMaterial } from 'three'
import { BoomSim } from '../src/sim/boom.ts'
const {mk}=await import('../tools/sim.mjs' as string)
const {BoomView}=await import('../src/render/boom.ts')
const {Particles,Flames,K}=await import('../src/render/fx.ts')
const {tex,mat}=await import('../src/render/mats.ts')

function scene(night:boolean){
  const {pl,TIERS}=mk(), pt=new Particles(pl), fl=new Flames(pl), sim=new BoomSim(night)
  const game=new BoomView(sim,pl,TIERS[0],{pt,fl})
  for(const _ of game.build());
  const facade=game.scene.getObjectByName('facadeW') as Mesh
  return {game,sim,pt,fl,facade}
}
test('兩關旁樓用原街景亮窗，四面朝外、每 12.8 公尺一張，頂樓有承接樓板',()=>{
  for(const night of [false,true]){
    const {game,facade,sim}=scene(night)
    assert.equal(facade.material,mat('facadeW'))
    assert.equal(mat('facadeW').map,tex('facade.webp'))
    assert.equal(mat('facadeW').emissiveMap,tex('facade_e.webp'))
    for(const k of ['facade_tile','concrete','asphalt']){
      const face=(facade.parent!.getObjectByName(k) as Mesh).material as ReturnType<typeof mat>
      if(k==='facade_tile'){
        // 分層雨痕只套在事故樓，原始磚紋、法線和粗糙度仍共用。
        assert.equal(face.customProgramCacheKey(),'frweathered')
        assert.equal(face.map,mat(k).map)
        assert.equal(face.normalMap,mat(k).normalMap)
        assert.equal(face.roughnessMap,mat(k).roughnessMap)
      }else assert.equal(face,mat(k))
      assert.equal(mat(k).map,tex(k+'.webp'))
      assert.equal(mat(k).normalMap,tex(k+'_n.webp',false))
    }
    const {position:p,normal:n,uv}=facade.geometry.attributes
    const at=(i:number)=>new Vector3().fromBufferAttribute(p,i)
    assert.ok(p.count>=6*16)
    for(let i=0;i<p.count;i+=4){
      const a=at(i), u=at(i+1).sub(a), v=at(i+3).sub(a)
      assert.ok(Math.abs(u.length()/(uv.getX(i+1)-uv.getX(i))-12.8)<.001)
      assert.ok(Math.abs(v.length()/(uv.getY(i+3)-uv.getY(i))-12.8)<.001)
      const normal=new Vector3().fromBufferAttribute(n,i)
      assert.ok(u.cross(v).normalize().dot(normal)>.999)
      const base=i-i%16, center=at(base).lerp(at(base+6),.5)
      assert.ok(a.sub(center).dot(normal)>0)
    }
    game.scene.updateMatrixWorld(true)
    const top=night?24.85:9.85
    for(let x=-7;x<=7;x++)for(let z=-7;z<0;z++){
      const ray=new Raycaster(new Vector3(x,top+4,z),new Vector3(0,-1,0),0,6.7)
      assert.ok(ray.intersectObject(facade.parent!).length,'屋頂下方不可穿空')
    }
    const bounds=[facade.parent!.getObjectByName('asphalt')!,game.scene.getObjectByName('skyline')!]
    for(const [x,y,reach] of [[-6,0,0],[6,0,4.8],[-6,top,4.8],[6,top,0]]){
      Object.assign(sim.s,{x,y:Math.min(y,night?25:8),reach})
      game.frame(.2,1)
      const ray=new Raycaster()
      ray.far=game.cam.far
      for(let i=-8;i<=8;i++)for(let j=-6;j<=6;j++){
        ray.setFromCamera(new Vector2(i/8,j/6),game.cam)
        if(ray.ray.direction.y<0)assert.ok(ray.intersectObjects(bounds,false).length,'地面邊界不可露出')
      }
    }
    game.dispose()
    assert.equal(game.scene.children.length,0)
  }
})

test('高樓近窗水柱避開梯籃，水花與白汽分開，放手後只留短暫白汽',()=>{
  const {game,sim,pt}=scene(true)
  for(const n of [0,2,4])for(const reach of [1.6,4.8]){
    const [x,y]=sim.list[n]
    Object.assign(sim.s,{n,x,y,reach,t:75,heat:.88})
    sim.spray=true;sim.step(1/30);game.frame(.2,1)
    game.scene.updateMatrixWorld(true)
    let visible=0, drops=0, steam=0
    for(let i=0;i<pt.n*4;i+=4){
      if(pt.q[i+3]===K.dot)drops++
      if(pt.q[i+3]===K.puff && pt.c[i+2]>40)steam++
      if(pt.q[i+3]!==K.streak)continue
      const v=new Vector3().fromArray(pt.p,i).sub(game.cam.position), distance=v.length()
      const ray=new Raycaster(game.cam.position,v.normalize(),0,distance)
      if(!ray.intersectObject(game.scene).length && pt.p[i+3]>.34)visible++
    }
    assert.ok(visible>=5 && drops>=8 && steam>=8)
  }
  const white=()=>pt.c.subarray(0,pt.n*4).some((v,i)=>i%4===2 && v>40)
  sim.clear();game.frame(.1,1.1);assert.ok(white())
  game.frame(.7,1.8);assert.ok(!white())
  game.dispose()
})

test('高樓按住才出水，水線正面可見、連到火點，坍塌時有煙塵、火星和阻尼擺動',()=>{
  const {game,sim,pt,fl}=scene(true)
  const ids=(k:number)=>Array.from({length:pt.n},(_,i)=>4*i).filter(i=>pt.q[i+3]===k)
  const frame=(t:number)=>game.frame(1/30,t)
  Object.assign(sim.s,{n:2,x:-5.1,y:15.6,reach:1.6,t:75,heat:.88})
  frame(0)
  assert.equal(ids(K.streak).length,0)
  // 右側下層各窗每柱仍用 8 片。高處保留黑煙，整柱四邊形總面積不超過之前。
  const column=ids(K.puff).filter(i=>pt.p[i]>4).slice(0,8)
  assert.equal(column.length,8)
  assert.ok(column.some(i=>pt.p[i+1]>7 && pt.c[i]<.15 && pt.c[i+3]>.7))
  assert.ok(column.reduce((area,i)=>area+pt.p[i+3]**2,0)<80)
  assert.ok(new Set(fl.extra.filter(f=>f.x>4).map(f=>Math.floor(f.y/3))).size>=4)
  sim.spray=true;sim.step(1/30);frame(1)
  const water=ids(K.streak), at=(i:number)=>new Vector3().fromArray(pt.p,i)
  assert.ok(water.length>1 && ids(K.dot).length && ids(K.puff).some(i=>pt.c[i+2]>10))
  const start=at(water[0]).sub(new Vector3().fromArray(pt.q,water[0])), end=at(water.at(-1)!)
  assert.ok(start.distanceTo(new Vector3(-4.3,16.98,3.97))<.001)
  assert.ok(Math.abs(end.x-fl.extra[0].x)<.001 && Math.abs(end.z-fl.extra[0].z)<.05)
  assert.match((pt.mesh.material as ShaderMaterial).vertexShader,/cross\(v,d\)/)
  const screen=(p:Vector3)=>p.clone().project(game.cam)
  assert.ok(Math.abs(screen(start).x-screen(end).x)>.07)
  for(const i of water){
    const v=game.cam.position.clone().sub(at(i)), d=new Vector3().fromArray(pt.q,i)
    assert.ok(v.clone().cross(d).cross(d.negate()).dot(v)>0)
    assert.ok(screen(at(i)).toArray().every(n=>Math.abs(n)<1))
  }
  sim.clear();frame(2);assert.equal(ids(K.streak).length,0)
  Object.assign(sim.s,{n:4,x:-1.7,y:24.6,reach:3.95,t:141,heat:0,aboard:true})
  const rider=game.persons.get(4)!.g
  for(const fall of [.12,.78,1.2,3,5]){
    sim.s.collapse=fall;frame(3+fall)
    if(fall===.12)assert.ok(Math.abs(rider.position.x-sim.s.x)>.1)
    if(fall===.78){
      assert.ok(ids(K.streak).some(i=>pt.q[i+1]>0 && at(i).y>26))
      assert.ok(ids(K.puff).some(i=>at(i).y>26 && pt.c[i]>10))
    }
    assert.ok(pt.n<pt.max && fl.count<44)
  }
  assert.ok(Math.abs(rider.position.x-sim.s.x)<.001)
  assert.equal(sim.s.rough,0)
  game.dispose()
})
