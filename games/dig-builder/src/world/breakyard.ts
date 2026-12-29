import { Matrix, Quaternion, Vector3 } from '@babylonjs/core/Maths/math.vector';
import { PBRMaterial } from '@babylonjs/core/Materials/PBR/pbrMaterial';
import { MaterialPluginBase } from '@babylonjs/core/Materials/materialPluginBase';
import type { Mesh } from '@babylonjs/core/Meshes/mesh';
import { Geo, SURF as S, type Surf, type V2, type V3 } from '../geo/build';
import type { Brick, Demolition } from '../game/demolition';
import { clamp, rng, smooth } from '../core/util';
import { bench, BRICK, rail, yardHouse } from './shops';

const Z = -11, MAX = 24, REST = 40;
// 本材質不使用掉漆量，以 .5 標記需要排灰縫的面，保留金屬度與粗糙度。
const masonry = { ...BRICK, w: .5 };
const pigment = (c: V3): Surf => ({ c, m: 0, r: .92, w: 0 });

/** 原工地的色圖取明度、法線由 PBR 依 UV 算切線。灰縫跟著磚轉，不隨鏡頭游移。 */
export class Masonry extends MaterialPluginBase {
  constructor(m: PBRMaterial) { super(m, 'Masonry', 200, { MASONRY: false }); this._enable(true); }
  getClassName() { return 'Masonry'; }
  prepareDefines(d: any) { d.MASONRY = true; }
  getAttributes(a: string[]) { a.push('mrw'); }
  getCustomCode(type: string): Record<string,string> {
    if (type === 'vertex') return {
      CUSTOM_VERTEX_DEFINITIONS: 'attribute vec4 mrw; varying vec3 vBond; varying vec2 vYardMR;',
      CUSTOM_VERTEX_UPDATE_WORLDPOS: `
        vYardMR=mrw.xy;
        #ifdef UV1
          #ifdef THIN_INSTANCES
            if(abs(mrw.z-.5)<.01) uvUpdated+=finalWorld[3].xy*.42;
          #endif
          vBond=vec3(uvUpdated/.42,mrw.z);
        #else
          vBond=vec3(0.);
        #endif
      `,
    };
    return {
      CUSTOM_FRAGMENT_DEFINITIONS: 'varying vec3 vBond; varying vec2 vYardMR;',
      CUSTOM_FRAGMENT_UPDATE_METALLICROUGHNESS: 'metallicRoughness=vYardMR;',
      CUSTOM_FRAGMENT_UPDATE_ALBEDO: `
        #if defined(ALBEDO) && defined(VERTEXCOLOR)
        {
          float grain=dot(albedoTexture.rgb,vec3(.4,.4,.2));
          vec3 paint=vColor.rgb;
          #ifdef THIN_INSTANCES
            const vec2 brickSize=vec2(.77,.275);
          #else
            const vec2 brickSize=vec2(.385,.1375);
          #endif
          vec2 courses=vBond.xy/brickSize;
          courses.x+=.5*mod(floor(courses.y),2.);
          vec2 id=floor(courses);
          vec2 edge=(.5-abs(fract(courses)-.5))*brickSize;
          float aa=clamp(fwidth(vBond.y)*.46,.003,.033);
          if(abs(vBond.z-.5)<.01) {
            float bake=fract(52.982*fract(dot(id,vec2(.06711,.00584))));
            float seam=min(edge.x,edge.y)+.022*(grain-.4);
            #ifdef THIN_INSTANCES
              seam-=.014+step(.95,bake)*max(0.,.12+.16*grain-dot(fract(courses),brickSize));
              paint*=mix(.42,1.56,bake);
            #else
              seam-=.009+max(0.,.06-edge.x-edge.y)*max(0.,bake-.52);
              paint*=mix(.62,1.28,bake);
            #endif
            paint*=vec3(1.,.72+.34*bake,.68+.36*bake);
            paint=mix(vec3(.235,.205,.156),paint,smoothstep(-aa,aa,seam));
            paint*=.72+.28*smoothstep(-.003,.018,seam);
            paint*=.63+.37*smoothstep(.12,1.65,vPositionW.y+grain-.4);
            #ifdef THIN_INSTANCES
            vec2 wallUV=vBond.xy*vec2(1.42,1.87);
            float crust=sin(wallUV.x+sin(wallUV.y*2.1))+cos(wallUV.y-wallUV.x*.6)+grain*2.1;
            paint=mix(paint,vec3(.5,.435,.326)*(.68+.34*bake),smoothstep(2.06,2.35,crust));
            #else
            paint*=1.-.68*smoothstep(8.95,10.5,vBond.y+grain*.8);
            float streak=fract(43.33*fract(floor(vBond.x*9.)*.173));
            paint*=1.-.26*streak*(1.-smoothstep(.2,.42+.13*streak,grain));
            #endif
          }
          surfaceAlbedo=paint*clamp(.42+1.55*grain,.52,1.28);
        }
        #endif
      `,
    };
  }
}

