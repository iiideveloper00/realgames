import * as T from 'three'
import { V, clamp, lerp, noise2, rng, smooth } from '../core/math'
import { Buf, bladesGeo, fixWinding, rockGeo, tube } from '../gen/geo'
import type { Blade } from '../world/layout'
import { M, patch, slot } from '../world/materials'
import { W, H, type Flood } from './flood'

// 格心在偶數取樣點，四周留三格零值。每次挖掘只上傳一張 R8，網格和索引不變。
const nx=2*(W+5)+1, ny=2*(H+5)+1
export const depth=3.6
export class Relief {
  private sum=new Float32Array(nx*ny)
  private edge=new Float32Array(nx*ny)
  private weights=new Float32Array(121)
  readonly data=new Uint8Array(nx*ny)
  readonly map=new T.DataTexture(this.data,nx,ny,T.RedFormat)
  constructor() {
    this.map.minFilter=this.map.magFilter=T.LinearFilter
    // 固定的土粒阻力讓輪廓有缺口，重挖時邊緣不閃動。
    for(let k=0;k<this.edge.length;k++){
      const x=k%nx,y=Math.floor(k/nx)
      this.edge[k]=.15*noise2(x*.33,y*.26)+.074*noise2(x*.92,y*.81)
    }
    for(let j=-5;j<=5;j++) for(let i=-5;i<=5;i++)
      this.weights[(j+5)*11+i+5]=Math.exp(-(i*i+j*j)/5.12)/4.02
  }
  carve(open:Uint8Array) {
    const a=this.sum
    a.fill(0)
    for(let k=0;k<open.length;k++) if(open[k]) {
      let p=(2*Math.floor(k/W)+1)*nx+2*(k%W)+1
      for(let j=0,n=0;j<11;j++,p+=nx) for(let i=0;i<11;i++) a[p+i]+=this.weights[n++]
    }
    for(let k=0;k<a.length;k++) this.data[k]=Math.round(255*smooth(.105,.79,a[k]+this.edge[k]*Math.min(1,a[k]*4,Math.max(0,(1-a[k])*4))))
    this.map.needsUpdate=true
  }
  at(x:number,y:number) {
    x=clamp(x*2+6,0,nx-1.01); y=clamp(y*2+6,0,ny-1.01)
    const k=Math.floor(x)+nx*Math.floor(y), u=x%1, a=this.data
    return lerp(lerp(a[k],a[k+1],u),lerp(a[k+nx],a[k+nx+1],u),y%1)/255
  }
}
const rough=(x:number,y:number)=>noise2(x*.31,y*.43)*.56+noise2(x*.98,y*.98)*.21
const reliefGLSL=`
uniform sampler2D cut;
float hole(vec2 p){return texture2D(cut,(p*vec2(2.,-2.)+6.5)/vec2(${nx}.,${ny}.)).r;}`

