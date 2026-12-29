import { LM } from '../../world/land'
import { doAt, go, dist, type Level } from '../level'
import { reach, walk, turn } from '../herd'
import type { Game } from '../game'

const pool=[-71.6,65] as const, bird=[-99,84] as const, bank=[-76,71] as const
const sip=doAt(1,'suck',pool,.62,2.35)
function spray(g:Game,from:number,to:number){
  const a=g.el(from),b=g.el(to)
  turn(a,Math.atan2(b.x-a.x,b.z-a.z));a.trunk.act='hose';a.tip(g.tmp)
  if(g.frame%4===0)g.emit('spray',g.tmp[0],g.tmp[1],g.tmp[2],1,(b.x-a.x)*1.6,3.6,(b.z-a.z)*1.6)
  g.actors[to].wet=1
}
export const pond:Level={
  title:'牽尾巴',sky:'morning',start:LM.grass0,steps:['tail','suck','spray'],big:7,ending:9,
  cues:[doAt(0,'tail',[-119,94],1.3),go(0,'tail',bird,1.4,1.8),doAt(0,'tail',bird,1.3),
    go(0,'tail',bank,1.3,1.15),sip,sip,doAt(2,'spray',[-78,66],2.45,3.4),doAt(2,'spray',[-72,74],3,2.2)],
  setup(g){
    g.place(3,-118,93.6,2.06);g.animal('egret',...bird);g.animal('egret',-77,71)
  },
  enter(g){
    if(g.index>=2)g.beasts[0].act='fly'
    if(g.index===4)g.sound?.('water')
    if(g.index===4||g.index===5)g.face={x:LM.pond[0],z:LM.pond[1]}
  },
  frame(g){
    const i=g.index,p=g.p,s=g.herd.hold(3)
    if(i===0||i===2){
      g.aim(s.x-Math.sin(s.yaw)*1.1,s.z-Math.cos(s.yaw)*1.1,.62)
    }else if(i===1||i===3){
      const at=i===1?bird:bank
      if(dist(s,p)<3.3&&!g.acting)walk(s,at[0]+1.9,at[1]-1,1.37)
      if(dist(s,p)>3.4 && !g.acting)walk(s,p.x,p.z,1.8,2.25)
      s.tailTip(g.tmp)
      reach(p,g.tmp[0],g.tmp[1],g.tmp[2]);p.trunk.hold=1
      if(g.acting&&i===1){p.trunk.act='flail';p.alert=1;p.roll=.13*Math.sin(g.action*9)}
    }else{
      walk(s,-78,66,1.65)
      const m=g.herd.lead(2,-72,74,2.5)
      if(i>=6){const a=i===6?s:m;g.aim(a.x,a.z,2.6*a.S)}
    }
  },
  begin(g){
    if(g.index===1){g.beasts[0].act='fly';g.sound?.('trumpet')}
    if(g.index>=4)g.sound?.(g.index<6?'suck':'spray')
  },
  act(g,u){
    const i=g.index,p=g.p
    if(i===0||i===2){g.el(3).tailTip(g.tmp);reach(p,g.tmp[0],g.tmp[1],g.tmp[2]);p.trunk.hold=u}
    if(i===4||i===5){
      p.trunk.act=u<.55?'ground':i===4?'back':'curl'
      if(i===4&&u>.55){p.shut=1;g.me.wet=1;if(g.frame%7===0)g.emit('splash',p.x-Math.sin(p.yaw)*.25,p.y+.95,p.z-Math.cos(p.yaw)*.25,.7)
        if(!g.state[0]){g.state[0]=1;g.sound?.('sneeze')}}
    }
    if(i===6){if(u<.52)spray(g,0,3);else spray(g,3,0)}
    if(i===7)spray(g,0,2)
  },
  end(g,t){
    const m=g.herd.hold(2)
    if(t<5){
      g.herd.hold(3);spray(g,2,3);spray(g,3,0);spray(g,0,2)
      if(g.frame%66===0)g.sound?.('spray')
    }else{
      if(!g.actors[4].on){g.actors[4].on=true;g.place(4,m.x+1.28,m.z,m.yaw);g.sound?.('rumble')}
      const b=g.herd.hold(4);b.lie=Math.max(0,1-(t-5)*.52);reach(m,b.x,b.y+.7,b.z)
    }
  }
}
