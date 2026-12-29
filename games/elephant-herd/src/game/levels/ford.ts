import { LM, depthAt } from '../../world/land'
import { doAt, go, type Level } from '../level'
import { reach, turn, walk } from '../herd'
const order=[4,6,5,1],line=[49,55,44,60]
const pushes=order.map((_,i)=>doAt(2,'push',[line[i],-104.2],2.25,3.35))
export const ford:Level={
  title:'過河',sky:'cloudy',start:[60,-67],steps:['wade','lift','push'],big:6,ending:8.5,
  cues:[go(0,'wade',LM.fordN,1.55,2.2),doAt(1,'lift',[55,-94],2.65,2.2),go(1,'lift',LM.fordS,2.4,1.5),...pushes],
  setup(g){
    g.place(1,61,-80,Math.PI);g.place(4,55,-94,3);g.place(6,59,-82,3)
    g.animal('egret',59,-78)
  },
  frame(g){
    const i=g.index,p=g.p,b=g.herd.hold(4)
    if(i<3){
      g.herd.lead(1,62,-97,1.48)
      g.herd.lead(2,62,-90,2);g.herd.lead(7,62,-94,2)
      if(i<2){b.roll=.26*Math.sin(g.time*4);b.trunk.act='up'}
      if(i===1)g.aim(b.x,b.z,1.15)
      if(i===2){
        walk(b,p.x-1.3,p.z-1.22,1.9)
        reach(p,b.x,b.y+.9,b.z);p.trunk.hold=.52
      }
      if(depthAt(p.x,p.z)>.65&&i!==2)p.trunk.act='up'
      if(i===2&&p.z< -89){
        g.herd.lead(1,60,-106,2.7);g.herd.lead(5,44,-106,2.7);g.herd.lead(6,55,-106,2.7)
      }
    }else{
      for(let j=0;j<4;j++){
        const done=i>3+j,active=i===3+j,e=g.herd.hold(order[j])
        const z=done?-115.5:-106.3+.34*Math.sin(g.time*3+j)
        if(active&&g.acting)continue
        walk(e,line[j],z,2.45,.1)
        if(!done)e.pitch=.1*Math.sin(g.time*4)
        else if(e.z< -112){turn(e,Math.atan2(p.x-e.x,p.z-e.z));e.lookPitch=.3;if(j===i-4)reach(e,p.x,p.y+2.4*p.S,p.z)}
        if(active)g.aim(e.x,e.z+1.5,.62)
      }
      g.herd.lead(7,63,i===6?-104.5:-102,3)
    }
  },
  begin(g){g.sound?.(g.index<3?'splash':'rumble')},
  act(g,u){
    const i=g.index,p=g.p
    if(i===1){const b=g.el(4);reach(p,b.x,b.y+.84,b.z);p.trunk.hold=u}
    if(i<3)return
    const e=g.el(order[i-3])
    p.pitch=.28*Math.sin(Math.PI*u);p.trunk.act='curl';e.pitch=-.2
    e.z-=.039;p.z-=.011
    if(i===6){g.el(7).pitch=p.pitch;g.el(7).z-=.034}
    if(g.frame%5===0)g.emit('mud',e.x,e.y,e.z,1.35,0,2,2)
    g.cam.shake=.018*Math.sin(Math.PI*u)
  },
  end(g,t){
    for(let i=0;i<8;i++){
      const e=g.herd.hold(i)
      // The player climbs last, met by a wall of trunks.
      if(i===0){walk(e,54,-112.5,1.5);e.alert=.6;e.trunk.act='up';continue}
      const x=42+i*3.3+(i>3?2:0),z=-116-(i%3)
      if(Math.hypot(x-e.x,z-e.z)>.8)walk(e,x,z,2.6)
      else{turn(e,Math.atan2(g.p.x-e.x,g.p.z-e.z));reach(e,g.p.x,g.p.y+2.4*g.p.S,g.p.z)}
      e.alert=1
      if(Math.abs(t-i*.56)<.0083)g.sound?.(i%2?'trumpet':'rumble')
    }
  }
}
