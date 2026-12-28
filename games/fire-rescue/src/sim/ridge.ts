// 24 公尺的山坡，每半公尺獨立推進。每段用手繪折線和這些剖面的交點決定開挖位置。
export const N=48, SEG=16
export const X=(i:number)=>i*.5-12
export type Point=[number,number]
export type RidgeSave={
  round:number; t:number; wave:number; age:number; tracks:number[][]; blade:number
  front:number[]; wet:number; water:number; misses:number; breaches:number; assisted:boolean; dawn:number
}
const clamp=(x:number,a:number,b:number)=>Math.min(b,Math.max(a,x))
const fresh=(round=1):RidgeSave=>({round,t:0,wave:0,age:0,tracks:[[]],blade:0,front:[],wet:0,water:0,misses:0,breaches:0,assisted:false,dawn:0})
export function readRidge(raw:unknown,night:boolean):RidgeSave {
  const s=raw as RidgeSave, last=night?4:2
  if(!s || !Number.isSafeInteger(s.round)||s.round<1)return fresh()
  const clean=fresh(s.round)
  if(!Number.isInteger(s.wave)||s.wave<0||s.wave>last||
    ![s.age,s.t,s.blade,s.wet,s.water,s.misses,s.breaches,s.dawn].every(v=>Number.isFinite(v)&&v>=0)||
    !Array.isArray(s.tracks)||s.tracks.length!==s.wave+1||
    !s.tracks.every((p,i)=>Array.isArray(p)&&(i<s.wave?p.length===49:[0,17,33,49].includes(p.length))&&
      p.every(z=>Number.isFinite(z)&&Math.abs(z)<=11))||
    !Array.isArray(s.front)||s.front.length!==49||!s.front.every(z=>Number.isFinite(z)&&Math.abs(z)<=20))return clean
  const len=Math.max(0,s.tracks[s.wave].length-1)
  if(s.blade>len||!Number.isInteger(s.wet)||s.wet>len/SEG||night&&s.wet<len/SEG-1||!night&&s.wet!==0||s.dawn && (s.wave!==last||s.blade<N||night&&s.wet<3))return clean
  return structuredClone(s)
}
export class RidgeSim {
  night:boolean; variant:number; s:RidgeSave
  gentle=false
  idle=5; waited=0; errors=0; flow=false; soak=0; pulse=0; landing=0
  constructor(night:boolean,raw?:RidgeSave,variant=0){
    this.night=night;this.variant=variant;this.s=readRidge(raw,night)
    if(!this.s.front.length)this.ignite()
  }
  get waves(){return this.night?5:3}
  get dir(){return (this.s.wave+this.variant)%2?-1:1}
  get wind(){return this.dir*(this.s.age<10?1:-1)}
  get track(){return this.s.tracks[this.s.wave]}
  get segments(){return Math.max(0,(this.track.length-1)/SEG)}
  get base(){return -6+this.s.wave*(this.night?2.9:5.6)}
  // 相鄰兩段共用一支樁，飛火越過舊防線後換向施工。
  stake(i:number):Point{
    return [this.dir*X(i*SEG),this.base+.52*Math.sin(i*1.9+this.s.wave*2.2+this.variant)]
  }
  private origin(i:number){
    const previous=this.s.tracks[this.s.wave-1]
    return previous?Math.min(this.base-.88,previous[N-i]+.75+.12*Math.sin(.51*i)):
      this.base-3.2-2.3*i/N+.28*Math.sin(.51*i)
  }
  private ignite(){
    const s=this.s
    for(let i=0;i<=N;i++)s.front[i]=this.origin(i)
  }
  get task(){
    if(this.s.dawn)return 'dawn'
    if(this.night && this.s.wet<this.segments)return 'water'
    if(this.segments<3 && this.s.blade>=this.segments*SEG-7)return 'line'
    return 'clear'
  }
  get hotspot():Point{
    const i=this.s.wet*SEG+10
    return [this.dir*X(i),this.track[i]+.7]
  }
  get canHelp(){return (this.task==='water'||this.task==='line') && (this.gentle || this.waited>=25||this.errors>=3&&this.waited>=6)}
  get done(){return this.s.dawn>=(this.night?12:5)}
  get blade():Point{
    const d=this.s.blade,j=Math.floor(d),p=this.track
    return p.length?[this.dir*X(d),p[j]+((p[j+1]??p[j])-p[j])*(d-j)]:this.stake(0)
  }
  cancel(){this.flow=false;this.soak=0}
  private next(){this.waited=this.errors=this.idle=0;this.cancel();this.pulse=1}
  fail(){this.errors++;this.s.misses++;this.idle=5}
  draw(points:Point[]){
    if(this.task!=='line'||points.length<2)return false
    const a=this.stake(this.segments),b=this.stake(this.segments+1),p=points.at(-1)!
    if(Math.hypot(points[0][0]-a[0],points[0][1]-a[1])>2.6||Math.hypot(p[0]-b[0],p[1]-b[1])>2.6)return false
    const path=[a[1]]
    let reach=0,prev:Point=a
    for(const q of points){
      const x=(q[0]-a[0])*this.dir
      if(!Number.isFinite(x+q[1])||x<reach-2.4||Math.abs(q[1]-this.base)>2.7)return false
      if(x<=reach)continue
      while(path.length<SEG && path.length*.5<=x){
        const t=path.length*.5, z=prev[1]+(q[1]-prev[1])*(t-reach)/(x-reach)
        // 樁旁自動收邊，中央保留玩家的彎道。
        const ref=a[1]+(b[1]-a[1])*t/8
        path.push(ref+clamp(z-ref,-.82,.82)*Math.min(1,t,8-t))
      }
      reach=x;prev=q
    }
    if(reach<5.4)return false
    while(path.length<=SEG)path.push(path.at(-1)!+(b[1]-path.at(-1)!)/(SEG+1-path.length))
    if(this.track.length)path.shift()
    this.track.push(...path);this.next();return true
  }
  assist(){
    if(!this.canHelp)return
    this.s.assisted=true
    if(this.task==='line')this.draw([this.stake(this.segments),this.stake(this.segments+1)])
    else {this.s.wet++;this.next()}
  }
  step(dt:number){
    const s=this.s,task=this.task
    this.idle+=dt;this.waited+=dt;this.pulse=Math.max(0,this.pulse-dt*2)
    this.landing=Math.max(0,this.landing-dt)
    if(s.dawn){s.dawn+=dt;return}
    s.t+=dt
    if(this.flow && task==='water'){
      this.soak+=dt;s.water+=dt*9;this.idle=0
      if(this.soak>=1.65){s.wet++;this.next()}
    }
    if(!this.track.length)return
    s.age+=dt
    const i=Math.floor(s.blade),p=this.track
    if(i<p.length-1){
      const speed=this.night?2.14:2.52
      s.blade=Math.min(p.length-1,s.blade+dt*speed/Math.hypot(1,2*(p[i+1]-p[i])))
    }
    // 一再失守後留出求助時間。施工完成時讓整面火牆實際抵達切口才換坡。
    const strength=s.breaches>=2 && this.waited>7 && task!=='clear'?.025:Math.max(.55,1-s.breaches*.16)
    let held=true,breach=false
    for(let j=0;j<=N;j++){
      const k=Math.min(2,Math.floor(j/SEG)), wet=k<s.wet
      const gust=1+this.wind*this.dir*(.5-j/N)*.52
      const rate=s.wave?(this.base-this.origin(j))/((this.night?12:10)+(this.night?15:13)*j/N):(this.night?.233:.22)
      const speed=rate*gust*(wet?.78:1)*strength
      const edge=s.front[j]+dt*(speed+(s.blade===N?1.5:0))
      if(j<=s.blade)s.front[j]=Math.min(p[j]-.38,edge)
      else {
        s.front[j]=edge
        if(this.gentle)s.front[j]=Math.min(edge,(p[j]??this.base)+.45)
        else if(edge>(p[j]??this.base)+.6)breach=true
      }
      if(s.front[j]<(p[j]??this.base)-.48)held=false
    }
    if(breach){
      // 失守只退回本段山坡，重試風勢減弱。不代畫，不清除已守住的地帶。
      s.breaches++;s.tracks[s.wave]=[];s.age=s.blade=s.wet=0;this.ignite()
      this.cancel();this.waited=0;this.idle=5;this.landing=1;return
    }
    if(s.blade===N && (!this.night||s.wet===3) && task!=='water' && held){
      if(s.wave===this.waves-1)s.dawn=.001
      else {s.wave++;s.age=s.blade=s.wet=0;s.tracks.push([]);this.ignite();this.landing=1}
      this.next();this.idle=5
    }else if(this.task!==task){this.waited=0;this.idle=5}
  }
  stars(par:number){
    const s=this.s
    return s.assisted||s.breaches>=3?1:s.breaches||s.t+s.dawn>par||s.misses>3?2:3
  }
}
