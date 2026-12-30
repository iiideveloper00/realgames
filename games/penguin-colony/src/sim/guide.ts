import { BERGS, ceiling, crackZ, edgeZ, ground, HOLES, trailX } from '../field'
import { clamp, dt, length } from './body'
import type { Game } from './game'
export interface Input { mx:number; my:number; btn:boolean; tapWorld:null|{x:number;z:number;y?:number; marker?:boolean} }
export const idle:Input={mx:0,my:0,btn:false,tapWorld:null}
export const steps=[
  ['pair','egg','child'],['line','slide','pair'],['pair','egg','call'],
  ['cold','shield','warm'],['shell','feed','mother'],['fish','seal','hole'],['child','line','dive']
]
export class Guide {
  x=0;y=0;z=0;icon='';act='';near=false;dist=0;slot=0;radius=0
  private closest=1e6; private blocked=0
  best=1e6; stalled=0; wrong=0; last=0; auto=false; walking=false; marker=false
  tx=0;tz=0;ty=0;dx=0;dz=0;dy=0; press=false; manual=false; help=false; demo=false
  idleTime=0;waiting=0;enter=false;steering=false;before=0;manualTravel=0;previousAct=''
  prompt=false;ux=0;uy=1; progress=0; replay=false; far=0; locked=false; ready=false
  reset(){
    this.idleTime=this.waiting=this.manualTravel=this.before=0;this.enter=false;this.previousAct='';this.far=0;this.best=1e6;this.stalled=this.wrong=this.last=0
    this.closest=1e6;this.blocked=0
    this.auto=this.walking=this.marker=this.replay=false
    this.progress++
  }
  aim(g:Game,slot:number,x:number,z:number,r:number,act='',y=ground(g.frame.place,x,z),always=false,locked=false,ready=true){
    const same=this.slot===slot
    this.slot=slot;this.icon=steps[g.level][slot];this.x=x;this.y=y;this.z=z;this.radius=r
    this.dist=Math.hypot(g.x-x,g.z-z,g.frame.under?g.y-y:0)
    // 進了圈就黏住一點：同伴擠來擠去時，大鈕才不會在手指按下去之前熄掉
    this.near=this.dist<=r+(this.near&&same&&g.level===3?.5:0)
    this.act=always||this.near?act:''
    // 到了洞口，這顆鈕是破水，不受衝刺冷卻限制。
    this.ready=!!this.act&&(ready||this.icon==='hole'&&this.near)
    if(this.act!==this.previousAct||this.near!==this.enter){this.waiting=0;this.previousAct=this.act;this.enter=this.near}
    this.locked=locked
    const ring=g.frame.ring
    ring.x=x;ring.z=z;ring.y=y+.045;ring.r=r;ring.hot=this.near
    // 退後再追上也是進展，但在同一段來回不能無限延後脫困。
    if(this.dist<this.closest-.24){this.closest=this.dist;this.blocked=0}
    if(this.dist>this.best+.6)this.best=this.dist
    if(this.dist<this.best-.24){
      this.best=this.dist;this.stalled=0;this.progress++
    }
    const move=!this.near&&!locked
    const key=move?(g.frame.under?'swim':'walk'):this.lesson(g)
    this.prompt=move && this.ready && !this.help && !!g.save.learned[key] && !g.save.learned[this.act] && this.stalled<5
    this.demo=this.prompt || (move||this.ready) && !!key && (this.replay||this.help||!g.save.learned[key]||this.stalled>=5||this.blocked>=20||this.idleTime>=5||this.wrong>2)
  }
  lesson(g:Game){
    if(g.level===3&&g.s.stage===1)return 'shield'
    if(g.level===5&&g.s.stage===3&&this.near)return 'breach'
    if(g.level===6&&this.act==='dive')return 'launch'
    return this.act
  }
  input(g:Game,v:Input,edge:boolean){
    const tap=edge?v.tapWorld:null, m=length(v.mx,v.my)
    if(this.dist>this.last+.001 && m>.08) this.wrong+=dt
    else if(this.dist<this.last-.001||m<=.08) this.wrong=0
    this.last=this.dist;this.stalled+=dt;this.blocked+=dt
    if(tap) {
      this.marker=!!tap.marker||length(tap.x-this.x,tap.z-this.z)<this.radius+.5
      this.tx=tap.x; this.tz=tap.z; this.ty=tap.y??this.y
      this.walking=!this.near||!this.marker
    }
    if(m>.07) this.walking=false
    const assist=g.save.assist,swim=g.frame.under
    this.idleTime=tap||m>.07||this.walking?0:this.idleTime+dt
    const fresh=m>.07&&!this.steering;this.steering=m>.07
    // 初次走／游先留給玩家重試。逾時帶路不算玩家的位移。
    if((assist&&g.save.learned[swim?'swim':'walk']&&(this.wrong>=6||this.stalled>=10||this.idleTime>=10))||this.stalled>=25||this.idleTime>=25||this.blocked>=25) this.auto=true
    // 玩家連續點錯時不重設脫困計時，往正確方向操作才收回帶路。
    if((tap&&this.marker)||(fresh&&this.ux*v.mx+this.uy*v.my>.35)){
      if(this.auto){this.stalled=this.blocked=0;this.wrong=0}
      this.auto=false
    }
    this.help=this.auto&&!this.near&&!this.locked
    const here=this.near||this.locked
    this.manual=!!(edge&&v.btn || tap&&this.marker&&here)
    if(here&&this.act)this.waiting+=dt
    const known=g.save.learned[this.lesson(g)]
    this.press=this.ready&&(this.manual||here&&this.waiting>=(assist&&known?10:25))
    const c=g.frame.cam, yaw=Math.atan2(c.tx-c.x,c.tz-c.z),sn=Math.sin(yaw),cs=Math.cos(yaw)
    const gx=this.x-g.x,gz=this.z-g.z,gy=this.y-g.y
    this.ux=-cs*gx+sn*gz;this.uy=swim?gy:sn*gx+cs*gz
    const u=length(this.ux,this.uy)
    // 水下本來就往前游。遠方只差一點高度時，手指輕推，保留前進分量。
    const reach=swim&&this.dist>0?clamp(u/this.dist,.24,1):1
    if(u>.001){this.ux*=reach/u;this.uy*=reach/u}else{this.ux=0;this.uy=reach}
    const follow=this.walking||this.help
    if(follow){
      const target=this.marker||this.help
      this.dx=target?gx:this.tx-g.x;this.dz=target?gz:this.tz-g.z;this.dy=swim?(target?gy:this.ty-g.y):0
      const d=Math.hypot(this.dx,this.dz,this.dy)||.001
      this.dx/=d;this.dz/=d;this.dy/=d
      if(d<.1||target&&here){this.walking=false;this.dx=this.dz=this.dy=0}
    } else {
      const power=m>.055?1/Math.max(1,m):0
      this.dy=swim?v.my*power:0
      const forward=swim?Math.sqrt(Math.max(0,1-v.my*v.my*power*power))*(power?.76:.15):v.my*power
      this.dx=sn*forward-cs*v.mx*power; this.dz=cs*forward+sn*v.mx*power
      if(assist && !here && m>.08 && (swim||this.ux*v.mx+this.uy*v.my>.85*m)){
        const d=this.dist||1
        const aligned=(v.mx*this.ux+v.my*this.uy)/m
        const k=swim?clamp((aligned-.35)*1.35,0,.92):.35
        this.dx+=(gx/d*Math.min(m,1)-this.dx)*k
        this.dz+=(gz/d*Math.min(m,1)-this.dz)*k
        if(swim) this.dy+=(gy/d-this.dy)*k
      }
    }
    if(!this.help && (m>.07||follow) && !here && this.dx*gx+this.dz*gz+this.dy*gy>.15){
      this.manualTravel+=clamp(this.before-this.dist,0,.22)
    }
    this.before=this.help?0:this.dist
    if(this.manualTravel>.52&&!here&&!this.help&&(follow||m>.07)){
      g.save.learned[swim?'swim':'walk']=true;this.replay=false
    }
    this.far=Math.max(this.far,this.dist)
  }
  path(g:Game){
    const f=g.frame,p=f.path,a=p.data,rocks=BERGS(f.place),water=f.under
    const count=Math.min(96,Math.max(2,Math.ceil(this.dist/.85)))
    p.n=0
    if(g.level===5&&g.s.stage===2)return
    for(let j=0;j<=count;j++){
      const k=j/count
      let x=g.x+(this.x-g.x)*k,z=g.z+(this.z-g.z)*k
      if(g.level===1 && this.dist>12) x=trailX(z)+(g.x-trailX(g.z))*(1-k)+(this.x-trailX(this.z))*k
      if(!water){
        for(let n=0;n<rocks.length;n++){
          const h=rocks[n],dx=x-h.x,dz=z-h.z,r=h.r+.43
          if(Math.abs(dx)>r||Math.abs(dz)>r) continue
          const d=length(dx,dz)
          if(d<r){x=h.x+r*(d?dx/d:1);z=h.z+r*(d?dz/d:0)}
        }
        if(f.place==='edge'){
          for(let n=0;n<HOLES.length;n++){
            const h=HOLES[n],dx=x-h.x,dz=z-h.z,d=length(dx,dz)
            if(d<h.r+.45){x=h.x+(d?dx/d:1)*(h.r+.45);z=h.z+(d?dz/d:0)*(h.r+.45)}
          }
          z=Math.max(z,edgeZ(x)+.35)
        }
        if(g.level===1 && Math.abs(z-crackZ(x))<1.3)continue
      }
      const i=p.n++*3
      a[i]=x;a[i+1]=water?Math.min(ceiling(x,z)-.3,g.y+(this.y-g.y)*k):ground(f.place,x,z)+.06;a[i+2]=z
    }
  }
}

