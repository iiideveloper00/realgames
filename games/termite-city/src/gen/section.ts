import {V,clamp,mix} from '../core/math'
import {Field,smoothMin} from '../sim/field'
import type {Bite} from '../sim/save'
import {mesh} from './nets'

export type Plan={cm:number,rooms:number,bites:Bite[],id:number,whole?:boolean}
/** Below ground these are plain distances. Above it x and w are shares of the
 * girth and y a share of the height. A side room opens on the left-hand face. */
export type Room={x:number,y:number,w:number,h:number,comb?:boolean,side?:boolean,at:number}
export const rooms:Room[]=[
  {x:9,y:-8.5,w:8.2,h:4.3,at:0},
  {x:24,y:-13,w:6.6,h:3.9,at:2,comb:true},{x:12,y:-19.5,w:5.8,h:3.3,at:2,comb:true},
  {x:.48,y:.14,w:.27,h:2.7,at:3},{x:26.5,y:-5,w:3.9,h:2.2,at:3},
  {x:.37,y:.36,w:.2,h:2.5,at:4},{x:11,y:-11,w:5.6,h:3.4,at:4,comb:true,side:true},
  {x:12,y:-3.6,w:3.6,h:2.1,at:5,side:true},{x:23,y:-22,w:5.2,h:2.9,at:5,comb:true},
  {x:.29,y:.56,w:.145,h:2.3,at:6},{x:.21,y:.73,w:.1,h:1.9,at:6},
  {x:.4,y:.19,w:.2,h:2.3,at:6,side:true},{x:9,y:-20,w:5,h:3,at:6,comb:true,side:true}
]
const ducts:[number,number][]=[[0,1],[1,2],[0,3],[1,4],[3,5],[2,8],[5,9],[9,10],[7,6],[6,12],[11,7]]
export const tall=(cm:number)=>4.2+Math.sqrt(cm)*3.1
export const girth=(cm:number)=>15+8*clamp(cm/150)
export function place(r:Room,cm:number) {
  if (r.y<0) return {...r}
  const H=tall(cm),R=girth(cm)
  return {...r,x:r.x*R,y:r.y*H,w:r.w*R,h:r.h*clamp(H/30,.7,1.35)}
}
/** The face at x=CUT looks right, the one at z=0 looks at the camera. */
export const CUT=-4
export const FRONT=21

