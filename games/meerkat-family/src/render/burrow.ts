import * as T from 'three'
import {natural,batch,put,rock,type Maps} from './land'
import type {Game} from '../game/game'
import type {Herd} from '../animal/herd'
import {patch} from './shared'
import {bushCard,treeCard,upright} from './flora'
import {rng} from '../game/world'

import {ROOMS,WAYS} from '../game/home'

/** 地下的家：一整片土層的剖面。房間與隧道是著色器裡的形狀，open[k] 從 0 到 1 就是「挖開」。位置在 game/home.ts。 */
const N=ROOMS.length,W=WAYS.length
const SHAPE=`uniform vec4 uRoom[${N}],uWay[${W}];uniform vec2 uWayB[${W}];uniform float uOpen[${N}];
  float wob(vec2 p){return .11*sin(p.x*2.7+p.y*1.3)+.075*sin(p.x*5.9-p.y*4.7)+.035*sin(p.y*11.+p.x*8.);}
  // 挖進去多深（0 是切面、1 是最裡面）
  float hollow(vec2 p){float w=wob(p),o=0.;
    for(int i=0;i<${N};i++){float k=uOpen[i];if(k<.01)continue;vec4 r=uRoom[i];vec2 c=vec2(r.x,mix(r.y-r.w*.3,r.y,k)),s=r.zw*k;float d=max((length((p-c)/s)-1.)*min(s.x,s.y)*1.15+w,(c.y-s.y*.62)-p.y+w*.16);float t=clamp(-d/.50,0.,1.);t=1.-t;o=max(o,1.-t*t*t);}
    for(int i=0;i<${W};i++){float k=uOpen[int(uWayB[i].y+.5)];if(k<.5)continue;vec2 a=uWay[i].xy,b=mix(a,uWay[i].zw,smoothstep(.5,1.,k))-a,q=p-a;float d=length(q-b*clamp(dot(q,b)/max(dot(b,b),.001),0.,1.))-uWayB[i].x+w*.6,t=clamp(-d/.36,0.,1.);t=1.-t;o=max(o,(1.-t*t*t)*.82);}
    return o;}`
