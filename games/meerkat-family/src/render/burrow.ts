import * as T from 'three'
import {natural,batch,put,rock,type Maps} from './land'
import type {Game} from '../game/game'
import type {Herd} from '../animal/herd'
import {terrainMaps,scanUniforms} from './scan'
import {patch} from './shared'
import {bushCard,treeCard,upright} from './flora'
import {rng} from '../game/world'

import {ROOMS,WAYS} from '../game/home'

/** 地下的家：一整片土層的剖面。房間與隧道是著色器裡的形狀，open[k] 從 0 到 1 就是「挖開」。位置在 game/home.ts。 */
const N=ROOMS.length,W=WAYS.length
const OPEN=`uniform float uOpen[${N}];`
const SHAPE=OPEN+`uniform vec4 uRoom[${N}],uWay[${W}];uniform vec2 uWayB[${W}];
  float wob(vec2 p){return .11*sin(p.x*2.7+p.y*1.3)+.075*sin(p.x*5.9-p.y*4.7)+.035*sin(p.y*11.+p.x*8.);}
  // 挖進去多深（0 是切面、1 是最裡面）
  float hollow(vec2 p,bool mask){float w=wob(p),o=0.;
    for(int i=0;i<${N};i++){float k=uOpen[i];if(k<.01)continue;vec4 r=uRoom[i];vec2 c=vec2(r.x,mix(r.y-r.w*.3,r.y,k)),s=r.zw*k;
      // |wob| <= .22. Outside this rectangle neither the ellipse nor its rim can contribute.
      if(any(greaterThan(abs(p-c),s*(1.+.22/(1.15*min(s.x,s.y))))))continue;
      float d=max((length((p-c)/s)-1.)*min(s.x,s.y)*1.15+w,(c.y-s.y*.62)-p.y+w*.16);float t=clamp(-d/.50,0.,1.);t=1.-t;o=max(o,1.-t*t*t);if(mask&&o>.004)return o;}
    for(int i=0;i<${W};i++){float k=uOpen[int(uWayB[i].y+.5)];if(k<.5)continue;vec2 a=uWay[i].xy,b=mix(a,uWay[i].zw,smoothstep(.5,1.,k))-a,q=p-a;
      if(any(greaterThan(abs(q-.5*b),.5*abs(b)+uWayB[i].x+.133)))continue;
      float d=length(q-b*clamp(dot(q,b)/max(dot(b,b),.001),0.,1.))-uWayB[i].x+w*.6,t=clamp(-d/.36,0.,1.);t=1.-t;o=max(o,(1.-t*t*t)*.82);if(mask&&o>.004)return o;}
    return o;}`