/** Pull cells next to a slice exactly onto it, and their rims onto the outline. */
function crisp(v:Float32Array,i:number,whole:(x:number,y:number,z:number)=>number,lip:number) {
  let x=v[i],y=v[i+1],z=v[i+2]
  const side=x<CUT+.7?1:0
  const front=!side && Math.abs(z)<.7,left=side && z>-.7 && z<FRONT-.7 && Math.abs(x-CUT)<.7
  const block=side && Math.abs(z-FRONT)<.7
  if (!front && !left && !block) return
  if (left) x=CUT
  else z=front?0:FRONT
  const s=.3
  let w=whole(x,y,z)
  for (let k=0;k<4;k++) {
    // Slide within the plane only.
    const a=(left?whole(x,y,z+s)-whole(x,y,z-s):whole(x+s,y,z)-whole(x-s,y,z))/(2*s)
    const b=(whole(x,y+s,z)-whole(x,y-s,z))/(2*s)
    const l=Math.max(.2,a*a+b*b)
    if (!k && Math.abs(w)/Math.sqrt(l)>.72) break
    const t=clamp(w/l,-.6,.6)
    if (left) z-=t*a
    else x-=t*a
    y-=t*b
    w=whole(x,y,z)
  }
  v[i]=x
  v[i+1]=y
  v[i+2]=z
  if (w>.5) return
  v[i+3]=left?1:0
  v[i+4]=0
  v[i+5]=left?0:1
  v[i+6]=lip
  v[i+9]=-1
}
/** One solid of earth, sliced like a cake, then hollowed by what was dug. */
export function section(plan:Plan) {
  const H=tall(plan.cm),n=plan.rooms
  const R=girth(plan.cm)
  const list=rooms.map(r=>({...place(r,plan.cm),d:0}))
  for (const r of list) r.d=r.w*.8
  const cave=list.filter(r=>r.at<=n)
  const links=ducts.filter(([a,b])=>Math.max(rooms[a].at,rooms[b].at)<=n).map(([a,b])=>[list[a],list[b]])
  const reach3=(r:typeof list[0],x:number,y:number,z:number)=>r.side?
    Math.hypot((z-r.x)/r.w,(y-r.y)/r.h,(x-CUT+1)/r.d):Math.hypot((x-r.x)/r.w,(y-r.y)/r.h,(z+1)/r.d)
  const marks=plan.bites.slice(-26).map((b,i)=>{
    if (b.shape!==undefined) {
      const k=(plan.bites.length-1-i)%15/15
      return {a:[b.angle,3.44+.18*k,2.94+.12*k,b.angle][b.shape],
        t:[.94-.23*k,.67-.32*k,.52-.39*k,.93-.1*k][b.shape],s:.97+.26*Math.sin(b.angle)}
    }
    return {a:b.angle*2.4+i*.35,t:.1+.62*((i*.618)%1),s:.7+.3*Math.sin(b.x*3+i)}
  })
  const spire=[{a:2.4,r:.62,h:.52},{a:3.7,r:.66,h:.4},{a:.6,r:.6,h:.33},{a:5.1,r:.5,h:.62}]
  const whole=(x:number,y:number,z:number)=>{
    const grain=.42*Math.sin(x*.71+z*.43)*Math.cos(y*.57-z*.36)+.23*Math.sin(x*1.47-y*1.21)*Math.sin(z*1.33+y*.4)
    const rad=Math.hypot(x,z)
    const edge=clamp((60-Math.abs(x))/12)*(plan.whole?clamp((37-Math.abs(z-2))/10):clamp((z+32)/10))
    let d=y-edge*(.55+.5*Math.sin(x*.13)*Math.cos(z*.17)+grain*.6)
    // The spire and its lesser pinnacles share a fluted, rain-worn profile.
    const cone=(cx:number,cz:number,r:number,h:number,k:number)=>{
      const t=clamp(y/h),a=Math.atan2(z-cz,x-cx)
      const flute=1+.13*Math.sin(a*5+k+t*2)*(1-t*.5)+.06*Math.sin(a*11-t*7+k)
      const s=r*(.13+.87*Math.pow(1-t,1.25))*flute+1.6*Math.exp(-y*.55)
      return Math.max((Math.hypot(x-cx,z-cz)-s)*.86,(y-h)*.8)
    }
    const near=y>-9 && rad<R*1.55+5
    let body=near?cone(0,0,R,H,0):9
    if (near && H>9) for (const p of spire) {
      const q=R*p.r
      body=smoothMin(body,cone(Math.cos(p.a)*q,Math.sin(p.a)*q,R*.36,H*p.h,p.a*7),2.4)
    }
    if (near) for (const m of marks) {
      const reach=R*(.2+.86*Math.pow(1-m.t,1.2))
      const q=Math.hypot(x-Math.cos(m.a)*reach,(y-m.t*H)*.62,z-Math.sin(m.a)*reach)-1.9-m.s
      body=smoothMin(body,q,1.9)
    }
    d=smoothMin(d,body+grain,2.2)
    let air=1e3
    if (plan.whole && plan.cm===300 && y>H-6) {
      let open=d
      for (let i=-1;i<=1;i++) open=Math.max(open,.72-Math.hypot(x-i*1.65,z+.46-i*.34)+grain*.1)
      return open
    }
    if (plan.whole) return Math.max(d,y>H-6?1.2-Math.hypot(x-.4,z+.7)+grain*.15:-9)
    for (const r of cave) {
      const e=reach3(r,x,y,z)
      air=Math.min(air,(e-1)*Math.min(r.w,r.h)*.9+grain*.35)
    }
    for (const [a,b] of links) {
      const along=a.side?z:x,off=a.side?x-CUT+.8:z+.8
      const ex=b.x-a.x,ey=b.y-a.y
      const t=clamp(((along-a.x)*ex+(y-a.y)*ey)/(ex*ex+ey*ey))
      const bow=Math.sin(t*Math.PI)*1.5
      air=smoothMin(air,Math.hypot(along-a.x-ex*t+bow,y-a.y-ey*t+bow*.4,off)-1.3+grain*.25,.8)
    }
    // Before the first repair, daylight falls straight into the royal room.
    if (!n) air=smoothMin(air,Math.max(Math.hypot(x-9,z+1)-3.6-grain,-8-y),1.4)
    if (n>2) {
      const sway=.4+.7*Math.sin(y*.16)
      if (y>-6 && y<H*.985) air=smoothMin(air,Math.hypot(x-sway,z+.7)-1.25-.4*(1-y/H)+grain*.25,.8)
    }
    return Math.max(d,-air)
  }
  // Cut a quarter away. The left block keeps standing in front.
  const solid=(x:number,y:number,z:number)=>{
    // Nothing to resolve in the open air or far inside the removed quarter.
    if (plan.whole) return y>H+4?3:whole(x,y,z)
    if (y>H+4 || (z>2.6 && x>CUT+2.6)) return 3
    if (y<-3 && z<-13) return -3
    return Math.max(whole(x,y,z),Math.min(z,x-CUT),z-FRONT)
  }
  const field=new Field(solid,1,new V(-60,plan.whole?-3:-31,plan.whole?-34:-32),new V(120,H+(plan.whole?7:35),plan.whole?74:55))
  const vertices:Float32Array[]=[],indices:Uint16Array[]=[]
  let count=0,faces=0
  for (const key of field.dirty) {
    const c=mesh(field,key)
    if (!c.indices.length) continue
    vertices.push(c.vertices)
    indices.push(c.indices)
    count+=c.vertices.length
    faces+=c.indices.length
  }
  const v=new Float32Array(count),index=new Uint32Array(faces)
  let a=0,b=0
  vertices.forEach((block,i)=>{
    const base=a/10
    v.set(block,a)
    a+=block.length
    for (const k of indices[i]) index[b++]=k+base
  })
  for (let i=0;i<v.length;i+=10) {
    const x=v[i],y=v[i+1],z=v[i+2]
    let old=0,fresh=0,comb=0,lip=1
    if (!plan.whole) for (const r of cave) {
      const ey=(y-r.y)/r.h,e=reach3(r,x,y,z)
      if (e>2.2) continue
      // Lamplight pools low in the bowl and leaves the ceiling in shade.
      const g=Math.exp(-Math.max(0,e-.95)*3.4)*(1-.62*clamp(ey+.45,0,1))
      if (r.at===n) fresh=Math.max(fresh,g)
      else old=Math.max(old,g)
      lip=Math.min(lip,.42+clamp((e-1)*1.6))
      if (r.comb && e<1.2) comb=Math.max(comb,clamp((-ey-.05)*2))
    }
    if (!plan.whole) for (const [a,b] of links) {
      const along=a.side?z:x,off=a.side?x-CUT+.8:z+.8
      const dx=b.x-a.x,dy=b.y-a.y
      const t=clamp(((along-a.x)*dx+(y-a.y)*dy)/(dx*dx+dy*dy))
      const bow=Math.sin(t*Math.PI)*1.5
      const d=Math.hypot(along-a.x-dx*t+bow,y-a.y-dy*t+bow*.4,off)
      old=Math.max(old,.54*clamp(2.6-d)*(.85+.15*Math.cos(t*11)))
    }
    v[i+6]=mix(v[i+6],1,.2)
    v[i+7]=old
    v[i+8]=fresh
    v[i+9]=comb>.25?2:0
    if (!plan.whole) crisp(v,i,whole,lip)
  }
  return {vertices:v,indices:index,id:plan.id,whole:!!plan.whole}
}
