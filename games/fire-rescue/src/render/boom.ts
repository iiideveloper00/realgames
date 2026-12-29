import * as THREE from 'three'
import { Builder } from './geo.ts'
import { AMB, PL, W } from './mats.ts'
import { Person } from './people.ts'
import { nightSky } from './street.ts'
import { roof, skyline, windowBay, runoff, weatherWall } from './skyline.ts'
import { Truck, TX, TY, strobe } from './truck.ts'
import { K, type Flames, type Particles } from './fx.ts'
import type { Pipeline } from './pipeline.ts'
import { buildRig, sootTex } from '../game/tower.ts'
import type { BoomSim } from '../sim/boom.ts'
import type { Tier } from '../quality.ts'
import { view } from '../game/screen.ts'

const BASE = new THREE.Vector3(-9,TY,8.9)
const FLOOR=.25, STREET=6.65
const ease=(v:number)=>v<=0?0:v>=1?1:v*v*(3-2*v)
// 同街景每 12.8 公尺一張，側牆也從建築外側看正面。樓高、寬深都取整排窗。
function block(b:Builder,x:number,z:number,w:number,h:number,u:number,near:boolean){
  const d=6.4, right=x+w
  b.quad('facadeW',[x,0,z],[w,0,0],[0,h,0],1,[u,0,u+w/12.8,h/12.8])
  b.quad('facadeW',[right,0,z],[0,0,-d],[0,h,0],1,[u,0,u+d/12.8,h/12.8])
  b.quad('facadeW',[x,0,z-d],[0,0,d],[0,h,0],1,[u+.5,0,u+1,h/12.8])
  b.quad('facadeW',[right,0,z-d],[-w,0,0],[0,h,0],1,[u,0,u+w/12.8,h/12.8])
  b.box('concrete',x+w/2,h,z-d/2,w+.24,.5,d+.24,.02)
  for(let r=0;r<h/3.2;r++)for(let j=0;j<w/3.2;j++){
    if(Math.sin(x*4+j*7+r*13)<.53)continue
    const a=x+j*3.2+.89,y=r*3.2+.98
    b.quad((j+r)%3?'paperL':'reflect',[a,y,z+.024],[1.42,0,0],[0,1.29,0])
    b.quad('metalD',[a+.58,y,z+.04],[.054,0,0],[0,1.29,0])
  }
  if(!near)return
  b.box('concrete',x+w/2,0,z-.3,w+.5,.16,d+2)
  b.box('metalD',x+w/2,.16,z,w,.32,.18)
  b.box('metalD',x+w/2,3.06,z+.45,w-.5,.08,1.05)
  b.cyl('metalD',x+.18,.16,z+.09,.07,.07,h,8)
}
export class BoomView {
  scene=new THREE.Scene()
  cam=new THREE.PerspectiveCamera(49,2,.08,250)
  persons=new Map<number,Person>()
  npc:Person[]=[]
  private truck=new Truck('ladder',true,true,true)
  private basket=new THREE.Group()
  private bridge=new THREE.Group()
  private sections:THREE.Object3D[]=[]
  private slabs:THREE.Group[]=[]
  private vec=new THREE.Vector3()
  private sky=nightSky()
  private city=skyline()
  private wall?:THREE.Material
  private stains=new THREE.MeshBasicMaterial({map:sootTex(),transparent:true,depthWrite:false,opacity:.69})
  private tier:Tier
  private pl:Pipeline
  private fx:{fl:Flames;pt:Particles}
  sim:BoomSim
  constructor(sim:BoomSim,pl:Pipeline,tier:Tier,fx:{fl:Flames;pt:Particles}) {
    this.sim=sim; this.pl=pl; this.tier=tier; this.fx=fx
    this.resize()
  }
  *build(){
    const {scene:S,sim:g,truck:T}=this
    S.fog=new THREE.Fog(0x393446,23,125)
    S.add(this.sky,this.city)
    yield* T.work(true,true)
    T.g.position.set(BASE.x-TX,0,BASE.z);T.ladder.visible=false;S.add(T.g)
    yield* buildRig(S,this.basket,this.sections)
    const gun=new Builder()
    gun.cyl('paintR',.8,.85,-.4,.12,.12,.32,12)
    gun.cyl('alu',.8,1.13,-.32,.085,.11,.61,10,-Math.PI/2)
    gun.cyl('black',.8,1.13,-.88,.12,.12,.2,10,-Math.PI/2)
    this.basket.add(gun.build())
    const plank=new Builder()
    plank.box('alu',0,-.06,-.72,.91,.06,1.44)
    for(const side of [-1,1])plank.box('reflect',.42*side,0,-.72,.055,.025,1.44)
    this.bridge.add(plank.build());this.bridge.position.z=-.52
    this.basket.add(this.bridge)
    for(const [i,v] of g.list.entries()){
      const p=new Person(v[2],true)
      this.persons.set(i,p); S.add(p.g)
    }
    for(const x of [-1.9,2.2]){
      const p=new Person(x<0?'medic':'ff')
      this.npc.push(p);S.add(p.g);p.g.position.set(x,.06,5.95);p.g.rotation.y=-Math.sign(x)*.7
    }
    yield
    const b=new Builder(), dirt=new Builder(), rows=g.night?8:3, top=rows*3+.85
    // 一直鋪到天際線下，升至屋頂也不會看到地面截斷。
    b.quad('asphalt',[-180,0,180],[360,0,0],[0,0,-360])
    b.box('concrete',0,0,1,32,.13,4,0)
    for(let x=-28;x<30;x+=4)b.box('markW',x,.01,11,2,.01,.13,0)
    for(const side of [-1,1]){
      b.box('markW',side*1.3,.015,STREET,.12,.015,2.2)
      b.box('yellow',0,.015,STREET+side*1.05,2.65,.015,.12)
      for(let j=0;j<3;j++){
        const x=side*(13.8+j*9.9)-4.8, h=(3+(j*3+(side>0?2:0))%6)*3.2, z=-5.5-(j%2)*1.8
        block(b,x,z,9.6,h,(j+(side>0?2:0))*.25,true)
        if(!j)roof(b,x,z,9.6,h,-1,side<0?5:6)
        else b.box('facade_tile',x+3+j,h+.5,z-3,2.6,1.8,2.4)
      }
      yield
    }
    for(let j=-5;j<5;j++)block(b,j*13,-23-(j*j%4)*2,12.8,(4+(j+5)*5%7)*3.2,(j+5)%4*.25,false)
    // 外牆分層包邊、內凹窗框、窗簾、陽台、雨管與屋頂水塔。
    if(g.night){
      // 頂層留出承接碎板的凹槽。後牆、側牆和下一層樓板始終封住內部。
      b.box('facade_tile',0,0,-4.1,15,top-2.65,7)
      b.box('concrete',0,top-2.65,-4.1,15,.15,7)
      b.box('facade_tile',0,top-2.5,-6.15,15,2.5,2.9)
      for(const side of [-1,1])b.box('facade_tile',side*7.39,top-2.5,-2.7,.22,2.5,4.2)
      b.box('facade_tile',0,top-2.5,-.71,14.56,2.28,.22)
    }else b.box('facade_tile',0,0,-4.1,15,top-.22,7)
    for(const x of [-7.2,7.2])b.cyl('metalD',x,0,-.12,.09,.09,top,8)
    for(let j=0;j<rows;j++){
      const y=.85+j*3
      b.box('concrete',0,y-.39,-.28,15.4,.23,.76)
      for(let i=0;i<4;i++){
        const x=(i-1.5)*3.4, open=g.list.some(q=>Math.abs(q[0]-x)<.01 && Math.abs(q[1]+FLOOR-y)<.1)
        b.box('metalD',x,y-.08,-.51,2.6,2.24,.22)
        const k=j*7+i*5
        b.box(open?'veneer':k%3===1?'paperL':k%3?'curtain':'glassB',x,y,-.375,2.35,2,.07)
        windowBay(b,x,y,-.16,2.35,2,k,open)
        if(!open && (i===(g.night?3:2) || g.night && !i))
          dirt.quad('stain',[x-1.42,y+1.62,-.12],[2.84,0,0],[.22,1.51,0],1,[0,0,1,1])
        b.box('concrete',x,y-.16,-.08,2.84,.16,1.25)
        for(const side of [-1,1]){
          b.box('alu',x+side*1.22,y,-.26,.065,2.09,.17)
          if(open)b.box('curtain',x+side*.97,y,-.28,.36,1.92,.1)
        }
        if(!open){
          b.box('alu',x,y,-.27,.065,2,.16)
          b.box('alu',x,y+1.4,-.26,2.4,.06,.14)
          if((i+j)%3===0){
            runoff(dirt,x+.92,y-.16,-.215)
            b.box('white',x+.8,y,-.05,.9,.53,.4,.04)
            b.cyl('metalD',x+.7,y+.26,.14,.2,.2,.045,12,1.57)
          }
        }
      }
      yield
    }
    for(let i=0;i<4;i++){
      const x0=(i-1.5)*3.78
      const q=g.night?new Builder():b.push(x0,top,0)
      q.box('concrete',0,-.22,-2,3.78,.24,5.5)
      if(g.night)for(const x of [-1.5,-.65,.6,1.42])q.box('metalD',x,-.28,.22,.045,.06,1.1)
      q.box('reflect',0,-.14,.76,3.74,.06,.04)
      if(i!==1){
        q.box('facade_tile',0,0,.32,3.76,.47,.27)
        for(const x of [-1.7,0,1.7])q.cyl('alu',x,.4,.4,.035,.035,.6,6)
        q.box('alu',0,1,.4,3.8,.07,.07)
      }
      if(i===2 || i===0){
        q.cyl('alu',0,0,-1.8,.96,.96,2.1,18)
        for(const h of [.13,.87,1.7,2.09])q.cyl('metalD',0,h,-1.8,1,1,.07,18)
        q.cyl('alu',0,2.15,-1.8,.96,.36,.32,18)
        q.cyl('taill',0,2.47,-1.8,.12,.14,.19,8)
      }
      if(!g.night){q.pop();continue}
      const part=q.build();part.position.set(x0,top,0)
      this.slabs.push(part);S.add(part);yield
    }
    const blockGroup=yield* b.parts()
    this.wall=weatherWall(blockGroup)
    S.add(blockGroup,dirt.build({map:()=>this.stains}));yield
  }
  private flames=Array.from({length:32},(_,i)=>({x:0,y:0,z:.35,w:0,h:0,k:0,seed:i*.37%1}))
  private flame(x:number,y:number,k:number){
    const a=this.fx.fl.extra, f=this.flames[a.length]
    if(!f || k<.02)return
    f.x=x;f.y=y;f.w=1.65+k;f.h=1+k*2.7;f.k=k;a.push(f)
  }
  private muzzle=new THREE.Vector3()
  private impact=new THREE.Vector3()
  private steam=0
  private lookY=-1
  frame(dt:number,t:number){
    const {sim:g,cam:c,basket:B,fx:{fl,pt}}=this, s=g.s, [x,h]=g.target, fall=s.collapse
    W.uTime.value=t;W.uIn.value=W.uRain.value=0
    W.uAmbO.value.setRGB(...(g.night?NIGHT:DUSK))
    const u=this.pl.comp.uniforms
    u.uExp.value=1.14;u.uFlash.value=fall?Math.max(0,.55-fall*1.6):0
    // 衝擊只作用在畫面，乘客與梯架跟著籃子一起動，不改停靠或評星。
    const kick=fall?Math.sin(14*fall)*Math.exp(-2.5*fall):0
    B.position.set(s.x+g.sway+.32*kick,s.y+FLOOR-.16*kick,STREET-s.reach)
    B.rotation.z=g.sway*.24+.18*kick
    this.bridge.visible=!s.aboard && g.stable>0
    this.bridge.scale.z=ease(g.stable/.65)
    const d=this.vec.copy(B.position); d.z+=.58;d.y-=.25;d.sub(BASE)
    const len=d.length(),yaw=-Math.atan2(d.z,d.x)
    for(let i=0;i<this.sections.length;i++){
      const a=this.sections[i]
      a.position.copy(BASE).addScaledVector(d,i/3*Math.max(0,len-7.4)/len)
      a.position.y+=i*.04;a.rotation.set(0,yaw,Math.asin(d.y/len),'YXZ');a.scale.x=Math.min(1,len/7.4)
    }
    this.truck.turn.rotation.y=yaw;this.truck.update(dt,0)
    const shake=fall?Math.max(0,1-fall/2):0
    const cy=Math.max(3.8,s.y+1.1+Math.max(-2.2,Math.min(2.2,g.dy*.4)))
    if(this.lookY<0)this.lookY=cy
    this.lookY+=(cy-this.lookY)*Math.min(1,dt*5)
    const zoom=4.9*ease(s.reach/4.8), pan=s.x*.72
    c.position.set(4.2+pan+shake*.14*Math.sin(47*t),this.lookY+3.1+shake*.18*Math.cos(31*t),16.4-zoom+shake*2)
    c.lookAt(pan,this.lookY,2);c.updateMatrixWorld()
    for(const [i,p] of this.persons){
      const v=g.list[i], a=i===s.n?(s.aboard?1:ease(g.stable-.65)):0
      if(i<s.n){
        p.g.position.set(3.3+(i%3)*.9,.14,3-i*.52)
        p.g.rotation.y=-.38
      }else if(i===s.n && s.aboard && g.stable>.65){
        const walk=ease(g.stable-.65)
        p.g.position.set(3.3+(i%3)*.9,.14,3-i*.52).lerp(B.position,1-walk)
        p.g.position.y+=.13*Math.abs(Math.sin(walk*4*Math.PI))
        p.g.rotation.y=2.25*Math.sin(walk*Math.PI)
      }
      else {
        p.g.position.set(v[0],v[1]+FLOOR,.16).lerp(B.position,a)
        p.g.position.y+=Math.sin(a*Math.PI)*(v[2]==='cat'?.64:.21)
        p.g.rotation.y=Math.sin(a*Math.PI)*.45
      }
      if(Math.abs(p.g.position.y-this.lookY)<9)p.update(dt)
    }
    if(g.night)for(let i=0;i<4;i++){
      // 右側先斷，前緣卡在頂樓窗楣，後緣向樓內墜落，最後留在樓板上。
      const q=this.slabs[i], a=Math.max(0,fall-(3-i)*.17), drop=Math.min(1,a*a*2.7)
      const hit=Math.max(0,a-.61), f=drop-.07*Math.sin(hit*20)*Math.exp(-hit*7)
      q.position.y=24.85-(i%2?.7:.42)*f
      q.position.z=-.38*f
      q.rotation.set(-(.34+i*.027)*f,0,(i%2?.13:-.11)*f)
    }
    const P=PL.uPL.value,C=PL.uPC.value,[red,blue]=strobe(t,1)
    P[0].set(x,h+1.6,1.7,.2);C[0].setRGB(2.6+s.heat*5,1.9,1.26)
    P[1].set(B.position.x,B.position.y+2,B.position.z+1,.28);C[1].setRGB(1.8,2.2,2.7)
    P[2].set(-1,3.7,6,.08);C[2].setRGB(red*4,.3,blue*4)
    const front=g.night?g.front:Math.min(6,2.3+s.t*.14)
    P[3].set(g.night?5.1:1.7,front,1,.14);C[3].setRGB(4.2+Math.sin(t*11),1.18,.2)
    fl.extra.length=0;pt.begin()
    if(g.night && !s.aboard){
      this.flame(x+.92,h-.35,s.heat)
      this.smoke(x+1.16,h+1.25,t,s.heat,1)
    }
    for(let i=0;i<(g.night?8:2);i++){
      const y=i*3+.7, k=ease((front-y)/1.9)
      if(!k || y>this.lookY+9 || y<this.lookY-16)continue
      // 火線逐層爬過窗楣。救援中的窗只顯示能被水砲壓制的火。
      const fx=g.night?5.1:1.7
      if(!g.night || s.aboard || x!==fx || Math.abs(h-y)>1){
        this.flame(fx-.35,y,k*.94);this.flame(fx+.48,y+.36,k*.7)
        this.smoke(fx,y+1.8,t+i*.83,k,1,g.night)
      }
      const left=ease((front-y-1.45)/2.5)
      if(g.night && left && (s.aboard || x!==-5.1 || Math.abs(h-y)>1)){
        this.flame(-5.1,y,left*.92)
        this.smoke(-5.1,y+1.75,t+i*.73,left,-1,true)
      }
    }
    if(fall && fall<3.8){
      this.burst(fall)
    }
    if(g.flow || this.steam>0)this.jet(t,dt)
    if(g.stable>.65 || g.done)for(let j=0;j<16;j++){
      const a=(t+j*.061)%1
      pt.put(K.dot,B.position.x+Math.sin(j*3)*1.3,B.position.y+a*2,B.position.z+.8,.08,0,0,0,.6,3,2,1-a)
    }
    c.getWorldDirection(this.vec);fl.update(null,c.position,this.vec,this.tier.flames)
    // 室外粒子依夜空底光調色，避免沿用上一關手電筒的位置。
    const lamp=this.pl.smoke.uniforms.uLamp, prev=lamp.value
    lamp.value=0
    pt.end();this.pl.render(this.scene,c)
    lamp.value=prev
  }
  private smoke(x:number,y:number,t:number,k:number,wind:number,column=false){
    const n=this.tier.drops<=70?8:11, drift=column?1:this.sim.night?1.6:3.5
    for(let i=0;i<n;i++){
      const seed=i*.618034%1,a=(t*.29+i/n)%1
      // 下層煙柱縮窄頂端，把濃度留在窗楣上方。救援窗維持原本的透光度。
      const f=1-a, f4=f*f*f*f, glow=column?.18*k*f4*f4:k*f4*f
      this.fx.pt.put(K.puff,x+wind*(a*drift+Math.sin(t*2+i)*.26),y+a*(column?6.6:5.7),
        .84+a*.9,column?2.25+a*1.5:1.65+a*2.9,seed*6.28+t*.32,seed,0,
        (column?.09:.42)+glow*9,(column?.08:.34)+glow*2.2,(column?.08:.35)+glow*.42,
        k*ease(a*9)*(column?Math.min(1,1.55*(1-a*a*a*a)):.9*(1-a*a)))
    }
  }
  private burst(fall:number){
    const p=this.fx.pt
    for(let j=0;j<4;j++){
      const age=fall-j*.17, x=(1.5-j)*3.78
      if(age<=0)continue
      const fire=ease(age*6)*ease((3.2-age)*.7)
      this.flame(x-.86,23.7,fire*1.22);this.flame(x+.85,24,fire)
      for(let i=0;i<27;i++){
        const a=age-(i%7)*.047, s=(i*.618034+j*.37)%1
        if(a<0)continue
        const vx=Math.sin(i*13+j)*2.5, px=x+vx*(.51+a*.57)
        if(i%3===0){
          if(a>2.5)continue
          const light=1-ease(a/1.4)
          p.put(K.puff,px,24.6+(1-Math.exp(-a*2))*(1.4+4*s),.65+a*(.4+s),
            1.2+Math.min(a,1.7)*2.5,s*6.28+a,s,0,3+light*14,2.3+light*5,2+light, .88*(1-ease(a/2.5)))
        }else if(a<1.65){
          const vy=5+s*7, py=24.55+a*vy-4.9*a*a, z=.8+a*(.4+s)
          p.put(K.streak,px,py,z,.11,vx*.033,(vy-9.8*a)*.065,.06,80,22,3,1-ease(a/1.65))
          p.put(K.dot,px,py,z,.15,0,0,0,5,1.6,.24,1-ease(a/1.65))
        }
      }
    }
  }
  private jet(t:number,dt:number){
    const g=this.sim,B=this.basket,p=this.fx.pt,end=this.impact
    if(g.flow){
      const start=this.muzzle.set(.8,1.13,-1.08).applyQuaternion(B.quaternion).add(B.position)
      const near=g.near
      // 近距離或右窗會和欄杆重疊，水打在同一簇火的外側。
      const side=Math.max(0,(g.s.reach-2)*.21,g.target[0]*.11)
      end.set(near?g.target[0]+.92+side:start.x,near?g.target[1]+.32:start.y-.25,.32)
      this.steam=+near
      const dx=end.x-start.x,dy=end.y-start.y,dz=end.z-start.z,arc=.7+.07*dz*dz
      // 低解析度特效層也要讓每段跨過數個像素，避免兩端淡出吃掉水柱。
      const n=6
      for(let i=1;i<=n;i++){
        const a=i/n, b=Math.max(0,a-2/n), w=a-b
        p.put(K.streak,start.x+dx*a,start.y+dy*a+arc*a*(1-a),start.z+dz*a,
          .38+a*.1+.025*Math.sin(t*43+i),dx*w,w*(dy+arc*(1-a-b)),dz*w,22,34,44,1)
      }
    }else this.steam=Math.max(0,this.steam-dt*1.6)
    for(let i=0;i<18;i++){
      const s=i*.618034%1, a=(t*(i%2?.9:2.4)+i/18)%1
      const x=end.x+Math.sin(i*2.4)*a*(i%2?.55:1.4),z=end.z+.22+a*.84
      if(i%2 && this.steam)p.put(K.puff,x+.45*a,end.y+a*2.65,z,.75+a*1.15,t+s*6,s,0,60,54,48,.92*(1-a*a)*this.steam)
      else if(g.flow)p.put(K.dot,x,end.y+a*(1+s*2-2.3*a),z,.2+.1*s,0,0,0,2.4,3.6,5,1-a*a)
    }
  }
  resize(){this.cam.aspect=view.w/view.h;this.cam.updateProjectionMatrix()}
  setTier(t:Tier){this.tier=t}
  dispose(){
    W.uAmbO.value.copy(AMB);this.fx.fl.extra.length=0
    for(const c of PL.uPC.value)c.setRGB(0,0,0)
    for(const p of [...this.persons.values(),...this.npc])p.dispose()
    this.scene.traverse(o=>{if(o instanceof THREE.Mesh && !o.userData.keep)o.geometry.dispose()})
    this.wall?.dispose();this.stains.dispose();this.sky.material.dispose();this.city.material.dispose();this.scene.clear()
  }
}
const NIGHT:[number,number,number]=[.19,.24,.4], DUSK:[number,number,number]=[.62,.48,.39]
