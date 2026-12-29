import { ground, LM } from '../../world/land'
import { go, doAt, sat, type Level } from '../level'
import { reach, turn, walk } from '../herd'

const twig=doAt(2,'twig',LM.twig,1.48,1.04)
export const birth:Level={
  title:'站起來',sky:'dawn',start:LM.birth,steps:['stand','mom','twig'],big:5,ending:8,
  cues:[go(0,'stand',[-149,127],2,4.8),go(0,'stand',[-149,127],2,5.1),
    go(1,'mom',LM.mom,2.9,5.6),twig,twig,{...twig,duration:2.3}],
  setup(g){
    g.place(1,-148.4,129.2,-.7);g.place(2,...LM.mom,-2.25);g.place(3,-151.4,127.5,1.4)
    g.prop('twig',...LM.twig);g.animal('egret',-144,121)
  },
  enter(g){
    g.p.lie=g.index<2?1:0
    if(g.index>=3){
      const o=g.props[0];o.held=-1;o.x=LM.twig[0]+(g.index===4?.22:0);o.z=LM.twig[1]
      o.y=ground(o.x,o.z)+.04;g.aim(o.x,o.z,.1)
    }
  },
  frame(g){
    const p=g.p,i=g.index
    if(i<3){
      const m=g.herd.hold(2)
      if(i<2){g.herd.hold(1);g.herd.hold(3)}
      else{
        const d=g.distance
        if(!g.acting)turn(m,Math.atan2(p.x-m.x,p.z-m.z))
        if(d<4){m.lookPitch=.35;reach(m,p.x,p.y+.8,p.z)}
        p.roll=.07*Math.sin(g.time*5)+.26*Math.exp(-((d-7)**2)*3)
        p.rock=.32*Math.exp(-((d-7)**2)*6)
      }
    }
    if(i>2 && g.acting)for(let j=1;j<=3;j++){
      const q=g.herd.hold(j);turn(q,Math.atan2(p.x-q.x,p.z-q.z));q.alert=.5
    }
  },
  act(g,u){
    const p=g.p,m=g.el(2),o=g.props[0]
    if(g.index<2){
      p.lie=g.index===0?1-.61*Math.sin(Math.PI*sat(u*1.22)):1-sat(u*1.12)
      p.rock=(.36*Math.sin(u*10)+.052*Math.sin(u*82))*Math.sin(Math.PI*u)
      p.roll=.075*Math.sin(u*47);p.shut=g.index===0&&u>.77?1:0
      if(g.index===0&&u>.78&&!g.state[0]){g.state[0]=1;g.sound?.('sneeze');g.emit('dust',p.x,p.y,p.z)}
    }else if(g.index===2){
      g.under=true
      turn(m,-2.36)
      walk(p,m.x+1.75,m.z-1.86,1.08)
      m.lookPitch=.42;reach(m,p.x,p.y+.74,p.z)
    }else if(g.index===3){
      p.trunk.act=u<.55?'flail':'mouth';p.shut=u>.46&&u<.8?1:0;p.alert=p.shut
      if(u>.48&&!g.state[1]){g.state[1]=1;p.trunk.kick(15,-5);g.sound?.('sneeze')}
      o.x=LM.twig[0]+sat((u-.5)*2)*.22;o.y=ground(o.x,o.z)+.05
    }else{
      p.trunk.act=u<.48||g.index===4?'curl':'up';p.trunk.hold=1
      if(u>.12)o.held=0
      if(g.index===4&&u>.64){o.held=-1;o.y=Math.max(ground(o.x,o.z)+.04,o.y-.07);p.trunk.hold=0}
    }
  },
  finish(g){
    if(g.index===2)g.under=false
    if(g.index===5)g.sound?.('rumble')
  },
  end(g,t){
    g.p.trunk.act='up';g.p.trunk.hold=1
    for(let i=1;i<=3;i++){
      const e=g.herd.hold(i);e.trunk.act='up'
      if(t>1.3)walk(e,LM.grass0[0]+i*2,LM.grass0[1],1.16)
      if(Math.abs(t-i*.6)<.0084)g.sound?.('rumble')
    }
  }
}
