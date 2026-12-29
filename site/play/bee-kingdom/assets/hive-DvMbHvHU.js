import{C as e,D as t,E as n,S as r,T as i,_ as a,a as o,b,c,d,f as u,g,h,i as S,l,m,n as f,o as _,p,r as T,s,u as C,v,w,x,y}from"./index-C230Bi6V.js";var E=1728,D=112,O=Array.from({length:E},(e,r)=>T(n(r%48,Math.floor(r/48)),t(Math.floor(r/48)))),k=`
  uniform float clock,heat,breeze;
  uniform vec4 wind,cooled[2];
  uniform float passes;
  uniform vec3 player;
  attribute vec4 cell;
  attribute vec2 at;
  varying vec3 local;
  varying vec4 state;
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
`,A=`${k}
void main(){
  float k=cell.x,h=temperature(at),seed=sin(dot(at,vec2(77.1,63.7)));
  float growth=smoothstep(0.,.5,clock-cell.w);
  float cap=step(2.5,k)*(1.-step(3.5,k))+step(6.5,k);
  float z=position.z;
  float level=-.424;
  if(k==2.)level=-.363+.289*cell.y+.008*sin(clock*2.7+seed*15.+position.x*8.);
  if(k==4.)level=-.118+.04*seed;
  if(cell.y<0.)level=-.305;
  if(cap>.5)level=.006;
  float crown=cap*(k==7.?.055:.039);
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
  gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,j=`
