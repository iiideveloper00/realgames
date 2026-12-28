import type { Vector3 } from '@babylonjs/core/Maths/math.vector';
import type { Mesh } from '@babylonjs/core/Meshes/mesh';
import { PBRMaterial } from '@babylonjs/core/Materials/PBR/pbrMaterial';
import { Geo, SURF as S, type Surf, type V3 } from '../geo/build';
import { Masonry, stoneUV } from './breakyard';
import { rng, smooth, lerp } from '../core/util';
import type { Tunnel } from '../game/tunnel';

const TAU = Math.PI*2, Y = 6.2, EXIT = -3;
const at = (a:number,r:number,z:number):V3 => [r*Math.cos(a),r*Math.sin(a),z];
const slate:Surf = {c:[.126,.137,.148],r:.91,m:0,w:0};
const ochre:Surf = {c:[.26,.165,.091],r:.89,m:0,w:0};
const aqua:Surf = {c:[.021,.23,.235],r:.36,m:.21,w:.8};

// 內外弧面、兩端與止水縫。弧長決定切段數，頂點顏色壓暗接縫。
function arc(g:Geo,a:number,b:number,r:number,R:number,z:number,d:number,s:Surf,n=16) {
  g.at();
  const back=z+d;
  for(let i=0;i<n;i++) {
    const u=lerp(a,b,i/n), v=lerp(a,b,(i+1)/n), m=(u+v)*.5;
    const shade=(i===0||i===n-1)?.76:.99;
    for(const rho of [r,R]) {
      g.face([at(u,rho,z),at(v,rho,z),at(v,rho,back),at(u,rho,back)],at(m,rho===r?-1:1,0),s,0,shade);
    }
    for(const w of [z,back]) g.face([at(u,r,w),at(v,r,w),at(v,R,w),at(u,R,w)],[0,0,w===z?-1:1],s,.22,shade);
  }
  for(const u of [a,b]) g.face([at(u,r,z),at(u,R,z),at(u,R,back),at(u,r,back)],at(u+Math.PI/2,u===a?-1:1,0),s,0,.5);
}

function cutter() {
  const g=new Geo(), r0=rng(406);
  const plate:Surf={c:[.18,.21,.23],m:.68,r:.45,w:0};
  const mud:Surf={c:[.106,.064,.039],m:0,r:.33,w:0};
  arc(g,0,TAU,2.79,3.31,-.17,.47,plate,64);
  arc(g,0,TAU,2.78,2.84,-.21,.1,S.worn,64);
  arc(g,0,TAU,3.29,3.43,-.22,.56,S.track,64);
  arc(g,0,TAU,1.39,1.58,-.12,.32,S.steel,48);
  for(let i=0;i<8;i++) {
    const a=i*TAU/8, rot:V3=[0,0,a];
    g.box(2.45,.53,.54,plate,.055,{p:at(a,1.71,0),r:rot});
    g.box(1.85,.16,.12,S.track,.015,{p:at(a,1.79,-.29),r:rot});
    for(const side of [-1,1]) {
      const seam=(r:number):V3=>at(a+side*.093/r,r,-.287);
      for(let j=0;j<15;j++) g.rod(seam(.92+j*.12),seam(1.04+j*.12),.021+r0()*.012,S.worn,5,.019);
    }
    for(let j=0;j<8;j++) {
      const u=a+r0()*.74, r=2.83+r0()*.41;
      g.rod(at(u,r,-.182),at(u+.026+r0()*.1,r,-.18),.027+r0()*.065,mud,6,.016);
    }
    for(let j=0;j<4;j++) {
      const r=.91+j*.54,u=a+.19/r;
      g.cylZ(.124,.24,S.frame,{p:at(u,r,-.29)},10)
        .cylZ(.081,.27,S.worn,{p:at(u,r,-.31)},8);
    }
    for(let j=0;j<5;j++) {
      const u=a+j*TAU/40;
      g.box(.39,.23,.19,S.frame,.026,{p:at(u,3.14,-.245),r:[0,0,u+.24]});
      g.box(.32,.138,.11,S.chrome,.024,{p:at(u,3.16,-.375),r:[0,0,u+.24]});
      g.bolts([at(u,2.93,-.24)],.075,'z');
    }
  }
  g.cylZ(.98,.74,S.frame,{},32).cylZ(.89,.16,S.steel,{p:[0,0,-.43]},32)
    .cylZ(.59,.15,S.track,{p:[0,0,-.58]},24).cylZ(.36,.17,S.steel,{p:[0,0,-.71]},16);
  for(let i=0;i<12;i++) g.bolts([at(i*TAU/12,.74,-.53)],.071,'z');
  return g;
}

