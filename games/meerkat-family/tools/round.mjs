import assert from 'node:assert/strict'
import {Game} from '../src/game/game.ts'
import {angle,bearing} from '../src/game/world.ts'
const g=new Game()
g.play()
const times=[]
for(let level=1;level<=5;level++){
  const start=g.clock
  let prev=-1,wait=0,ready='',last=g.clock
  while(g.mode==='play'&&g.clock-start<240){
    if(prev!==g.step){
      if(process.env.DETAIL)console.log(level,prev,(g.clock-last).toFixed(1),'→',g.kind)
      last=g.clock;prev=g.step;ready='';wait=1.5
    }
    if(g.live){
      if(g.action!==ready){ready=g.action;wait=g.den?.85:g.kind==='pin'?.53:g.watch?2.3:1.3}
      if(wait>0){wait-=1/30;g.stick(0,0)}
      else if(g.action){g.press();wait=.85}
      else if(g.watch)g.stick(-Math.sign(g.delta)*.49,0)
      else{
        const a=angle(bearing(g.hero,g.via)-g.yaw)
        g.stick(-Math.sin(a)*.43,Math.cos(a)*.43)
      }
    }
    g.tick(1/30)
  }
  console.log(level,(g.clock-start).toFixed(1),'秒',g.kind,g.mode)
  assert.equal(g.mode,'win')
  times.push(g.clock-start);g.next()
}
assert.equal(g.mode,'title')
console.log('合計',g.clock.toFixed(1),'秒')
assert(g.clock>=540&&g.clock<=660)
times.forEach((t,i)=>assert(t>=[100,110,110,110,130][i]&&t<=[120,130,130,140,170][i]))
