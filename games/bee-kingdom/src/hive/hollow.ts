import * as T from 'three'
import { mesh,output,detailMap } from '../bees/mesh'
import type { Lighting } from './comb'

// 後方巢脾只保留透光剪影。用有厚度感的六角距離場取代幾千個看不清的杯壁。
export function hollow(u:Lighting){
  const tex=detailMap('wax'),wood=detailMap('bark'),normal=detailMap('bark_n')
  const planes=new T.InstancedBufferGeometry(),base=new T.PlaneGeometry(1,1)
  planes.setIndex(base.index);planes.setAttribute('position',base.attributes.position)
  const obj=mesh(planes,new T.ShaderMaterial({uniforms:{...u,wax:tex.map,wood:wood.map,woodNormal:normal.map,sheetCount:{value:6}},side:T.DoubleSide,
    vertexShader:`
    uniform int sheetCount;
    varying vec3 world; varying vec2 v; varying float sheet;
    void main(){
      // 先畫較近的巢脾，最後才畫覆蓋整面的後壁。
      float j=gl_InstanceID==sheetCount-1?0.:float(gl_InstanceID+1);
      sheet=j;v=position.xy;
      if(j<.5)world=vec3(v*vec2(162.,124.),-16.);
      else if(j<1.5)world=vec3(v*vec2(69.,9.)+vec2(0.,14.),-.64);
      else if(j<2.5)world=vec3(v*vec2(24.,8.)+vec2(-7.,14.4),2.18);
      else if(j<3.5)world=vec3(v*vec2(32.,10.)+vec2(0.,-15.),.5);
      else{
        float i=j-5.;
        if(j<5.5){
          float side=j<4.5?-1.:1.;
          world=vec3(side*(19.+v.x*10.),v.y*39.,v.x*7.-3.);
        }else world=vec3(v*vec2(29.,34.)+vec2((mod(i,2.)*2.-1.)*(10.+i*1.69),3.+1.9*sin(i*4.)), -3.2*i);
      }
      gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
    }`,
    fragmentShader:`
    uniform sampler2D wax,wood,woodNormal;uniform float heat;
    varying vec3 world;varying vec2 v;varying float sheet;
    float hex(vec2 p){
      vec2 s=vec2(1.,1.73205),a=mod(p,s)-s*.5,b=mod(p+s*.5,s)-s*.5;
      vec2 h=abs(dot(a,a)<dot(b,b)?a:b);
      return max(h.x,dot(h,vec2(.5,.866)));
    }
    void main(){
      vec2 p=world.xy;
      vec3 grain=texture2D(wax,p*.064).rgb;
      float f=texture2D(wax,p*vec2(.29,.039)+grain.r*.09).r;
      vec3 c;
      if(sheet<1.5||(sheet>3.5&&sheet<5.5)){
        vec2 uv=p*vec2(.063,.046)+vec2(.028*p.y,.019*sin(p.x*.69))+.093*grain.rg;
        vec3 fibres=texture2D(wood,uv).rgb;
        vec3 packedWood=texture2D(woodNormal,uv).rgb;
        vec2 xy=packedWood.xy*2.-1.;
        vec3 n=vec3(xy,sqrt(max(.001,1.-dot(xy,xy))));
        float pit=fibres.g*.61+grain.g*.32+n.z*.17;
        if(sheet>.5&&sheet<1.5&&v.y<-.45+.14*(pit-.55)+.031*sin(p.x*2.))discard;
        if(sheet>3.5&&v.x<-.39+.072*sin(p.y*.7)+.22*(pit-.45))discard;
        float face=max(dot(n,normalize(vec3(-.4,.8,.5))),0.);
        float light=exp(-.005*dot(p,p));
        vec2 gate=(p-vec2(0.,-13.))*vec2(.14,.19);
        c=pow(fibres,vec3(2.2))*vec3(.64,.41,.27)*(.14+face*(1.21-.29*packedWood.b))*(.15+light)*pit;
        // Tangled grain and the rims of an older comb catch stray amber light
        // outside the live cells. Keep a dark floor under the heat grade.
        vec2 woodUv=vec2(p.x*.29+.14*grain.g,p.y*.076+.031*sin(p.x*2.));
        float split=texture2D(wood,woodUv).r;
        // 跳舞鏡頭離主巢約 5.8 cm。後壁在 -16，放大舊巢痕後仍比前景小約兩成。
        float pitch=sheet<.5?1.84:.71+max(0.,-world.z)*.064;
        float seam=hex((p+.092*grain.rg)/pitch);
        float waxEdge=smoothstep(.36,.47,seam)*(.35+.65*grain.r);
        float old=smoothstep(.22,.72,.37*grain.r+.31*sin(p.x*.41+p.y*.28)+.25*f+.22);
        c+=vec3(.068,.027,.008)*(.29+split*1.68)*(.33+.54*face);
        c+=vec3(.17,.067,.013)*old*waxEdge*(.24+.65*split);
        c+=vec3(.36,.113,.019)*exp(-dot(gate,gate))*(.38+pit);
      }else if(sheet>2.5&&sheet<3.5){
        float hole=length((p-vec2(0.,-13.))*vec2(.17,.48));
        if(hole>1.16+.16*grain.r)discard;
        c=mix(vec3(4.2,3.17,1.89),vec3(.23,.059,.012),smoothstep(.69,1.23,hole+.07*f));
      }else{
        float edge=length(vec2(v.x*2.26,min(0.,v.y-.076)*1.89))
          +.045*sin(p.y*2.3)+.086*sin(p.x*.83+p.y*.42)+.19*(f-.82);
        if(edge>.976)discard;
        // 每張巢脾沿自己的平面定距，移動鏡頭時仍有視差，不隨鏡頭縮放。
        float pitch=.62+.073*max(0.,-world.z);
        float d=hex((p+.069*grain.rg)/pitch),blur=.014+.004*sheet;
        float glow=smoothstep(.412-blur,.48+blur,d);
        float trans=.28+.26*sin(.74*p.x+.4*p.y+sheet)+.44*grain.g;
        c=mix(vec3(.032,.006,.001),vec3(.44,.134,.017),glow);
        c*=trans*(.45+.74*smoothstep(.64,.98,edge)+.27*cos(.51*p.y));
        float age=.5+.5*cos(sheet*2.4+.28*p.x+.48*grain.g);
        c*=mix(vec3(1.37,1.58,1.89),vec3(.53,.32,.24),age);
        if(sheet<2.5)c*=.32;
      }
      c.g*=1.-.4*heat;
      gl_FragColor=vec4(c,1.);
    ${output}`}))
  obj.renderOrder=4
  obj.material.addEventListener('dispose',()=>{tex.tex.dispose();wood.tex.dispose();normal.tex.dispose()})
  return obj
}