export class Burrow{
  root=new T.Group();eyes:T.InstancedMesh
  /** 每間挖開多少；目標由遊戲設（want），這裡慢慢跟上 */
  open=ROOMS.map((_,i)=>+(i===0));want=ROOMS.map((_,i)=>+(i===0))
  /** 正在發亮、等著被挖的那一間（-1 沒有） */
  mark=-1
  private glow={value:new T.Vector4(0,0,1,0)};private lamp={value:new T.Vector4()}
  constructor(scene:T.Scene,m:Maps){
    const root=this.root,R=rng(91);scene.add(root);root.visible=false
    const uniforms={uRoom:{value:ROOMS.map(r=>new T.Vector4(r.x,r.y,r.rx,r.ry))},uWay:{value:WAYS.map(w=>new T.Vector4(w[0],w[1],w[2],w[3]))},uWayB:{value:WAYS.map(w=>new T.Vector2(w[4],w[5]))},uOpen:{value:this.open},uDig:this.glow,uLamp:this.lamp}
    // 兩張皮：裡面那張順著洞凹進去；前面那張是平的切面，逐像素挖洞，洞緣才不會一格一格
    const soil=(front:boolean)=>patch(new T.MeshLambertMaterial({map:m.soil}),{key:front?'strata-front':'strata',uniforms,
      vertHead:SHAPE+'varying float vIn,vWarm,vDay;varying vec3 vNN;',
      vert:{beginnormal_vertex:`vec2 pp=position.xy;${front?'float h0=0.;vec3 objectNormal=vec3(0.,0.,1.);vNN=objectNormal;':`float e=.045,h0=hollow(pp),hx=hollow(pp+vec2(e,0.))-hollow(pp-vec2(e,0.)),hy=hollow(pp+vec2(0.,e))-hollow(pp-vec2(0.,e));
        vec3 objectNormal=normalize(vec3(hx*2.1/(2.*e),hy*2.1/(2.*e),1.));vNN=objectNormal;`}`,
        begin_vertex:`vec3 transformed=vec3(pp,${front?'.07':'-2.1*h0+.05*wob(pp*2.3)*(1.-h0)'});vIn=h0;
        vWarm=0.;for(int i=0;i<${N};i++){vec2 q=(pp-uRoom[i].xy)/(uRoom[i].zw+.55);vWarm+=smoothstep(.35,1.,uOpen[i])*exp(-dot(q,q)*1.05);}
        vec2 a=pp-vec2(-4.0,-.1),b=pp-vec2(11.2,-.1);vDay=exp(-dot(a,a)*.24)+uOpen[3]*exp(-dot(b,b)*.24);`},
      fragHead:(front?SHAPE:'')+'uniform vec4 uDig,uLamp;varying float vIn,vWarm,vDay;varying vec3 vNN;',
      frag:{map_fragment:`${front?'if(hollow(vWP.xy)>.004)discard;':''}
        vec3 w=vWP,an=abs(vNN);an=an*an*an;an/=an.x+an.y+an.z;
        vec3 c=texture2D(map,w.xy*.21).rgb*an.z+texture2D(map,w.zy*.33).rgb*an.x+texture2D(map,w.xz*.33).rgb*an.y;
        float n=texture2D(uNoise,w.xy*.045).r,f=texture2D(uNoise,w.xy*.31).g;
        float g=dot(c,vec3(.4,.45,.15));c=mix(vec3(g),c,.52)*vec3(1.30,1.06,.80);
        float layer=w.y+.7*(n-.5)+.16*sin(w.x*.7);                                   // 表土暗、中間沙黃、深處偏灰褐
        c*=mix(vec3(1.),vec3(.52,.44,.38),smoothstep(-.75,-.05,layer));c*=mix(vec3(1.),vec3(1.18,1.10,.96),smoothstep(-2.6,-1.2,layer)*smoothstep(-.3,-1.1,layer));c*=mix(vec3(1.),vec3(.76,.80,.84),smoothstep(-4.8,-7.2,layer));
        c*=.86+.28*smoothstep(.42,.6,sin(layer*7.+n*6.)*.5+.5)*(1.-vIn);
        float rim=smoothstep(.005,.05,vIn)*smoothstep(.20,.07,vIn);c*=1.-.38*rim;    // 洞緣較濕、顏色深
        float claw=smoothstep(.70,.95,sin(w.x*21.+w.y*9.+f*9.))*smoothstep(.45,.65,n)*vIn;c*=1.-.24*claw;
        diffuseColor.rgb=c;`,
        lights_fragment_begin:`
        vec3 nn=normalize(vNN+vec3((texture2D(uND,vWP.xy*.42).rg-.5)*.9,0.));
        float key=.52+.48*max(0.,dot(nn,normalize(vec3(-.25,.62,.74)))),deep=1.-.30*vIn;
        vec3 warm=vec3(2.5,1.78,1.14)*vWarm*uLamp.x,day=(uSunCol*.10+uHor*1.2)*vDay*(.35+.65*vIn);
        vec3 L=vec3(.20,.165,.145)*(1.-.35*vIn)+warm*(smoothstep(.03,.30,vIn)*.93+.07)*deep+day;
        vec2 q=(vWP.xy-uDig.xy)/vec2(uDig.z,uDig.z*.52);float mk=uDig.w*smoothstep(1.15,.55,length(q)+.16*sin(vWP.x*5.)*sin(vWP.y*6.));
        reflectedLight.directDiffuse=diffuseColor.rgb*L*key;reflectedLight.indirectDiffuse=diffuseColor.rgb*vec3(1.6,1.0,.42)*mk*(.55+.35*sin(uTime*3.4));`}})
    const wall=new T.Mesh(new T.PlaneGeometry(38,13.4,330,118).translate(1.6,-6.35,0),soil(false));wall.frustumCulled=false;wall.renderOrder=8;root.add(wall)
    const face=new T.Mesh(new T.PlaneGeometry(38,13.4,60,22).translate(1.6,-6.35,0),soil(true));face.frustumCulled=false;face.renderOrder=7;root.add(face)
    // 切面以外也是土，寬螢幕才不會看到邊
    const black=new T.Mesh(new T.PlaneGeometry(90,40).translate(0,-32.9,.02),patch(new T.MeshBasicMaterial({color:0x140c08}),{key:'underground'}));root.add(black)
    // 埋在土裡的石頭
    const stone=batch(root,rock(2,4),patch(new T.MeshLambertMaterial({map:m.clay,color:0x8d7663}),{key:'buried',frag:{lights_fragment_begin:'float bk=.26+.74*max(0.,normal.y*.55+normal.z*.45);reflectedLight.indirectDiffuse=diffuseColor.rgb*bk*.42;'}}),90)
    for(let i=0;i<150&&stone.count<90;i++){const x=R()*34-15,y=-.5-R()*11,s=.06+R()**3*.34;if(ROOMS.some(r=>((x-r.x)/(r.rx+.6))**2+((y-r.y)/(r.ry+.6))**2<1)||WAYS.some(w=>{const dx=w[2]-w[0],dy=w[3]-w[1],t=Math.max(0,Math.min(1,((x-w[0])*dx+(y-w[1])*dy)/(dx*dx+dy*dy)));return Math.hypot(x-w[0]-dx*t,y-w[1]-dy*t)<.95}))continue;put(stone,x,y,.0,s*1.3,s*.85,s*.6,0,R()*3)}
    // 從地表垂下來的樹根
    const roots=new T.Mesh(rootlets(R),natural(m.bark,0x8a6a50));root.add(roots)
    // 地表：草、灌木、遠樹，讓人知道家在草原底下
    const grass=batch(root,upright(.95),bushCard(m.grass),120),bush=batch(root,upright(.92),bushCard(m.bush),10),far=batch(root,upright(1),treeCard(m.tree),9)
    for(let i=0;i<120;i++){const x=R()*38-17.5;if(Math.abs(x+4.3)<.8||Math.abs(x-11.4)<.8)continue;const h=.8+R()*1.6,z=-.15-R()*4;put(grass,x,.24-h*.10,z,h,h,h,(R()-.5)*.9)}
    for(let i=0;i<10;i++){const h=1+R()*1.2;put(bush,R()*36-16,.2,-1.5-R()*3,h,h,h,R()-.5)}
    for(let i=0;i<9;i++){const h=5+R()*5;put(far,i*5-19+R()*3,-.2,-13-R()*14,h*1.4,h,h*1.4)}
    const turf=new T.Mesh(new T.PlaneGeometry(90,30).rotateX(-Math.PI/2).translate(0,.30,-15.4),natural(m.sand,0xb99878));root.add(turf)
    this.eyes=batch(root,new T.SphereGeometry(.015,5,4),patch(new T.MeshBasicMaterial({color:0xffefba}),{key:'eyes'}),40);this.eyes.frustumCulled=false
  }
  /** dt 秒內往目標挖；open 有變就會自己動 */
  tick(dt:number){for(let i=0;i<N;i++){const d=this.want[i]-this.open[i];this.open[i]=Math.abs(d)<.002?this.want[i]:this.open[i]+d*(1-Math.exp(-7*dt))}}
  update(g:Game,h:Herd,dt=1/60){
    this.root.visible=g.den;if(!g.den)return
    this.tick(dt);const k=this.mark;if(k>=0)this.glow.value.set(ROOMS[k].x,ROOMS[k].y,ROOMS[k].rx,1);else this.glow.value.w=0
    this.lamp.value.x=.92+.05*Math.sin(g.clock*2.3)
    this.eyes.count=0
    void h
    this.eyes.instanceMatrix.needsUpdate=true
  }
}
function rootlets(R:()=>number){
  const P:number[]=[],Nn:number[]=[],Q:number[]=[],I:number[]=[],seg=6
  const strand=(x:number,y:number,z:number,len:number,r:number,dx:number,depth:number)=>{
    const n=9,base=P.length/3;let a=x,b=y,c=z,t=dx
    for(let i=0;i<=n;i++){const u=i/n,w=r*(1-u*.86);for(let j=0;j<=seg;j++){const q=j/seg*6.283,cx=Math.cos(q),cz=Math.sin(q);P.push(a+cx*w,b+cx*w*t*.5,c+cz*w);Nn.push(cx,0,cz);Q.push(j/seg,u*len);if(i&&j<seg){const e=base+i*(seg+1)+j,f=e-seg-1;I.push(f,e,f+1,e,e+1,f+1)}}
      if(depth&&i>2&&i<8&&R()<.42)strand(a,b,c,len*(.22+R()*.25),w*.55,t+(R()-.5)*2.4,depth-1)
      t+=(R()-.5)*.55;a+=t*len/n*.6;b-=len/n;c+=(R()-.5)*.03}
  }
  for(let i=0;i<17;i++){const x=i*2.1-15+R()*1.4;if(Math.abs(x+4.1)<1.1||Math.abs(x-11.2)<1.1)continue;strand(x,.12,.03,.7+R()*1.5,.03+R()*.035,(R()-.5)*.8,2)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(Nn,3));g.setAttribute('uv',new T.Float32BufferAttribute(Q,2));g.setIndex(I);return g
}
