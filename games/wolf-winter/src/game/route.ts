import { Vector3 } from 'three'
import { dist, type P2 } from './creature'
import type { Game } from './game'
import { riverDist } from '../render/field'
import { U } from '../render/shared'

// 在雪地上只重算前方改變的路段。繞行用跟角色相同的樹幹、岩石和洞口。
export class Route {
  points: P2[] = []
  direct=true
  private destination?: P2
  private origin={x:0,z:0}
  private sample = new Vector3()
  private refresh = 0
  private end = {x:Infinity,z:Infinity}
  constructor(private g: Game) {}
  blocked(a:P2,b:P2,radius=.68) {
    const g=this.g, n=Math.ceil(dist(a,b)/.65), p=this.sample
    // 落水幼狼在洞內，走到能叼起的冰緣就停。
    const reach=g.pups.some(c=>c.inWater>0&&b===c.pos)?3.4:b===g.bear?.pos?4.9:b===this.destination ? .8 : 0
    const length=dist(a,b)
    let y=g.env.ground(a.x,a.z)
    for(let i=1;i<n;i++){
      const t=i/n,x=a.x+(b.x-a.x)*t,z=a.z+(b.z-a.z)*t
      if(length*(1-t)<reach)break
      p.set(x,0,z)
      const next=g.env.ground(x,z)
      if (g.stage.forest.collide(p,radius) || !g.env.iceAt(x,z) || next-y>.56 ||
        (U.uThaw.value.y>.5 && riverDist(x,z)<-1 && !g.env.raft(x,z))) return i/n
      y=next
    }
    return 0
  }
  private detour(a:P2,b:P2){
    // 只在直線受阻時展開鄰近的格子。每找到一個轉角就先試能否直達，
    // 避免整條山谷每格搜尋。最後沿父節點收回最少的可視路段。
    type Node = P2 & {cost:number, score:number, parent?:Node}
    const start:Node={x:a.x,z:a.z,cost:0,score:0}
    let closest=start
    const open=[start],seen=new Set<number>()
    for(let i=0;i<110 && open.length;i++){
      let k=0
      for(let j=1;j<open.length;j++)if(open[j].score<open[k].score)k=j
      const v=open[k];open[k]=open[open.length-1];open.pop()
      if(dist(v,b)<dist(closest,b))closest=v
      if(!this.blocked(v,b,i<8 ? .55 : .39)){
        let end:P2=b
        for(let q:Node|undefined=v;q?.parent;q=q.parent){
          if(this.blocked(q.parent,end,.44)){this.points.unshift(q);end=q}
        }
        this.points.push(b)
        return
      }
      for(let x=-1;x<=1;x++)for(let z=-1;z<=1;z++){
        if(!x&&!z)continue
        const dx=v.x-a.x+x*1.5,dz=v.z-a.z+z*1.5, key=dx*1024+dz
        if(seen.has(key))continue
        const q={x:a.x+dx,z:a.z+dz}
        if(!this.g.env.iceAt(q.x,q.z)||this.g.stage.forest.collide(this.sample.set(q.x,0,q.z),.43)||this.blocked(v,q,.38))continue
        seen.add(key)
        const cost=v.cost+(x&&z?2.12:1.5)
        open.push({...q,cost,score:cost+dist(q,b)*1.25,parent:v})
      }
    }
    // 找不到直達段時先引到最接近目標的安全轉角，下次從新位置接著算。
    for(let v:Node|undefined=closest;v?.parent;v=v.parent)this.points.unshift(v)
    if(!this.points.length)this.points.push(start)
  }
  update(dt:number,goal:P2,special:boolean) {
    const p=this.g.player.pos, list=this.points
    this.destination=goal
    const moved=dist(this.origin,p)>.20 || dist(this.end,goal)>.20
    const tailChanged=list.length>1 && (goal.x!==this.end.x || goal.z!==this.end.z)
    const replan=special || !list.length || (this.refresh-=dt)<=0 || dist(this.end,goal)>.55 || moved && this.blocked(p,list[0],.42) ||
       tailChanged && this.blocked(list[list.length-2],goal,.42)
    if(replan){
      list.length=0
      if(special || !this.blocked(p,goal))list.push(goal)
      else this.detour(p,goal)
      this.direct=list[list.length-1]===goal
      this.end.x=goal.x;this.end.z=goal.z
      this.refresh=.38
    }
    if(moved || replan){this.origin.x=p.x;this.origin.z=p.z}
    if(this.direct)list[list.length-1]=goal
    while(list.length>1 && dist(p,list[0])<.85 && !this.blocked(p,list[1],.44)) list.shift()
    return list[0]
  }
}