// 一圈展開成連續的 UV，背面才接縫。其餘面以主軸投影，和 terrainMat 一樣每公尺 .42。
export function stoneUV(g: Geo, shaft: number) {
  const uv = new Float32Array(g.pos.length / 3 * 2);
  for (let i=0,j=0; i<g.pos.length; i+=3,j+=2) {
    const x=g.pos[i], y=g.pos[i+1], z=g.pos[i+2];
    const a=Math.abs(g.nor[i]), b=Math.abs(g.nor[i+1]), c=Math.abs(g.nor[i+2]);
    const side=a>b && a>c, top=b>c && !side;
    let u=side?z:x;
    if(i<shaft) {
      // Geo.lathe 每圈 32 段，每段兩頂點，含首尾。24 塊小磚環繞平均半徑。
      u=((i/3>>1)%33)/32*24*.385;
    }
    uv[j]=u*.42; uv[j+1]=(top?z:y)*.42;
  }
  return uv;
}

function mural(day: number) {
  const g=new Geo().box(9.8,6.2,.36,S.concrete,.05,{p:[3,2.9,.32]});
  let z=.13;
  drawCoast(day%7,(p,s)=>g.prism(p,.004,s,0,{p:[0,0,z-=.006],r:[0,Math.PI/2,0]}));
  return g;
}

