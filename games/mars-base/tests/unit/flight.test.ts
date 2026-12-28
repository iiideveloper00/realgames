import { expect,it } from 'vitest'
import { awardFlight, fly, grade, launch, rescueFlight, route, wind } from '../../src/game/flight'
import { migrate } from '../../src/game/save'

it('救援、等候、耗盡電池不代替操作，慣性需要反推',()=>{
  const f=launch(1), path=route(f)
  const run=(n:number,z=0,lift=0)=>{for(let i=0;i<n;i++) fly(f,path,{z,lift,x:0},.04)}
  run(550,1); rescueFlight(f,path)
  expect(f).toMatchObject({i:0,lifted:false,moved:false,braked:false,down:false})
  run(36,0,1); run(168,1)
  expect(f.i).toBe(0)
  const z=f.z
  run(5,-1)
  expect(f.braked).toBe(true); expect(f.z).toBeGreaterThan(z)
  expect(grade(f)).toBe(1)
  const ice=launch(2)
  ice.i=1; ice.z=73; ice.y=5; ice.power=.02
  expect(wind(ice,route(ice)[1])).not.toBe(0)
  fly(ice,route(ice),{z:1,x:0,lift:0},.04)
  expect(ice.power).toBe(0); expect(ice.vx).not.toBe(0)
  rescueFlight(ice,route(ice))
  expect(ice).toMatchObject({power:230,i:1,z:38,assisted:true})
})

it('停在地上才按下降、在圈外下降都不算，須在停機坪上方實際降落',()=>{
  const f=launch(1), path=route(f)
  Object.assign(f,{i:4,lifted:true,moved:true,braked:true,z:267})
  const down=()=>fly(f,path,{x:0,z:0,lift:-1},.04)
  down()
  expect(f).toMatchObject({i:4,down:false})
  f.z=263; f.y=3; down()
  expect(f.down).toBe(false)
  f.z=267
  for(let i=0;i<55;i++)down()
  expect(f.i).toBe(5)
})

it('舊檔保留主線，每日風向按開局日期記錄，同日只領差額',()=>{
  const s=migrate({v:2,sim:{},step:40,flags:{signalDone:1},sp:13})!
  expect(s.flight).toBeUndefined()
  const f=launch(2,'2026-12-28')
  s.flight={run:f}; f.i=9; f.clean=4
  const restored=migrate(JSON.parse(JSON.stringify(s)))!
  expect(restored.flags.signalDone).toBe(1)
  expect(route(restored.flight!.run!)).toEqual(route(f))
  expect(awardFlight(restored,f)).toBe(2)
  expect(awardFlight(restored,f)).toBe(0)
  f.clean=8; expect(awardFlight(restored,f)).toBe(1)
  const old=route(f)
  f.day='2026-12-29'
  expect(route(f)).not.toEqual(old)
  expect(awardFlight(restored,f)).toBe(3)
  expect(restored.sp).toBe(19)
})
