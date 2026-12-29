import { Vector3 } from 'three'
import type { Sim } from '../sim'
import { Cell } from '../contract'
import { faceWall } from '../flight'
import { pulse } from '../dance'
import { cx,cy,setCell,nearest } from '../colony'
import { dt,mode } from '../state'
import { home } from './first'

const spots=[[-4,2],[0,4],[4,2]]
const cell=new Vector3()
function spot(g:Sim,wet=false) {
  const s=g.state,[x,y]=wet?[g.index?5:-5,5]:spots[g.index]
  const id=nearest(s.colony,x,y)
  cell.set(cx(id),cy(id),0)
  if(wet) g.goal('wet',cell,'heat',.45,'honey',2)
  else g.goal('spot',cell,'fan',.45,'fan',1)
  mode(s.bee,'walk')
  s.bee.wing=0
  s.beat.count=g.beatStart=g.progress=0
}
export function fan(g:Sim) {
  const s=g.state,a=s.airflow,c=s.colony,b=s.bee
  switch(g.stage) {
    case 'start':
      s.steps=['honey','home','heat']
      s.weather.day=.5
      s.weather.heat=1
      s.dew!.on=true
      g.goal('dew',s.dew!.p,'honey',s.dew!.r,'honey',0)
      break
    case 'dew':
      if(!g.act()) return
      b.water=b.nectar=1
      s.dew!.on=false
      g.emit('splash')
      home(g,1)
      break
    case 'home':
      if(g.arrived) g.cross('hive','water')
      break
    case 'water':
      s.crowd.n=12
      for(let k=0;k<3;k++) for(let i=0;i<12;i++) {
        const id=nearest(c,(k-1)*5+(i%4-1.5)*.65,5.5+Math.floor(i/4)*.65)
        setCell(c,id,Cell.Nectar,.5)
      }
      spot(g,true)
      break
    case 'wet':
      if(!g.act()) return
      b.water=b.nectar=1-(++g.index)/2
      g.emit('splash')
      setCell(c,nearest(c,b.p.x,b.p.y),Cell.Nectar,1)
      s.weather.heat-=.1
      if(g.index<2) spot(g,true)
      else {
        g.index=0
        s.steps=['heat','fan','honey']
        spot(g)
      }
      break
    case 'spot':
      if(!g.act()) return
      g.stage='fanning'
      g.timer=0
      s.crowd.n=6
      a.on=true
      a.from.copy(b.p)
      a.to.set((g.index-1)*5,6.3,0)
      faceWall(b.q,a.to.x-b.p.x,a.to.y-b.p.y)
      mode(b,'fan')
      b.wing=1
      g.emit('fanstart')
      break
    case 'fanning': {
      g.timer+=dt
      const hit=pulse(g,8,1.45)
      a.k=.6+.4*(1-s.beat.ring)
      if(!hit) return
      const k=s.beat.count/8
      s.weather.heat=.8*(1-(g.index+k)/3)
      while(g.progress<Math.floor(k*12)) {
        const i=g.progress++,id=nearest(c,a.to.x+(i%4-1.5)*.65,5.5+Math.floor(i/4)*.65)
        setCell(c,id,Cell.Honey)
        g.emit('cap',id,cell.set(cx(id),cy(id),0))
      }
      if(k===1) {
        a.on=false
        s.crowd.n=12
        g.emit('cool')
        if(++g.index===3) { s.step=2; g.win(85,g.hits===24) }
        else spot(g)
      }
    }
  }
}