// 牆上的色塊和收藏冊共用輪廓，不另載入圖片。
export function postcard(id:number) {
  let art='';
  drawCoast(id,(points,s)=>{
    const color=s.c.map(c=>Math.round(255*c**(1/2.2))).join(',');
    art+='<polygon fill="rgb('+color+')" points="'+points.map(([x,y])=>x.toFixed(3)+','+(6-y).toFixed(3)).join(' ')+'"/>';
  });
  return '<svg viewBox="-1.68 .22 9.36 5.52">'+art+'</svg>';
}
function drawCoast(id:number,paint:(p:V2[],s:Surf)=>void) {
  const skies:V3[]=[[.11,.44,.54],[.66,.27,.14],[.31,.55,.63],[.25,.19,.37],[.78,.43,.18],[.33,.6,.52],[.11,.25,.42]];
  const sky=pigment(skies[id]), sea=pigment([.025,.19,.22]);
  const ink=pigment([.016,.046,.088]), fin=pigment([.045,.102,.167]), white=pigment([.79,.78,.67]);
  const red=pigment([.81,.125,.052]), gold=pigment([.98,.58,.16]);
  const rect=(x:number,y:number,w:number,h:number,s:Surf)=>paint([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],s);
  const oval=(x:number,y:number,a:number,b:number,s:Surf)=>paint(Array.from({length:32},(_,i)=>
    [x+a*Math.cos(i*Math.PI/16),y+b*Math.sin(i*Math.PI/16)] as V2),s);
  paint([[-1.68,.26],[7.68,.26],[7.68,5.78],[-1.68,5.78]],sky);
  oval(5.63,4.56,.95,.95,pigment([.94,.53,.12]));
  paint([[-1.68,2],[-1.68,2.68],[-.54,3.56],[.14,3.06],[1.26,3.73],[2.8,2.55],[5.63,3.1],[6.25,3.66],[7.68,2.7],[7.68,2]],fin);
  paint([[-1.68,.26],[7.68,.26],[7.68,2.49],[6.52,2.27],[5.34,2.58],[3.11,2.28],[.61,2.6],[-.53,2.29],[-1.68,2.47]],sea);
  if(id===1) {
    paint([[2,1.6],[2.47,4.58],[3.52,4.58],[4,1.6]],white);
    paint([[2.2,2.55],[2.33,3.3],[3.72,3.3],[3.84,2.55]],red);
    rect(2,4.33,2,.23,ink); rect(2.49,4.56,1,.58,gold);
    paint([[2.1,5.1],[3,5.65],[3.9,5.1]],ink); rect(2.76,1.6,.48,.64,fin);
    paint([[.83,1.25],[1.74,1.72],[4.45,1.72],[5.3,1.25]],ink);
  } else if(id===2) {
    paint([[-.47,2.23],[6.96,2.23],[5.94,1.29],[.64,1.29]],ink);
    rect(.28,2.23,1.2,1.78,white); rect(.16,3.54,1.43,.24,ink);
    for(let i=0;i<7;i++) rect(1.6+i%4*1.09,2.23+Math.floor(i/4)*.63,1.04,.58,[gold,fin,red][i%3]);
  } else if(id===3) {
    rect(-1.68,2.21,9.36,.28,ink);
    for(const x of [.51,5.49]) {
      rect(x-.15,1.25,.3,3.75,red);
      for(const s of [-1,1]) for(const dx of [.8,1.55,2.14])
        paint([[x-.05,4.81],[x+.05,4.81],[x+s*dx+.04,2.44],[x+s*dx-.04,2.44]],white);
    }
  } else if(id===4) {
    for(const x of [.54,4.3]) {
      const h=x<1?5.34:4.33;
      paint([[x-1.52,1.89],[x+1.56,1.89],[x+1,1.35],[x-.96,1.35]],ink);
      paint([[x,2.03],[x,h],[x-1.45,2.03]],white);
      paint([[x+.13,2.03],[x+.13,h-.58],[x+1.4,2.03]],red);
    }
  } else if(id===5) {
    for(const [x,y,r] of [[.3,3.13,.77],[3.05,4.09,1.21],[5.94,2.6,.59]]) {
      oval(x,y,r,r*1.12,red); oval(x,y,r*.51,r*1.12,gold);
      rect(x-r*.24,y-1.53*r,r*.48,r*.38,ink);
    }
  } else if(id===6) {
    rect(-1.68,1.64,9.36,.22,ink);
    for(const x of [-.93,1.72,4.37]) {
      rect(x,1.98,2.52,1.18,white); rect(x,2.09,2.52,.19,red);
      for(let i=0;i<3;i++) rect(x+.17+.78*i,2.5,.64,.42,fin);
      for(const dx of [.4,2.12]) oval(x+dx,1.97,.19,.19,ink);
    }
  } else {
    // 背脊、尾柄、兩葉尾鰭一起畫成側面輪廓，腹褶收在下顎和胸鰭之間。
    paint([[-.68,2.77],[-.47,3.24],[.02,3.57],[.81,3.83],[1.63,3.95],[2.52,3.9],[3.55,3.62],
      [3.97,3.73],[4.34,3.72],[4.13,3.44],[4.98,3.16],[5.56,3.17],[6.01,3.43],
      [5.54,3.84],[5.29,4.27],[5.94,4.16],[6.36,3.82],[6.81,4.14],[7.32,4.18],[7.08,3.71],
      [6.72,3.45],[6.36,3.36],[6.03,2.96],[5.44,2.53],[4.37,2],[3.26,1.57],[2.05,1.4],
      [.86,1.52],[.15,1.81],[-.43,2.26]],ink);
    paint([[-.61,2.64],[.09,2.38],[.94,2.31],[1.96,2.36],[3.04,2.15],[4.45,2.14],
      [5.44,2.61],[4.37,2.03],[3.26,1.59],[2.05,1.43],[.86,1.55],[.15,1.84],[-.43,2.29]],white);
    for(let i=0;i<4;i++) {
      const x=.33+i*.36;
      paint([[x,2.32],[x+.17,2.03],[x+.5,1.73-i*.052],[x+.6,1.71-i*.052],[x+.23,2.04],[x+.06,2.32]],fin);
    }
    paint([[2.12,2.49],[2.66,2.56],[3.08,2.22],[3.84,1.02],[3.27,1.1],[2.71,1.4],[2.26,1.98]],fin);
    oval(1.38,2.74,.107,.107,white); oval(1.4,2.74,.074,.074,S.black);
    for(const d of [-1,1]) {
      paint([[1.53,4.02],[1.53+d*.21,4.65],[1.53+d*.53,4.93],[1.53+d*.82,4.75],[1.53+d*.54,4.79],[1.53+d*.32,4.55]],white);
      oval(1.53+d*.91,4.57,.056,.102,white);
    }
  }
  for(let i=0;i<12;i++) {
    const x=-1.53+i*.73,y=.59+(i%3)*.18;
    paint([[x,y],[x+.31,y+.045],[x+.89,y],[x+.21,y-.027]],i%3?sky:white);
  }
}

