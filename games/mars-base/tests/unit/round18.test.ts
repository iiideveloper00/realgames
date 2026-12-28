import { it,expect,vi } from 'vitest'
import { Vector3 } from '@babylonjs/core/Maths/math.vector'
import { CharacterSupportedState } from '@babylonjs/core/Physics/v2/characterController'
import { Astronaut } from '../../src/actors/astronaut'
import { Rocks } from '../../src/world/rocks'
import { World } from '../../src/game/world'

it('站穩才分頻，推桿和腳下薄冰仍每格查碰撞',()=>{
  const velocity=Vector3.Zero(), checkSupport=vi.fn(()=>({
    supportedState:CharacterSupportedState.SUPPORTED,
    averageSurfaceNormal:Vector3.Up(),averageSurfaceVelocity:Vector3.Zero()
  }))
  const actor=Object.assign(Object.create(Astronaut.prototype),{
    T:{safe:()=>0,cave:null},ctl:{checkSupport,getVelocity:()=>velocity,
      setVelocity:(v:Vector3)=>velocity.copyFrom(v),integrate:()=>{},getPosition:()=>new Vector3(0,.95,0)},
    supportDue:0,fine:true,grounded:true,jumpBuf:0,since:0,swing:1,pose:'move',exert:0,air:0,yaw:0,
    pos:Vector3.Zero(),vel:Vector3.Zero(),prevV:Vector3.Zero(),nextVelocity:Vector3.Zero()
  })
  for(let i=0;i<60;i++) actor.move(1/60,Vector3.Zero(),false,false,1)
  expect(checkSupport).toHaveBeenCalledTimes(12)
  actor.move(1/60,Vector3.Right(),false,false,1)
  expect(velocity.x).toBeGreaterThan(0)
  velocity.setAll(0); actor.T.cave={}
  for(let i=0;i<60;i++) actor.move(1/60,Vector3.Zero(),false,false,1)
  expect(checkSupport).toHaveBeenCalledTimes(73)
})

it('岩石合批仍逐一送出每個開啟且有實例的層級，關閉碎石後退回獨立繪製',()=>{
  const draw=vi.fn()
  const mesh=(n:number)=>({isEnabled:()=>true,isVisible:true,thinInstanceCount:n,
    subMeshes:[n],_renderWithThinInstances:draw})
  const r=Object.assign(Object.create(Rocks.prototype),{pebble:mesh(5),
    meshes:[[mesh(1),mesh(2),mesh(0)],[mesh(3),{...mesh(4),isVisible:false}]]})
  r.groupDraws()
  expect(r.grouped).toBe(true)
  r.pebble._renderWithThinInstances(5,0,{},null)
  expect(draw.mock.calls.map(a=>a[0])).toEqual([1,2,3,5])
  r.pebble.isEnabled=()=>false
  expect(r.grouped).toBe(false)
})

it('標準陰影跟時間走，鏡頭突然跳遠立即更新',()=>{
  const w=Object.assign(Object.create(World.prototype),{sn:0,shadowTime:0,sf0:Vector3.Zero(),q:{every:3}})
  for(const hz of [60,120,240]){
    let count=0
    for(let i=0;i<hz;i++) count+=Number(w.shadowDue(w.sf0,1/hz))
    expect(count).toBe(15)
  }
  expect(w.shadowDue(new Vector3(5,0,0),.001)).toBe(true)
})
