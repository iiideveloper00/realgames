import{B as e,C as t,D as n,I as r,L as i,P as a,_,d,g,j as l,n as s,u,v,z as p}from"./main-XWpe6IyT.js";var m=`
vec2 bed = vec2(vW.z + .74*vW.x, vW.y);
vec3 grain = texture2D(tNoise, bed*vec2(.006,.009)).rgb;
float level = bed.y + .047*bed.x + (grain.r-.5)*1.3 + .17*D.b;
float layer = abs(fract(level*.24 + grain.b*.26)-.5);
float joint = abs(fract(bed.x*.183 + .025*bed.y + .25*grain.g + .04*D.b)-.5);
float seam = (1.-smoothstep(.006,.047,joint))*smoothstep(.28,.63,grain.b);
float ledge = 1.-smoothstep(.01,.074,layer);
c *= (.83+.28*grain.r-.23*ledge-.46*seam)*mix(vec3(.87,.91,.94),vec3(1.09,1.01,.93),grain.g);
float high = smoothstep(5.,22.,vW.y);
c = mix(c,vec3(.115,.14,.046)*(.6+D.b), high*smoothstep(.36,.74,gN.y+.19*grain.r)*.68);
float streak = texture2D(tNoise, bed*vec2(.055,.004)).g;
c = mix(c,vec3(.69,.68,.61),high*smoothstep(.68,.86,streak)*smoothstep(.47,.78,grain.r)*.58);
c *= .69+.31*smoothstep(.2,4.,vW.y);
`,h=class{reef;group=new n;rock;stone=new t(.84,1,2,8,5);walls=[];spray=new a(new i(29,60,28,28),new p({uniforms:{...d},transparent:!0,side:2,forceSinglePass:!0,depthWrite:!1,vertexShader:`
${u}
varying vec3 ray;
varying vec2 st;
void main(){
st=uv;
vec3 p=position;
float t=1.-uv.y;
p.x +=t*(1.7*sin(uv.x*8.+uTime*.84)+3.5*t);
p.z +=t*(sin(uv.x*24.+uTime*.8)+.34*sin(uv.x*51.-uTime*1.4));
vec3 w=(modelMatrix*vec4(p,1.)).xyz;
ray=w-cameraPosition;
gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
}`,fragmentShader:`
${u}
varying vec3 ray;
varying vec2 st;
void main(){
float t=1.-st.y,d=length(ray);
vec2 uv=vec2(st.x,sqrt(.03+t));
float billow=texture2D(tNoise,st*vec2(.48,1.4)+uTime*vec2(-.04,.27)).r;
uv.x+=.07*t*(billow-.5);
float streak=texture2D(tNoise,uv*vec2(1.6,.56)-vec2(.0,uTime*.18)).g;
vec2 detail=texture2D(tNoise,uv*vec2(4.8,1.6)-vec2(.0,uTime*.54)).rb;
float foam=smoothstep(.19,.76,.48*streak+.29*detail.x+.23*billow+.11*t);
float air=smoothstep(.64,1.,t)*(.5+.5*detail.y);
float edge=1.-smoothstep(.33,.50,abs(uv.x-.5)+.13*(billow-.5));
vec3 n=normalize(cross(dFdx(ray),dFdy(ray))+vec3(.08*(detail-.5),0.));
vec3 c=mix(vec3(.14,.32,.36),vec3(.81,.89,.92),min(1.,.2+.74*foam+air));
c*=uAmbSky+uSunCol*(.09+.12*abs(dot(n,uSunDir))+.09*billow);
float back=smoothstep(.32,.94,dot(normalize(ray),uSunDir));
c+=uSunCol*back*(.07+.44*(1.-edge)+.19*air)*(.5+detail.y);
float a=edge*(.59+.32*foam)*smoothstep(.6,3.6,d)*(1.-smoothstep(130.,230.,d));
gl_FragColor=vec4(applyAtmos(c,ray,cameraPosition),a);
}`}));origin=new e;pos=new e;vel=new e;timer=0;gust=0;constructor(t,n,i=new e){this.reef=i,this.rock=s(t.tAlb.value,t.tDet.value,m);let a=v(667),d=new r,u=_(n),p=u[n-1],h=this.stone.attributes.position,c=[1,.86,.19,.13,-.66,-1],o=[.73,.94,.96,1.08,1.02,.94];for(let e=0;e<h.count;e++){let t=h.getX(e),n=h.getY(e),r=h.getZ(e),i=Math.round((1-n)*2.5),a=o[i]*(1+.065*Math.sin(7*t+4*r)+.035*Math.cos(5*r+n));h.setXYZ(e,t*a,c[i]+.045*t+.024*Math.sin(4*r+2*t),r*a)}this.stone.computeVertexNormals(),g(p,p,this.origin);for(let e=0;e<n;e++){let t=new l(this.stone,this.rock,128);t.count=0,this.group.add(t),this.walls.push(t);let r=(e,n,r,i,_,g,l)=>{d.position.set(e,n,r),d.scale.set(i,_,g),d.rotation.set(.055*(a()-.5),1.35*(a()-.5),l*.55),d.updateMatrix(),t.setMatrixAt(t.count++,d.matrix)};for(let t=u[e-1]??-48;t<u[e];t+=16+a()*5){let e=g(t,p,this.pos);for(let n of[-1,1]){let i=24+12*Math.sin(t/65+n)+a()*17,_=14+a()*6,d=11+a()*7,g=n*(d+16+a()*7);r(e.x+g,i*.41,e.z,d,i*.63,_,n*.09),r(e.x+g*.81,i*.19,e.z+4,d*.54,i*.41,13,n*.14),r(e.x+g*.57,0,e.z+3,3+a()*5,2+a()*9,6+a()*5,n*.22),r(e.x+g*1.68,i*.48,e.z-8,22,i*.72,_*1.5,-n*.04)}}if(e===n-1){let{x:e,z:t}=this.origin;for(let n of[-1,1])r(e+n*29,27,t-5,17,43,19,n*.08);r(e-4,57,t-7,30,10,11,-.08),r(e-10,54,t-3,18,7,9,.09);for(let n of[-11,-5,3])r(e+n,0,t+10,3.2,2.7+a()*2,3.7,.18)}if(t.count>128)throw Error(`崖面超出批次`)}let f=this.spray.geometry.attributes.position;for(let e=0;e<f.count;e++){let t=.5-f.getY(e)/60,n=f.getX(e);f.setXYZ(e,n*(.76+t*.48),f.getY(e),3+7*Math.sqrt(t)-.009*n*n+.78*Math.sin(n*.57))}this.spray.position.copy(this.origin),this.spray.position.x-=5,this.spray.position.y=29,this.spray.renderOrder=6,this.group.add(this.spray)}frame(e,t,n){let r=e.last-e.distance;this.reef.set(660+e.last,this.origin.x-4,-1),e.eta<2.3&&e.eta>.4&&(this.gust-=t)<=0&&(this.gust=.19,this.pos.copy(e.food.p),this.pos.x-=1.4*e.drift,this.pos.y-=.5,n.emit(0,this.pos,this.vel.set(8*e.drift,-.7,-12),2,1.6,.055,.64)),this.spray.visible=r<245&&r>-5;for(let t=0;t<this.walls.length;t++)this.walls[t].visible=e.drops[t]>e.distance-65&&(e.drops[t-1]??0)<e.distance+420;if(r>120||r<-12||(this.timer-=t)>0)return;this.timer=.055;let i=this.origin,a=this.pos;a.set(i.x-11+Math.random()*15,3.2,i.z+11),n.emit(1,a,this.vel.set(2,7,3),4,6,3.2,1.55),n.emit(1,a,this.vel.set(1,9,4),5,7,.42,.76),a.set(i.x-10+Math.random()*14,i.y+Math.random()*10-6,i.z+8+Math.random()*5),n.emit(1,a,this.vel.set(5,-3,2),3,5,1.85,.98),r<29&&n.emit(1,a,this.vel.set(5,-6,1),3,8,.13,.75)}clearSurf(){this.reef.set(0,0,0)}dispose(){this.clearSurf(),this.group.removeFromParent();for(let e of this.walls)e.dispose();this.stone.dispose(),this.rock.dispose(),this.spray.geometry.dispose(),this.spray.material.dispose()}};export{h as Falls};