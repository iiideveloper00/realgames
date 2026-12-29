import{B as e,C as t,D as n,I as r,d,f,h,i,j as c,k as l,p as s,u,v as a,y as p,z as m}from"./main-XWpe6IyT.js";var o=`
${u}
attribute vec3 geology;
uniform float course,spread;
varying vec3 localRock;
varying vec3 airFog;
varying float light,lip;
void main(){
float seed=geology.y;
float side=sign(geology.x),kind=abs(geology.x),gap=min(23.,abs(geology.z-course));
vec3 q=position;

float fault=sin(6.*q.y+4.*q.z+29.*seed);
float split=cos(8.*q.x-5.*q.z+17.*seed);
if(kind!=3.){
float rim=smoothstep(.42,1.,abs(q.y));
q.xz*=1.-rim*(.18+.12*q.y)+.095*fault+.06*split;
q.y +=.105*split+.06*fault;
}else{
q.y +=.10*split*smoothstep(.25,.95,q.y);
q.z*=.94+.12*fault;
}
vec3 w=(instanceMatrix*vec4(q,1.)).xyz;
lip=kind==3.?-side*position.x:0.;
if (kind==3.){

float cut=.34+.22*fault+.11*split;
w.x -=position.x*((.22+.51*seed)*smoothstep(11.,14.,w.y)+ cut*smoothstep(0.,4.,gap));
}
localRock=w-cameraPosition;

if (kind >=2.)w.x +=side*spread*gap;
if (geology.x==1.){
float fall=clamp((course-geology.z+seed*8.-3.)/ 28.,0.,1.);
w.y -=24.*fall*fall;
w.x +=(seed-.5)*6.*fall;
}
light=(.82+.3*seed)*cloudShade(w.xz);
airFog=skyBase(normalize(w-cameraPosition));
gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
}`,g=`
${u}
${i}
varying vec3 localRock;
varying vec3 airFog;
varying float light,lip;
void main(){
vec3 vW=localRock+cameraPosition;
gx=dFdx(localRock);gy=dFdy(localRock);

float dist=length(localRock);
if (dist > 68.)discard;
vec3 n=normalize(cross(gx,gy));
vec3 b=pow(abs(n),vec3(6.));
b /=dot(b,vec3(1.));
b=max(b-.06,0.);
b /=dot(b,vec3(1.));
vec3 col=vec3(0.),slope=col;
float h=0.,closeUp=1.-smoothstep(3.,15.,dist);

#define ROCK(S,W)if(W > 0.){vec3 a=ALB(S,.085,0.),d=DET(S,.085,0.);vec3 e=DET(S,.32,5.);if(closeUp > 0.){a*=mix(vec3(1.),ALB(S,1.4,0.)*1.8,closeUp*.55);e=mix(e,DET(S,1.4,0.),closeUp*.65);}col +=sq(a)*(.32+ALB(S,.32,5.)*1.35)*W;slope.S +=(d.rg+e.rg-1.)*W;h +=d.b*W;}
ROCK(zy,b.x)
ROCK(xz,b.y)
ROCK(xy,b.z)
float tide=vW.y+(h-.5)*2.4;
float surge=.5+.5*sin(vW.x*.74+vW.z*.58-uTime*2.35);
tide -=surge*surge*.84;
float grass=smoothstep(.51,.86,n.y+(h-.5)*.6)*smoothstep(2.,6.,tide);
float wet=1.-smoothstep(.9,4.3,tide);
if (grass+wet > .0){
vec3 a=ALB(xz,.115,1.),d=DET(xz,.115,1.);
slope=mix(slope,vec3(d.r-.5,0.,d.g-.5)*2.,grass);
col=mix(col,sq(a)*vec3(.66,.78,.51),grass);
col*=mix(vec3(1.),mix(vec3(.5),vec3(.18,.35,.15),smoothstep(.35,.64,d.b+h-.5)),wet);
}
vec3 N=normalize(n+(slope-n*dot(slope,n))*1.55);
col*=(.63+.65*h)*(1.-.25*uWet);
col*=skyLit(N)+ mix(uAmbGround,uAmbSky,N.y*.5+.5)+ uSunCol*max(dot(N,uSunDir),0.)*light*.3183+vec3(.25*uFlash);

col*=vec3(.30,.36,.43)+ smoothstep(.49,1.,lip+.32*(h-.5))*(.34+.6*h+.3*N.y);
if(wet>0.){

vec2 uv=vec2((vW.x+vW.z)*.28,vW.y*.046);
vec3 algae=textureLod(tNoise,uv+vec2(h*.03,0.),0.).rgb;
float weed=wet*smoothstep(.39,.65,algae.b+.27*(h-.5));
col=mix(col,vec3(.019,.056,.022)*(.5+algae.g),weed*.84);
vec3 R=reflect(localRock/dist,N);
col+=skyBase(R)*wet*(.042+.14*pow(1.-clamp(dot(N,-localRock/dist),0.,1.),3.));
float froth=textureLod(tNoise,uv*1.6+vec2(0.,uTime*.14),0.).g;
float splash=1.-smoothstep(.08,.8,abs(tide-.37-.65*surge+(froth-.5)*1.2));
col=mix(col,uAmbSky*.83+vec3(.19,.22,.21),splash*smoothstep(.22,.69,froth)*(.38+.58*surge));
}
gl_FragColor=vec4(mix(col,airFog,smoothstep(14.,66.,dist)),1.);
}`,_=class{reef;group=new n;mat;splash=0;chunks=[];p=new e;eye=new e;sun={...f.dusk,sun:[269,7]};spray=0;light=-1;constructor(e,n,f){this.reef=f;let{tAlb:h,tDet:i}=n;this.mat=new m({uniforms:{...d,tAlb:h,tDet:i,course:{value:0},spread:{value:0}},vertexShader:o,fragmentShader:g});let s=a(486),u=new r,p=this.p,_=new t(1,1,2,10,4);_.deleteAttribute(`normal`),_.deleteAttribute(`uv`);for(let t=0;t<e.gates.length;t++){let n=e.gates[t],r=e.gates[t-1]??-32,d=_.clone(),f=d.attributes.position;for(let e=0;e<f.count;e++){let n=f.getX(e),r=f.getY(e),d=f.getZ(e),h=Math.sin(5*n+7*d+t),i=Math.cos(7*r+3*n-5*d+t),c=.91+.12*i-.08*r;f.setXYZ(e,Math.abs(n)>.94?n:n*c,r+.1*h+.07*i,d*c)}let h=new l(new Float32Array(384),3);d.setAttribute(`geology`,h);let i=new c(d,this.mat,128);i.count=0,i.frustumCulled=!1,this.group.add(i),this.chunks.push(i);let a=0,m=(e,t,r,d,f,c,l=0,p=0)=>{u.position.set(e,t,r),u.scale.set(d,f,c),u.rotation.set(0,Math.abs(l)===3?0:s()*.55,p),u.updateMatrix(),Math.abs(l)===3&&(u.matrix.elements[8]=a*c),h.setXYZ(i.count,l,s(),n),i.setMatrixAt(i.count++,u.matrix)};for(let t=r+6;t<n-5;t+=13){e.point(t,p);for(let t of[-1,1]){let n=!e.cave&&t<0,r=n?2+s()*6:16+s()*19;m(p.x+t*(n?37:24),r*.44,p.z,12,r*.69,15,0,t*s()*.16),m(p.x+t*14,-.65,p.z,4,3.5+s()*5,6),m(p.x+t*(10+s()*2),-.9,p.z+s()*5,1.3+s(),1.5+s()*2,3)}e.cave&&t<n-15&&m(p.x,24+s()*3,p.z,22,9,16)}e.cave&&t&&n-r>130&&(e.point((r+n)/2,p),m(p.x,7,p.z,2.2,11,3.5)),a=e.point(n-.5,p).x-e.point(n+.5,p).x,e.point(n,p);let o=t%4==2,g=e.cave||t%3==0;for(let e of[-1,1]){let t=o?p.y+1.8:g?14:10+s()*10;m(p.x+e*3.38,t*.5-2.5,p.z,3/Math.cos(Math.PI/10),t*.5+2.5,.92,3*e),m(p.x+e*9,4,p.z,5.7,Math.max(8.5,t*.73),4.5,2*e),m(p.x+e*4.5,t*.28,p.z+1,2.5,t*(.38+s()*.23),2.1,2*e);for(let t=0;t<4;t++)m(p.x+e*(3+s()*6),-1.2,p.z+s()*4,1+s(),1.6+s()*2,1.6,2*e)}if(g)for(let t=-4;t<=4;t++)m(p.x+t*2.55,14.4-t*t*.29,p.z,2.3,2.6+s(),3.2,+!!e.cave,-t*.14);if(i.count>128)throw Error(`海蝕門岩柱超量`)}_.dispose()}camera(e,t,n){let r=p(.3,2.9,e.exitTime),d=Math.abs(e.roll);this.mat.uniforms.spread.value=.064*n.aspect,e.point(e.distance-1.98-r*.79+d*.08,n.position,!0),n.position.y+=.77+r*.86,n.near=.25;let f=(e.distance-e.gates[e.index-1])/e.speed;if(e.cave&&(e.index===2||e.index===10||e.out)&&f>.28&&f<1.85){e.point(e.distance+2.1,n.position,!0),n.position.x+=.76,n.position.y+=.74,n.lookAt(this.eye.copy(t.pos).setY(t.pos.y+.3)),n.fov=56,n.updateProjectionMatrix();return}let h=this.eye.copy(t.pos);h.x+=r*(e.cave?.32:.68),n.position.x+=r*.63,h.y+=.32+r*.35,n.lookAt(h),n.rotateZ(-e.roll*.105),n.fov=53-d*3,n.updateProjectionMatrix()}frame(e,t,n){this.mat.uniforms.course.value=e.distance;for(let t=0;t<this.chunks.length;t++)this.chunks[t].visible=e.gates[t]>e.distance-48&&(e.gates[t-1]??0)<e.distance+100;let r=e.distance-(e.gates[e.index-1]??-1/0),i=r<32?e.point(e.gates[e.index-1],this.p):this.p.copy(e.target);if(this.reef.set(i.x,i.z,1-p(18,31,r<32?r:e.eta*e.speed)),e.cave&&r>5&&r<31&&this.splash!==e.index){let t=r>17;(t||this.splash!==-e.index)&&(this.splash=t?e.index:-e.index,i.y=t?.4:11,n.emit(t?1:2,i,this.eye.set(0,t?8:-3,0),t?42:24,6,t?1.45:1,1.3))}if((this.spray-=t)<=0&&e.eta<2.5){this.spray=.088;for(let t of[-1,1]){let r=this.p.copy(e.target);r.x+=t*(1.8+this.mat.uniforms.spread.value*Math.min(23,e.eta*e.speed));let f=e.index%4==2,h=.5+.5*Math.sin(r.x*.74+r.z*.58-d.uTime.value*2.35);r.y=.38+h*.6,r.z+=1.2,n.emit(1,r,this.eye.set(-t*1.6,(f?6:3)+3*h,1),h>.7?7:3,2.8,.42+.28*h,.92)}}if(!e.cave||!e.out)return!1;let c=Math.min(1,e.exitTime/2.6);if(this.light===c)return!1;let l=Math.floor(c*40)!==Math.floor(this.light*40);return this.light=c,h(f.storm,this.sun,c),d.uNight.value=0,d.uWet.value=d.uStorm.value=s.storm=1-c,l}dispose(){this.reef.z=0,this.group.removeFromParent();for(let e of this.chunks)e.geometry.dispose(),e.dispose();this.mat.dispose()}};export{_ as SeaGate};