uniform vec3 player;
float pool(vec2 p){
  vec2 d=p-player.xy;
  return exp(-dot(d,d)*.046);
}
float opening(vec2 p){
  vec2 d=(p-vec2(-1.4,-11.))*vec2(.18,.093);
  return exp(-dot(d,d));
}
`,M=`
uniform sampler2D wax,waxNormal,cells;
uniform float clock;
varying vec3 local,world;
varying vec4 state;
${j}
void main(){
  float k=floor(state.x+.5),tint=state.y,heat=state.z,seed=state.w;
  vec2 p=local.xy;
  vec2 uv=world.xy*.58+vec2(world.z*.17,world.z*.26);
  vec3 tex=texture2D(wax,uv).rgb;
  vec2 bump=texture2D(waxNormal,uv).xy*2.-1.;
  float grain=texture2D(wax,world.xy*2.3+seed*.46).g;
  float waxLight=clamp(.97+1.08*(tex.g-.57)+.92*(grain-.57),.59,1.32);
  float rim=(1.-smoothstep(.08,1.54,abs(local.z-2.15)))*smoothstep(-.15,.008,world.z);
  float depth=smoothstep(2.86,5.,local.z);
  float light=pool(world.xy),hole=opening(world.xy);
  float pass=.12+.71*light+.58*hole;
  float mottling=.83+.16*sin(world.x*1.7+world.y*.82+tex.g)+.16*seed;
  vec3 eye=normalize(cameraPosition-world);
  vec3 sun=normalize(vec3(-.4,.8,.5)),halfDir=normalize(eye+sun);
  vec3 n=normalize(cross(dFdx(world),dFdy(world)));
  n=normalize(n+vec3(bump,0.)*1.72);
  float facing=max(dot(n,sun),0.);
  float spec=pow(max(0.,dot(n,halfDir)),36.);
  float edge=smoothstep(.155,.31,length(p));
  float scatter=rim*(.35+.65*max(0.,-n.y))*(.17+.86*light+1.25*hole);
  vec3 c=mix(vec3(.3,.088,.013),vec3(.82,.33,.066),rim)
    *(.3+1.03*facing)*pass*(1.-.62*depth);
  c+=vec3(.95,.36,.055)*(scatter+.1*light*(1.-.5*depth))+vec3(1.8,1.24,.62)*spec*pass*(1.-depth);
  c*=waxLight*mottling;
  if(local.z>=4.999){
    // 每種內容一格實拍感貼圖。蜜面保持水平，其餘以六十度錯開，避免整片重複。
    float slot=k==3.?0.:k==7.?1.:k==4.?2.:k==6.?3.:k==2.?4.:5.;
    float turn=k==2.?0.:floor(fract(seed*37.7)*6.)*1.0471976;
    if(k==6.)turn+=.055*sin(clock*2.6+seed*31.);
    vec2 q=mat2(cos(turn),sin(turn),-sin(turn),cos(turn))*p;
    if(k!=2.&&fract(seed*91.3)>.5)q.x=-q.x;
    q=q*1.3968+.5;
    vec2 tile=vec2(mod(slot,3.),1.-floor(slot/3.));
    vec3 photo=texture2D(cells,(clamp(q,.02,.98)+tile)/vec2(3.,2.)).rgb;
    photo*=photo*(photo*.31+.69);
    float lum=dot(photo,vec3(.3,.6,.1));
    vec3 dome=normalize(vec3(p*(k==7.?1.6:k==3.?1.1:.3)+bump*.6,1.));
    float diffuse=.52+.62*max(dot(dome,sun),0.);
    float open=k==1.||k==5.?1.:k==6.?.45:0.;
    vec3 hue=k==3.?mix(vec3(1.),vec3(1.05,.72,.4),tint*.8):k==4.?mix(vec3(.72,.95,.8),vec3(.8,.62,.5),fract(seed*14.3+tint)):vec3(1.);
    c=photo*hue*diffuse*(.1+1.02*light+.42*hole)*(1.-.4*open)*(1.-.34*edge);
    if(k==3.)c+=photo*vec3(.6,.3,.08)*(.35*light+.5*hole);
    if(k==2.){
      vec3 liquid=normalize(vec3(-p*(.13+edge*1.72)+bump*.12,1.));
      vec3 refl=reflect(-eye,liquid);
      float sky=pow(max(0.,dot(refl,normalize(vec3(-.35,.54,1.)))),94.);
      c*=1.35;c+=vec3(1.3,1.02,.66)*sky*(.12+.46*light);
    }
    if(k==6.)c+=vec3(.6,.55,.48)*smoothstep(.42,.8,lum)*pow(max(0.,dot(dome,halfDir)),20.)*light;
    if(k==5.&&tint>=0.)c*=1.-.6*(1.-smoothstep(.025,.082,length(p-vec2(.023,-.022))));
    if(k==5.&&tint<0.){
      float d=length((p-vec2(0.,.024))*vec2(1.,.48))/.024;
      c=mix(c,vec3(.85,.75,.574)*(.25+.66*sqrt(max(0.,1.-d*d)))*(.21+.72*light),1.-smoothstep(.91,1.04,d));
    }
  }
  // 熱從杯壁下緣透出來，只在空房底部保留一點餘暉，蜜、蛹和花粉保持原色。
  if(heat>0.){
    float lower=smoothstep(-.08,.28,-p.y),upper=smoothstep(.03,.28,p.y);
    float wall=1.-step(4.999,local.z);
    float deep=depth*(.32+.68*smoothstep(.01,.36,-world.z));
    float red=wall*(.59*deep+.68*lower*(.39+.61*rim))+(1.-wall)*(k==1.?.32:.037)*edge;
    float warmth=heat*(.82+.13*seed+.12*grain);
    c*=1.-vec3(.04,.55,.49)*min(1.,red*warmth);
    c+=vec3(.41,.047,.006)*warmth*red;
    c+=vec3(1.18,.78,.39)*upper*rim*warmth*(.105+1.32*spec)*pass;
  }
  gl_FragColor=vec4(c,1.);
${_}`,N=class{ids=new Int16Array(E).fill(-1);reverse=new Int16Array(E);ranges=Array.from({length:E},(e,t)=>({start:t*6,count:6}));buffer=new h(new Float32Array(E*6),6).setUsage(C);n=0;g;constructor(e){this.g=e,e.instanceCount=0,e.setAttribute(`at`,new g(this.buffer,2,0)),e.setAttribute(`cell`,new g(this.buffer,4,2))}write(e,t,n,r,i=!1){let a=this.ids[e],o=this.buffer.array;if(r){a<0&&(a=this.n++,this.ids[e]=a,this.reverse[a]=e);let r=a*6;o[r]=O[e].x,o[r+1]=O[e].y,o[r+2]=t.kind[e],o[r+3]=i?-1:t.fill[e],o[r+4]=t.tint[e],o[r+5]=n}else{if(a<0||(this.ids[e]=-1,this.n--,a===this.n))return;let t=this.reverse[this.n];this.reverse[a]=t,this.ids[t]=a,o.copyWithin(a*6,this.n*6,this.n*6+6)}this.ranges[a].start=a*6,this.ranges[a].count=6,this.buffer.updateRanges.push(this.ranges[a]),this.buffer.needsUpdate=!0}},P=class{tex=S(`wax`);normal=S(`wax_n`);photo=S(`cells`);cupSlots;broodSlots;previous;version=-1;lastTime=-1;kind=new Uint8Array(E);fill=new Float32Array(E);tint=new Float32Array(E);birth=new Float32Array(E);constructor(e,t){let n=o(function(){let e=new m,t=[],n=[],r=i/Math.sqrt(3);for(let[e,[i,a]]of[[1,0],[.969,2],[.917,3],[.863,5],[.534,6]].entries())for(let o=0;o<6;o++){let b=c*(o+.5)/6,d=e*6+o,u=e*6+(o+1)%6;t.push(Math.cos(b)*r*i,Math.sin(b)*r*i,a),e&&n.push(d-6,u-6,d,u-6,u,d)}t.push(0,0,7);for(let e=0;e<6;e++)n.push(24+e,24+(e+1)%6,30);return e.setAttribute(`position`,new u(t,3)),e.setIndex(n),e}(),new x({uniforms:{...t,wax:this.tex.map,waxNormal:this.normal.map,cells:this.photo.map},vertexShader:A,fragmentShader:M,side:2,depthWrite:!0}));n.renderOrder=-3,n.material.addEventListener(`dispose`,()=>{this.tex.tex.dispose(),this.normal.tex.dispose(),this.photo.tex.dispose()});let r=function(e){let t=new m,n=[],r=[];for(let e=0;e<=10;e++)for(let t=0;t<5;t++){let i=t*c/5,a=e*5+t,o=e*5+(t+1)%5;n.push(Math.cos(i),Math.sin(i),e/10),e&&r.push(a-5,o-5,a,o-5,o,a)}return t.setIndex(r),t.setAttribute(`position`,new u(n,3)),o(t,new x({uniforms:e,side:2,vertexShader:`${k}
    void main(){
      float t=position.z,w=sin(t*3.14159);
      vec3 q=vec3(position.xy*.024*sqrt(max(0.,w))+vec2(0.,t*.052),-.407+.184*t);
      world=vec3(at,0.)+q;
      world.z=mix(-.54,world.z,smoothstep(0.,.5,clock-cell.w));
      local=vec3(position.xy,(t-.5)*.71);
      gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
    }`,fragmentShader:`varying vec3 local,world;
    ${j}
    void main(){
      float light=pool(world.xy);
      vec3 n=normalize(local+vec3(.001,0.,.02));
      vec3 l=normalize(vec3(-.4,.8,.5));
      float wet=max(0.,dot(n,normalize(l+normalize(cameraPosition-world))));
      float ao=smoothstep(-.414,-.273,world.z);
      vec3 c=vec3(.86,.767,.608)*(.26+.37*ao+.45*max(0.,dot(l,n)));
      c+=vec3(.82,.76,.69)*pow(wet,38.);
      gl_FragColor=vec4(c*(.145+.79*light+.1*opening(world.xy)),1.);
    ${_}`}))}(t);e.add(n,r),this.cupSlots=new N(n.geometry),this.broodSlots=new N(r.geometry)}update(e,t){let n=this.previous!==e||t<this.lastTime;if(this.lastTime=t,!n&&this.version===e.version)return!1;let r=n;for(let i=0;i<E;i++){let a=e.kind[i];if(!n&&this.kind[i]===a&&this.fill[i]===e.fill[i]&&this.tint[i]===e.tint[i])continue;(n||!this.kind[i])&&(this.birth[i]=n?t-1:t+i%11*.013),this.kind[i]===0!=(a===0)&&(r=!0);let o=this.broodSlots,b=o.ids[i],c=a===w.Egg;if(o.write(i,e,this.birth[i],c),!c&&b>=0&&b<D&&o.n>=D){let t=o.reverse[b];this.cupSlots.write(t,e,this.birth[t],!0)}this.cupSlots.write(i,e,this.birth[i],!!a,o.ids[i]>=D),this.kind[i]=a,this.fill[i]=e.fill[i],this.tint[i]=e.tint[i]}return this.previous=e,this.version=e.version,this.cupSlots.g.instanceCount=this.cupSlots.n,this.broodSlots.g.instanceCount=Math.min(D,this.broodSlots.n),r}},F=(t,n)=>{let i=new b,c=new p,u={clock:{value:0},heat:{value:0},player:{value:T()},wind:{value:new e},cooled:{value:[new e,new e]},passes:{value:0},breeze:{value:0},dance:{value:new r},stage:{value:0}};i.background=new l(1444100),i.add(c),i.userData.hivePlayer=u.player.value;let g=new P(c,u),h=function(e){let t=new f(180,4),n=t.group,r=(e=1)=>new Float32Array(e*180),i={cap:180,n:0,pos:r(3),quat:r(4),wing:r(),stride:r(),waggle:r(),heat:r(),scale:r(),pollen:r(),seed:r()},a=new y,b=new d,c=new v(1,1),u=new m,g=s(4,700);u.setAttribute(`position`,c.attributes.position),u.setIndex(c.index),u.setAttribute(`stamp`,g.attr);let h=o(u,new x({transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 stamp;varying vec2 v;
      void main(){
        v=position.xy*2.;
        vec2 d=v*vec2(.67,1.06)*stamp.z;
        float c=cos(stamp.w),s=sin(stamp.w);
        vec2 p=stamp.xy+mat2(c,-s,s,c)*d+vec2(.065,-.098)*stamp.z;
        gl_Position=projectionMatrix*viewMatrix*vec4(p,.087,1.);
      }`,fragmentShader:`varying vec2 v;
      void main(){
        float a=max(0.,1.-dot(v,v));
        gl_FragColor=vec4(.004,.001,0.,.72*a*a);
      ${_}`}));h.renderOrder=-2,n.add(h);let S=new Int16Array(O.length),l=0,p=9.75,T=0;return{obj:n,update:function(n,r,o,c){let d=n.colony;if(r){l=0,p=9.75,T=0;for(let e=0;e<d.kind.length;e++){if(!d.kind[e])continue;S[l++]=e;let t=O[e];t.y+.044*Math.abs(t.x)<p+.044*Math.abs(T)&&(p=t.y,T=t.x)}}let h=Math.min(Math.floor(l*.175),Math.floor(Math.min(160,d.bees*.265)*Math.min(1,o)));if(u.instanceCount=0,!c)return;let m=l?l<90?7:4:0,f=e.clock.value,_=e.player.value,s=e.dance.value;function C(e,t,n,r){u.instanceCount<g.attr.count&&g.attr.setXYZW(u.instanceCount++,e,t,n,r)}let v=n.bee;v.p.z<.7&&C(v.p.x,v.p.y,1,Math.atan2(v.q.x*v.q.z+v.q.w*v.q.y,v.q.y*v.q.z-v.q.w*v.q.x)+Math.PI);let w=n.crowd;if(w)for(let e=0;e<w.n;e++){if(Math.abs(w.pos[e*3+2])>.48)continue;let t=a.fromArray(w.quat,e*4);C(w.pos[e*3],w.pos[e*3+1],w.scale[e]||1,Math.atan2(t.x*t.z+t.w*t.y,t.y*t.z-t.w*t.x))}let x=0;for(let t=0;t<h+m;t++){let n=t>>1,r=t>=h,o=t%2?1:-1,c=n*7.452,d=f*(.65+.21*Math.sin(c))+c,u=O[S[(n*137+17)%l]],g=u.x-o*(.57+.31*Math.cos(d)),m=u.y+.31*Math.cos(.73*d),v=.69+.073*Math.cos(c),w=o*1.57+.47*Math.cos(.73*d);if(r)m=p-.53-1.07*(t-h),g=T+.16*Math.sin(.77*(t-h))+.137*Math.sin(1.47*f+m*.34),w=.117*Math.cos(f*1.47+m*.34),v=.86;else{let t=Math.min((Math.hypot(g-_.x,m-_.y)-2.51)*2,e.stage.value?(Math.hypot(g-s.x,m-s.y)-s.z)*1.54:1);if(t<.06)continue;v*=Math.min(t,1),C(g,m,v,w)}i.pos[x*3]=g,i.pos[x*3+1]=m,i.pos[x*3+2]=r?-.17:0;let y=r?0:Math.max(0,Math.sin(d))*.29;a.setFromEuler(b.set(Math.PI/2-y,0,-w,`ZXY`)).toArray(i.quat,x*4),i.scale[x]=v,i.seed[x]=c,i.stride[x]=d*.61,i.wing[x]=.04,i.waggle[x]=.06,x++}i.n=x,g.send(u.instanceCount),t.update(i,c,f)}}}(u),C=function(e){let t=S(`wax`),n=S(`bark`),r=S(`bark_n`),i=new m,a=new v(1,1);i.setIndex(a.index),i.setAttribute(`position`,a.attributes.position);let b=o(i,new x({uniforms:{...e,wax:t.map,wood:n.map,woodNormal:r.map},side:2,vertexShader:`
    varying vec3 world; varying vec2 v; varying float sheet;
    void main(){
      float j=float(gl_InstanceID);
      sheet=j;v=position.xy;
      if(j<.5)world=vec3(v*vec2(113.,85.),-19.);
      else if(j<1.5)world=vec3(v*vec2(69.,9.)+vec2(0.,14.),-.64);
      else if(j<2.5)world=vec3(v*vec2(24.,8.)+vec2(-7.,14.4),2.18);
      else if(j<3.5)world=vec3(v*vec2(32.,10.)+vec2(0.,-15.),.5);
      else{
        float i=j-5.;
        if(j<5.5){
          float side=j<4.5?-1.:1.;
          world=vec3(side*(19.+v.x*10.),v.y*39.,v.x*7.-3.);
        }else world=vec3(v*vec2(24.,29.)+vec2((mod(i,2.)*2.-1.)*(10.+i*1.69),3.+1.9*sin(i*4.)), -3.2*i);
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
        vec3 n=normalize(texture2D(woodNormal,uv).rgb*2.-1.);
        float pit=fibres.g*.61+grain.g*.32+n.z*.17;
        if(sheet>.5&&sheet<1.5&&v.y<-.45+.14*(pit-.55)+.031*sin(p.x*2.))discard;
        if(sheet>3.5&&v.x<-.39+.072*sin(p.y*.7)+.22*(pit-.45))discard;
        float face=max(dot(n,normalize(vec3(-.4,.8,.5))),0.);
        float light=exp(-.005*dot(p,p));
        vec2 gate=(p-vec2(0.,-13.))*vec2(.14,.19);
        c=pow(fibres,vec3(2.2))*vec3(.64,.41,.27)*(.14+face)*(.15+light)*pit;
        c+=vec3(.36,.113,.019)*exp(-dot(gate,gate))*(.38+pit);
      }else if(sheet>2.5&&sheet<3.5){
        float hole=length((p-vec2(0.,-13.))*vec2(.17,.48));
        if(hole>1.16+.16*grain.r)discard;
        c=mix(vec3(4.2,3.17,1.89),vec3(.23,.059,.012),smoothstep(.69,1.23,hole+.07*f));
      }else{
        float edge=length(vec2(v.x*2.26,min(0.,v.y-.076)*1.89))
          +.045*sin(p.y*2.3)+.086*sin(p.x*.83+p.y*.42)+.19*(f-.82);
        if(edge>.976)discard;
        float d=hex((p+.069*grain.rg)/.62),blur=.014+.004*sheet;
        float glow=smoothstep(.412-blur,.48+blur,d);
        float trans=.28+.26*sin(.74*p.x+.4*p.y+sheet)+.44*grain.g;
        c=mix(vec3(.032,.006,.001),vec3(.44,.134,.017),glow);
        c*=trans*(.45+.74*smoothstep(.64,.98,edge)+.27*cos(.51*p.y));
        if(sheet<2.5)c*=.32;
      }
      c.g*=1.-.4*heat;
      gl_FragColor=vec4(c,1.);
    ${_}`}));return b.material.addEventListener(`dispose`,()=>{t.tex.dispose(),n.tex.dispose(),r.tex.dispose()}),b}(u),w=function(e){let t=new m,n=new v(1,1);t.setIndex(n.index),t.setAttribute(`position`,n.attributes.position);let r=o(t,new x({uniforms:e,transparent:!0,depthWrite:!1,blending:2,vertexShader:`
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
        p.xy+=v*(.012+.068*pow(seed,6.));
        tint=vec4(1.6,.953,.31,.31*(1.-.55*seed)*(.61+.39*sin(clock*2.+r*36.)));
      }
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,fragmentShader:`varying vec2 v;varying vec4 tint;void main(){
      gl_FragColor=vec4(tint.rgb,tint.a*pow(max(0.,1.-dot(v,v)),2.));
    ${_}`}));return r.renderOrder=3,r}(u),E=function(e){let t=o(new v(11,11),new x({uniforms:{...e,angle:{value:0},run:{value:0},span:{value:4}},transparent:!0,depthWrite:!1,blending:2,vertexShader:`varying vec2 v;void main(){v=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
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
      ${_}`}));return t.renderOrder=2,t}(u);c.add(C,h.obj,w,E);let D=1,k=!1,A=n.colony;function j(e,t=0,n){let r=e.colony,i=e.dance,a=e.airflow;if((A!==r||e.time<u.clock.value||e.weather.heat>u.heat.value)&&(u.passes.value=0,k=!1),k&&!a.on&&u.passes.value<2&&u.cooled.value[u.passes.value++].copy(u.wind.value),A=r,k=a.on,u.clock.value=e.time,u.player.value.copy(e.bee.p),u.heat.value=e.weather.heat,u.wind.value.set(a.from.x,a.from.y,a.to.x,a.to.y),u.breeze.value=a.on?a.k:0,C.geometry.instanceCount=6+Math.min(4,r.sheets),w.geometry.instanceCount=108+Math.floor(326*D),u.stage.value=+i.on,u.dance.value.set(i.center.x,i.center.y,Math.max(3,i.length*.7)),E.visible=i.on,i.on){let e=E.material.uniforms;E.position.copy(i.center),E.position.z+=.116,e.angle.value=i.angle,e.span.value=i.length,e.run.value=i.run}h.update(e,g.update(r,e.time),D,n)}return j(n),{scene:i,ready:Promise.resolve(),update:j,setTier(e){D=Math.min(1.25,e.density)},more(){return!0},hidden(){return[c]},dispose(){c.traverse(e=>{e instanceof a&&(e.geometry.dispose(),e.material.dispose())}),c.removeFromParent()}}};export{F as makeHive};