export function wall(field:Relief,rooms:T.Vector4,stone:T.Vector4[],ants:T.Vector4[]) {
  const geo=new T.PlaneGeometry(104,46,208,92).translate(40,-22.5,0)
  const p=geo.attributes.position
  for(let i=0;i<p.count;i++) {
    const x=p.getX(i), y=-p.getY(i)
    // 外圈延伸到安全區以外。第一排只改高度，維持所有三角形朝 +Z。
    if(x===-12||x===92) p.setX(i,x<0?-100:180)
    if(y===45.5) p.setY(i,-120)
    if(y<0) p.setY(i,.58+.34*noise2(x*.65,1)+.13*noise2(x*1.7,3))
    p.setZ(i,rough(x,y))
  }
  geo.computeVertexNormals()
  const mat=patch(new T.MeshStandardMaterial({roughness:.92}),{
    uniforms:{cut:{value:field.map},soil:slot('soil'),soilN:slot('soil_n'),rooms:{value:rooms},stone:{value:stone},ants:{value:ants}},
    vPars:reliefGLSL+' varying vec3 wallN; varying float hollow,glow; uniform vec4 rooms;',
    vMain:`
vec2 p=position.xy, a=vec2(.5,0.);
hollow=hole(p); transformed.z=position.z*(1.-.88*hollow)-${depth}*hollow;
vec2 slope=vec2(hole(p+a)-hole(p-a),hole(p+a.yx)-hole(p-a.yx));
wallN=vec3(normal.xy/max(normal.z,.01)*(1.-.88*hollow)+(${depth}+.88*position.z)*slope,1.);
vec2 d=p-rooms.xy,e=p-rooms.zw;
glow=exp(-dot(d,d)*.013)+.82*exp(-dot(e,e)*.018);
    `,
    fPars:'varying vec3 wallN; varying float hollow,glow; uniform sampler2D soil,soilN; uniform vec4 stone[2],ants[7]; vec3 grain; float shaft,dampSoil;',
    // 表土吃天光，洞緣反暖光，深處只留蟻室透出的光。接觸陰影跟著腹部轉向。
    fMap:`{
vec3 n=normalize(wallN); vec2 uv=vW.xy;
vec3 S=vec3(1.,0.,0.), T=vec3(0.,1.,0.);
if(abs(n.x)>max(abs(n.y),n.z)){ S=vec3(0.,0.,-sign(n.x)); uv.x=dot(vW,S); }
else if(abs(n.y)>n.z){ T=vec3(0.,0.,-sign(n.y)); uv.y=dot(vW,T); }
uv=mat2(.96,.28,-.28,.96)*uv/22.+.027*sin(vW.yx*vec2(.63,.24));
vec3 c=texture2D(soil,uv).rgb*.8+texture2D(soil,uv*2.7).rgb*.55;
vec2 b=texture2D(soilN,uv).xy*2.-1.+(texture2D(soilN,uv*2.7).xy*2.-1.)*.46;
vec3 bump=S*b.x+T*b.y;
grain=normalize(n+(bump-n*dot(n,bump))*.82);
float strata=vn(vec3(vW.x*.07,vW.y*.31+vW.z*.14,3.));
float band=-vW.y+1.4*sin(vW.x*.16)+strata*3.4;
float clay=smoothstep(6.,10.,band)-smoothstep(16.,23.,band);
float seam=sin(band*.94+strata*2.5);
dampSoil=clamp(.62*smoothstep(17.,36.,band)+.28*strata+.38*hollow,0.,1.);
c*=mix(vec3(1.15,.98,.75),vec3(.76,.8,.89),dampSoil);
c*=mix(vec3(1.),vec3(1.16,.8,.61),clay)*(.94+.12*seam);
float rim=smoothstep(.025,.24,hollow)*(1.-smoothstep(.24,.7,hollow));
float facing=saturate(dot(n,vec3(-.59,.69,.39)));
float lip=1.-smoothstep(.38,.94,hollow);
c*=mix(.31,1.,lip+smoothstep(.91,1.,hollow)*.75);
shaft=glow*(.16+.43*hollow)+rim*(.08+.37*facing);
c*=1.+rim*(2.8*facing-.55);
for(int i=0;i<2;i++){
  vec2 q=(vW.xy-stone[i].xy+vec2(-.24,.38))*stone[i].zw;
  c*=mix(.36,1.,smoothstep(.78,1.48,dot(q,q)));
}
if(hollow>.62){
  float shade=0.;
  for(int i=0;i<7;i++){
    vec2 q=vW.xy-ants[i].xy, f=ants[i].zw;
    vec2 uvA=vec2(dot(q,f)*.42,dot(q,vec2(-f.y,f.x)));
    shade=max(shade,1.-smoothstep(.04,1.,dot(uvA,uvA)));
  }
  c*=1.-shade*.68; shaft*=1.-shade*.74;
}
diffuseColor.rgb=c*mix(vec3(.96,.82,.73),vec3(1.65,1.28,.93),strata)
  *mix(1.48+1.4*smoothstep(-25.,0.,vW.y),.38+.34*glow,hollow);
    }`,
    fRough:'roughnessFactor=mix(.94,.37,dampSoil);',
    fNormal:'normal=normalize(mat3(viewMatrix)*grain);',
    fEmis:'totalEmissiveRadiance+=shaft*vec3(1.,.48,.14)*(.069+diffuseColor.rgb*1.45);'
  })
  return new T.Mesh(geo,mat)
}

// 沿用草地的折葉、枝幹收尖與樹皮 UV。分枝大半埋入土裡。
export function planting() {
  const random=rng(1902), blades:Blade[]=[], wood=new Buf()
  for(let i=0;i<140;i++) {
    const x=random()*102-11, z=-1-random()*4, h=.85+random()**2*4, lean=random()*5-2.5
    const pts=[0,.27,.62,1].map(u=>V(x+lean*u*u,h*u-.32,z+u*.6))
    blades.push({pts,side:V(1,0,random()-.5).normalize(),w:.11+random()*.32,nrm:V(0,0,1),hue:random(),dry:random()**3,group:i})
  }
  for(let i=0;i<34;i++) {
    const x=random()*98-9, a=random()*3-1.5, n=2+random()*4, w=.13+random()*.32
    const mid=V(x+a,-n*.43,.1)
    tube(wood,{pts:[V(x,.48,-.45),mid,V(x+a*.7+.6,-n*.72,.04),V(x+a*1.7,-n,-.48)],r:[w,w*.67,.09,.018],kind:'bark',group:-1,seed:i})
    tube(wood,{pts:[mid,V(x+a+1,-n*.61,.15),V(x+a+1.5,-n*.9,-.32)],r:[w*.4,.065,.015],kind:'bark',group:-1,seed:i})
  }
  return [new T.Mesh(fixWinding(bladesGeo(blades)),M.blade),new T.Mesh(fixWinding(wood.geo()),M.bark)]
}

// 四種岩層尺寸在進場時就建完，換層只平移，不再傳整份頂點與法線。
export function boulder(w:number) {
  const i=w-4
  const g=rockGeo({c:V(),sc:V(w,w===4?3:4,2.65),q:new T.Quaternion(),kind:'rock',moss:.25,tint:new T.Color(.82,.74,.65),
    R:(x,y,z)=>1+.09*noise2(x*2.7+i,y*2.7+z)+.04*noise2(x*5,z*7)})
  const mesh=new T.Mesh(g,M.rock)
  return {mesh,place(s:Flood) {
    const rock=s.rocks.find(r=>r[2]===w)
    mesh.visible=!!rock
    if(!rock) return
    mesh.position.set(rock[0],-rock[1],-.52)
  }}
}
