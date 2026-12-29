import assert from 'node:assert/strict'
import {Vector3} from 'three'
import {button,cardTap,get} from './offline-ui.mjs'

export async function watchTest({g,m,save,loadSave,nextTrek,data,key}){
  const old=data.get(key),trees=g.plants.trees.filter(t=>t.kind.alive[t.i]).length
  async function advance(seconds){
    for(let f=0;f<Math.round(seconds*30);f++){
      g.update(1/30)
      for(let j=0;j<6;j++)await Promise.resolve()
    }
  }
  const tap=()=>g.input.onTap(g.hud.mx,g.hud.my)
  void m.run(21)
  await advance(9.5)
  assert.equal(g.player.sp,0)
  assert.equal(g.coach.op,'move')
  assert.ok(g.coach.hand.on && g.trail.m.visible)
  await advance(11)
  assert.equal(g.player.sp,0)
  await advance(9)
  assert.ok(g.watch.ready && !save.tut.move && !save.tut.whip)
  assert.equal(get('act').dataset.k,'whip')
  assert.deepEqual(g.coach.lessons(),['whip','move'])
  g.paused=true
  await advance(12)
  assert.ok(g.watch.ready && !save.tut.whip)
  g.paused=false
  button('act')
  await advance(.35)
  assert.ok(!save.tut.whip && !g.trail.m.visible && !g.hud.root.classList.contains('play'))
  await advance(.95)
  assert.equal(save.tut.whip,1)
  await advance(3)
  assert.equal(save.watch[21].step,1)
  assert.equal(save.watch[21].skips,1)
  m.halt();loadSave()
  void m.run(nextTrek())
  await advance(.2)
  assert.equal(g.watch.step,1)
  delete save.tut.whip
  tap()
  for(let i=0;i<240&&!g.watch.ready;i++)await advance(.1)
  assert.ok(g.watch.ready)
  await advance(9.4)
  assert.ok(g.watch.ready && g.coach.hand.on)
  await advance(11)
  assert.ok(g.watch.ready && !save.tut.whip)
  await advance(9)
  assert.ok(!save.tut.whip && !g.returning && g.player.sp===0)
  assert.equal(save.watch[21].step,2)
  assert.equal(save.watch[21].skips,2)
  m.halt();data.clear()
  const d=JSON.parse(old)
  d.tut['watch:21']=3;d.watch={22:{step:11,clean:11,skips:0}}
  data.set(key,JSON.stringify(d));loadSave()
  void m.run(22)
  await advance(.2)
  const b=g.watch
  assert.ok(b.tree.material.normalMap && b.tree.material.map)
  tap()
  for(let i=0;i<240&&!b.ready;i++)await advance(.1)
  assert.ok(b.ready)
  button('act')
  const tip=new Vector3()
  let nearest=Infinity
  for(let i=0;i<39;i++){
    await advance(1/30)
    g.player.d.bones.tail6.getWorldPosition(tip)
    nearest=Math.min(nearest,Math.hypot(tip.x-b.tree.position.x,tip.z-b.tree.position.z))
    if(process.env.TRACE && i%3===0)console.log('tip',i,tip.toArray(),b.tree.position.toArray())
  }
  assert.ok(nearest<2.25,'tail missed tree '+nearest)
  await advance(1)
  assert.ok(b.tree.rotation.x>1.2)
  await advance(6.99)
  assert.equal(b.phase,'vista')
  assert.ok(!g.trail.m.visible && Math.abs(b.child.target.tailSwing)>.03)
  await advance(4)
  assert.equal(nextTrek(),null)
  assert.equal(save.tut['watch:22'],3)
  cardTap('againWatch');await advance(.3)
  assert.equal(g.watch.step,0)
  assert.equal(b.group.parent,null)
  m.halt()
  save.watch={22:{step:11,clean:11,skips:0}}
  void m.run(22)
  g.watch.showVista()
  await advance(5.52)
  assert.ok(g.watch.child.dist(g.player)<6,'vista lost child')
  const kid=g.watch.child
  const line=h=>new Vector3(kid.x,kid.rig.y+h,kid.z).project(g.cam).y
  assert.ok(line(1)-line(0)>.30,'child too small during imitation')
  for(const a of [g.watch.child,g.player]){
    const ndc=new Vector3(a.x,a.rig.y+a.S*2,a.z).project(g.cam)
    assert.ok(Math.abs(ndc.x)<.88 && Math.abs(ndc.y)<.9 && ndc.z<1,'vista framing')
  }
  m.title(true,true)
  assert.ok(g.actors.some(a=>a.name==='守巢幼龍'))
  assert.equal(g.plants.trees.filter(t=>t.kind.alive[t.i]).length,trees)
  m.halt();data.clear();data.set(key,old);loadSave()
  console.log('watch: single rescue, manual hit, tree contact, pause, resume, dawn, reward and disposal OK')
}
