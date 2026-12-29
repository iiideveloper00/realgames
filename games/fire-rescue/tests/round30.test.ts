import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync,existsSync } from 'node:fs'
import { Frustum,Matrix4,ShaderLib } from 'three'
import { migrate,merge } from '../src/game/save.ts'
import { MISSIONS } from '../src/missions.ts'
import { measurements } from '../src/qa.ts'
const {phone}=await import('../tools/novice.mjs' as string)
const {view}=await import('../src/game/screen.ts')
Object.assign(view,{w:915,h:412})

test('倉庫撤離跑一秒只扣一次，輔助停在保護時間時收起倒數',()=>{
  const a=phone(3)
  a.start(MISSIONS[2],true)
  const r=a.run
  let count=0
  r.h.hud.count=(v:number)=>count=v
  r.evac=true;r.evacT=60
  for(let j=0;j<30;j++)r.update(1/30)
  assert.ok(Math.abs(r.evacT-59)<.001)
  assert.equal(count,r.evacT)
  r.evacT=12;r.update(1/30)
  assert.equal(count,-1)
  a.free()
})

test('吊籃重來後舊頁不能補回前一趟，錯誤畫質回到自動',()=>{
  assert.equal(migrate({set:{tier:999}}).set.tier,-1)
  const a=phone(10)
  a.highrise(11);a.tw.save()
  const prev=structuredClone(a.save)
  assert.ok(prev.boom.family)
  a.tw.restart();a.tw.save()
  for(const s of [merge(prev,a.save),merge(a.save,prev)]){
    assert.ok(!s.boom?.family)
    assert.equal(s.boomRounds?.family,1)
  }
  a.free()
})

test('港口各畫質都保留兩道火和高處火點',async()=>{
  const {TIERS}=await import('../src/quality.ts')
  const a=phone(14)
  a.harbor('start')
  const r=a.tw
  for(const tier of TIERS){
    r.setTier(tier);r.frame(1/30,1)
    const flames=r.fx.fl.extra
    assert.ok(flames.length<=tier.flames)
    for(const [lo,hi] of [[0,34],[34,68],[68,82]]){
      const group=r.flames.slice(lo,hi)
      assert.ok(group.some((p:any,i:number)=>i%2===0 && flames.includes(p)))
      if(lo<68)assert.ok(group.some((p:any,i:number)=>i%2===1 && flames.includes(p)))
    }
  }
  a.free()
})

test('演出第一格已有成績，結束不重複加人數',async()=>{
  for(const n of [15,16,17]){
    const a=phone(n-1)
    if(n===15)a.harbor('rainbow')
    else a.cushion(n,'finale')
    const r=a.tw
    await Promise.all([...r.persons.values(),...r.npc].map((p:any)=>p.ready))
    r.update(1/30)
    const saved=a.save.saved
    assert.ok(saved>0 && a.save.best[r.m.id] && a.mode==='play')
    if(n>15){
      r.sim.finale=n===16?7:11
      r.frame(1/30,11)
      checkScene(r)
      for(const p of r.persons.values())inFrame(r,p)
    }
    for(let j=0;j<380 && a.mode==='play';j++)r.update(1/30)
    assert.equal(a.mode,'result')
    assert.equal(a.save.saved,saved)
    a.free()
  }
})

function inFrame(r:any,p:any){
  const foot=p.g.position.clone(),head=foot.clone()
  head.y+=p.u.uH.value
  foot.project(r.cam);head.project(r.cam)
  assert.ok(p.g.visible && Math.max(Math.abs(foot.x),Math.abs(foot.y),Math.abs(head.y))<1,
    JSON.stringify([p.who,foot,head]))
  return (head.y-foot.y)/2
}

function checkScene(r:any){
  const materials=new Set<any>()
  const frustum=new Frustum().setFromProjectionMatrix(new Matrix4().multiplyMatrices(r.cam.projectionMatrix,r.cam.matrixWorldInverse))
  r.scene.updateMatrixWorld()
  let triangles=0
  r.scene.traverse((o:any)=>{
    if(!o.isMesh)return
    materials.add(o.material)
  })
  r.scene.traverseVisible((o:any)=>{
    if(o.isMesh && o.layers.test(r.cam.layers) && (!o.frustumCulled || frustum.intersectsObject(o)))
      triangles+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3*(o.count??1)
  })
  for(const m of materials){
    const shader={...ShaderLib.standard,uniforms:{}}
    if(m.isMeshStandardMaterial)m.onBeforeCompile(shader)
    assert.doesNotMatch(m.fragmentShader??shader.fragmentShader,/\bmodelMatrix\b/)
  }
  for(const p of [...r.persons.values(),...r.npc]){
    for(const path of ['mesh/'+p.who+'.bin','tex/p_'+p.who+'.ktx2'])assert.ok(existsSync('public/'+path),path)
  }
  console.log(r.m.id,Math.round(triangles),'triangles')
  assert.ok(triangles<280000)
}

test('用正式量測代理執行舊關分鏡，晨雨結尾人物完整入鏡',async()=>{
  const a=phone(17),window=measurements(a,MISSIONS)
  const steps=JSON.parse(readFileSync('tools/oldlevel_steps.json','utf8')).do
  const run=()=>a.tw??a.run
  const tick=(ms:number)=>{
    for(let j=0;j<ms*.03;j++){a.input.poll(1/30);run().update(1/30)}
  }
  const seen=new Set()
  let shots=0
  for(const [kind,s] of steps){
    if(kind==='js'){
      await Function('window','tick','return '+s.replaceAll('await new Promise(r=>setTimeout(r,50))','tick(50)'))(window,tick)
    }else if(kind==='wait')tick(s)
    else{
      shots++
      const r=run()
      assert.equal(a.mode,'play',s)
      assert.ok(r.h.guide.pin,s)
      if(a.tw){
        await Promise.all([...r.persons.values(),...r.npc].map((p:any)=>p.ready))
        r.frame(1/30,shots)
        checkScene(r)
        if(s.startsWith('29')){
          assert.equal(r.persons.size,2)
          for(const p of r.persons.values())assert.ok(inFrame(r,p)>=.2,p.who)
        }
      }
      if(a.run){
        const w=r.w
        if(r.m.id==='inn')assert.ok(w.view.doors[0].seam.visible)
        else assert.equal(w.view.road.customProgramCacheKey(),'fremergency')
        w.cam.updateMatrixWorld()
        checkScene({scene:w.scene,cam:w.cam,m:r.m,persons:new Map(),npc:[]})
      }
      seen.add(r.m.id)
    }
  }
  assert.equal(shots,16)
  assert.equal(seen.size,8)
  a.free()
})
