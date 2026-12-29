import type { Mesh } from '@babylonjs/core/Meshes/mesh';
import type { PBRMaterial } from '@babylonjs/core/Materials/PBR/pbrMaterial';
import type { Scene } from '@babylonjs/core/scene';
import { Geo, SURF, type Surf, type V2, type V3 } from '../geo/build';
import { Stages } from './structures';
import type { PanelDef } from './house';
import { lattice } from '../machines/dredger';
import { BOXC, box20, cargoShip, fisher, HULL, tetrapod } from './vessel';
import { BR, CAPB, LIGHT, PAVE, portHeight, QUAY } from './portland';
import { rng } from '../core/util';

const C = SURF.concrete, C2 = SURF.concrete2, W = HULL.white, Y = QUAY.y;
/** 燈塔：一節一節吊上去。y 是每節的底 */
const RINGS: { h: number; r0: number; r1: number; c: Surf; n: string }[] = [{ h: 2.3, r0: 1.75, r1: 1.5, c: W, n: '塔基' }, { h: 2.1, r0: 1.5, r1: 1.32, c: HULL.orange, n: '塔身' }, { h: 2.1, r0: 1.32, r1: 1.16, c: W, n: '塔身' }, { h: .7, r0: 1.16, r1: 1.75, c: HULL.orange, n: '平台' }, { h: 2.6, r0: 1, r1: 1, c: W, n: '燈室' }];
const baseY = (i: number) => LIGHT.y + .5 + RINGS.slice(0, i).reduce((s, r) => s + r.h, 0);
export const LAMP_Y = baseY(4) + .95;
const STORE: V2[] = [[47.3, 4.6], [52.6, 4.6], [57.2, 4.8], [43.2, 4.9], [58.8, 8.6]];
function ring(g: Geo, i: number) {
  const first = g.col.length;
  const R = RINGS[i], h = R.h / 2; if (i < 3) { g.lathe([[R.r0 - .28, -h], [R.r0, -h], [R.r1, h - .1], [R.r1 - .02, h], [R.r1 - .28, h]], 28, R.c, {}, false, .9); g.lathe([[R.r1 - .28, h], [R.r0 - .28, -h]], 20, C2, {}, false); g.lathe([[R.r0 + .05, -h], [R.r0 + .05, -h + .12], [R.r0 - .02, -h + .15]], 28, C, {}, false); if (i === 0) { g.box(.95, 1.55, .3, HULL.navy, .05, { p: [0, -h + .8, -R.r0 + .02] }); g.box(1.2, .12, .5, C, .03, { p: [0, -h + 1.66, -R.r0 - .02] }); } else { const s = i & 1 ? 1 : -1; g.box(.42, .72, .3, SURF.black, .05, { p: [.3 * s, .1, -(R.r0 + R.r1) / 2 + .1] }); g.box(.56, .08, .36, C, .02, { p: [.3 * s, -.3, -(R.r0 + R.r1) / 2 + .06] }); } }
  if (i < 3) {
    // 塔筒內壁背光、底部積垢。法蘭與吊耳隨同一塊塔身起落。
    for (let k=first;k<g.col.length;k+=4) {
      const j=k/4*3, inner=g.pos[j]*g.nor[j]+g.pos[j+2]*g.nor[j+2]<-.25;
      const tint=(inner?.36:1)*(g.pos[j+1]<-h+.19?.57:.96);
      for(let t=0;t<3;t++) g.col[k+t]*=tint;
    }
    const a=R.r1;
    g.lathe([[a+.035,h-.19],[a+.035,h-.095],[a,h-.075]],28,HULL.grey,{},false);
    for (let n=0;n<12;n++) {
      const t=n*Math.PI/6;
      g.bolts([[Math.cos(t)*(a-.13),h+.012,Math.sin(t)*(a-.13)]],.055,'y');
    }
    for (const side of [-1,1]) {
      const x=side*a*.8;
      g.rod([x,h-.06,-.15],[x,h+.13,0],.036,SURF.steel);
      g.rod([x,h+.13,0],[x,h-.06,.15],.036,SURF.steel);
    }
    if (i===0) {
      g.box(.76,1.32,.06,HULL.teal,.02,{p:[0,-h+.79,-R.r0-.14]});
      for(let j=0;j<4;j++) g.box(.46,.042,.06,SURF.steel,0,{p:[0,-h+.45+j*.096,-R.r0-.19]});
    }
  }
  else if (i === 3) { g.lathe([[.4, -h], [1.16, -h], [1.62, h - .16], [1.78, h - .14], [1.78, h], [.4, h]], 28, R.c, {}, false); for (let k = 0; k < 14; k++) { const a = k / 14 * 6.283, b = (k + 1) / 14 * 6.283; g.rod([Math.cos(a) * 1.68, h, Math.sin(a) * 1.68], [Math.cos(a) * 1.68, h + .85, Math.sin(a) * 1.68], .025, W, 4); for (const y of [.45, .85]) g.rod([Math.cos(a) * 1.68, h + y, Math.sin(a) * 1.68], [Math.cos(b) * 1.68, h + y, Math.sin(b) * 1.68], .022, W, 4); } }
  else { g.lathe([[.98, -h], [.98, -h + .35], [.92, -h + .38]], 24, W); g.lathe([[.32, -.65], [.4, -.4], [.4, .1], [.32, .35]], 14, SURF.lampw); for (let k = 0; k < 8; k++) { const a = k / 8 * 6.283; g.rod([Math.cos(a) * .92, -h + .35, Math.sin(a) * .92], [Math.cos(a) * .92, .55, Math.sin(a) * .92], .035, HULL.orange, 5); } g.lathe([[1.1, .5], [1.12, .6], [.78, 1], [.3, 1.18], [.1, 1.25], [.1, 1.45], [.16, 1.55], [.1, 1.68], [0, 1.72]].map(([r, y]) => [r, y - .35]) as V2[], 24, HULL.orange); g.rod([0, 1.3, 0], [0, 2, 0], .02, SURF.steel, 4); }
}
export const TOWER: PanelDef[] = RINGS.map((r, i) => ({ name: r.n, make: g => ring(g, i), c: [LIGHT.x, baseY(i) + r.h / 2, LIGHT.z] as V3, d: [r.r0 * 1.7, r.h, r.r0 * 1.7] as V3, mass: [5200, 4200, 3600, 2200, 1800][i], sl: r.h / 2 + 2, at: [[-r.r1 * .8, r.h / 2 - (i === 4 ? .8 : 0), 0], [r.r1 * .8, r.h / 2 - (i === 4 ? .8 : 0), 0]] as V3[], store: STORE[i], sy: r.h / 2 + .02 }));

