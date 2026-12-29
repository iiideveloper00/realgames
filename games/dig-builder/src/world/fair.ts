import { Vector3 } from '@babylonjs/core/Maths/math.vector';
import { Color3 } from '@babylonjs/core/Maths/math.color';
import { PBRMaterial } from '@babylonjs/core/Materials/PBR/pbrMaterial';
import type { Mesh } from '@babylonjs/core/Meshes/mesh';
import type { Game } from '../game/game';
import { Track, tau } from '../game/track';
import { Geo, SURF as S, type V3 } from '../geo/build';
import { inFrames, lerp, rng, smooth } from '../core/util';
import { Masonry, stoneUV } from './breakyard';
import { Sea, fireX, fireZ } from './sea';

const steel={...S.steel,m:.64,r:.35}, teal={...S.girder,c:[.026,.18,.21] as V3};
const fireColors:V3[]=[[1,.24,.008],[.006,.53,1],[1,.008,.18]];
const hub=12, wz=8, R=9, span=tau/6;
const xyz=(p:Vector3,h=0):V3=>[p.x,p.y+h,p.z];

// 以弧長為 X 軸製作標準節段。兩根跑軌下方是三角箱桁架，接頭加套管與鎖片。
function segment(length:number) {
  const a=new Geo(); a.plain=2;
  const step=length/6;
  for(let j=0;j<6;j++){
    const x=j*step;
    a.rod([x,-.56,0],[x+step,-.56,0],.135,S.girder,8);
    a.rod([x,-.09,-.65],[x,-.09,.65],.067,S.orange,6);
    for(const s of [-1,1]){
      const z=s*.61;
      a.rod([x,0,z],[x+step,0,z],.094,steel,9);
      a.rod([x,-.1,z],[x,-.56,0],.06,S.red,6);
      a.rod([x,-.56,0],[x+step,-.1,z],.04,S.girder,5);
      if(!j){
        a.rod([0,0,z],[.15,0,z],.111,S.worn,10);
        a.box(.19,.17,.12,S.yellow,0,{p:[.1,-.15,z]});
        a.bolts([[.1,-.15,z+s*.065]],.047,'z');
      }
    }
  }
  return a;
}

function chair(i:number){
  const a=new Geo(), paint=[S.red,teal,S.yellow,S.blue][i%4]; a.plain=1;
  a.lathe([[.53,-1.9],[.84,-1.57],[.86,-1.25],[.81,-1.18]],10,paint,{});
  a.lathe([[.8,-1.18],[.76,-.65]],10,S.glassf,{});
  a.lathe([[.85,-.65],[.91,-.55],[.68,-.37],[.17,-.29]],10,paint,{});
  for(let j=0;j<5;j++){
    const x=.8*Math.cos(j*tau/5),z=.8*Math.sin(j*tau/5);
    a.rod([x,-1.26,z],[x,-.57,z],.047,S.white,5);
  }
  a.rod([0,-.4,0],[0,.08,0],.096,S.track);
  return a;
}
function car(){
  const a=new Geo(); a.plain=1;
  a.box(1.44,.32,2.08,S.girder,.09,{p:[0,.34,0]});
  a.box(1.53,.49,.61,S.red,.12,{p:[0,.69,.89],r:[.25,0,0]});
  a.box(1.42,.075,.56,S.yellow,.03,{p:[0,.95,.93],r:[.25,0,0]});
  for(const s of [-1,1]){
    for(const z of [-.65,.62]) a.cylX(.18,.18,S.rubber,{p:[s*.61,.19,z]},12);
    a.box(.14,.52,1.88,S.red,.055,{p:[s*.73,.62,0]});
    a.box(.61,.82,.23,S.seat,.08,{p:[s*.34,.94,-.77],r:[-.16,0,0]});
    a.rod([s*.64,.63,.32],[s*.54,1.02,.87],.047,S.chrome,8);
  }
  a.rod([-.56,1.02,.87],[.56,1.02,.87],.072,S.rubber,10);
  a.rod([-.35,1.02,.87],[.35,1.02,.87],.076,S.yellow,10);
  return a;
}

