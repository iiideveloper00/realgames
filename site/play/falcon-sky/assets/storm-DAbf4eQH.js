import{C as e,S as t,T as h,_,a,b,c,g,l,m,n,o,p,r,s,u,w as d,x as f,y}from"./main-DhDnmI9r.js";var v={...s.glow,sun:[128,9]},i=class{reef;group=new g;wave=new b(new e(56,15,72,18),new d({uniforms:{...o,surge:{value:0}},transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,vertexShader:`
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
${a}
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
}`}));ray=new b(new e(1,2,32,1),new d({uniforms:{...o,axis:{value:new h}},transparent:!0,depthWrite:!1,blending:2,side:2,forceSinglePass:!0,vertexShader:`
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
}`}));stones;p=new h;v=new h;mist=0;light=-1;restore=()=>{};constructor(e,h,a){if(this.reef=h,a&&a.material instanceof f){let e=a.material,t=e.clone();t.onBeforeCompile=(t,h)=>{e.onBeforeCompile(t,h),t.fragmentShader=t.fragmentShader.replace(`#include <normal_fragment_maps>`,`
#include <normal_fragment_maps>
vec3 wall=vFogRay+cameraPosition;
vec3 chip=texture2D(tNoise,wall.xz*1.82+wall.y*.91).rgb-.5;
normal=normalize(normal+chip*.22);
if(abs(wall.y-46.3)<.92 && length(wall.xz-vec2(24.,-760.))<1.29)
totalEmissiveRadiance+=vec3(4.8,2.7,.68)*(.72+.22*sin(wall.y*21.));
`)},a.material=t,this.restore=()=>{a.material=e,t.dispose()}}let b=n(e.tAlb.value,e.tDet.value,`
      c*=mix(vec3(.34,.45,.52),vec3(.86,.89,.92),smoothstep(.4,4.,vW.y));
      c*=.63+.37*smoothstep(.14,1.25,length(vW.xz-vec2(-1076.,-2410.)));
    `),c=new _(1,1),g=c.attributes.position;for(let e=0;e<g.count;e++){let t=g.getX(e),h=g.getY(e),_=g.getZ(e);g.setXYZ(e,t+.15*h,Math.min(.72,h+.1*t*_),_*(1+.16*Math.sin(t*9+h)))}c.computeVertexNormals();let l=this.stones=new y(c,b,80),m=p(885),o=new t,s=(e,t,h,_,a)=>{o.rotation.set(e?m()*.47:0,m()*6,e?m()*.46-.23:0),o.scale.set(_,a,_*(.53+m()*.47)),o.position.set(t,e?-.32:.04,h),o.updateMatrix(),l.setMatrixAt(e,o.matrix)};s(0,-1076,-2410,3.9,8);for(let e=1;e<80;e++){let t=e<15,h=m()*6.28,_=t?4+m()*10:13+m()*36,a=Math.floor((e-15)/13),b=t?-1076:[-761,-273,105,95,8][a],c=t?-2410:[-2380,-2370,-2060,-1750,-1410][a],g=a%2?-1:1;s(e,b+(t||!a?0:g*78)+Math.cos(h)*_,c+(t||a?0:69)+Math.sin(h)*_,1+m()*(t?2:8),1+m()*(t?4:17))}this.ray.position.set(r.x,r.y+22.3,r.z),this.ray.frustumCulled=this.wave.frustumCulled=!1,this.group.add(l,this.wave,this.ray)}frame(e,t,h){let _=e.storm,a=e.s,b=a.falcon,g=this.wave,n=_.warning,p=_.clear;p&&p!==this.light&&(u(s.storm,v,p),o.uNight.value=0,o.uWet.value=o.uStorm.value=c.storm=1-p,o.uShaft.value=p*1.45,(p*32|0)!=(this.light*32|0)&&l(),this.light=p);let r=.261+Math.sin(a.t*.86)*.94*(e.action===`beacon`?1-m(.18,.84,e.travel):1);this.ray.material.uniforms.axis.value.set(Math.sin(r),-.008,-Math.cos(r)),g.visible=b.pos.y<19&&!!a.step&&e.action!==`ascend`;let d=e.distance;if(g.visible?(g.position.copy(e.target.p).setY(0),g.rotation.y=Math.atan2(e.forward.x,e.forward.z),g.material.uniforms.surge.value=n,this.reef.set(g.position.x,g.position.z,.88)):this.reef.set(-1076,-2410,+!a.step),(this.mist-=t)>0||d>85||b.pos.y>19||!g.visible&&a.step)return;this.mist=.079;let f=Math.random()<.5?-1:1;this.p.copy(e.target.p).addScaledVector(e.right,f*(5+Math.random()*6)).setY(2+3*n),this.v.copy(e.forward).multiplyScalar(-4-n*7).setY(4+n*3),h.emit(1,this.p,this.v,5,4,.9+n*.7,.87),h.emit(1,this.p,this.v,6,6,.18,.72)}dispose(){this.restore(),this.group.removeFromParent(),this.reef.set(0,0,0),this.stones.dispose();for(let e of[this.stones,this.ray,this.wave])e.geometry.dispose(),e.material.dispose()}};export{i as Storm};