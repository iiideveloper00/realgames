import '@babylonjs/core/Meshes/instancedMesh'
import { it, expect, vi } from 'vitest'
import { readFileSync, existsSync } from 'node:fs'
import { NullEngine } from '@babylonjs/core/Engines/nullEngine'
import { Scene } from '@babylonjs/core/scene'
import { Texture } from '@babylonjs/core/Materials/Textures/texture'
import { iceScene, vault } from '../../src/game/iceScene'
import { launch, route } from '../../src/game/flight'
import { makeMats } from '../../src/mats'
import { ModView } from '../../src/base/modules'
import { Pad } from '../../src/actors/lander'
import { Ata } from '../../src/actors/ata'
import { Extras } from '../../src/base/extras'
import { Rocks } from '../../src/world/rocks'
import { Tracks } from '../../src/world/fx'
import { Vector3, Quaternion } from '@babylonjs/core/Maths/math.vector'
import { Mesh } from '@babylonjs/core/Meshes/mesh'
import { moonScene } from '../../src/game/phobosScene'
import { moonRoute, moonStart, count } from '../../src/game/phobos'
import { Terrain } from '../../src/world/terrain'

// NullEngine 只建資料，不建立 WebGL context 或啟動渲染。
vi.mock('../../src/pre',()=>({
  get:async(p:string)=>({json:()=>JSON.parse(readFileSync('public/'+p,'utf8'))}),
  bin:async(p:string)=>Uint8Array.from(readFileSync('public/'+p)).buffer,
  breathe:async()=>{}
}))
vi.mock('../../src/world/materials',async original=>({
  ...await original<typeof import('../../src/world/materials')>(),
  tex:(s:Scene,file:string)=>{
    const t=new Texture(null,s)
    t.name='./tex/'+file.replace('.webp','.ktx2')
    expect(existsSync('public/'+t.name)).toBe(true)
    return t
  }
}))

