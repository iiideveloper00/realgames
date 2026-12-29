import{B as e,D as t,E as n,L as r,N as i,P as a,S as o,T as s,a as c,d as l,f as u,j as d,k as f,m,p,u as h,v,x,y,z as g}from"./main-XWpe6IyT.js";function b(t){let r=[],i=[],a=[],o=[];function s(e,t,n,s){let c=a.length;for(let l=0;l<=n;l++)for(let u=0;u<=t;u++){let d=u/t,f=l/n;if(r.push(...s(d,f)),i.push(d,f),a.push(e),u*l){let e=c+l*(t+1)+u;o.push(e-t-2,e,e-1,e-t-2,e-t-1,e)}}}let c=2*Math.PI;function l(e,t,n,r,i,a,o=8,l=1){s(e,o,1,(e,o)=>{let s=i*(1-o+o*l);return[t+s*Math.cos(e*c),n-a*o,r+s*Math.sin(e*c)]})}s(0,t?100:10,t?22:7,(e,n)=>{let r=e*c,i=n*2.99,a=Math.sin(i)*(1+.19*Math.cos(i))*(t?1-.024*(.5+.5*Math.cos(r*20))**3:1);return[a*Math.cos(r),1.21*(Math.cos(i)-1),a*Math.sin(r)]}),l(1,0,-2.72,0,.116,.115,t?24:6,.87),l(2,0,-2.39,0,.13,.06,t?24:6,.86);for(let e=0;e<4;e++){let n=(e+.5)*c/4;l(2,.104*Math.cos(n),-2.407,.104*Math.sin(n),t?.0023:.009,.32,t?5:3)}if(t){l(2,0,-2.711,0,.119,.019,24),l(2,0,-2.82,0,.107,.018,24),l(2,0,-2.55,0,.038,.045,12,.85),s(2,24,1,(e,t)=>[.114*t*Math.cos(e*c),-2.817,.114*t*Math.sin(e*c)]);function t(e,t,n,r,i,a,o,l=8,u=5){s(e,l,u,(e,s)=>{let l=e*c,u=Math.sin(s*Math.PI);return[t+i*u*Math.cos(l),n+a*Math.cos(s*Math.PI),r+o*u*Math.sin(l)]})}function n(t,n,r,i){let a=new e(...n),o=new e(...r),l=o.clone().sub(a).normalize(),u=new e(0,0,1).cross(l).normalize(),d=l.clone().cross(u);s(t,8,4,(e,t)=>{let n=i*(t===0||t===1?.08:1);return a.clone().lerp(o,t).addScaledVector(u,n*Math.cos(c*e)).addScaledVector(d,n*Math.sin(c*e)).toArray()})}for(let e of[!1,!0]){let i=r.length,a=e?4:3,o=e?54:78,l=e?29:49,u=e?19:24,d=e?17:18;s(a,16,16,(e,t)=>{let n=c*e,r=u*(.64+.36*Math.sin(Math.PI*Math.min(1,t*1.8))+.06*Math.sin(8*Math.PI*t));return[r*Math.cos(n),l+9-t*(l+31),r*.81*Math.sin(n)]}),t(5,0,l+10,0,10,12,10),t(14,0,l+7,0,u*.84,7,u*.78,12,5),t(5,0,o,2,d,21,17,16,10),t(6,0,o+8,-3,d+1,15,17,12,6),t(6,-5,o+13,12,12,5,5);for(let e of[-1,1])t(5,e*d,o-1,1,3,5,4,6,4),t(8,e*7,o+1,17.6,2.1,2.7,1.6,7,4),t(6,e*7,o+6,16.7,4,1,1.2,6,4);if(t(5,0,o-3,18,2.8,3.6,3.5),s(9,10,1,(e,t)=>{let n=2*e-1;return[7*n,o-10+3*n*n+2*t,18.2-.7*n*n]}),e)t(7,0,o+16,-1,20,12,20,12,6),t(7,0,o+12,0,21,5,21,14,4),t(7,0,o+29,-2,6,6,6),n(12,[-14,29,0],[-28,24,14],8),t(12,-28,24,14,7,7,7),n(12,[-28,24,14],[-43,21,23],7),t(13,-43,21,23,7,6,6),n(13,[-46,22,23],[-63,13,19],2.4);else{n(3,[18,49,0],[37,41,10],10),t(3,36,42,9,9,9,9),n(10,[36,42,9],[39,69,14],8),t(11,39,72,14,7,9,5);for(let e=-1;e<=1;e++)t(11,39+4*e,80,14,1.9,6-Math.abs(e),2,5,4);t(11,33,74,16,3,5,3,6,4)}let f=e?1:-1;n(a,[f*(u-5),l,0],[f*(u+7),l-20,7],9),n(a,[f*(u+7),l-17,7],[f*(u+6),5,23],8),t(5,f*(u+6),5,24,8,8,9);for(let t=i;t<r.length;t+=3){let n=r[t],i=r[t+2];r[t]=((e?-29:6)-.51*n-.86*i)*.001,r[t+1]=r[t+1]*.001-2.711,r[t+2]=((e?-30:35)+.86*n-.51*i)*.001}}}let u=new x;return u.setAttribute(`position`,new n(r,3)),u.setAttribute(`uv`,new n(i,2)),u.setAttribute(`piece`,new n(a,1)),u.setIndex(o),u.computeVertexNormals(),u}var _=[0xcf3428,1211025,0xe88316,3691936,9251139,2721392,0xe3ad2d,8534386],S=`
${h}
attribute float piece;
attribute vec3 info;
varying vec2 st;
varying vec3 n,p,dye,local;
varying vec4 fog,detail;
void main(){
vec3 q=position,N=normal;
float arm=info.y;
if(piece>9.5 && piece<13.5){
bool wave=piece<11.5;
vec2 pivot=wave?vec2(-2.669,.061):vec2(-2.682,-.046);
float a=wave?mix(.98,.08+.39*sin(9.*uTime),arm):mix(-.78,.0,arm);
mat2 rotate=mat2(cos(a),sin(a),-sin(a),cos(a));
q.yz=rotate*(q.yz-pivot)+pivot;
N.yz=rotate*N.yz;
}
p=(instanceMatrix*vec4(q,1.)).xyz;
local=q;n=normalize(mat3(instanceMatrix)*N);
dye=instanceColor;st=uv;
vec3 ray=p-cameraPosition;
fog=atmosOf(ray,cameraPosition);
detail=vec4(piece,info.x,info.z,0.);
gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,C=`
${h}
uniform vec3 foot,chick;
varying vec2 st;
varying vec3 n,p,dye,local;
varying vec4 fog,detail;
void main(){
float piece=detail.x,seed=detail.y,fire=detail.z;
vec3 N=normalize(n),base=dye;
float shade=1.,glow=0.;
if(piece<.5){
vec2 cloth=vec2(st.x*20.,st.y*13.);
vec2 panelID=floor(cloth);
float pattern=mod(seed,4.);
float pale=pattern<1.?mod(floor(panelID.x*.5),2.):
pattern<2.?mod(floor((panelID.x+step(6.,panelID.y))*.5),2.):
pattern<3.?step(1.,mod(panelID.x+panelID.y,4.))*step(5.,panelID.y)*step(panelID.y,7.):
step(.68,fract(cloth.y*.28+abs(fract(cloth.x*.25)-.5)*.62));
vec3 silk=mix(vec3(.98,.68,.26),vec3(.98,.9,.7),step(2.,mod(seed,5.)));
base=mix(dye,silk,pale*.93);
if(st.y<.11 || st.y>.84)base=mix(dye,vec3(.06,.04,.03),.42);
if(abs(st.y-.14)<.012 || abs(st.y-.81)<.012)base=silk;
float close=1.-smoothstep(36.,112.,distance(cameraPosition,p));
if(close>.01){
vec2 seam=abs(fract(cloth+.5)-.5);
vec3 grain=texture2D(tNoise,local.xz*4.+vec2(local.y*2.,seed)).rgb-.5;
vec2 rip=texture2D(tNoise,cloth*vec2(.36,.084)+grain.r*.032).gb-.5;
float fold=sin(cloth.x*6.283)*.13+sin(cloth.x*56.+grain.g*7.)*.047;
vec3 tangent=normalize(vec3(-local.z,.0001,local.x));
N=normalize(N+close*(tangent*(fold+rip.x*.21)+grain*.10+vec3(0.,rip.y*.24,0.)));
shade+=close*(grain.b*.26+rip.x*.17-.33*(1.-smoothstep(.004,.029,seam.x))-.18*(1.-smoothstep(.002,.012,seam.y)));
}
glow=fire*pow(smoothstep(.39,1.,st.y),2.)*2.8;
}else if(piece<1.5){
vec2 weave=st*vec2(87.,29.);
float reed=sin(weave.y*6.28+.8*sin(weave.x*3.14));
vec2 grain=texture2D(tNoise,st*vec2(6.,.6)).rg-.5;
N=normalize(N+vec3(grain.x,.32*reed,grain.y));
base=vec3(.52,.24,.075)*(.75+.17*reed+.3*grain.x);
shade=.54+.46*sin(st.y*3.14);
}else if(piece<2.5)base=vec3(.076,.047,.027);
else if(piece<4.5 || abs(piece-10.)<.4 || abs(piece-12.)<.4){
base=piece<3.5 || abs(piece-10.)<.4?vec3(.024,.068,.18):vec3(.045,.19,.32);
float seam=cos(st.y*25.133+.45*sin(st.x*12.566));
shade=.91-.23*seam;
}else if(abs(piece-6.)<.4)base=vec3(.055,.024,.014);
else if(abs(piece-7.)<.4 || piece>13.5){
base=vec3(.91,.82,.62);
shade=.91+.09*sin(st.x*100.53);
}else if(abs(piece-8.)<.4)base=vec3(.009,.006,.008);
else if(abs(piece-9.)<.4)base=vec3(.21,.032,.026);
else base=vec3(.94,.49,.31);
float lambert=dot(N,uSunDir);
vec3 lit=uAmbSky*(.46+.2*N.y)+uSunCol*(.10+.26*max(0.,lambert));
if(piece<.5)lit+=uSunCol*.13*max(0.,-lambert);
vec3 color=base*lit*shade+vec3(1.,.29,.044)*(base+.13)*glow;
if(piece>2.5){
vec3 toFire=vec3(0.,-2.56,0.)-local;
float warm=(.23+.77*max(0.,dot(N,normalize(toFire))))/(1.+60.*dot(toFire,toFire));
color+=base*(vec3(.18,.20,.25)*(.68+.32*N.y)+vec3(1.36,.61,.21)*warm*fire);
}else if(piece>.5)color+=base*vec3(.63,.24,.06)*fire;
vec3 a=(p-foot)*vec3(3.6,6.,5.),b=(p-chick)*vec3(4.,7.,6.);
color*=1.-.68*max(exp(-dot(a,a)),exp(-dot(b,b)));
gl_FragColor=vec4(mix(color,fog.rgb,fog.a),1.);
}`,w=new i,T=new o,E=new e(0,-1e3,0),D=256,O=class{group=new t;fabric=new g({uniforms:{...l,foot:{value:E},chick:{value:E}},side:2,vertexShader:S,fragmentShader:C});near=new d(b(!0),this.fabric,3);far=new d(b(!1),this.fabric,271);flame=new d(new r,new g({uniforms:{...l},transparent:!0,depthWrite:!1,blending:2,vertexShader:`
varying vec2 st;varying float heat;attribute vec3 info;
void main(){
vec3 at=(instanceMatrix*vec4(0.,-2.56,0.,1.)).xyz;
vec3 right=normalize(cross(vec3(0.,1.,0.),cameraPosition-at));
vec3 w=at+(right*position.x*.18+vec3(0.,uv.y*.26,0.))*length(instanceMatrix[0].xyz);
gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);st=uv;heat=info.z;
}`,fragmentShader:`
varying vec2 st;varying float heat;uniform sampler2D tNoise;uniform float uTime;
void main(){
vec2 noise=texture2D(tNoise,st*vec2(.22,.37)-vec2(0.,uTime*.87)).gb-.5;
float y=st.y,x=(st.x-.5)*2.+noise.x*y*.46+.13*sin(y*9.+uTime*6.)*y;
float core=exp(-x*x*(9.+y*14.))*(1.-smoothstep(.16,.98,y+noise.y*.33));
vec3 c=mix(vec3(.14,.36,1.),vec3(1.,.37,.055),smoothstep(.04,.3,y));
gl_FragColor=vec4(c*(1.+core*3.),core*heat);
}`}),3);clouds=function(){let e=new r(4500,3400,72,46);e.rotateX(-Math.PI/2);let t=new g({uniforms:{...l},transparent:!0,depthWrite:!1,vertexShader:`
${h}
varying vec3 w;varying float depth;
void main(){
w=position+vec3(700.,392.,450.);
vec2 p=w.xz*.00085+vec2(uTime*.0007,0.);
depth=texture2D(tNoise,p).r+.48*texture2D(tNoise,p*2.8).g;
w.y+=90.*(depth-.65);
gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);
}`,fragmentShader:`
${h}
varying vec3 w;varying float depth;
void main(){
vec2 q=w.xz*.00085+vec2(uTime*.0007,0.);
vec2 curl=texture2D(tNoise,q*2.42).rg-.5;
vec3 tuft=texture2D(tNoise,q*5.+curl*.21).rgb;
float a=.41*tuft.g+.24*tuft.b+.35*texture2D(tNoise,q*14.-curl*.4).r;
float d=depth+.51*a;
vec3 N=normalize(vec3(.6*curl.x+.6*tuft.g-.3,.66,.4*curl.y+tuft.b-.5));
vec3 L=mix(.73*uAmbSky+.18*uHorizon,.83*uHorizon+.16*uSunCol,
smoothstep(.57,1.39,d+.46*dot(N,uSunDir)));
float opacity=smoothstep(.65,1.12,d)*smoothstep(415.,485.,cameraPosition.y);
opacity*=1.-smoothstep(1150.,1640.,distance(w.xz,vec2(700.,450.)));
gl_FragColor=vec4(applyAtmos(L,w-cameraPosition,cameraPosition),opacity*.94);
}`}),n=new a(e,t);return n.frustumCulled=!1,n.renderOrder=5,n}();set=new Float32Array(D*5);active=0;light=-1;constructor(){let e=v(2906);for(let t=0;t<D;t++){let n=5*this.active,r=t>=124,i=r?1300+e()*1140:-870+e()*2610,a=r?300+(e()-.58)*(i-1030)*1.45:770-(i+700)*.19+(t%2?1:-1)*(156+670*e()),o=6+e()*8,s=c(i,a)+o*3+30,l=r?396+e()*82:75+e()*388,u=e()*6.28;s>478||(this.set[n]=i,this.set[n+1]=Math.max(s,l),this.set[n+2]=a,this.set[n+3]=o,this.set[n+4]=u,this.active++)}for(let e of[this.near,this.far,this.flame])e.frustumCulled=!1,e.instanceMatrix.setUsage(s),e.geometry.setAttribute(`info`,new f(new Float32Array(e.count*3),3).setUsage(s)),e!==this.flame&&e.setColorAt(0,T),this.group.add(e);this.flame.renderOrder=7,this.group.add(this.clouds)}place(e,t,n,r,i,a,o,s,c){e===this.near?w.identity():w.makeRotationY(n*1.31),w.multiplyScalar(o),w.elements[15]=1,w.setPosition(r,i,a),e.setMatrixAt(t,w),e.setColorAt(t,T.setHex(_[n%_.length])),e.geometry.attributes.info.setXYZ(t,n,s,c),e===this.near&&(this.flame.setMatrixAt(t,w),this.flame.geometry.attributes.info.setXYZ(t,n,s,c))}frame(e){let t=e.c.s,n=t.t,r=t.falcon,i=e.index,a=e.action,o=.39+.28*(i/e.last)+.33*e.sun;this.light!==Math.floor(64*o)&&(this.light=Math.floor(64*o),l.uSunDir.value.set(.99,.024+.145*e.sun,-.105).normalize(),l.uSunCol.value.setRGB(1,.55+.19*o,.28+.16*o).multiplyScalar(1.65+2.15*o),l.uFogDen.value=54e-5-23e-5*o,l.uHorizon.value.setRGB(.88+.22*o,.56+.24*o,.49+.09*o),p.exposure=u.dawn.exposure,m()),this.clouds.visible=r.pos.y>410,this.fabric.uniforms.foot.value=e.contact?r.pos:E,this.fabric.uniforms.chick.value=e.hideout(i)?e.child:E;let s=0,c=0;for(let t=0;t<=e.last;t++){let r=e.seats[t],o=e.radius(t),l=e.basket(t),u=t>=i-1&&t<=i+1,d=t===i?e.kick?1-y(.52,1,a):y(.42,.64,a):0,f=.28+.72*y(.17,.92,Math.sin(1.6*n+t*3.2))+.26*d;this.place(u?this.near:this.far,u?s++:c++,t+2,r.x,r.y+(l?2.711*o:0),r.z+(l?.119*o:0),o,d,f)}for(let a=0;a<this.active;a++){let o=a*5,s=this.set[o+4],l=n*.11+s,u=e.windy?32*Math.sin(s)*y(1,6,i+e.c.travel):0,d=this.set[o]+18*Math.sin(l),f=this.set[o+2]+12*Math.cos(l)+u;if(d<r.pos.x-75||d>r.pos.x+1450)continue;let m=this.set[o+1]+13*Math.sin(1.4*l)+70*(1-Math.exp(-t.t0/110));this.place(this.far,c++,a+5,d,m,f,this.set[o+3],0,.5+.5*Math.sin(1.9*n+s))}this.near.count=this.flame.count=s,this.far.count=c,this.update(this.near),this.update(this.flame),this.update(this.far)}update(e){e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0),e.geometry.attributes.info.needsUpdate=!0}dispose(){this.group.removeFromParent();for(let e of[this.near,this.far,this.flame])e.dispose(),e.geometry.dispose();this.flame.material.dispose(),this.fabric.dispose(),this.clouds.geometry.dispose(),this.clouds.material.dispose()}};export{O as Balloons};