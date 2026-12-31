import{A as e,C as t,D as n,E as r,O as i,S as a,T as o,_ as s,a as c,b,c as E,d,f,g,h as m,i as h,k,l,m as T,n as O,o as _,p,r as S,s as C,u,v,w,x,y}from"./index-BSaeZhdk.js";var D=1728,A=112,j=.863,M=Array.from({length:D},(t,n)=>S(k(n%48,Math.floor(n/48)),e(Math.floor(n/48)))),N=`
  uniform float clock,heat,breeze;
  uniform vec4 wind,cooled[2];
  uniform float passes;
  uniform vec3 player;
  attribute vec4 cell;
  attribute vec2 at;
  varying vec3 local;
  flat varying vec4 state;
  varying vec3 world;
  float draft(vec2 p,vec4 flow){
    vec2 d=flow.zw-flow.xy;
    float k=clamp(dot(p-flow.xy,d)/max(dot(d,d),.001),0.,1.);
    return 1.-smoothstep(.52,2.3,length(p-flow.xy-d*k));
  }
  float temperature(vec2 p){
    if(heat<=0.)return 0.;
    float cool=breeze>0.?draft(p,wind)*smoothstep(0.,.65,breeze):0.;
    if(passes>.5)cool=max(cool,draft(p,cooled[0]));
    if(passes>1.5)cool=max(cool,draft(p,cooled[1]));
    return heat*(1.-cool);
  }
`,P=`${N}
invariant gl_Position;
varying vec3 lightingAt;
varying vec2 photoUV;
flat varying vec2 rotation;
void main(){
  float k=cell.x,h=temperature(at),seed=sin(dot(at,vec2(77.1,63.7)));
  float growth=smoothstep(0.,.5,clock-cell.w);
  float cap=step(2.5,k)*(1.-step(3.5,k))+step(6.5,k);
  float z=position.z;
  float level=-.394+.072*seed;
  if(k==2.)level=-.363+.289*cell.y+.008*sin(clock*2.7+seed*15.+position.x*8.);
  if(k==4.)level=-.118+.04*seed;
  if(cell.y<0.)level=-.305;
  if(cap>.5)level=.006;
  float crown=cap*(k==7.?.055:.039)*(.95+.28*seed);
  float surface=level+crown*(z<5.5?0.:z<6.5?.71:1.);
  if(k==2.)surface+=z<5.5?.032:z<6.5?.003:0.;
  // 相鄰格共用世界座標的邊角偏移，內圈再各自改變壁厚與扭角。
  vec2 corner=at+position.xy;
  vec2 warp=.012*vec2(sin(dot(corner,vec2(7.8,5.9))),sin(dot(corner,vec2(-4.7,9.1))));
  float roll=.009*sin(dot(corner,vec2(12.3,-8.2)));
  float height=z<.5?-.53:z<2.5?.021:z<3.5?.006:surface;
  height+=roll*smoothstep(.5,2.,z)*(1.-smoothstep(4.,6.,z))+.009*seed;
  vec2 p=position.xy+warp+smoothstep(1.,4.,z)*(.019*seed*position.xy+.026*seed*vec2(-position.y,position.x));
  float hot=h*smoothstep(-.38,.01,height);
  p.y-=hot*(.048+.027*seed)*smoothstep(-.15,.29,-position.y);
  p.x+=.011*hot*sin(7.*clock+at.y*4.);
  world=vec3(at+p*mix(.12,1.,growth),mix(-.54,height,growth));
  local=vec3(position.xy,z);state=vec4(k,cell.y<0.?-1.:cell.z,h,seed);
  vec2 delta=world.xy-player.xy,gate=(world.xy-vec2(-1.4,-11.))*vec2(.18,.093);
  lightingAt.xy=exp(-vec2(dot(delta,delta)*.046,dot(gate,gate)));
  lightingAt.z=.41*cos(world.x*.79+world.y*.33)+seed*.29;
  #ifndef CUP_WALL
    float slot=k==3.?0.:k==7.?1.:k==4.?2.:k==6.?3.:k==2.?4.:5.;
    float turn=k==2.?0.:floor(fract(seed*37.7)*6.)*1.0471976;
    if(k==6.)turn+=.055*sin(clock*2.6+seed*31.);
    rotation=vec2(cos(turn),sin(turn));
    vec2 q=mat2(rotation,vec2(-rotation.y,rotation.x))*position.xy;
    if(k!=2.&&fract(seed*91.3)>.5)q.x=-q.x;
    photoUV=(q*1.3968+.5+vec2(mod(slot,3.),1.-floor(slot/3.)))/vec2(3.,2.);
  #endif
  gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,F=`
