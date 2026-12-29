import { Vector3 } from '@babylonjs/core/Maths/math.vector';
import { PBRMaterial } from '@babylonjs/core/Materials/PBR/pbrMaterial';
import type { Mesh } from '@babylonjs/core/Meshes/mesh';
import { Geo, SURF as S, type Surf, type V3 } from '../geo/build';
import { clamp, lerp, rng, smooth, wrapPi, inFrames } from '../core/util';
import type { Game } from '../game/game';
import { Masonry, stoneUV } from './breakyard';
import { yardHouse } from './shops';
import { world } from './terrainMat';

const Y=.16, deck=Y+.12;
const shale:Surf={...S.concrete2,c:[.18,.204,.208]}, earth:Surf={...S.bark,c:[.23,.115,.052]};
// 不同斷面共用稜線，底部埋進坡面。向下的面和近地碎石壓暗。
function rock(g:Geo,r:()=>number,x:number,y:number,z:number,w:number,h:number,d:number,s:Surf) {
  const rings:number[][]=[], n=w<.45?5:9, phase=r()*6;
  const outline=Array.from({length:n},()=>.59+r()*.57);
  const cut=r()*.71-.355, offset=r()*.6-.3;
  for(let j=0;j<5;j++){
    const ring:number[]=[]; rings.push(ring);
    for(let i=0;i<n;i++){
      const a=phase+i*2*Math.PI/n+j*.09, c=Math.cos(a), b=Math.sin(a), t=j/4;
      const k=outline[i]*[.74,1,.97,.76,0][j]*(.89+.19*r());
      ring.push(g.vert([x+w*(c*k+offset*t),y+h*(2*t-1+cut*c*k+(j && j<4?r()*.32-.16:0)),z+d*b*k],
        [c*k-cut*.52,2*t-.86,b*k],s,0,.43+.53*t));
    }
    if(j) for(let i=0;i<n;i++){
      const a=rings[j-1],b=(i+1)%n;
      if(j===4) g.tri(a[i],ring[i],a[b]);
      else g.quad(a[i],ring[i],ring[b],a[b]);
    }
  }
  g.face(rings[0].map(i=>g.pos.slice(3*i,3*i+3) as V3),[0,-1,0],s,0,.48);
}

function span() {
  const g=new Geo(); g.plain=1;
  for(let i=0;i<12;i++) {
    const z=(i-5.5)*.25;
    g.box(4.26,.16,.244,i%4?S.wood:S.bark,.01,{p:[0,-.08,z]});
    for(const s of [-1,1]) g.box(.62,.026,.245,S.track,0,{p:[s*.82,.009,z]});
  }
  for(const s of [-1,1]){
    const x=2.05*s;
    g.box(.22,.35,2.99,S.frame,.02,{p:[x,-.23,0]});
    g.box(.12,.13,3,S.yellow,.015,{p:[x,1.19,0]});
    for(let i=0;i<4;i++){
      const z=i*.75-1.5, a=i%2;
      g.rod([x,a*1.15,z],[x,(1-a)*1.15,z+.75],.069,S.girder,6);
      g.cylX(.089,.21,S.worn,{p:[x,a*1.15,z]},8);
    }
    g.box(.11,1.2,.12,S.girder,.01,{p:[x,.58,-1.43]});
    g.box(.11,.03,2.97,S.line,0,{p:[s*1.7,.01,0]});
    g.box(.12,.21,.24,S.lampa,0,{p:[x,1.18,-1.36]});
  }
  return g;
}