function segment(active:boolean) {
  const g=new Geo();
  arc(g,-.775,.775,2.68,3.46,-.2,.66,active?S.white:S.concrete);
  arc(g,-.775,.775,2.65,2.72,-.23,.08,S.rubber);
  arc(g,-.75,.75,3.23,3.33,-.24,.08,active?S.yellow:aqua);
  for(let i=-2;i<=2;i++) {
    g.cylZ(.102,.05,S.charcoal,{p:at(i*.3,2.96,-.22)},10);
    g.bolts([at(i*.3,2.96,-.26)],.06,'z');
  }
  return g;
}

// 水平岩層沿洞圈收邊。相鄰格共用頂點和坡度，層間有退縮的陰縫。
function cliff(sea:boolean) {
  const g=new Geo(), random=rng(sea?761:173);
  const rock=sea?slate:ochre, grass:Surf={...S.green,c:[.095,.146,.036]};
  const depth=(x:number,y:number)=>{
    const d=Math.hypot(x,y)-4.4;
    const bedding=y+.12*x+.12*Math.sin(x*1.4)+.07*Math.sin(y*3+x);
    return -.25-.23*d+smooth(.6,2.3,d)*(.32*Math.sin(x*1.15+y*.64)+.24*Math.sin(2.9*bedding)
      +.13*Math.sin(6.3*bedding+x*.47)+.06*Math.cos(x*4-y*3));
  };
  for(const side of [-1,1]) {
    let row:number[]=[];
    for(let j=0;j<=84;j++) {
      const y=j*.25-9, start=Math.sqrt(Math.max(0,4.32**2-y*y)), prev=row;
      row=[];
      for(let i=0;i<=56;i++) {
        const x=side*lerp(start,23,i/56), z=depth(x,y), d=Math.hypot(x,y);
        const n:V3=[depth(x-.1,y)-depth(x+.1,y),depth(x,y-.1)-depth(x,y+.1),.2];
        const band=y+.12*x+.12*Math.sin(x*1.4)+.07*Math.sin(y*3+x);
        const spray=d<5.65+.32*Math.sin(x*2+y)+random()*.19;
        const tint=.82+.13*Math.sin(band*3)+.1*Math.sin(band*8)+.13*random();
        row.push(g.vert([x,y,z],n,spray?S.concrete2:rock,0,spray?.78+random()*.12:tint));
        if(i && j) g.quad(prev[i-1],prev[i],row[i],row[i-1]);
      }
    }
    // 斜節理、橫向裂隙和沿岩縫生長的草簇。
    for(let j=0;j<68;j++) {
      let x=side*(4.9+random()*14), y=random()*15-6;
      const vertical=j%3===0, dx=side*(vertical?.046:.29);
      for(let i=0;i<4+random()*10;i++) {
        const u=x+dx+(random()-.5)*.16, v=y+(vertical?.28:-dx*.12)+(random()-.5)*.13;
        const a:V3=[x,y,depth(x,y)+.035], b:V3=[u,v,depth(u,v)+.035];
        g.rod(a,b,.012+random()*.027,S.charcoal,4,.012);
        if(!vertical && random()<.23) {
          g.at();
          for(let k=0;k<12;k++) {
            const e=x+random()*.4, h=.14+random()*.37, z=depth(e,y)+.04;
            g.face([[e,y,z],[e+.06,y,z],[e+random()*.42-.2,y+h,z+.12+random()*.22]],[0,.48,1],grass,0,.65+random()*.76);
          }
        }
        x=u; y=v;
      }
    }
  }
  arc(g,0,TAU,3.61,4.52,-.9,1.55,S.concrete,64);
  arc(g,0,TAU,3.65,3.92,.61,.19,S.concrete2,64);
  for(let i=0;i<26;i++) {
    const a=i*TAU/26, [x,y]=at(a,5.08,0), z=depth(x,y)+.07;
    g.box(.22,.22,.09,S.track,0,{p:[x,y,z],r:[0,0,a]});
    g.bolts([[x,y,z+.055]],.06,'z');
  }
  return g;
}