const radius=(y:number)=>.99+.64*((10.32-y)/6.8)**2+.024*(10.32-y);
function chimney() {
  const g=new Geo(), at={p:[0,0,.55] as V3};
  g.lathe(Array.from({length:10},(_,i)=>{const y=3.48+i*.76;return [radius(y),y] as V2;}),32,masonry,{...at,r:[0,-Math.PI/2,0]},false);
  const shaft=g.pos.length;
  g.lathe([[1,10.26],[1.1,10.33],[1.1,10.56],[.78,10.56],[.76,9.42]],32,S.concrete,at,false);
  g.lathe([[.77,9.42],[.77,9.43]],32,S.black,at);
  g.lathe([[1.94,3.48],[1.94,3.61],[1.81,3.73]],32,S.concrete2,at);
  for(const y of [3.94,5.17,6.53,7.94,9.24,10.08]) {
    const r=radius(y)+.036;
    g.lathe([[r-.06,y],[r,y],[r-.012,y+.095],[r-.072,y+.095]],32,S.rust,at,false);
    g.box(.24,.17,.09,S.track,.008,{p:[.04,y+.05,.55-r]});
    g.bolts([[-.03,y+.05,.49-r],[.1,y+.05,.49-r]],.032,'z',S.rust);
  }
  for(let i=0;i<20;i++) {
    const y=3.59+i*.34,z=.32-radius(y);
    for(const x of [-.28,.28]) {
      g.rod([x,y,z],[x,y+.34,.32-radius(y+.34)],.034,S.rust);
      if(i%4===0) g.rod([x,y,z],[x,y,z+.28],.029,S.track);
    }
    g.rod([-.28,y,z],[.28,y,z],.025,S.worn);
  }
  // 左側保留支承砌體，和可擊碎的右半邊交錯咬合。
  for(let i=0;i<6;i++) g.box(1.59,.55,1.65,masonry,0,{p:[-.94+(i%2?.15:-.15),.55+i*.55,.55]});
  return {g,shaft};
}