// 用柔邊小片做浮塵和流線；逆光越強越亮，近鏡頭的粒子放大、淡出。
export function air(u:Lighting){
  const g=new T.InstancedBufferGeometry(),base=new T.PlaneGeometry(1,1)
  g.setIndex(base.index);g.setAttribute('position',base.attributes.position)
  const obj=mesh(g,new T.ShaderMaterial({uniforms:u,transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    vertexShader:`
    uniform float clock,breeze,heat;
    uniform vec4 wind;
    varying vec2 v;varying vec4 tint;
    float rand(float id){return fract(4387.53*sin(id*23.12+.25));}
    void main(){
      float i=float(gl_InstanceID),r=rand(i),f=rand(i+352.),seed=rand(i+612.);
      vec3 p;v=position.xy*2.;
      if(i<108.){
        vec2 d=wind.zw-wind.xy;
        vec2 axis=d/max(.01,length(d)),side=vec2(-axis.y,axis.x);
        float t=fract(clock*(.83+f*.41)+seed);
        float offset=(r-.5)*(.45+2.*t)+.146*sin(9.*t+f*31.);
        p=vec3(wind.xy+t*d+offset*side,.36+.2*sin(t*3.14)+.13*f);
        p.xy+=v.x*side*(.044+.082*f)+v.y*axis*(.24+.38*r);
        tint=vec4(.78,1.14,1.28,breeze*sin(t*3.14159)*.27);
      }else{
        float y=fract(f+clock*(.012+.012*r+.014*heat))*28.-15.;
        p=vec3(32.*r-16.+.64*sin(2.*clock+f*97.),y,seed*5.1+.36);
        float angle=seed*6.28;
        p.xy+=mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*(v*vec2(1.,.63))*(.012+.068*pow(seed,6.));
        tint=vec4(1.6,.953,.31,.31*(1.-.55*seed)*(.61+.39*sin(clock*2.+r*36.)));
      }
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,
    fragmentShader:`varying vec2 v;varying vec4 tint;void main(){
      vec2 q=v+vec2(.19*v.y*v.y,0.);
      gl_FragColor=vec4(tint.rgb,tint.a*exp(-4.7*dot(q,q))*(1.-smoothstep(.52,1.,dot(v,v))));
    ${output}`}))
  obj.renderOrder=3
  return obj
}

export function danceTrail(u:Lighting){
  const obj=mesh(new T.PlaneGeometry(11,11),new T.ShaderMaterial({
    uniforms:{...u,angle:{value:0},run:{value:0},span:{value:4}},
    transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    vertexShader:`varying vec2 v;void main(){v=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`
      varying vec2 v;uniform float angle,run,span,clock;
      void main(){
        vec2 d=vec2(sin(angle),cos(angle));
        vec2 p=vec2(dot(v,vec2(d.y,-d.x)),dot(v,d));
        float t=p.y/span+.5;
        float dist=length(vec2(p.x,p.y-clamp(p.y,-.5*span,.5*span)));
        float trail=.12+.16*pow(max(0.,cos(19.*t-7.*clock)),5.)+.46*(1.-smoothstep(run,run+.047,t));
        float glow=trail*(.21*exp(-dist*9.)+.79*exp(-dist*59.));
        // 帶流向的花粉，散在細光絲兩旁。
        vec2 grid=vec2(p.x,p.y-.39*clock)*8.;
        vec2 id=floor(grid);
        vec2 seed=fract(sin(vec2(dot(id,vec2(6.7,13.1)),dot(id,vec2(8.2,32.4))))*347.28);
        vec2 dust=fract(grid)-.2-.6*seed;
        glow+=trail*exp(-dist*5.)*exp(-dot(dust,dust)*(37.+71.*seed.x))*(.65+.35*sin(clock*6.+seed.y*31.));
        float arc=abs(length(p/vec2(2.35,span*.5))-1.);
        glow+=.047*exp(-arc*41.);
        float sun=length(v-vec2(0.,3.27));
        glow+=.13*exp(-sun*sun*1.29)+.49*exp(-sun*sun*12.);
        gl_FragColor=vec4(vec3(1.54,.99,.28)*glow,1.);
      ${output}`}))
  obj.renderOrder=2
  return obj
}