uniform vec3 player;
float pool(vec2 p){
  vec2 d=p-player.xy;
  return exp(-dot(d,d)*.046);
}
float opening(vec2 p){
  vec2 d=(p-vec2(-1.4,-11.))*vec2(.18,.093);
  return exp(-dot(d,d));
}
`,I=`
${u}
uniform sampler2D wax,waxNormal,cells,cellNormal;
varying vec3 local,world;
flat varying vec4 state;
varying vec3 lightingAt;
varying vec2 photoUV;
flat varying vec2 rotation;
void main(){
  float k=state.x,tint=state.y,heat=state.z,seed=state.w;
  vec2 p=local.xy;
  vec2 uv=world.xy*.58+vec2(world.z*.17,world.z*.26);
  vec3 relief=texture2D(waxNormal,uv).rgb;
  vec2 bump=relief.xy*2.-1.;
  // MSAA 的像素中心可能在三角形外，不能用插值高度猜它屬於哪一面。
  #ifdef CUP_WALL
    const bool wallPixel=true;
  #else
    const bool wallPixel=false;
  #endif
  vec2 grainUV=world.xy*2.3+seed*.46;
  vec2 dx=dFdx(uv),dy=dFdy(uv),gx=dFdx(grainUV),gy=dFdy(grainUV);
  vec3 tex=vec3(0.);
  if(wallPixel || k==3. || k==7.)tex=textureGrad(wax,uv,dx,dy).rgb;
  float grain=0.;
  if(wallPixel || heat>0. || k==2.)grain=textureGrad(wax,grainUV,gx,gy).g;
  float light=lightingAt.x,hole=lightingAt.y;
  float along=(world.x+.21*world.y-.91)*.58;
  float shaft=exp(-along*along);
  hole+=.41*shaft*(.77+.23*cos(world.x*7.+world.y*1.47))*smoothstep(-3.,11.,-world.y+6.);
  float pass=.12+.71*light+.58*hole;
  vec3 eye=normalize(cameraPosition-world);
  vec3 sun=normalize(vec3(-.4,.8,.5)),halfDir=normalize(eye+sun);
  float old=smoothstep(-.25,.74,.49*sin(world.y*.47+tex.r)+lightingAt.z);
  vec3 c;
  #ifdef CUP_WALL
    float rim=(1.-smoothstep(.08,1.54,abs(local.z-2.15)))*smoothstep(-.15,.008,world.z);
    float depth=smoothstep(2.86,5.,local.z);
    float waxLight=clamp(.97+1.08*(tex.g-.57)+.92*(grain-.57),.59,1.32);
    float mottling=.83+.16*sin(world.x*1.7+world.y*.82+tex.g)+.16*seed;
    vec3 n=normalize(cross(dFdx(world),dFdy(world)));
    n=normalize(n+vec3(bump,0.)*1.72);
    float facing=max(dot(n,sun),0.);
    float spec=pow(max(0.,dot(n,halfDir)),mix(84.,19.,relief.b));
    float scatter=rim*(.35+.65*max(0.,-n.y))*(.17+.86*light+1.25*hole);
    c=mix(vec3(.3,.088,.013),vec3(.82,.33,.066),rim)
      *(.3+1.03*facing)*pass*(1.-.62*depth);
    c+=vec3(.95,.36,.055)*(scatter+.1*light*(1.-.5*depth))+vec3(1.8,1.24,.62)*spec*pass*(1.-depth);
    c+=reflectedSky(reflect(-eye,n),.63)*(.065+.14*rim)*pass;
    c*=waxLight*mottling*mix(vec3(1.04,1.12,1.22),vec3(.68,.45,.28),old);
    float thin=rim*pow(1.-abs(dot(n,eye)),2.);
    c+=vec3(1.56,.79,.24)*thin*(hole+.26*light)*(1.-.62*old);
  #else
    // 每種內容一格實拍感貼圖。蜜面保持水平，其餘以六十度錯開，避免整片重複。
    float edge=smoothstep(.155,.31,length(p));
    vec3 photo=texture2D(cells,photoUV).rgb;
    vec3 grainMap=texture2D(cellNormal,photoUV).rgb;
    vec2 reliefXY=mat2(rotation.x,-rotation.y,rotation.y,rotation.x)*(grainMap.xy*2.-1.);
    // 反光沿六邊形的接觸線收進弧面，保留貼圖和微法線的清晰度。
    float inset=${i*j*.5}-max(abs(p.x),dot(abs(p),vec2(.5,.8660254)));
    float sheen=smoothstep(.0,.047,inset);
    photo*=photo*(photo*.31+.69);
    float lum=dot(photo,vec3(.3,.6,.1));
    vec3 dome=normalize(vec3(p*(k==7.?1.6:k==3.?1.1:.3)+bump*.33+reliefXY*.87,1.));
    float diffuse=.52+.62*max(dot(dome,sun),0.);
    float open=k==1.||k==5.?1.:k==6.?.45:0.;
    vec3 hue=k==3.?mix(vec3(1.),vec3(1.05,.72,.4),tint*.8):k==4.?mix(vec3(.72,.95,.8),vec3(.8,.62,.5),fract(seed*14.3+tint)):vec3(1.);
    c=photo*hue*diffuse*(.1+1.02*light+.42*hole)*(1.-.4*open)*(1.-.34*edge);
    if(k==3. || k==7.){
      c*=mix(vec3(1.06,1.04,.98),vec3(.67,.45,.32),old);
      c+=photo*vec3(.72,.39,.15)*(.35*light+.62*hole);
      c+=vec3(.77,.56,.37)*pow(max(0.,dot(dome,halfDir)),mix(72.,16.,grainMap.b))*pass*sheen;
    }
    if(k==2.){
      vec3 liquid=normalize(vec3(-p*(.13+edge*1.72)+bump*.12,1.));
      vec3 refl=reflect(-eye,liquid);
      float sky=pow(max(0.,dot(refl,normalize(vec3(-.35,.54,1.)))),94.);
      float windowLight=pow(max(0.,dot(refl,normalize(vec3(-.21,-.61,1.)))),49.);
      c*=1.35;
      c+=reflectedSky(refl,.065)*(.29+.49*edge)*(.4+pass)*sheen;
      c+=vec3(2.1,1.63,.94)*(sky*(.14+.55*light)+windowLight*(.17+.92*hole))*sheen;
      c+=vec3(.69,.28,.043)*edge*(.56+grain*.44)*pass;
    }
    if(k==6.)c+=vec3(.6,.55,.48)*smoothstep(.42,.8,lum)*pow(max(0.,dot(dome,halfDir)),20.)*light;
    if(k==5.&&tint>=0.)c*=1.-.6*(1.-smoothstep(.025,.082,length(p-vec2(.023,-.022))));
    if(k==5.&&tint<0.){
      float d=length((p-vec2(0.,.024))*vec2(1.,.48))/.024;
      c=mix(c,vec3(.85,.75,.574)*(.25+.66*sqrt(max(0.,1.-d*d)))*(.21+.72*light),1.-smoothstep(.91,1.04,d));
    }
  #endif
  // 熱從杯壁下緣透出來，只在空房底部保留一點餘暉，蜜、蛹和花粉保持原色。
  if(heat>0.){
    #ifdef CUP_WALL
      float lower=smoothstep(-.08,.28,-p.y),upper=smoothstep(.03,.28,p.y);
      float deep=depth*(.32+.68*smoothstep(.01,.36,-world.z));
      float red=.59*deep+.68*lower*(.39+.61*rim);
    #else
      float red=(k==1.?.32:.037)*edge;
    #endif
    float warmth=heat*(.82+.13*seed+.12*grain);
    c*=1.-vec3(.04,.55,.49)*min(1.,red*warmth);
    c+=vec3(.41,.047,.006)*warmth*red;
    #ifdef CUP_WALL
      c+=vec3(1.18,.78,.39)*upper*rim*warmth*(.105+1.32*spec)*pass;
    #endif
  }
  // 透光已由蠟壁散射表現，杯緣要遮住後方間距不同的巢脾。
  gl_FragColor=vec4(c,1.);
${_}`,L=class{ids=new Int16Array(D).fill(-1);reverse=new Int16Array(D);ranges=Array.from({length:D},(e,t)=>({start:t*6,count:6}));buffer=new v(new Float32Array(D*6),6).setUsage(p);n=0;g;constructor(e){this.g=e,e.instanceCount=0,e.setAttribute(`at`,new y(this.buffer,2,0)),e.setAttribute(`cell`,new y(this.buffer,4,2))}write(e,t,n,r,i=!1){let a=this.ids[e],o=this.buffer.array;if(r){a<0&&(a=this.n++,this.ids[e]=a,this.reverse[a]=e);let r=a*6;o[r]=M[e].x,o[r+1]=M[e].y,o[r+2]=t.kind[e],o[r+3]=i?-1:t.fill[e],o[r+4]=t.tint[e],o[r+5]=n}else{if(a<0||(this.ids[e]=-1,this.n--,a===this.n))return;let t=this.reverse[this.n];this.reverse[a]=t,this.ids[t]=a,o.copyWithin(a*6,this.n*6,this.n*6+6)}this.ranges[a].start=a*6,this.ranges[a].count=6,this.buffer.updateRanges.push(this.ranges[a]),this.buffer.needsUpdate=!0}},R=class{tex=h(`wax`);normal=h(`wax_n`);photo=h(`cells`);cellNormal=h(`cells_n`);larvaSlots;cupSlots;floor;broodSlots;previous;version=-1;lastTime=-1;kind=new Uint8Array(D);fill=new Float32Array(D);tint=new Float32Array(D);birth=new Float32Array(D);constructor(e,t){let{wall:n,floor:r}=function(){let e=new s,t=[],n=[],r=i/Math.sqrt(3),a=[[1,0],[.969,2],[.917,3],[j,5],[.534,6]];for(let[e,[i,o]]of a.entries())for(let a=0;a<6;a++){let s=E*(a+.5)/6,c=e*6+a,b=e*6+(a+1)%6;t.push(Math.cos(s)*r*i,Math.sin(s)*r*i,o),e&&n.push(c-6,b-6,c,b-6,b,c)}t.push(0,0,7);for(let e=0;e<6;e++)n.push(24+e,24+(e+1)%6,30);let o=new s;return e.setAttribute(`position`,new m(t,3)),o.setAttribute(`position`,e.attributes.position),e.setIndex(n.slice(36,108).concat(n.slice(0,36))),o.setIndex(n.slice(108)),{wall:e,floor:o}}(),a={uniforms:{...t,wax:this.tex.map,waxNormal:this.normal.map,cells:this.photo.map,cellNormal:this.cellNormal.map},vertexShader:P,fragmentShader:I,side:0},o=c(n,new w({...a,defines:{CUP_WALL:1}})),b=c(r,new w(a));o.renderOrder=1,b.renderOrder=2,o.material.addEventListener(`dispose`,()=>{this.tex.tex.dispose(),this.normal.tex.dispose(),this.photo.tex.dispose(),this.cellNormal.tex.dispose()});let d=function(e){let t=new s,n=[],r=[];for(let e=0;e<=10;e++)for(let t=0;t<5;t++){let i=t*E/5,a=e*5+t,o=e*5+(t+1)%5;n.push(Math.cos(i),Math.sin(i),e/10),e&&r.push(a-5,o-5,a,o-5,o,a)}return t.setIndex(r),t.setAttribute(`position`,new m(n,3)),c(t,new w({uniforms:e,side:2,vertexShader:`${N}
    void main(){
      float t=position.z,w=sin(t*3.14159);
      vec3 q=vec3(position.xy*.024*sqrt(max(0.,w))+vec2(0.,t*.052),-.407+.184*t);
      world=vec3(at,0.)+q;
      world.z=mix(-.54,world.z,smoothstep(0.,.5,clock-cell.w));
      local=vec3(position.xy,(t-.5)*.71);
      gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
    }`,fragmentShader:`varying vec3 local,world;
    ${F}
    void main(){
      float light=pool(world.xy);
      vec3 n=normalize(local+vec3(.001,0.,.02));
      vec3 l=normalize(vec3(-.4,.8,.5));
      float wet=max(0.,dot(n,normalize(l+normalize(cameraPosition-world))));
      float ao=smoothstep(-.414,-.273,world.z);
      vec3 c=vec3(.86,.767,.608)*(.26+.37*ao+.45*max(0.,dot(l,n)));
      c+=vec3(.82,.76,.69)*pow(wet,38.);
      gl_FragColor=vec4(c*(.145+.79*light+.1*opening(world.xy)),1.);
    ${_}`}))}(t),f=function(e){let t=new s,n=[],r=[];for(let e=0;e<=18;e++)for(let t=0;t<6;t++){let i=t*E/6,a=e*6+t,o=e*6+(t+1)%6;n.push(Math.cos(i),Math.sin(i),e/18),e&&r.push(a-6,o-6,a,a,o-6,o)}return t.setIndex(r),t.setAttribute(`position`,new m(n,3)),c(t,new w({uniforms:e,side:2,vertexShader:`${N}
      void main(){
        float t=position.z,phase=dot(at,vec2(32.81,21.7));
        float angle=phase+5.21*t+.1*t*sin(clock*2.1+phase);
        vec2 dir=vec2(cos(angle),sin(angle));
        float r=(.079-.007*cos(56.5487*t))*pow(max(0.,sin(t*3.14159)),.35);
        world=vec3(at+dir*(.145+r*position.x),-.345+r*position.y+.025*t);
        local=vec3(dir*position.x,position.y);
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
      }`,fragmentShader:`varying vec3 local,world;
      ${F}
      void main(){
        vec3 n=normalize(local),l=normalize(vec3(-.4,.8,.5)),v=normalize(cameraPosition-world);
        vec3 milk=vec3(.93,.76,.49)*(.39+.61*max(0.,dot(n,l)));
        milk+=vec3(1.,.93,.84)*pow(max(0.,dot(n,normalize(v+l))),41.);
        gl_FragColor=vec4(milk*(.14+.77*pool(world.xy)+.5*opening(world.xy)),1.);
      ${_}`}))}(t);e.add(o,d,f,b),this.larvaSlots=new L(f.geometry),this.cupSlots=new L(o.geometry),this.broodSlots=new L(d.geometry),this.floor=r;for(let e of[`at`,`cell`])r.setAttribute(e,n.attributes[e])}update(e,t){let r=this.previous!==e||t<this.lastTime;if(this.lastTime=t,!r&&this.version===e.version)return!1;let i=r;for(let a=0;a<D;a++){let o=e.kind[a];if(!r&&this.kind[a]===o&&this.fill[a]===e.fill[a]&&this.tint[a]===e.tint[a])continue;(r||!this.kind[a])&&(this.birth[a]=r?t-1:t+a%11*.013),this.kind[a]===0!=(o===0)&&(i=!0);let s=this.broodSlots,c=s.ids[a],b=o===n.Egg;if(s.write(a,e,this.birth[a],b),this.larvaSlots.write(a,e,this.birth[a],o===n.Larva),!b&&c>=0&&c<A&&s.n>=A){let t=s.reverse[c];this.cupSlots.write(t,e,this.birth[t],!0)}this.cupSlots.write(a,e,this.birth[a],!!o,s.ids[a]>=A),this.kind[a]=o,this.fill[a]=e.fill[a],this.tint[a]=e.tint[a]}return this.previous=e,this.version=e.version,this.floor.instanceCount=this.cupSlots.g.instanceCount=this.cupSlots.n,this.larvaSlots.g.instanceCount=Math.min(48,this.larvaSlots.n),this.broodSlots.g.instanceCount=Math.min(A,this.broodSlots.n),i}},z=(e,n)=>{let i=new t,E=new g,m={...l,clock:{value:0},heat:{value:0},player:{value:S()},wind:{value:new r},cooled:{value:[new r,new r]},passes:{value:0},breeze:{value:0},dance:{value:new o},stage:{value:0}};i.background=new f(1444100),i.add(E),i.userData.hivePlayer=m.player.value;let k=new R(E,m),p=function(e){let t=new O(180,4),n=t.group,r=(e=1)=>new Float32Array(e*180),i={cap:180,n:0,pos:r(3),quat:r(4),wing:r(),stride:r(),waggle:r(),heat:r(),scale:r(),pollen:r(),seed:r()},o=new a,b=new T,E=new x(1,1),f=new s,g=C(4,700);f.setAttribute(`position`,E.attributes.position),f.setIndex(E.index),f.setAttribute(`stamp`,g.attr);let m=c(f,new w({transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 stamp;varying vec2 v;
      void main(){
        v=position.xy*2.;
        vec2 d=v*vec2(.67,1.06)*stamp.z;
        float c=cos(stamp.w),s=sin(stamp.w);
        vec2 p=stamp.xy+mat2(c,-s,s,c)*d+vec2(.065,-.098)*stamp.z;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,.087,1.);
      }`,fragmentShader:`varying vec2 v;
      void main(){
        vec2 q=vec2(v.x*(1.+.18*v.y),v.y+.08*v.x*v.x);
        float a=max(0.,1.-dot(q,q));
        gl_FragColor=vec4(.004,.001,0.,.72*a*a);
      ${_}`}));m.renderOrder=-2,n.add(m);let h=new Int16Array(M.length),k=new d,l=0,p=9.75,S=0;return{obj:n,update:function(n,r,a,s){let c=n.colony;if(r){l=0,p=9.75,S=0;for(let e=0;e<c.kind.length;e++){if(!c.kind[e])continue;h[l++]=e;let t=M[e];t.y+.044*Math.abs(t.x)<p+.044*Math.abs(S)&&(p=t.y,S=t.x)}}let E=Math.min(Math.floor(l*.175),Math.floor(Math.min(160,c.bees*.265)*Math.min(1,a)));if(f.instanceCount=0,!s)return;let d=l?l<90?7:4:0,m=e.clock.value,T=e.player.value,O=e.dance.value;function _(e,t,n,r){f.instanceCount<g.attr.count&&g.attr.setXYZW(f.instanceCount++,e,t,n,r)}let C=n.bee;C.p.z<.7&&_(C.p.x,C.p.y,1,Math.atan2(C.q.x*C.q.z+C.q.w*C.q.y,C.q.y*C.q.z-C.q.w*C.q.x)+Math.PI),k.clear(),n.queen?.on&&k.reserve(n.queen.p.x,n.queen.p.y,1.02);let u=n.crowd;if(u)for(let e=0;e<u.n;e++){if(Math.abs(u.pos[e*3+2])>.48)continue;k.reserve(u.pos[e*3],u.pos[e*3+1],n.airflow?.on?1.02:.83);let t=o.fromArray(u.quat,e*4);_(u.pos[e*3],u.pos[e*3+1],u.scale[e]||1,Math.atan2(t.x*t.z+t.w*t.y,t.y*t.z-t.w*t.x))}let v=0;for(let t=0;t<E+d;t++){let n=t>>1,r=t>=E,a=t%2?1:-1,s=n*7.452,c=m*(.65+.21*Math.sin(s))+s,d=M[h[(n*137+17)%l]],f=d.x-a*(.82+.18*Math.cos(c)),g=d.y+.31*Math.cos(.73*c),C=.69+.073*Math.cos(s),u=a*1.57+.47*Math.cos(.73*c);if(r)g=p-.53-1.07*(t-E),f=S+.16*Math.sin(.77*(t-E))+.137*Math.sin(1.47*m+g*.34),u=.117*Math.cos(m*1.47+g*.34),C=.86;else{let t=Math.min((Math.hypot(f-T.x,g-T.y)-2.51)*2,e.stage.value?(Math.hypot(f-O.x,g-O.y)-O.z)*1.54:1);if(t<.06)continue;C*=Math.min(t,1)}let w=k.room(f,g);if(w<.32||(f-T.x)**2+(g-T.y)**2<1.56**2)continue;C=Math.min(C,w*1.29),k.reserve(f,g,C*.77),r||_(f,g,C,u),i.pos[v*3]=f,i.pos[v*3+1]=g,i.pos[v*3+2]=r?-.17:0;let x=r?0:Math.max(0,Math.sin(c))*.29;o.setFromEuler(b.set(Math.PI/2-x,0,-u,`ZXY`)).toArray(i.quat,v*4),i.scale[v]=C,i.seed[v]=s,i.stride[v]=c*.61,i.wing[v]=.04,i.waggle[v]=.06,v++}i.n=v,g.send(f.instanceCount),t.update(i,s,m)}}}(m),u=function(e){let t=h(`wax`),n=h(`bark`),r=h(`bark_n`),i=new s,a=new x(1,1);i.setIndex(a.index),i.setAttribute(`position`,a.attributes.position);let o=c(i,new w({uniforms:{...e,wax:t.map,wood:n.map,woodNormal:r.map,sheetCount:{value:6}},side:2,vertexShader:`
    uniform int sheetCount;
    varying vec3 world; varying vec2 v; varying float sheet;
    void main(){
      // 先畫較近的巢脾，最後才畫覆蓋整面的後壁。
      float j=gl_InstanceID==sheetCount-1?0.:float(gl_InstanceID+1);
      sheet=j;v=position.xy;
      if(j<.5)world=vec3(v*vec2(162.,124.),-16.);
      else if(j<1.5)world=vec3(v*vec2(69.,9.)+vec2(0.,14.),-.64);
      else if(j<2.5)world=vec3(v*vec2(24.,8.)+vec2(-7.,14.4),2.18);
      else if(j<3.5)world=vec3(v*vec2(32.,10.)+vec2(0.,-15.),.5);
      else{
        float i=j-5.;
        if(j<5.5){
          float side=j<4.5?-1.:1.;
          world=vec3(side*(19.+v.x*10.),v.y*39.,v.x*7.-3.);
        }else world=vec3(v*vec2(29.,34.)+vec2((mod(i,2.)*2.-1.)*(10.+i*1.69),3.+1.9*sin(i*4.)), -3.2*i);
      }
      gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
    }`,fragmentShader:`
    uniform sampler2D wax,wood,woodNormal;uniform float heat;
    varying vec3 world;varying vec2 v;varying float sheet;
    float hex(vec2 p){
      vec2 s=vec2(1.,1.73205),a=mod(p,s)-s*.5,b=mod(p+s*.5,s)-s*.5;
      vec2 h=abs(dot(a,a)<dot(b,b)?a:b);
      return max(h.x,dot(h,vec2(.5,.866)));
    }
    void main(){
      vec2 p=world.xy;
      vec3 grain=texture2D(wax,p*.064).rgb;
      float f=texture2D(wax,p*vec2(.29,.039)+grain.r*.09).r;
      vec3 c;
      if(sheet<1.5||(sheet>3.5&&sheet<5.5)){
        vec2 uv=p*vec2(.063,.046)+vec2(.028*p.y,.019*sin(p.x*.69))+.093*grain.rg;
        vec3 fibres=texture2D(wood,uv).rgb;
        vec3 packedWood=texture2D(woodNormal,uv).rgb;
        vec2 xy=packedWood.xy*2.-1.;
        vec3 n=vec3(xy,sqrt(max(.001,1.-dot(xy,xy))));
        float pit=fibres.g*.61+grain.g*.32+n.z*.17;
        if(sheet>.5&&sheet<1.5&&v.y<-.45+.14*(pit-.55)+.031*sin(p.x*2.))discard;
        if(sheet>3.5&&v.x<-.39+.072*sin(p.y*.7)+.22*(pit-.45))discard;
        float face=max(dot(n,normalize(vec3(-.4,.8,.5))),0.);
        float light=exp(-.005*dot(p,p));
        vec2 gate=(p-vec2(0.,-13.))*vec2(.14,.19);
        c=pow(fibres,vec3(2.2))*vec3(.64,.41,.27)*(.14+face*(1.21-.29*packedWood.b))*(.15+light)*pit;
        // Tangled grain and the rims of an older comb catch stray amber light
        // outside the live cells. Keep a dark floor under the heat grade.
        vec2 woodUv=vec2(p.x*.29+.14*grain.g,p.y*.076+.031*sin(p.x*2.));
        float split=texture2D(wood,woodUv).r;
        // 跳舞鏡頭離主巢約 5.8 cm。後壁在 -16，放大舊巢痕後仍比前景小約兩成。
        float pitch=sheet<.5?1.84:.71+max(0.,-world.z)*.064;
        float seam=hex((p+.092*grain.rg)/pitch);
        float waxEdge=smoothstep(.36,.47,seam)*(.35+.65*grain.r);
        float old=smoothstep(.22,.72,.37*grain.r+.31*sin(p.x*.41+p.y*.28)+.25*f+.22);
        c+=vec3(.068,.027,.008)*(.29+split*1.68)*(.33+.54*face);
        c+=vec3(.17,.067,.013)*old*waxEdge*(.24+.65*split);
        c+=vec3(.36,.113,.019)*exp(-dot(gate,gate))*(.38+pit);
      }else if(sheet>2.5&&sheet<3.5){
        float hole=length((p-vec2(0.,-13.))*vec2(.17,.48));
        if(hole>1.16+.16*grain.r)discard;
        c=mix(vec3(4.2,3.17,1.89),vec3(.23,.059,.012),smoothstep(.69,1.23,hole+.07*f));
      }else{
        float edge=length(vec2(v.x*2.26,min(0.,v.y-.076)*1.89))
          +.045*sin(p.y*2.3)+.086*sin(p.x*.83+p.y*.42)+.19*(f-.82);
        if(edge>.976)discard;
        // 每張巢脾沿自己的平面定距，移動鏡頭時仍有視差，不隨鏡頭縮放。
        float pitch=.62+.073*max(0.,-world.z);
        float d=hex((p+.069*grain.rg)/pitch),blur=.014+.004*sheet;
        float glow=smoothstep(.412-blur,.48+blur,d);
        float trans=.28+.26*sin(.74*p.x+.4*p.y+sheet)+.44*grain.g;
        c=mix(vec3(.032,.006,.001),vec3(.44,.134,.017),glow);
        c*=trans*(.45+.74*smoothstep(.64,.98,edge)+.27*cos(.51*p.y));
        float age=.5+.5*cos(sheet*2.4+.28*p.x+.48*grain.g);
        c*=mix(vec3(1.37,1.58,1.89),vec3(.53,.32,.24),age);
        if(sheet<2.5)c*=.32;
      }
      c.g*=1.-.4*heat;
      gl_FragColor=vec4(c,1.);
    ${_}`}));return o.renderOrder=4,o.material.addEventListener(`dispose`,()=>{t.tex.dispose(),n.tex.dispose(),r.tex.dispose()}),o}(m),v=function(e){let t=new s,n=new x(1,1);t.setIndex(n.index),t.setAttribute(`position`,n.attributes.position);let r=c(t,new w({uniforms:e,transparent:!0,depthWrite:!1,blending:2,vertexShader:`
    uniform float clock,breeze,heat;
    uniform vec4 wind;
    varying vec2 v;varying vec4 tint;
    float rand(float id){return fract(4387.53*sin(id*23.12+.25));}
    void main(){
      float i=float(gl_InstanceID),r=rand(i),f=rand(i+352.),seed=rand(i+612.);
      vec3 p;v=position.xy*2.;
      if(i<108.){
        vec2 d=wind.zw-wind.xy;
        vec2 axis=d/max(.01,length(d)),side=vec2(-axis.y,axis.x);
        float t=fract(clock*(.83+f*.41)+seed);
        float offset=(r-.5)*(.45+2.*t)+.146*sin(9.*t+f*31.);
        p=vec3(wind.xy+t*d+offset*side,.36+.2*sin(t*3.14)+.13*f);
        p.xy+=v.x*side*(.044+.082*f)+v.y*axis*(.24+.38*r);
        tint=vec4(.78,1.14,1.28,breeze*sin(t*3.14159)*.27);
      }else{
        float y=fract(f+clock*(.012+.012*r+.014*heat))*28.-15.;
        p=vec3(32.*r-16.+.64*sin(2.*clock+f*97.),y,seed*5.1+.36);
        float angle=seed*6.28;
        p.xy+=mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*(v*vec2(1.,.63))*(.012+.068*pow(seed,6.));
        tint=vec4(1.6,.953,.31,.31*(1.-.55*seed)*(.61+.39*sin(clock*2.+r*36.)));
      }
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,fragmentShader:`varying vec2 v;varying vec4 tint;void main(){
      vec2 q=v+vec2(.19*v.y*v.y,0.);
      gl_FragColor=vec4(tint.rgb,tint.a*exp(-4.7*dot(q,q))*(1.-smoothstep(.52,1.,dot(v,v))));
    ${_}`}));return r.renderOrder=3,r}(m),y=function(e){let t=c(new x(11,11),new w({uniforms:{...e,angle:{value:0},run:{value:0},span:{value:4}},transparent:!0,depthWrite:!1,blending:2,vertexShader:`varying vec2 v;void main(){v=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
      varying vec2 v;uniform float angle,run,span,clock;
      void main(){
        vec2 d=vec2(sin(angle),cos(angle));
        vec2 p=vec2(dot(v,vec2(d.y,-d.x)),dot(v,d));
        float t=p.y/span+.5;
        float dist=length(vec2(p.x,p.y-clamp(p.y,-.5*span,.5*span)));
        float trail=.12+.16*pow(max(0.,cos(19.*t-7.*clock)),5.)+.46*(1.-smoothstep(run,run+.047,t));
        float glow=trail*(.21*exp(-dist*9.)+.79*exp(-dist*59.));
        // 帶流向的花粉，散在細光絲兩旁。
        vec2 grid=vec2(p.x,p.y-.39*clock)*8.;
        vec2 id=floor(grid);
        vec2 seed=fract(sin(vec2(dot(id,vec2(6.7,13.1)),dot(id,vec2(8.2,32.4))))*347.28);
        vec2 dust=fract(grid)-.2-.6*seed;
        glow+=trail*exp(-dist*5.)*exp(-dot(dust,dust)*(37.+71.*seed.x))*(.65+.35*sin(clock*6.+seed.y*31.));
        float arc=abs(length(p/vec2(2.35,span*.5))-1.);
        glow+=.047*exp(-arc*41.);
        float sun=length(v-vec2(0.,3.27));
        glow+=.13*exp(-sun*sun*1.29)+.49*exp(-sun*sun*12.);
        gl_FragColor=vec4(vec3(1.54,.99,.28)*glow,1.);
      ${_}`}));return t.renderOrder=2,t}(m);E.add(u,p.obj,v,y);let D=1,A=!1,j=n.colony;function N(e,t=0,n){let r=e.colony,i=e.dance,a=e.airflow;if((j!==r||e.time<m.clock.value||e.weather.heat>m.heat.value)&&(m.passes.value=0,A=!1),A&&!a.on&&m.passes.value<2&&m.cooled.value[m.passes.value++].copy(m.wind.value),j=r,A=a.on,m.clock.value=e.time,m.player.value.copy(e.bee.p),m.heat.value=e.weather.heat,m.wind.value.set(a.from.x,a.from.y,a.to.x,a.to.y),m.breeze.value=a.on?a.k:0,u.material.uniforms.sheetCount.value=u.geometry.instanceCount=6+Math.min(4,r.sheets),v.geometry.instanceCount=108+Math.floor(326*D),m.stage.value=+i.on,m.dance.value.set(i.center.x,i.center.y,Math.max(3,i.length*.7)),y.visible=i.on,i.on){let e=y.material.uniforms;y.position.copy(i.center),y.position.z+=.116,e.angle.value=i.angle,e.span.value=i.length,e.run.value=i.run}p.update(e,k.update(r,e.time),D,n)}return N(n),{scene:i,ready:Promise.resolve(),update:N,setTier(e){D=Math.min(1.25,e.density)},more(){return!0},hidden(){return[E]},dispose(){E.traverse(e=>{e instanceof b&&(e.geometry.dispose(),e.material.dispose())}),E.removeFromParent()}}};export{z as makeHive};