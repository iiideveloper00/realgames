import * as T from 'three'
import { groundY,rng } from '../game/field'
import { batch,flush,mat,put,rot,scale,Surface,tau,up,v } from './surface'


// Coordinates are centimetres. Only the invisible outer seam of each patch wraps.
export const terrainGLSL=`
float soilHeight(vec2 q){
  float x=q.x,z=q.y,d=length(q);
  return (14.*sin(x*.0041+1.3)*cos(z*.0035)+7.*sin(x*.011+z*.0083)
    +2.2*sin(x*.037-z*.029)+26.*sin((x-z)*.0011+.6))*(.25+.75*min(1.,d/700.))
    -6.+16.*exp(-max(0.,d-40.)/26.);
}
vec3 tileRoot(vec2 q,float span){
  q+=span*floor((cameraPosition.xz-q)/span+.5);
  return vec3(q.x,soilHeight(q),q.y);
}
`

type Kind='stone'|'clod'|'twig'|'leaf'|'clover'|'dandelion'|'bud'|'wilt'
// kind, number, patch edge, material, contact radius
const patches:[Kind,number,number,number,number][]=[
  ['stone',54,95,7,1.35],['clod',39,88,10,1.08],['twig',17,110,11,2.7],
  ['leaf',23,105,8,2.9],['clover',27,109,12,2.1],['dandelion',7,125,9,1.5],
  ['bud',8,142,12,1.9],['wilt',7,140,13,1.8]
]
function geometry(key:Kind,part:number){
  const g=new Surface(),origin=new T.Vector3()
  if(key==='clod'||key==='stone'){
    g.grid(6,3,part,(u,t,p)=>{
      const a=tau*u,r=Math.sin(Math.PI*t)*(1+.16*Math.cos(3*a+t)+.08*Math.sin(5*a))
      p.set(Math.cos(a)*r,t*1.4-.38,Math.sin(a)*r*.72)
    })
  }else if(key==='twig'){
    const branch=new T.Vector3(.2,.31,.4)
    g.tube(new T.Vector3(-3.5,.05,-.3),branch,.26,.17,part,5)
    g.tube(branch,new T.Vector3(3.8,.1,.8),.17,.09,part,5)
    g.tube(branch,new T.Vector3(1.5,.9,-1.3),.13,.03,part,4)
  }else if(key==='leaf'){
    g.grid(3,7,part,(u,t,p)=>{
      const w=(u-.5)*2.7*Math.sin(Math.PI*t)**.7
      p.set(w+.17*Math.sin(t*5),.11+.24*Math.abs(w)+.41*t**4,5.6*t-2.8)
    })
  }else if(key==='clover'){
    for(let i=0;i<3;i++)g.grid(4,3,part,(u,t,p)=>{
      const w=2*u-1,r=t*(2.26-.41*(1-Math.abs(w))**4)
      p.set(w*Math.sin(t*2.67),.34+.64*t+.26*Math.abs(w),r).applyAxisAngle(up,i*tau/3)
    })
  }else{
    const h=key==='bud'?26:key==='wilt'?30:16,tip=new T.Vector3(1.3,h,0)
    g.tube(origin,tip,.14,.083,2,4,2,.59)
    if(key==='bud')g.grid(7,4,12,(u,t,p)=>{
      const r=Math.sin(Math.PI*t)**.74*(1+.14*Math.cos(u*tau*5))
      p.set(r*Math.sin(tau*u),2.8*t,r*Math.cos(tau*u)).add(tip)
    })
    else for(let i=0;i<(key==='wilt'?10:36);i++){
      const a=i*2.39996
      if(key==='wilt')g.grid(1,3,part,(u,t,p)=>p.set((u-.5)*.83,-t*t*(1.6+.65*Math.cos(a)),2.1*t).applyAxisAngle(up,a).add(tip))
      else{
        const y=(i+.5)/18-1,r=Math.sqrt(1-y*y)
        const d=new T.Vector3(Math.sin(a)*r,y,Math.cos(a)*r)
        g.grid(1,2,9,(u,t,p)=>p.copy(tip).addScaledVector(d,1.83*t).addScaledVector(v.set(Math.cos(a),0,-Math.sin(a)),(u-.5)*(.049+.41*t**5)))
      }
    }
  }
  return g.geometry()
}
export function litter(scene:T.Scene,m:T.Material){
  const random=rng(9031),max=patches.reduce((n,p)=>n+p[1],0)
  const shade=new T.ShaderMaterial({uniforms:{fade:{value:1}},transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,
    vertexShader:terrainGLSL+`
      varying vec2 coord; varying float opacity;
      void main(){
        vec3 root=tileRoot(instanceMatrix[3].xz,instanceColor.x);
        float d=length(root.xz-cameraPosition.xz)/instanceColor.x;
        coord=uv*2.-1.;opacity=1.-smoothstep(.35,.49,d);
        vec3 p=root+mat3(instanceMatrix)*position;
        p.y=soilHeight(p.xz)+.065;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,
    fragmentShader:`uniform float fade;varying vec2 coord; varying float opacity;
      void main(){
        vec2 q=coord+vec2(.16*coord.y*coord.y,.061*sin(coord.x*8.));
        float a=max(0.,1.-dot(q,q));
        gl_FragColor=vec4(.009,.004,.001,.62*fade*opacity*a*a);}`})
  const shadows=batch(new T.PlaneGeometry(2,2).rotateX(-Math.PI/2),shade,max+18,scene)
  shadows.renderOrder=-2
  const batches=[shadows]
  for(const [key,n,span,part,r] of patches){
    const o=batch(geometry(key,part),m,n,scene)
    for(let i=0;i<n;i++){
      const w=.45+random()**1.6*1.12
      v.set(random()*span,0,random()*span)
      rot.setFromAxisAngle(up,tau*random())
      put(o,mat.compose(v,rot,scale.set(w,w*(.86+.33*random()),w)),span,random(),random())
      put(shadows,mat.compose(v,rot,scale.set(w*r,1,w*r*(key==='twig'?.36:1.1))),span,0,0)
    }
    batches.push(o)
  }
  // A few staggered three-toed tracks share the contact falloff.
  for(let step=0;step<6;step++)for(let toe=-1;toe<=1;toe++){
    const angle=.31*toe+.16*Math.sin(step*2)
    v.set(21+(step%2)*2.8+toe*.38+step*.6,0,15+step*6.4)
    mat.compose(v,rot.setFromAxisAngle(up,angle),scale.set(.21,1,1.26-.22*Math.abs(toe)))
    put(shadows,mat,109,0,0)
  }
  for(const o of batches)flush(o)
  return (p:T.Vector3,density:number,blend:number)=>{
    const visible=density>0 && p.y-groundY(p.x,p.z)<73
    for(const o of batches)o.visible=visible && blend<1
    shade.uniforms.fade.value=1-blend
  }
}