export class Fair {
  readonly meshes:Mesh[]=[];
  private hidden:Mesh[]=[];
  private mat:PBRMaterial;
  private glow:PBRMaterial[]=[];
  private lamps:Mesh[]=[];
  private rails:Mesh[]=[];
  private feet:Mesh[]=[];
  private sectors:Mesh[]=[];
  private seats:Mesh[]=[];
  private rim?:Mesh;
  private fireworks:Mesh[]=[];
  private base?:Mesh;
  private ocean?:Sea;
  private cart!:Mesh;
  private coach!:Mesh;
  private hands!:Mesh;
  private gates:Mesh[]=[];
  private bulbs:Mesh[]=[];
  private cable!:Mesh;
  private spark!:Mesh;
  private template:Geo;
  private len:number;
  private coords:Float32Array;
  private scratch=new Vector3();
  private head=new Vector3();
  descent=0;
  bank=0;
  private wheelAngle=0;
  private guests:Game['crowd']['people']=[];
  constructor(readonly g:Game,readonly track:Track) {
    const m=this.mat=new PBRMaterial('parkSteel',g.scene);
    m.albedoTexture=g.ctx.dirt.albedoTexture; m.bumpTexture=g.ctx.dirt.bumpTexture;
    m.metallic=0; m.roughness=.68; m.maxSimultaneousLights=1;
    new Masonry(m);
    for(const c of [[1,.32,.038],[.024,.53,1],[1,.035,.19]]){
      const l=new PBRMaterial('marquee',g.scene);
      l.albedoColor=Color3.Black();
      l.emissiveColor=new Color3(c[0]*3,c[1]*3,c[2]*3);
      l.unlit=true; this.glow.push(l);
    }
    this.len=tau*track.radius/track.n;
    this.template=segment(this.len);
    this.coords=new Float32Array(this.template.pos.length);
  }
  private mesh(a:Geo,name:string,light=-1){
    const m=a.mesh(name,this.g.scene,light<0?this.mat:this.glow[light]);
    m.setVerticesData('uv',stoneUV(a,0));
    if(light<0){m.receiveShadows=true; this.g.ctx.cast(m);}
    this.meshes.push(m);
    return m;
  }
  async build() {
    const {g,track:t}=this,s=g.ter.soil, rand=rng(1291+t.day);
    for(const k of ['siteg','board','bp']){
      const m=g.scene.getMeshByName(k) as Mesh|null;
      if(m?.isEnabled()){m.setEnabled(false);this.hidden.push(m);}
    }
    if(t.sea){
      g.water.site(3);
      const sea=this.ocean=new Sea(g.scene,g.ter,g.scn.wn);
      sea.chart(24); sea.mesh.setEnabled(true); sea.plugin.chop=.77;
      const sparks=new PBRMaterial('sparks',g.scene);
      sparks.unlit=true; sparks.directIntensity=5; this.glow.push(sparks);
    }
    // 施工台地向外漸接原河谷與港灣。潮線穿過北側橋腳，遠處仍用原地形。
    await inFrames('parkShore',s.S,j=>{
      const z=s.oz+j*s.cell;
      for(let i=0;i<s.S;i++){
        const k=j*s.S+i,x=s.ox+i*s.cell, d=Math.hypot(x,z+2);
        const bank=t.sea?16.4+1.5*Math.sin(x*.4)+.65*Math.cos(x*.91):9.1+Math.sin(.6*x);
        const flat=t.sea?1.18:.26;
        const h=flat+.22*Math.sin(x*.82+z*.4)*smooth(10,18,d);
        const f=smooth(t.sea?34:26,t.sea?30:22,d)*smooth(bank+1,bank-3,z);
        s.h[k]=s.o[k]=lerp(s.h[k],h,f);
      }
    });
    s.touchAll();
    const trees=[];
    for(let j=0;j<23;j++){
      const x=(j%2?1:-1)*(t.radius+3+rand()*4),z=-19+rand()*21;
      trees.push({x,z,y:g.ter.groundAt(x,z)-.18,s:.53+rand()*.5,r:rand()*6,k:j%3});
    }
    g.scn.own(trees);
    this.station();
    const sling=new Geo();
    for(const x of [-1.2,1.2]) for(const s of [-1,1]){
      sling.rod([x,0,s*.61],[0,1.85,0],.028,S.cable,5);
      sling.rod([x,-.1,s*.61],[x,.13,s*.61],.074,S.yellow,6);
    }
    this.cable=this.mesh(sling,'bridle'); this.cable.setEnabled(false);
    const burst=new Geo();
    for(let i=0;i<34;i++){
      const x=rand()-.5,y=rand()*.6,z=rand()-.5;
      burst.rod([x,y,z],[x*1.24,y*1.3,z*1.22],.012,S.lampw,3);
    }
    this.spark=this.mesh(burst,'weld',0);this.spark.setEnabled(false);
    this.cart=this.mesh(car(),'ride'); this.cart.setEnabled(false);
    // 後排的一大一小和入口等候的親子呼應。車廂分別沿軌道轉向。
    const coach=car();
    for(const side of [-1,1]){
      const x=side*.34, h=side<0?1.48:1.27, shirt=side<0?S.blue:S.yellow;
      coach.lathe([[.18,.6],[.22,h-.21],[.12,h-.1]],8,shirt,{p:[x,0,-.37]});
      coach.lathe([[.07,-.14],[.155,-.06],[.147,.11],[.08,.155]],10,S.skin,{p:[x,h,-.3]});
      coach.lathe([[.163,0],[.154,.1],[.091,.16],[0,.18]],10,S.charcoal,{p:[x,h+.02,-.32]});
      for(const s of [-1,1]){
        coach.rod([x+s*.17,h-.24,-.35],[x+s*.21,1,.08],.063,shirt,7);
        coach.rod([x+s*.21,1,.08],[x+s*.19,1.02,.45],.046,S.skin,7);
      }
    }
    // 手臂和乘客視點都用前車的局部座標。車頭已有實體安全桿。
    const arms=new Geo(); arms.plain=1;
    // 每節指骨沿兩關節連線放置，圓頭稍微交疊，彎曲時也沒有切面。
    const finger=(points:V3[],r:number)=>{
      for(let i=1;i<points.length;i++){
        const p=points[i-1],q=points[i],dx=q[0]-p[0],dy=q[1]-p[1],dz=q[2]-p[2];
        const h=Math.hypot(dx,dy,dz),a=r*(1-.09*(i-1)),b=a*.91;
        arms.lathe([[0,-a],[a*.78,-a*.64],[a,0],[b,h],[b*.78,h+b*.64],[0,h+b]],8,S.skin,
          {p,r:[Math.atan2(dz,dy),0,-Math.atan2(dx,Math.hypot(dy,dz))]},false);
      }
    };
    for(const s of [-1,1]){
      const p=(x:number,y:number,z=0):V3=>[s*(.54+x),1.398+y,.66+z];
      arms.rod(p(.026,-.31,-.14),p(.016,-.104,-.038),.052,S.blue,12,.043);
      arms.rod(p(.017,-.12,-.045),p(.016,-.103,-.037),.046,S.yellow,12);
      arms.rod(p(.016,-.12,-.045),p(0,-.024),.036,S.skin,12,.024);
      arms.lathe([[.021,-.045],[.035,-.025],[.044,.008],[.042,.029],[.031,.041],[0,.046]],
        14,S.skin,{p:p(0,0),s:[1,1,.54]});
      for(let i=0;i<4;i++){
        const x=(i-1.5)*.02,h=[.076,.086,.079,.059][i],spread=(i-1.4)*.014;
        finger([p(x,.03),p(x+spread*.5,.03+h*.45,.002),
          p(x+spread*.82,.03+h*.78,.009),p(x+spread,.03+h,.022)],i===3?.009:.0105);
      }
      finger([p(-.022,-.014,.005),p(-.052,.008,.016),p(-.067,.036,.029)],.015);
    }
    this.hands=this.mesh(arms,'hands');this.hands.parent=this.cart;this.hands.setEnabled(false);
    this.coach=this.mesh(coach,'family');this.coach.setEnabled(false);
    if(t.sea) for(let k=0;k<3;k++){
      const bulbs=new Geo(); bulbs.plain=2;
      for(let j=0;j<t.n;j++)for(const side of [-1,1]){
        bulbs.box(.24,.19,.22,S.lampw,0,{p:[0,0,side*.77]});
      }
      const light=this.mesh(bulbs,'railLamps',k);
      light.setVerticesData('position',new Float32Array(bulbs.pos),true);
      light.setEnabled(false);this.bulbs.push(light);
      const rays=new Geo(); rays.plain=2;
      for(let j=0;j<42;j++){
        const a=tau*j/42, r=j%2?.62+rand()*.19:.92+rand()*.12;
        const point=(d:number):V3=>[d*Math.cos(a),d*Math.sin(a),.17*Math.sin(7*a)];
        const color={...S.lampw,c:fireColors[j%3?k:(k+1)%3]};
        rays.rod(point(r-.23),point(r),.008,color,4,.026);
        rays.rod(point(r-.33),point(r-.28),.014,j%2?S.lampw:color,4);
      }
      const fire=this.mesh(rays,'fireworks',3);
      fire.setEnabled(false);this.fireworks.push(fire);
    }
    await inFrames('track',t.n,i=>{
      const m=this.mesh(this.template,'track');
      m.setVerticesData('position',new Float32Array(this.template.pos),true);
      m.setVerticesData('normal',new Float32Array(this.template.nor),true);
      m.setEnabled(false); this.rails.push(m);
      const a=new Geo(); a.plain=2;
      // 預留水下樁長。鎖定時只改柱頂高度，底座仍貼地。
      for(const side of [-1,1]){
        const z=side*.92;
        a.rod([0,-1,z],[0,0,side*.44],.129,teal,8);
        a.rod([0,-.94,z],[0,-.12,-side*.48],.046,steel,5);
      }
      a.box(.45,.035,1.21,S.girder,0,{p:[0,-.012,0]});
      const leg=this.mesh(a,'trestle');
      leg.scaling.y=2;leg.computeWorldMatrix(true);leg.setEnabled(false);this.feet.push(leg);
      if(i<t.route.length)this.fit(i);
    });
    if(t.sea) this.wheel();
    g.m.crane.resetArm();
    g.hud.flag('rescue',true);
  }
  private station(){
    const {track:t,g}=this,a=new Geo(),b=new Geo(), z=-2-t.radius, y=t.sea?1.18:.26;
    a.plain=1; b.plain=2;
    for(const side of [-1,1]){
      for(let j=0;j<20;j++){
        const x=(j-9.5)*.34;
        a.box(.332,.16,1.54,j%4?S.wood:S.bark,.008,{p:[x,3.16,z+side*1.93]});
      }
      for(const x of [-3,0,3]){
        const h=z+side*2.5;
        a.rod([x,y-.32,h],[x,4.3,h],.09,teal,8);
        a.rod([x,y,h],[x+1,3.12,h],.052,steel);
        a.box(.43,.28,.46,S.concrete2,.03,{p:[x,y+.06,h]});
      }
      a.rod([-3,4.3,z+side*2.5],[3,4.3,z+side*2.5],.053,S.worn);
      for(let i=0;i<6;i++){
        const x=side*(3.7+i*1.61), h=(t.sea?-13.7:-10.5)+.036*x*x;
        a.rod([x,y-.33,h],[x,y+3.45,h],.077,teal);
        if(i===5)continue;
        for(let j=0;j<7;j++){
          const u=j/7,v=x+side*1.61*u;
          b.box(.094,.17,.094,S.lampw,0,{p:[v,y+3.45-.27*Math.sin(u*Math.PI),(t.sea?-13.7:-10.5)+.036*v*v]});
        }
        a.hose([x,y+3.5,h],[x+1.61*side,y+3.5,(t.sea?-13.7:-10.5)+.036*(x+1.61*side)**2],[0,-.27,0],.021,5,S.cable);
      }
    }
    for(let j=0;j<12;j++){
      const x=-3+j*.31;
      a.box(.33,.16,1.26,S.wood,.012,{p:[x,lerp(y,3.16,(j+1)/12),z+3.32]});
    }
    // 售票亭的折面篷布、窗框、販售檯與低檐燈串。
    for(const side of [-1,1]) for(let j=0;j<(t.sea?3:1);j++){
      const x=side*(t.sea?10.8:8.6)+j*.6, zz=-6+j*5.2, base=g.ter.groundAt(x,zz);
      a.box(3,.98,2.48,teal,.05,{p:[x,base+.42,zz]});
      a.box(3.36,.1,2.78,S.wood,.025,{p:[x,base+.95,zz]});
      if(t.sea){
        b.box(2.68,1.14,.16,S.lampa,0,{p:[x,base+1.61,zz+.87]});
        b.box(3.34,.12,2.81,S.lampa,0,{p:[x,base+.85,zz]});
      }
      for(const k of [-1,1])for(const v of [-1,1])a.rod([x+k*1.38,base,zz+v*1.13],[x+k*1.38,base+2.53,zz+v*1.13],.068,S.white);
      for(let i=0;i<8;i++)for(const k of [-1,1]){
        const u=x+(i-3.5)*.47;
        a.box(.47,.091,1.85,i%2?S.white:j%2?S.blue:S.girder,0,{p:[u,base+2.87,zz+k*.81],r:[k*.48,0,0]});
        b.box(.12,.16,.1,S.lampa,0,{p:[u,base+2.28,zz+k*1.57]});
      }
    }
    // 入場拱門下方分成兩條走道，兩扇門往內開，讓親子先進場。
    const entry=z-3.8;
    for(const k of [-1,1]){
      const x=k*4.1;
      a.box(.54,4.65,.65,teal,.058,{p:[x,y+2.2,entry]});
      a.box(.86,.46,.94,S.concrete,.043,{p:[x,y+.19,entry]});
      const leaf=new Geo();leaf.plain=2;
      for(let j=0;j<13;j++){
        const dx=-k*(.18+j*.304);
        leaf.rod([dx,.12,0],[dx,1.44,0],.032,teal,6);
      }
      for(const dy of [.3,1.31])leaf.rod([0,dy,0],[-k*4,dy,0],.054,S.yellow,7);
      const m=this.mesh(leaf,'gate');m.position.set(x,y,entry);this.gates.push(m);
    }
    for(let j=0;j<20;j++){
      const x=j*.41-4.1,h=(v:number)=>y+4.42+1.16*Math.cos(v*.383);
      a.rod([x,h(x),entry],[x+.41,h(x+.41),entry],.21,S.girder,8);
      b.box(.12,.12,.12,S.lampw,0,{p:[x,h(x),entry-.21]});
    }
    this.mesh(a,'midway');
    const fairy=this.mesh(b,'festoon',0); fairy.setEnabled(false); this.lamps.push(fairy);
    for(let i=0;i<(t.sea?26:6);i++){
      const side=i%2?1:-1, x=side*(.51+(i*7%9)*.32);
      const p=g.crowd.person([[x,z-4.7-Math.floor(i/4)*.56],[x+.28,z+4],[side*(5+i%3),-7],[side*6,-4+i%6]],false,
        {s:i%4===1?.63:.91+(i%3)*.047,yaw:0,wait:9999,on:i<2});
      this.guests.push(p);
      if(i>=2)g.crowd.people.pop();
    }
  }
  private wheel(){
    const base=new Geo(), bulbs=new Geo(), colors=[new Geo(),new Geo(),new Geo()];
    for(const s of [-1,1]) for(const k of [-1,1]){
      const x=k*5.3,z=wz+s*2.35;
      base.box(1.75,1.12,1.55,S.concrete,.09,{p:[x,1.38,z]});
      base.rod([x,1.8,z],[0,hub,wz+s*1.42],.34,S.white,10,.23);
      base.rod([x,2,z],[-x*.6,5.9,z-s*.33],.115,teal,7);
    }
    base.rod([0,hub,wz-1.9],[0,hub,wz+1.9],.75,S.red,16);
    this.base=this.mesh(base,'axle');this.base.setEnabled(false);
    for(let j=0;j<6;j++){
      const a=new Geo();
      for(let k=0;k<8;k++){
        const u=span*(j+k/8),v=u+span/8;
        const p=(q:number,d:number,z:number):V3=>[d*Math.cos(q),d*Math.sin(q),z];
        for(const s of [-1,1]){
          const z=s*.74;
          a.rod(p(u,R,z),p(v,R,z),.099,S.white,7);
          a.rod(p(u,R-.6,z),p(v,R-.6,z),.067,teal,6);
          a.rod(p(u,k%2?R:R-.6,z),p(v,k%2?R-.6:R,z),.054,S.red,5);
          if(k%2===0)a.rod(p(u,.36,-z),p(u,R-.56,z),.037,S.steel,5);
          const glow=colors[(j*4+Math.floor(k/2))%3];
          glow.rod(p(u,R+.025,z*1.2),p(u+.108,R+.025,z*1.2),.122,S.lampw,5);
          bulbs.rod(p(u,R-.6,z*1.2),p(v,R-.6,z*1.2),.072,S.lampw,5);
          if(k%2===0)glow.rod(p(u,.78,z*1.25),p(u,R-.66,z*1.25),.094,S.lampw,5);
          if(k%4===0){
            a.rod(p(u,R,z),p(u,R,-z),.1,S.track,6);
          }
        }
      }
      const m=this.mesh(a,'rim');m.setEnabled(false);this.sectors.push(m);
      for(let i=0;i<2;i++){
        const cabin=this.mesh(chair(j*2+i),'gondola'); cabin.setEnabled(false); this.seats.push(cabin);
      }
    }
    this.rim=this.mesh(bulbs,'wheelLights',1);this.rim.position.set(0,hub,wz);this.rim.setEnabled(false);
    colors.forEach((a,k)=>{this.mesh(a,'spokes',k).parent=this.rim!;});
  }
  fit(i:number){
    const t=this.track, m=this.rails[i], p=this.scratch, raw=this.template.pos, dst=this.coords;
    const n=this.template.nor, normals=new Float32Array(n.length);
    const grade=(t.levels[i+1]-t.levels[i])*t.lift/this.len;
    const lateral=(t.bends[i]-t.bends[i+1])/this.len;
    for(let j=0;j<raw.length;j+=3){
      const u=i+raw[j]/this.len, a=u*tau/t.n;
      t.sample(u,p,-raw[j+2]);
      dst[j]=p.x;dst[j+1]=p.y+raw[j+1];dst[j+2]=p.z;
      // 以變形的反轉置矩陣修正坡面法線，讓鋼管的高光沿坡走。
      const q=u-i, slope=6*q*(1-q);
      const nx=n[j]-slope*(grade*n[j+1]+lateral*n[j+2]);
      const inv=1/(Math.hypot(nx,n[j+1],n[j+2])||1);
      normals[j]=(Math.cos(a)*nx-Math.sin(a)*n[j+2])*inv;
      normals[j+1]=n[j+1]*inv;normals[j+2]=(Math.sin(a)*nx+Math.cos(a)*n[j+2])*inv;
    }
    // 一節一份位置緩衝，還原 WebGL context 時不可共用最後一節。
    m.updateVerticesData('position',dst.slice(),true);
    m.updateVerticesData('normal',normals);
    m.setEnabled(true);
    const f=this.feet[i];t.sample(i,p);
    const y=this.g.ter.groundAt(p.x,p.z);
    f.position.set(p.x,p.y-.59,p.z); f.scaling.y=Math.max(.45,p.y-y-.42);
    f.rotation.y=-i*tau/t.n; f.setEnabled(true);
    if(i===t.n-1) this.bulbs.forEach((m,k)=>{
      const positions=m.getVerticesData('position')!;
      const stride=positions.length/t.n;
      for(let l=0;l<t.n;l++){
        const u=l+k/3,a=u*tau/t.n,q=t.sample(u,this.scratch);
        for(let j=l*stride;j<(l+1)*stride;j+=3){
          const z=positions[j+2];
          positions[j]+=q.x-z*Math.sin(a); positions[j+1]+=q.y-.12; positions[j+2]=q.z+z*Math.cos(a);
        }
      }
      m.updateVerticesData('position',positions,true);
    });
  }
  wheelPoint(i:number,p:Vector3){
    const a=(i+.5)*span;
    return p.set(7*Math.cos(a),hub+7*Math.sin(a),wz);
  }
  wheelPose(n:number,extra=-1,u=0){
    this.base?.setEnabled(n>0 || extra>=0);
    for(let i=0;i<this.sectors.length;i++){
      const m=this.sectors[i],on=i<n || i===extra, lift=i===extra?u:0;
      m.setEnabled(on); m.position.set(0,hub+lift,wz); m.rotation.z=this.wheelAngle;
      for(let j=0;j<2;j++){
        const index=i*2+j, seat=this.seats[index],a=index*tau/12+this.wheelAngle;
        seat.setEnabled(on);
        seat.position.set(R*Math.cos(a),hub+R*Math.sin(a)+lift,wz);
      }
    }
    if(this.rim)this.rim.rotation.z=this.wheelAngle;
  }
  pose(i:number,wheel:boolean,u:number,aim:Vector3) {
    const {g,track:t}=this;
    const up=smooth(0,.29,u), drop=smooth(.38,.75,u), off=smooth(.8,1,u);
    const rise=(2.1+up*2.5)*(1-drop), drift=(1-smooth(.19,.64,u))*(wheel?0:3.45);
    const a=(i+.5)*tau/t.n,dx=-drift*Math.sin(a),dz=drift*Math.cos(a);
    if(wheel)this.wheelPose(i,i,rise);
    else this.rails[i].position.set(dx,rise,dz);
    const x=aim.x+dx,y=aim.y+rise,z=aim.z+dz;
    this.cable.setEnabled(u<.82);
    this.cable.position.set(x,y,z);this.cable.rotation.y=wheel?0:-a;
    g.m.crane.railPose(x,y+2.32+off*2.5,z);
    const flash=(u-.75)*9;
    this.spark.setEnabled(flash>=0 && flash<1);
    if(flash>=0){
      this.spark.position.set(x,y+.14-flash*flash*.45,z);
      this.spark.scaling.setAll(.2+flash*2.4);
    }
  }
  opening(dt:number,night:number,at:number,after=-1){
    const {track:t,g}=this;
    this.gates[0].rotation.y=-1.55*smooth(.2,2,after);
    this.gates[1].rotation.y=-this.gates[0].rotation.y;
    this.coach.setEnabled(true);
    t.sample(at-.65,this.coach.position);t.sample(at-.49,this.head);
    const q=this.coach.position;
    this.coach.rotation.y=Math.atan2(this.head.x-q.x,this.head.z-q.z);
    this.coach.rotation.x=-Math.atan2(this.head.y-q.y,.16*this.len)*.72;
    this.cart.setEnabled(true);
    t.sample(at,this.cart.position);
    // 跨過接縫取前後切線，避免進入直軌時突然甩頭。
    const a=at*tau/t.n, p=t.sample(at-.76,this.scratch), h=t.sample(at+.76,this.head);
    const radial=(h.x-p.x)*Math.sin(a)-(h.z-p.z)*Math.cos(a);
    this.cart.rotation.y=Math.PI/2-a+.41*Math.atan2(radial,1.52*this.len);
    this.cart.rotation.x=-Math.atan2(h.y-p.y,1.52*this.len)*.74;
    this.descent=smooth(.025,.26,this.cart.rotation.x);
    this.bank=(.044+.055*Math.sin(a*2)+.048*radial)*smooth(0,1,at)*smooth(t.n,t.n-1,at);
    this.hands.position.set(-.08*this.bank,(.006+.006*this.descent)*Math.sin(at*tau),0);
    this.hands.rotation.z=.013*Math.sin(at*3.7);
    if(t.sea){
      this.wheelAngle+=dt*.105; this.wheelPose(6);
      g.sky.dusk?.(night);
      // 暖色補光留住背光坡面和樹冠的細節，不增加動態光源或陰影。
      g.ter.mat?.emissiveColor.set(.065*night,.031*night,.009*night);
      g.scn.cards?.emissiveColor.set(.048*night,.026*night,.006*night);
      this.ocean!.plugin.night=night;
      if(night>.18)this.rim!.setEnabled(true);
      if(night>.32)for(const m of this.lamps)m.setEnabled(true);
      for(let i=0;i<this.bulbs.length;i++)this.bulbs[i].setEnabled(night>.4+i*.14);
      for(let i=0;i<this.fireworks.length;i++){
        const fire=this.fireworks[i], u=(after+i*1.07)%3.2;
        fire.setEnabled(after>3 && u<2.45);
        this.ocean!.plugin.bursts[i]=fire.isEnabled()?smooth(0,.42,u)*smooth(2.45,1.6,u):0;
        if(!fire.isEnabled())continue;
        fire.position.set(fireX[i],(i===2?22:19)-u*u*.68,fireZ);
        fire.scaling.setAll(.3+22.5*(1-Math.exp(-2*u)));
      }
    }
  }
  admit(){
    for(let i=0;i<this.guests.length;i++){
      const p=this.guests[i];if(i>=2)this.g.crowd.people.push(p);p.on=true;p.i=1;p.wait=.14*i;p.wave=1.5+i*.04;
    }
    this.g.crowd.cheer(3);
  }
  ride(at:number,eye:Vector3,look:Vector3) {
    const world=this.cart.computeWorldMatrix(true);
    Vector3.TransformCoordinatesFromFloatsToRef(0,1.74,.04,world,eye);
    Vector3.TransformCoordinatesFromFloatsToRef(0,1.74-4*Math.tan(.2-.08*this.descent),4.04,world,look);
    this.hands.setEnabled(at<this.track.n);
  }
  dispose(){
    for(const m of this.meshes)m.dispose();
    for(const m of this.hidden)m.setEnabled(true);
    this.mat.dispose();for(const l of this.glow)l.dispose();
    if(this.ocean){
      this.g.ter.mat?.emissiveColor.set(0,0,0);
      this.g.scn.cards?.emissiveColor.set(0,0,0);
      this.ocean.dispose();this.g.water.site(1);
    }
    this.g.scn.own([]); this.g.hud.flag('rescue',false);
  }
}
