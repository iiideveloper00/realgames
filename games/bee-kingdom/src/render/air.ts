import { MathUtils,Vector2,Vector3,Vector4,type Camera } from 'three'
import type { GameState } from '../game/contract'

export const sunHeight=(day:number)=>.35+.77*Math.sin(day*Math.PI)-.281*MathUtils.smoothstep(day,.52,1)
export type WithDew=Omit<GameState,'dew'> & {dew?:{on:boolean;p:Vector3;r:number}}

// 在既有合成步驟利用深度與原色，無須為露珠再渲染一次場景。
export class Air {
  private point=new Vector3()
  uniforms={
    uBall:{value:new Vector4()},uFlow:{value:new Vector4()},uBreeze:{value:0},
    uDew:{value:new Vector4(0,0,0,0)}, uLens:{value:new Vector2()},
    uLight:{value:new Vector3()},uEvening:{value:-1},uRain:{value:0}
  }
  update(s:WithDew,cam:Camera) {
    const u=this.uniforms,w=s.weather,d=s.dew
    u.uEvening.value=s.place==='meadow'?MathUtils.smoothstep(w.day,.52,1):-1
    u.uDew.value.w=0
    const ball=u.uBall.value
    ball.w=0
    if(s.hornet?.mode==='balled'){
      const center=this.point.copy(s.hornet.p).applyMatrix4(cam.matrixWorldInverse)
      const radius=-2.45*cam.projectionMatrix.elements[5]/center.z
      center.applyMatrix4(cam.projectionMatrix)
      if(radius>0)ball.set(.5+.5*center.x,.5+.5*center.y,radius,.22+.78*s.hornet.heat)
    }
    const a=s.airflow
    u.uBreeze.value=s.place==='hive' && a.on?a.k:0
    if(u.uBreeze.value>0){
      const p=this.point.copy(a.from).project(cam), segment=u.uFlow.value
      segment.set(.5+.5*p.x,.5+.5*p.y,0,0)
      p.copy(a.to).project(cam)
      segment.z=.5+.5*p.x;segment.w=.5+.5*p.y
    }
    if(s.place!=='meadow')return
    const projection=cam.projectionMatrix.elements
    u.uLens.value.set(projection[0],projection[5])
    u.uLight.value.set(Math.sin(w.sun),Math.tan(sunHeight(w.day)),-Math.cos(w.sun)).transformDirection(cam.matrixWorldInverse)
    u.uRain.value=w.rain
    if(d?.on && d.r>0){
      const v=u.uDew.value.set(d.p.x,d.p.y,d.p.z,1).applyMatrix4(cam.matrixWorldInverse)
      v.w=v.z< -d.r?d.r:0
    }
  }
}

export const airCode=`
uniform vec4 uDew;
uniform vec2 uLens;
uniform vec3 uLight;
uniform float uEvening,uRain,uBreeze,uF;
uniform vec4 uFlow,uBall;
uniform vec4 uBlur,uGlow;
float plume(vec2 uv){
  vec2 d=(uv-uBall.xy)*vec2(uAsp,1.)/max(.001,uBall.z);
  float steam=sin(16.*d.x+4.*sin(7.*d.y-uT*5.)-uT*2.4);
  float r=length(d)-.046*steam-.06*sin(11.*d.y-5.*uT);
  float lift=max(0.,d.y);
  float ripple=.79+.21*sin(9.*d.x+steam+uT*2.1);
  return uBall.w*ripple*smoothstep(.79,1.06,r)*(1.-smoothstep(1.06,1.44+.24*lift,r));
}
float heatAt(vec2 uv){
  vec2 aspect=vec2(uAsp,1.);
  float edge=smoothstep(.15,.65,length((uv-.5)*vec2(1.24,1.)));
  float lower=1.-smoothstep(.02,.49,uv.y);
  float deep=smoothstep(.98,1.42,lin(at(tD,uv*uS).r)/max(uF,.1));
  float heat=uHeat*(edge*(.14+.17*deep)+.24*lower+.11*deep);
  if(uBreeze>0.){
    vec2 a=(uv-uFlow.xy)*aspect,b=(uFlow.zw-uFlow.xy)*aspect;
    float along=clamp(dot(a,b)/max(dot(b,b),.00001),0.,1.);
    float radius=.072+along*.055+.012*sin(uT*6.-along*7.);
    heat*=1.-uBreeze*(1.-smoothstep(radius,radius+.085,length(a-b*along)));
  }
  return heat;
}
vec3 air(vec3 c,vec2 uv,float z){
  if(uEvening<0.)return c;
  vec2 q=(2.*uv-1.)/uLens;
  vec3 ray=normalize(vec3(q,-1.));
  float facing=max(dot(uLight,ray),0.);
  float reach=smoothstep(16.,510.,z);
  if(uStorm<.98 && facing>.36){
    vec2 axis=q*max(.08,-uLight.z)-uLight.xy;
    float angle=atan(axis.y,axis.x);
    float rays=.56+.21*sin(angle*17.+.18*uT+sin(angle*9.))+.14*cos(angle*29.-.09*uT);
    c+=vec3(1.,.72,.34)*(.122+.078*uEvening)*pow(facing,4.)*rays*rays*reach*(1.-uStorm);
    c+=vec3(1.,.46,.135)*uEvening*reach*.14*exp(-abs(axis.y)*9.)*facing*(1.-uStorm);
  }
  if(uDew.w>0.){
    float along=dot(ray,uDew.xyz);
    vec3 lateral=(along*ray-uDew.xyz)/uDew.w;
    float rr=dot(lateral,lateral);
    if(rr<1. && along>0.){
      float front=sqrt(1.-rr);
      float depth=-(along-uDew.w*front)*ray.z;
      if(z>depth){
        vec3 normal=lateral-front*ray;
        vec3 bent=refract(ray,normal,.752);
        vec3 exitN=normalize(normal-2.*dot(bent,normal)*bent);
        vec3 outRay=refract(bent,-exitN,1.33);
        vec2 sampleUv=.5+.5*uLens*outRay.xy/max(.33,-outRay.z);
        vec3 glass=at(tC,clamp(sampleUv,.002,.998)*uS).rgb;
        float fresnel=.045+.95*pow(1.-front,3.);
        vec3 reflection=reflect(ray,normal);
        float glint=pow(max(0.,dot(reflection,uLight)),88.);
        glass=mix(glass*vec3(.91,1.,.97),vec3(.79,.94,1.12),fresnel);
        glass+=vec3(1.7,1.45,1.14)*(3.*glint+.48*pow(max(0.,dot(normal,vec3(-.32,.51,.798))),96.));
        c=mix(c,glass,1.-smoothstep(.975,1.,rr));
      }
    }
  }
  return c;
}`
