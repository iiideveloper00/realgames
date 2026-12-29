import { CatmullRomCurve3,Vector3 } from 'three'
import type { GameState } from './contract'
import { BRANCH, HOME, NEWHOME } from './field'
import { clamp } from './state'

type Solid={base:Vector3; axis:Vector3; height:number; radius:number; gate?:Vector3; disk?:boolean}
const trees:Solid[]=[]
const up=new Vector3(0,1,0)
// 橫枝和碰撞共用中心線，掛點仍是 BRANCH.hang。沿主枝取樣，避免舊直桿擋住空處。
export const branchSpine=new CatmullRomCurve3([
  new Vector3(9,175,-8),BRANCH.from,new Vector3(84,222,-82),
  new Vector3(151,213,-175),new Vector3(213,220,-248),
  BRANCH.hang.clone().add(new Vector3(0,3.05,0)),BRANCH.to,new Vector3(380,269,-433)
])
export const branchRadius=(t:number)=>.8+13.7*(1-t)**1.38+12*Math.exp(-t*t*31)
export const branchForks=[[.31,139,304,-76,8],[.49,88,273,-269,6],
  [.62,287,268,-244,4.7],[.81,285,261,-419,2.6],[.9,402,248,-368,1.9]]
function segment(base:Vector3,tip:Vector3,radius:number){
  const axis=tip.clone().sub(base),height=axis.length()
  trees.push({base,axis:axis.normalize(),height,radius})
}
trees.push({base:new Vector3(),axis:up,height:465,radius:46,gate:HOME.hole},
  {base:NEWHOME.p,axis:up,height:465,radius:52,gate:NEWHOME.hole})
for(let i=0;i<21;i++){
  segment(branchSpine.getPoint(i/21),branchSpine.getPoint((i+1)/21),branchRadius(i/21))
}
for(const [t,x,y,z,r] of branchForks){
  const start=branchSpine.getPoint(t),end=new Vector3(x,y,z)
  const mid=start.clone().lerp(end,.5);mid.y-=8
  segment(start,mid,r)
  segment(mid,end,r*.55)
  segment(mid,mid.clone().add(new Vector3(t<.6?-31:36,37,-34)),r*.48)
}
const cache=new WeakMap<GameState['flowers'],Solid[]>()
export function obstacles(s:GameState) {
  let shapes=cache.get(s.flowers)
  if(shapes) return shapes
  shapes=trees.slice()
  let bells=0
  for(const f of s.flowers) {
    if(f.kind==='sunflower') shapes.push({base:f.p.clone().addScaledVector(f.n,-3.7),axis:f.n,height:3.8,radius:f.r*.9,disk:true})
    if(f.kind==='foxglove' && bells++%4===0) {
      const base=f.p.clone().addScaledVector(f.n,-6.2)
      base.y-=f.h
      shapes.push({base,axis:up,height:f.h*2,radius:2.15})
    }
  }
  cache.set(s.flowers,shapes)
  return shapes
}
const v=new Vector3(),delta=new Vector3(),offset=new Vector3()
// 將線段投影到圓柱軸及垂直平面，兩個有效區間的交集就是遮擋。
export function clearance(s:GameState,a:Vector3,b:Vector3) {
  delta.subVectors(b,a)
  const length=delta.length()
  let stop=1
  for(const shape of obstacles(s)) {
    const {base,axis,height,radius,gate}=shape
    v.subVectors(a,base)
    if(Math.abs(v.x)>length+radius+height*Math.abs(axis.x) ||
       Math.abs(v.z)>length+radius+height*Math.abs(axis.z)) continue
    const u=v.dot(axis),d=delta.dot(axis)
    let lo=0,hi=stop
    if(Math.abs(d)<1e-8) {
      if(u<0||u>height) continue
    } else {
      const t=-u/d,e=(height-u)/d
      lo=Math.max(0,Math.min(t,e))
      hi=Math.min(hi,Math.max(t,e))
      if(lo>hi) continue
    }
    const A=delta.lengthSq()-d*d,B=v.dot(delta)-u*d,C=v.lengthSq()-u*u-radius*radius
    if(A<1e-8) { if(C>0) continue }
    else {
      const det=B*B-A*C
      if(det<0) continue
      const root=Math.sqrt(det)
      lo=Math.max(lo,(-B-root)/A)
      hi=Math.min(hi,(-B+root)/A)
      if(lo>hi) continue
    }
    if(gate) {
      // 留出真正的樹洞通道，側向看仍以洞口外壁為界。
      const sign=gate===HOME.hole?-1:1
      const inside=(t:number)=>Math.abs(a.x+delta.x*t-gate.x)<12 &&
        Math.abs(a.y+delta.y*t-gate.y)<14 && sign*(a.z+delta.z*t-gate.z)>-18
      if(inside(lo) && inside(hi)) continue
      if(inside(lo)) {
        for(let j=0;j<9;j++) {
          const mid=(lo+hi)/2
          if(inside(mid)) lo=mid
          else hi=mid
        }
      }
    }
    stop=lo
  }
  return stop===1?1:Math.max(.001,stop-.24/(length||1))
}
export function separate(s:GameState,previous:Vector3) {
  const p=s.bee.p
  for(const shape of obstacles(s)) {
    const {base,axis,height,radius,gate}=shape
    if(gate) continue
    v.subVectors(p,base)
    if(Math.abs(v.x)>radius+1+height*Math.abs(axis.x)||Math.abs(v.z)>radius+1+height*Math.abs(axis.z)) continue
    const u=v.dot(axis)
    // 離開花瓣下方時預留相機空間，沿盤底滑出邊緣才爬升。
    const below=shape.disk?3.1:.42
    if(u< -below||u>height+.42) continue
    v.addScaledVector(axis,-u)
    if(v.lengthSq()>(radius+.45)**2) continue
    const prior=offset.subVectors(previous,base).dot(axis)
    if(shape.disk && (prior>=height || prior<=0 || v.length()<radius-.2)) {
      const side=prior>height*.5?height+.42:-below
      p.addScaledVector(axis,side-u)
    } else {
      if(v.lengthSq()<1e-8) v.set(1,0,0)
      p.copy(base).addScaledVector(axis,clamp(u,-.42,height+.42)).addScaledVector(v.normalize(),radius+.46)
    }
  }
}
