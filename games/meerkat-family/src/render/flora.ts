import * as T from 'three'
import {patch,U} from './shared'

/** 草原上的植物：去背照片卡片（遠樹、枝葉、灌木）、真的樹幹、近處一根一根的草。放哪裡由 land.ts 決定。 */
const glow='reflectedLight.indirectDiffuse+=diffuseColor.rgb*uSunCol*(.068+.58*pow(max(0.,dot(normalize(vWP-cameraPosition),uSunDir)),2.));'
const card=(map:T.Texture,key:string,vert:Record<string,string>,frag:Record<string,string>={})=>{
  const m=new T.MeshLambertMaterial({map,side:T.DoubleSide,alphaTest:.42});m.alphaToCoverage=true
  return patch(m,{key,vert,frag:{normal_fragment_maps:'float leafL=dot(diffuseColor.rgb,vec3(.333));normal=normalize(normal+vec3(dFdx(leafL),dFdy(leafL),0.)*.53);',lights_fragment_end:glow+'reflectedLight.directDiffuse+=SUN*gSh*.055*leafL*pow(max(0.,dot(normal,normalize(normalize(vViewPosition)+directionalLights[0].direction))),18.);',...frag}})
}
/** 遠樹：永遠轉向鏡頭的一張卡。實例矩陣只放位置與大小（x、z 縮放要一樣） */
export const treeCard=(map:T.Texture)=>card(map,'tree-card',{
  beginnormal_vertex:'vec2 tdir=normalize(cameraPosition.xz-instanceMatrix[3].xz);vec3 objectNormal=normalize(vec3(tdir.x*.5,.75,tdir.y*.5));',
  begin_vertex:'vec3 transformed=vec3(tdir.y*position.x,position.y,-tdir.x*position.x);if(fract(instanceMatrix[3].x*7.3)>.5)vMapUv.x=1.-vMapUv.x;',
})
/** 三選一的貼圖：枝葉與灌木各有三株 */
const pick='vMapUv.x=(uv.x*.96+.02+floor(fract(instanceMatrix[3].x*3.7+instanceMatrix[3].z*5.1)*2.999))/3.;'
// One vaulted spray with two drooping wings. Normals follow its curved surface.
export function leafCluster(){
  const g=new T.PlaneGeometry(.99,1,2,2).translate(0,.5,0),p=g.attributes.position
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),y=p.getY(i)
    p.setXYZ(i,x*(.67+.43*Math.sin(2.8*y)),y-.36*x*x,.28*Math.sin(y*3.1)-.96*x*x+.13*x)
  }
  g.computeVertexNormals()
  return g
}
const sway='transformed.xz+=position.y*position.y*.074*sin(uTime*1.7+instanceMatrix[3].xz*.48);'
export function leafDepth(map:T.Texture){
  const d=new T.MeshDepthMaterial({map,side:T.DoubleSide,alphaTest:.42,depthPacking:T.RGBADepthPacking})
  d.customProgramCacheKey=()=> 'acacia-depth'
  d.onBeforeCompile=s=>{
    s.uniforms.uTime=U.uTime
    s.vertexShader='uniform float uTime;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n'+pick+sway)
  }
  return d
}
export const leafCard=(map:T.Texture)=>card(map,'leaf-card',{
  beginnormal_vertex:'vec3 objectNormal=normalize(normal+vec3(0.,.9,0.));',
  begin_vertex:`#C\n ${pick} ${sway}`,
})
export const bushCard=(map:T.Texture)=>card(map,'bush-card',{
  beginnormal_vertex:'vec3 objectNormal=normalize(vec3(normal.x*.4,1.,normal.z*.4));',
  begin_vertex:`#C\n ${pick} transformed.x+=position.y*position.y*.035*sin(uTime*1.9+instanceMatrix[3].x*2.);`,
})
export const upright=(w:number,h=1)=>new T.PlaneGeometry(w,h).translate(0,h/2,0)

