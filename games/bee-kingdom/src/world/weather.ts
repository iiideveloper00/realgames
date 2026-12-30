import * as T from 'three'
import type { GameState } from '../game/contract'
import { rng } from '../game/field'
import { mat,v,upload } from './surface'
import { sunHeight } from '../render/air'
import type { Light } from './materials'

const skyCode=`
uniform sampler2D dayMap,duskMap;
uniform float dusk,storm,clock;
uniform vec3 sunDir,haze;
vec3 sky(vec3 d){
  // 兩張圖的林線最高到 v=.54。雲層不跟林線起伏，仰視時也不拉長邊緣像素。
  float az=atan(d.x,-d.z);
  float hills=.027*sin(az*5.+1.3)+.018*sin(az*13.)+.009*cos(az*29.);
  float h=d.y-hills;
  vec2 uv=vec2(.18+.16*(d.x*.8+d.z*.6),.58+.39*max(0.,d.y));
  vec3 c;
  if(dusk>=1.)c=texture2D(duskMap,uv).rgb;
  else{
    c=texture2D(dayMap,uv).rgb;
    if(dusk>0.)c=mix(c,texture2D(duskMap,uv).rgb,dusk);
  }
  float sun=max(0.,dot(d,sunDir));
  c=c*c*1.13;
  float belt=exp(-abs(d.y-.055)*7.);
  c=mix(c,c*vec3(1.24,.86,.76)+vec3(.52,.2,.055)*belt,dusk);
  float line=smoothstep(.031,.096,h);
  float grove=.53+.19*sin(az*19.)+.18*sin(az*51.+sin(az*9.));
  vec3 woods=mix(haze,c*(.43+grove),.56);
  if(storm>.001){
    vec2 p=d.xz/(max(.08,d.y+.22))*.86+vec2(clock*.039,0.);
    float cloud=0.,w=.63;
    for(int i=0;i<4;i++){
      cloud+=w*sin(p.x+cos(p.y*1.41))*cos(p.y+.71*sin(p.x*2.));
      p=mat2(1.8,1.11,-1.11,1.8)*p+2.;
      w*=.56;
    }
    float bank=smoothstep(-.53,.76,cloud-.28*d.y);
    vec3 banks=mix(vec3(.014,.026,.065),vec3(.17,.245,.35),bank);
    banks+=vec3(.14,.16,.19)*smoothstep(.48,.84,cloud);
    float ridge=.029+.58*hills+.006*sin(az*23.+sin(az*11.));
    float opening=.093+.019*sin(az*4.+.8)+.012*cos(az*9.)+.018*cloud;
    float wisp=.64*cloud+.21*sin(az*17.+cloud*3.+d.y*57.-clock*.32);
    float width=.052+.021*bank+.009*sin(az*7.);
    float height=(d.y-opening+.017*wisp)/width;
    float gap=exp(-height*height)*(.42+.58*smoothstep(-.74,.75,wisp+.21));
    banks+=vec3(1.34,.68,.21)*gap;
    float phase=mod(clock+5.1,11.7)-8.;
    float flash=exp(-phase*phase*27.)*smoothstep(.1,.25,d.y);
    float patchLight=pow(max(0.,dot(d,vec3(.49,.36,-.79))),12.);
    banks+=vec3(.23,.32,.51)*flash*patchLight*(.32+bank);
    c=mix(c,banks,storm);
    float mist=smoothstep(-.056,.042,d.y-ridge);
    vec3 treeline=mix(haze*.52,haze*.86+vec3(.17,.083,.027)*gap,mist);
    woods=mix(woods,treeline,storm);
    line=mix(line,smoothstep(-.023,.072,d.y-ridge-.009*wisp),storm);
  }
  c=mix(woods,c,line);
  // 樹幹與樹冠交給實景。遠林只在地平線下方留一層柔和的霧色。
  float ridge=.114+.024*sin(5.*az)+.017*cos(13.*az)+.009*sin(39.*az);
  float groveMask=1.-smoothstep(ridge-.052,ridge+.018,h);
  c=mix(c,mix(haze,vec3(.053,.091,.023),.27),groveMask*(.74-.35*storm));
  c+=vec3(1.,.74,.31)*(pow(sun,9.)*.29+pow(sun,145.)*(.94+1.35*dusk)+smoothstep(.99956,.99981,sun)*5.6)*(1.-storm);
  return mix(haze,c,smoothstep(-.075,.033,d.y));
}`
// 每格由花、草直接提供世界座標，不必再搜尋所有花或另算莖的位置。
export class SplashSites {
  centers=new T.BufferAttribute(new Float32Array(128*3),3).setUsage(T.DynamicDrawUsage)
  n=0
  add(p:T.Vector3){
    if(this.n>=this.centers.count)return
    for(let i=0;i<4;i++)this.centers.setXYZ(this.n++,p.x,p.y,p.z)
  }
}
export function weather(scene:T.Scene,u:Light,hits:SplashSites) {
  // 光線在片段階段正規化，立方體和球面有同一組視線。
  const sky=new T.Mesh(new T.BoxGeometry(6000,6000,6000),new T.ShaderMaterial({
    uniforms:u,side:T.BackSide,depthWrite:false,
    vertexShader:`varying vec3 ray;
      void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=gl_Position.w;}`,
    fragmentShader:skyCode+`varying vec3 ray;
      void main(){gl_FragColor=vec4(sky(normalize(ray)),1.);}`
  }))
  sky.renderOrder=9
  scene.add(sky)
  const sun=new T.DirectionalLight(), fill=new T.HemisphereLight(0xfff4df,0x699678,1.53)
  scene.userData.shadowRevision=0
  const lastSun=new T.Vector3()
  sun.castShadow=true
  sun.shadow.mapSize.set(1024,1024)
  sun.shadow.bias=-.00024
  sun.shadow.normalBias=.022
  sun.shadow.radius=1.38
  Object.assign(sun.shadow.camera,{left:-31,right:31,bottom:-31,top:31,near:.5,far:205})
  sun.shadow.camera.updateProjectionMatrix()
  scene.add(sun,sun.target,fill)
  // 主角由另一組的骨架著色器變形。只把等身的軀幹投到花面，不讓透明翅膀投成黑色方塊。
  const caster=new T.Mesh(new T.SphereGeometry(1,10,6),
    new T.MeshBasicMaterial({colorWrite:false,depthWrite:false}))
  caster.scale.set(.34,.32,.74)
  caster.castShadow=true
  scene.add(caster)
  const fog=new T.FogExp2(0x98aa70,.00091)
  scene.fog=fog
  const rain=shower(scene,u,hits)
  const daylight=new T.Color(0xffe5b0), sunset=new T.Color(0xff9c43), cold=new T.Color(0xc2d4eb)
  const dawnMist=new T.Color(0xbcc6a1), eveningMist=new T.Color(0xe7a463), darkMist=new T.Color(0x697891)
  return (s:GameState,cam:T.PerspectiveCamera)=>{
    const w=s.weather, dark=w.storm, late=T.MathUtils.smoothstep(w.day,.52,1)
    sky.position.copy(cam.position)
    u.clock.value=s.time;u.storm.value=dark;u.wind.value=w.wind
    u.rain.value=w.rain;u.dusk.value=late;u.player.value.copy(s.bee.p)
    const elev=sunHeight(w.day)
    const dir=u.sunDir.value.set(Math.sin(w.sun)*Math.cos(elev),Math.sin(elev),-Math.cos(w.sun)*Math.cos(elev))
    const visible=cam.position.distanceToSquared(s.bee.p)>.01
    if(!lastSun.equals(dir) || !sun.target.position.equals(s.bee.p) ||
      !caster.quaternion.equals(s.bee.q) || caster.visible!==visible){
      scene.userData.shadowRevision++
      lastSun.copy(dir)
    }
    sun.target.position.copy(s.bee.p)
    caster.visible=visible
    caster.quaternion.copy(s.bee.q)
    caster.position.set(0,.21,0).applyQuaternion(s.bee.q).add(s.bee.p)
    sun.position.copy(s.bee.p).addScaledVector(dir,98)
    sun.color.copy(daylight).lerp(sunset,late).lerp(cold,dark*.36)
    sun.intensity=(4.32-late*.21)*(1-dark*.47)
    fill.color.copy(daylight).lerp(sunset,.36*late).lerp(cold,dark)
    fill.intensity=1.38-.29*dark
    fog.color.copy(dawnMist).lerp(eveningMist,late).lerp(darkMist,dark)
    u.haze.value.copy(fog.color)
    fog.density=.00069+dark*.00039-late*.00027
    rain(s)
  }
}

