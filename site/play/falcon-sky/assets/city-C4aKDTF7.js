import{A as e,C as t,D as n,E as r,L as i,M as a,O,P,R,S as m,b,c,d,k,l,o,s,u,v,w,x,z}from"./main-XWpe6IyT.js";var S=664,C=496,y=4,T=s.x0,E=s.z0,D=()=>{let e=new Float32Array(S*C);for(let t=0;t<C;t++)for(let n=0;n<S;n++)e[t*S+n]=l(T+(n+.5)*y,E+(t+.5)*y);return e},h=null;function p(e,t){h??=D();let n=new Float32Array(S*C),r=Math.max(Math.abs(e.x),Math.abs(e.z))||1,i=e.x/r,a=e.z/r,O=e.y/r*y,P=Math.abs(e.x)>=Math.abs(e.z),R=(e,t)=>e<0||t<0||e>=S||t>=C?s.y:Math.max(n[t*S+e],h[t*S+e]),m=P?S:C,b=P?C:S,c=(P?i:a)>0;for(let e=0;e<m;e++){let t=c?m-1-e:e,r=P?a:i,d=Math.floor(r),k=r-d,l=t+(c?1:-1);for(let e=0;e<b;e++){let r=P?R(l,e+d):R(e+d,l),i=P?R(l,e+d+1):R(e+d+1,l),a=P?e*S+t:t*S+e;n[a]=Math.max(s.y,r+(i-r)*k-O)}}for(let e=0;e<n.length;e++)t[e]=Math.min(255,(n[e]-s.y)*.9)}var A=s.ox+s.bx,j=s.oz+s.bz,M=j+s.bz*4,N=`uniform float uLit,uStreet;uniform sampler2D tCast;${u}
float hs(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q +=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}

float sunAt(vec3 p){float s=textureLod(tCast,(p.xz-vec2(${T}.0,${E}.0))/ vec2(${S*y}.0,${C*y}.0),0.).r*283.3 + ${s.y}.0;return smoothstep(-1.5,3.,p.y-s)*cloudShade(p.xz);}
float band(float x,float a,float b,float w){w=max(w,1e-3);return clamp((min(x+w*.5,b)- max(x-w*.5,a))/ w,0.,1.);}
`,g=`attribute vec4 iA,iB;varying vec3 vW;varying vec2 vU;flat varying float vK,vR,vT;flat varying vec3 vN;varying vec4 vF;flat varying vec4 vG;
${u}
void main(){vec3 p=position;vW=vec3(iA.x+p.x*iB.x,iA.z+p.y*iA.w,iA.y+p.z*iB.y);vN=normal;vK=floor(iB.z);vR=fract(iB.z);
float w=abs(vN.x)> .5?iB.y:iB.x;vU=vec2(((abs(vN.x)> .5?p.z:p.x)+ .5)*w,p.y*iA.w);vT=iA.z+iA.w;vG=vec4(w,abs(vN.y)> .5?iB.y:iA.w,iA.xy);vF=atmosOf(vW-cameraPosition,cameraPosition);gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);}`,F=`varying vec3 vW;varying vec2 vU;flat varying float vK,vR,vT;flat varying vec3 vN;varying vec4 vF;flat varying vec4 vG;${N}
void main(){
vec3 V=normalize(vW-cameraPosition),N=vN;float dist=length(vW-cameraPosition),up=step(.5,N.y),h1=hs(vG.zw*.13),h2=hs(vG.zw*.29+7.),night=uLit;
vec3 wall=mix(vec3(.42,.39,.35),vec3(.60,.57,.52),h1),glass=mix(vec3(.035,.052,.066),vec3(.05,.055,.058),h2),emit=vec3(0.);float win=0.,shine=0.;
float bw=vK < .5?1.6:vK < 1.5?3.3:vK < 2.5?6.5:3.7,fh=vK < .5?3.9:3.3;bw=vG.x/max(1.,floor(vG.x/bw+.5));vec2 g=vU/vec2(bw,fh),id=floor(g),f=fract(g),w=fwidth(g);float far=smoothstep(.25,.75,max(w.x,w.y));
if (up < .5){
vec4 R=vK < .5?vec4(.05,.97,.06,.95):vK < 1.5?vec4(.20,.80,.30,.82):vK < 2.5?vec4(.0,1.,.34,.80):vec4(.14,.74,.26,.84);
win=band(f.x,R.x,R.y,w.x)*band(f.y,R.z,R.w,w.y);win=mix(win,(R.y-R.x)*(R.w-R.z),far);
if (vK > .5 && vK < 1.5)wall=mix(vec3(.50,.46,.40),vec3(.36,.37,.38),h1);else if (vK > 1.5 && vK < 2.5)wall=mix(vec3(.62,.61,.58),vec3(.46,.42,.37),h1);else if (vK > 2.5 && vK < 3.5)wall=mix(vec3(.40,.22,.15),vec3(.50,.33,.22),h1);else if (vK > 3.5 && vK < 4.5)wall=mix(vec3(.66,.64,.58),vec3(.52,.55,.54),h1);else if (vK > 4.5){wall=vec3(.34,.34,.33);win=0.;}else wall=mix(vec3(.22,.24,.26),vec3(.34,.35,.35),h1);
if (vK > 5.5)wall=vec3(.50,.48,.44);
if (vK > 2.5 && vK < 4.5){
float b=step(.5,fract(id.x*.5+h2))*(1.-far);wall*=1.-.45*b*band(f.y,.0,.16,w.y);wall +=.10*b*band(f.y,.16,.24,w.y);}
float hg=vK < 4.5?vU.y:9.;if (hg < 5. && vG.w > .0 && vT-vG.y < ${s.y+1}.0){win=max(win*.4,band(fract(vU.x/5.5),.08,.92,w.x*bw/5.5)*step(.6,hg)*step(hg,4.2));glass=vec3(.05);emit +=mix(vec3(1.,.62,.30),vec3(.75,.9,1.),step(.7,hs(vec2(floor(vU.x/5.5),h1*99.))))*.75*night*win;}

vec3 grain=textureLod(tNoise,vU*vec2(.047,.019)+h1,0.).rgb;
wall*=.73+.42*grain.g;
if (dist < 118.){
float joint=band(f.y,.02,.05,w.y)+band(f.x,.0,.014,w.x);
wall*=1.-.25*joint-.18*band(f.y,R.z-.08,R.z,w.y)*band(f.x,R.x,R.y,w.x);
N=normalize(N+vec3(grain.r-.5,grain.b-.5,grain.g-.5)*.14);
}
wall*=1.-.22*(1.-smoothstep(.0,3.,vG.y-vU.y))*step(vK,4.5);
float a=hs(id+floor(vG.zw)+ vN.xz*17.),dens=vK < .5?.34:vK < 2.5?.26:.52,row=hs(vec2(id.y,vG.z));dens*=.35+1.3*step(.45,row)*(vK < 2.5?1.:.5)+ (vK > 2.5?.45:0.);float on=step(a,dens*.62),avg=dens*.62;
vec3 tint=mix(vec3(1.,.58,.25),vK < 2.5?vec3(.72,.86,1.):vec3(1.,.78,.50),step(.45,hs(id*1.7+vG.z)));
tint*=mix(vec3(.32,.47,.66),vec3(1.3,1.,.72),h2)*(.52+.70*h1);
emit +=win*night*mix(tint*on*(.45+.75*hs(id+3.1)),vec3(1.,.70,.42)*avg*.62,far)*.92;shine=win*(vK < .5?.62:.42);
if (uStreet > .5 && dist < 185. && win > .01){

vec3 ray=reflect(V,vN);
float az=dot(ray.xz,vN.zx);
float block=floor((vU.x+az*31.)*.057);
float skyline=(vW.y-13.-55.*hs(vec2(block,h1)))*.024+ray.y;
float sky=smoothstep(-.07,.04,skyline+.06*(a-.5));
shine*=(.24+.79*sky)*(.56+.65*a);
glass*=mix(vec3(.42,.65,.80),vec3(1.4,1.1,.85),row);
glass +=vec3(.11,.09,.06)*step(.69,a)*step(.32,f.y);
N=normalize(mix(N,vN,.91)+ vec3(0.,.025*(a-.5),0.));
}
if (dist < 65. && win > .5){
vec2 q=(f-R.xz)/(R.yw-R.xz);
float fr=max(step(min(q.x,1.-q.x),.046),max(step(min(q.y,1.-q.y),.042),step(abs(q.x-.5),.015)));
float recess=smoothstep(.0,.14,min(1.-q.y,min(q.x,1.-q.x)));
wall=mix(wall,vec3(.075+.23*step(q.y,.05)),fr);
win*=1.-fr;emit*=(1.-fr)*recess;
shine*=(.48+.64*a)*recess;
glass*=(.4+.9*recess)*mix(.34,1.,step(a*.7,q.y));
}
}else{
wall=vK > 5.5?vec3(.40,.37,.33)*(.7+.5*textureLod(tNoise,vW.xz*.9,0.).g):mix(vec3(.23,.23,.225),vec3(.40,.37,.33),h1);wall*=.72+.5*textureLod(tNoise,vW.xz*.06,0.).b;
if (vK < 4.5){vec2 lp=vW.xz-vG.zw,hf=vG.xy*.5-abs(lp),c=lp/3.4,cf=abs(fract(c)- .5);float ed=min(hf.x,hf.y),q=hs(floor(c)+ h1*91.),nr=smoothstep(460.,200.,dist);vec3 U=q < .06?vec3(.10,.14,.17):vec3(.50,.50,.49)*(.55+.9*step(.5,fract(c.x*6.)));
wall=mix(wall,U,step(q,.15)*step(2.6,ed)*step(cf.x,.36)*step(cf.y,.27)*nr);wall*=mix(1.,mix(.52,1.,smoothstep(.4,1.7,ed)),nr);wall=mix(wall,vec3(.52,.50,.46),step(ed,.4)*nr);}}
float s=sunAt(vW+N*3.),nl=max(dot(N,uSunDir),0.),ao=mix(.42,1.,smoothstep(0.,52.,vW.y - ${s.y}.0));if (up > .5)ao=1.;
vec3 c=wall*(uSunCol*nl*s*.3183+(mix(uAmbGround,uAmbSky,N.y*.5+.5)+ skyLit(N))*ao);
if (up < .5){vec3 r=reflect(V,N);r.y=abs(r.y)+ .02;float fz=shine+(1.-shine)*pow(1.-max(dot(-V,N),0.),5.);vec3 sk=skyBase(normalize(r))*mix(.55,1.,ao)+ uSunCol*.05*nl*s;c=mix(c,glass*(.5+ao)+ sk*clamp(fz,0.,1.)*.8,win);}
c +=emit+vec3(1.,.56,.25)*night*.10*exp(-(vW.y - ${s.y}.0)/ 9.)*(1.-up);
if(uNight>.01){

float rowLight=hs(vec2(id.y,vG.z));
float edge=abs(vT-vW.y);
c+=uNight*vec3(1.,.53,.19)*(.17*win*(.2+.8*rowLight)+.085*(1.-up)*exp(-edge*.75));
if(up>.5 && vT>70.){
vec2 beacon=vW.xz-vG.zw;
c+=vec3(2.,.085,.018)*uNight*exp(-dot(beacon,beacon)*.44);
}
}
if (vT > 250.)c +=vec3(.75,.9,1.)*night*.5*smoothstep(222.,262.,vW.y);
gl_FragColor=vec4(mix(c,vF.rgb,vF.a),1.);}`,I=`varying vec3 vW;varying vec4 vF;${N}
void main(){vec2 q=vW.xz-vec2(${s.ox}.0,${s.oz}.0);vec2 B=vec2(${s.bx}.0,${s.bz}.0),id=floor(q/B+.5),d=q-id*B;float dist=length(vW-cameraPosition),w=fwidth(d.x)+ fwidth(d.y);
float rx=band(abs(d.x),-99.,5.6,w),rz=band(abs(d.y),-99.,5.6,w),road=max(rx,rz),walk=max(band(abs(d.x),-99.,9.,w),band(abs(d.y),-99.,9.,w));float n=textureLod(tNoise,vW.xz*.02,0.).g,n2=textureLod(tNoise,vW.xz*.11,0.).b;
vec2 bl=floor(q/B);float park=step(abs(vW.x+420.),146.)*step(abs(vW.z-2320.),106.),green=max(park*(1.-.8*walk),step(.84,hs(bl))*.7*(1.-walk));
vec3 c=mix(vec3(.23,.225,.215),vec3(.33,.32,.30),n);c=mix(c,vec3(.075,.11,.035)*(.6+n2),green);c=mix(c,vec3(.36,.35,.33),walk);c=mix(c,vec3(.070,.072,.076)*(.75+.5*n2),road);
bool ns=abs(d.x)< abs(d.y);vec2 L=(uStreet>.5?ns:abs(d.x)<5.6)?vec2(d.x,vW.z):vec2(d.y,vW.x);float cross2=rx*rz,one=road*(1.-cross2);
if (abs(d.x)< 5.6 && abs(d.y)< 5.6)one=0.;
float lw=fwidth(L.x),ln=band(abs(L.x),.0,.09,lw)*step(.5,fract(L.y/9.));c=mix(c,vec3(.60,.58,.50),ln*one*.8*smoothstep(260.,90.,dist));
float cw=one*step(8.2,abs(abs(d.x)< 5.6?d.y:d.x))*step(abs(abs(d.x)< 5.6?d.y:d.x),11.4)*step(.5,fract(L.x/1.1));c=mix(c,vec3(.62),cw*.75*smoothstep(300.,120.,dist));
vec3 pavement=vec3(0.,1.,0.);
if(uStreet>.5 && dist<210.){
float kerb=abs(L.x),k=1.-smoothstep(100.,210.,dist);
vec3 grit=textureLod(tNoise,vW.xz*.37,0.).rgb;
float wear=smoothstep(.22,.61,.48*n2+.52*grit.b);
float track=abs(abs(kerb-2.72)-.68);
float tire=1.-smoothstep(.08,.42,track);
c*=1.+k*(.46*(grit.g-.5)+.60*(n-.5)-.21*tire*one-.64*cw*(1.-wear));
c=mix(c,vec3(.81,.52,.16),k*one*band(kerb,.11,.23,lw)*wear);
c=mix(c,vec3(.68),k*one*band(kerb,5.10,5.24,lw)*wear);
vec2 slabs=abs(fract(vW.xz*.62)-.5);
float joint=smoothstep(.45,.50,max(slabs.x,slabs.y));
float verge=walk*(1.-road);
c*=1.-k*verge*(.22*joint+.42*smoothstep(7.,9.,kerb));
c*=1.-k*band(kerb,5.42,5.64,lw)*one*.52;
pavement=normalize(vec3(grit.r-.5,5.,grit.g-.5));
if(abs(vW.x-${A}.)<12. && vW.z>${j}. && vW.z<${M}. && abs(d.y)>12.){
vec2 tree=vec2(abs(vW.x-${A}.)-7.35,mod(vW.z-${j+2}.+7.5,15.)-7.5);
if(vW.x>${A}. || abs(vW.z-1897.)>5.)c*=1.-.54*exp(-dot(tree,tree)*.32);
}
}

float dir=L.x > 0.?1.:-1.,st=hs(id*3.7+dir),v=9.+5.*st,sp=34.,u=(L.y*dir-uTime*v)/ sp+st*9.,k=floor(u),a=hs(vec2(k,id.x*7.+id.y*13.+dir)),x=(fract(u)- .5)*sp,y=abs(L.x)- 2.7;float car=step(a,.55)*one,body=car*step(abs(x),2.2)*step(abs(y),.95);
if(uStreet>.5 && abs(vW.x-${A}.)<5.6 && vW.z>${j}. && vW.z<${M}.)car=body=0.;
c=mix(c,mix(vec3(.55,.54,.52),mix(vec3(.05,.055,.07),vec3(.42,.05,.04),step(.8,a*1.8)),step(.35,a*1.8)),body*smoothstep(420.,160.,dist));
float s=sunAt(vW+vec3(0.,.4,0.)),ao=mix(.62,1.,walk*.5+.5*road);c*=uSunCol*max(dot(pavement,uSunDir),0.)*s*.3183+(uAmbSky+skyLit(vec3(0.,1.,0.)))*ao*.72;
if (uLit > .01){float gl=exp(-((abs(x)- 2.4)*(abs(x)- 2.4)*.5+y*y*1.6)),bm=smoothstep(2.,5.,x)*exp(-max(x-2.,0.)*.11-y*y*.5);
vec3 e=car*(gl*mix(vec3(1.3,.10,.05),vec3(1.4,1.25,.95),step(0.,x))*1.5+bm*vec3(.55,.48,.34));vec2 lp=vec2(abs(L.x)- 6.6,(fract(L.y/30.)- .5)*30.);e +=vec3(1.,.58,.24)*(.55*exp(-dot(lp,lp)*.018)*max(walk,road)+ .035);float avenue=step(.67,hs(floor(vec2(ns?id.x:id.y,dir)*.5)));
e+=vec3(.52,.29,.12)*uNight*(.42*road+.78*cross2);
c +=e*uLit*mix(vec3(.45,.52,.79),vec3(1.45,1.1,.8),avenue);}
gl_FragColor=vec4(mix(c,vF.rgb,vF.a),1.);}`,L=class{group=new n;data=new Uint8Array(S*C);tex;uni;order=[];walls;beam;bu={uA:{value:0}};key=``;o=-1;next={data:new Uint8Array(S*C),tex:null,key:``};avenue;constructor(){let n=e=>{let t=new w(e,S,C,R);return t.minFilter=t.magFilter=a,t};this.tex=n(this.data),this.next.tex=n(this.next.data);let y=this.uni={...d,uStreet:{value:0},uLit:{value:0},tCast:{value:this.tex}};this.avenue=function(e){let n=[],i=[],a=[],R=[],d=new b,k=new t(.49,.5,1,10),o=new t(.5,.5,1,8).rotateZ(Math.PI*.5),u=new O(.5),w=new m,S=v(1301),C=0,y=0;function T(e,t,r,O,P,m,b,c=d,k=0){w.set(b);let l=c.attributes.position,o=n.length/3;for(let a=0;a<l.count;a++){let b=l.getY(a),d=c===u?1+.19*Math.sin(l.getX(a)*13+b*19+l.getZ(a)*9+r):1-k*(b+.5);n.push(e+l.getX(a)*O*d,t+b*P,r+l.getZ(a)*m*d),i.push(w.r,w.g,w.b),R.push(C,y)}if(c.index)for(let e of c.index.array)a.push(o+e);else for(let e=0;e<l.count;e++)a.push(o+e)}let E=s.y;for(let e of c()){if(e.k>4||Math.abs(e.x-A)>90||e.z<j||e.z>M)continue;let t=Math.sign(A-e.x),n=e.x+t*e.w*.5;if(Math.abs(n-A)>36)continue;let r=e.z-e.d*.29,i=e.y+e.h;if(e.k&&e.h<88)for(let i=5;i<e.h-2;i+=3.3){let a=e.y+i;T(n+t*.49,a,r,1.12,.22,4.3,0xb9afa0),T(n+t*.98,a+.54,r,.08,.84,4.15,4808810),T(n+t*.98,a+1,r,.12,.09,4.2,0xc5bdae),S()<.68&&(T(n+t*.22,a+.38,r+3,.5,.72,1.1,0xc6c2b7),T(n+t*.483,a+.38,r+3,.04,.52,.72,3488833))}if(e.y===E){let r=e.z+e.d*.24,i=n+t*.64;if(S()<.5){T(i,E+5.9,r,1.34,3.8,.29,0x9a3423);for(let e=0;e<3;e++)T(i,E+5+e*.92,r,.82-e*.14,.32,.32,0xffd799)}else T(i,E+6,r,1.38,1.56,.29,1207136),T(i,E+6,r,1.05,.32,.32,0xe1ede4),T(i,E+6,r,.32,1.05,.32,0xe1ede4)}let a=n-t*4;if(!(l(a,r)>i+.1||S()<.28)){T(a,i+.6,r,2.3,1.2,2.3,5459528),T(a,i+2.7,r,3,3,3,9601652,k);for(let e of[1.4,3.9])T(a,i+e,r,3.13,.16,3.13,3751232,k);T(a,i+4.23,r,3.15,.2,3.15,0xc3bcb0,k)}}for(let e of[-1,1]){let t=A+e*7.35;for(let n=j+17;n<M;n+=15){let r=(n-j)%s.bz;if(r<12||r>s.bz-12||e<0&&Math.abs(n-1901)<6)continue;let i=2.8+S()*1.6;T(t,E+1.7,n,.26,3.4,.25,5653554);for(let e=-1;e<=1;e++)T(t+e*.45,E+3.7+S(),n+e*.89,i,i*.94,i,[5792561,8026414,0xb47429][S()*3|0],u)}}for(let e of[-1,1])for(let t=0;t<9;t++){C=e,y=j+t*40+S()*14;let n=A+e*2.72,r=y,i=[0xd1cec6,0x9e3026,3426132,3158324,0xb28c50][S()*5|0];T(n,E+.04,r,2.13,.045,4.66,2236965);for(let t of[-1,1]){T(n,E+.33,r+t*1.38,1.88,.64,.64,1842720,o),T(n,E+.33,r+t*1.38,1.9,.32,.32,8751244,o);for(let i of[-1,1])T(n+i*.61,E+.73,r+t*2.17,.43,.18,.09,t===e?0xfff2cf:0xdc2718)}T(n,E+.65,r,1.84,.66,4.4,i,d,.055),T(n,E+1.24,r-e*.14,1.72,.57,3.28,2572370,d,.33),T(n,E+1.24,r-e*.25,1.76,.57,.115,1975596,d,.33),T(n,E+1.54,r-e*.14,1.22,.09,2.27,i)}let D=new x;return D.setIndex(a),D.setAttribute(`position`,new r(n,3)),D.setAttribute(`paint`,new r(i,3)),D.setAttribute(`drive`,new r(R,2)),new P(D,new z({uniforms:e,vertexShader:`attribute vec3 paint;attribute vec2 drive;varying vec3 colorA,vW;uniform float uTime;
void main(){
vW=position;colorA=paint;
if(drive.x!=0.)vW.z+=mod(drive.y-${j}.+uTime*drive.x*11.,${M-j}.)+${j}.-drive.y;
gl_Position=projectionMatrix*viewMatrix*vec4(vW,1.);
}`,fragmentShader:`varying vec3 colorA,vW;${N}
void main(){
vec3 n=normalize(cross(dFdx(vW),dFdy(vW))),v=normalize(vW-cameraPosition);
vec3 paintA=colorA;
if(colorA.g>colorA.b*3. && colorA.g>.11){
vec3 leaf=textureLod(tNoise,vW.xz*.36+vW.y*.22,0.).rgb;
n=normalize(n+(leaf-.5)*.94);
paintA*=(.53+.84*leaf.b)*smoothstep(9.,13.,vW.y);
}
float light=sunAt(vW+n*1.3)*max(0.,dot(n,uSunDir));
vec3 c=paintA*(uSunCol*light*.3183+mix(uAmbGround,uAmbSky,n.y*.5+.5)+skyLit(n));
if(colorA.b>colorA.r*1.4)c+=skyBase(reflect(v,n))*.18;
if(colorA.r>.65)c+=colorA*uLit*.74;
gl_FragColor=vec4(applyAtmos(c,vW-cameraPosition,cameraPosition),1.);
}`}))}(y),this.group.add(this.avenue);let T=new b(1,1,1);T.translate(0,.5,0);let E=[...T.index.array].filter((e,t)=>Math.floor(t/6)!==3),D=c();for(let t of[e=>e.x,e=>-e.x,e=>e.z,e=>-e.z]){let n=[...D].sort((e,n)=>t(e)-t(n)),r=new Float32Array(D.length*4),i=new Float32Array(D.length*4);n.forEach((e,t)=>{r.set([e.x,e.z,e.y,e.h],t*4),i.set([e.w,e.d,e.k+Math.min(e.r,.99),0],t*4)});let a=new e;a.setAttribute(`position`,T.attributes.position),a.setAttribute(`normal`,T.attributes.normal),a.setIndex(E),a.setAttribute(`iA`,new k(r,4)),a.setAttribute(`iB`,new k(i,4)),a.instanceCount=D.length,this.order.push(a)}this.walls=new P(this.order[0],new z({uniforms:y,vertexShader:g,fragmentShader:F})),this.walls.frustumCulled=!1;let h=s.x1-s.x0,p=s.z1-s.z0,L=new i(h,p,20,16);L.rotateX(-Math.PI/2),L.translate((s.x0+s.x1)/2,s.y,(s.z0+s.z1)/2);let f=new P(L,new z({uniforms:y,vertexShader:`varying vec3 vW;varying vec4 vF;${u}void main(){vW=position;vF=atmosOf(vW-cameraPosition,cameraPosition);gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,fragmentShader:I}));f.renderOrder=.5;let _=new t(34,9,760,28,1,!0);_.translate(o.x,o.top+378,o.z),this.beam=new P(_,new z({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{...d,...this.bu},vertexShader:`varying vec3 vW;varying float vH;void main(){vW=position;vH=uv.y;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,fragmentShader:`uniform float uA;varying vec3 vW;varying float vH;${u}void main(){vec3 n=normalize(vec3(vW.x - ${o.x}.0,0.,vW.z - ${o.z}.0)),d=normalize(cameraPosition-vW);float e=pow(abs(dot(n,normalize(vec3(d.x,0.,d.z)))),2.2),m=textureLod(tNoise,vec2(vW.x*.01+uTime*.01,vW.y*.004-uTime*.02),0.).g;float hy=clamp((cameraPosition.y - ${o.top}.0)/ 760.,0.,1.),q=length(cameraPosition.xz-vec2(${o.x}.0,${o.z}.0))/ mix(9.,34.,hy);gl_FragColor=vec4(vec3(.62,.80,1.)*uA*e*mix(.075,1.,smoothstep(.7,1.7,q))*(.25+.5*m)*(1.-.85*vH)*smoothstep(0.,.02,vH),1.);}`})),this.beam.frustumCulled=!1,this.beam.renderOrder=6,this.beam.visible=!1,this.group.add(this.walls,f,this.beam)}mood(e,t,n=!1){let r=d.uSunDir.value,i=r.x.toFixed(3)+r.z.toFixed(3);this.uni.uLit.value=e,this.bu.uA.value=t,this.beam.visible=t>0,n||(i!==this.key&&i===this.next.key&&this.swap(),i!==this.key&&(this.key=i,p(r,this.data),this.tex.needsUpdate=!0))}prime(e,t){let n=e.x.toFixed(3)+e.z.toFixed(3),r=this.next;n!==r.key&&n!==this.key&&(r.key=n,p(e,r.data),r.tex.needsUpdate=!0,t.initTexture(r.tex))}swap(){let e=this.next,t={data:this.data,tex:this.tex,key:this.key};e.key&&(this.data=e.data,this.tex=e.tex,this.key=e.key,this.next=t,this.uni.tCast.value=this.tex)}async warmOrders(e){let t=this.order.slice(1).map(e=>new P(e,this.walls.material));this.group.add(...t);try{await e()}finally{this.group.remove(...t)}}frame(e,t){this.avenue.visible=t,this.uni.uStreet.value=+t;let n=e.matrixWorld.elements,r=-n[8],i=-n[10],a=Math.abs(r)>Math.abs(i)?r>0?0:1:i>0?2:3;a!==this.o&&(this.o=a,this.walls.geometry=this.order[a])}};export{L as City};