/** 近處的真樹：會彎的枝幹（合成一個網格）＋枝葉落點。leafy=false 是枯樹 */
export function tree(out:{pos:number[],nor:number[],uv:number[],idx:number[]},R:()=>number,at:T.Vector3,size:number,leafy:boolean,spray:(p:T.Vector3,dir:T.Vector3,s:number)=>void){
  const up=new T.Vector3(0,1,0),X=new T.Vector3(),Y=new T.Vector3(),seg=8
  const limb=(p:T.Vector3,d:T.Vector3,len:number,r:number,depth:number,v:number)=>{
    const n=depth>2?6:4,q=p.clone(),t=d.clone().normalize(),base=out.pos.length/3,bend=new T.Vector3(R()-.5,(R()-.42)*.7,R()-.5).multiplyScalar(depth>3?.16:.34)
    X.crossVectors(Math.abs(t.y)>.9?new T.Vector3(1,0,0):up,t).normalize()
    for(let i=0;i<=n;i++){
      const u=i/n,flare=depth===4?1+.75*Math.pow(1-u,6):1,w=r*(1-u*.42)*flare*(1+.07*Math.sin(u*9+r*40))
      Y.crossVectors(t,X).normalize();X.crossVectors(Y,t).normalize()
      for(let j=0;j<=seg;j++){
        const a=j/seg*Math.PI*2,k=1+.10*Math.sin(a*3+u*4+r*50),c=Math.cos(a)*k,s=Math.sin(a)*k,nx=X.x*c+Y.x*s,ny=X.y*c+Y.y*s,nz=X.z*c+Y.z*s
        out.pos.push(q.x+nx*w,q.y+ny*w,q.z+nz*w);out.nor.push(nx,ny,nz);out.uv.push(j/seg*Math.max(1,Math.round(r*6)),v+u*len*.42)
        if(i&&j<seg){const e=base+i*(seg+1)+j,f=e-seg-1;out.idx.push(f,f+1,e,e,f+1,e+1)}
      }
      if(i<n){q.addScaledVector(t,len/n);t.addScaledVector(bend,1/n);if(depth<3)t.y+=(leafy?.10:.02)/n*3;t.normalize()}
      if(leafy&&depth<=1&&i>1)for(let k=0;k<(depth?1:2);k++){Y.set(R()-.5,.05+R()*.55,R()-.5).normalize().addScaledVector(t,.55).normalize();spray(q,Y.clone(),size*(.135+R()*.13))}
    }
    if(!depth)return
    const c=depth>=3?2+(R()>.55?1:0):2,o=R()*6.28
    for(let i=0;i<c;i++){
      const a=o+i*6.283/c+R()*.7,out2=depth>=3?.72:.95
      Y.set(Math.cos(a)*out2,0,Math.sin(a)*out2).addScaledVector(t,depth>=3?.95:.62);if(leafy&&depth<3)Y.y*=.55
      limb(q,Y.normalize(),len*(.60+R()*.22),r*(.52+R()*.12),depth-1,v+len*.42)
    }
  }
  limb(at,new T.Vector3((R()-.5)*.28,1,(R()-.5)*.28),size*.34,size*.036+.05,4,0)
}
export function geometry(o:{pos:number[],nor:number[],uv:number[],idx:number[]}){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(o.pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(o.nor,3));g.setAttribute('uv',new T.Float32BufferAttribute(o.uv,2));g.setIndex(o.idx);return g
}
/** 近處一叢草：細長、向外垂，幾根抽穗；根部綠褐、葉尖乾黃 */
export function tuft(R:()=>number,blades=64){
  const v:number[]=[],c:number[]=[],ix:number[]=[]
  for(let i=0;i<blades;i++){
    const a=R()*6.283,x=Math.sin(a),z=Math.cos(a),seed=i%7===0,h=seed?.86+R()*.24:.30+Math.pow(R(),.8)*.62,w=seed?.0031:.0039+R()*.0047,root=.02+Math.sqrt(R())*.12,bend=(seed?.10:.16)+R()*.34,n=seed?4:4,ry=R()*6.28,rx=Math.sin(ry)*.03,rz=Math.cos(ry)*.03,dry=R(),turn=(R()-.5)*1.6
    const P=(u:number)=>[root+bend*u*u*h,h*(u-(seed?.10:.38)*bend*2*u*u*u*u)] as const
    for(let j=0;j<=n;j++){
      const u=j/n,[l,y]=P(u),b=w*(j===n?.08:1-.35*u),q=turn*u+.35*Math.sin(u*4+a),px=Math.cos(a+q),pz=-Math.sin(a+q),s=v.length/3
      for(const k of [-1,1]){v.push(x*l+rx+px*b*k,y,z*l+rz+pz*b*k);const m=.42+.58*u;c.push((.40+.36*u+.08*dry)*m,(.33+.27*u+.03*dry)*m,(.13+.15*u)*m)}
      if(j)ix.push(s-2,s-1,s,s,s-1,s+1)
    }
    if(seed)for(let k=0;k<7;k++){ // 穗：沿著莖尖錯開的小穎片
      const u=.80+k*.034,[l,y]=P(u),s=v.length/3,g=(k%2?1:-1)*(.013-.0010*k),px=Math.cos(a),pz=-Math.sin(a)
      v.push(x*l+rx,y,z*l+rz,x*l+rx+px*g,y+.018,z*l+rz+pz*g,x*l+rx+x*.006,y+.034,z*l+rz+z*.006);for(let q=0;q<3;q++)c.push(.66+.1*dry,.50+.06*dry,.28);ix.push(s,s+1,s+2)
    }
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setIndex(ix)
  // 草葉用朝上為主的法線，整叢受光才柔和，不會一片亮一片黑
  const N=new Float32Array(v.length);for(let i=0;i<v.length;i+=3){const l=Math.hypot(v[i]*1.4,.8,v[i+2]*1.4);N[i]=v[i]*1.4/l;N[i+1]=.8/l;N[i+2]=v[i+2]*1.4/l}g.setAttribute('normal',new T.BufferAttribute(N,3));return g
}
