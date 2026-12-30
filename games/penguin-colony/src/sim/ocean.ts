import { B, BN } from '../contract'
import { ceiling,edgeZ,ground,HOLES,seaFloor } from '../field'
import { clamp,dt,length,PI,place,pose,turn } from './body'
import type { Game } from './game'

const hole=HOLES[0]
// 畫面右方為正，與下方側游時的世界座標方向相反。
export const dodgeSide=(round:number)=>round%2?-1:1
export class Ocean {
  vx=new Float32Array(180);vy=new Float32Array(180);vz=new Float32Array(180)
  center=new Float32Array(9);lead=-1; school=0
  sealX=0;sealZ=0;sealY=0
  private seal={x:0,y:0,z:0,yaw:0,pitch:0,roll:0,phase:0,bite:0,warn:0}
  init(g:Game){
    this.lead=-1;this.school=0
    place(g,0,0,7,PI)
    for(let j=1;j<g.n;j++){
      const x=g.rand()*36-18
      place(g,j*BN,x,edgeZ(x)+3+g.rand()*20,PI)
    }
    g.b[BN+B.KIND]=1;g.b[BN+B.SCALE]=.6;g.b[BN+B.MARK]=2
    place(g,BN,2,54,PI)
    const a=g.frame.fish.data
    for(let j=0;j<180;j++){
      const k=Math.floor(j/60),i=6*j
      a[i]=[3,-26,16][k]+g.rand()*16-8
      a[i+1]=-6.5-k*.8+g.rand()*4-2
      a[i+2]=[-24,-52,-36][k]+g.rand()*13-6
      a[i+3]=a[i+4]=0;a[i+5]=g.rand()*6
      this.vx[j]=g.rand()*2-1;this.vy[j]=0;this.vz[j]=-1.6
    }
  }
  goal(g:Game){
    const s=g.s,a=g.guide,f=g.frame
    if(!s.stage)a.aim(g,0,0,edgeZ(0)+.68,1.05,'dive')
    if(s.stage===1){
      const q=f.fish.data
      if(this.lead<0){
        let best=Infinity
        for(let j=this.school*60;j<(this.school+1)*60;j++){
          const i=j*6,d=(q[i]-g.x)**2+(q[i+1]-g.y)**2+(q[i+2]-g.z)**2
          if(d<best){best=d;this.lead=j}
        }
      }
      const i=this.lead*6
      a.aim(g,0,q[i],q[i+2],1.6,'dash',q[i+1],true,false,s.cool<=0)
    }else if(s.stage===2){
      a.aim(g,1,g.x,g.z,1.5,f.seal!.warn>0&&!s.direction?'dodge':'',g.y,true,true)
    }else if(s.stage===3)a.aim(g,2,hole.x,hole.z,2.28,'dash',-1.26,true,false,s.cool<=0)
  }
  // 魚群分批更新鄰近的四條魚，受驚後才慢慢回到群心。
  swarm(g:Game){
    const f=g.frame,q=f.fish.data,c=this.center
    c.fill(0)
    for(let j=0;j<180;j++){
      const i=j*6,k=Math.floor(j/60)*3
      c[k]+=q[i]/60;c[k+1]+=q[i+1]/60;c[k+2]+=q[i+2]/60
    }
    for(let j=0;j<180;j++){
      const i=j*6,k=Math.floor(j/60)*3,x=q[i],y=q[i+1],z=q[i+2]
      if((j+g.tick)%4===0){
        let vx=(c[k]-x)*.28+Math.sin(f.t*.23+k)*1.6,vy=(c[k+1]-y)*.4,vz=(c[k+2]-z)*.28+.95*Math.sin(f.t*.08+k)-.37
        for(let m=1;m<=4;m++){
          const n=k*20+(j+m*13)%60,h=n*6
          const dx=q[h]-x,dy=q[h+1]-y,dz=q[h+2]-z,r=dx*dx+dy*dy+dz*dz
          if(r<1.7){vx-=dx;vy-=dy;vz-=dz}
          if(r<12){vx+=.1*this.vx[n];vy+=.1*this.vy[n];vz+=.1*this.vz[n]}
        }
        const dx=x-g.x,dy=y-g.y,dz=z-g.z,r=Math.sqrt(dx*dx+dy*dy+dz*dz)||.1
        if(r<6){
          const h=(6-r)*.7/r
          vx+=dx*h;vy+=dy*h;vz+=dz*h
        }
        const lim=Math.min(1,4.4/(Math.sqrt(vx*vx+vy*vy+vz*vz)||1))
        this.vx[j]+=(vx*lim-this.vx[j])*.29;this.vy[j]+=(vy*lim-this.vy[j])*.29;this.vz[j]+=(vz*lim-this.vz[j])*.29
        q[i+3]=Math.atan2(this.vx[j],this.vz[j]);q[i+4]=Math.atan2(this.vy[j],length(this.vx[j],this.vz[j]))
      }
      q[i]+=this.vx[j]*dt;q[i+1]=clamp(y+this.vy[j]*dt,-14,-3.2);q[i+2]+=this.vz[j]*dt;q[i+5]+=.16
    }
  }
  private warn(g:Game){
    const f=g.frame,s=g.s,seal=f.seal=this.seal
    const a=g.heading+(s.round%2?-.72:.72)
    seal.x=g.x+Math.sin(a)*8.5;seal.z=g.z+Math.cos(a)*8.5;seal.y=g.y-.7
    seal.warn=1;seal.phase=0;seal.yaw=a+PI;seal.pitch=.14;seal.roll=0;seal.bite=0
    s.time=0;s.hit=false;s.direction=0
  }
  private chase(g:Game){
    const s=g.s,f=g.frame,p=f.seal!,t=s.time
    p.warn=clamp(1-t/1.2);p.bite=clamp(1-Math.abs(t-1.77)*2);p.phase+=dt*7
    if(t<1.2){
      p.yaw=Math.atan2(g.x-p.x,g.z-p.z)
      this.sealX=g.x-p.x;this.sealY=g.y-p.y;this.sealZ=g.z-p.z
    }else if(t<2.5){
      p.x+=this.sealX*dt*1.7;p.y+=this.sealY*dt*1.7;p.z+=this.sealZ*dt*1.7
      if(!s.hit&&!s.direction&&Math.hypot(g.x-p.x,g.y-p.y,g.z-p.z)<2.25){
        s.hit=true;s.fish=Math.max(0,s.fish-2);s.spin=.82;s.skill=false;g.emit('bump',g.x,g.y,g.z)
      }
    }
    if(t>3.35){
      // 三次都沒閃過，留在最後一次警示重試，重播不再扣魚。
      if(s.round===2&&!g.save.learned.dodge&&s.dodgeTime<25){
        this.warn(g);s.hit=true;g.guide.reset()
      }else if(++s.round>=3){f.seal=null;g.go(3)}
      else {this.warn(g);g.guide.reset()}
    }
  }
  play(g:Game){
    const s=g.s,a=g.guide,f=g.frame,b=g.b
    if(!s.stage){
      g.walk(2.2)
      if(a.press){g.did('dive');g.scene('plunge',1.3)}
      return
    }
    this.swarm(g)
    s.boost-=dt;s.cool-=dt;s.spin-=dt
    if(s.stage===3&&a.near){
      b[0]*=.88;b[2]+=(hole.z-g.z)*.12;b[1]+=(-1.26-g.y)*.13;b[B.PITCH]*=.83
      if(a.press){g.did('breach');g.scene('breach',5.8)}
      return
    }
    if(a.press&&a.act==='dodge'&&!s.direction){
      g.did('dodge');s.direction=-dodgeSide(s.round);s.boost=1.45
    }else if(a.press&&s.cool<=0&&a.act==='dash'){
      g.did('dash');s.boost=.94;s.cool=2.1;s.extra++
    }
    let dx=a.dx,dz=a.dz,dy=a.dy
    if(s.stage===2){
      dx=dy=dz=0
      if(s.direction&&s.time>1&&s.time<1.55){dx=Math.cos(g.heading)*s.direction;dz=-Math.sin(g.heading)*s.direction}
    }
    const m=Math.max(1,Math.sqrt(dx*dx+dy*dy+dz*dz)),v=(s.boost>0?12:7)/m
    const x=g.x+dx*v*dt,z=g.z+dz*v*dt
    b[0]=x;b[2]=z;b[1]=clamp(g.y+dy*v*dt,seaFloor(x,z)+1,ceiling(x,z)-.56)
    const yaw=b[3],to=length(dx,dz)>.01?Math.atan2(dx,dz):yaw
    b[3]=s.spin>0?yaw+.14:turn(yaw,to,.089)
    b[B.ROLL]+=(clamp((b[3]-yaw)*9,-.87,.87)-b[B.ROLL])*.14
    b[B.PITCH]+=(PI/2-Math.atan2(dy,length(dx,dz)||.01)-b[B.PITCH])*.19
    b[B.FLIP]=.94;b[B.FLAP]=Math.sin(s.swimPhase+=dt*(7+v*length(dx,dz)*1.38))*.9
    if(g.tick%(s.boost>0?3:13)===0)g.emit('bubbles',x,g.y,z,.8)
    s.next-=dt
    if(s.stage===1&&s.next<=0){
      const q=f.fish.data
      for(let j=0;j<180;j++){
        const i=j*6
        if(j<60*this.school||j>=60*(this.school+1)||(q[i]-x)**2+(q[i+1]-g.y)**2+(q[i+2]-z)**2>(s.boost>0?4:2.56))continue
        g.emit('eat',x,g.y,z);q[i+2]-=14;q[i]+=8
        // 換魚不算玩家重新操作，別讓每一條魚都重等一次逾時。
        const idle=a.idleTime
        s.fish++;s.caught++;s.next=.42;this.lead=-1;this.school=Math.min(2,Math.floor(s.caught/6));a.reset()
        a.idleTime=idle
        if(s.caught>=18){
          s.bonus=s.extra>0
          if(s.day)g.go(3)
          else {g.go(2);this.warn(g)}
        }
        break
      }
    }else if(s.stage===2){s.dodgeTime+=dt;this.chase(g)}
  }
  film(g:Game){
    const s=g.s,t=s.filmT,b=g.b,f=g.frame
    if(g.film==='plunge'){
      b[2]=s.startZ-5*t-5*Math.max(0,t-.6);b[1]=s.startY+2.6*t-5.5*t*t;b[B.PITCH]=clamp(2.9*t,0,2.25)
      b[B.FLIP]=1;b[B.GAIT]=0
      if(g.y<=0&&!f.under){g.emit('splash',g.x,0,g.z).up=false;f.under=true;f.fish.n=180}
      if(f.under&&g.tick%2===0)g.emit('bubbles',g.x,g.y,g.z,1)
      if(t>=s.filmEnd){s.film='';g.go(1)}
    }else{
      if(t<.32){
        b[0]*=.8;b[2]+=(hole.z-g.z)*.2;b[1]=s.startY*(1-t/.32);b[B.PITCH]=0
      }else if(t<1.62){
        if(f.under){g.emit('splash',0,0,hole.z).up=true;f.under=false;f.fish.n=0}
        const k=(t-.32)/1.3
        b[1]=1.1*k+10*k*(1-k);b[2]=hole.z+4.4*k;b[3]=0;b[B.PITCH]=k*PI*.5
      }else{
        const k=clamp((t-1.62)/2.1),z=hole.z+4.4+12*k*(2-k)
        pose(g,0,0,z,0,k<1?1:0)
        const i=BN
        pose(g,i,Math.max(.44,b[i]-.016),Math.max(z+.55,b[i+2]-.029),PI)
      }
      if(t>=s.filmEnd)g.end()
    }
  }
}
