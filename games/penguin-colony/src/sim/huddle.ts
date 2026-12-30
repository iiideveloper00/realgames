import { B, BN } from '../contract'
import { ground } from '../field'
import { clamp,dt,foot,length,PI,place,pose,turn } from './body'
import type { Game } from './game'

// 先積分每隻想走的路，再用格子把相鄰的圓推開，最後才結算腳步。
export class Huddle {
  head=new Int16Array(4096);next=new Int16Array(421)
  px=new Float32Array(421);pz=new Float32Array(421)
  wave=new Float32Array(421);flow=new Int8Array(421)
  cold=new Int16Array(3);rescued=new Float32Array(421)
  radius=3; hits=0;returns=0;gapX=0;gapZ=0;nx=1;nz=0;cover=0
  init(g:Game){
    const n=g.n
    this.wave.fill(-1);this.flow.fill(0);this.rescued.fill(0)
    this.radius=.186*Math.sqrt(n)
    const pts=[]
    for(let j=-14;j<=14;j++)for(let k=-14;k<=14;k++){
      const x=.364*(k+(j&1)*.5),z=.3153*j
      pts.push({x,z,r:x*x+z*z+g.rand()*.12})
    }
    pts.sort((a,b)=>a.r-b.r)
    for(let j=1;j<n;j++){
      const p=pts[j-1],i=j*BN
      place(g,i,p.x+g.rand()*.026,p.z+g.rand()*.026,Math.atan2(-p.x,-p.z))
      g.b[i+B.WARM]=clamp(.95-.55*p.x/this.radius,.3,.95)
      g.b[i+B.EGG]=.28
    }
    place(g,0,0,-this.radius-2.3)
    g.b[B.EGG]=.35
    this.choose(g)
  }
  choose(g:Game){
    const b=g.b, side=(g.s.day?g.s.ally%2:g.s.round)===1?1:-1
    this.cover=0
    for(let j=1;j<g.n;j++)b[j*BN+B.MARK]=j===g.older?2:0
    for(let k=0;k<=g.s.round;k++){
      let best=-100,at=1
      for(let j=1;j<g.n;j++){
        const i=j*BN
        if(b[i+B.MARK]||j===g.older)continue
        const value=b[i]-.72*Math.abs(b[i+2]-side*(this.radius*(g.s.day?.82:.53)-k*.43))
        if(value>best){at=j;best=value}
      }
      const i=at*BN
      this.cold[k]=at;this.flow[at]=0;b[i+B.MARK]=3;b[i+B.WARM]=.08;b[i+B.SNOW]=.9
    }
    const i=this.cold[0]*BN,d=length(b[i],b[i+2])
    this.nx=b[i]/d;this.nz=b[i+2]/d
    this.gapX=this.nx*.65;this.gapZ=this.nz*.65
  }
  ripple(g:Game){
    const f=g.frame
    f.rippleR=0;f.rippleX=g.x;f.rippleZ=g.z
    g.emit('ripple',g.x,g.y,g.z).r=this.radius+length(g.x,g.z)+1.4
    g.emit('heat',g.x,g.y,g.z);foot(g,0)
    this.wave.fill(-1);this.hits=0;g.s.cool=2.35
    g.b[B.TUCK]=1;g.b[B.WARM]=Math.min(1,g.b[B.WARM]+.18)
  }
  private relax(g:Game) {
    const x=this.px,z=this.pz,n=g.n
    this.head.fill(0)
    for(let j=1;j<n;j++){
      const row=(Math.floor(z[j]*2)+32)*64+Math.floor(x[j]*2)+32
      for(let k=-64;k<=64;k+=64)for(let l=-1;l<=1;l++){
        for(let h=this.head[row+k+l];h;h=this.next[h]){
          const dx=x[j]-x[h],dz=z[j]-z[h],d=dx*dx+dz*dz
          if(d>=.1204||d===0)continue
          const push=(.347/Math.sqrt(d)-1)*.49
          x[j]+=dx*push;z[j]+=dz*push;x[h]-=dx*push;z[h]-=dz*push
        }
      }
      this.next[j]=this.head[row];this.head[row]=j
    }
    for(let j=1;j<n;j++){
      const dx=x[j]-g.x,dz=z[j]-g.z,d=dx*dx+dz*dz
      if(d<.168){
        const r=.41/Math.sqrt(d||1)
        x[j]=g.x+(d?dx*r:.41);z[j]=g.z+dz*r
      }
    }
  }
  tick(g:Game){
    const f=g.frame,b=g.b,s=g.s,n=g.n,R=this.radius
    const open=s.stage===2&&!g.film, gust=s.stage===1&&!g.film
    const surge=gust&&(s.round===2||s.day!==0)&&s.time>s.duration-2
    if(f.rippleR>=0){
      f.rippleR+=dt*5
      if(f.rippleR>R+length(f.rippleX,f.rippleZ)+1.4)f.rippleR=-1
    }
    const hr=length(g.x,g.z)||1,hx=g.x/hr,hz=g.z/hr
    for(let j=1;j<n;j++){
      const i=j*BN,x=b[i],z=b[i+2],r=length(x,z)||.001
      const cold=b[i+B.MARK]===3
      let heat=b[i+B.WARM]
      if(!cold){
        heat=clamp(heat+dt*(x>R*.38&&r>R-.57?-.085*f.wind-.023:.044),.05,1)
        b[i+B.SNOW]+=clamp((1-heat)-b[i+B.SNOW],-.01,.006)
        if(heat<.23&&!this.flow[j]&&x>R*.38) this.flow[j]=z>=0?1:-1
      }
      const flow=this.flow[j]
      let radial=clamp((R-r)*2,-1,.012)-.025, tang=.12*r/R
      if(flow){
        if(x<-.76*R){this.flow[j]=0;this.rescued[j]=2.5;this.returns++}
        else {radial=clamp((R+.32-r)*3,-.6,.58);tang=flow*.65}
      }
      if(this.rescued[j]>0){this.rescued[j]-=dt;radial=-.85;tang=0}
      if(cold){radial=clamp((R+.04-r)*2,-.4,.5);tang=0}
      if(f.rippleR>=0 && this.wave[j]<0 && (x-f.rippleX)**2+(z-f.rippleZ)**2<=f.rippleR**2){
        this.wave[j]=0;this.hits++;heat=Math.min(1,heat+.18)
        g.emit('heat',x,b[i+1],z,.4);g.emit('breath',x,b[i+1]+.83,z).yaw=b[i+3];foot(g,i)
      }
      let tuck=surge?1:gust?.42:.15
      if(this.wave[j]>=0){
        const t=this.wave[j]+=dt
        if(t<.32)radial-=.52*Math.sin(PI*t/.32)
        tuck=Math.max(tuck,clamp(t*7)*clamp((1.2-t)*2))
      }
      b[i+B.TUCK]+=clamp(tuck-b[i+B.TUCK],-.04,.105)
      b[i+B.HEADP]=b[i+B.TUCK]*.62;b[i+B.WARM]=heat
      let vx=(radial*x-tang*z)/r,vz=(radial*z+tang*x)/r
      if(cold&&j===this.cold[0]){
        // 被標記的冷鳥守住迎風位置，避免外圈流動將目的地推離玩家。
        vx+=clamp(this.nx*R-x,-.35,.35);vz+=clamp(this.nz*R-z,-.35,.35)
      }
      if(open){
        const across=z*this.nx-x*this.nz,along=x*this.nx+z*this.nz
        if(along>.22&&Math.abs(across)<.56){
          const v=(across<0?-1:1)*(.56-Math.abs(across))*3.4
          vx-=v*this.nz;vz+=v*this.nx
        }
      }
      if(gust){
        const wide=this.cover?.42:1
        // 輪到自己擋風：主角外側那一塊留空，正在繞圈的走到附近就先停，鏡頭才看得到主角
        const along=(x-g.x)*hx+(z-g.z)*hz,across=(z-g.z)*hx-(x-g.x)*hz,side=across<0?-1:1,w=Math.abs(across)
        if(w<1.9*wide&&along>-.35){
          vx=vx*.25;vz=vz*.25
          if(along>-.12&&w<1.35*wide){
            const v=(1.4*wide-w)*1.6*side,q=.9
            vx+=-hz*v-hx*q;vz+=hx*v-hz*q
          }
        }
      }
      if(gust&&this.cover>0&&Math.abs(z-g.z)<1.1&&Math.abs(z-g.z)>.5&&x>g.x-1.3){
        vx+=clamp(g.x+.30-x,-1,1);vz+=clamp(g.z+(z<g.z?-.62:.62)-z,-.4,.4)
      }
      if(j===g.older){vx+=clamp(g.x-.68-x,-1,1);vz+=clamp(g.z-.48-z,-1,1)}
      this.px[j]=x+dt*vx;this.pz[j]=z+dt*vz
    }
    this.relax(g);this.relax(g);this.relax(g)
    for(let j=1;j<n;j++){
      const i=j*BN,x=this.px[j],z=this.pz[j]
      const yaw=turn(b[i+3],Math.atan2(-x-.55,-z),.009)
      const y=(j+g.tick)%12===0?ground('colony',x,z):b[i+1]
      pose(g,i,x,z,yaw,0,y)
    }
  }
  objective(g:Game){
    const a=g.guide,i=this.cold[0]*BN,b=g.b
    if(!g.s.stage)a.aim(g,0,b[i],b[i+2],1.05,'hug')
    else if(g.s.stage===1)a.aim(g,1,g.x,g.z,.55,'hug',g.y,true,true,g.s.cool<=0)
    else a.aim(g,2,this.gapX,this.gapZ,.74,'hug')
  }
  play(g:Game) {
    const s=g.s,a=g.guide,b=g.b,f=g.frame
    s.cool-=dt
    b[B.TUCK]=Math.max(0,b[B.TUCK]-dt)
    f.wind+=(clamp((s.stage===1?.88:.5)+.1*s.round+.04*(g.save.year-1)+s.weather)-f.wind)*.04
    if(s.stage===1){
      pose(g,0,g.x+clamp(s.startX-g.x,-.016,.016),g.z+clamp(s.startZ-g.z,-.016,.016),turn(b[3],-PI/2))
      b[B.SNOW]=clamp(b[B.SNOW]+dt*.12);b[B.WARM]=clamp(b[B.WARM]-dt*(.086+.024*s.round))
      b[B.EGG]=.2;b[B.TUCK]=Math.max(b[B.TUCK],(s.round===2||s.day!==0)&&s.time>s.duration-2?1:.55)
      if(b[B.WARM]<.17&&!this.cover){this.cover=1;s.bonus=false;b[B.WARM]=.44;g.emit('heat',g.x,g.y,g.z)}
      if(a.press){this.ripple(g);g.did('shield');s.extra++}
      // 新手要有時間按到擋風。逾時由 Guide 帶過，did 不會寫入學會。
      if(s.time>=s.duration&&(g.save.learned.shield||a.press)){g.go(2);b[B.EGG]=.35}
    }else{
      // 團內只能一點點換腳，離開外圈就恢復步速。
      const packed=clamp((this.radius+.45-length(g.x,g.z))*2)
      g.walk(1.9-(s.stage===2?1.745:s.day?1.67:1.73)*packed)
      if(a.press){
        this.ripple(g);g.did('hug')
        if(!s.stage){
          if(s.time>36)s.skill=false
          for(let k=0;k<=s.round;k++){
            const j=this.cold[k];this.rescued[j]=3;b[j*BN+B.MARK]=0
          }
          // 每日只有一次陣風，風來之前先把分散在迎風面的同伴送回去。
          if(s.day&&++s.ally<4){this.choose(g);g.go(0);return}
          s.startX=b[this.cold[0]*BN];s.startZ=b[this.cold[0]*BN+2]
          g.go(1);s.duration=s.day?9:6+s.round*1.5
          const e=g.emit('gust',g.x,g.y,g.z,.76+.12*s.round);e.sec=s.duration
        }else{
          b[B.WARM]=1;b[B.SNOW]=0;g.emit('heat',g.x,g.y,g.z)
          if(++s.round===(s.day?1:3)){
            s.skill=s.skill&&s.extra>=s.round;g.scene('aurora',9)
          }else{this.choose(g);g.go(0)}
        }
      }
    }
  }
}
