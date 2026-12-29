export type Point = {x:number,z:number}
export const point = (x=0,z=0)=>({x,z})
export const clamp = (v:number,a=0,b=1)=>Math.max(a,Math.min(b,v))
export const angle = (v:number)=>Math.atan2(Math.sin(v),Math.cos(v))
export const distance = (a:Point,b:Point)=>Math.hypot(a.x-b.x,a.z-b.z)
export const bearing = (a:Point,b:Point)=>Math.atan2(b.x-a.x,b.z-a.z)
export function rng(seed:number){return ()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)}
export const post = point(0,10), log = point(-7,19)
export const meals = [point(1,12),point(16,32),point(-5,48)]
export const holes = [point(0,0),point(-2,1),point(2,1),point(3,-1),point(-3,-1),
  point(-6,24),point(7,6),point(-8,7),point(10,36),point(-21,34),point(31,26),point(-42,-15),
  point(36,-20),point(0,-30),point(-25,4),point(45,52),point(10,64),point(-61,40),point(-45,72)]
export const trees = [point(-9,19),point(13,14),point(-13,30),point(18,39),point(-14,-8)]
// 演重頭戲的空地：草矮矮的、沒有樹，才看得清楚（圓心、半徑）
export const clearings=[[8,72,13],[-58,40,13],[-5,13,3.2],[9,28,3.2],[-6,43,4],[2,9,2.4],[3,22,2.4],[8,19,3]]
for(let i=1;i<9;i++)clearings.push([4-7.2*i,73-3.7*i,4.5],[6.5-7.2*i,68-3.7*i,6])
/** 0＝空地中央，1＝空地外 */
export function open(x:number,z:number){let v=1;for(const [a,b,r] of clearings)v=Math.min(v,clamp((Math.hypot(x-a,z-b)/r-.82)*3.5));return v}
const rand=rng(421)
for(let i=0;i<76;i++){
  const p=point(rand()*220-110,rand()*220-110)
  if(Math.abs(p.x)<21&&p.z>-15&&p.z<52||holes.some(h=>distance(h,p)<5)||clearings.some(([x,z,r])=>Math.hypot(p.x-x,p.z-z)<r+3))continue
  trees.push(p)
}
trees.push(point(25,59))
export function river(x:number,z:number){return Math.abs(x-18+8*Math.sin(z*.062)+2*Math.sin(z*.19))}
const bump=(x:number,z:number,r:number)=>Math.max(0,1-(x*x+z*z)/(r*r))**2
// 洞口朝哪一邊開（老家的朝外；其他的朝路線），以及洞口背後的小土堆
export const openings=holes.map((h,i)=>{
  let a=i===0?1.15:i<5?Math.atan2(h.x,h.z):i===5?.35:Math.atan2(1.8*Math.sin(h.z*.24)-h.x,.4)
  a+=.25*Math.sin(i*2.7);return {x:h.x,z:h.z,fx:Math.sin(a),fz:Math.cos(a)}
})
// 一個腳掌只會踩到附近的土堆。用涵蓋整個半徑的格子保留原本的地面公式。
const nearby=new Map<number,typeof openings>()
for(const o of openings){
  for(let x=Math.floor((o.x-3)/8);x<=Math.floor((o.x+3)/8);x++)
    for(let z=Math.floor((o.z-3)/8);z<=Math.floor((o.z+3)/8);z++){
      const key=x*64+z
      if(!nearby.has(key))nearby.set(key,[])
      nearby.get(key)!.push(o)
    }
}
export function mound(x:number,z:number){
  let y=0
  const local=nearby.get(Math.floor(x/8)*64+Math.floor(z/8))
  if(!local)return 0
  for(const o of local){
    const a=x-o.x+o.fx*.62,b=z-o.z+o.fz*.62,q=1-(a*a+b*b)/4.2
    if(q>0)y=Math.max(y,.60*q*q)
  }
  return y
}
export function ground(x:number,z:number){return base(x,z)+mound(x,z)}
export function base(x:number,z:number){
  const r=river(x,z), outer=clamp((Math.hypot(x,z-12)-28)/60)
  return .52*Math.sin(x*.14+z*.08)+.4*Math.cos(z*.22-x*.045)+.09*Math.sin(x*.51+z*.38)
    + outer*(3.2*Math.sin(x*.071+z*.1)+1.9*Math.cos(z*.149)+outer*4)
    -.72*clamp(1-r/6)**2+1.35*bump(x,z-10,4.6)+.84*bump(x,z,6)
    +.95*bump(x+7,z-19,3.2)+.47*bump(x+6,z-24,2.8)
}
export function nearest(p:Point){
  let best=holes[0],d=Infinity
  for(const h of holes){const v=distance(h,p);if(v<d){best=h;d=v}}
  return best
}
export function avoid(p:Point){
  p.x=clamp(p.x,-106,106);p.z=clamp(p.z,-106,106)
  for(const t of trees){
    const x=p.x-t.x,z=p.z-t.z
    if(x*x+z*z>=1.45)continue
    const k=1.21/(Math.hypot(x,z)||1)
    p.x=t.x+(x||.001)*k;p.z=t.z+z*k
  }
}
// 把會穿過樹幹的線段分成兩段，行走與畫路共用。
export function waypoint(a:Point,b:Point,out:Point){
  const dx=b.x-a.x,dz=b.z-a.z,d=Math.hypot(dx,dz)||1
  let first=d
  out.x=b.x;out.z=b.z
  for(const t of trees){
    const x=t.x-a.x,z=t.z-a.z,l=(x*dx+z*dz)/d,s=(x*dz-z*dx)/d
    if(l<=0||l>=first||Math.abs(s)>1.28)continue
    const r=(s<0?1:-1)*1.9/d
    out.x=t.x+dz*r;out.z=t.z-dx*r;first=l
  }
  return out
}