// 同一個預熱的環片材質。燈罩、玻璃與切削鋼面減弱土紋，避免金屬也像砂岩。
const lamp:Surf={...S.lampw,w:.64};
const glass:Surf={c:[.046,.082,.106],m:.42,r:.14,w:0};
class BoreFinish extends Masonry {
  getCustomCode(type:string) {
    const code=super.getCustomCode(type);
    if(type==='fragment') {
      code.CUSTOM_FRAGMENT_UPDATE_ALBEDO+=`
        #ifdef VERTEXCOLOR
          surfaceAlbedo=mix(vColor.rgb,surfaceAlbedo,smoothstep(.22,.8,vYardMR.y));
        #endif
      `;
      code.CUSTOM_FRAGMENT_BEFORE_FINALCOLORCOMPOSITION=
        'if(abs(vBond.z-.64)<.01) finalEmissive+=surfaceAlbedo*.82;';
    }
    return code;
  }
}

function express(cars:number) {
  const g=new Geo(), stripe=cars===3?S.orange:cars===4?S.red:S.yellow;
  const rand=rng(752), interior:Surf={...lamp,c:[.49,.39,.23]};
  for(let i=0;i<cars;i++) {
    const z=-i*10.55;
    const body=g.pos.length;
    g.box(2.87,2.58,10.28,S.white,.23,{p:[0,1.955,z]});
    for(let v=body;v<g.pos.length;v+=3) {
      const dust=1-smooth(.65,1.48,g.pos[v+1]);
      for(let c=0;c<3;c++) g.col[v/3*4+c]*=1-dust*(.19+c*.044);
    }
    if(i) g.box(2.33,2.1,.44,S.rubber,.08,{p:[0,1.9,z+5.28]});
    g.box(2.59,.24,10.1,S.frame,.05,{p:[0,.58,z]});
    g.box(2.32,.32,4.3,S.track,.04,{p:[0,.32,z]});
    g.box(2.3,.29,7.4,S.concrete2,.11,{p:[0,3.25,z]});
    for(const side of [-1,1]) {
      g.box(.046,.39,9.96,aqua,.014,{p:[side*1.436,1.19,z]});
      g.box(.05,.092,9.96,stripe,.014,{p:[side*1.436,.88,z]});
      for(let j=-3;j<=3;j++) {
        const q=z+j*1.28;
        const x=side*1.467;
        g.box(.04,.94,1.14,S.rubber,.018,{p:[side*1.445,2.14,q]});
        g.box(.024,.845,1.04,glass,.01,{p:[x,2.14,q]});
        // 玻璃上緣映天空，窗內的燈帶留出立柱和暗格。
        const h=2.23+.11*Math.sin(q*.47);
        g.at({p:[x+side*.014,0,q]});
        g.face([[0,h,-.51],[0,h+.08,.51],[0,2.55,.51],[0,2.55,-.51]],[side,.25,0],
          {...glass,c:[.13,.18,.224]});
        if(rand()>.12) g.box(.014,.048,.78,interior,0,{p:[x+side*.021,2.46,q]});
        g.box(.014,.035,.94,S.steel,0,{p:[x+side*.018,1.702,q]});
        for(let k=0;k<3;k++) {
          const y=.042+.076*rand();
          g.box(.006,y,.012+rand()*.032,slate,0,{p:[side*1.464,1.39-y/2,q+rand()-.5]});
        }
      }
      for(const end of [-1,1]) {
        const q=z+end*3.26;
        g.box(.23,.23,2.01,S.frame,.04,{p:[side*1.17,.4,q]});
        for(const dx of [-.63,.63]) {
          g.cylX(.38,.22,S.track,{p:[side*.87,.38,q+dx]},14);
          g.cylX(.15,.14,S.steel,{p:[side*1.29,.36,q+dx]},10);
          g.rod([side*1.24,.43,q+dx*.53],[side*1.24,.63,q+dx*.53],.115,S.rubber,8);
        }
      }
    }
  }
  g.box(2.8,2.54,1.78,aqua,.4,{p:[0,1.68,5.12],r:[-.2,0,0]});
  g.box(2.42,1.12,.25,glass,.098,{p:[0,2.26,5.86],r:[-.34,0,0]});
  g.box(2.62,.32,.33,stripe,.09,{p:[0,1.06,6.12]});
  for(const x of [-.91,.91]) {
    g.cylZ(.202,.29,S.frame,{p:[x,1.4,6.09]},14);
    g.cylZ(.15,.06,lamp,{p:[x,1.4,6.245]},14);
    g.cylZ(.07,.05,lamp,{p:[x*.68,1.4,6.24]},10);
  }
  return g;
}

