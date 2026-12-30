import * as T from 'three'
import {ground,openings,rng,base as terrain,clamp,river} from '../game/world'

/** 洞口與挖出來的坑。都用沙地的材質畫（世界座標貼圖，和地面接得起來）；頂點色 b：0 地面、.5 剛翻出來的沙、1 洞裡的黑。 */
const noise=(x:number,z:number)=>Math.sin(x*5.1+z*2.7)*.5+Math.sin(x*2.3-z*6.3)*.3+Math.sin(x*11+z*9)*.2
/** 相鄰土堆只畫離自己洞口近的那一半，不會把隔壁的洞蓋住 */
function mine(o:{x:number,z:number},e:number,seg:number,P:number[]){
  const x=(P[e*3]+P[(e-seg)*3])/2,z=(P[e*3+2]+P[(e-seg)*3+2])/2,d=Math.hypot(x-o.x,z-o.z)
  return openings.every(q=>q===o||(q.x===o.x&&q.z===o.z)||Math.hypot(x-q.x,z-q.z)>Math.max(.62,Math.min(d-.45,1.6)))
}
export function mounds(patches:(x:number,z:number)=>number){
  const P:number[]=[],C:number[]=[],I:number[]=[],seg=24
  for(const o of openings){
    const base=P.length/3,fx=o.fx,fz=o.fz,sx=fz,sz=-fx,y0=ground(o.x,o.z)
    // 隧道往後下方鑽進土堆：[深度, 半徑, 黑]
    P.push(o.x-fx*.40,y0-.40,o.z-fz*.40);C.push(0,0,1)
    const rings:[number,number,number][]=[[.42,.27,1],[.28,.31,1],[.14,.345,.93],[.03,.375,.72],[-1,.43,.52],[-1,.53,.44],[-1,.70,.34],[-1,.98,.20],[-1,1.38,.09],[-1,1.9,.02],[-1,2.6,0]]
    rings.forEach(([t,r,b],i)=>{
      for(let j=0;j<seg;j++){
        const a=j/seg*Math.PI*2,w=1+.07*Math.sin(a*3+o.x)+.05*Math.sin(a*5+o.z*2),c=Math.cos(a)*r*w*(i<6?1.12:1),s=Math.sin(a)*r*w*(i<6?.92:1)
        let x=o.x+sx*c+fx*s,z=o.z+sz*c+fz*s,y:number
        if(t>=0){y=ground(x,z)+.02-t*.95;x-=fx*t*.95;z-=fz*t*.95}
        else if(i===rings.length-1)y=ground(x,z)-.10
        else y=ground(x,z)+.03+(i<7?.057:i===7?.026:.009)*noise(x*2,z*2)+(i===4?.089:i===5?.113:i===6?.044:0)*(1-.35*Math.sin(a))
        P.push(x,y,z);C.push(clamp(1-river(x,z)/6),patches(x,z),b);const e=base+1+i*seg+j,n=base+1+i*seg+(j+1)%seg
        if(i){if(i<6||mine(o,e,seg,P))I.push(e-seg,e,n-seg,n-seg,e,n)}else I.push(base,e,n)
      }
    })
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setIndex(I);g.computeVertexNormals()
  const n=g.attributes.normal;if(n.getY(1+7*seg)<0){for(let i=0;i<I.length;i+=3){const k=I[i];I[i]=I[i+1];I[i+1]=k}g.setIndex(I);g.computeVertexNormals()}
  // Match the underlying terrain lighting before the skirt intersects the floor.
  const v=new T.Vector3(),s=new T.Vector3()
  for(let i=0;i<n.count;i++){
    const b=C[3*i+2];if(b>=.2)continue
    const x=P[3*i],z=P[3*i+2]
    s.set(terrain(x-.35,z)-terrain(x+.35,z),.7,terrain(x,z-.35)-terrain(x,z+.35)).normalize()
    v.fromBufferAttribute(n,i).lerp(s,clamp((.2-b)/.17)).normalize()
    n.setXYZ(i,v.x,v.y,v.z)
  }
  return g
}
/** 挖到一半的坑：半徑 1，翻出來的沙甩在 +z 那一側，邊緣慢慢散進地面 */
export function crater(){
  const R=rng(77),P:number[]=[0,-.10,0],C:number[]=[0,0,1],I:number[]=[],seg=34
  const rings:[number,number,number][]=[[.13,-.08,1],[.23,-.01,.95],[.32,.07,.78],[.40,.125,.56],[.52,.15,.50],[.68,.125,.47],[.88,.075,.44],[1.12,.032,.36],[1.42,.008,.20],[1.75,-.035,.04]]
  const lump=(a:number,r:number)=>.5*Math.sin(a*3+1.3+r*4)+.3*Math.sin(a*7-r*9)+.2*Math.sin(a*13+r*17)
  rings.forEach(([r,y,b],i)=>{for(let j=0;j<seg;j++){
    const a=j/seg*Math.PI*2,s=Math.max(0,Math.cos(a)),k=(1+.13*lump(a,i<3?0:r))*(i>3?.72+.62*s*s:1),h=y>0&&i>2?y*(.35+1.15*s*s)*(1+.35*lump(a+2,r*2))+(R()-.5)*.012:y
    P.push(Math.sin(a)*r*k,h,Math.cos(a)*r*k+(i>3?.05*i*s:0));C.push(0,0,b)
    const e=1+i*seg+j,n=1+i*seg+(j+1)%seg;if(i)I.push(e-seg,e,n-seg,n-seg,e,n);else I.push(0,e,n)
  }})
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setIndex(I);g.computeVertexNormals();return g
}
