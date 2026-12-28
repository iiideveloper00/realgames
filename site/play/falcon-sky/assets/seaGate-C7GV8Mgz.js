import{_ as e,b as t,c as n,f as r,g as i,h,l,o,p as c,r as d,s,u,v as f,x as p,y as m}from"./main-BOPYBuzY.js";var a=`
${o}
attribute vec3 geology;
uniform float course,spread;
varying vec3 localRock;
varying vec3 airFog;
varying float light,lip;
void main(){
vec3 w=(instanceMatrix*vec4(position,1.)).xyz;
float seed=geology.y;
float side=sign(geology.x),kind=abs(geology.x),gap=min(23.,abs(geology.z-course));
lip=kind==3. ? -side*position.x : 0.;
if (kind==3.){

float cut=.24*(1. + sin(9.*position.y + 2.*position.z + 25.*seed));
w.x -=position.x*((.22 + .51*seed)*smoothstep(11.,14.,w.y) + cut*smoothstep(0.,4.,gap));
}
localRock=w - cameraPosition;

if (kind >=2.) w.x +=side*spread*gap;
if (geology.x==1.){
float fall=clamp((course - geology.z + seed*8. - 3.) / 28.,0.,1.);
w.y -=24.*fall*fall;
w.x +=(seed - .5)*6.*fall;
}
light=(.82 + .3*seed)*cloudShade(w.xz);
airFog=skyBase(normalize(w-cameraPosition));
gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
}`,g=`
${o}
${d}
varying vec3 localRock;
varying vec3 airFog;
varying float light,lip;
void main(){
vec3 vW=localRock + cameraPosition;
gx=dFdx(localRock);gy=dFdy(localRock);

float dist=length(localRock);
if (dist > 68.) discard;
vec3 n=normalize(cross(gx,gy));
vec3 b=pow(abs(n),vec3(6.));
b /=dot(b,vec3(1.));
b=max(b - .06,0.);
b /=dot(b,vec3(1.));
vec3 col=vec3(0.),slope=col;
float h=0.,closeUp=1. - smoothstep(3.,15.,dist);

#define ROCK(S,W) if(W > 0.){vec3 a=ALB(S,.085,0.),d=DET(S,.085,0.);vec3 e=DET(S,.32,5.);if(closeUp > 0.){a*=mix(vec3(1.),ALB(S,1.4,0.)*1.8,closeUp*.55);e=mix(e,DET(S,1.4,0.),closeUp*.65);}col +=sq(a)*(.32 + ALB(S,.32,5.)*1.35)*W;slope.S +=(d.rg + e.rg - 1.)*W;h +=d.b*W;}
ROCK(zy,b.x)
ROCK(xz,b.y)
ROCK(xy,b.z)
float tide=vW.y + (h - .5)*2.4;
float grass=smoothstep(.51,.86,n.y + (h - .5)*.6)*smoothstep(2.,6.,tide);
float wet=1. - smoothstep(.9,4.3,tide);
if (grass + wet > .0){
vec3 a=ALB(xz,.115,1.),d=DET(xz,.115,1.);
slope=mix(slope,vec3(d.r - .5,0.,d.g - .5)*2.,grass);
col=mix(col,sq(a)*vec3(.66,.78,.51),grass);
col*=mix(vec3(1.),mix(vec3(.5),vec3(.18,.35,.15),smoothstep(.35,.64,d.b + h - .5)),wet);
}
vec3 N=normalize(n + (slope - n*dot(slope,n))*1.55);
col*=(.63 + .65*h)*(1. - .25*uWet);
col*=skyLit(N) + mix(uAmbGround,uAmbSky,N.y*.5+.5) + uSunCol*max(dot(N,uSunDir),0.)*light*.3183 + vec3(.25*uFlash);

col*=vec3(.30,.36,.43) + smoothstep(.49,1.,lip + .32*(h-.5))*(.34+.6*h+.3*N.y);
gl_FragColor=vec4(mix(col,airFog,smoothstep(14.,66.,dist)),1.);
}`,_=class{reef;group=new i;mat;splash=0;chunks=[];p=new p;eye=new p;sun={...n.dusk,sun:[269,7]};spray=0;light=-1;constructor(n,i,l){this.reef=l;let{tAlb:o,tDet:c}=i;this.mat=new t({uniforms:{...s,tAlb:o,tDet:c,course:{value:0},spread:{value:0}},vertexShader:a,fragmentShader:g});let d=r(486),u=new m,p=this.p,_=new h(1,1,2,10,4);_.deleteAttribute(`normal`),_.deleteAttribute(`uv`);for(let t=0;t<n.gates.length;t++){let r=n.gates[t],i=n.gates[t-1]??-32,h=_.clone(),l=h.attributes.position;for(let e=0;e<l.count;e++){let n=l.getX(e),r=l.getY(e),i=l.getZ(e),h=Math.sin(5*n+7*i+t),o=Math.cos(7*r+3*n-5*i+t),c=.91+.12*o-.08*r;l.setXYZ(e,Math.abs(n)>.94?n:n*c,r+.1*h+.07*o,i*c)}let o=new e(new Float32Array(384),3);h.setAttribute(`geology`,o);let c=new f(h,this.mat,128);c.count=0,c.frustumCulled=!1,this.group.add(c),this.chunks.push(c);let s=0,m=(e,t,n,i,h,l,f=0,p=0)=>{u.position.set(e,t,n),u.scale.set(i,h,l),u.rotation.set(0,Math.abs(f)===3?0:d()*.55,p),u.updateMatrix(),Math.abs(f)===3&&(u.matrix.elements[8]=s*l),o.setXYZ(c.count,f,d(),r),c.setMatrixAt(c.count++,u.matrix)};for(let e=i+6;e<r-5;e+=13){n.point(e,p);for(let e of[-1,1]){let t=!n.cave&&e<0,r=t?2+d()*6:16+d()*19;m(p.x+e*(t?37:24),r*.44,p.z,12,r*.69,15,0,e*d()*.16),m(p.x+e*14,-.65,p.z,4,3.5+d()*5,6),m(p.x+e*(10+d()*2),-.9,p.z+d()*5,1.3+d(),1.5+d()*2,3)}n.cave&&e<r-15&&m(p.x,24+d()*3,p.z,22,9,16)}n.cave&&t&&r-i>130&&(n.point((i+r)/2,p),m(p.x,7,p.z,2.2,11,3.5)),s=n.point(r-.5,p).x-n.point(r+.5,p).x,n.point(r,p);let a=t%4==2,g=n.cave||t%3==0;for(let e of[-1,1]){let t=a?p.y+1.8:g?14:10+d()*10;m(p.x+e*3.38,t*.5-2.5,p.z,3/Math.cos(Math.PI/10),t*.5+2.5,.92,3*e),m(p.x+e*9,4,p.z,5.7,Math.max(8.5,t*.73),4.5,2*e),m(p.x+e*4.5,t*.28,p.z+1,2.5,t*(.38+d()*.23),2.1,2*e);for(let t=0;t<4;t++)m(p.x+e*(3+d()*6),-1.2,p.z+d()*4,1+d(),1.6+d()*2,1.6,2*e)}if(g)for(let e=-4;e<=4;e++)m(p.x+e*2.55,14.4-e*e*.29,p.z,2.3,2.6+d(),3.2,+!!n.cave,-e*.14);if(c.count>128)throw Error(`海蝕門岩柱超量`)}_.dispose()}camera(e,t,n){let r=c(.3,2.9,e.exitTime),i=Math.abs(e.roll);this.mat.uniforms.spread.value=.064*n.aspect,e.point(e.distance-1.98-r*.79+i*.08,n.position,!0),n.position.y+=.77+r*.86,n.near=.25;let h=(e.distance-e.gates[e.index-1])/e.speed;if(e.cave&&(e.index===2||e.index===10||e.out)&&h>.28&&h<1.85){e.point(e.distance+2.1,n.position,!0),n.position.x+=.76,n.position.y+=.74,n.lookAt(this.eye.copy(t.pos).setY(t.pos.y+.3)),n.fov=56,n.updateProjectionMatrix();return}let l=this.eye.copy(t.pos);l.x+=r*(e.cave?.32:.68),n.position.x+=r*.63,l.y+=.32+r*.35,n.lookAt(l),n.rotateZ(-e.roll*.105),n.fov=53-i*3,n.updateProjectionMatrix()}frame(e,t,r){this.mat.uniforms.course.value=e.distance;for(let t=0;t<this.chunks.length;t++)this.chunks[t].visible=e.gates[t]>e.distance-48&&(e.gates[t-1]??0)<e.distance+100;let i=e.distance-(e.gates[e.index-1]??-1/0),h=i<32?e.point(e.gates[e.index-1],this.p):this.p.copy(e.target);if(this.reef.set(h.x,h.z,1-c(18,31,i<32?i:e.eta*e.speed)),e.cave&&i>5&&i<31&&this.splash!==e.index){let t=i>17;(t||this.splash!==-e.index)&&(this.splash=t?e.index:-e.index,h.y=t?.4:11,r.emit(t?1:2,h,this.eye.set(0,t?8:-3,0),t?42:24,6,t?1.45:1,1.3))}if((this.spray-=t)<=0&&e.eta<2.5){this.spray=.065;for(let t of[-1,1]){let n=this.p.copy(e.target);n.x+=t*1.8;let i=e.index%4==2;n.y=.55,n.z+=1.6,r.emit(1,n,this.eye.set(-t,i?7:4,1),4,2.8,.58,.92)}}if(!e.cave||!e.out)return!1;let o=Math.min(1,e.exitTime/2.6);if(this.light===o)return!1;let d=Math.floor(o*40)!==Math.floor(this.light*40);return this.light=o,u(n.storm,this.sun,o),s.uNight.value=0,s.uWet.value=s.uStorm.value=l.storm=1-o,d}dispose(){this.reef.z=0,this.group.removeFromParent();for(let e of this.chunks)e.geometry.dispose(),e.dispose();this.mat.dispose()}};export{_ as SeaGate};