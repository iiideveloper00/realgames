import * as T from 'three'
import { rng } from '../game/field'
import { batch,mat,put,tau } from './surface'
import type { Light } from './materials'

// 兩種輪廓共用一張小圖，RG 是草叢的亮度與覆蓋，BA 是葉簇。縮圖也保留細葉的平均亮度。
function silhouettes() {
  const n=256,data=new Uint8Array(n*n*4),rand=rng(364)
  for(let i=0;i<190;i++){
    const x=rand()*n,h=80+rand()*167,w=1+rand()*4,bend=(rand()-.5)*78,tone=95+rand()*150
    for(let y=0;y<h;y++){
      const t=y/h,c=x+bend*t*t,r=w*(1-t*t)
      for(let j=Math.ceil(c-r);j<=c+r;j++){
        const k=4*(y*n+((j+n)%n))
        data[k]=tone*(.65+.35*t);data[k+1]=255
      }
    }
  }
  for(let i=0;i<65;i++){
    const a=rand()*tau,r=Math.sqrt(rand())*98,x=128+r*Math.cos(a),y=128+r*Math.sin(a)
    for(let j=0;j<27;j++){
      const az=rand()*tau,s=Math.sin(az),c=Math.cos(az),d=Math.sqrt(rand())*24
      const len=5+rand()*9,tone=62+rand()*166
      for(let h=-len;h<=len;h++){
        const w=3.4*(1-h*h/(len*len))*(1+.24*Math.cos(h*1.55))
        for(let b=-w;b<=w;b+=.75){
          const X=Math.round(x+c*(d+h)-s*b),Y=Math.round(y+s*(d+h)+c*b)
          if(X<1||X>254||Y<1||Y>254)continue
          const k=4*(Y*n+X)
          data[k+2]=tone+(b>0?20:0);data[k+3]=255
        }
      }
    }
  }
  const t=new T.DataTexture(data,n,n)
  t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.needsUpdate=true
  return t
}