it('兩段飛行共用原場景的材質與模型，離開不釋放原貼圖',async()=>{
  const engine=new NullEngine(),scene=new Scene(engine)
  const ctx=new Proxy({},{get:()=>()=>ctx})
  engine.createCanvas=(()=>({getContext:()=>ctx})) as any
  makeMats(scene)
  const terrain=new Terrain(scene),rocks=new Rocks(scene,terrain)
  vi.spyOn(terrain as any,'pool').mockImplementation(()=>{}) // 跳過僅供 WebGL 用的地形緩衝區
  await terrain.load()
  await rocks.load(0,async()=>{})
  const hab=new ModView(scene,terrain,{kind:'hab',x:0,z:0,yaw:0} as any,true)
  const game={w:{engine,scene,terrain,rocks},view:()=>hab,pad:new Pad(scene,terrain,0,0),ata:new Ata(scene,terrain)}
  const counts=()=>[engine.scenes.length,scene.meshes.length,scene.materials.length,
    scene.textures.length,engine.getLoadedTexturesCache().length]
  const before=counts()
  for(const leg of [1,2] as const){
    const f=launch(leg),path=route(f),v=iceScene(game as any,f,path,3)
    const tris=v.scene.meshes.reduce((n,m)=>n+m.getTotalIndices()/3,0)
    console.log('leg',leg,'meshes',v.scene.meshes.length,'triangles',tris)
    expect(tris).toBeLessThan(100000)
    for(const m of v.scene.meshes){
      const bindings=(m.material as any)._textures
      expect(Object.keys(bindings)).toHaveLength(13)
      const shader=(m.material as any).shaderPath.fragmentSource as string
      for(const [key,t] of Object.entries(bindings)){
        expect(scene.textures.includes(t as Texture)).toBe(true)
        expect(shader).toContain('texture2D('+key+',')
      }
      expect(bindings.rockN).toBe(terrain.flightMaps.tRockN)
      expect(bindings.soilN).toBe(terrain.flightMaps.tRegN)
      expect(shader).toContain('c.r<4.5?.42')
      expect(shader).toContain('uv*.12')
      for(const key of ['normal','position','color','uv'])expect(m.getVerticesData(key)!.every(Number.isFinite)).toBe(true)
    }
    expect(v.scene.getMeshByName('scout')!.getTotalIndices()).toBeGreaterThan(1000)
    expect(v.scene.getMeshByName('lake')?.material?.needAlphaBlending()??false).toBe(leg===2)
    const rim=v.scene.getMeshByName('rim')!,points=rim.getVerticesData('position')!
    const normals=rim.getVerticesData('normal')!,colors=rim.getVerticesData('color')!
    // 室外地形與洞內底面都必須覆蓋到霧完全遮住的位置。
    if(leg===1){
      const corner=80*3+118*81*3
      expect(points[corner]-11).toBeGreaterThan(132)
      expect(points[corner+2]-path.at(-1)!.z).toBeGreaterThan(132)
      for(let i=0;i<=corner;i+=3)if(normals[i+1]<=0)throw Error('ground normal')
      // 停機坪仍平，兩側沙坡抬過拱腳，最前方一圈只看得到岩材。
      const ground=(x:number,z:number)=>points[((z+32)/4*81+(x+160)/4)*3+1]
      expect(ground(0,268)).toBe(0)
      for(const x of [-12,12]){
        expect(ground(x,272)).toBe(0)
        expect(ground(x,276)).toBeGreaterThan(2)
      }
      const iceZ=[]
      for(let i=0;i<colors.length;i+=4)if(colors[i]===6)iceZ.push(points[i/4*3+2])
      expect(Math.min(...iceZ)).toBeGreaterThan(282)
    }else{
      const sheet=v.scene.getMeshByName('lake')!,ice=sheet.getVerticesData('position')!
      const start=((26+1)*(185+1)+game.pad.tiles[0].getTotalVertices())*3
      expect(points[start+8]).toBe(ice[2])
      expect(ice[8]-path.at(-1)!.z).toBeGreaterThan(132)
      for(let i=0;i<4;i++)expect(sheet.getVerticesData('normal')![3*i+1]).toBe(1)
      let reflected=0
      for(let i=0;i<colors.length;i+=4)if(colors[i]===8){
        if(points[i/4*3+1]>0)throw Error('reflection above surface')
        reflected++
      }
      expect(reflected).toBeGreaterThan(0)
    }
    for(const [i,p] of path.entries()){
      Object.assign(f,{i,x:p.x,y:p.y,z:p.z-16})
      v.draw(0,0)
      expect(Math.abs(v.target.x)).toBeLessThan(.01)
      expect(Math.abs(v.target.y)).toBeLessThan(1)
    }
    v.scene.dispose()
    expect(counts()).toEqual(before)
    for(let i=1;i<5;i++){
      const next=iceScene(game as any,f,path,3)
      next.draw(4,0)
      next.scene.dispose()
      expect(next.scene.meshes).toHaveLength(0)
      expect(next.scene.materials).toHaveLength(0)
      expect(next.scene.textures).toHaveLength(0)
      expect(counts()).toEqual(before)
    }
  }
  vi.stubGlobal('matchMedia',()=>({matches:true}))
  try{
    const town=new Extras(scene,terrain,{} as any)
    town.show(['path','mast','avenue','obs','plaza'])
    const count=(shadow:boolean)=>town.meshes.reduce((n,m)=>n+(!m.layerMask===shadow?m.getTotalIndices()/3:0),0)
    console.log('town geometry',count(false),'shadow',count(true))
    expect(count(false)).toBeLessThan(19000)
    expect(count(true)).toBeLessThan(14000)
  }finally{vi.unstubAllGlobals();engine.dispose()}
})

it('冰拱每一截都包住最高、最偏的追尾鏡頭，拱腳埋入地面，法線朝內',()=>{
  const {p,n,i}=vault()
  expect(i.length).toBe(26*185*6)
  for(let j=0;j<=185;j++){
    const k=j*27*3,z=p[k+2]
    for(let a=0;a<=26;a++){
      const b=k+a*3,x=p[b],y=p[b+1]
      if(a===0 || a===26)expect(y).toBeLessThan(0)
      if(Math.abs(x)<11.5)expect(y).toBeGreaterThan(z>=554?35:14.7)
      if(n[b]*x+n[b+1]*(y+1.5)>=0)throw Error('outward normal')
    }
  }
})

