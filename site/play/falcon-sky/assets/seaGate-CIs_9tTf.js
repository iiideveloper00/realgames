import{S as e,T as t,a as n,c as r,g as i,h,i as c,m as s,o,p,s as u,u as d,v as f,w as l,y as m}from"./main-DhDnmI9r.js";var a=`
${n}
attribute vec3 geology;
uniform float course,spread;
varying vec3 localRock;
varying vec3 airFog;
varying float light,lip;
void main(){
vec3 w=(instanceMatrix*vec4(position,1.)).xyz;
float seed=geology.y;
float side=sign(geology.x),kind=abs(geology.x),gap=min(23.,abs(geology.z-course));
lip=kind==3.?-side*position.x:0.;
if (kind==3.){

float cut=.24*(1.+sin(9.*position.y+2.*position.z+25.*seed));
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
${n}
${c}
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
gl_FragColor=vec4(mix(col,airFog,smoothstep(14.,66.,dist)),1.);
}`,_=class{reef;group=new i;mat;splash=0;chunks=[];p=new t;eye=new t;sun={...u.dusk,sun:[269,7]};spray=0;light=-1;constructor(t,n,r){this.reef=r;let{tAlb:i,tDet:c}=n;this.mat=new l({uniforms:{...o,tAlb:i,tDet:c,course:{value:0},spread:{value:0}},vertexShader:a,fragmentShader:g});let s=p(486),u=new e,d=this.p,_=new h(1,1,2,10,4);_.deleteAttribute(`normal`),_.deleteAttribute(`uv`);for(let e=0;e<t.gates.length;e++){let n=t.gates[e],r=t.gates[e-1]??-32,i=_.clone(),h=i.attributes.position;for(let t=0;t<h.count;t++){let n=h.getX(t),r=h.getY(t),i=h.getZ(t),c=Math.sin(5*n+7*i+e),s=Math.cos(7*r+3*n-5*i+e),o=.91+.12*s-.08*r;h.setXYZ(t,Math.abs(n)>.94?n:n*o,r+.1*c+.07*s,i*o)}let c=new f(new Float32Array(384),3);i.setAttribute(`geology`,c);let o=new m(i,this.mat,128);o.count=0,o.frustumCulled=!1,this.group.add(o),this.chunks.push(o);let p=0,l=(e,t,r,i,h,d,f=0,l=0)=>{u.position.set(e,t,r),u.scale.set(i,h,d),u.rotation.set(0,Math.abs(f)===3?0:s()*.55,l),u.updateMatrix(),Math.abs(f)===3&&(u.matrix.elements[8]=p*d),c.setXYZ(o.count,f,s(),n),o.setMatrixAt(o.count++,u.matrix)};for(let e=r+6;e<n-5;e+=13){t.point(e,d);for(let e of[-1,1]){let n=!t.cave&&e<0,r=n?2+s()*6:16+s()*19;l(d.x+e*(n?37:24),r*.44,d.z,12,r*.69,15,0,e*s()*.16),l(d.x+e*14,-.65,d.z,4,3.5+s()*5,6),l(d.x+e*(10+s()*2),-.9,d.z+s()*5,1.3+s(),1.5+s()*2,3)}t.cave&&e<n-15&&l(d.x,24+s()*3,d.z,22,9,16)}t.cave&&e&&n-r>130&&(t.point((r+n)/2,d),l(d.x,7,d.z,2.2,11,3.5)),p=t.point(n-.5,d).x-t.point(n+.5,d).x,t.point(n,d);let a=e%4==2,g=t.cave||e%3==0;for(let e of[-1,1]){let t=a?d.y+1.8:g?14:10+s()*10;l(d.x+e*3.38,t*.5-2.5,d.z,3/Math.cos(Math.PI/10),t*.5+2.5,.92,3*e),l(d.x+e*9,4,d.z,5.7,Math.max(8.5,t*.73),4.5,2*e),l(d.x+e*4.5,t*.28,d.z+1,2.5,t*(.38+s()*.23),2.1,2*e);for(let t=0;t<4;t++)l(d.x+e*(3+s()*6),-1.2,d.z+s()*4,1+s(),1.6+s()*2,1.6,2*e)}if(g)for(let e=-4;e<=4;e++)l(d.x+e*2.55,14.4-e*e*.29,d.z,2.3,2.6+s(),3.2,+!!t.cave,-e*.14);if(o.count>128)throw Error(`海蝕門岩柱超量`)}_.dispose()}camera(e,t,n){let r=s(.3,2.9,e.exitTime),i=Math.abs(e.roll);this.mat.uniforms.spread.value=.064*n.aspect,e.point(e.distance-1.98-r*.79+i*.08,n.position,!0),n.position.y+=.77+r*.86,n.near=.25;let h=(e.distance-e.gates[e.index-1])/e.speed;if(e.cave&&(e.index===2||e.index===10||e.out)&&h>.28&&h<1.85){e.point(e.distance+2.1,n.position,!0),n.position.x+=.76,n.position.y+=.74,n.lookAt(this.eye.copy(t.pos).setY(t.pos.y+.3)),n.fov=56,n.updateProjectionMatrix();return}let c=this.eye.copy(t.pos);c.x+=r*(e.cave?.32:.68),n.position.x+=r*.63,c.y+=.32+r*.35,n.lookAt(c),n.rotateZ(-e.roll*.105),n.fov=53-i*3,n.updateProjectionMatrix()}frame(e,t,n){this.mat.uniforms.course.value=e.distance;for(let t=0;t<this.chunks.length;t++)this.chunks[t].visible=e.gates[t]>e.distance-48&&(e.gates[t-1]??0)<e.distance+100;let i=e.distance-(e.gates[e.index-1]??-1/0),h=i<32?e.point(e.gates[e.index-1],this.p):this.p.copy(e.target);if(this.reef.set(h.x,h.z,1-s(18,31,i<32?i:e.eta*e.speed)),e.cave&&i>5&&i<31&&this.splash!==e.index){let t=i>17;(t||this.splash!==-e.index)&&(this.splash=t?e.index:-e.index,h.y=t?.4:11,n.emit(t?1:2,h,this.eye.set(0,t?8:-3,0),t?42:24,6,t?1.45:1,1.3))}if((this.spray-=t)<=0&&e.eta<2.5){this.spray=.065;for(let t of[-1,1]){let r=this.p.copy(e.target);r.x+=t*1.8;let i=e.index%4==2;r.y=.55,r.z+=1.6,n.emit(1,r,this.eye.set(-t,i?7:4,1),4,2.8,.58,.92)}}if(!e.cave||!e.out)return!1;let c=Math.min(1,e.exitTime/2.6);if(this.light===c)return!1;let p=Math.floor(c*40)!==Math.floor(this.light*40);return this.light=c,d(u.storm,this.sun,c),o.uNight.value=0,o.uWet.value=o.uStorm.value=r.storm=1-c,p}dispose(){this.reef.z=0,this.group.removeFromParent();for(let e of this.chunks)e.geometry.dispose(),e.dispose();this.mat.dispose()}};export{_ as SeaGate};