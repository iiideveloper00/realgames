import assert from 'node:assert/strict'
import {get,hit,cardTap} from './offline-ui.mjs'
import {Vector3} from 'three'

export async function bayTest({g,m,advance,save,nextTrek,loadSave,run,daily}){
  loadSave()
  assert.equal(nextTrek(),18)
  assert.ok(Array.from({length:100},(_,i)=>daily(new Date(2026,11,30+i))).some(s=>s.area==='bay'&&s.goal==='ferry'))
  const act=get('act')
  const tap=()=>{act.emit('pointerdown',{pointerId:2});act.emit('pointerup',{pointerId:2})}
  let home=false
  m.onEnd=()=>{home=true;m.title(true,true)}
  m.onFail=()=>assert.fail('bay setup')
  void m.run(nextTrek());await advance(6)
  const h=g.coach.hand
  const visible=[]
  g.player.d.traverseVisible(n=>visible.push(n))
  assert.ok(visible.includes(g.player.d.mesh)&&!visible.some(n=>n.isBone))
  assert.equal(h.how,'tap');assert.equal(hit(h.x,h.y),act)
  assert.ok(act.offsetWidth>=96)
  await advance(90);assert.ok(!save.tut.dive)
  if(run===24){
    await advance(355)
    assert.equal(g.bay.run.step,0,'show dive again before helping')
    await advance(360)
    assert.equal(save.bay[18].skips,1);assert.ok(!save.tut.dive)
    await advance(1500)
    assert.ok(g.bay.run.step===1 && g.bay.phase==='surface' && !save.tut.dive,'one idle dive only')
  } else {
    tap();await advance(25)
    assert.equal(g.bay.phase,'swim')
    g.paused=true;const x=g.player.x;await advance(90);assert.equal(g.player.x,x);g.paused=false
  }
  for(const cp of [18,19]){
    let nearest=Infinity,frames=0,resumed=false,held=false,moving=false,stops=0,water=0
    const react=async()=>{if(run===24){frames+=12;await advance(12)}}
    while(!g.hud.carded && frames++<10000){
      const b=g.bay
      assert.equal(b.cp,cp)
      if(b.run.step===3&&!resumed){
        resumed=true;m.title(true,true);loadSave()
        assert.equal(nextTrek(),cp);assert.equal(save.bay[cp].step,3)
        void m.run(nextTrek());await advance(3);continue
      }
      if(h.on && h.how==='tap'){assert.equal(hit(h.x,h.y),act);await react();tap()}
      moving=b.phase==='swim' && !b.watching
      if(b.watching&&!held)stops++
      held=b.watching
      if(cp===19&&b.phase==='hit'&&b.final){
        const tip=g.player.rig.mouth(new Vector3()),other=b.rival.rig.mouth(new Vector3())
        nearest=Math.min(nearest,tip.distanceTo(other))
        if(b.age>=.46 && b.age<.7){
          for(const bone of ['head','chest','tail5']){
            const v=b.rival.d.bones[bone].getWorldPosition(new Vector3())
            assert.ok(v.y>0,'submerged '+bone)
            v.project(g.cam)
            assert.ok(Math.abs(v.x)<.94 && Math.abs(v.y)<.8,'duel framing '+bone)
          }
        }
      }
      if(moving && frames%20===0){
        const eye=g.player.d.bones['eye.L'].getWorldPosition(new Vector3())
        assert.ok(eye.y>-.04&&eye.y<.35,'eye above water '+eye.y)
        assert.ok(Math.abs(eye.project(g.cam).x)<1&&Math.abs(eye.y)<1,'hero visible')
        const d=g.player.d
        const nose=d.bones.head.localToWorld(new Vector3(0,4.62,5.07).sub(d.rest.head))
        assert.ok(nose.y>0 && nose.y<.55,'nose above water '+nose.y)
        water++
      }
      await advance(1)
    }
    assert.ok(g.hud.carded&&get('fin')&&resumed&&water>5,'bay timeout '+[cp,g.bay.phase,g.bay.run.step])
    if(cp===19)assert.ok(nearest<.85,'duel missed by '+nearest)
    assert.ok(cp===18||stops>=11)
    await advance(180)
    assert.ok(g.hud.carded && g.bay.phase==='won' && !home)
    const face=g.player.d.bones['eye.L'].getWorldPosition(new Vector3()).project(g.cam)
    if(cp===19)console.log('duel closest mouths',nearest.toFixed(3),'m')
    assert.ok(face.x>-.96 && face.x<0 && Math.abs(face.y)<.85,'victory portrait')
    assert.equal(save.tut['bay:'+cp],run===24&&cp===18?1:3)
    assert.ok(save.tut.dive)
    assert.equal(nextTrek(),cp===18?19:20)
    console.log('bay',innerWidth,cp,Math.round(frames/30),'s',save.tut['bay:'+cp],'stars',stops,'stops')
    cardTap(cp===18?'nextBay':'fin');await advance(6)
  }
  assert.ok(home&&!g.bay&&!g.playing&&!g.hud.root.classList.contains('bay'))
  loadSave();assert.equal(nextTrek(),20);assert.ok(save.tut.turnDive)
  assert.equal(save.best,810);assert.equal(save.h.amber,17)
  console.log('bay one tap, pause, automatic stops, skip, waterline, resume and return OK')
}
