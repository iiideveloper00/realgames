import { Vector3 } from 'three'
import type { Sim } from '../sim'
import { bearing, HOME, PATCHES, plant } from '../field'
import { dance, startDance } from '../dance'
import { pick, collect, home, targetFlower, deposit, storeHoney } from './first'
import { clamp, dt, mode } from '../state'

const floor=new Vector3(0,2,0)
function tower(g:Sim) {
  const s=g.state
  let best=Infinity
  for(let j=0;j<s.flowers.length;j++) {
    const f=s.flowers[j]
    if(f.patch!==1) continue
    const d=s.bee.p.distanceTo(f.p)
    if(f.nectar===1 && d<best) { g.tower=j; best=d }
    j+=3
  }
  targetFlower(g,s.flowers[g.tower])
}
function light(g:Sim) {
  const s=g.state,base=g.tower
  for(let i=0;i<4;i++) {
    const f=s.flowers[base+i]
    f.nectar=.12
    g.emit('pollen',1,f.p)
  }
  for(let i=0;i<s.crowd.n;i++) {
    g.assignments[i]=base+i%4
    g.bloom[i]=dt
  }
}
export function expedition(g:Sim) {
  const s=g.state,b=s.bee,d=s.dance,day=g.day,daily=s.level==='daily'
  switch(g.stage) {
    case 'start': {
      if(daily) {
        s.flowers.push(...plant(day.patch,day.seed,s.flowers.length))
        Object.assign(s.weather,{sun:day.sun,day:day.day,wind:day.wind,storm:day.storm})
      }
      const patch=daily?day.patch:PATCHES[1]
      const icon=patch.kind==='sunflower'?'sunflower':patch.kind==='foxglove'?'foxglove':'flower'
      s.steps=daily?[icon,'home','dance']:['flower','foxglove','home']
      pick(g,daily?4:2)
      g.destination=bearing(patch.x,patch.z)
      break
    }
    case 'flower': case 'forage': case 'home':
      if(g.team && !daily) {
        for(let i=0;i<s.crowd.n;i++) if(g.bloom[i]>0) {
          g.bloom[i]+=dt
          const f=s.flowers[g.assignments[i]]
          f.nectar=.12+.86*clamp((g.bloom[i]-(i%4)*.12)*2)
          s.crowd.pollen[i]=f.nectar
        }
      }
      if(g.stage==='home') {
        if(g.arrived) g.cross('hive',g.team?'unload':'floor')
        break
      }
      if(!collect(g,g.team?(daily?1:1/3):daily?.5:.2)) return
      if(g.team) {
        if(!daily) light(g)
        if(daily || g.collected===3) home(g,1)
        else tower(g)
      } else if(daily || g.collected<2) {
        if(g.collected===2) home(g,1)
        else pick(g,daily?4:2)
      } else if(g.collected===2) {
        s.step=1
        tower(g)
      } else if(g.collected<5) targetFlower(g,s.flowers[g.tower+g.collected-2])
      else home(g,2)
      break
    case 'floor':
      b.nectar=b.basket=b.pollen=0
      s.steps=['dance','team','foxglove']
      if(daily) s.steps[2]=day.patch.kind==='foxglove'?'foxglove':day.patch.kind==='sunflower'?'sunflower':'flower'
      g.goal('stage',floor,'dance',.45,'dance',0)
      break
    case 'stage':
      if(g.act()) startDance(g,g.destination,daily?4:6)
      break
    case 'dance':
      dance(g)
      if(d.phase==='done') {
        d.on=false
        mode(b,'walk')
        g.show('rally')
        s.step=1
      }
      break
    case 'rally':
      if(g.timer>=1.5) g.cross('meadow','parade')
      break
    case 'parade':
      if(!g.team) {
        g.team=true
        g.collected=0
        b.p.copy(HOME.out)
        b.wing=1
      }
      b.p.z-=.23
      if(g.timer>=1.8) {
        s.steps=[s.steps[2],'home','cell']
        s.step=0
        if(daily) pick(g,4)
        else tower(g)
      }
      break
    case 'unload': deposit(g); break
    case 'cell': case 'build': storeHoney(g); break
  }
}
