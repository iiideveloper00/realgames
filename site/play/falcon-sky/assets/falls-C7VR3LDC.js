import{_ as e,a as t,b as n,d,g,i as a,l,m,n as c,p,u,v,x as f,y as o}from"./main-B19Hauiw.js";var s=`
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
`,h=class{reef;group=new m;rock;stone=new p(.84,1,2,8,5);walls=[];spray=new e(new o(29,60,28,28),new n({uniforms:{...t},transparent:!0,side:2,forceSinglePass:!0,depthWrite:!1,vertexShader:`
${a}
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
${a}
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
}`}));origin=new f;pos=new f;vel=new f;timer=0;gust=0;constructor(e,t,n=new f){this.reef=n,this.rock=c(e.tAlb.value,e.tDet.value,s);let a=d(667),m=new v,p=u(t),o=p[t-1],h=this.stone.attributes.position,i=[1,.86,.19,.13,-.66,-1],_=[.73,.94,.96,1.08,1.02,.94];for(let e=0;e<h.count;e++){let t=h.getX(e),n=h.getY(e),d=h.getZ(e),g=Math.round((1-n)*2.5),a=_[g]*(1+.065*Math.sin(7*t+4*d)+.035*Math.cos(5*d+n));h.setXYZ(e,t*a,i[g]+.045*t+.024*Math.sin(4*d+2*t),d*a)}this.stone.computeVertexNormals(),l(o,o,this.origin);for(let e=0;e<t;e++){let n=new g(this.stone,this.rock,128);n.count=0,this.group.add(n),this.walls.push(n);let d=(e,t,d,g,l,c,p)=>{m.position.set(e,t,d),m.scale.set(g,l,c),m.rotation.set(.055*(a()-.5),1.35*(a()-.5),p*.55),m.updateMatrix(),n.setMatrixAt(n.count++,m.matrix)};for(let t=p[e-1]??-48;t<p[e];t+=16+a()*5){let e=l(t,o,this.pos);for(let n of[-1,1]){let g=24+12*Math.sin(t/65+n)+a()*17,l=14+a()*6,m=11+a()*7,c=n*(m+16+a()*7);d(e.x+c,g*.41,e.z,m,g*.63,l,n*.09),d(e.x+c*.81,g*.19,e.z+4,m*.54,g*.41,13,n*.14),d(e.x+c*.57,0,e.z+3,3+a()*5,2+a()*9,6+a()*5,n*.22),d(e.x+c*1.68,g*.48,e.z-8,22,g*.72,l*1.5,-n*.04)}}if(e===t-1){let{x:e,z:t}=this.origin;for(let n of[-1,1])d(e+n*29,27,t-5,17,43,19,n*.08);d(e-4,57,t-7,30,10,11,-.08),d(e-10,54,t-3,18,7,9,.09);for(let n of[-11,-5,3])d(e+n,0,t+10,3.2,2.7+a()*2,3.7,.18)}if(n.count>128)throw Error(`崖面超出批次`)}let r=this.spray.geometry.attributes.position;for(let e=0;e<r.count;e++){let t=.5-r.getY(e)/60,n=r.getX(e);r.setXYZ(e,n*(.76+t*.48),r.getY(e),3+7*Math.sqrt(t)-.009*n*n+.78*Math.sin(n*.57))}this.spray.position.copy(this.origin),this.spray.position.x-=5,this.spray.position.y=29,this.spray.renderOrder=6,this.group.add(this.spray)}frame(e,t,n){let d=e.last-e.distance;this.reef.set(660+e.last,this.origin.x-4,-1),e.eta<2.3&&e.eta>.4&&(this.gust-=t)<=0&&(this.gust=.19,this.pos.copy(e.food.p),this.pos.x-=1.4*e.drift,this.pos.y-=.5,n.emit(0,this.pos,this.vel.set(8*e.drift,-.7,-12),2,1.6,.055,.64)),this.spray.visible=d<245&&d>-5;for(let t=0;t<this.walls.length;t++)this.walls[t].visible=e.drops[t]>e.distance-65&&(e.drops[t-1]??0)<e.distance+420;if(d>120||d<-12||(this.timer-=t)>0)return;this.timer=.055;let g=this.origin,a=this.pos;a.set(g.x-11+Math.random()*15,3.2,g.z+11),n.emit(1,a,this.vel.set(2,7,3),4,6,3.2,1.55),n.emit(1,a,this.vel.set(1,9,4),5,7,.42,.76),a.set(g.x-10+Math.random()*14,g.y+Math.random()*10-6,g.z+8+Math.random()*5),n.emit(1,a,this.vel.set(5,-3,2),3,5,1.85,.98),d<29&&n.emit(1,a,this.vel.set(5,-6,1),3,8,.13,.75)}clearSurf(){this.reef.set(0,0,0)}dispose(){this.clearSurf(),this.group.removeFromParent();for(let e of this.walls)e.dispose();this.stone.dispose(),this.rock.dispose(),this.spray.geometry.dispose(),this.spray.material.dispose()}};export{h as Falls};