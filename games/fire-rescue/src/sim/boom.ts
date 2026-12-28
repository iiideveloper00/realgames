// 車外操作：轉台橫移、仰角與伸縮各有慣性。座標是梯頭離開地面停靠點的公尺數。
export const FAMILY = [
  [-5.1,6.6,'kid','弟弟'], [1.7,6.6,'aunt','媽媽'], [5.1,6.6,'uncle','爸爸'], [-1.7,6.6,'cat','橘貓']
] as const
export const ROOF = [
  [5.1,6.6,'girl','妹妹'], [-1.7,9.6,'ama','阿嬤'], [-5.1,15.6,'agong','阿公'],
  [1.7,18.6,'aunt','陳小姐'], [-1.7,24.6,'guard','管理員']
] as const
export const REACH = 4.8
export interface BoomSave {
  n:number; aboard:boolean; x:number; y:number; reach:number; t:number; heat:number
  water:number; rough:number; assisted:boolean; collapse:number
}
const clamp = (x:number, min:number,max:number)=>Math.max(min,Math.min(max,x))
export function readBoom(q:Partial<BoomSave> = {}, night=false):BoomSave {
  const num=(v:unknown, max=1e6, min=0)=>typeof v==='number' && Number.isFinite(v) ? clamp(v,min,max) : 0
  const n=Math.floor(num(q.n,(night?ROOF:FAMILY).length-1))
  return { n, aboard:q.aboard===true, x:num(q.x,6,-6), y:num(q.y,night?25:8), reach:num(q.reach,REACH),
    t:num(q.t), heat:night ? num(q.heat ?? .65,1) : 0, water:num(q.water), rough:num(q.rough),
    assisted:q.assisted===true, collapse:night && n===4 && q.aboard ? num(q.collapse,5) : 0 }
}
export type Move = 'swing'|'raise'|'extend'|'pull'|'lower'|'center'|'cannon'|'still'
const SPEED = [2.5,2.1,2]
const TOL = [.38,.32,.19]
export class BoomSim {
  night:boolean
  list:typeof FAMILY|typeof ROOF
  s:BoomSave
  // 右手往上為正、往右伸長。向量與按鈕只由實際輸入更新。
  input=[0,0,0]
  spray=false
  private v=[0,0,0]
  private brake=[0,0,0]
  sway=0; private drift=0
  stable=0; stuck=0; idle=5; private best=Infinity
  private last?:Move
  private jet=0
  private heldAtDock=false
  flow=false; done=false; shake=false
  learned:(id:Move)=>void=()=>{}
  constructor(night:boolean, q?:Partial<BoomSave>) {
    this.night=night; this.list=night?ROOF:FAMILY
    this.s=readBoom(q,night)
  }
  get target(){return this.list[this.s.n] ?? this.list[this.list.length-1]}
  get dx(){return (this.s.aboard?0:this.target[0])-this.s.x}
  get dy(){return (this.s.aboard?0:this.target[1])-this.s.y}
  get dz(){return (this.s.aboard?0:REACH)-this.s.reach}
  get hot(){return this.night && !this.s.aboard && this.s.heat>.14}
  get near(){return Math.abs(this.dx)<1.45 && Math.abs(this.dy)<1.55}
  get move():Move {
    if(this.s.aboard && Math.abs(this.dz)>TOL[2]) return 'pull'
    if(Math.abs(this.dx)>TOL[0]) return this.s.aboard?'center':'swing'
    if(Math.abs(this.dy)>TOL[1]) return this.s.aboard?'lower':'raise'
    if(this.hot) return 'cannon'
    if(Math.abs(this.dz)>TOL[2]) return 'extend'
    return 'still'
  }
  get axis(){const k=this.move;return k==='swing'||k==='center'?0:k==='raise'||k==='lower'?1:k==='pull'||k==='extend'?2:-1}
  get direction(){return Math.sign(this.axis===0?this.dx:this.axis===1?this.dy:this.dz)}
  get front(){return Math.min(24,2.7+this.s.t*.155)}
  get canHelp(){return !this.done && this.stuck>=25}
  get progress(){return Math.min(1,this.stable/1.65)}
  cancelled(){this.heldAtDock=false}
  clear(){this.heldAtDock=false;this.input.fill(0);this.brake.fill(0);this.spray=this.flow=false;this.jet=0}
  // 卡住後由玩家按救援鈕，只協助眼前一步。不觸發 did，這次不給技巧星。
  help(){
    if(!this.canHelp)return
    const s=this.s,axis=this.axis
    this.clear(); this.v.fill(0); this.sway=this.drift=0
    if(axis===0)s.x+=this.dx
    if(axis===1)s.y+=this.dy
    if(axis===2)s.reach+=this.dz
    if(this.move==='cannon' && axis===-1)s.heat=0
    this.stuck=0; s.assisted=true
  }
  private travel(i:number,d:number,dt:number,id:Move) {
    const u=this.input[i], before=this.v[i]
    if(!u || Math.sign(u)!==this.brake[i])this.brake[i]=0
    const want=this.brake[i]?0:u*SPEED[i]
    let v=before+(want-before)*Math.min(1,dt*(u?7:11))
    const step=v*dt
    // 抵達刻度時煞住；手指鬆開或反推才離開。沒有推到刻度就不會吸過去。
    if(Math.abs(d)>TOL[i] && Math.abs(d-step)<=TOL[i] && u*d>0){
      this.brake[i]=Math.sign(u); v=0; this.learned(id)
    }
    this.v[i]=v
    if(Math.abs(before)>1.5 && before*u<0)this.s.rough++
    this.drift+=(v-before)*(i===0?1.05:i===1?.46:.72)
    return step
  }
  step(dt:number,touching=false){
    if(this.done)return
    const s=this.s, back=s.aboard
    s.t+=dt
    const prev=this.move
    if(this.stable<.65){
      s.x=clamp(s.x+this.travel(0,this.dx,dt,back?'center':'swing'),-6,6)
      s.y=clamp(s.y+this.travel(1,this.dy,dt,back?'lower':'raise'),0,this.night?25:8)
      s.reach=clamp(s.reach+this.travel(2,this.dz,dt,back?'pull':'extend'),0,REACH)
    }
    // 阻尼擺，收放太快時乘客會縮回去。
    this.drift-=dt*(26*this.sway+3.9*this.drift)
    this.sway+=this.drift*dt
    const rocking=Math.abs(this.sway)+Math.abs(this.drift)*.14>.105
    this.flow=this.night && this.spray && !back && this.stable<.65
    const hit=this.flow && this.near
    if(this.flow)s.water+=dt*8
    if(this.night && !back && this.stable<.65){
      // 火線追上時復燃加快，先壓住再趁空檔靠窗。
      const old=s.heat
      this.jet=hit?this.jet+dt:0
      s.heat=clamp(old+dt*(hit?-.265:old<.14?.012:this.front>=this.target[1]-3?.067:.022),0,1)
      if(old>.14 && !this.hot && hit){s.heat=0;if(this.jet>=.7)this.learned('cannon')}
    }
    if(this.night && back && s.n===4 && (s.collapse || s.reach<REACH-.7 || s.y<23.4))s.collapse=Math.min(5,s.collapse+dt)
    const move=this.move, axis=this.axis
    // 約十二秒就會復燃。重噴時保留伸梯或放手已等的時間，否則永遠等不到協助。
    if(prev!==move || this.last!==move)this.idle=5
    if(move!=='cannon' || this.last!=='extend' && this.last!=='still'){
      const dist=axis===0?Math.abs(this.dx):axis===1?Math.abs(this.dy):axis===2?Math.abs(this.dz):this.hot?s.heat:0
      if(this.last!==move || this.best-dist>.04){this.last=move;this.best=dist;this.stuck=0}
    }
    if((axis>=0 && this.input[axis]*this.direction>0)||hit&&this.hot)this.idle=0
    else this.idle+=dt
    this.stuck+=dt
    const held=!!(this.input[0]||this.input[1]||this.input[2]||this.spray)
    if(move!=='still')this.heldAtDock=false
    else if(held && this.stable<.65)this.heldAtDock=true
    // 手指滑回中心，推力歸零但還沒放手。
    const bad=rocking || touching || held || Math.abs(this.v[0])>.07 || Math.abs(this.v[1])>.07 || Math.abs(this.v[2])>.07
    if(move==='still' && bad && !this.shake && this.stable<.65 && Math.abs(this.drift)>2.8)s.rough++
    this.shake=bad
    if(this.stable>=.65 || move==='still' && !bad && prev==='still')this.stable+=dt
    else this.stable=0
    if(this.stable<1.65)return
    if(this.heldAtDock)this.learned('still')
    this.stable=0; this.clear(); this.v.fill(0)
    s.aboard=!back
    if(back){
      this.done=++s.n===this.list.length
      s.heat=this.night?.65:0
    }
  }
  stars(par:number){return this.s.assisted?1:this.s.t<=par && this.s.rough<3?3:2}
}
