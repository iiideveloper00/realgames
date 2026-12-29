import { LM, ground } from '../../world/land'
import { doAt, go, sat, DT, type Level } from '../level'
import { reach, turn, walk } from '../herd'

const push=doAt(0,'snag',LM.snag,3.3,3.15),baby=doAt(2,'baby',[-62,-170],3.4,3.15)
export const rain:Level={
  title:'大雨',sky:'storm',start:[9,-146],steps:['snag','tree','baby'],big:7,ending:13,
  cues:[go(0,'snag',[1,-150],1.6,1.2),push,push,push,go(1,'tree',LM.tree,5.4,1.8),baby,baby,baby],
  setup(g){
    g.place(1,5.5,-145,2.9);g.place(8,...baby.at,1.1)
    g.el(8).lie=1;g.prop('snag',...LM.snag)
    g.animal('egret',-33,-163)
    for(let i=0;i<11;i++)g.animal(i%2?'zebra':'impala',30+i%4*3,-150-(i%3)*3-(i&1)*17,.9+(i%4)*.05).on=false
    for(let i=9;i<17;i++)g.place(i,-100-(i%4)*3,-172+(i<13?1:-1)*(21+(i%3)*4),1.4)
  },
  enter(g){
    if(g.index>3)g.props[0].lean=1
    if(g.index>=5)g.el(8).lie=g.index===7?.58:1
  },
  frame(g){
    const p=g.p,b=g.herd.hold(8)
    if(g.index===0){
      const a=g.herd.hold(1)
      if(g.age<2){p.bone('head',g.tmp);reach(a,g.tmp[0],g.tmp[1],g.tmp[2]);a.lookPitch=.18}
      else walk(a,6,-141,1.1)
    }
    // The other animals smell the rain too and race past.
    for(let j=1;j<g.beasts.length;j++){
      const b=g.beasts[j]
      if(g.index<4||g.index===4&&g.age<1+j*.22)continue
      if(!b.on){b.on=true;b.x=p.x+17+j%4*2;b.z=p.z+(j%2?-1:1)*(6+j%3*2.2)}
      const gx=LM.tree[0]-24+j*5,gz=LM.tree[1]+(j%2?-15:15)-j%3*2,d=Math.hypot(gx-b.x,gz-b.z)
      if(d>1.5){
        const a=Math.atan2(gx-b.x,gz-b.z);b.act='run';b.speed=8.2;b.yaw=a
        b.x+=Math.sin(a)*8.2*DT;b.z+=Math.cos(a)*8.2*DT
        if((g.frame+j*7)%23===0)g.emit('dust',b.x,b.y,b.z,.7)
      }else{b.act='drink';b.speed=0}
      b.y=ground(b.x,b.z)
    }
    if(g.index===4&&g.frame%277===0)g.sound?.('rumble',.48)
    if(g.index>=5)g.aim(b.x,b.z,.84)
  },
  begin(g){
    if(g.index>=1&&g.index<=3)g.sound?.(g.index===3?'fall':'snap')
    if(g.index>=5)g.sound?.('rumble')
  },
  act(g,u){
    const p=g.p,i=g.index
    if(i>=1&&i<=3){
      p.pitch=.26*Math.sin(Math.PI*u);p.trunk.act='curl'
      g.props[0].lean=i===3?sat(u*1.3)**2:.09*i*Math.sin(Math.PI*u)
      g.cam.shake=i*.01*Math.sin(Math.PI*u)
      if(g.frame%7===0)g.emit('leaf',LM.snag[0],ground(...LM.snag)+2,LM.snag[1],1.5)
    }
    if(i>=5){
      const b=g.el(8)
      reach(p,b.x,b.y+.52+u*.32,b.z)
      b.lie=i===5?1-.62*Math.sin(u*Math.PI):i===6?1-.42*u:.58*(1-u)
      b.rock=.3*Math.sin(u*10);b.roll=.065*Math.sin(37*u)
      if(i===5&&u>.78&&!g.state[0]){g.state[0]=1;g.sound?.('sneeze')}
    }
  },
  end(g,t){
    const b=g.herd.hold(8),m=g.mood
    if(t===0){
      g.add('newborn');g.sound?.('thunder');g.emit('ripple',b.x,b.y,b.z)
      // One local adult remains outside the closing shot, eight visitors enter it.
      g.actors[7].on=false
      for(let j=9;j<17;j++)g.actors[j].on=true
    }
    m.rain=sat(t/2.2);m.bloom[0]=b.x;m.bloom[1]=b.z;m.bloom[2]=200*sat(t/7)
    m.green=.18+.82*sat(t/7);if(t>5)m.sky='clear'
    for(let i=0;i<17;i++){
      const e=g.herd.hold(i)
      if(i>=9){
        const a=-1.9+(i-12.5)*.36,r=8+i%3*2.6,x=b.x+Math.sin(a)*r,z=b.z+Math.cos(a)*r
        if(Math.hypot(x-e.x,z-e.z)>.7)walk(e,x,z,3.4,.5)
        else turn(e,Math.atan2(b.x-e.x,b.z-e.z))
      }
      else if(i!==8)turn(e,Math.atan2(b.x-e.x,b.z-e.z))
      e.trunk.act='up';e.alert=.72
    }
    if(g.frame%75===0)g.sound?.('rumble')
  }
}
export const roam:Level={
  title:'雨後的家',sky:'clear',start:[-60,-172],steps:['drink','dig','tree'],big:0,ending:0,
  cues:[doAt(0,'drink',[-72,65],2),doAt(1,'dig',LM.dig,2.4),go(2,'tree',LM.tree,4),doAt(0,'listen',LM.knoll,2)],
  setup(g){g.animal('egret',-74,67)},
  begin(g){g.sound?.(g.index===0?'suck':g.index===1?'mud':'call')},
  act(g,u){
    const p=g.p
    p.trunk.act=g.index===2?'up':u<.65?'ground':'mouth'
    if(g.index===3)g.emit('rumble',p.x,p.y,p.z)
    if(g.index===1&&g.wells.length)g.wells[0].level=ground(...LM.dig)+.58+.08*u
  }
}