// 輪拱、底盤、車窗沿用車隊廂型車，只有救護標誌、側裙和警燈是附加件。
function ambulance() {
  const g=new Geo();
  g.box(1.76,.14,4.18,S.white,.055,{p:[0,1.99,-.27]});
  for(const s of [-1,1]){
    g.box(.04,.8,3.02,S.white,.015,{p:[s*.874,.8,-.78]});
    g.box(.045,.72,2.58,S.white,.01,{p:[s*.88,1.54,-.97]});
    g.box(.05,.16,4.25,S.red,0,{p:[s*.89,.93,-.13]});
    for(const k of [0,1]) g.box(.055,k?.62:.21,k?.21:.62,S.lampr,0,{p:[s*.9,1.5,-.91]});
    g.box(.055,.32,1.06,S.glassf,.02,{p:[s*.91,1.56,-1.77]});
    g.box(.36,.14,.11,S.lampw,.02,{p:[s*.59,.81,2.31]});
  }
  g.box(1.35,.1,.32,S.frame,.03,{p:[0,2.09,.9]});
  g.box(1.1,.025,.34,S.red,0,{p:[0,2.07,-.8]});
  g.box(.34,.025,1.1,S.red,0,{p:[0,2.07,-.8]});
  return g;
}

export class Pass {
  private meshes:Mesh[]=[];
  private hidden:Mesh[]=[];
  private mat:PBRMaterial;
  private jaws:Mesh[]=[];
  private pieces:Mesh[]=[];
  private sling!:Mesh;
  private puffMode:number|null;
  private lamp!:Mesh;
  private van!:Mesh;
  private lastFill=-1;
  private pin=new Vector3();
  private start:Vector3[]=[];
  private finish:Vector3[]=[];
  constructor(readonly g:Game) {
    const m=this.mat=new PBRMaterial('passStone',g.scene);
    m.albedoTexture=g.ctx.dirt.albedoTexture; m.bumpTexture=g.ctx.dirt.bumpTexture;
    m.metallic=0; m.roughness=.85; m.specularIntensity=.42; m.maxSimultaneousLights=1;
    new Masonry(m);
    const puffs=g.fx.puffs;
    this.puffMode=puffs.mesh.material!.transparencyMode;
    puffs.mesh.material!.transparencyMode=PBRMaterial.MATERIAL_ALPHABLEND;
    puffs.clear();
  }
  async build(day:number) {
    const g=this.g,r=rng(day+2741);
    for(const name of ['siteg','board','bp']){
      const mesh=g.scene.getMeshByName(name) as Mesh|null;
      if(mesh?.isEnabled()){mesh.setEnabled(false); this.hidden.push(mesh);}
    }
    // 在原河谷上修一條施工便道。reset 的快取只含原地形，離開會自動還原。
    const s=g.ter.soil;
    await inFrames('passSlope',s.S,j=>{ for(let i=0;i<s.S;i++){
      const x=s.ox+i*s.cell,z=s.oz+j*s.cell,k=j*s.S+i;
      const lane=(1-smooth(3.4,7.6,Math.abs(x)))*smooth(32,29,Math.abs(z));
      const pad=smooth(-15,-9,x)*smooth(5,3,x)*smooth(-26,-20,z);
      const bank=Math.max(smooth(7,4,z),smooth(19,22,z));
      const track=Math.max(lane,z<7?pad:0)*bank;
      const slope=smooth(6,17,x)*smooth(29,18,x)*smooth(-30,-17,z)*smooth(7,2,z);
      const h=lerp(s.h[k],Y,track)+slope*(5+1.4*Math.sin(z*.51+x*.26)+.38*Math.sin(x*2+z));
      s.o[k]=s.h[k]=Math.abs(x)<2.6 && z>4 && z<22?Math.min(Y,h):h;
    }});
    s.touchAll(); s.wet=world.wet=.75; world.rain=.62;
    g.water.plugin.chop=1.48; g.water.plugin.mud=.87;
    g.hud.flag('rescue',true);
    const trees=[];
    for(let i=0;i<16;i++){
      const x=16+r()*8,z=-23+r()*24;
      trees.push({x,z,y:g.ter.groundAt(x,z)-.24,r:r()*6,s:.7+r()*.5,k:i%3});
    }
    g.scn.own(trees);
    const bank=new Geo(); bank.plain=2;
    await inFrames('passRocks',115,i=>{
      // 大石頭留在收尾鏡頭後退的路線外，鏡頭才不會穿進石頭裡
      const x=5+r()*11,w=.25+r()**2*2.4,z=-24+r()*(w>.6?15:27);
      rock(bank,r,x,g.ter.groundAt(x,z)-.28*w,z,w,w*(.55+r()*.63),w*1.23,i%4?shale:earth);
    });
    await inFrames('passRocks',135,i=>{
      const z=-17+r()*20, x=2.5+r()**2*3.4, w=.05+r()**3*.4;
      rock(bank,r,x,g.ter.groundAt(x,z),z,w,w*.67,w*.8,i%3?shale:earth);
    });
    for(const side of [-1,1]){
      for(const [z,l] of [[-15,20],[26,8]]) {
        bank.box(.09,.016,l,S.line,0,{p:[side*2.56,Y+.012,z]});
        for(let a=z-l/2;a<z+l/2;a+=3.2){
          if(side<0 && z<0) continue;
          bank.box(.13,.83,.14,S.white,0,{p:[side*2.97,Y+.39,a]});
          bank.box(.14,.13,.15,S.orange,0,{p:[side*2.97,Y+.69,a]});
        }
      }
      for(const z of [4,22]) bank.box(.79,1.42,1.18,S.concrete,.04,{p:[side*2,-.55,z]});
    }
    // 溪中的鋼管支墩承接向前頂推的橋梁，橫桿和斜撐落到水面以下。
    for(const z of [10,16]){
      bank.box(4.8,.22,.46,S.track,.02,{p:[0,-.27,z]});
      for(const s of [-1,1]){
        const x=1.85*s;
        bank.rod([x,-3.7,z],[x,-.27,z],.19,S.girder,10);
        bank.rod([x,-.3,z],[-x,-1.77,z],.074,S.steel,6);
        bank.rod([x,-.65,z],[x,-.5,z],.201,S.yellow,10);
      }
    }
    // 破邊露出瀝青、級配與土層，接到原來的兩座橋台。
    for(let i=0;i<17;i++){
      const x=(i-8)*.308,z=4.02+r()*.29;
      bank.box(.32,.43,.47,earth,0,{p:[x,Y-.51,z]});
      bank.box(.318,.23,.5,shale,0,{p:[x,Y-.204,z]});
      bank.box(.32,.118,.56,S.asphalt,0,{p:[x,Y-.047,z],r:[r()*.08,0,r()*.06]});
      if(i%3===1) bank.rod([x,Y-.18,z],[x+.14,Y-.32,z+.59+r()*.32],.024,S.rust,5);
    }
    // 沖刷留下的泥潭和斷枝集中在路肩，不占車道。
    const pool:Surf={c:[.099,.138,.132],r:.16,m:.26,w:0};
    for(let j=0;j<13;j++){
      const x=j%3===0?-2.12:2.06,z=-14.5+j*1.09;
      bank.lathe([[.01,0],[.47,-.002],[.68,-.018]],9,pool,
        {p:[x,Y+.014,z],s:[.48+r()*.53,1,.77+r()*.92],r:[0,r()*.6-.3,0]},false);
    }
    for(const [x,z,dx,dz] of [[3.54,-9.8,2.65,4.5],[3.28,-1.2,1.75,-4.4]]){
      const a:V3=[x,Y+.19,z],b:V3=[x+dx,g.ter.groundAt(x+dx,z+dz)+.2,z+dz];
      bank.rod(a,b,.24,S.bark,9,.115);
      bank.rod([x-.03,a[1],z-.06],a,.205,S.wood,8);
      for(let i=1;i<9;i++){
        const u=i/10,xx=x+dx*u,y=lerp(a[1],b[1],u),zz=z+dz*u;
        bank.rod([xx,y,zz],[xx+(i%2?-.82:1),y+.13+r()*.82,zz+dz*.2],.075,S.bark,5,.017);
      }
    }
    this.make(bank,'scree');
    const sling=new Geo();
    for(const s of [-1,1]) for(const v of [-1,1]) {
      sling.rod([s*1.9,.1,v*1.29],[0,1.45,0],.039,S.cable,6);
      sling.rod([s*1.9,.04,v*1.29],[s*1.9,.19,v*1.29],.098,S.yellow,8);
    }
    sling.cylX(.14,.73,S.worn,{p:[0,1.45,0]},10);
    this.sling=this.make(sling,'rigging');
    for(const x of [-7.3,7,13]){
      const h=this.make(yardHouse(),'village'); h.position.set(x,g.ter.groundAt(x,27)-.24,27+r()*1.8);
      h.rotation.y=-x*.035; h.scaling.setAll(.9+r()*.19);
    }
    await inFrames('passParts',22,i=>{
      if(i<16){
        const a=new Geo(), mud=i>=8, j=mud?i%8:7-i;
        const x=mud?(j%2?1:-1)*(.74+r()*.51):[-1.46,.56,1.53,-.66,-1.37,1.05,-.34,1.37][j];
        const z=mud?-4.3+Math.floor(j/2)*1.19+.32*r():[-12.9,-12.26,-10.63,-10.19,-8.38,-8.64,-6.63,-6.14][j];
        const w=mud?.93:.50+r()*.53,h=mud?.45+r()*.27:.44+r()*.62;
        rock(a,r,0,0,0,w,h,mud?.73:.46+r()*.39,mud?earth:j%3?shale:S.concrete2);
        // 每塊石頭有自己的傾角，提起後仍沿同一個夾點移動。
        if(!mud) for(const v of [a.pos,a.nor]){
          const k=(j-3.5)*.63,c=Math.cos(k),s=Math.sin(k);
          for(let f=0;f<v.length;f+=3){
            const X=v[f],Z=v[f+2]; v[f]=X*c+Z*s; v[f+2]=Z*c-X*s;
          }
        }
        this.pieces.push(this.make(a,mud?'talus':'boulder'));
        this.start.push(new Vector3(x,Y+h*.72,z));
        this.finish.push(mud?new Vector3(x,-.17,.52+Math.floor(j/2)*.94):
          new Vector3(-5.55+(j%2?1:-1)*1.06,2.34,-16+(j%4<2?-.47:.47)));
      } else {
        this.pieces.push(this.make(span(),'bailey'));
        this.start.push(new Vector3(0,deck+.12,-2.3));
        this.finish.push(new Vector3(0,deck,5.5));
      }
    });
    for(const side of [-1,1]){
      const a=new Geo();
      a.cylX(.18,1.14,S.yellow,{p:[0,0,0]},12);
      for(const x of [-.44,0,.44]){
        a.prism([[0,0],[side*.51,-.06],[side*.93,-.62],[side*.79,-1.35],[side*.21,-1.65],
          [side*.57,-1.2],[side*.61,-.68],[side*.17,-.3]],.155,S.track,.025,{p:[x,0,0]});
        a.rod([x,-.13,side*.21],[x,-.65,side*.79],.065,S.yellow,6);
      }
      a.cylX(.12,1.07,S.worn,{p:[0,-1.18,side*.66]},10);
      this.jaws.push(this.make(a,'tine'));
    }
    this.van=this.make(ambulance(),'medic');
    this.lamp=this.make(new Geo().box(.62,.23,.34,S.lampr,.04),'beacon');
    const c=g.crowd;
    for(const [x,z,size] of [[3.35,23,1],[3.97,22.8,.67],[-3.4,24,.95],[-4.1,24.6,1.03],[3.3,26,.88]]){
      c.person([[x,z]],false,{yaw:-Math.sign(x)*1.89,s:size});
    }
    c.person([[-3.55,2.71]],true,{guide:true,yaw:1.35});
    for(let j=0;j<5;j++) c.cars.push({k:[3,1,0,2,1][j],x:0,z:0,dir:1,v:0,t:0,on:true,fix:[0,0,0]});
    this.convoy(0);
  }
  private make(a:Geo,name:string){
    const m=a.mesh(name,this.g.scene,this.mat);
    m.setVerticesData('uv',stoneUV(a,0)); m.receiveShadows=true; this.g.ctx.cast(m);
    this.meshes.push(m); return m;
  }
  private fill(n:number) {
    if(n===this.lastFill) return;
    this.lastFill=n;
    const s=this.g.ter.soil;
    for(let j=0;j<s.S;j++){
      const z=s.oz+j*s.cell;
      if(z<-.3 || z>4) continue;
      for(let i=0;i<s.S;i++){
        const x=s.ox+i*s.cell, k=j*s.S+i;
        if(Math.abs(x)>2.6) continue;
        const depth=.98*smooth(-.28,.38,z)*smooth(4,3.42,z)*smooth(2.6,1.72,Math.abs(x));
        const rows=Math.floor(n/2)+(n%2)*smooth(.55,-.55,x);
        s.h[k]=n===8?Y:Y-depth*smooth(rows*.94-.44,rows*.94+.28,z);
      }
    }

    s.touch(Math.floor((-3-s.ox)/s.cell),Math.floor((-1-s.oz)/s.cell),Math.ceil((3-s.ox)/s.cell),Math.ceil((4-s.oz)/s.cell),false);
  }
  at(i:number,drop:boolean) { return (drop?this.finish:this.start)[i]; }
  position(z:number) {
    const e=this.g.m.excavator, d=z-e.z;
    e.place(-5.55,z,0);
    if(d) {e.track.off[0]+=d; e.track.off[1]+=d; e.track.roll();}
  }
  arrange(i:number,drop:boolean,travel:boolean) {
    const g=this.g, e=g.m.excavator, truck=g.m.truck;
    this.fill(clamp(i-8,0,8)); g.show('truck',i<8);
    if(!travel && !drop && i%8===0) for(const s of [-1,1]) g.ter.stamp(e.x+s*e.track.gauge,e.z,0,.32,2.12,0,.84);
    this.sling.setEnabled(i>=16 && !travel);
    if(i<8){ truck.place(-6.75,-16,-Math.PI/2); truck.bed.rotation.x=truck.tail.rotation.x=0; }
    const shovel=i>=8 && i<16;
    e.buckN.setEnabled(shovel); for(const m of this.jaws) m.setEnabled(!shovel);
    for(let j=0;j<22;j++){
      const m=this.pieces[j], done=j<i;
      m.setEnabled(j>=16?done || j===i && !travel:!done || i<8 && j>=i-i%4);
      m.position.copyFrom(this.at(j,done)); m.scaling.setAll(1);
      if(j>=16 && done) m.position.z+=3*(i-1-j+Number(drop));
    }
    this.pose(i,drop,0,travel);
  }
  // 夾合 → 提離地面 → 迴轉 → 等放手。吊裝時已鎖好的橋節一起往對岸頂推。
  pose(i:number,drop:boolean,u:number,travel=false) {
    const g=this.g, e=g.m.excavator, a=this.start[i], b=this.finish[i], piece=this.pieces[i];
    const bridge=i>=16, mud=i>=8 && !bridge, grip=bridge?2.53:mud?.92:1.04;
    const turn=drop?1:smooth(.51,1,u), gripAt=drop?1-smooth(.35,.52,u):smooth(.23,.39,u);
    const raise=drop?1-smooth(.01,.37,u):smooth(.35,.59,u);
    const lower=drop?smooth(.45,.82,u):1-smooth(0,.26,u);
    const az=Math.atan2(a.x-e.x,a.z-e.z), bz=Math.atan2(b.x-e.x,b.z-e.z);
    let angle=az+wrapPi(bz-az)*turn;
    const radius=lerp(Math.hypot(a.x-e.x,a.z-e.z),Math.hypot(b.x-e.x,b.z-e.z),turn);
    const x=e.x+Math.sin(angle)*radius,z=e.z+Math.cos(angle)*radius;
    const base=drop?b.y+(bridge?0:mud?1.12:.52):a.y;
    const y=lerp(base,bridge?2.6:mud?2.45:3.99,raise);
    const pin=this.pin.set(x,y+grip+lower*1.26,z);
    if(travel) {pin.set(e.x+4.6,e.y+3.1,e.z+.55); angle=Math.atan2(4.6,.55);}
    // 放開後先抬腕再迴轉。最後一節架好時要讓出整條救護車通道。
    if(drop && u>.53){
      const next=i===7 || i===15 || i===21?null:this.start[i+1];
      const dx=next?next.x-e.x:i===21?0:4.6,dz=next?next.z-e.z:i===21?4.5:.55;
      const t=smooth(.55,1,u), d=lerp(radius,Math.hypot(dx,dz),t);
      angle+=wrapPi(Math.atan2(dx,dz)-angle)*t;
      pin.set(e.x+d*Math.sin(angle),lerp(pin.y,next?next.y+grip+1.26:3.6,t)+1.05*Math.sin(t*Math.PI),e.z+d*Math.cos(angle));
    }
    const bucket=-1.56-gripAt*.87;
    if(mud) {pin.x+=.71*gripAt; pin.y+=.24;}
    e.rescuePose(pin,mud?bucket:-Math.PI/2);
    e.hyd=u?.78:0; e.load=u?.64:.04; e.rpm=u?1.18:.72;
    for(let j=0;j<2;j++){
      const jaw=this.jaws[j]; jaw.position.copyFrom(pin); jaw.rotation.y=angle;
      jaw.rotation.x=(j?-1:1)*(1-gripAt)*.62;
    }
    if(travel) return;
    if(drop || u>.35){
      const fall=drop?smooth(.41,.63,u):0;
      piece.position.set(x,lerp(y,b.y,fall),z);
      if(mud && drop) piece.scaling.setAll(1-smooth(.48,.66,u));
      if(bridge && drop) piece.position.y=b.y+raise*2.32;
    }
    if(bridge){
      this.sling.position.copyFrom(piece.position);
      this.sling.setEnabled(!drop || u<.48);
      if(drop && i<21 && u>.53){
        const next=this.pieces[i+1];
        next.setEnabled(true);
        next.position.z=lerp(-13,this.start[i+1].z,smooth(.53,1,u));
      }
    }
    if(bridge && !drop) for(let j=16;j<i;j++) this.pieces[j].position.z=5.5+3*(i-1-j+smooth(.05,.62,u));
    if(mud && drop && u>.6) this.fill(i-7);
    if(!mud && !bridge && drop && i%4===3 && u>.65){
      const shift=10*smooth(.65,1,u);
      g.m.truck.turnBy(-6.75-shift-g.m.truck.x);
      g.m.truck.place(-6.75-shift,-16,-Math.PI/2);
      for(let j=i-3;j<=i;j++) this.pieces[j].position.x=this.finish[j].x-shift;
    }
  }
  impact(i:number,drop:boolean) {
    const g=this.g, p=this.at(i,drop), dirt=i>=8 && i<16;
    g.snd.play(dirt?'scrape':drop?'heavy':'clank',.86,.86+(i%4)*.073);
    g.shake=drop?.34:.16; g.buzz(drop?[16,30,28]:17);
    g.fx.puffs.dust(p.x,p.y+.18,p.z,1.35,.36);
    for(let j=0;j<(dirt?24:9);j++) g.fx.spawn(p.x,p.y+.38,p.z,Math.random()*3-1.5,1+Math.random()*2,Math.random()*3-1.5,.04+.12*Math.random(),0);
  }
  convoy(t:number) {
    const cars=this.g.crowd.cars;
    for(let i=0;i<cars.length;i++){
      const q=cars[i].fix!, z=-22-6.2*i+Math.max(0,t-i*.36)*6.35;
      q[1]=z; q[0]=.12*Math.sin(z*.59);
      cars[i].h=undefined;
      if(z>3.7 && z<22.3) cars[i].h=roadHeight;
      if(i===0){
        const y=cars[i].h?deck:this.g.ter.groundAt(q[0],z)+.02;
        this.van.position.set(q[0],y,z); this.lamp.position.set(q[0]+(Math.sin(t*18)>0?.34:-.34),y+2.23,z+.88);
      }
    }
  }
  dispose(){
    this.g.scn.own([]);
    this.g.fx.puffs.clear();
    this.g.fx.puffs.mesh.material!.transparencyMode=this.puffMode;
    this.g.hud.flag('rescue',false);
    this.g.m.excavator.buckN.setEnabled(true);
    for(const m of this.hidden) m.setEnabled(true);
    for(const m of this.meshes) m.dispose();
    this.mat.dispose();
  }
}
const roadHeight=()=>deck;