/** 橋：玩家選的墩位決定長相。跨越大，梁越深 */
export function pierGeo(x: number, bed: number) { const g = new Geo(), t = BR.y - .95; g.box(2.6, .9, 5.4, C, .08, { p: [x, bed + .25, BR.z] }); g.prism([[-1.5, bed], [-1.5, t - 1.1], [-2.9, t - .35], [-2.9, t], [2.9, t], [2.9, t - .35], [1.5, t - 1.1], [1.5, bed]].map(([z, y]) => [BR.z + z, y]) as V2[], 1.15, C, .06, { p: [x, 0, 0] }); g.box(1.3, .5, 3.2, C2, .04, { p: [x, .1, BR.z] }); for (const z of [-1.9, 1.9]) g.box(.6, .1, .6, SURF.rubber, .01, { p: [x, t + .05, BR.z + z] }); return g; }
/** 一跨的梁和橋面，原點在跨中、橋面高 */
export function spanGeo(L: number, ends: [boolean, boolean] = [false, false]) {
  const g = new Geo(), d = .55 + Math.max(0, L - 9) * .045, n = Math.max(2, Math.round(L / 2.2)), G = HULL.teal; for (const z of [-1.9, 1.9]) { g.box(L - .1, .07, .5, G, .01, { p: [0, -.32 - d, z] }); g.box(L - .1, .06, .5, G, .01, { p: [0, -.34, z] }); g.box(L - .1, d, .05, G, 0, { p: [0, -.33 - d / 2, z] }); for (let i = 0; i <= n; i++) g.box(.03, d - .05, .22, G, 0, { p: [-L / 2 + .15 + (L - .3) * i / n, -.33 - d / 2, z + Math.sign(-z) * .1] }); } for (let i = 1; i < n; i += 2) g.box(.1, .3, 3.7, G, .01, { p: [-L / 2 + L * i / n, -.6, 0] });
  g.box(L, .3, 5.9, C, .03, { p: [0, -.16, 0] }); g.at().face([[-L / 2, .001, -2.5], [L / 2, .001, -2.5], [L / 2, .001, 2.5], [-L / 2, .001, 2.5]], [0, 1, 0], SURF.asphalt); for (const s of [-1, 1]) { g.at().face([[-L / 2, .008, s * 2.28 - .05], [L / 2, .008, s * 2.28 - .05], [L / 2, .008, s * 2.28 + .05], [-L / 2, .008, s * 2.28 + .05]], [0, 1, 0], SURF.line); g.box(L, .3, .3, C, .03, { p: [0, .13, s * 2.76] }); for (let i = 0; i < n; i++) g.rod([-L / 2 + (i + .5) * L / n, .28, s * 2.76], [-L / 2 + (i + .5) * L / n, 1, s * 2.76], .035, W, 5); for (const y of [.62, .98]) g.rod([-L / 2, y, s * 2.76], [L / 2, y, s * 2.76], .035, W, 5); }
  for (let i = 0; i < n; i++) g.at().face([[-L / 2 + (i + .2) * L / n, .008, -.05], [-L / 2 + (i + .75) * L / n, .008, -.05], [-L / 2 + (i + .75) * L / n, .008, .05], [-L / 2 + (i + .2) * L / n, .008, .05]], [0, 1, 0], SURF.line); void ends; return g;
}

