import type { Grid } from '../game/auto.ts'
import type { Destination } from '../game/guidance.ts'

// 同一份座標用於甲板、火線、人物、腳印和點按。船頭朝 -Z，右舷是撤離路線。
const stop=(x:number,z:number,icon:string,y=.87):Destination=>({x,z,y,icon,id:'deck/'+x+'/'+z})
export const stops=[
  stop(-1,.88,'ship'), stop(0,-9,'fog'), stop(0,-38,'support',1.04),
  stop(6.98,-41,'valve'), stop(6,-49,'fog'), stop(6,-80,'support',1.04),
  stop(6,-87,'support',1.04), stop(14,-87,'valve'), stop(14,-54,'winch'), stop(15.9,-28,'boat'),
]
export const crew=['uncle','guard','aunt'] as const
export const posts=[2,5,6]
export const lanes=[[0,-9,25],[6,-49,27]]
export class Deck implements Grid {
  cs=.5;nx=76;nz=188;x0=-20.25;z0=-90.25
  private cells=new Uint8Array(this.nx*this.nz)
  constructor(){
    for(let k=0;k<this.cells.length;k++){
      const x=this.x0+(k%this.nx+.5)*this.cs,z=this.z0+(Math.floor(k/this.nx)+.5)*this.cs
      if(x>=-19 && x<=1 && Math.abs(z)<=.75 ||
        Math.abs(x)<=1 && z>=-42 && z<=0 ||
        x>=0 && x<=7 && Math.abs(z+41)<=1 ||
        Math.abs(x-6)<=1 && z>=-88 && z<=-40 ||
        x>=6 && x<=14 && Math.abs(z+87)<=1 ||
        Math.abs(x-13)<=1 && z>=-87 && z<=-27 ||
        x>=13 && x<=15 && Math.abs(z+28)<=1)this.cells[k]=1
    }
  }
  idx(x:number,z:number){return Math.floor((z-this.z0)/this.cs)*this.nx+Math.floor((x-this.x0)/this.cs)}
  cost(k:number){return this.cells[k]||0}
  wall(k:number){return !this.cells[k]}
}
export class Crossing {
  deck=new Deck()
  p={x:-18,z:0,yaw:-Math.PI/2,pitch:-.12}
  n=0;t=0;water=0;finale=0;stride=0;kick=0
  // 攝影機前方的扇面逐步打開。水幕不會逾時，單指放開也能再走。
  fan=0
  openedAt=-10
  open(index:number){
    return this.n<=index?0:this.n>index+1?1:Math.min(1,(this.t-this.openedAt)*1.4)
  }
  get target(){return stops[this.n]}
  get mist(){return this.n===2 && this.p.z> -34 || this.n===5 && this.p.z> -76}
  get ready(){return this.distance<= (this.target.icon==='fog'?2.45:1.83)}
  get distance(){return Math.hypot(this.target.x-this.p.x,this.target.z-this.p.z)}
  get segment(){return this.n===0?0:this.n<=6?1:2}
  advance(){
    if(!this.target || !this.ready)return false
    this.openedAt=this.t;this.n++
    if(this.mist)this.kick=1
    if(!this.target)this.finale=.001
    return true
  }
  step(dt:number){
    if(this.finale){this.finale+=dt;return}
    this.t+=dt
    this.kick=Math.max(0,this.kick-dt*2.3)
    this.fan+=((this.mist?1:0)-this.fan)*Math.min(1,dt*8)
    if(this.mist)this.water+=dt*5
  }
  walk(dt:number,mx:number,my:number){
    const {p,deck}=this,cs=Math.cos(p.yaw),sn=Math.sin(p.yaw)
    const d=dt*(this.mist?.83:this.segment===2?.99:1.21)
    const x=p.x+d*(cs*mx+sn*my),z=p.z+d*(cs*my-sn*mx)
    // 沒有水幕不能硬闖。已通過的走道留下一條濕的退路。
    const limit=this.n<1?-1:this.n<2?-7.5:this.n<4?-42:this.n<5?-47.5:-89
    const oldX=p.x,oldZ=p.z
    if(deck.cost(deck.idx(x,p.z)) && (this.n>6 || x<9))p.x=x
    if(z>=limit && (p.x<11 || this.n>=8 || z< -85) && deck.cost(deck.idx(p.x,z)))p.z=z
    const moved=Math.hypot(p.x-oldX,p.z-oldZ)
    this.stride+=moved
    return moved
  }
  // 每道火牆被水幕推向兩旁，第二道有較強的側風。
  cooled(lane:number,z:number){
    const phase=lane?5:2
    return this.n<phase?0:this.n>phase || !this.mist?1:this.fan*Math.max(0,Math.min(1,(z-this.p.z+4.8)/2.1))
  }
}
