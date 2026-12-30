import { B,BN } from '../contract'
import { crackZ,edgeZ,ground,trailX } from '../field'
import { clamp,dt,land,length,PI,place,pose,turn } from './body'
import type { Game } from './game'
export const flakeX=(z:number)=>trailX(z)+1.7*Math.sin((z-61)*.074)
export function initLand(g:Game){
  const b=g.b,l=g.level,s=g.s
  for(let j=1;j<g.n;j++){
    const i=j*BN,k=j>>1,r=4+Math.sqrt(k)*1.14,t=k*2.4
    let x=Math.cos(t)*r+(j%2)*.73,z=Math.sin(t)*r
    if(l===1){
      z=j<82?(j-43)*1.11+g.rand()*.16:269+g.rand()*27
      x=trailX(z)+(j<82?-1.12+g.rand()*.21:(g.rand()-.5)*22)
    }else if(l===6){
      x=((j%19)-9)*.94;z=92+Math.floor(j/19)*1.19+g.rand()*.35
      b[i+B.KIND]=2;b[i+B.SCALE]=.73+g.rand()*.14
    }else if(l===2&&j<=40){x=(j%8-4)*1.1;z=38+Math.floor(j/8)*1.23}
    else if(l===4&&j>g.n-42){z=135+g.rand()*36;x=g.rand()*28-14}
    else if(!l)z=z*.7+18.5
    if(l===2&&j>40&&z>1&&z<44&&Math.abs(x)<3.4)x=(x<0?-1:1)*(3.4+Math.abs(x)*.5)
    place(g,i,x,z,l===6?PI:g.rand()*6.28)
  }
  if(l===1){
    place(g,0,trailX(0),0);place(g,BN,trailX(285),285,PI)
    b[BN+B.MARK]=2;s.next=61;s.lead=20
    b[61*BN+B.MARK]=3
  }else if(l===2){
    place(g,0,0,-12);place(g,BN,0,0,PI)
    b[BN+B.EGG]=1;b[BN+B.MARK]=2
  }else if(l===4){
    place(g,0,0,-9);place(g,BN,3,157,PI);place(g,2*BN,0,-9)
    b[B.EGG]=1;b[2*BN+B.KIND]=1;b[2*BN+B.SCALE]=.001
  }else if(l===6){
    place(g,0,4,92,PI);place(g,BN,4.7,92.6,PI)
    b[BN+B.SCALE]=.8;b[BN+B.MARK]=2
  }else{
    place(g,0,0,0,PI-.45);place(g,BN,.67,.1,PI+.55);b[BN+B.MARK]=2
    for(let j=2;j<Math.min(g.n,2+g.save.kids);j++){
      const i=j*BN
      place(g,i,(j%8-2)*.68-.63,.88+Math.floor(j/8)*.8,PI)
      b[i+B.MARK]=2;b[i+B.KIND]=2;b[i+B.SCALE]=Math.min(1,.79+.06*(g.save.kids-j+2))
    }
  }
}
export function landGoal(g:Game){
  const a=g.guide,s=g.s,b=g.b,k=s.stage
  switch(g.level){
    case 1:
      if(k===0)a.aim(g,0,b[61*BN],b[61*BN+2],1.45)
      else if(k===1)a.aim(g,1,trailX(46),46,1.52,'slide')
      else if(k===2){
        const z=Math.min(s.next,crackZ(g.x)-1.7)
        a.aim(g,1,flakeX(z),z,.6)
      }else if(s.jump>0)a.aim(g,1,g.x,crackZ(g.x)+2,.65,'',9,false,true)
      else if(k===3)a.aim(g,1,g.x,crackZ(g.x)-1.48,.64,'jump',undefined,true,true)
      else if(k===4)a.aim(g,1,trailX(251),251,2)
      else a.aim(g,2,b[BN],b[BN+2],.84)
      break
    case 2:
      if(!k)a.aim(g,0,0,-.57,.58)
      else if(k===1){
        const hot=s.time>=9.6||Math.cos(s.time*PI/1.6)<-.04
        a.aim(g,1,0,g.z+.19,.34,'catch',undefined,true,true,hot)
        g.frame.ring.hot=hot
      }
      else if(k===2){a.aim(g,1,0,s.round?25:12,.9,'hug',undefined,false,s.cool>0,s.cool<=0);const q=g.frame.ring;q.r=.5;if(a.near){q.x=g.x;q.z=g.z}}
      else a.aim(g,2,0,37,1.5,'call')
      break
    case 4:
      if(!k)a.aim(g,0,0,0,.94,'touch',undefined,false,false,s.cool<=0)
      else if(k===1){a.aim(g,1,g.x,g.z,.47,'feed',g.y,true,true);g.frame.ring.r=0}
      else if(k===2){a.aim(g,2,g.x,g.z,.51,'call',g.y,true,true);g.frame.ring.r=0}
      else if(s.round<2)a.aim(g,2,s.round===0?-7:6,s.round===0?46:99,1.4)
      else a.aim(g,2,b[BN],b[BN+2],.87)
      break
    case 6:
      if(!k)a.aim(g,0,4,67,1.3,'slide',undefined,true,false,s.cool<=0)
      else a.aim(g,k,4,edgeZ(4)+.73,k===1?.94:1.9,k===2?'dive':'')
  }
}
function march(g:Game){
  const s=g.s,a=g.guide,b=g.b,k=s.stage
  if(k<2||k===5){
    g.walk(1.85)
    if(k===0&&a.near){b[61*BN+B.MARK]=0;g.go(1)}
    if(k===1&&a.press){g.did('slide');g.go(2);s.speed=3.5;g.emit('puff',g.x,g.y,g.z)}
    if(k===5&&a.near){g.scene('meet',2.1);g.emit('heart',g.x,g.y+1,g.z)}
    return
  }
  const z=g.z,x=g.x
  if(s.jump>0){
    s.jump+=dt
    const t=clamp(s.jump/.97)
    pose(g,0,x,z+dt*10.8,b[3],1,s.startY+Math.sin(t*PI)*1.74)
    b[B.FLIP]=1
    if(t>=1){s.crossed=true;s.jump=0;s.speed=9.6;g.go(4);g.emit('puff',g.x,g.y,g.z)}
    return
  }
  if(k===3&&a.press){
    g.did('jump');s.jump=.001;s.startY=g.y
    if(s.speed<1)s.skill=false
    return
  }
  const slope=ground('march',x,z)-ground('march',x,z+1)
  s.speed=clamp(s.speed+dt*(slope*9-.37),k===3?0:3,11)
  if(k===3&&z>=crackZ(x)-1.55){s.speed=0;return}
  const dz=s.speed*dt,target=trailX(z+3)
  const lateral=clamp((target-x)*.38+a.dx*.84,-.57,.57)
  land(g,x+dz*lateral,z+dz*Math.sqrt(1-lateral*lateral),Math.asin(lateral),1)
  if(k===2){
    if(g.z>=s.next){
      if(Math.abs(flakeX(s.next)-g.x)<1.28){g.emit('good',g.x,g.y+.52,g.z);s.extra++}
      s.next+=8
    }
    if(g.z>=crackZ(g.x)-8.4)g.go(3)
  }else if(k===4&&g.z>247){
    s.speed=0;s.bonus=s.extra>=5;g.go(5)
  }
}
function egg(g:Game){
  const s=g.s,a=g.guide,b=g.b
  if(!s.stage){
    g.walk(1.85)
    if(a.near){
      place(g,0,0,-.59);b[BN+B.EGG]=0;g.go(1)
      g.frame.egg={x:0,y:g.y+.135,z:-.14,roll:0,cold:0,crack:0}
    }
  }else if(s.stage===1){
    const egg=g.frame.egg!,k=.5-.5*Math.cos(s.time*PI/1.6)
    if(s.time>=9.6)b[2]=Math.min(-.49,b[2]+.003)
    egg.z=-.14+k*(g.z+.28);egg.roll=k*2.45;egg.cold=clamp(s.time/12)
    b[B.HEADP]=.51;b[BN+B.HEADP]=.52
    if(a.press){
      g.did('catch');b[B.EGG]=1;g.frame.egg=null;s.bonus=egg.cold<.5;s.skill=s.skill&&s.time<3.2
      g.emit('heart',0,g.y+.9,-.32);g.scene('catch',1.6)
    }
  }else if(s.stage===2){
    // 半路兩陣風：停下來縮低，把蛋蓋好
    b[B.EGG]+=(.35-b[B.EGG])*.04
    const f=g.frame,gust=a.near||s.cool>0
    f.wind+=((gust?.8:.16+s.weather)-f.wind)*.03
    if(a.near&&!s.hit){s.hit=true;g.emit('gust',g.x,g.y,g.z,.7).sec=4}
    b[B.WARM]+=((gust&&s.cool<=0?.3:.9)-b[B.WARM])*.02
    b[B.SNOW]+=((gust?.45:.05)-b[B.SNOW])*.012
    if(s.cool>0){
      s.cool-=dt;b[B.TUCK]+=(1-b[B.TUCK])*.12;b[B.HEADP]=b[B.TUCK]*.7
      if(s.cool<=0){s.hit=false;if(++s.round===2)g.go(3);else g.go(2)}
      return
    }
    b[B.TUCK]+=((a.near?.35:0)-b[B.TUCK])*.08;b[B.HEADP]=b[B.TUCK]*.5
    g.walk(1.35)
    if(a.press){g.did('hug');s.cool=1.9;g.emit('heat',g.x,g.y+.25,g.z);g.emit('heat',g.x,g.y+.5,g.z)}
  }else{
    b[B.TUCK]*=.9;b[B.HEADP]*=.9;b[B.WARM]+=(.9-b[B.WARM])*.02;g.frame.wind+=(.16+s.weather-g.frame.wind)*.02
    const hurry=length(a.dx,a.dz)>.95
    b[B.EGG]+=((hurry?.56:.35)-b[B.EGG])*.04
    g.walk(hurry?1.24:1.3)
    if(a.press){g.did('call');g.call();g.scene('farewell',2.6)}
  }
}
function hatch(g:Game){
  const s=g.s,a=g.guide,b=g.b
  s.cool-=dt
  if(s.stage===0){
    g.walk(1.85)
    b[B.HEADP]=a.near?.4+clamp(s.cool)*.52:0
    b[B.EGG]=.85+.12*Math.sin(g.frame.t*6)
    if(a.press&&s.cool<=0){
      g.did('touch');s.cool=1;s.extra++;g.emit('crack',g.x,g.y+.12,g.z)
      a.reset()
      if(s.extra===3){b[B.EGG]=0;b[2*BN+B.SCALE]=.25;b[2*BN+B.MARK]=2;g.call(2*BN,'chick');g.scene('hatch',1.4)}
    }
  }else if(s.stage===1&&a.press){
    g.did('feed');g.scene('meal',2)
  }else if(s.stage===2&&a.press){
    g.did('call');g.call();g.go(3);s.light=.86
  }else if(s.stage===3){
    s.light-=dt
    if(g.tick%51===0)g.call((3+Math.floor(g.rand()*(g.n-3)))*BN,'other')
    if(s.light<=0){
      s.light=5.8;g.call(BN,'mate');b[BN+B.MARK]=2
      g.emit('heat',a.x,a.y,a.z,1)
    }
    g.walk(1.75)
    if(a.near){
      if(s.time>36)s.bonus=false
      if(++s.round===3){s.skill=s.skill&&g.frame.t<112;g.scene('meet',2.55);g.emit('heart',g.x,g.y+1,g.z)}
      else {b[BN+B.MARK]=0;g.go(2)}
    }
  }
}
export function landPlay(g:Game){
  const s=g.s,a=g.guide
  if(g.level===1)return march(g)
  if(g.level===2)return egg(g)
  if(g.level===4)return hatch(g)
  if(s.stage===0&&a.press&&s.cool<=0){
    g.did('slide');s.speed=4;s.cool=2.3;s.extra++
  }
  s.cool-=dt;s.speed=Math.max(0,s.speed-dt*1.2)
  g.walk(Math.max(1.04,s.speed),s.speed>1.38?1:0)
  if(a.near&&s.stage<2)g.go(s.stage+1)
  else if(a.press&&s.stage===2){
    g.did('launch');s.bonus=s.extra>0;s.skill=s.skill&&s.time<12;g.call();g.scene('sea',9)
  }
}
function follow(g:Game,i:number,x:number,z:number,speed:number,slide=0){
  const b=g.b,dx=x-b[i],dz=z-b[i+2],d=length(dx,dz)
  const k=Math.min(1,speed*dt/(d||1))
  pose(g,i,b[i]+k*dx,b[i+2]+k*dz,d>.04?turn(b[i+3],Math.atan2(dx,dz)):b[i+3],slide)
}
function procession(g:Game,j:number,i:number){
  const b=g.b,z=b[i+2],seed=b[i+B.SEED],front=j===61
  let speed=front&&g.s.stage===0?Math.min(.68,Math.max(0,29-z)):1.2+seed*.53
  if(!front&&Math.sin(g.frame.t*.91+seed*38)>.97)speed=0
  let slide=z>=46&&z<250||!front&&seed>.82&&z<26
  if(z>46&&z<250)speed=clamp(2+(z-46)*.48,2,10.5)
  if(j<81)speed=Math.min(speed,Math.max(0,(b[i+BN+2]-z-.82)*20))
  const nz=z+speed*dt,x=trailX(nz)-1.13+.15*seed
  const arc=clamp(1-Math.abs(nz-crackZ(x))/4.6)
  pose(g,i,x,nz,Math.atan2(trailX(nz+1)-trailX(nz),1),slide?1:0,
    arc?9+1.6*Math.sin(arc*PI*.5):ground('march',x,nz))
  b[i+B.HEADY]=speed?0:Math.sin(g.frame.t*2)
}
function children(g:Game,j:number,i:number){
  // 每排交錯起跳，最後一排留到遠景收尾。後排先走到冰緣再跳。
  const b=g.b,s=g.s,own=j===1,seed=b[i+B.SEED],sea=g.film==='sea',x=4+(own?.66:((j-2)*11%29-14)*.61)
  const row=own?0:Math.floor((j-2)/29),edge=edgeZ(x)+.48
  const interval=7.58/Math.max(1,g.n-2)
  const delay=own?.68:1.34+(j-2)*interval+seed*.07
  if(sea&&s.filmT>=delay){
    const t=s.filmT-delay,z=edge-t*(3.9+seed*.65),arc=z*.92+seed*6.3,late=s.filmT>5.6&&t>1.6
    const y=t<.88?.93+2.48*t-5.82*t*t:late?.95*Math.sin(arc)-.42:-1.4-1.5*Math.min(1,(t-.88)*.9)+.35*Math.sin(t*2+seed*6)
    if(t>=.67&&t<.67+dt)g.emit('splash',x,0,z,s.filmT>5.6?.88:.62).up=false
    if(late&&b[i+1]>=0&&y<0&&seed<.4)g.emit('splash',x,0,z,.3).up=false
    b[i]=x;b[i+1]=y;b[i+2]=z;b[i+3]=PI;b[i+B.PITCH]=late?1.571+.75*Math.cos(arc):t<1.5?clamp(t*3,0,2.12):2.12+(1.55-2.12)*clamp((t-1.5)*2)
    // 轉回岸上後，別讓水面下看不見的泡泡占滿水花粒子池。
    if(g.frame.under&&t>.8&&t<2.4&&g.tick%5===j%5)g.emit('bubbles',x,y,z,.5)
    b[i+B.FLIP]=.92;b[i+B.FLAP]=Math.sin(t*17)*.73;b[i+B.GAIT]=0
  }else{
    const z=sea?edge+.55*Math.min(row,(delay-s.filmT)/(29*interval)):Math.max(edge+.55*row,g.z+.56+row*.83)
    const toX=own&&!sea?g.x+.69:x
    follow(g,i,toX,z,own||sea?4.2:2.7,b[B.PITCH]>.65?1:0)
    if(g.s.stage===2)b[i+B.HEADY]=own?1.1:Math.sin(g.frame.t*4+j)*.54
  }
}
export function crowd(g:Game){
  const b=g.b,l=g.level,s=g.s,t=g.frame.t
  if(l===6&&g.mode==='win')return // 結算底圖停在入水途中，別把泳姿切回站姿。
  for(let j=1;j<g.n;j++){
    const i=j*BN
    if(j===g.older){follow(g,i,g.x+.82,g.z+(l===1?-.6:.8),11,b[B.PITCH]>.6?1:0);continue}
    if(l===1&&j>=2&&j<=81){procession(g,j,i);continue}
    if(l===6){children(g,j,i);continue}
    if(l===2&&j<=40&&s.stage>=2){
      const x=j===1?0:(j%8-4)*1.1
      follow(g,i,x,j===1?Math.max(43,g.z+6):Math.max(44,g.z+8)+Math.floor(j/8)*1.23,j===1?1.52:.19)
    }else if(l===4&&j===2){
      const sc=b[i+B.SCALE],eat=g.film==='meal',q=.19+sc*.12
      b[i]=g.x+Math.sin(b[3])*q;b[i+2]=g.z+Math.cos(b[3])*q;b[i+1]=g.y+.045
      b[i+3]=b[3]+(eat?2.2:.35*Math.sin(t*.9));b[i+B.HEADP]=eat?-.75:-.18+.22*Math.sin(t*2.3);b[i+B.HEADY]=eat?0:.5*Math.sin(t*1.3)
    }else if(l===4&&j===1&&s.round===2&&s.stage===3)follow(g,i,g.x,g.z,.92)
    else if(l===4&&j>g.n-42&&t>j%27)follow(g,i,b[i],8+j%15,1.18)
    else if(!l&&j===1){
      b[B.HEADY]=Math.sin(t*.64)*.44;b[i+B.HEADY]=-b[B.HEADY]
      b[B.HEADP]=b[i+B.HEADP]=clamp(Math.sin(t*.85)*3-1.95)*.58
      b[B.FLIP]=b[i+B.FLIP]=.13+clamp(Math.sin(t*1.21)*4-3)*.68
      b[B.FLAP]=b[i+B.FLAP]=Math.sin(t*12)*b[B.FLIP]
    }else if(j>1&&j%4===g.tick%4)b[i+B.HEADY]=Math.sin(t*.86+j)*.66
  }
}
export function landFilm(g:Game){
  const s=g.s,b=g.b,t=s.filmT,f=g.frame,done=t>=s.filmEnd
  switch(g.film){
    case 'aurora':
      f.mood2='aurora';f.moodK=clamp(t/4);f.wind=clamp(.36-t*.24)
      b[B.GAIT]=0;b[B.TUCK]=1-.82*clamp(t/2)
      b[B.HEADY]=0;b[B.HEADP]=.92*clamp((t-6.3)/1.05)
      b[B.EGG]=.35+.65*clamp((t-5.9)/.7)
      if(t>=7.4&&t<7.4+dt)g.emit('crack',g.x,g.y+.2,g.z)
      break
    case 'meet':
      b[3]=turn(b[3],Math.atan2(b[BN]-g.x,b[BN+2]-g.z))
      b[BN+3]=turn(b[BN+3],b[3]+PI)
      b[B.HEADP]=b[BN+B.HEADP]=clamp(t*1.8)*.62
      b[B.GAIT]=b[BN+B.GAIT]=0
      break
    case 'catch':
      b[B.EGG]=1-.65*clamp(t/1.35);b[B.HEADP]=b[BN+B.HEADP]=.52*clamp(1-t)
      if(done){s.film='';g.go(2);return}
      break
    case 'hatch':
      b[B.HEADP]=.83
      if(done){s.film='';g.go(1);return}
      break
    case 'meal':
      b[B.HEADP]=1.1*Math.sin(t*PI/2);b[B.TUCK]=Math.sin(t*PI/2)*.92
      b[2*BN+B.SCALE]=.25+.05*t
      if(t>=1&&t<1+dt){g.emit('heart',g.x,g.y+.55,g.z);g.call(2*BN,'chick')}
      if(done){s.film='';g.go(2);return}
      break
    case 'sea':
      f.under=t>2.3&&t<5.6
      b[B.HEADY]=Math.sin(t*2)*.6
      if(t>=.42&&t<.42+dt)g.call(BN,'chick')
      break
  }
  if(done)g.end()
}