/** 港口的構造物。1 挖好泊位、2 碼頭、4 燈塔；橋另外照墩位組（bridge） */
export class PortSet extends Stages {
  private fixed: Mesh[] = []; private bmesh: Mesh | null = null; private bkey = ''; private stackM: Mesh | null = null; private stackN = -1; crane!: Mesh; trolley!: Mesh;
  constructor(scene: Scene, paint: PBRMaterial, cast: (m: Mesh) => void) { super(scene, paint, cast); this.build(); this.show(false); }
  private put(g: Geo, n: string, cast = true) { const m = g.mesh(n, this.scene, this.paint); if (cast) this.cast(m); m.receiveShadows = true; m.isPickable = false; m.freezeWorldMatrix(); this.fixed.push(m); return m; }
  private trail?:Mesh;
  island(on:boolean){
    if(on && !this.trail){
      const g=new Geo(),r=rng(2411);
      // 從塔座繞往引道，步道避開待吊裝的塔節與吊車回轉區。
      for(let i=0;i<23;i++){
        const x=43.9+.45*i,z=13.1+.19*i+Math.sin(i*.31)*.46;
        g.box(.48,.18,1.08+r()*.21,i%4?C2:C,.018,
          {p:[x,portHeight(x,z,24)-.04,z],r:[0,-.39-.21*Math.cos(i*.31),0]});
        if(i%4===1) {
          const y=portHeight(x,z+.83,24);
          g.rod([x,y-.14,z+.83],[x,y+.7,z+.83],.078,SURF.wood,6);
        }
      }
      for(const [cx,cz] of [[37,9],[39,15],[46,10],[48,1.2],[54,12],[59,2],[57,15],[42,2]]){
        for(let j=0;j<10;j++){
          const x=cx+(r()-.5)*3.6,z=cz+(r()-.5)*2.2,y=portHeight(x,z,24),w=.22+r()*.69;
          if(y<.2 || Math.hypot(x-LIGHT.x,z-LIGHT.z)<3.35) continue;
          const shrub=j%3!==0;
          const c:Surf=shrub?{...SURF.bark,c:[.038+r()*.067,.103+r()*.11,.023]}:j%2?C2:SURF.track;
          g.lathe([[.59,-.65],[1,.18],[.68,.63],[.1,.84]],6,c,
            {p:[x,y-.08,z],s:[w,w*(shrub?1.32:.89),w*.84],r:[.32*r(),r()*6,r()*.4]});
        }
      }
      this.trail=g.mesh('islandTrail',this.scene,this.paint); this.trail.receiveShadows=true;
      this.cast(this.trail); this.trail.freezeWorldMatrix();
    }
    this.trail?.setEnabled(on);
  }
  private build() {
    { // 岸壁：鋼板樁、老舊的面、防舷材、繫船柱
      const g = new Geo(), stain=rng(321), L = QUAY.x1 - QUAY.x0, cx = (QUAY.x0 + QUAY.x1) / 2, z = QUAY.z; for (let i = 0; i < L / .7; i++) { const x = QUAY.x0 + .35 + i * .7; const dz=z+(i&1?.08:-.04), k=.54+stain()*.64;
        g.box(.42,7.2,.16,{...SURF.rust,c:SURF.rust.c.map(v=>v*k) as V3},.02,{p:[x,Y-4.2,dz]});
        // 潮線長短不一，舊鋼板在水面附近偏暗。
        const y=.12+stain()*.24;
        g.at().face([[x-.21,-.4,dz+.084],[x+.21,-.4,dz+.084],[x+.21,y,dz+.084],[x-.21,y+stain()*.12,dz+.084]],[0,0,1],SURF.bark,0,.42);
       } g.box(L, 7, .2, SURF.rust, 0, { p: [cx, Y - 4.1, z - .16] }); const c0 = CAPB.cx - CAPB.hx, c1 = CAPB.cx + CAPB.hx, seg = (a: number, b: number) => { g.box(b - a, 1, 1.9, C2, .05, { p: [(a + b) / 2, Y - .42, z - .92] }); for (let x = a + 2; x < b; x += 4.4) g.lathe([[.3, 0], [.24, .1], [.2, .34], [.32, .46], [.3, .56], [0, .6]], 12, HULL.black, { p: [x, Y + .06, z - .7] }); }; seg(QUAY.x0, c0); seg(c1, QUAY.x1); for (let x = QUAY.x0 + 1.4; x < QUAY.x1; x += 2.9) { g.box(.5, 1.5, .3, SURF.rubber, .1, { p: [x, .75, z + .24] }); g.rod([x - .3, Y - .3, z + .1], [x - .1, 1.4, z + .3], .02, SURF.cable, 4); } for(const x of [-18.25,-8.8,2.8,11.55]) {
        for(const dx of [-.28,.28]) g.rod([x+dx,-.5,z+.23],[x+dx,Y-.5,z+.23],.042,SURF.yellow);
        for(let j=0;j<6;j++) g.rod([x-.28,.01+j*.22,z+.23],[x+.28,.01+j*.22,z+.23],.03,SURF.worn);
      }
      this.put(g, 'quayw'); }
    { // 後場：倉庫、舊吊桿、燈柱、圍籬
      const g = new Geo(), shed = (x: number, z: number, w: number, d: number, h: number, c: Surf) => { const y = portHeight(x, z, 25); g.prism([[-d / 2, 0], [-d / 2, h], [0, h + d * .16], [d / 2, h], [d / 2, 0]], w, c, .06, { p: [x, y - .1, z] }, W); for (const k of [-1, 1]) { const A = Math.atan(.32), l = d / 2 / Math.cos(A) + .35, N = Math.floor(w / .9); /* 兩片斜屋頂，浪板的肋條跟著斜面 */ g.box(w + .5, .1, l, c, .02, { p: [x, y + h + d * .08 - .06, z + k * (d / 4 + .15)], r: [k * A, 0, 0] }); for (let i = 0; i < N; i++) g.box(.07, .07, l, c, 0, { p: [x - (N - 1) * .45 + i * .9, y + h + d * .08 + .01, z + k * (d / 4 + .15)], r: [k * A, 0, 0] }); } g.box(w * .28, h * .72, .1, HULL.grey, .02, { p: [x - w * .2, y + h * .36, z + d / 2 + .02] }); g.box(w * .28, h * .72, .1, HULL.grey, .02, { p: [x + w * .2, y + h * .36, z + d / 2 + .02] }); for (let i = 0; i < 4; i++) g.box(w * .16, .5, .06, SURF.black, .02, { p: [x - w * .36 + i * w * .24, y + h * .88, z + d / 2 + .03] }); };
      shed(-15, -37, 15, 9, 5, HULL.teal); shed(4, -38, 13, 9, 4.6, HULL.red); shed(24, -36, 9, 8, 4, HULL.navy); for (const x of [-22, -9, 22]) { const z = -29.5, y = portHeight(x, z, 25); g.rod([x, y, z], [x, y + 9, z], .13, SURF.steel, 8, .08); g.rod([x, y + 8.9, z], [x, y + 9.1, z + 2.2], .06, SURF.steel, 6); g.box(.34, .12, .8, SURF.lampw, .03, { p: [x, y + 9, z + 2.4] }); } this.put(g, 'yard'); }
    { // 防波堤和消波塊
      const g = new Geo(), r = rng(77), seg = (x0: number, z0: number, x1: number, z1: number) => { const L = Math.hypot(x1 - x0, z1 - z0), a = Math.atan2(x1 - x0, z1 - z0), ux = (x1 - x0) / L, uz = (z1 - z0) / L; g.box(3.4, 7, L, C2, .1, { p: [(x0 + x1) / 2, -1.9, (z0 + z1) / 2], r: [0, a, 0] }); g.box(.7, 1, L, C, .06, { p: [(x0 + x1) / 2 + uz * 1.3, 2, (z0 + z1) / 2 - ux * 1.3], r: [0, a, 0] }); for (let t = 1; t < L; t += 1.35) for (let k = 0; k < 2; k++) { const o = 3.1 + k * 1.7 + r() * .5; tetrapod(g, [x0 + ux * t + uz * o, .55 - k * .95 + r() * .3, z0 + uz * t - ux * o], 1.12, [r() * 6, r() * 6, 0]); } };
      seg(-33, 62, -12, 66); seg(13, 64, 44, 58); for (const [x, c] of [[-11.4, SURF.red], [12.4, SURF.green]] as [number, Surf][]) { const z = x < 0 ? 66.2 : 64.2; g.lathe([[1.6, -5], [1.6, 1.8], [1.4, 1.9]], 18, C, { p: [x, 0, z] }); g.lathe([[.5, 1.8], [.36, 5.2], [.62, 5.3], [.62, 5.5], [.3, 5.5], [.3, 6.2], [.42, 6.25], [0, 6.6]], 14, c, { p: [x, 0, z] }); } this.put(g, 'mole', false); }
    { // 引道、橋台、燈塔的底座和守燈人小屋
      const g = new Geo(); for (const s of [-1, 1]) { g.box(3.6, 6.8, 6.6, C, .08, { p: [s * 33.6, BR.y - 3.72, BR.z] }); g.box(.5, 1.1, 6.6, C, .05, { p: [s * 32.1, BR.y - .9, BR.z] }); for (let i = 0; i < 12; i++) { const x = s * (35.5 + i * 2.6), y = i ? portHeight(x, BR.z, 25) + .1 : BR.y, x2 = s * (35.5 + (i + 1) * 2.6), y2 = portHeight(x2, BR.z, 25) + .1; g.at().face([[x, y, BR.z - 2.5], [x2, y2, BR.z - 2.5], [x2, y2, BR.z + 2.5], [x, y, BR.z + 2.5]], [0, 1, 0], SURF.asphalt); } g.at().face([[s * 31.9, BR.y + .004, BR.z - 2.5], [s * 35.5, BR.y + .004, BR.z - 2.5], [s * 35.5, BR.y + .004, BR.z + 2.5], [s * 31.9, BR.y + .004, BR.z + 2.5]], [0, 1, 0], SURF.asphalt); for (const z of [-2.76, 2.76]) for (let i = 0; i < 5; i++) { const x = s * (32.3 + i * 1.9); g.rod([x, BR.y - .2, BR.z + z], [x, BR.y + .85, BR.z + z], .06, W, 6); if (i < 4) g.rod([x, BR.y + .7, BR.z + z], [x + s * 1.9, BR.y + .7, BR.z + z], .05, W, 6); } }
      g.lathe([[3.1, -1], [3.1, .3], [2.9, .5], [0, .5]], 30, C, { p: [LIGHT.x, LIGHT.y, LIGHT.z] }); const y = portHeight(54,27,25);
      g.box(5,3,3.8,W,.06,{p:[54,y+1.2,27]});
      g.prism([[-2.3,0],[0,1.5],[2.3,0]],5.4,HULL.red,.05,{p:[54,y+2.7,27]});
      for(const x of [52.5,55.5]) {
        g.box(.88,1.03,.12,HULL.navy,.04,{p:[x,y+1.65,25.1]});
        g.box(1.04,.1,.23,C2,.015,{p:[x,y+1.1,25.08]});
      }
      g.box(1.1,2,.14,HULL.teal,.035,{p:[54,y+.99,25.1]});
      for(let i=0;i<16;i++) {
        const a=i*Math.PI/8;
        g.box(.48,.028,.16,i%2?SURF.yellow:SURF.frame,0,{p:[LIGHT.x+2.67*Math.sin(a),LIGHT.y+.506,LIGHT.z+2.67*Math.cos(a)],r:[0,a,0]});
      }
      this.put(g, 'heads'); }
    { // 2：新碼頭——岸壁頂、柏油、標線、岸邊吊機、第一批貨櫃
      const a = new Geo(); a.box(CAPB.hx * 2, 1, 1.9, C, .05, { p: [CAPB.cx, Y - .42, QUAY.z - .92] }); for (let i = 0; i < 5; i++) a.lathe([[.3, 0], [.24, .1], [.2, .34], [.32, .46], [.3, .56], [0, .6]], 14, SURF.yellow, { p: [CAPB.cx - 7.2 + i * 3.6, Y + .08, QUAY.z - .7] }); this.add(2, a, 'cope', .02, .2, 'grow', .7); const b = new Geo(); b.at().face([[PAVE.cx - PAVE.hx, PAVE.y + .1, PAVE.cz - PAVE.hz], [PAVE.cx + PAVE.hx, PAVE.y + .1, PAVE.cz - PAVE.hz], [PAVE.cx + PAVE.hx, PAVE.y + .1, PAVE.cz + PAVE.hz], [PAVE.cx - PAVE.hx, PAVE.y + .1, PAVE.cz + PAVE.hz]], [0, 1, 0], SURF.asphalt); for (const z of [-15.4, -23.9]) b.box(PAVE.hx * 2, .02, .14, SURF.line, 0, { p: [PAVE.cx, PAVE.y + .108, z] }); for (let i = 0; i < 6; i++) b.box(.12, .02, 3.6, SURF.line, 0, { p: [PAVE.cx - 7.5 + i * 3, PAVE.y + .108, -21.6] }); for (const z of [-13.9, -17.6]) b.box(PAVE.hx * 2 + 4, .09, .12, SURF.steel, .01, { p: [PAVE.cx, PAVE.y + .1, z] }); this.add(2, b, 'pave', .1, .26, 'pop');
      const c = new Geo(), K = HULL.orange, H = 9.4; for (const x of [-2, 2]) { for (const z of [-13.9, -17.6]) { c.box(.42, H, .42, K, .04, { p: [x, H / 2 + .5, z] }); c.box(.9, .5, .7, HULL.black, .08, { p: [x, .32, z] }); } c.box(.36, .4, 4.2, K, .04, { p: [x, H * .52, -15.75] }); c.box(.36, .5, 4.2, K, .04, { p: [x, H + .3, -15.75] }); c.rod([x, 1, -17.6], [x, H * .5, -13.9], .08, K, 6); } for (const z of [-13.9, -17.6]) c.box(4.4, .5, .42, K, .04, { p: [0, H + .3, z] }); for (const x of [-.75, .75]) { c.box(.3, .55, 18.4, K, .04, { p: [x, H + .9, -11.4] }); for (const [za, ya, zb] of [[-13.9, 5.4, -3.4], [-13.9, 5.4, -8.4], [-17.6, 1.4, -20.4]]) c.rod([x * .8, H + .8 + ya * .8, za], [x, H + 1.1, zb], .06, K, 6); c.rod([x * 1.6, H + .4, -13.9], [x * .8, H + 5.2, -13.9], .12, K, 7); } c.box(1.9, .3, .3, K, .03, { p: [0, H + 5.2, -13.9] }); c.box(2.6, 1.6, 2.4, HULL.navy, .08, { p: [0, H + 1.9, -18.4] }); this.stsG = c; this.crane = this.add(5, c, 'sts', .34, .56, 'drop'); const tr = new Geo(); tr.box(1.9, .5, 1.5, HULL.grey, .05, { p: [0, H + .5, 0] }); tr.box(1.1, 1, 1, W, .06, { p: [1.3, H - .2, 0] }); for (const x of [-.7, .7]) for (const z of [-.5, .5]) tr.rod([x, H + .4, z], [x, 5.6, z], .018, SURF.cable, 4); tr.box(1.9, .22, 1.9, SURF.yellow, .03, { p: [0, 5.5, 0] }); this.trolley = this.put(tr, 'trolley'); this.trolley.unfreezeWorldMatrix(); }
    for (let i = 0; i < TOWER.length; i++) { const g = new Geo(), p = new Geo(); TOWER[i].make(p); g.pos = p.pos; g.nor = p.nor; g.col = p.col; g.mr = p.mr; g.ind = p.ind; const [x, y, z] = TOWER[i].c; for (let k = 0; k < g.pos.length; k += 3) { g.pos[k] += x; g.pos[k + 1] += y; g.pos[k + 2] += z; } this.add(4, g, 'tower' + i, .1 + i * .12, .2 + i * .12, 'drop'); }
  }
  /** 造好的橋：照墩位組成一整座，換了墩位才重做 */
  bridge(P: number[] | null, bed: (x: number) => number) { const k = P ? P.join() : ''; if (k !== this.bkey) { this.bmesh?.dispose(); this.bmesh = null; this.bkey = k; if (P) { const g = new Geo(), A = [BR.x0, ...P, BR.x1], take = (q: Geo, x: number, y: number, z: number) => { const o = g.pos.length / 3; for (let i = 0; i < q.pos.length; i += 3) g.pos.push(q.pos[i] + x, q.pos[i + 1] + y, q.pos[i + 2] + z); for (const [a, b] of [[g.nor, q.nor], [g.col, q.col], [g.mr, q.mr]]) for (const v of b) a.push(v); for (const v of q.ind) g.ind.push(v + o); }; for (const x of P) take(pierGeo(x, -bed(x)), 0, 0, 0); for (let i = 0; i < A.length - 1; i++) take(spanGeo(A[i + 1] - A[i]), (A[i] + A[i + 1]) / 2, BR.y, BR.z); const m = this.bmesh = g.mesh('bridge', this.scene, this.paint); this.cast(m); m.receiveShadows = true; m.isPickable = false; m.freezeWorldMatrix(); } } this.bmesh?.setEnabled(!!P); return this.bmesh; }
  /** 貨櫃場：來過幾艘船就堆多高 */
  private boxes: Mesh[] = [];
  prepareYard() {
    if (this.boxes.length) return;
    for (const c of [0, 1, 3]) for (let i = 0; i < 3; i++) {
      const geo = new Geo(); box20(geo, 0, 0, 0, BOXC[c], 1, Math.PI / 2);
      // 色弱玩家也可看貨櫃正面的白條數量。
      const stripes = c === 3 ? 3 : c + 1;
      for (let j = 0; j < stripes; j++) geo.box(.13, .54, .04, W, 0, {p:[(j - (stripes - 1) / 2) * .3, 0, -1.1]});
      const m = geo.mesh('yardBox', this.scene, this.paint);
      m.receiveShadows = true; m.isPickable = false; this.cast(m); m.setEnabled(false); this.boxes.push(m);
    }
  }
  arrange(board: string[]) {
    this.stackM?.setEnabled(false);
    const used = [0, 3, 6];
    board.forEach((s, i) => {
      for (let j = 0; j < s.length; j++) {
        const m = this.boxes[used[s.charCodeAt(j) - 65]++];
        m.position.set(-4 + (i - 2) * 3.4, 2.22 + 1.2 * j, -21); m.setEnabled(true);
      }
    });
  }
  stack(n: number) { n = Math.min(54, n); if (n !== this.stackN) { this.stackN = n; this.stackM?.dispose(); this.stackM = null; if (n) { const g = new Geo(); for (let i = 0; i < n; i++) { const l = Math.floor(i / 18), k = i % 18, x = -21 + (k % 9) * 2.45 + (k % 9 > 4 ? 12.5 : 0), z = -26.2 - Math.floor(k / 9) * 2.3; box20(g, x, 1.62 + .6 + l * 1.2, z, BOXC[(i * 7 + l) % 6], 1, 0); } const m = this.stackM = g.mesh('stack', this.scene, this.paint); this.cast(m); m.receiveShadows = true; m.isPickable = false; m.freezeWorldMatrix(); } } this.stackM?.setEnabled(n > 0); }
  /** 後來添的吊機：同一台重複畫，一次畫完 */ private more: Mesh | null = null; private stsG: Geo | null = null; private lamps: Mesh | null = null;
  /** 長大：等級越高岸邊吊機越多；每蓋一座每日的橋，自己的大橋就多一對路燈 */
  grow(rank: number, lit: number, P: number[] | null) {
    { const n = rank - 1, X = [-13, 13.5, -20]; if (n > 0 && !this.more) { const m = this.more = this.stsG!.mesh('stsn', this.scene, this.paint); this.stsG = null; this.cast(m); m.thinInstanceSetBuffer('matrix', new Float32Array(48), 16, false); m.receiveShadows = true; m.isPickable = false; m.alwaysSelectAsActiveMesh = true; } const m = this.more; if (m) { m.setEnabled(n > 0); if (n > 0) { const b = (m as any)._thinInstanceDataStorage.matrixData as Float32Array; b.fill(0); for (let i = 0; i < n; i++) { const o = i * 16; b[o] = b[o + 5] = b[o + 10] = b[o + 15] = 1; b[o + 12] = X[i]; } m.thinInstanceCount = n; m.thinInstanceBufferUpdated('matrix'); } } }
    lit = Math.min(12, lit); if (P && lit && !this.lamps) { const g = new Geo(); g.rod([0, 0, 0], [0, 4.4, 0], .07, W, 7, .045).rod([0, 4.35, 0], [0, 4.62, -1.1], .04, W, 6).box(.26, .1, .62, SURF.lampw, .03, { p: [0, 4.6, -1.3] }).lathe([[.16, 0], [.16, .12], [.08, .2]], 10, W); const m = this.lamps = g.mesh('lampost', this.scene, this.paint); m.thinInstanceSetBuffer('matrix', new Float32Array(16 * 24), 16, false); m.isPickable = false; m.alwaysSelectAsActiveMesh = true; this.cast(m); }
    const m = this.lamps; if (m) { m.setEnabled(!!P && lit > 0); if (P && lit) { const b = (m as any)._thinInstanceDataStorage.matrixData as Float32Array; b.fill(0); for (let i = 0; i < lit * 2; i++) { const o = i * 16, s = i & 1 ? 1 : -1, k = i >> 1, u = (k & 1 ? 1 : -1) * ((k >> 1) + .5) * 5; b[o] = b[o + 5] = b[o + 15] = 1; b[o + 10] = s; b[o] = s; b[o + 12] = u; b[o + 13] = BR.y; b[o + 14] = BR.z + s * 2.76; } m.thinInstanceCount = lit * 2; m.thinInstanceBufferUpdated('matrix'); } }
  }
  /** 停在旁邊的小船 */
  boats(): Mesh[] { return [fisher(HULL.teal), fisher(HULL.red), cargoShip(HULL.green, 1, 2)].map((g, i) => g.mesh('boat' + i, this.scene, this.paint)); }
  show(on: boolean) { for (const m of this.boxes) m.setEnabled(false); for (const m of this.fixed) m.setEnabled(on); if (!on) { this.island(false); this.more?.setEnabled(false); this.lamps?.setEnabled(false); this.finish([2, 4, 5], -1); this.bmesh?.setEnabled(false); this.stackM?.setEnabled(false); } }
  /** done：2＝碼頭好了、4＝燈塔好了 */
  set(quay: boolean, tower: boolean, cx = 0) { this.show(true); this.finish([2], quay ? 9 : -1); this.finish([5], quay ? 9 : -1); this.finish([4], tower ? 9 : -1); this.trolley.setEnabled(quay); this.trolley.position.set(cx, 0, -15.7); const m = this.whole[5]; if (m && m.position.x !== cx) { m.unfreezeWorldMatrix(); m.position.x = cx; m.computeWorldMatrix(true); m.freezeWorldMatrix(); } }
}
void lattice;