export class Burrow{
  stones:T.InstancedMesh
  straw:T.InstancedMesh
  root=new T.Group();eyes:T.InstancedMesh
  /** 每間挖開多少；目標由遊戲設（want），這裡慢慢跟上 */
  open=ROOMS.map((_,i)=>+(i===0));want=ROOMS.map((_,i)=>+(i===0))
  /** 正在發亮、等著被挖的那一間（-1 沒有） */
  mark=-1
  private glow={value:new T.Vector4(0,0,1,0)};private lamp={value:new T.Vector4()}
  constructor(scene:T.Scene,m:Maps,scans=terrainMaps()){
    const root=this.root,R=rng(91);scene.add(root);root.visible=false
    const uniforms={...scans,soilN:{value:m.soil_n},uRoom:{value:ROOMS.map(r=>new T.Vector4(r.x,r.y,r.rx,r.ry))},uWay:{value:WAYS.map(w=>new T.Vector4(w[0],w[1],w[2],w[3]))},uWayB:{value:WAYS.map(w=>new T.Vector2(w[4],w[5]))},uOpen:{value:this.open},uDig:this.glow,uLamp:this.lamp}
    // 兩張皮：裡面那張順著洞凹進去；前面那張是平的切面，逐像素挖洞，洞緣才不會一格一格
    const soil=(front:boolean)=>patch(new T.MeshLambertMaterial({map:m.soil}),{key:front?'strata-front':'strata',uniforms,
      vertHead:SHAPE+'varying float vIn,vWarm,vDay;varying vec3 vNN;',
      vert:{beginnormal_vertex:`vec2 pp=position.xy;${front?'float h0=0.;vec3 objectNormal=vec3(0.,0.,1.);vNN=objectNormal;':`float e=.045,h0=hollow(pp,false),hx=hollow(pp+vec2(e,0.),false)-hollow(pp-vec2(e,0.),false),hy=hollow(pp+vec2(0.,e),false)-hollow(pp-vec2(0.,e),false);
        vec3 objectNormal=normalize(vec3(hx*2.1/(2.*e),hy*2.1/(2.*e),1.));vNN=objectNormal;`}`,
        begin_vertex:`vec3 transformed=vec3(pp,${front?'.07':'-2.1*h0+.05*wob(pp*2.3)*(1.-h0)'});vIn=h0;
        vWarm=0.;for(int i=0;i<${N};i++){vec2 q=(pp-uRoom[i].xy)/(uRoom[i].zw+.55);vWarm+=smoothstep(.35,1.,uOpen[i])*exp(-dot(q,q)*1.05);}
        vec2 a=pp-vec2(-4.0,-.1),b=pp-vec2(11.2,-.1);vDay=exp(-dot(a,a)*.24)+uOpen[3]*exp(-dot(b,b)*.24);`},
      fragHead:scanUniforms+(front?SHAPE:OPEN)+'uniform sampler2D soilN;uniform vec4 uDig,uLamp;varying float vWarm,vDay;'+
        (front?'\n#define vIn 0.0\n#define vNN vec3(0.,0.,1.)\n':'varying float vIn;varying vec3 vNN;'),
      frag:{map_fragment:`${front?'if(hollow(vWP.xy,true)>.004)discard;':''}
        vec3 w=vWP;
        ${front?'vec3 c=texture2D(map,w.xy*.21).rgb;':`
        vec3 an=abs(vNN);an=an*an*an;an/=an.x+an.y+an.z;
        // Keep the third axis at corners to avoid visible seams between projections.
        vec3 dx=dFdx(w),dy=dFdy(w),c=vec3(0.);
        an*=step(vec3(.008),an);an/=an.x+an.y+an.z;
        if(an.z>0.)c+=textureGrad(map,w.xy*.21,dx.xy*.21,dy.xy*.21).rgb*an.z;
        if(an.x>0.)c+=textureGrad(map,w.zy*.33,dx.zy*.33,dy.zy*.33).rgb*an.x;
        if(an.y>0.)c+=textureGrad(map,w.xz*.33,dx.xz*.33,dy.xz*.33).rgb*an.y;`}
        float n=texture2D(uNoise,w.xy*.045).r,f=texture2D(uNoise,w.xy*.31).g;
        vec2 sq=w.xy*.16+vec2(.04*n,.017*f);
        if(scanned>0.)c=mix(c,mix(texture2D(cracks,sq).rgb,texture2D(red,sq*.72).rgb,.27+.34*f),scanned*.85);
        float g=dot(c,vec3(.4,.45,.15));c=mix(vec3(g),c,.52)*vec3(1.30,1.06,.80);
        float layer=w.y+.57*(n-.5)+.18*sin(w.x*.64+w.y*.47)+.06*w.x*sin(w.y*.38);                                   // 表土暗、中間沙黃、深處偏灰褐
        c*=mix(vec3(1.),vec3(.52,.44,.38),smoothstep(-.75,-.05,layer));c*=mix(vec3(1.),vec3(1.18,1.10,.96),smoothstep(-2.6,-1.2,layer)*(1.-smoothstep(-1.1,-.3,layer)));c*=mix(vec3(1.),vec3(.76,.80,.84),1.-smoothstep(-7.2,-4.8,layer));
        // Sample irregular beds at different scales, with a broken gravel seam.
        vec2 bed=texture2D(uNoise,vec2(w.x*.018,layer*.19+.11*n)).rg;
        float seam=1.-smoothstep(.045,.18,abs(layer+3.06+.28*bed.g));
        c*=1.+(1.-vIn)*(.23*(bed.r-.5)+.13*(bed.g-.5)+seam*(f-.55)*.64);
        float rim=smoothstep(.005,.05,vIn)*(1.-smoothstep(.07,.20,vIn));c*=1.-.38*rim;    // 洞緣較濕、顏色深
        // Short, curved groups of grooves with a lit lip on the lower edge.
        vec2 rake=mat2(.83,.56,-.56,.83)*w.xy;
        float cut=sin(54.*rake.x+3.*sin(3.*rake.y)+f*3.);
        float claw=smoothstep(.51,.69,n)*smoothstep(.38,.64,f)*vIn;
        c*=1.+claw*(.18*smoothstep(.7,1.,-cut)-.42*smoothstep(.44,.93,cut));
        diffuseColor.rgb=c;`,
        lights_fragment_begin:`
        vec4 detail=vec4(0.);
        if(scanned<1.)detail=texture2D(soilN,vWP.xy*.21);
        if(scanned>0.)detail=mix(detail,texture2D(cracksN,sq),scanned);
        float shaft=exp(-pow(abs(vWP.x+4.06+vWP.y*.57)*1.58,2.))*smoothstep(-3.2,.1,vWP.y)
          +uOpen[3]*exp(-pow(abs(vWP.x-11.24-vWP.y*.42)*2.,2.))*smoothstep(-3.4,.1,vWP.y); vec3 nn=normalize(vNN+vec3((detail.rg-.5)*.95,0.));
        float key=.52+.48*max(0.,dot(nn,normalize(vec3(-.25,.62,.74)))),deep=1.-.19*vIn;
        vec3 warm=vec3(2.36,1.82,1.36)*min(vWarm,1.15)*uLamp.x,day=(uSunCol*.14+uHor*1.38)*(vDay*(.35+.65*vIn)+shaft*vIn*1.85);
        vec3 L=vec3(.20,.165,.145)*(1.-.35*vIn)+warm*(smoothstep(.03,.30,vIn)*.93+.07)*deep+day;
        vec2 q=(vWP.xy-uDig.xy)/vec2(uDig.z,uDig.z*.52);float mk=uDig.w*(1.-smoothstep(.55,1.15,length(q)+.16*sin(vWP.x*5.)*sin(vWP.y*6.)));
        reflectedLight.directDiffuse=diffuseColor.rgb*L*key*detail.a+L*.05*(1.-detail.b)*pow(max(0.,nn.z),12.);reflectedLight.indirectDiffuse=diffuseColor.rgb*vec3(1.6,1.0,.42)*mk*(.55+.35*sin(uTime*3.4));`}})
    const wall=new T.Mesh(new T.PlaneGeometry(38,13.4,330,118).translate(1.6,-6.35,0),soil(false));wall.frustumCulled=false;wall.renderOrder=8;root.add(wall)
    const face=new T.Mesh(new T.PlaneGeometry(38,13.4,60,22).translate(1.6,-6.35,0),soil(true));face.frustumCulled=false;face.renderOrder=7;root.add(face)
    // 切面以外也是土，寬螢幕才不會看到邊
    const black=new T.Mesh(new T.PlaneGeometry(90,40).translate(0,-32.9,.02),patch(new T.MeshBasicMaterial({color:0x140c08}),{key:'underground'}));root.add(black)
    // 埋在土裡的石頭
    const stone=this.stones=batch(root,rock(2,4),patch(new T.MeshLambertMaterial({map:m.clay,color:0x8d7663}),{key:'buried',frag:{normal_fragment_maps:'vec3 dust=texture2D(uND,vMapUv*1.8).rgb;normal=normalize(normal+vec3((dust.rg-.5)*.44,0.));',lights_fragment_begin:'float bk=.26+.74*max(0.,normal.y*.55+normal.z*.45);reflectedLight.indirectDiffuse=diffuseColor.rgb*bk*(.35+.14*dust.b);'}}),90)
    stone.userData.scan='buried'
    // Behind the cut plane, so the same excavation naturally reveals them.
    for(const r of ROOMS)for(let i=0;i<4;i++){
      const s=.057+.114*R()**2,x=r.x+(R()-.5)*r.rx*1.32
      put(stone,x,r.y+(.51*R()-.28)*r.ry,-2.06,s*1.4,s*.83,s,0,R()*3)
    }
    function inPassage(x:number,y:number,pad:number){
      return ROOMS.some(r=>((x-r.x)/(r.rx+pad))**2+((y-r.y)/(r.ry+pad))**2<1)||WAYS.some(w=>{
        const dx=w[2]-w[0],dy=w[3]-w[1],t=Math.max(0,Math.min(1,((x-w[0])*dx+(y-w[1])*dy)/(dx*dx+dy*dy)))
        return Math.hypot(x-w[0]-dx*t,y-w[1]-dy*t)<w[4]+pad
      })
    }
    for(let i=0;i<150&&stone.count<62;i++){
      const x=R()*34-15,y=-.5-R()*11,s=.06+R()**3*.34
      if(!inPassage(x,y,.6))put(stone,x,y,.0,s*1.3,s*.85,s*.6,0,R()*3)
    }
    // A discontinuous gravel bed in the cut face, kept clear of the tunnels.
    const gravel=rng(123)
    for(let i=0;i<85&&stone.count<90;i++){
      const x=-9+i*.26+gravel()*.19,y=-3.46+.052*x+.17*Math.sin(.64*x)+(gravel()-.5)*.19
      if(inPassage(x,y,.21)||gravel()<.24)continue
      const s=.045+.088*gravel()
      put(stone,x,y,.067,s*1.32,s*.62,s*.72,0,(gravel()-.5)*.72)
    }
    // 從地表垂下來的樹根
    const roots=new T.Mesh(rootlets(R),natural(m.bark,0x8a6a50));root.add(roots)
    // 地表：草、灌木、遠樹，讓人知道家在草原底下
    const grass=batch(root,upright(.95),bushCard(m.grass),120),bush=batch(root,upright(.92),bushCard(m.bush),10),far=batch(root,upright(1),treeCard(m.tree),9)
    for(let i=0;i<120;i++){const x=R()*38-17.5;if(Math.abs(x+4.3)<.8||Math.abs(x-11.4)<.8)continue;const h=.8+R()*1.6,z=-.15-R()*4;put(grass,x,.24-h*.10,z,h,h,h,(R()-.5)*.9)}
    for(let i=0;i<10;i++){const h=1+R()*1.2;put(bush,R()*36-16,.2,-1.5-R()*3,h,h,h,R()-.5)}
    for(let i=0;i<9;i++){const h=5+R()*5;put(far,i*5-19+R()*3,-.2,-13-R()*14,h*1.4,h,h*1.4)}
    const turf=new T.Mesh(new T.PlaneGeometry(90,30).rotateX(-Math.PI/2).translate(0,.30,-15.4),natural(m.sand,0xb99878));root.add(turf)
    const nest=ROOMS[2]
    const straw=batch(root,new T.CylinderGeometry(.004,.014,1,3,2),patch(new T.MeshLambertMaterial({color:0xe4b769}),{key:'nest',
      frag:{lights_fragment_begin:'reflectedLight.indirectDiffuse=diffuseColor.rgb*vec3(1.,.78,.51)*(.65+.4*normal.y);'}}),128)
    for(let i=0;i<128;i++){
      const u=R()*2-1
      put(straw,nest.x+u*1.25,nest.f+.072+R()*.055+u*u*.085,-.41-R()*.68,1,.23+R()*.54,1,R()*2.2,1.26+R()*.58)
    }
    this.straw=straw
    this.eyes=batch(root,new T.SphereGeometry(.015,5,4),patch(new T.MeshBasicMaterial({color:0xffefba}),{key:'eyes'}),40);this.eyes.frustumCulled=false
  }
  /** dt 秒內往目標挖；open 有變就會自己動 */
  tick(dt:number){for(let i=0;i<N;i++){const d=this.want[i]-this.open[i];this.open[i]=Math.abs(d)<.002?this.want[i]:this.open[i]+d*(1-Math.exp(-7*dt))}}
  update(g:Game,h:Herd,dt=1/60){
    this.root.visible=g.den;if(!g.den)return
    this.tick(dt);this.straw.visible=this.open[2]>.94;const k=this.mark;if(k>=0)this.glow.value.set(ROOMS[k].x,ROOMS[k].y,ROOMS[k].rx,1);else this.glow.value.w=0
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
      // Recurse after the parent strip so its triangle indices stay contiguous.
      if(depth&&i>2&&i<8&&R()<.42)branches.push([a,b,c,len*(.22+R()*.25),w*.55,t+(R()-.5)*2.4,depth-1])
      t+=(R()-.5)*.55;a+=t*len/n*.6;b-=len/n;c+=(R()-.5)*.03}
  }
  const branches:Parameters<typeof strand>[]=[]
  for(const r of ROOMS){
    const x=r.x+(.13+.44*R())*r.rx*(R()<.5?-1:1)
    strand(x,r.y+r.ry,-1.62,r.ry*.82,.034,(R()-.5)*.76,1)
  }
  for(let i=0;i<17;i++){const x=i*2.1-15+R()*1.4;if(Math.abs(x+4.1)<1.1||Math.abs(x-11.2)<1.1)continue;strand(x,.32,.115,.91+R()*1.65,.038+R()*.034,(R()-.5)*.8,2)}
  for(const args of branches)strand(...args)
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(Nn,3));g.setAttribute('uv',new T.Float32BufferAttribute(Q,2));g.setIndex(I);return g
}
