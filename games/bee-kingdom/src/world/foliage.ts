import * as T from 'three'
import { materialSlot } from './tex'
import { batch,mat,put } from './surface'
import type { Light } from './materials'

// 草與樹葉都是寫深度的剪影，沒有多層半透明排序。兩棵樹共用同一個已預編的材質。
export function foliage(scene:T.Scene,u:Light) {
  const mask={value:new T.Texture()}
  materialSlot('foliage',mask,mask.value)
  const m=new T.ShaderMaterial({alphaToCoverage:true,
    uniforms:{...u,mask},side:T.DoubleSide,
    vertexShader:`
      uniform float clock,wind,storm,dusk,coverDensity;
      uniform vec3 sunDir,haze;
      varying vec2 st;
      flat varying vec3 shade,light,base;
      flat varying float crown,soft;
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
          if(float(hash>>24u)/256.>coverDensity){gl_Position=vec4(2.,2.,2.,1.);return;}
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
          float h=23.+20.*seed+7.*sin(.053*x+.034*z)+.13*span+rise;
          float a=6.283185*seed;
          vec2 offset=mat2(cos(a),-sin(a),sin(a),cos(a))*vec2(position.x*(1.93+.68*jitter.x),uv.y*.42);
          p=root+vec3(offset.x*span,h*uv.y,offset.y*span);
        }
        float d=length(root-cameraPosition);
        float wave=sin(dot(root.xz,vec2(.025,.013))-clock*(1.55+wind)+sin(.021*root.z-clock));
        float back=pow(max(0.,dot(normalize(root-cameraPosition),sunDir)),3.);
        if(crown<.5){
          float span=instanceColor.z;
          float k=length(root.xz-cameraPosition.xz)/span;
          float fade=smoothstep(1.16,3.24,k)*(1.-smoothstep(19.,22.8,k));
          float gust=.5+.5*wave;
          p.y=root.y+(p.y-root.y)*fade*(.96+.1*gust-storm*(.21+.18*gust));
          p.x+=uv.y*fade*(wave*(2.+wind*3.)+storm*(10.+6.*gust));
          float mottling=.5+.25*sin(root.x*.017+sin(root.z*.009))+.25*cos(root.z*.027+root.x*.011);
          shade=mix(vec3(.019,.071,.025),vec3(.19,.285,.035),mottling)*(.72+.48*seed);
          light=mix(vec3(.29,.41,.048),vec3(1.28,.53,.063),dusk)*(.46+.38*gust+.77*back);
        }else{
          // 整簇一起退開，不能讓一張葉幕穿過鏡頭或蓋住避雨點。
          float width=length(instanceMatrix[0].xyz);
          p=root+(p-root)*smoothstep(.96,1.62,d/width);
          p.x+=wave*(1.+wind*2.)*uv.y;
          shade=mix(vec3(.012,.036,.014),vec3(.12,.205,.024),instanceColor.z)*(.62+.57*seed);
          light=mix(vec3(.32,.43,.055),vec3(.94,.42,.047),dusk)*(.36+back);
        }
        float fog=d*(.00069+.00039*storm-.00027*dusk)*mix(1.,1.18,crown);
        float clear=exp(-fog*fog);
        soft=.09+crown*(.08+.14*(1.-clear));
        shade*=clear*(1.-.21*storm);
        light*=clear*(1.-.49*storm);
        base=.34*shade+haze*(1.-clear);
        gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
      }`,
    fragmentShader:`
      uniform sampler2D mask;
      varying vec2 st;
      flat varying vec3 shade,light,base;
      flat varying float crown,soft;
      void main(){
        vec4 tex=texture2D(mask,st);
        vec2 leaf=crown>.5?tex.ba:tex.rg;
        float cut,edge;
        if(crown>.5){
          float r=length(st-.5);
          cut=.43+.12*smoothstep(.24,.48,r);
          edge=smoothstep(.19,.48,r);
        }else{
          cut=.32+.63*smoothstep(.38,.5,abs(st.x-.5));
          edge=st.y*st.y;
        }
        if(leaf.y<=cut-soft)discard;
        float grain=leaf.x/max(.01,leaf.y);
        vec3 color=base+grain*(shade+light*(edge*grain));
        if(crown<.5)color=max(color,.30*(base+shade+light*edge));
        gl_FragColor=vec4(color,smoothstep(cut-soft,cut+soft,leaf.y));
      }`
  })
  m.addEventListener('dispose',()=>mask.value.dispose())
  // 兩圈草按實際格距交錯，樹冠在建景時接在同一批尾端。草高用 uv.y，樹冠仍以中心為原點。
  const cells:number[][]=[]
  for(const spacing of [19,67])for(let i=-23;i<=23;i++)for(let j=-23;j<=23;j++){
    const d=i*i+j*j
    if(d<=23*23 && (spacing<40 || d>=16))cells.push([i,j,spacing,d*spacing*spacing])
  }
  const o=batch(new T.PlaneGeometry(),m,cells.length+2*600+320,scene)
  o.renderOrder=3
  for(const [i,j,spacing] of cells.sort((a,b)=>a[3]-b[3]))put(o,mat.makeTranslation(i,0,j),0,0,spacing)
  return o
}
