import * as T from 'three'
import {rng,tau} from '../core/math'

export type Species='worker'|'soldier'|'queen'|'king'|'alate'|'matabele'
type Point=[number,number,number]
const axis=new T.Vector3(0,0,1)
/** Bake tapered limbs, beads and shell plates into one indexed geometry.
 * part.x identifies a joint, part.y identifies a point along its bone. */
export function anatomy(species:Species,lod:number) {
  const pos:number[]=[],colors:number[]=[],parts:number[]=[],idx:number[]=[],uv:number[]=[]
  const detail=[22,13,8,5][lod]
  const queen=species==='queen',soldier=species==='soldier',ant=species==='matabele'
  const dark=species==='king'||species==='alate'
  const shell=ant?0x1b1517:dark?0x4a2212:soldier?0x492216:0x92512b
  const chest=ant||dark?shell:soldier?0x986238:0xc49e73
  const cream=ant?0x211d22:dark?0x512c21:0xdec398
  const joint=ant?0x2a1d1f:dark?0x7d4229:0x78442a
  const random=rng(17)
  const v=new T.Vector3()
  const rotation=new T.Quaternion()
  function oval(center:Point,radii:Point,color:number,part:number,segments=detail,
    rows=Math.ceil(segments*.68),end?:Point,tip=.76) {
    const start=pos.length/3
    const c=new T.Color(color)
    const [cx,cy,cz]=center
    const [rx,ry,rz]=radii
    let length=0
    if (end) {
      v.set(end[0]-cx,end[1]-cy,end[2]-cz)
      length=v.length()
      rotation.setFromUnitVectors(axis,v.normalize())
    }
    for (let i=0;i<=rows;i++) {
      const t=i/rows
      const theta=t*Math.PI
      let rad=end?1+(tip-1)*t:Math.sin(theta)
      const abdomen=part===2
      const band=Math.pow(Math.max(0,Math.cos(t*tau*(queen?12:8))),8)
      if (abdomen) rad*=1-(queen?.051:.044)*band
      for (let j=0;j<=segments;j++) {
        const u=j/segments,a=u*tau
        v.set(Math.cos(a)*rx*rad,Math.sin(a)*ry*rad,end?length*t:-rz*Math.cos(theta))
        if (part===1 && segments===detail && !ant && !dark) {
          // Broad temples taper into a flattened clypeus over the jaws.
          v.x*=1.03-.21*t*t
          v.y*=.89-.1*t
          v.y-=head*.13*t*t
        }
        if (end) v.applyQuaternion(rotation)
        pos.push(cx+v.x,cy+v.y,cz+v.z)
        const shade=.94+.06*Math.sin(a)-(abdomen && (dark||ant)?band*.4:0)
        colors.push(c.r*shade,c.g*shade,c.b*shade)
        parts.push(part,t)
        uv.push(u,t)
        if (j===segments || i===rows) continue
        const k=start+i*(segments+1)+j
        idx.push(k,k+1,k+segments+1,k+1,k+segments+2,k+segments+1)
      }
    }
  }
  const sides=[7,5,4,3][lod]
  function rod(a:Point,b:Point,r:number,c:number,id:number,tip=.7) {
    oval(a,[r,r,r],c,id,sides,1,b,tip)
  }
  const head=queen?.51:soldier?1.52:1
  const hz=queen?3.57:2.85
  const hy=queen?.74:1.26
  const legY=queen?.48:1
  const stretch=queen?3.52:1.97
  oval([0,queen?1.04:1.31,queen?-1:ant?-2.65:-1.97],
    [queen?1.18:1.36,queen?1.02:1.15,ant?1.66:stretch],cream,2,detail,queen?[96,48,18,6][lod]:[64,24,12,5][lod])
  oval([0,legY+.17,queen?2.62:.67],queen?[.55,.56,.85]:[1.02,.89,ant?1.13:1.56],chest,0)
  if (!ant) oval([0,legY+.16,queen?2.12:-.46],[queen?.64:.97,.79,.93],joint,0)
  else oval([0,1.18,-.66],[.33,.34,.95],shell,0)
  oval([0,hy,hz],[head*1.2,head,head*1.26],shell,1)
  for (const sign of [-1,1]) {
    if (lod<2 || dark || ant) {
      oval([sign*head*1.02,hy+.17*head,hz+.44*head],[.142,.155,.19],0x261512,8,6,4)
    }
    const jaw:Point=[sign*.55*head,hy-.29*head,hz+.82*head]
    const bend:Point=[sign*.67*head,hy-.5*head,hz+head*(soldier?1.95:1.49)]
    const tip:Point=[sign*.1,hy-.32*head,hz+head*(soldier?2.62:1.81)]
    rod(jaw,bend,.215*head,0x562c1c,sign>0?5:6)
    rod(bend,tip,.13*head,0x422417,sign>0?5:6,.06)
    let root:Point=[sign*.7*head,hy+.31*head,hz+.91*head]
    const beads=[13,8,4,1][lod]
    if (ant) {
      const elbow:Point=[sign*2.35,hy+1.1,hz+1.35]
      rod(root,elbow,.084,joint,3)
      root=elbow
    }
    let last=root
    for (let j=1;j<=beads;j++) {
      const t=j/beads
      const q:Point=[root[0]+sign*t*(ant?-.24:1.45)*head,
        root[1]+head*(.56*Math.sin(t*3)-t*.56),root[2]+2.35*t*head]
      rod(last,q,.054*head,joint,3)
      if (lod<2) oval(q,[.087*head,.092*head,.105*head],joint,3,lod?4:7,lod?3:5)
      last=q
    }
    for (let i=0;i<3;i++) {
      const id=10+(i+(sign>0?3:0))*3
      const z=(queen?2.62:.66)+(1-i)*(queen?.48:.86)
      const span=queen?.67:1
      const hip:Point=[sign*.68*span,legY,z]
      const knee:Point=[sign*2.03*span,legY+.52*span,z+(1-i)*.52*span]
      const foot:Point=[sign*(i===1?3.16:2.62)*span,.085,z+(1-i)*1.42*span-.38]
      rod(hip,knee,.137*span,joint,id)
      rod(knee,foot,.132*span,joint,id+1,.48)
      rod(foot,[foot[0]+sign*.42,.044,foot[2]-.32],.082*span,joint,id+2,.23)
      if (lod<2) oval(knee,[.12,.12,.12],joint,id+1,5,3)
    }
    if (species==='alate') for (let i=0;i<2;i++) {
      oval([sign*(1.09+i*.42),2.53+i*.19,-3.5],[1.04,.047,5.9],0xe3c699,4,lod>=2?5:12,lod>=2?5:16)
    }
    if (lod<=1 && !ant && !queen) for (let j=0;j<(lod?10:64);j++) {
      const a=.25+random()*2.6,b=random()*Math.PI
      const x=Math.sin(a)*Math.cos(b)*sign,y=Math.sin(a)*Math.sin(b),z=Math.cos(a)
      const q:Point=[1.36*x,1.31+1.15*y,-1.97+1.97*z]
      rod(q,[q[0]+.17*x,q[1]+.17*y,q[2]-.13],.019,dark?0x8a5a3a:0xaa8356,7,.05)
    }
  }
  const geo=new T.InstancedBufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  geo.setAttribute('part',new T.Float32BufferAttribute(parts,2))
  geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  geo.setIndex(idx)
  geo.computeVertexNormals()
  weld(geo)
  return geo
}
/** Coincident seam vertices share one normal, so round bodies show no crease. */
function weld(geo:T.BufferGeometry) {
  const p=geo.getAttribute('position'),n=geo.getAttribute('normal'),id=geo.getAttribute('part')
  const seen=new Map<string,number[]>()
  for (let i=0;i<p.count;i++) {
    const key=[p.getX(i),p.getY(i),p.getZ(i),id.getX(i)].map(x=>Math.round(x*2e3)).join()
    const same=seen.get(key)
    if (same) same.push(i)
    else seen.set(key,[i])
  }
  for (const list of seen.values()) {
    if (list.length<2) continue
    let x=0,y=0,z=0
    for (const i of list) {
      x+=n.getX(i)
      y+=n.getY(i)
      z+=n.getZ(i)
    }
    const l=Math.hypot(x,y,z)||1
    for (const i of list) n.setXYZ(i,x/l,y/l,z/l)
  }
}