// 檢修走道隨盾構機前移，護欄在軌道淨空以外。兩位工人都在護欄後方。
function platform() {
  const g=new Geo();
  for(const side of [-1,1]) {
    const x=side*2.65,z=side===1?-5.8:-4.65;
    g.box(.95,.15,5.4,S.track,.025,{p:[x,-1.82,-5.4]});
    for(let j=0;j<6;j++) {
      const q=-2.75-j*1.06;
      g.rod([side*2.2,-1.8,q],[side*2.2,-.73,q],.033,S.yellow);
      g.rod([side*2.24,-1.87,q],[side*2.55,-2.51,q],.056,S.steel);
    }
    for(const y of [-.73,-1.24]) g.rod([side*2.2,y,-8.05],[side*2.2,y,-2.75],.035,S.yellow);
    const p:V3=[x,-.88,z];
    g.lathe([[.15,-.05],[.17,.24],[.19,.42],[.09,.52]],10,S.orange,{p,s:[1,1,.78]});
    for(const y of [.1,.31]) g.lathe([[.18,y],[.19,y+.05]],10,S.line,{p,s:[1,1,.78]},false);
    g.lathe([[.069,.49],[.099,.62],[.088,.73]],9,S.skin,{p});
    g.lathe([[.147,.68],[.12,.7],[.105,.78],[.05,.82]],10,S.yellow,{p});
    for(const t of [-1,1]) {
      const a=x+t*.115, q=z+.1*t;
      g.rod([a,-1.68,q],[a,-.89,z],.084,S.denim,7,.099);
      g.box(.17,.12,.29,S.rubber,.025,{p:[a,-1.69,q+.048]});
      g.rod([x+t*.165,-.48,z],[x+t*.21,-.75,z+.08],.068,S.denim);
      g.rod([x+t*.21,-.75,z+.08],[a,-.68,z+.31],.058,S.denim);
    }
    g.box(.33,.19,.044,S.charcoal,.012,{p:[x,-.66,z+.32],r:[-.5,0,0]});
  }
  return g;
}

