import assert from 'node:assert/strict'
import {Texture, Vector3} from 'three'
import {get, button, cardTap} from './offline-ui.mjs'

// Real movement, skeletons, camera, particles and save locks, without a renderer.
export async function marchTest({g,m,Fx,save,loadSave,nextTrek,data,key}) {
  const old=data.get(key), effects=g.fx, initial=g.plants.trees.filter(t=>t.kind.alive[t.i]).length
  const advance=async seconds=>{
    for(let i=0;i<Math.round(seconds*30);i++){
      g.update(1/30)
      for(let n=0;n<6;n++)await Promise.resolve()
    }
  }
  const tap=()=>g.input.onTap(g.hud.mx,g.hud.my)
  const start=async step=>{
    data.clear()
    data.set(key,JSON.stringify({...JSON.parse(old),cp:19,march:{step,clean:0,skips:0}}))
    loadSave()
    assert.equal(nextTrek(),20)
    void m.run(20)
    await advance(.2)
    return g.march
  }
  const texture=()=>new Texture()
  g.fx=new Fx(texture(),texture(),texture(),texture())
  let b=await start(0)
  assert.equal(g.coach.op,'move')
  assert.ok(g.coach.hand.on && g.trail.m.visible)
  const p=g.player
  await advance(2)
  const peak=new Vector3(-468,172,-298).project(g.cam)
  assert.ok(peak.z<1 && Math.abs(peak.x)<.75 && peak.y>.1 && peak.y<.81,'volcano above the route')
  const head=p.d.bones.head.getWorldPosition(new Vector3()).project(g.cam)
  const foot=new Vector3(p.x,p.rig.y,p.z).project(g.cam)
  assert.ok(foot.y>-.96 && head.y-foot.y>=.4,'march hero covers a fifth of the frame')
  await advance(7.5)
  assert.equal(p.sp,0)
  await advance(50)
  assert.equal(b.step,1)
  assert.equal(save.march.skips,1)
  assert.equal(p.sp,0)
  assert.ok(!save.tut.move)
  b=await start(2)
  tap()
  await advance(31)
  assert.ok(b.ready && g.coach.hand.on && g.coach.hand.how==='tap')
  assert.equal(get('act').dataset.k,'ram')
  assert.deepEqual(g.coach.lessons(),['ram','move'])
  g.paused=true
  await advance(15)
  assert.ok(b.ready && !save.tut.ram)
  g.paused=false
  for(let i=0;i<440 && b.phase==='walk';i++)await advance(.05)
  assert.equal(b.phase,'ram')
  await advance(.75)
  const snout=g.player.rig.mouth(new Vector3())
  assert.ok(snout.distanceTo(b.log.position)<1.6,'snout misses log')
  await advance(15)
  assert.equal(b.step,3)
  assert.ok(!save.tut.ram && !g.returning && g.player.sp===0)
  assert.equal(save.march.skips,1)
  m.halt();loadSave()
  void m.run(20)
  await advance(.2)
  assert.equal(g.march.step,3)
  assert.equal(g.march.run.skips,1)
  b=await start(4)
  tap()
  for(let n=0;n<300&&!b.ready;n++)await advance(.1)
  assert.ok(b.ready)
  button('act')
  await advance(.4)
  assert.ok(!save.tut.ram && !g.trail.m.visible && !g.hud.root.classList.contains('play'))
  await advance(.36)
  assert.ok(g.player.rig.mouth(snout).distanceTo(b.rocks.position)<2,'snout misses boulder')
  await advance(.3)
  assert.equal(save.tut.ram,1)
  await advance(3)
  assert.equal(save.march.step,5)
  assert.equal(save.march.clean,1)
  b=await start(6)
  b.showVista();await advance(.5)
  assert.equal(b.phase,'vista')
  assert.ok(!g.trail.m.visible && !g.hud.root.classList.contains('play'))
  b=await start(6)
  const mesh=b.group.children.find(o=>o.geometry===b.bridge)
  assert.ok(mesh.material.normalMap && mesh.material.map)
  assert.ok(b.floor(0,-16)>4)
  tap()
  await advance(4)
  assert.ok(g.player.rig.y>3 && g.trail.m.visible)
  const v=new Vector3()
  for(let n=0;n<130;n++){
    await advance(.1)
    const a=g.player
    v.set(a.x,a.rig.y+3*a.S,a.z).project(g.cam)
    assert.ok(Math.abs(v.x)<.96 && Math.abs(v.y)<.96 && v.z<1,'bridge framing')
  }
  assert.equal(b.phase,'won')
  assert.equal(g.sky.flash,0)
  assert.equal(nextTrek(),21)
  assert.ok(!save.march && !g.trail.m.visible)
  cardTap('againMarch');await advance(.4)
  assert.equal(g.march.step,0)
  assert.equal(b.group.parent,null)
  m.halt()
  assert.equal(g.plants.trees.filter(t=>t.kind.alive[t.i]).length,initial)

  // Force a trunk and a raptor between the old hiding camera and the hatchling.
  const baby=g.setStage('baby',0,0,0)
  g.spawn('raptor',.24,0,-1.55,Math.PI/2)
  g.nook={x:0,z:0,in:true,hold:10,pull:3,grab:8}
  const near=g.plants.near
  g.plants.near=(_x,_z,_r,f)=>f({x:.35,z:-1.1,r:.35})
  const eye=new Vector3(),look=new Vector3()
  g.shelterCamera(eye,look)
  const gap=(x,z)=>{
    const f=Math.max(0,Math.min(1,(x*eye.x+z*eye.z)/(eye.x**2+eye.z**2)))
    return Math.hypot(x-eye.x*f,z-eye.z*f)
  }
  assert.ok(gap(.35,-1.1)>.35*1.45+baby.S*4.6 && eye.distanceTo(baby.d.position)>1)
  for(const x of [-.75,0,.75])assert.ok(gap(x,-1.55)>.24*.6*1.45+baby.S*4.6)
  const stable=eye.clone()
  g.cy+=.6;g.shelterCamera(eye,look)
  assert.ok(stable.distanceTo(eye)<1e-6)
  g.plants.near=near
  m.halt();g.fx=effects
  data.clear();data.set(key,old);loadSave()
  console.log('march: idle, single rescue, pause, impact, resume, bridge, replay, disposal and shelter OK')
}