function shower(scene:T.Scene,u:Light,hits:SplashSites) {
  // Keep the collision drops brighter than the fine rain, but give them a
  // tapered motion trail rather than a refractive silhouette.
  const drops=new T.InstancedMesh(new T.PlaneGeometry(1,1),new T.ShaderMaterial({
    uniforms:u,transparent:true,depthWrite:false,
    vertexShader:`varying vec2 st; varying float fade;
      void main(){
        vec4 mv=viewMatrix*instanceMatrix[3];
        float r=length(instanceMatrix[0].xyz),d=-mv.z;
        st=2.*uv-1.;
        mv.xy+=vec2(.076*r*st.x-.49*r*st.y,2.57*r*st.y);
        fade=smoothstep(2.,8.,d)*(1.-smoothstep(38.,75.,d));
        if(fade==0.){gl_Position=vec4(2.,2.,2.,1.);return;}
        gl_Position=projectionMatrix*mv;
      }`,
    fragmentShader:`varying vec2 st;varying float fade;
      void main(){
        float head=1.-smoothstep(-.81,1.,st.y);
        float a=(1.-smoothstep(.03,1.,abs(st.x)))*smoothstep(-1.,-.76,st.y)*head;
        gl_FragColor=vec4(.76,.84,.91,fade*a*.69);
      }`
  }),64)
  // 以世界座標循環，鏡頭轉向時不會跟著轉。雨絲沿速度拉長，兩端與兩側都收淡。
  const count=560, random=rng(334)
  const fine=new T.InstancedMesh(new T.PlaneGeometry(1,1),new T.ShaderMaterial({
    uniforms:u,transparent:true,depthWrite:false,
    vertexShader:`uniform float clock,rain,wind; varying float alpha; varying vec2 st;
      void main(){
        vec3 seed=instanceColor;
        vec3 speed=vec3(18.+wind*21.+seed.x*9.,-161.-seed.y*85.,seed.z*14.-7.);
        vec3 p=mod(seed*206.+clock*speed-cameraPosition,206.)-103.;
        float d=length(p);
        if(d<=7. || d>=101.){gl_Position=vec4(2.,2.,2.,1.);return;}
        vec3 mv=mat3(viewMatrix)*p;
        vec3 trail=mat3(viewMatrix)*speed*(.016+.029*seed.z);
        vec2 side=normalize(vec2(trail.y,-trail.x)+vec2(.0001));
        mv+=trail*position.y;
        mv.xy+=side*position.x*(.038+.056*seed.x+.0016*d);
        st=uv;
        alpha=rain*(.42+.37*seed.x)*smoothstep(7.,17.,d)*(1.-smoothstep(61.,101.,d));
        gl_Position=projectionMatrix*vec4(mv,1.);
      }`,
    fragmentShader:`varying float alpha;varying vec2 st;void main(){
      float blur=(1.-smoothstep(.03,.5,abs(st.x-.5)))*st.y*(1.-smoothstep(.73,1.,st.y));
      gl_FragColor=vec4(.72,.86,1.15,alpha*blur);
    }`
  }),count)
  const seed=new T.Color()
  for(let i=0;i<count;i++)fine.setColorAt(i,seed.setRGB(random(),random(),random()))
  fine.frustumCulled=false
  const centers=hits.centers
  const sg=new T.BufferGeometry().setAttribute('position',centers)
  const splash=new T.Points(sg,new T.ShaderMaterial({uniforms:u,transparent:true,depthWrite:false,
    vertexShader:`uniform float clock,rain;varying float a;
      void main(){
        float id=float(gl_VertexID),t=fract(clock*2.3+floor(id/4.)*.618);
        vec3 p=position+vec3(cos(id*4.)*t,(3.3+mod(id,4.))*t*(1.-t),sin(id*4.)*t);
        vec4 mv=viewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*mv;gl_PointSize=clamp(94./max(1.,-mv.z),1.4,8.);
        a=rain*(1.-t)*smoothstep(.0,.064,t);
      }`,
    fragmentShader:`varying float a;void main(){gl_FragColor=vec4(.72,.87,1.,a*exp(-17.*dot((gl_PointCoord-.5)*vec2(1.44,1.),(gl_PointCoord-.5)*vec2(1.44,1.))));}`
  }))
  splash.frustumCulled=false
  scene.add(fine,drops,splash)
  return (s:GameState)=>{
    fine.visible=s.weather.rain>.001
    splash.visible=fine.visible && hits.n>0
    drops.visible=s.drops.n>0
    drops.count=Math.min(64,s.drops.n)
    for(let j=0;j<drops.count;j++){
      const r=s.drops.pos[j*4+3]
      mat.makeScale(r,r,r).setPosition(v.fromArray(s.drops.pos,j*4))
      drops.setMatrixAt(j,mat)
    }
    upload(drops.instanceMatrix,drops.count)
    if(!splash.visible)return
    upload(centers,hits.n)
    sg.setDrawRange(0,hits.n)
  }
}
