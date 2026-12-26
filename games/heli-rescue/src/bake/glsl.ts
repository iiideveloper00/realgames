// 離線烘焙用的著色器（只在開發機跑，不進遊戲包）
export const HEAD = `#version 300 es
precision highp float; precision highp int;
uniform vec2 uRes; uniform vec2 uOff; uniform int uMode; out vec4 o;
uint uh(uvec3 v){v=v*1664525u+1013904223u;v.x+=v.y*v.z;v.y+=v.z*v.x;v.z+=v.x*v.y;v^=v>>16u;v.x+=v.y*v.z;v.y+=v.z*v.x;v.z+=v.x*v.y;return v.x;}
vec3 h33(ivec3 p){uvec3 v=uvec3(p+ivec3(100000));v=v*1664525u+1013904223u;v.x+=v.y*v.z;v.y+=v.z*v.x;v.z+=v.x*v.y;v^=v>>16u;v.x+=v.y*v.z;v.y+=v.z*v.x;v.z+=v.x*v.y;return vec3(v)*(1./4294967295.);}
float h13(ivec3 p){return h33(p).x;}
`
export const SKY = HEAD + `
uniform vec3 uSun; uniform vec3 uSunCol; uniform float uCov, uBase, uTop, uDens, uSeed; uniform float uGain;
float gn(vec3 x){ivec3 i=ivec3(floor(x));vec3 f=fract(x);vec3 u=f*f*f*(f*(f*6.-15.)+10.);float r=0.;
 for(int c=0;c<8;c++){ivec3 d=ivec3(c&1,(c>>1)&1,(c>>2)&1);vec3 g=h33(i+d)*2.-1.;vec3 w=mix(1.-u,u,vec3(d));r+=w.x*w.y*w.z*dot(g,f-vec3(d));}return r;}
float wo(vec3 x){ivec3 i=ivec3(floor(x));vec3 f=fract(x);float m=1.;for(int a=-1;a<=1;a++)for(int b=-1;b<=1;b++)for(int c=-1;c<=1;c++){vec3 d=vec3(a,b,c);vec3 r=d+h33(i+ivec3(a,b,c))-f;m=min(m,dot(r,r));}return 1.-sqrt(m);}
float fbm(vec3 p,int n){float a=.5,s=0.;for(int i=0;i<n;i++){s+=a*gn(p);p=p*2.03+17.1;a*=.5;}return s;}
float wf(vec3 p){return wo(p)*.625+wo(p*2.07)*.25+wo(p*4.13)*.125;}
float dens(vec3 p,bool fine){
  float h=(p.y-uBase)/(uTop-uBase); if(h<0.||h>1.)return 0.;
  vec3 q=p*.001+uSeed;
  float d;
  if(uMode==0||uMode>2){ // 積雲：大小不一的雲團，平底、花椰菜頂，領域扭曲去掉方塊感
    vec3 wq=q+vec3(fbm(q*.8+31.,3),0.,fbm(q*.8+57.,3))*1.1;
    float big=fbm(vec3(wq.x*.16,uSeed,wq.z*.16),3)*1.5; float cl=fbm(vec3(wq.x*.52,uSeed+7.,wq.z*.52),4)*1.55;
    float cov=smoothstep(.62-uCov,1.15-uCov,.42+cl+big*.75); if(cov<=0.)return 0.;
    float top=.12+.88*cov*(.55+.45*smoothstep(-.3,.4,fbm(vec3(wq.x*.9,3.,wq.z*.9),2)*2.));
    float prof=smoothstep(0.,.05,h)*(1.-smoothstep(top*.35,top,h));
    float b=wf(wq*vec3(1.3,1.5,1.3))*.62+fbm(wq*2.6,4)*.55+.22;
    d=b*prof*(.35+.65*cov)-.27; if(d<=-.16)return 0.;
    if(fine)d-=(1.-wf(wq*5.1+fbm(q*7.,2)))*.17+(.5-.5*fbm(q*23.,3))*.10;
    return clamp(d*2.6,0.,1.)*uDens;
  }
  // 風暴層雲：波浪狀起伏雲底 + 碎雲
  float und=fbm(vec3(q.x*.55,uSeed+3.,q.z*.9),5);
  float low=.30+und*1.0; float prof=smoothstep(low-.05,low+.22,h);
  float b=fbm(vec3(q.x,q.y*1.6,q.z)*1.2,4)*.9+wf(q*vec3(.8,1.2,.8))*.55;
  d=prof*(b+uCov-.42);
  float scud=(wf(vec3(q.x*1.6,q.y*2.4,q.z*1.6)+9.)+fbm(q*1.1+5.,3)*1.2-.80)*smoothstep(.02,.12,h)*(1.-smoothstep(.2,.42,h));
  d=max(d,scud*1.3);
  if(fine)d-=(1.-wf(q*5.2))*.13;
  return clamp(d*2.4,0.,1.)*uDens;
}
float hg(float c,float g){return (1.-g*g)/(12.566*pow(1.+g*g-2.*g*c,1.5));}
float sat1(float x){return clamp(x,0.,1.);}
vec3 clearSky(vec3 d){
  float y=max(d.y,0.);float c=max(dot(d,uSun),0.);
  if(uMode==0){vec3 z=vec3(.055,.17,.47),hz=vec3(.50,.68,.86);vec3 s=mix(hz,z,1.-exp(-y*4.2));s=mix(s,vec3(.80,.80,.78),exp(-y*16.)*.55);
    return s*1.05+uSunCol*(.028*pow(c,6.)+.10*pow(c,60.)+.35*pow(c,600.));}
  if(uMode==3){ // 夕陽：貼海平線一條金橘，往上過渡到冷藍
    float f=.5+.5*dot(normalize(vec3(d.x,0.,d.z)),normalize(vec3(uSun.x,0.,uSun.z)));
    vec3 lo=mix(vec3(.34,.27,.34),vec3(1.25,.60,.20),f*f),md=mix(vec3(.24,.27,.40),vec3(.72,.46,.34),f),hi=vec3(.075,.135,.29);
    vec3 s=mix(lo,md,1.-exp(-y*11.));s=mix(s,hi,1.-exp(-y*3.6));return s+uSunCol*(.022*pow(c,5.)+.07*pow(c,40.)+.30*pow(c,500.));}
  if(uMode==4){ // 月夜：深藍、月暈、銀河
    vec3 s=mix(vec3(.040,.058,.090),vec3(.0075,.0135,.032),1.-exp(-y*4.));float band=exp(-pow(dot(d,normalize(vec3(.55,.35,-.62)))*3.4,2.));s+=vec3(.012,.013,.018)*band*sat1(.4+fbm(d*7.+3.,5)*2.2);
    s+=uSunCol*(.05*pow(c,18.)+.20*pow(c,260.));float m=smoothstep(.99988,.99992,c);return mix(s,vec3(.95,.93,.86)*(.72+.35*fbm(d*420.,3)),m*.9);}
  if(uMode==1){vec3 s=mix(vec3(.62,.66,.66),vec3(.30,.36,.42),1.-exp(-y*7.));return s*(.75+.7*pow(c,3.));}
  vec3 s=mix(vec3(.052,.066,.088),vec3(.012,.019,.036),1.-exp(-y*5.));return s+uSunCol*(.05*pow(c,10.)+.16*pow(c,120.));}
void main(){
  vec2 px=gl_FragCoord.xy+uOff; float az=(px.x/uRes.x)*6.2831853; float v=px.y/uRes.y; float el=max(v*v*1.5707963,.0004);
  vec3 d=vec3(sin(az)*cos(el),sin(el),cos(az)*cos(el));
  vec3 bg=clearSky(d);
  float R=6.36e6; // 地球曲率讓遠雲自然沉到海平線
  vec3 ro=vec3(0.,60.,0.);
  float bq=R*d.y; float t0=sqrt(bq*bq+2.*R*uBase+uBase*uBase)-bq, t1=sqrt(bq*bq+2.*R*uTop+uTop*uTop)-bq;
  bool cu=uMode==0||uMode>2; float maxd=cu?75000.:42000.; t1=min(t1,maxd); vec3 col=vec3(0.);float T=1.;float avgT=0.,wT=0.;
  if(t0<maxd){
    int N=cu?170:150; float dt=(t1-t0)/float(N); dt=min(dt,900.); float t=t0+dt*h13(ivec3(px,7));
    float cs=dot(d,uSun);
    for(int i=0;i<N;i++){
      vec3 p=ro+d*t; float alt=length(vec3(p.x,p.y+R,p.z))-R; vec3 pp=vec3(p.x,alt,p.z);
      float de=dens(pp,true);
      if(de>.001){
        float od=0.;float st=55.;vec3 lp=pp;for(int j=0;j<7;j++){lp+=uSun*st;od+=dens(lp,j<3)*st;st*=1.55;}
        float h=clamp((alt-uBase)/(uTop-uBase),0.,1.);
        vec3 L=vec3(0.);float a=1.,b=1.,g=1.;
        for(int k=0;k<4;k++){L+=uSunCol*b*exp(-od*.045*a)*mix(hg(cs,.62*g),hg(cs,-.18*g),.4);a*=.42;b*=.62;g*=.6;}
        vec3 amb=uMode==0?mix(vec3(.34,.41,.50),vec3(.66,.78,.94),h)*.60:(uMode==3?mix(vec3(.17,.15,.20),vec3(.40,.38,.44),h)*.62:uMode==4?mix(vec3(.010,.014,.024),vec3(.030,.040,.062),h):uMode==1?mix(vec3(.085,.100,.112),vec3(.46,.50,.54),pow(h,1.4))*.85:mix(vec3(.0085,.0115,.0165),vec3(.040,.052,.074),pow(h,1.3)));
        // 風暴雲底：靠近海平線亮帶會照亮雲底
        if(uMode==1)amb+=vec3(.20,.21,.20)*pow(max(dot(normalize(vec3(d.x,0.,d.z)),normalize(vec3(uSun.x,0.,uSun.z))),0.),2.5)*exp(-h*3.);
        vec3 S=L*2.6+amb; float ex=exp(-de*.045*dt); vec3 I=S*(1.-ex);
        col+=T*I; avgT+=T*(1.-ex)*t; wT+=T*(1.-ex); T*=ex; if(T<.004)break;
      }
      t+=dt; if(t>t1)break;
    }
  }
  float dist=wT>0.?avgT/wT:0.; float hz=1.-exp(-pow(dist/(cu?30000.:(uMode==1?15000.:16000.)),1.35)); hz=max(hz,smoothstep(.55,1.,dist/maxd));
  vec3 haze=clearSky(normalize(vec3(d.x,max(d.y,.02),d.z)));
  if(uMode==1)haze=mix(haze,vec3(.36,.40,.42)*(.7+.55*max(dot(d,uSun),0.)),.75);
  if(uMode==2)haze=mix(haze,vec3(.024,.031,.043),.7);
  if(uMode==1||uMode==2)bg=mix(bg,haze,exp(-el*7.)*.0+1.-smoothstep(.03,.30,el));
  col=mix(col/max(1.-T,.001),haze,hz)*(1.-T)+T*bg;
  if(uMode==1){ // 遠方雨幡
    float rn=fbm(vec3(sin(az)*3.,cos(az)*3.,3.),4)+.5*fbm(vec3(sin(az)*22.,cos(az)*22.,el*3.),3); float veil=smoothstep(.0,.35,rn)*(1.-smoothstep(.0,.22,el));
    col=mix(col,haze*.62,veil*.55);
  }
  if(uMode==4){ // 星星：只從雲縫露出來
    vec3 q=d*230.;ivec3 ci=ivec3(floor(q));vec3 r=h33(ci);vec3 ctr=(vec3(ci)+.25+.5*h33(ci+ivec3(31)))/230.;float s=step(.976,r.x)*smoothstep(.0013,.0002,length(normalize(ctr)-d))*pow(r.y,3.)*1.6;col+=vec3(.85,.92,1.)*s*T*smoothstep(.02,.25,d.y);}
  vec3 e=pow(clamp(col/uGain,0.,1.),vec3(1./2.2)); e+=(h33(ivec3(px,3))-.5)/255.; o=vec4(e,1.);
}`
export const TEX = HEAD + `
int P=8;
int wrap(int a,int p){return ((a%p)+p)%p;}
float n2(vec2 x,int p,int s){ivec2 i=ivec2(floor(x));vec2 f=fract(x);vec2 u=f*f*f*(f*(f*6.-15.)+10.);float r=0.;for(int c=0;c<4;c++){ivec2 d=ivec2(c&1,c>>1);vec2 g=h33(ivec3(wrap(i.x+d.x,p),wrap(i.y+d.y,p),s)).xy*2.-1.;vec2 w=mix(1.-u,u,vec2(d));r+=w.x*w.y*dot(g,f-vec2(d));}return r*1.5;}
float fb(vec2 u,int p,int s,int n){float a=.5,r=0.;for(int i=0;i<n;i++){r+=a*n2(u*float(p),p,s+i);p*=2;a*=.5;}return r;}
vec3 wo2(vec2 x,int p,int s){ivec2 i=ivec2(floor(x));vec2 f=fract(x);float a=9.,b=9.;float id=0.;for(int j=-1;j<=1;j++)for(int k=-1;k<=1;k++){ivec2 c=i+ivec2(j,k);vec3 h=h33(ivec3(wrap(c.x,p),wrap(c.y,p),s));vec2 r=vec2(j,k)+h.xy-f;float d=dot(r,r);if(d<a){b=a;a=d;id=h.z;}else if(d<b)b=d;}return vec3(sqrt(a),sqrt(b),id);}
float sat(float x){return clamp(x,0.,1.);}
float ridge(vec2 u,int p,int s,int n){float a=.5,r=0.;for(int i=0;i<n;i++){r+=a*(1.-abs(n2(u*float(p),p,s+i))*2.2);p*=2;a*=.5;}return r;}
uniform int uTex; uniform int uOut; // uOut 0 色 1 法線 2 ORM
struct M{vec3 c;float h;float r;float m;float ao;};
M hull(vec2 u){M q;vec2 w=u+.01*vec2(fb(u,6,1,3),fb(u,6,5,3));
  float v=fb(u,4,10,5);float rustM=fb(u*1.,5,20,6)*.9+.55*fb(vec2(u.x*1.,u.y*.0+.3),40,30,3);
  float streak=sat(fb(vec2(u.x,u.y*.125),64,40,3)*1.8)*smoothstep(.0,.6,fb(u,3,44,3)+.35);
  vec2 g=vec2(u.x*3.,u.y*4.);float sx=min(abs(fract(g.x)-.5),1.)*0.+abs(fract(g.x+.5*floor(mod(g.y,2.)))-.5);float sy=abs(fract(g.y)-.5);
  float seam=max(smoothstep(.014,.0,.5-sx),smoothstep(.018,.0,.5-sy));
  float dent=fb(u,7,60,2); float r=smoothstep(.27,.52,rustM+.22*seam+.25*streak); float chip=smoothstep(.30,.36,fb(u,22,70,4)+.35*r);
  vec3 paint=vec3(.70,.71,.71)*(1.+.16*v)-vec3(.05)*streak; vec3 rust=mix(vec3(.26,.105,.045),vec3(.46,.21,.085),sat(fb(u,24,80,4)+.5));
  float k=sat(r*.85+chip*.5*r); q.c=mix(paint,rust,k); q.c=mix(q.c,vec3(.50,.32,.20),streak*.35*smoothstep(.0,.4,rustM)); q.c*=1.-.25*seam;
  q.h=.5+.35*dent+.35*seam+.10*k*fb(u,48,90,3)-.10*chip; q.r=mix(.42+.12*v,.88,k); q.m=0.;q.ao=1.-.3*seam; return q;}
M deck(vec2 u){M q;float g=fb(u,96,1,3);float v=fb(u,4,10,5);float wear=smoothstep(.12,.42,fb(u,6,20,5)+.35*fb(u,30,25,3));float ru=smoothstep(.30,.5,fb(u,5,33,5));float wet=smoothstep(.02,.25,fb(u,3,50,4));
  q.c=vec3(.42,.44,.43)*(1.+.3*v+.35*g);q.c=mix(q.c,vec3(.52,.50,.46),wear*.18);q.c=mix(q.c,vec3(.30,.18,.11),ru*.22);q.c*=1.-.10*wet;
  float scr=smoothstep(.47,.5,ridge(vec2(u.x*1.,u.y),9,60,2)*.66)*.2;q.c+=scr*.15;
  q.h=.5+.5*g*(1.-.5*wear)-.1*wear;q.r=mix(.82,.28,wet);q.m=0.;q.ao=1.;return q;}
M rock(vec2 u){M q;vec2 w=u+.07*vec2(fb(u,3,1,5),fb(u,3,7,5));
  // 風化的火山岩：斜向節理、碎裂稜面、少量裂縫，不要看得出一格一格
  float r1=ridge(w,3,11,6),r2=ridge(w.yx+.03*fb(u,9,3,3),7,31,5);float lay=fb(vec2(w.x+w.y*2.,w.y*3.-w.x),5,61,5);
  float f=fb(u,8,20,6),fine=fb(u,40,24,4);float cr=1.-smoothstep(.0,.045,abs(fb(w,4,71,5)))*1.;cr*=smoothstep(-.05,.25,fb(u,4,75,3));float c2=1.-smoothstep(.0,.03,abs(fb(w,9,81,4)));c2*=smoothstep(.0,.3,fb(u,6,85,3));
  q.h=.35*r1+.22*r2+.45*lay+.30*f+.13*fine-.22*cr-.10*c2;
  float tone=sat(.42+lay*1.1+f*.9+(r1-.6)*.5);vec3 base=mix(vec3(.085,.084,.086),vec3(.225,.212,.192),tone);
  float li=smoothstep(.26,.44,fb(u,14,40,5)+.22*fb(u,3,30,4));base=mix(base,vec3(.40,.40,.33),li*.35);float br=smoothstep(.08,.5,fb(u,5,50,4));base=mix(base,vec3(.20,.145,.095),br*.45);
  float cav=sat(1.-cr*.55-c2*.35);q.c=base*cav*(.85+.5*sat(r2-.35));q.r=.66+.25*f+.1*li;q.m=0.;q.ao=sat(.55+.5*r1)*(.6+.4*cav);return q;}
M grass(vec2 u){M q;float f=fb(u,5,1,6);float tuft=0.;for(int i=0;i<3;i++){vec3 a=wo2((u+.02*vec2(fb(u,20,60+i,2),fb(u,20,66+i,2)))*float(24<<i),24<<i,10+i);tuft+=(1.-a.x)*pow(.6,float(i));}tuft/=1.96;float bl=fb(u*vec2(1.,1.),110,30,3);
  vec3 c=mix(vec3(.115,.125,.050),vec3(.25,.235,.105),sat(.45+f*1.5+bl*.5));c=mix(c,vec3(.31,.27,.15),smoothstep(.1,.45,fb(u,7,40,4)));c*=.45+.85*tuft;
  float so=smoothstep(.22,.36,fb(u,6,50,5));c=mix(c,vec3(.23,.19,.145)*(.8+.6*bl),so*.8);q.c=c;q.h=.2+.7*tuft*(1.-so)+.25*bl;q.r=.93;q.m=0.;q.ao=.55+.45*tuft;return q;}
M conc(vec2 u){M q;float f=fb(u,5,1,6),g=fb(u,80,9,3);float st=smoothstep(.05,.4,fb(u,4,20,5));vec2 s=abs(fract(u*2.)-.5);float se=smoothstep(.49,.497,max(s.x,s.y));float cr=smoothstep(.06,.0,abs(fb(u,5,31,5)))*smoothstep(.0,.3,fb(u,3,35,2));
  q.c=vec3(.40,.39,.37)*(1.+.25*f+.25*g);q.c*=1.-.25*st;q.c*=1.-.45*se-.35*cr;q.h=.6+.2*g-.5*se-.3*cr;q.r=mix(.85,.5,st);q.m=0.;q.ao=1.-.4*se;return q;}
M cont(vec2 u){M q;float x=fract(u.x*16.);float c=smoothstep(.08,.26,x)-smoothstep(.55,.73,x);float f=fb(u,5,1,5);float ed=max(smoothstep(.485,.495,abs(u.x-.5)),smoothstep(.465,.475,abs(u.y-.5)));c=mix(c,1.,ed);
  float ru=smoothstep(.22,.5,fb(u,7,20,5)+.25*sat(fb(vec2(u.x,u.y*.1),60,30,3)))+.0;ru=sat(ru);q.c=mix(vec3(.80)*(1.+.2*f),vec3(.33,.16,.08),ru*.8);q.c*=.72+.28*c;q.h=c;q.r=mix(.5,.9,ru);q.m=0.;q.ao=.7+.3*c;return q;}
M cloth(vec2 u){M q;float a=ridge(u+.03*fb(u,6,3,3),5,1,4);float w=sin(u.x*6.2832*90.)*sin(u.y*6.2832*90.);q.c=vec3(.8)*(.75+.4*a);q.h=a*.9+.05*w;q.r=.8;q.m=0.;q.ao=1.;return q;}
M get(vec2 u){if(uTex==1)return hull(u);if(uTex==2)return deck(u);if(uTex==3)return rock(u);if(uTex==4)return grass(u);if(uTex==5)return conc(u);if(uTex==6)return cont(u);return cloth(u);}
uniform float uBump;
void main(){vec2 u=(gl_FragCoord.xy+uOff)/uRes;
  if(uTex==0){ // 泡沫：多尺度蜂巢邊緣，拉扯變形
    vec2 w=u+.045*vec2(fb(u,4,1,5),fb(u,4,9,5));float s=0.,a=1.,t=0.;int p=5;
    for(int i=0;i<5;i++){vec3 c=wo2(w*float(p),p,20+i);float e=1.-smoothstep(.0,.34-.03*float(i),c.y-c.x);s=max(s,e*a*(.55+.6*sat(.5+fb(u,p,70+i,3)*1.6)));p*=2;a*=.86;w+=.008*vec2(fb(u,p,30+i,2),fb(u,p,40+i,2));}
    float big=sat(.55+fb(u,3,50,5)*1.5);float bub=1.-smoothstep(.10,.42,wo2(u*70.,70,60).x);
    float f=s*(.35+.75*big)+.18*bub*big;o=vec4(vec3(sat(f)),1.);return;}
  if(uTex==8){float r=length(u-.5)*2.;float n=fb(u,4,3,5);float a=smoothstep(1.,.05,r+n*.7)*sat(.75+n*1.3);o=vec4(vec3(sat(a)),1.);return;}
  M m=get(u);
  if(uOut==0)o=vec4(pow(clamp(m.c,0.,1.),vec3(1./2.2)),1.);
  else if(uOut==2)o=vec4(m.ao,m.r,m.m,1.);
  else{float e=1./uRes.x;float hx=get(u+vec2(e,0.)).h-get(u-vec2(e,0.)).h,hy=get(u+vec2(0.,e)).h-get(u-vec2(0.,e)).h;vec3 n=normalize(vec3(-hx*uBump,-hy*uBump,1.));o=vec4(n*.5+.5,1.);}
}`
