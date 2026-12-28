import{a as e,b as t,c as n,d as r,f,g,h,i,m as c,o,p,r as d,s,v as u,x as m}from"./main-B19Hauiw.js";var l=`
${i}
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
}`,a=`
${i}
${d}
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
}`,_=class{reef;group=new c;mat;splash=0;chunks=[];p=new m;eye=new m;sun={...o.dusk,sun:[269,7]};spray=0;light=-1;constructor(n,f,i){this.reef=i;let{tAlb:c,tDet:o}=f;this.mat=new t({uniforms:{...e,tAlb:c,tDet:o,course:{value:0},spread:{value:0}},vertexShader:l,fragmentShader:a});let d=r(486),s=new u,m=this.p,_=new p(1,1,2,10,4);_.deleteAttribute(`normal`),_.deleteAttribute(`uv`);for(let e=0;e<n.gates.length;e++){let t=n.gates[e],r=n.gates[e-1]??-32,f=_.clone(),i=f.attributes.position;for(let t=0;t<i.count;t++){let n=i.getX(t),r=i.getY(t),f=i.getZ(t),g=Math.sin(5*n+7*f+e),h=Math.cos(7*r+3*n-5*f+e),c=.91+.12*h-.08*r;i.setXYZ(t,Math.abs(n)>.94?n:n*c,r+.1*g+.07*h,f*c)}let c=new h(new Float32Array(384),3);f.setAttribute(`geology`,c);let o=new g(f,this.mat,128);o.count=0,o.frustumCulled=!1,this.group.add(o),this.chunks.push(o);let p=0,u=(e,n,r,f,g,h,i=0,u=0)=>{s.position.set(e,n,r),s.scale.set(f,g,h),s.rotation.set(0,Math.abs(i)===3?0:d()*.55,u),s.updateMatrix(),Math.abs(i)===3&&(s.matrix.elements[8]=p*h),c.setXYZ(o.count,i,d(),t),o.setMatrixAt(o.count++,s.matrix)};for(let e=r+6;e<t-5;e+=13){n.point(e,m);for(let e of[-1,1]){let t=!n.cave&&e<0,r=t?2+d()*6:16+d()*19;u(m.x+e*(t?37:24),r*.44,m.z,12,r*.69,15,0,e*d()*.16),u(m.x+e*14,-.65,m.z,4,3.5+d()*5,6),u(m.x+e*(10+d()*2),-.9,m.z+d()*5,1.3+d(),1.5+d()*2,3)}n.cave&&e<t-15&&u(m.x,24+d()*3,m.z,22,9,16)}n.cave&&e&&t-r>130&&(n.point((r+t)/2,m),u(m.x,7,m.z,2.2,11,3.5)),p=n.point(t-.5,m).x-n.point(t+.5,m).x,n.point(t,m);let l=e%4==2,a=n.cave||e%3==0;for(let e of[-1,1]){let t=l?m.y+1.8:a?14:10+d()*10;u(m.x+e*3.38,t*.5-2.5,m.z,3/Math.cos(Math.PI/10),t*.5+2.5,.92,3*e),u(m.x+e*9,4,m.z,5.7,Math.max(8.5,t*.73),4.5,2*e),u(m.x+e*4.5,t*.28,m.z+1,2.5,t*(.38+d()*.23),2.1,2*e);for(let t=0;t<4;t++)u(m.x+e*(3+d()*6),-1.2,m.z+d()*4,1+d(),1.6+d()*2,1.6,2*e)}if(a)for(let e=-4;e<=4;e++)u(m.x+e*2.55,14.4-e*e*.29,m.z,2.3,2.6+d(),3.2,+!!n.cave,-e*.14);if(o.count>128)throw Error(`海蝕門岩柱超量`)}_.dispose()}camera(e,t,n){let r=f(.3,2.9,e.exitTime),g=Math.abs(e.roll);this.mat.uniforms.spread.value=.064*n.aspect,e.point(e.distance-1.98-r*.79+g*.08,n.position,!0),n.position.y+=.77+r*.86,n.near=.25;let h=(e.distance-e.gates[e.index-1])/e.speed;if(e.cave&&(e.index===2||e.index===10||e.out)&&h>.28&&h<1.85){e.point(e.distance+2.1,n.position,!0),n.position.x+=.76,n.position.y+=.74,n.lookAt(this.eye.copy(t.pos).setY(t.pos.y+.3)),n.fov=56,n.updateProjectionMatrix();return}let i=this.eye.copy(t.pos);i.x+=r*(e.cave?.32:.68),n.position.x+=r*.63,i.y+=.32+r*.35,n.lookAt(i),n.rotateZ(-e.roll*.105),n.fov=53-g*3,n.updateProjectionMatrix()}frame(t,r,g){this.mat.uniforms.course.value=t.distance;for(let e=0;e<this.chunks.length;e++)this.chunks[e].visible=t.gates[e]>t.distance-48&&(t.gates[e-1]??0)<t.distance+100;let h=t.distance-(t.gates[t.index-1]??-1/0),i=h<32?t.point(t.gates[t.index-1],this.p):this.p.copy(t.target);if(this.reef.set(i.x,i.z,1-f(18,31,h<32?h:t.eta*t.speed)),t.cave&&h>5&&h<31&&this.splash!==t.index){let e=h>17;(e||this.splash!==-t.index)&&(this.splash=e?t.index:-t.index,i.y=e?.4:11,g.emit(e?1:2,i,this.eye.set(0,e?8:-3,0),e?42:24,6,e?1.45:1,1.3))}if((this.spray-=r)<=0&&t.eta<2.5){this.spray=.065;for(let e of[-1,1]){let n=this.p.copy(t.target);n.x+=e*1.8;let r=t.index%4==2;n.y=.55,n.z+=1.6,g.emit(1,n,this.eye.set(-e,r?7:4,1),4,2.8,.58,.92)}}if(!t.cave||!t.out)return!1;let c=Math.min(1,t.exitTime/2.6);if(this.light===c)return!1;let p=Math.floor(c*40)!==Math.floor(this.light*40);return this.light=c,n(o.storm,this.sun,c),e.uNight.value=0,e.uWet.value=e.uStorm.value=s.storm=1-c,p}dispose(){this.reef.z=0,this.group.removeFromParent();for(let e of this.chunks)e.geometry.dispose(),e.dispose();this.mat.dispose()}};export{_ as SeaGate};