export class Bore {
  private meshes:Mesh[]=[];
  private stone:PBRMaterial;
  private deck:Mesh;
  private wheel:Mesh;
  private face:Mesh[]=[];
  private parts:Mesh[]=[];
  private loose:Mesh;
  private train:Mesh;
  private seam:Mesh;
  private seal:Mesh;
  private track:Mesh;
  private fitting=0;
  private cool=0;
  private sound=0;
  private glow=0;
  private get z() { const r=this.d.run; return EXIT-(this.d.count-r.section-r.cut)*1.72; }
  private make(geo:Geo,name:string,cast=false) {
    const g=this.d.g, m=geo.mesh(name,g.scene,null);
    m.setVerticesData('uv',stoneUV(geo,0)); m.material=this.stone;
    m.isPickable=false; m.receiveShadows=true; if(cast) g.ctx.cast(m);
    this.meshes.push(m); m.position.y=Y;
    return m;
  }
  constructor(private d:Tunnel) {
    const g=d.g, s=this.stone=new PBRMaterial('tbmStone',g.scene);
    s.albedoTexture=g.ctx.dirt.albedoTexture; s.bumpTexture=g.ctx.dirt.bumpTexture;
    s.metallic=0; s.roughness=.87; s.specularIntensity=.48; s.maxSimultaneousLights=1; new BoreFinish(s);
    const tube=new Geo(), cable=new Geo(), r=rng(38);
    const damp:Surf={c:[.105,.177,.204],m:.14,r:.46,w:0};
    for(let j=0;j<16;j++) {
      const z=EXIT-j*1.72;
      for(let i=0;i<8;i++) {
        const a=TAU*(i+j*.5)/8;
        arc(tube,a,a+.784,3.65,3.92,z-1.72,1.69,r()<.48?(d.sea?damp:S.concrete2):S.concrete,5);
        for(const v of [.14,.645]) cable.bolts([at(a+v,3.64,z-.22)],.07,'z');
      }
      arc(tube,0,TAU,3.616,3.71,z-.04,.065,S.charcoal,40);
      for(const side of [-1,1]) {
        cable.box(.18,.39,.84,S.frame,.036,{p:[side*3.24,1.16,z-.76]});
        for(const y of [1.09,1.23]) cable.rod([side*3.12,y,z-1.13],[side*3.12,y,z-.39],.052,j%4===0?{...lamp,c:S.lampa.c}:lamp,8);
        cable.box(.19,.22,.12,S.worn,.02,{p:[side*3.45,-.52,z]});
      }
    }
    for(const side of [-1,1]) {
      for(let i=0;i<3;i++) cable.rod([side*3.45,-.22-i*.27,-30],[side*3.45,-.22-i*.27,EXIT],.094,[S.orange,S.pipe,S.track][i],10);
      for(let i=0;i<10;i++) cable.hose([side*3.03,1.8,EXIT-i*2.65],[side*3.03,1.8,EXIT-i*2.65-2.65],[0,-.22-r()*.24,0],.053,5);
    }
    // 燈管附近的暖色漫反射在建模時烘入頂點，無須逐燈繪製。
    for(let i=0,j=0;i<tube.pos.length;i+=3,j+=4) {
      const dy=tube.pos[i+1]-1.16, dz=(EXIT-tube.pos[i])%1.72-.76;
      const a=.39*Math.exp(-2.8*dy*dy-1.3*dz*dz);
      tube.col[j]+=a; tube.col[j+1]+=a*.91; tube.col[j+2]+=a*.74;
    }
    this.make(tube,'liner'); this.make(cable,'utilities',true);
    this.make(cliff(d.sea),'headwall',true).position.z=EXIT;
    this.deck=this.make(platform(),'service deck');
    this.wheel=this.make(cutter(),'cutting head',true);
    for(let i=0;i<10;i++) {
      const v=new Geo(), a=TAU*i/10;
      arc(v,a,a+TAU/10,.015,3.87,0,.64,d.sea?slate:ochre,5);
      for(let j=0;j<11;j++) {
        const b=a+r()*.55;
        v.box(.42+r()*.63,.28+r()*.4,.38+r()*.48,r()<.64?slate:ochre,.11,{p:at(b,1+r()*2.44,-.08),r:[r()*.45,r()*.33,b]});
      }
      this.face.push(this.make(v,'fault'));
    }
    for(let i=0;i<4;i++) this.parts.push(this.make(segment(false),'lining'));
    this.loose=this.make(segment(true),'erector',true);
    // 裂隙沿著岩層分岔，噴漿後用有厚度的補縫覆住。
    const split=new Geo(), patch=new Geo();
    let p=at(.58,3.63,-.45);
    for(let j=0;j<8;j++) {
      const a=.58+r()*.14-j*.032, next=at(a,3.63,p[2]-.24-r()*.3);
      split.rod(p,next,.065+r()*.084,aqua,7);
      patch.rod(p,next,.16+r()*.09,S.concrete,7);
      if(j%2===0) split.rod(next,at(a+.1,3.63,next[2]-.38),.05,aqua,6);
      p=next;
    }
    this.seam=this.make(split,'aquifer'); this.seal=this.make(patch,'grout');
    const road=new Geo();
    road.box(5,.82,88,S.concrete2,.12,{p:[0,-3.88,12]});
    for(const x of [-.87,.87]) road.box(.16,.23,88,S.worn,.03,{p:[x,-3.26,12]});
    for(let i=-31;i<56;i++) road.box(2.85,.15,.26,S.wood,.02,{p:[0,-3.41,i]});
    for(const x of [-2.38,2.38]) {
      for(let z=EXIT+1;z<56;z+=1.8) road.rod([x,-3.52,z],[x,-2.42,z],.048,S.girder);
      for(const y of [-2.42,-2.86]) road.rod([x,y,EXIT],[x,y,56],.048,S.girder);
    }
    for(let z=2;z<56;z+=7) road.box(2.9,8,1.4,S.concrete,.14,{p:[0,-8,z]});
    this.track=this.make(road,'rail viaduct',true);
    this.train=this.make(express(3+Math.min(2,g.save.tunnel.trains)),'electric express',true);
    this.track.setEnabled(false); this.train.setEnabled(false); this.move(0,false,0,0);
  }
  seatRing() { this.fitting=.65; }
  private panels(dt:number) {
    const r=this.d.run, fitting=this.fitting>0, t=smooth(0,.65,.65-this.fitting);
    for(let i=0;i<4;i++) {
      const p=this.parts[i], show=fitting || i<r.pieces;
      p.setEnabled(show);
      if(!show) continue;
      const index=(i+r.section+(fitting?3:0))%4;
      p.rotation.z=-Math.PI*(.25+index*.5);
      p.position.z=this.z-1.22-(fitting?t*.48:0);
      p.scaling.setAll(fitting?1+t*.38:1);
    }
    this.fitting=Math.max(0,this.fitting-dt);
  }
  move(angle:number, pushing:boolean,dt:number,hold:number) {
    const d=this.d, g=d.g, r=d.run, z=this.z, lock=d.step==='lock';
    this.deck.position.z=z;
    this.wheel.position.set(r.x*.27,Y-r.y*.27,z); this.wheel.rotation.z=-angle;
    this.seam.setEnabled(d.step==='grout');
    this.seal.setEnabled(r.sealed);
    this.seam.position.z=this.seal.position.z=z-.32;
    for(const m of this.face) m.position.z=z+.79;
    this.panels(dt);
    this.loose.setEnabled(lock); this.loose.position.z=z-1.98; this.loose.rotation.z=-d.piece;
    this.cool-=dt;
    if(dt && this.cool<=0) {
      this.cool=.038;
      const fx=g.fx.puffs;
      if(pushing) {
        const a=-angle*2, x=3.2*Math.cos(a),y=Y+3.2*Math.sin(a);
        fx.dust(x,y,z-.5,.57,.26);
        // 沿刀口甩出的零體積泥塊共用土粒批次，落地不會改寫地形。
        if(y>Y && Math.random()<.58) {
          g.fx.spawn(x,y,z-.56,(y-Y)*.35,-.6-x*.35,-.9,.09+Math.random()*.14,0);
          fx.splash(x,y,z-.5,.4,-.7,-.8,.12,.44);
        }
        if(d.step==='rock') fx.add(x,y,z-.55,-x*.6,-y*.18,-2,.075,.08,1,.39,[1,.56,.12],-6);
        g.shake=Math.max(g.shake,d.step==='rock'?.14:.06);
      }
      if(d.step==='grout') for(let i=0;i<3;i++) {
        const q=Math.random();
        fx.splash(2.92+q*.14,Y+1.94,z-.86,-.6-q,-q,-1.2-q,.16+q*.21,.64);
        if(hold) fx.add(2.92,Y+1.94,z-.86,-1+q,q-.6,-.6,.43,.76,.74,.52,[.58,.55,.49]);
      }
    }
  }
  camera(eye:Vector3,look:Vector3) {
    const t=this.d.end, z=this.z;
    if(t<3.35) {
      const a=smooth(.6,3.35,t);
      // 以同一個垂直視角把鬆片正面半徑 3.06 投在手指軌跡 .304h 上。
      const rack=t?1-smooth(0,1.2,t):smooth(.86,1,this.d.run.cut);
      const lift=.48+.025*rack;
      eye.set(a*.48,Y+lift+a*.24,z-11.08-2.72*rack+a*6.4); look.set(0,Y+lift,z);
    } else {
      const a=smooth(3.35,10.8,t);
      eye.set(5.8+a*11,5.7+a*6.4,EXIT+10+a*17);
      look.set(0,Y-1.1,EXIT+a*20);
    }
  }
  finale(t:number,dt:number) {
    const g=this.d.g, fx=g.fx.puffs, burst=smooth(.15,1.95,t);
    this.panels(dt);
    this.loose.setEnabled(false); this.seam.setEnabled(false); this.seal.setEnabled(false);
    this.deck.setEnabled(t<3.35); this.track.setEnabled(t>=3.35);
    this.wheel.rotation.z-=dt*3.25;
    this.wheel.position.set(0,Y-9*smooth(1.62,3.23,t),EXIT+burst*1.6);
    this.wheel.setEnabled(t<3.24);
    this.face.forEach((m,i)=>{
      const a=TAU*(i+.5)/10, v=smooth(.04+i*.04,1.87+i*.07,t);
      m.position.set(4.7*v*Math.cos(a),Y+4.7*v*Math.sin(a)-13*v*v,EXIT+.82+v*3);
      m.rotation.x=v*(i%2?2:-2); m.rotation.z=v*.5;
      m.setEnabled(v<1);
    });
    if(this.sound===0) { this.sound++; g.snd.play('crash'); g.snd.play('masonry'); }
    if(t>1.1 && this.sound===1) { this.sound++; g.snd.play('cheer'); }
    if(this.d.sea && t>4.15 && this.sound===2) { this.sound++; g.snd.play('horn',1,.76); }
    if(t<3.7 && (this.cool-=dt)<0) {
      this.cool=.04;
      for(let i=0;i<5;i++) {
        const a=Math.random()*TAU, x=Math.cos(a), y=Math.sin(a);
        fx.dust(x*3,Y+y*3,EXIT,x*.32+1,.31);
        fx.add(x*2,Y+y*2,EXIT-.2,x*2,y*2,-2,.6,1.9,.21,1.25,[1,.81,.53],-1);
      }
    }
    if(g.sky.sun) {
      const light=4.7*(smooth(.1,1.35,t)-smooth(1.65,3.65,t));
      g.sky.sun.intensity+=light-this.glow; this.glow=light;
    }
    this.train.setEnabled(this.d.sea && t>3.35);
    this.train.position.set(0,Y-3.15,EXIT-17+Math.max(0,t-3.35)*7.8);
    if(this.d.sea && t>5 && t<10.9 && (this.cool-=dt)<0) {
      this.cool=.27; g.snd.play('clank',.34,.76+Math.random()*.1);
      fx.dust(1.2,Y-3.15,this.train.position.z+3.7,.48,.15);
    }
  }
  dispose() {
    if (this.glow) this.d.g.sky.sun.intensity-=this.glow;
    for(const m of this.meshes) m.dispose();
    this.meshes.length=0; this.stone.dispose();
  }
}