/** 固定磚、飛磚與已睡著的碎磚分批。每次命中才改固定批次。 */
export class Yard {
  private meshes: Mesh[] = [];
  private iron: Mesh; private rope: Mesh;
  private marks: Mesh[];
  private stack?: Mesh; private lawn?: Mesh;
  private panes?: ReturnType<Yard['batch']>;
  private coping?: ReturnType<Yard['batch']>;
  private wall: ReturnType<Yard['batch']>;
  private fly: ReturnType<Yard['batch']>;
  private heap: ReturnType<Yard['batch']>;
  private parts = Array.from({length:MAX},()=>({x:0,y:0,z:0,vx:0,vy:0,vz:0,a:0,t:0}));
  private index=0; private asleep=0; private moving=false;
  private mat=Matrix.Identity(); private delta=new Vector3(); private axis=new Vector3(0,1,0);
  private crashed=false; private opened=false;
  private stone: PBRMaterial;
  private vines: ReturnType<Yard['batch']>;
  private site: Mesh[] = [];
  private base: Mesh;
  private puffMode: number | null;
  private kick=0;
  private roll=0;
  constructor(private d: Demolition) {
    const g=d.g, tower=d.tower, r=rng(619);
    const stone=this.stone=new PBRMaterial('yardStone',g.scene);
    stone.albedoTexture=g.ctx.dirt.albedoTexture;
    stone.bumpTexture=g.ctx.dirt.bumpTexture;
    stone.metallic=0; stone.roughness=.87; stone.specularIntensity=.38; stone.maxSimultaneousLights=1;
    new Masonry(stone);
    const dust=g.fx.puffs.mesh.material!;
    this.puffMode=dust.transparencyMode;
    dust.transparencyMode=PBRMaterial.MATERIAL_ALPHABLEND; // 軟邊只混色，不能被 alpha test 裁掉
    g.fx.puffs.clear();

    // 原工地的前景照明塔、料斗、看板在拉遠時會穿過鏡頭。
    for(const name of ['siteg','board','bp']) {
      const m=g.scene.getMeshByName(name) as Mesh | null;
      if(m?.isEnabled()) { this.site.push(m); m.setEnabled(false); }
    }
    const c=g.m.crane;
    c.setVisible(false); c.place(-8.15,Z+1,1.99); c.resetArm();
    for(const side of [-1,1]) {
      const x=c.x+Math.cos(c.yaw)*side*1.56, z=c.z-Math.sin(c.yaw)*side*1.56;
      g.ter.stamp(x,z,c.yaw,.33,3.32,0,.94);
    }
    c.root.scaling.setAll(.8); c.boom.scaling.z=.405; c.root.setEnabled(true);
    // 只留埋入真地形的窄基腳。碎石、破磚和根部髒污收在同一批。
    const foot=new Geo(), left=tower?-.32:-2.03, width=tower?4.96:9.84;
    foot.box(width,.51,tower?1.86:.98,S.concrete2,.026,{p:[left+width/2,.026,tower?.55:.08]});
    for(let i=0;i<74;i++) {
      const x=left+r()*width,z=-.34-r()**2*1.05,s=.035+.14*r()**3;
      foot.lathe([[s*1.2,-s],[s,.01],[s*.58,s*.68],[s*.19,s*.88]],5,i%3?BRICK:S.concrete, {
        p:[x,g.ter.groundAt(x,Z+z),z],r:[r()*.51,r()*6,r()*.6],s:[1+r(),1,.8]});
    }
    // 後方廢廠鋼架隨地勢錯落，留空讓樹冠、遠山透出來。
    const frame=new Geo();
    for(const side of [-1,1]){
      const x0=side<0?-17:11,z0=side<0?10:7;
      for(let k=0;k<4;k++){
        const x=x0+k*2.1,z=z0+k*.65,y=g.ter.groundAt(x,Z+z),top=3.8+(side<0?1:0);
        frame.box(.18,top+1,.22,S.girder,0,{p:[x,y+top/2-.5,z]});
        if(k===3) continue;
        frame.rod([x,y+top,z],[x+2.1,y+top+.1,z+.65],.14,S.rust,5);
        frame.rod([x,y+.3,z],[x+2.1,y+top,z+.65],.067,S.steel,4);
        for(let j=0;j<7;j++) frame.box(.32,.8+r()*1.35,.12,j%2?S.track:S.concrete2,0,
          {p:[x+j*.3,y+.64,z+j*.09],r:[0,-.29,r()*.1]});
      }
    }
    this.stoneMesh(frame,'factory').position.z=Z;
    this.base=this.stoneMesh(foot,'foot'); this.base.position.z=Z;
    if(tower) {
      const h=this.stoneMesh(yardHouse(),'cottage'); h.scaling.setAll(.79); h.position.set(-2.89,0,Z+1.84);
      const stack=chimney();
      this.stack=this.stoneMesh(stack.g,'stack',stack.shaft); this.stack.position.set(1.44,0,Z);
      const park=new Geo();
      for(let i=0;i<15;i++) {
        const x=.2+i*.89, z=-.86+.58*Math.sin(i*.47);
        park.box(.9,.24,1.22,S.concrete,.016,{p:[x,g.ter.groundAt(x,Z+z)-.065,z],r:[0,-.28*Math.cos(i*.47),0]});
      }
      for(const x of [2.45,6.12,10.25]) {
        const seat=new Geo(); bench(seat,0,0);
        park.join(seat,[x,g.ter.groundAt(x,Z+.47),.47]);
      }
      rail(park,[.6,3.55],[12.4,3.55],S.wood,.83);
      this.lawn=this.stoneMesh(park,'park'); this.lawn.position.z=Z; this.lawn.setEnabled(false);
    } else this.stoneMesh(mural(d.run.day),'mural').position.z=Z+.62;
    const sphere:V2[]=Array.from({length:19},(_,i)=>[.84*Math.sin(i*Math.PI/18),-.84*Math.cos(i*Math.PI/18)]);
    const iron=new Geo().lathe(sphere,28,S.track,{},false)
      .lathe([[.83,-.16],[.86,-.14],[.86,.14],[.83,.16]],28,S.yellow,{},false)
      .lathe([[.38,.72],[.35,.89],[.19,.98]],16,S.steel);
    for(let i=0;i<16;i++) iron.box(.11,.19,.06,S.frame,.012,{p:[.86*Math.sin(i*.3927),0,.86*Math.cos(i*.3927)],r:[0,i*.3927,-.4]});
    this.iron=this.make(iron,'iron');
    this.rope=this.make(new Geo().rod([0,0,0],[0,1,0],.064,S.cable,8),'chain');
    this.rope.rotationQuaternion=Quaternion.Identity();
    this.ball(-3.55,4.15,Z-2.5); this.rope.computeWorldMatrix(true);
    // 預熱前先更新短臂的非等比縮放旗標。
    for(const m of c.boom.getChildMeshes()) m.computeWorldMatrix(true);
    this.marks=[S.vest,S.lampa,S.lampr].map(s=>{
      const ring=new Geo();
      for(let j=0;j<4;j++){
        const a=j*Math.PI/2;
        ring.tube(Array.from({length:9},(_,i)=>[.62*Math.cos(a+i*.14),.62*Math.sin(a+i*.14),0] as V3),.055,s);
      }
      const m=this.make(ring,'target',false); m.setEnabled(false); return m;
    });
    // 物理格保持 120 / 72；砌縫按世界位置對齊，移除一格才露出斷面。
    this.wall=this.batch(this.stoneMesh(new Geo().box(.77,.55,.55,masonry,0),'brick'),d.bricks.length);
    if(!tower) {
      const chipped=new Geo().prism([[-.385,-.275],[.385,-.275],[.385,.22],[.28,.275],
        [.03,.275],[-.04,.16],[-.14,.145],[-.18,.26],[-.385,.26]],.55,masonry,0,{r:[0,Math.PI/2,0]});
      // 破窗和鋼筋跟著原本的可擊格消失，保留撞擊位置和總格數。
      for(const x of [-.26,.17]){
        chipped.rod([x,.17,0],[x+.06,.64,.02],.026,S.rust,5);
        chipped.rod([x+.06,.64,.02],[x+.18,.8,.04],.026,S.rust,5);
      }
      const pane=new Geo().box(.77,.55,.09,S.black,0,{p:[0,0,.15]});
      for(const a of [-1,1]){
        pane.box(.047,.55,.4,S.rust,0,{p:[.36*a,0,-.056]});
        pane.box(.77,.052,.42,S.steel,0,{p:[0,a*.25,-.065]});
      }
      pane.prism([[-.33,-.22],[-.14,-.22],[-.21,.02],[-.08,.21],[-.33,.21]],.025,
        pigment([.13,.24,.27]),0,{p:[0,0,-.17],r:[0,Math.PI/2,0]});
      pane.rod([.18,-.21,-.19],[.07,.18,-.23],.02,S.worn,4);
      this.panes=this.batch(this.stoneMesh(pane,'panes'),18);
      this.coping=this.batch(this.stoneMesh(chipped,'coping'),12);
    }
    const ivy=g.scn.ivy(); this.meshes.push(ivy);
    this.vines=this.batch(ivy,d.bricks.length);
    const shard=()=>this.stoneMesh(new Geo().prism([[-.12,-.08],[.11,-.08],[.14,.04],[.06,.09],[-.1,.08]],.37,BRICK,.018),'shard');
    // 同一飛行實例帶兩片稜角碎料，保留 24 組運算及 40 塊落地上限。
    const chips=new Geo();
    chips.box(.33,.155,.2,BRICK,.012);
    chips.box(.145,.085,.11,S.concrete2,0,{p:[.28,.13,-.16],r:[.42,.31,.7]});
    chips.box(.21,.105,.13,BRICK,0,{p:[-.24,-.19,.18],r:[-.2,.58,.23]});
    this.fly=this.batch(this.stoneMesh(chips,'flyingBrick'),MAX); this.heap=this.batch(shard(),REST); this.rebuild();
  }
  private stoneMesh(geo:Geo,name:string,shaft=0) {
    const m=this.make(geo,name);
    m.setVerticesData('uv',stoneUV(geo,shaft)); m.material=this.stone;
    return m;
  }
  private make(geo:Geo,name:string,cast=true) {
    const g=this.d.g, m=geo.mesh(name,g.scene,g.str.paint);
    m.receiveShadows=cast; if(cast) g.ctx.cast(m); this.meshes.push(m); return m;
  }
  private batch(m:Mesh,n:number) {
    const data=new Float32Array(n*16);
    m.thinInstanceSetBuffer('matrix',data,16,false); m.alwaysSelectAsActiveMesh=true;
    m.thinInstanceCount=0; m.setEnabled(false); return {m,data,n:0};
  }
  private upload(b:ReturnType<Yard['batch']>) {
    b.m.thinInstanceCount=b.n; b.m.setEnabled(b.n>0);
    if(b.n) b.m.thinInstanceBufferUpdated('matrix');
  }
  rebuild() {
    const ivy=this.vines;
    this.wall.n=ivy.n=0;
    if(this.coping) this.coping.n=0;
    if(this.panes) this.panes.n=0;
    this.d.bricks.forEach((q,i)=>{
      if(q.gone) return;
      const windowCell=i>=36 && i<72 && (i%12>=2 && i%12<=4 || i%12>=7 && i%12<=9);
      const b=this.panes && windowCell ? this.panes : this.coping && i<12 && (i%5===0 || i===8 || i===11) ? this.coping : this.wall;
      Matrix.TranslationToRef(q.x,q.y,q.z,this.mat); this.mat.copyToArray(b.data,b.n++*16);
      // 藤從牆頂垂下、沿兩端向上攀。附著的磚消失時，一起從批次移除。
      const col=i%(this.d.tower?4:12), edge=this.d.tower?3:11;
      if(q.z===Z && (col===edge && (q.y<1.3 || q.y>2.3) || !this.d.tower &&
        (col===0 && q.y<2.6 || q.y>4.8 && col>=8 || col===10 && q.y>3.5))) {
        Matrix.RotationZToRef(Math.sin(i*4)*.42,this.mat);
        this.mat.setTranslationFromFloats(q.x+.13*Math.sin(i),q.y+.1,q.z-.32).copyToArray(ivy.data,ivy.n++*16);
      }
    });
    this.upload(this.wall); this.upload(ivy); if(this.panes) this.upload(this.panes); if(this.coping) this.upload(this.coping);
  }
  aim(x:number,y:number,z:number,ok:boolean,safe:boolean) {
    const i=!safe?2:ok?0:1;
    this.marks.forEach((m,j)=>m.setEnabled(j===i)); this.marks[i].position.set(x,y,z-.36);
  }
  ball(x:number,y:number,z:number) {
    this.iron.position.set(x,y,z);
    const load=clamp((x+3.55)*.03,-.13,.19);
    const tip=this.d.g.m.crane.wreckPose((this.d.tower?1.03:.735)-load+this.kick*.055*Math.sin(this.kick*25),load*.54);
    const v=this.delta.copyFrom(tip).subtractInPlace(this.iron.position);
    this.rope.position.copyFrom(this.iron.position); this.rope.scaling.y=v.length();
    Quaternion.FromUnitVectorsToRef(this.axis,v.normalize(),this.rope.rotationQuaternion!);
    this.iron.rotationQuaternion ??= Quaternion.Identity();
    this.iron.rotationQuaternion.copyFrom(this.rope.rotationQuaternion!);
  }
  drop(q:Brick,power:number,i:number) {
    const p=this.parts[this.index++%MAX];
    p.x=q.x; p.y=q.y; p.z=q.z-.42; p.a=i*.93; p.t=1.9;
    p.vx=(Math.random()-.42)*3.5; p.vy=power*2+i%3*.4; p.vz=-1.15-Math.random()*1.4;
    this.moving=true;
  }
  dust(x:number,y:number,z:number,n:number) {
    this.kick=.46;
    const fx=this.d.g.fx, r=Math.random;
    for(let i=0;i<n;i++) {
      const v=(i%2?1:-1)*(.7+r()*3.6);
      fx.puffs.add(x,y,z-.85,v,r()*2.2,-1-r()*1.8,1+r()*.95,1.25,.86,.82+r()*.86,
        i%3?[.69,.56,.42]:[.47,.37,.29]);
      fx.spawn(x,y,z-.54,v,1+r()*3,-1-r()*2,.075+r()*.14,0);
    }
  }
  /** 前緣沿地面向兩側翻捲；較高的一層留在倒塌處，等落塵後才看清樹。 */
  private cloud(t:number) {
    const fx=this.d.g.fx, r=Math.random;
    for(const dir of [-1,1]) {
      const x=1.9+Math.min(1,t*2.4)*4.4+dir*(.4+6.2*t), z=Z-1.3-2*t;
      fx.puffs.add(x,.5+r()*.7,z,dir*(3+r()*3),1.7+r(),-2,2.7,1,1.28,3.5-.34*t,[.65,.54,.43]);
      if(this.roll%2===0) {
        fx.puffs.add(1.6+r()*9.8*Math.min(1,t*3),1.1+r(),Z-2.9,dir*1.4,4.9+r(),-1.2,3.5,1,1.4,4.1-.86*t,
          dir>0?[.76,.66,.54]:[.54,.44,.36]);
      }
    }
  }
  update(dt:number) {
    if(this.kick>0) {
      this.kick=Math.max(0,this.kick-dt);
      const p=this.iron.position; this.ball(p.x,p.y,p.z);
    }
    if(!this.moving) return;
    let slept=false;
    const b=this.fly,h=this.heap; b.n=0;
    for(const p of this.parts) {
      if(p.t<=0) continue;
      p.t-=dt; p.vy-=12*dt; p.x+=p.vx*dt; p.y+=p.vy*dt; p.z+=p.vz*dt; p.a+=dt*(4+p.vx);
      const ground=this.d.g.ter.groundAt(p.x,p.z)+.085;
      if(p.y<ground) {
        p.y=ground; p.vy=-p.vy*.24; p.vx*=.52; p.vz*=.5;
        if(p.vy<.6) p.t=0;
      }
      if(p.t<=0) {
        Matrix.RotationYToRef(p.a,this.mat); this.mat.setTranslationFromFloats(p.x,ground,p.z).copyToArray(h.data,(this.asleep++%REST)*16);
        h.n=Math.min(REST,this.asleep); slept=true;
      } else {
        Matrix.RotationYawPitchRollToRef(p.a,p.a*.6,p.a*.85,this.mat);
        this.mat.setTranslationFromFloats(p.x,p.y,p.z).copyToArray(b.data,b.n++*16);
      }
    }
    this.upload(b); if(slept) this.upload(h); this.moving=b.n>0;
  }
  finish(t:number,dt:number) {
    if(t-dt<=.002) {
      for(const m of this.marks) m.setEnabled(false);
      this.d.g.snd.play(this.stack?'creak':'win');
    }
    if(t-dt<=1.25) { const u=smooth(0,1.25,t); this.ball(-3.55-3.05*u,4.15+1.46*u,Z-2.5); }
    const m=this.stack;
    if(!m){
      if(t-dt<=.002){
        for(let i=0;i<MAX;i++) this.drop({x:-1.45+i*.38,y:.62+Math.random(),z:Z,gone:true},1.24,i);
        for(const x of [.3,3,5.7]) this.dust(x,.48,Z,7);
      }
      return;
    }
    const fall=clamp(t/2.1), angle=1.65*fall*fall;
    m.rotation.z=-angle; m.rotation.y=.24*fall;
    m.position.y=Math.max(.03*Math.sin(angle),1.94*Math.sin(angle)-3.48*Math.cos(angle));
    const g=this.d.g;
    // 按模擬時間補發，低幀率下也有相同的煙牆。傾倒時先從基座迸出粉塵。
    if(t-dt<.78 && t>=.78) { this.dust(1.42,.72,Z,7); g.snd.play('slide',.8,.78); }
    while(this.roll<16 && t>=1.46+this.roll*.088) {
      this.cloud(this.roll/15); this.roll++;
    }
    if(fall===1 && !this.crashed) {
      this.crashed=true; this.kick=.9; g.shake=1.25; g.snd.play('heavy',1.3,.78); g.snd.play('crash',.78); g.buzz([110,65,90]);
      for(let i=0;i<MAX;i++) {
        const x=1.5+i*10.4/MAX,z=Z-.24*(x-1.5); this.drop({x,y:1.36,z,gone:true},1.5,i);
        g.fx.spawn(x,1,z,(Math.random()-.5)*8,2+Math.random()*3,-3,.12+Math.random()*.22,0);
        if(i%2===0) g.fx.puffs.add(x,1.15,z-1.6,(x-6)*.7,3.9,-2.5,3.6,1,1.4,4,[.7,.59,.49]);
      }
    }
    if(t>2.65 && !this.opened) {
      this.opened=true; m.setEnabled(false); this.base.setEnabled(false); this.lawn!.setEnabled(true);
      const p=g.save.demolition;
      g.ter.sod(-.34,Z-2.68,13.58,Z+3.95,.57);
      g.ter.sod(.12,Z-2.22,13.13,Z+3.42,1);
      g.scn.own(Array.from({length:Math.min(8,3+p.groves+(p.park?0:1))},(_,i)=>{
        const x=.63+i%4*3.91+(i>=4?.44:0),z=Z+(i<4?2.21+.55*Math.cos(i*4):-2.22);
        return {x,y:g.ter.groundAt(x,z)-.06,z,r:i*2.4,s:i<4?.46+.065*Math.sin(i*2):.28,k:i%2?2:0};
      }));
    }
    if(t>4.5 && this.heap.n) { this.heap.n=0; this.upload(this.heap); g.snd.play('win'); }
  }
  dispose() {
    const g=this.d.g,c=g.m.crane;
    c.setVisible(false); c.root.scaling.setAll(1); c.boom.scaling.z=1;
    if(this.opened) g.scn.own([]);
    for(const m of this.site) m.setEnabled(true);
    g.fx.puffs.clear();
    g.fx.puffs.mesh.material!.transparencyMode=this.puffMode;
    for(const m of this.meshes) m.dispose();
    this.meshes.length=0; this.stone.dispose();
  }
}
