import * as T from 'three'
import { detailMap,mesh,output } from './mesh'

// 貼圖的根在下方、尖在上方，橫向只占中間約三分之一。沿翅寬展開實際脈絡。
export const membrane=`
vec4 filmAt(sampler2D tex, vec2 coord, float light, float beat){
  float u=clamp(coord.x,.002,.998);
  float w=.023+.155*sqrt(max(.0,sin(3.14159*pow(u,1.44))));
  vec4 sampleWing=texture2D(tex,vec2(.468+.032*u+(coord.y*2.-1.)*w,u));
  float vein=smoothstep(.22,.84,sampleWing.a);
  vec3 film=vec3(.68,.63,.54)+.045*cos(vec3(0.,2.,4.)+light*3.);
  return vec4(mix(film,vec3(.145,.061,.018),vein),
    clamp((.067+.77*sampleWing.a+.02*light)*(1.-.34*beat),.03,.91));
}`

// 兩片翅共用前緣轉軸；殘影是掃過的弧面，停在兩端的時間較長。
export class Wings {
  private tex=detailMap('wing')
  u={vein:this.tex.map,beat:{value:0},spread:{value:0},clock:{value:0},span:{value:1},blur:{value:1}}
  obj:T.Mesh<T.BufferGeometry,T.ShaderMaterial>
  constructor(){
    const p:number[]=[],ix:number[]=[]
    for(const side of [-1,1])for(let k=0;k<3;k++){
      const n=k===2?16:6,start=p.length/3
      for(let i=0;i<=20;i++)for(let j=0;j<=n;j++){
        const a=start+i*(n+1)+j
        p.push(side*i/20,j/n,k)
        if(i<20&&j<n)ix.push(a,a+1,a+n+1,a+1,a+n+2,a+n+1)
      }
    }
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix)
    this.obj=mesh(g,new T.ShaderMaterial({uniforms:this.u,side:T.DoubleSide,transparent:true,depthWrite:false,
      vertexShader:`
      uniform float beat,spread,clock,span;
      varying vec3 wingUV,wingView; varying float glint;
      void main(){
        float u=abs(position.x),v=position.y,side=sign(position.x),kind=position.z;
        float fan=step(1.5,kind),rear=step(.5,kind)*(1.-fan);
        float w=pow(max(.0,sin(3.14159*pow(u,1.38))),.52);
        float x=u*mix(1.025,.665,rear)*span;
        float z=(v-.34)*(.025+w*.284)+.07*u;
        if(rear>.5){
          float joinU=.665*u/1.025;
          float lip=.66*(.025+.284*pow(max(.0,sin(3.14159*pow(joinU,1.38))),.52))+.07*joinU;
          z=lip-.014+w*v*.158;
        }
        float sweep=mix(1.39,.19,spread)+.034*sin(42.*clock)*beat;
        float a=.115+beat*mix(.24+.29*sin(clock*48.+.42*u),-1.01+v*2.23,fan);
        float y=x*sin(a)+.032*w*sin(v*3.14);
        x*=cos(a);
        if(fan>.5)z=.08*u;
        vec3 p=vec3(side*(.127+x*cos(sweep)-z*sin(sweep)),.151+y,-.18+x*sin(sweep)+z*cos(sweep));
        wingUV=vec3(u,v,kind);glint=sin(17.*u+3.*v+a*3.);
        wingView=(modelViewMatrix*vec4(p,1.)).xyz;
        gl_Position=projectionMatrix*vec4(wingView,1.);
      }`,
      fragmentShader:`
      varying vec3 wingUV,wingView; varying float glint;
      uniform sampler2D vein; uniform float beat,blur;
      ${membrane}
      void main(){
        float u=wingUV.x,v=wingUV.y;
        float edge=smoothstep(0.,.07,v)*(1.-smoothstep(.92,1.,v));
        if(wingUV.z>1.5){
          float a=(.089+.31*pow(abs(v*2.-1.),3.))*beat*smoothstep(.05,.4,u)*(1.-smoothstep(.75,1.,u))*edge;
          gl_FragColor=vec4(1.27,1.06,.74,a*blur);
        }else{
          gl_FragColor=filmAt(vein,vec2(u,v),glint,beat);
          vec3 n=normalize(cross(dFdx(wingView),dFdy(wingView)));
          float grazing=1.-smoothstep(.04,.68,abs(dot(n,normalize(wingView))));
          float rim=grazing*(.23+.77*(1.-edge));
          gl_FragColor+=vec4(.84,.78,.65,.32)*rim;
        }
      ${output}`}))
    this.obj.material.addEventListener('dispose',()=>this.tex.tex.dispose())
  }
}