it('繩降場景反覆進出，保留基地物件，釋放新增燈光、材質和網格',async()=>{
  const {cliff}=await import('../../src/game/cliff')
  const {rig,pitches}=await import('../../src/game/rappel')
  const {G}=await import('../../src/world/materials')
  const {Vector3}=await import('@babylonjs/core/Maths/math.vector')
  const engine=new NullEngine(),scene=new Scene(engine)
  const ctx=new Proxy({},{get:()=>()=>ctx})
  engine.createCanvas=(()=>({getContext:()=>ctx})) as any
  makeMats(scene)
  const terrain=new Terrain(scene)
  vi.spyOn(terrain as any,'pool').mockImplementation(()=>{})
  await terrain.load()
  const nop=()=>{},casters=new Set(),cam={position:new Vector3(),rotation:new Vector3(),fov:.7}
  const atmo={hour:14,update:nop,flushEnv:nop,light:{diffuse:new Vector3()},fog:[0,0,0,0],vf:{set:nop}}
  const w={scene,terrain,casters,cam,atmo,dust:{parts:()=>[],clear:nop,puff:nop,update:nop},
    env:(_:number,_p:any,light:Function)=>light(),sg:{getShadowMap:()=>({renderList:[]})}}
  const counts=()=>[scene.meshes.length,scene.materials.length,scene.textures.length,G.lamps.length]
  const before=counts()
  for(const leg of [1,2] as const){
    const f=rig(leg),path=pitches(f)
    const v=cliff({w,hero:{meshes:[],setVisible:nop,hang:nop}} as any,f,path)
    const line=scene.getMeshByName('line')!
    f.angle=.44; f.length=path[0].length; f.kick=.43
    v.draw(.03)
    const mat=line.computeWorldMatrix(true)
    const attach=Vector3.TransformCoordinates(new Vector3(0,-.5,0),mat)
    expect(Vector3.Distance(attach,v.heroAt.add(new Vector3(0,.9,0)))).toBeLessThan(.001)
    for(f.i=0;f.i<=path.length;f.i++){
      v.draw(.05,f.i===path.length?5:0)
      expect([...cam.position.asArray(),...cam.rotation.asArray(),...v.heroAt.asArray()].every(Number.isFinite)).toBe(true)
    }
    if(leg===2){
      const wall=scene.getMeshByName('strata')!,sub=wall.subMeshes[0]
      expect(sub.indexCount).toBeLessThan(wall.getTotalIndices()/2)
      expect(sub.indexStart+sub.indexCount).toBe(wall.getTotalIndices())
      const x=cam.position.x
      v.draw(.05,5.1)
      expect(cam.position.x).toBe(x)
      expect(sub.indexStart+sub.indexCount).toBe(wall.getTotalIndices())
      expect(line.isWorldMatrixFrozen).toBe(true)
    }
    v.dispose()
    expect(counts()).toEqual(before)
    expect(w.casters).toBe(casters)
    expect(atmo.hour).toBe(14)
    expect(cam.fov).toBe(.7)
  }
  scene.dispose();engine.dispose()
})

it('場景只檢查啟用物件，父層開關、換父層、移除和同格補件都會更新',async()=>{
  const {EnabledMeshes}=await import('../../src/game/world')
  const {Mesh}=await import('@babylonjs/core/Meshes/mesh')
  const engine=new NullEngine(),s=new Scene(engine), index=new EnabledMeshes(s)
  const parent=new Mesh('parent',s),m=new Mesh('child',s)
  const check=()=>expect(new Set(index.current())).toEqual(new Set(s.meshes.filter(o=>o.isEnabled())))
  m.parent=parent;check()
  parent.setEnabled(false);check()
  m.parent=null;check()
  m.setEnabled(false);m.parent=parent;parent.setEnabled(true);check()
  m.setEnabled(true);check()
  s.removeMesh(m);new Mesh('next',s);check()
  m.setEnabled(false);m.setEnabled(true);check()
  s.addMesh(m);check()
  m.dispose();check()
  s.dispose();engine.dispose()
})

