import { ground, LM } from '../../world/land'
import { doAt, go, sat, DT, type Level } from '../level'
import { turn, walk, reach } from '../herd'

const [x,z]=LM.ring
const ids=[1,2,3,5,7]
const gap=[.628,4.398,1.885]
const guard=gap.map(a=>doAt(1,'sand',[x+Math.sin(a)*3.15,z+Math.cos(a)*3.15],1.1,3.7))
export const ring:Level={
  title:'圍成一圈',sky:'dusk',start:[x-17,z-21],steps:['ring','sand','charge'],big:4,ending:8,
  cues:[go(0,'ring',LM.ring,1.45,2.4),...guard,doAt(2,'charge',[x,z+2.9],1.6,3.6)],
  setup(g){
    g.place(4,x+1,z-.7,2.4)
    // An older visitor guards the fifth gap, then leaves with the lions.
    g.actors[7].on=true
    for(let i=0;i<5;i++){
      const a=i*Math.PI*.4
      g.place(ids[i],x+Math.sin(a)*7,z+Math.cos(a)*7,a)
    }
    for(let i=0;i<3;i++)g.animal('lion',x+11*Math.sin(gap[i]),z+11*Math.cos(gap[i]))
  },
  enter(g){
    for(let i=0;i<3;i++)g.beasts[i].on=true
    if(g.index>0&&g.index<4){g.face=g.beasts[g.index-1];g.view=.72;g.sound?.('lion')}
    if(g.index===4)g.view=.9
  },
  frame(g){
    const bro=g.herd.hold(4);bro.roll=.04*Math.sin(g.time*27)
    for(let i=0;i<5;i++){
      const a=i*Math.PI*.4,id=ids[i],r=g.index===4&&i===0?10:4.2
      const e=g.herd.hold(id)
      const dx=x+Math.sin(a)*r,dz=z+Math.cos(a)*r
      if(i===0&&g.index===4){
        walk(e,dx,dz,g.age<1?.86:3)
        if(g.frame%5===0)g.emit('dust',e.x,e.y,e.z,2)
      }else{
        const k=Math.min(1,.02/(Math.hypot(dx-e.x,dz-e.z)||1))
        e.x+=(dx-e.x)*k;e.z+=(dz-e.z)*k;turn(e,a)
      }
      e.alert=1
    }
    for(let i=0;i<3;i++){
      const b=g.beasts[i],active=g.index===i+1
      const a=gap[i]+(active?0:.5*Math.sin(g.time*.35+i)),r=active?10.5-3.6*sat(g.age/3)+6*sat(g.action/2):10.5+Math.sin(i+g.time*.4)
      b.act=active&&g.acting?'flee':'crouch';b.speed=active?1.7:.7
      b.x=x+Math.sin(a)*r;b.z=z+Math.cos(a)*r;b.y=ground(b.x,b.z)
      b.yaw=a+(b.act==='flee'?.44*Math.sin(g.action*24):Math.PI)
      if(g.index===4)b.on=true
    }
  },
  begin(g){
    if(g.index===4){g.sound?.('roar');return}
    if(!g.index)return
    const a=gap[g.index-1],p=g.p
    g.sound?.('sand')
    g.emit('sand',p.x,p.y+.56,p.z,2,Math.sin(a)*4,2,Math.cos(a)*4)
    p.trunk.kick(9,4)
  },
  act(g,u){
    if(g.index===4){g.p.trunk.act='up';g.p.jaw=1;g.p.alert=1;g.cam.shake=.03*(1-u)}
    else if(g.index){
      const e=g.helping?g.el(ids[g.index-1]):g.p
      e.trunk.act=u<.2?'ground':'up';e.rock=.22*Math.sin(u*Math.PI*2)
      if(g.helping&&u<.4)g.emit('dust',e.x,e.y,e.z,1)
    }
  },
  end(g,t){
    for(const b of g.beasts){b.act='flee';b.speed=5;b.yaw=Math.atan2(b.x-x,b.z-z)
      b.x+=Math.sin(b.yaw)*DT*5;b.z+=Math.cos(b.yaw)*DT*5;b.y=ground(b.x,b.z)}
    for(let i=0;i<5;i++){
      const q=g.herd.hold(ids[i]);walk(q,x,z,1.65,2.7)
      if(t>2)reach(q,g.p.x,g.p.y+.8,g.p.z)
    }
    if(t>6)g.actors[7].on=false
  }
}