// 草與樹葉都是寫深度的剪影，沒有多層半透明排序。兩棵樹共用同一個已預編的材質。
export function foliage(u:Light) {
  const mask=silhouettes()
  const m=new T.ShaderMaterial({
    uniforms:{...u,mask:{value:mask},density:{value:1}},side:T.DoubleSide,
    vertexShader:`
      uniform float clock,wind,storm,dusk,density;
      uniform vec3 sunDir,haze;
      varying vec2 st;
      varying vec3 shade,light;
      varying float crown,mist;
      void main(){
        st=uv;
        vec3 root=instanceMatrix[3].xyz;
        float seed=instanceColor.y;
        crown=instanceColor.x;
        vec3 p=(instanceMatrix*vec4(position,1.)).xyz;
        if(crown<.5){
          // 固定相對格，風、明暗及位置由世界格號決定。外圈先在霧裡收攏才換格。
          float span=instanceColor.z;
          vec2 cell=floor(cameraPosition.xz/span+.5)+root.xz;
          uint hash=uint(int(cell.x))*1597334677u ^ uint(int(cell.y))*3812015801u ^ uint(span);
          hash=(hash^(hash>>16u))*2246822507u;hash^=hash>>13u;
          if(float(hash>>24u)/256.>density){gl_Position=vec4(2.,2.,2.,1.);return;}
          vec2 jitter=vec2(float(hash&255u),float((hash>>8u)&255u))/256.;
          seed=float((hash>>16u)&255u)/256.;
          vec2 q=(cell+jitter-.5)*span;
          float x=q.x,z=q.y,dist=length(q);
          // 與 field.groundY 共用地形，根埋在土面下。
          float y=(14.*sin(x*.0041+1.3)*cos(z*.0035)+7.*sin(x*.011+z*.0083)
            +2.2*sin(x*.037-z*.029)+26.*sin((x-z)*.0011+.6))*(.25+.75*min(1.,dist/700.))
            -6.+16.*exp(-max(0.,dist-40.)/26.);
          root=vec3(x,y-4.-span*.12,z);
          float rise=7.*sin(.017*x+.011*z)+5.*cos(.022*z-.009*x);
          float h=29.+13.*seed+5.*sin(.053*x+.034*z)+.13*span+rise;
          float a=6.283185*seed;
          vec2 offset=mat2(cos(a),-sin(a),sin(a),cos(a))*vec2(position.x*(1.93+.68*jitter.x),position.y*.42);
          p=root+vec3(offset.x*span,h*position.y,offset.y*span);
        }
        float d=length(root-cameraPosition);
        float wave=sin(dot(root.xz,vec2(.025,.013))-clock*(1.55+wind)+sin(.021*root.z-clock));
        float back=pow(max(0.,dot(normalize(root-cameraPosition),sunDir)),3.);
        if(crown<.5){
          float span=instanceColor.z;
          float k=length(root.xz-cameraPosition.xz)/span;
          float fade=smoothstep(.88,2.25,d/span)*(1.-smoothstep(19.,22.8,k));
          float gust=.5+.5*wave;
          p.y=root.y+(p.y-root.y)*fade*(.96+.1*gust-storm*(.21+.18*gust));
          p.x+=uv.y*fade*(wave*(2.+wind*3.)+storm*(10.+6.*gust));
          float mottling=.5+.25*sin(root.x*.017+sin(root.z*.009))+.25*cos(root.z*.027+root.x*.011);
          shade=mix(vec3(.019,.071,.025),vec3(.19,.285,.035),mottling)*(.72+.48*seed);
          light=mix(vec3(.29,.41,.048),vec3(1.28,.53,.063),dusk)*(.46+.38*gust+.77*back);
        }else{
          p.x+=wave*(1.+wind*2.)*uv.y;
          shade=mix(vec3(.012,.036,.014),vec3(.12,.205,.024),instanceColor.z)*(.62+.57*seed);
          light=mix(vec3(.32,.43,.055),vec3(.94,.42,.047),dusk)*(.36+back);
        }
        float fog=d*(.00069+.00039*storm-.00027*dusk)*mix(1.,.65,crown);
        mist=1.-exp(-fog*fog);
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,
    fragmentShader:`
      uniform sampler2D mask;
      uniform float storm,dusk;
      uniform vec3 haze;
      varying vec2 st;
      varying vec3 shade,light;
      varying float crown,mist;
      void main(){
        vec4 tex=texture2D(mask,st);
        vec2 leaf=mix(tex.rg,tex.ba,crown);
        float cut=mix(.32,.95,(1.-crown)*smoothstep(.38,.5,abs(st.x-.5)));
        if(crown>.5)cut=.43+.12*smoothstep(.24,.48,length(st-.5));
        if(leaf.y<cut)discard;
        float grain=leaf.x/leaf.y;
        float edge=mix(st.y*st.y,smoothstep(.19,.48,length(st-.5)),crown);
        vec3 c=shade*(.34+grain)*(1.-.21*storm)+light*edge*grain*grain*(1.-.49*storm);
        gl_FragColor=vec4(mix(c,haze,mist),1.);
      }`
  })
  m.addEventListener('dispose',()=>mask.dispose())
  return m
}

// 兩段固定世界格。根沿地形埋入土中，靠近或跨格時由頂點著色器收攏。
export function swath(scene:T.Scene,m:T.Material,spacing:number) {
  const n=49,o=batch(new T.PlaneGeometry(1,1).translate(0,.5,0),m,n*n,scene)
  o.renderOrder=1
  for(let i=-24;i<=24;i++)for(let j=-24;j<=24;j++){
    if(i*i+j*j<=24*24)put(o,mat.makeTranslation(i,0,j),0,0,spacing)
  }
  const uniforms=(m as T.ShaderMaterial).uniforms
  return (_eye:T.Vector3,density:number)=>{
    uniforms.density.value=density
  }
}