it('同一地形磚只取 35×35 次高度，表面與四面裙邊的法線逐點一致',()=>{
  const updateDynamicVertexBuffer=vi.fn()
  const terrain=new Terrain({getEngine:()=>({updateDynamicVertexBuffer})} as any)
  const T=terrain as any
  const height=(x:number,z:number)=>.03*x+.067*z+Math.sin(x*.07-z*.3)
  T.surface=vi.fn(height)
  for(const size of [32,64,512]){
    T.freeS.push(0);T.surface.mockClear()
    expect(T.build({x:-128,z:32,s:size})).toBe(true)
    expect(T.surface).toHaveBeenCalledTimes(1225)
    const d=size/32
    for(let i=0;i<1221;i++){
      const x=T.f32[i*5],z=T.f32[i*5+2]
      const n=terrain.normal(x,z,undefined,d)
      expect(T.f32[i*5+1]).toBe(Math.fround(height(x,z)-(i<1089?0:d*2.4+.3)))
      expect(T.i16[i*10+6]).toBe(Math.trunc(n.x*32767)||0)
      expect(T.i16[i*10+7]).toBe(Math.trunc(n.y*32767))
      expect(T.i16[i*10+8]).toBe(Math.trunc(n.z*32767)||0)
    }
  }
  expect(updateDynamicVertexBuffer).toHaveBeenCalledTimes(3)
})

it('聚落、發射場各用三批幾何，火衛一兩段結尾都看得到主角',async()=>{
  const engine=new NullEngine(),scene=new Scene(engine)
  const ctx=new Proxy({},{get:()=>()=>ctx})
  engine.createCanvas=(()=>({getContext:()=>ctx})) as any
  makeMats(scene)
  const terrain=new Terrain(scene)
  vi.spyOn(terrain as any,'pool').mockImplementation(()=>{})
  await terrain.load()
  const tracks=new Tracks(scene,terrain)
  for(const port of [false,true]){
    const batches:Mesh[]=(tracks as any).yard(port)
    expect(batches.length).toBe(3)
    expect(batches.reduce((sum,m)=>sum+m.getTotalIndices()/3*(m.thinInstanceCount||1),0)).toBeLessThan(4000)
    for(const m of batches)expect(m.getVerticesData('position')!.every(Number.isFinite)).toBe(true)
  }
  const noop=()=>{}, actor=()=>({pos:new Vector3(),vel:new Vector3(),meshes:[new Mesh('actor',scene)],
    n:{armR:{rotationQuaternion:Quaternion.Identity()}},make:noop,show:noop,setVisible:vi.fn(),teleport:noop,animate:noop})
  const hero=actor(),mate=actor(),cam={position:new Vector3(),rotation:new Vector3(),fov:.8}
  const w={scene,terrain,cam,stars:{primes:()=>[[null,new Mesh('stars',scene)]]},atmo:{dome:new Mesh('sky',scene),update:noop,flushEnv:noop},
    dust:{clear:noop,update:noop,parts:()=>[null,new Mesh('dust',scene)]},env:noop,sg:{getShadowMap:()=>({renderList:[]})}}
  for(const leg of [1,2] as const){
    const f=moonStart(leg)
    Object.assign(f,{i:count(f),mode:'end',time:153,u:1})
    const build=moonScene({hero,mate,w,S:{sim:{mods:[]}}} as any,f,moonRoute(f))
    let step=build.next()
    while(!step.done)step=build.next()
    const mat=scene.getMeshByName('Mars')!.material as any
    expect(mat.shaderPath.fragmentSource).not.toMatch(/\b(?:modelMatrix|worldViewProjection)\b/)
    expect(Object.values(mat._textures)).toEqual(expect.arrayContaining([
      terrain.flightMaps.tReg,terrain.flightMaps.tRegN,terrain.flightMaps.tRock]))
    expect(hero.setVisible).toHaveBeenCalledWith(true)
    expect((w as any).stage).toContain(hero.meshes[0])
    for(let t=0;t<=6;t+=.25){
      step.value.draw(.025,t)
      const rot=Quaternion.FromEulerVector(cam.rotation).conjugate()
      for(const height of [0,1.85]){
        const p=hero.pos.add(new Vector3(0,height,0)).subtract(cam.position)
        p.applyRotationQuaternionInPlace(rot)
        expect(Math.max(Math.abs(p.x)*.5,Math.abs(p.y))).toBeLessThan(p.z*Math.tan(cam.fov/2))
      }
    }
    step.value.dispose()
  }
  engine.dispose()
})
