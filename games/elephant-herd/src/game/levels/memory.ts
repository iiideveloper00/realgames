import { LM, ground, dent } from '../../world/land'
import { go, doAt, sat, DT, type Level } from '../level'
import { walk, reach } from '../herd'
const listen=doAt(0,'listen',LM.knoll,1.8,2.55),dig=doAt(2,'dig',LM.dig,2.2,2.15)
const [x,z]=LM.dig
export const memory:Level={
  title:'奶奶的記憶',sky:'dry',start:[63,55],steps:['listen','family','dig'],big:7,ending:8,
  cues:[go(0,'listen',LM.knoll,1.65),listen,listen,listen,go(1,'family',LM.lost,2,3.6),dig,dig,dig],
  setup(g){
    g.place(1,67,58,.99);g.place(6,LM.lost[0]+2,LM.lost[1],-2);g.place(7,LM.lost[0]+1,LM.lost[1]+3,-2)
    g.add('aunt')
    for(let i=0;i<12;i++){
      const a=i*2.4,r=8+i%3
      g.animal(i%3===0?'zebra':i%3===1?'impala':'egret',x+r*Math.sin(a),z+r*Math.cos(a),.85+(i%4)*.07)
    }
    // A few graze on the way and bound off when the family arrives.
    for(let i=0;i<3;i++)g.animal('impala',121+i*4,56-i*3,.9+i*.06)
  },
  enter(g){
    if(g.index>4){
      g.add('cousin');g.add('friend')
      // Reconstruct digs completed before a reload without deepening an existing well.
      const completed=g.index-5
      if(!g.wells.length && g.excavated<completed){
        dent(x,z,3,(completed-g.excavated)*.3);g.excavated=completed;g.dirt(x,z,4)
      }
    }
  },
  frame(g){
    if(g.index<4)g.herd.lead(1,76,64,1.6)
    if(g.index<=4)for(let j=6;j<=7;j++){
      const e=g.herd.hold(j),p=g.p
      if(g.index===4&&g.distance<11){
        e.alert=.7+.3*Math.sin(g.time*9)
        walk(e,p.x+(j===6?-1:1),p.z,2.8,1.9)
        reach(e,p.x,p.y+1.25,p.z)
      }
    }
    if(g.index===4&&g.frame%90===0)g.emit('rumble',LM.lost[0],ground(...LM.lost),LM.lost[1],2)
    g.mood.hush=Math.max(0,g.mood.hush-.02)
    for(let i=12;i<15;i++){
      const b=g.beasts[i]
      if(b.act==='stand'&&Math.hypot(b.x-g.p.x,b.z-g.p.z)<13)b.act='run'
      if(b.act==='run'){
        b.yaw=1.2+i*.2;b.speed=8;b.x+=Math.sin(b.yaw)*8*DT;b.z+=Math.cos(b.yaw)*8*DT;b.y=ground(b.x,b.z)
        if(Math.hypot(b.x-g.p.x,b.z-g.p.z)>45)b.act='drink'
      }
    }
  },
  begin(g){
    if(g.index===4)g.sound?.('rumble')
    else if(g.index>4)g.sound?.('mud')
    else if(g.index)g.sound?.('call')
  },
  act(g,u){
    const p=g.p,i=g.index
    if(i>0&&i<4){
      p.trunk.act='ground';p.lookPitch=.34;g.mood.hush=Math.min(1,Math.sin(u*Math.PI)*1.7)
      const d=(1-u)*(6+9*i),a=p.x+d*.915,b=p.z+d*.403
      if(g.frame%13===0)g.emit('rumble',a,ground(a,b),b,i*.65)
    }else if(i===4){
      g.el(7).tip(g.tmp);reach(p,g.tmp[0],g.tmp[1],g.tmp[2]);p.trunk.hold=.6
    }else if(i>4){
      p.trunk.act=u<.52?'ground':'curl';p.rock=.21*Math.sin(u*Math.PI*4)
      if(g.frame%6===0)g.emit('mud',x,ground(x,z),z,1,1,2,-1)
      if(u>.44&&g.state[i]===0){
        g.state[i]=1
        if(!g.save.wells.length&&g.excavated<i-4){dent(x,z,3,.3);g.excavated++;g.dirt(x,z,4)}
      }
    }
  },
  finish(g){
    // The hole turns dark and damp first; water only comes with the last scoop.
    if(g.index<5||g.save.wells.length)return
    const level=ground(x,z)+(g.index===5?-.3:.02)
    if(!g.wells.length)g.wells.push({x,z,r:3,level})
    g.wells[0].level=level;g.wells[0].r=g.index===5?1.5:g.index===6?2.2:3
    if(g.index===7)g.save.wells.push({x,z,r:3,level:level+.6})
  },
  end(g,t){
    const w=g.wells[0];w.level=ground(x,z)+sat(t/4)*.58
    if(g.frame%47===0){const b=g.beasts[(g.frame/47|0)%Math.max(1,g.beasts.length)],h=b?Math.atan2(b.x-x,b.z-z):Math.atan2(g.p.x-x,g.p.z-z);g.emit('ripple',x+Math.sin(h)*1.9,w.level,z+Math.cos(h)*1.9,.1)}
    for(let i=0;i<g.beasts.length;i++){
      // Everyone finds a place around the rim, leaving the digger's side free.
      const b=g.beasts[i],n=g.beasts.length,h=Math.atan2(g.p.x-x,g.p.z-z)+1.05+(i+.5)/n*4.18
      const r=b.kind==='egret'?2.7:b.kind==='zebra'?4.1:3.6,tx=x+Math.sin(h)*r,tz=z+Math.cos(h)*r
      const far=Math.hypot(tx-b.x,tz-b.z)>.35,a=b.yaw=far?Math.atan2(tx-b.x,tz-b.z):h+Math.PI
      if(t<(i%3===0?1.5:0))continue
      b.speed=far?2.3:0;b.act=b.speed?'walk':'drink'
      b.x+=Math.sin(a)*b.speed*DT;b.z+=Math.cos(a)*b.speed*DT;b.y=ground(b.x,b.z)
    }
  }
}
