import{B as e,D as t,F as c,I as s,L as i,O as a,P as o,d,f,h,j as l,m,n,p,r,u,v,y,z as g}from"./main-XWpe6IyT.js";var _={...f.glow,sun:[128,9]},b=class{reef;group=new t;wave=new o(new i(56,15,72,18),new g({uniforms:{...d,surge:{value:0}},transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,vertexShader:`
uniform float uTime,surge;
varying vec2 st;
varying vec3 ray;
void main(){
float x=position.x,t=uv.y,k=uTime;
float fork=smoothstep(2.,9.,abs(x+.65*sin(x*.4+k)));
float h=(.55+fork*(1.7+2.3*surge))*(.90+.15*sin(.46*x+k*2.)+.12*sin(x+3.*k));
float z=position.y+sin(x*.37+k)*1.4-.017*x*x+1.6*cos(t*5.+k);
vec3 w=vec3(x,-1.7+(h+1.7)*pow(sin(t*3.14159),2.),z-h*2.1*pow(t,3.));
w=(modelMatrix*vec4(w,1.)).xyz;
st=uv;ray=w-cameraPosition;
gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
}`,fragmentShader:`
${u}
uniform sampler2D tWaterN;
varying vec2 st;
varying vec3 ray;
void main(){
vec2 p=st*vec2(4.1,.63);
vec2 rip=texture2D(tWaterN,p-vec2(.02,.21)*uTime).rg-.5;
vec3 foam=texture2D(tNoise,p*vec2(.76,1.3)+rip*.21+uTime*vec2(.035,-.27)).rgb;
vec3 n=normalize(cross(dFdx(ray),dFdy(ray))+vec3(.01*rip,0.));
float crest=1.-smoothstep(.0,.13,abs(st.y-.51));
float streak=texture2D(tNoise,vec2(p.x*2.3+rip.x*.4,p.y*.5-uTime*.09)).g;
float white=smoothstep(.50,.92,.42*foam.b+.24*foam.g+.20*streak+.46*crest);

vec3 body=mix(vec3(.010,.040,.055),vec3(.022,.115,.125),smoothstep(.12,.48,st.y)*smoothstep(1.,.5,st.y))*(.8+.5*foam.r+rip.x*.8);
vec3 c=mix(body,vec3(.80,.90,.95),white*.86)*(uAmbSky*1.6+.18+.18*abs(n.y));
float edge=smoothstep(.0,.16,min(st.x,1.-st.x))*smoothstep(.0,.17,min(st.y,1.-st.y));
gl_FragColor=vec4(applyAtmos(c,ray,cameraPosition),edge*(.62+.3*white)*smoothstep(7.,20.,length(ray)));
}`}));ray=new o(new i(1,2,32,1),new g({uniforms:{...d,axis:{value:new e}},transparent:!0,depthWrite:!1,blending:2,side:2,forceSinglePass:!0,vertexShader:`
uniform vec3 axis;
varying vec2 st;
varying float haze;
void main(){
vec3 src=modelMatrix[3].xyz,eye=cameraPosition-src;
vec3 wing=normalize(cross(axis,eye)+vec3(.0001));
float d=uv.x*340.;
vec3 w=src+axis*d+wing*position.y*(1.7+d*.132);
st=vec2(uv.x,position.y);
haze=(1.-smoothstep(250.,820.,length(eye)))*smoothstep(.6,9.,length(w-cameraPosition));
gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
}`,fragmentShader:`
uniform sampler2D tNoise;
uniform float uTime,uStorm;
varying vec2 st;
varying float haze;
void main(){
float mist=texture2D(tNoise,st*vec2(2.,.13)+uTime*vec2(.04,.025)).b;
float y=st.y*st.y;
float a=(exp(-y*6.)*.62+exp(-y*48.)*.36)*(1.-smoothstep(.06,1.,st.x));
gl_FragColor=vec4(vec3(1.,.74,.32),a*haze*(.32+.68*uStorm)*(.55+mist)*(.65+2.4*exp(-st.x*32.)));
}`}));stones;p=new e;v=new e;mist=0;light=-1;restore=()=>{};constructor(e,t,i){if(this.reef=t,i&&i.material instanceof c){let e=i.material,t=e.clone();t.onBeforeCompile=(t,c)=>{e.onBeforeCompile(t,c),t.fragmentShader=t.fragmentShader.replace(`#include <normal_fragment_maps>`,`
#include <normal_fragment_maps>
vec3 wall=vFogRay+cameraPosition;
vec3 chip=texture2D(tNoise,wall.xz*1.82+wall.y*.91).rgb-.5;
normal=normalize(normal+chip*.22);
if(abs(wall.y-46.3)<.92 && length(wall.xz-vec2(24.,-760.))<1.29)
totalEmissiveRadiance+=vec3(4.8,2.7,.68)*(.72+.22*sin(wall.y*21.));
`)},i.material=t,this.restore=()=>{i.material=e,t.dispose()}}let o=n(e.tAlb.value,e.tDet.value,`
      c*=mix(vec3(.34,.45,.52),vec3(.86,.89,.92),smoothstep(.4,4.,vW.y));
      c*=.63+.37*smoothstep(.14,1.25,length(vW.xz-vec2(-1076.,-2410.)));
    `),d=new a(1,1),f=d.attributes.position;for(let e=0;e<f.count;e++){let t=f.getX(e),c=f.getY(e),s=f.getZ(e);f.setXYZ(e,t+.15*c,Math.min(.72,c+.1*t*s),s*(1+.16*Math.sin(t*9+c)))}d.computeVertexNormals();let h=this.stones=new l(d,o,80),m=v(885),p=new s,u=(e,t,c,s,i)=>{p.rotation.set(e?m()*.47:0,m()*6,e?m()*.46-.23:0),p.scale.set(s,i,s*(.53+m()*.47)),p.position.set(t,e?-.32:.04,c),p.updateMatrix(),h.setMatrixAt(e,p.matrix)};u(0,-1076,-2410,3.9,8);for(let e=1;e<80;e++){let t=e<15,c=m()*6.28,s=t?4+m()*10:13+m()*36,i=Math.floor((e-15)/13),a=t?-1076:[-761,-273,105,95,8][i],o=t?-2410:[-2380,-2370,-2060,-1750,-1410][i],d=i%2?-1:1;u(e,a+(t||!i?0:d*78)+Math.cos(c)*s,o+(t||i?0:69)+Math.sin(c)*s,1+m()*(t?2:8),1+m()*(t?4:17))}this.ray.position.set(r.x,r.y+22.3,r.z),this.ray.frustumCulled=this.wave.frustumCulled=!1,this.group.add(h,this.wave,this.ray)}frame(e,t,c){let s=e.storm,i=e.s,a=i.falcon,o=this.wave,l=s.warning,n=s.clear;n&&n!==this.light&&(h(f.storm,_,n),d.uNight.value=0,d.uWet.value=d.uStorm.value=p.storm=1-n,d.uShaft.value=n*1.45,(n*32|0)!=(this.light*32|0)&&m(),this.light=n);let r=.261+Math.sin(i.t*.86)*.94*(e.action===`beacon`?1-y(.18,.84,e.travel):1);this.ray.material.uniforms.axis.value.set(Math.sin(r),-.008,-Math.cos(r)),o.visible=a.pos.y<19&&!!i.step&&e.action!==`ascend`;let u=e.distance;if(o.visible?(o.position.copy(e.target.p).setY(0),o.rotation.y=Math.atan2(e.forward.x,e.forward.z),o.material.uniforms.surge.value=l,this.reef.set(o.position.x,o.position.z,.88)):this.reef.set(-1076,-2410,+!i.step),(this.mist-=t)>0||u>85||a.pos.y>19||!o.visible&&i.step)return;this.mist=.079;let v=Math.random()<.5?-1:1;this.p.copy(e.target.p).addScaledVector(e.right,v*(5+Math.random()*6)).setY(2+3*l),this.v.copy(e.forward).multiplyScalar(-4-l*7).setY(4+l*3),c.emit(1,this.p,this.v,5,4,.9+l*.7,.87),c.emit(1,this.p,this.v,6,6,.18,.72)}dispose(){this.restore(),this.group.removeFromParent(),this.reef.set(0,0,0),this.stones.dispose();for(let e of[this.stones,this.ray,this.wave])e.geometry.dispose(),e.material.dispose()}};export{b as Storm};