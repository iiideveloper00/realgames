// End-to-end state transitions with one persistent save. No test jump is used.
import assert from 'node:assert/strict'
import {Game,Input,assets,saves} from './fixtures.mjs'
import {done} from './load.mjs'
try{
  const s=saves.fresh(),g=new Game(assets,s),input=new Input()
  assert.equal(g.mode,'home');g.play()
  for(let level=1;level<=6;level++){
    let count=0,final=0
    for(let f=0;f<10000&&g.mode!=='result';f++){
      if(!g.acting&&g.mode==='play'&&!g.growth&&f%20===0){
        const t=g.guide.target
        if(level===1&&g.mainReady)count++
        input.tap(t.x,t.z)
      }
      if(g.mode==='scene'){
        final++
        const stamp=g.time
        g.pause=true;g.tick(.1,input);assert.equal(g.time,stamp);g.pause=false
      }
      g.tick(1/60,input)
      assert(g.actors.filter(a=>a.on).length<=16)
      if(level===1&&g.props[0]?.held===0){
        const tip=g.p.tip([0,0,0])
        assert(Math.abs(tip[0]-g.props[0].x)<.001)
      }
    }
    assert.equal(g.mode,'result','level '+level)
    assert.equal(s.progress,level+1)
    assert.equal(g.assists,0)
    if(level===1){assert.equal(count,3);assert(s.learned.includes('twig'))}
    if(level===2)assert(s.family.includes('bro'))
    if(level===3)assert(!s.family.includes('friend'))
    if(level===4){assert(s.family.includes('friend')&&s.family.includes('cousin'));assert.equal(s.wells.length,1)}
    if(level===6){
      assert(final>=480);assert.equal(g.mood.bloom[2],200)
      assert.equal(g.mood.green,1);assert.equal(g.mood.rain,1)
      assert(s.family.includes('newborn'))
    }
    console.log('ok',level,'leaves',g.stars,'family',s.family.length)
    g.next()
  }
  assert.equal(g.mode,'home');assert.equal(g.actors.filter(a=>a.on).length,9)
  g.play();assert.equal(g.level,7);assert(g.guide.target)
  console.log('6 levels, home and free play passed')
  for(const [level,step] of [[2,3],[3,2],[4,3],[5,3],[6,3]]){
    g.play(level,false);g.jump(step)
    assert.equal(g.guide.step,step-1);assert(g.distance<5)
    assert(g.actors.filter(a=>a.on&&Math.hypot(a.el.x-g.p.x,a.el.z-g.p.z)<16).length>=3)
  }
  g.jump(3,true);assert.equal(g.mode,'scene')
  assert.equal(g.actors.filter(a=>a.on).length,16)
  console.log('phone scenario jumps passed')
}finally{await done()}
