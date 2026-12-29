/** 軌道、道碴、枕木、棧橋、隧道、車站、號誌與沿線景物 */
import * as THREE from 'three'
import { CLEARING } from './snowline.ts'
import { Kit, ghost, SHADE } from './kit.ts'
import { std, fx, G, type Lay } from './mats.ts'
import type { HF } from './heightfield.ts'
import { A, B, C, DN, DS, D_PRE, PATHS, SPUR, SAND_FROM, SPUR_AT, SPUR_LEN, STATIONS, STUB, S1, S2, Path, altitude, curveLimit, type Station } from './route.ts'
import { clamp, lerp, noise, rng, ss, hy } from './util.ts'
const v = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z)
export const BAZAAR=[[442,-1],[730,-1],[1480,1]]
export const GAUGE = .762
export function makeMats() {
  const glass = fx(new THREE.MeshStandardMaterial({ color: 0x16201f, roughness: .08, metalness: 0, transparent: true, opacity: .42, envMapIntensity: 1.6 }), 'glass')
  return { arch: std({ arch: LAY }), glass }
}
/** 沿線的材料。金屬大於 1 的是會發光的：200 窗、201 燈籠、202 站燈，天黑時一起亮 */
const LAY: Record<string, Lay> = {
  rock: [3, 3, 1, .95, 0, 0, 0, .94],
  ballast: [4, 4, 1.2, 1, 0, 0, 0, .72], rail: [-1, 9, .15, .34, .95, .25, 1, 0, 0x8b8782], timber: [5, 5, 1, .95, 0, 0, 0, .94, 0x7d6a5a], wood: [5, 5, 1, .85, 0, 0, 0, .94], stone: [6, 6, 1, .95, 0, 0, 0, .94], roof: [7, 7, 1, .75, 0, 0, 0, .94], bark: [8, 8, 1, 1, 0, 0, 0, .94],
  paint: [-1, 9, .25, .5, 0, .45, 1, .94], iron: [-1, 9, .35, .55, .75, .6, 1, .94, 0x5b5c5e], plaster: [-1, 9, .5, .95, 0, .6, 0, .94], lamp: [-1, 9, 0, .8, 202, 0, 0, 0, 0x332a1c], win: [-1, 9, 0, .15, 200, 0, 0, 0, 0x18211f], lampion: [-1, 9, 0, .7, 201, 0, 0, .3], flag: [-1, 9, 0, .9, 0, 0, 0, 0],
}
export type Mats = ReturnType<typeof makeMats>
/** 路徑座標系：X 右、Y 上、-Z 前進 */
export function frame(p: Path, s: number, off = 0, out = new THREE.Matrix4()) { const q = p.pos(s, { x: 0, y: 0, z: 0 }), t = p.at(p.th, s); out.makeRotationY(-t); out.setPosition(q.x + Math.cos(t) * off, q.y, q.z + Math.sin(t) * off); return out }
type Run = { p: Path, a: number, b: number, off?: (s: number) => number, flat?: boolean }
export const LOOP: Record<string, number> = { qz: -4.3, sk: -4.3, ws: -4.3, yd: -4.3 }
export const loopOff = (st: Station) => (s: number) => LOOP[st.id] * st.side * ss(st.a - 62, st.a - 18, s) * (1 - ss(st.b + 14, st.b + 58, s))
export class Track {
  group = new THREE.Group(); M: Mats = makeMats(); private sl!: THREE.InstancedMesh; private sc = new Map<number, number[]>(); private lx = 1e9; private lz = 1e9; private la = 0
  /** near／far：近看的鋼軌有完整斷面，遠的只剩三個面 */ chunks: { o: THREE.Object3D, x: number, z: number, r: number, near?: THREE.Object3D, far?: THREE.Object3D, /** 窗玻璃 */ pane?: THREE.Object3D, /** 沒亮的燈，遠了不畫 */ lit?: THREE.MeshStandardMaterial }[] = []; signals: Signal[] = []; private wires!: THREE.LineSegments; private pole: { p: Path, s: number, F: THREE.Matrix4 }[] = []; private boards: Plate[] = []
  lampPos: THREE.Vector3[] = []; tunnels: { a: THREE.Vector4, b: THREE.Vector4, c: THREE.Vector3 }[] = []; crossing!: { arms: THREE.Object3D[], lights: THREE.MeshStandardMaterial[], s: number }; range = 620
  /** 首頁看不到的遠處先不蓋，記在 late；首頁出來以後再由 world.later() 一段一段補 */ late: (() => void)[] = []; private far(p: Path, a: number, b: number) { const q = p.pos((a + b) / 2, { x: 0, y: 0, z: 0 }), h = this.home; return !!h && Math.hypot(q.x - h.x, q.z - h.z) > 800 + (b - a) / 2 }
  constructor(private hf: HF, private home?: { x: number, z: number }) { }
  // 沿線佈景按趟建立，分段烘進既有軌道材質。離開時不留在共用路網。
  private backdrop?:THREE.Group
  undress() {
    this.backdrop?.removeFromParent()
    this.backdrop?.traverse(o=>{ if(o instanceof THREE.Mesh) o.geometry.dispose() })
    this.backdrop=undefined
  }
  *dress(id:string, market:boolean) {
    const group=this.backdrop=new THREE.Group(), hf=this.hf, q=rng(730)
    this.group.add(group)
    const ground=(p:Path,s:number,x:number)=>{
      const m=frame(p,s,x), e=m.elements
      e[13]=hf.height(e[12],e[14])
      return m
    }
    if(id==='s1'||id==='s3'||id==='s4'){
      const rock=new THREE.IcosahedronGeometry(1).scale(1.45,.84,1)
      const start=id==='s1'?385:2380, end=id==='s1'?1090:3220
      for(let a=start;a<end;a+=280){
        const k=new Kit()
        for(let s=a;s<Math.min(a+280,end);s+=16+q()*19){
          if(DS.inStruct(s))continue
          const side=q()<.5?-1:1, x=side*(9+q()*12)
          for(let i=0;i<4;i++){
            const m=ground(DS,s+q()*6,x+side*q()*4), e=m.elements
            if(hf.trackDist(e[12],e[14])<8 || CLEARING.some(([a,b,r])=>(a-e[12])**2+(b-e[14])**2<(r+2)**2))continue
            const r=(.45+q()*1.6)*(1-i*.17)
            k.tint(.41,.46,.54).at(e[12],e[13]-.16*r,e[14],()=>k.add('rock',rock,.38),q()*6,.35*q(),q()-.5,r)
          }
        }
        group.add(k.build(this.M)); yield
      }
    } else if(market) {
      const k=new Kit()
      for(const [s,side] of BAZAAR){
        const red=side<0
        for(const i of [-1,1]) k.in(ground(A,s+i*1.85,side*8),()=>{
          for(const z of [-1.4,1.4]) for(const x of [-.83,.83])
            k.tint(1.3).box('timber',x,1.06,z,.095,2.97,.095,0)
          for(let j=-3;j<=3;j++){
            if(j%2) k.tint(.9,.72,.43)
            else if(red===(i===1)) k.tint(.64,.076,.025)
            else k.tint(.04,.29,.27)
            k.box('flag',0,2.5,j*.48,2.66,.07,.481,0,1,[0,0,side*.19])
            k.box('flag',-side*1.27,2.13,j*.48,.06,.28,.48,0)
          }
          k.tint(1.35).box('wood',-side*.65,.36,0,.68,.95,2.9,0)
          for(let j=-1;j<=1;j++){
            k.tint(1.7,1.3,.9).box('wood',-side*.65,.9,j*.88,.65,.22,.8,0)
            for(let n=0;n<6;n++) {
              k.tint(...(j===0?[.42,.54,.045]:j===i?[.89,.29,.018]:[.65,.042,.018]) as [number,number,number])
              k.sphere('paint',-side*.65+(n%2-.5)*.24,1.03,j*.88+(n%3-1)*.23,.14,5,3)
            }
          }
        })
        yield
      }
      group.add(k.build(this.M))
    } else if(id==='m1'||id==='r1'){
      // 兩幢屋的偏移分別避開既有樹幹與灌水田。
      for(const [s,side,left,right] of [[224,-1,31,46],[489,1,27,38],[960,-1,30,43],[1250,1,50,32]]){
        const k=new Kit()
        let last:THREE.Vector3|undefined
        for(let i=-2;i<=2;i++){
          const f=ground(A,s+32*i,side*(24+i*4)), tip=v(0,5.9,0).applyMatrix4(f)
          k.in(f,()=>{
            k.tint(.96).cylY('timber',0,2.82,0,.135,6.7,6,.086)
            k.box('timber',0,5.68,0,1.8,.14,.14,0)
            for(const x of [-.7,0,.7])k.tint(.5,.61,.57).cylY('stone',x,5.88,0,.09,.27,5)
          })
          if(last){
            const mid=tip.clone().lerp(last,.5); mid.y-=.82
            k.tint(.18).beam('iron',last,mid,.038,.038)
            k.beam('iron',mid,tip,.038,.038)
          }
          last=tip
        }
        for(const i of [-1,1]) k.in(ground(A,s+11*i,side*(i<0?left:right)),()=>{
          const h=3.4+i*.53
          k.tint(.67,.47+i*.13,.29+i*.18).box('plaster',0,h/2-.5,0,6,h+1,9,0)
          k.extrude('plaster',[[-3,h],[3,h],[0,h+.98]],9)
          k.tint(.68).box('stone',0,0,0,6.2,1.2,9.2,0)
          for(const e of [-1,1]){
            k.tint(1.5,.72,.43).box('roof',e*1.8,h+.38,0,4,.2,10.6,0,.5,[0,0,-e*.34])
            for(const z of [-2.7,0,2.7]) k.tint(.24).box('wood',e*3.04,1.54,z,.12,1.47,1.45,0)
          }
        })
        group.add(k.build(this.M)); yield
      }
    }
    group.traverse(o=>{ o.updateMatrix(); o.matrixAutoUpdate=false })
  }
  *make() {
    const M = this.M, runs: Run[] = [{ p: A, a: 0, b: A.len }, { p: B, a: STUB - 2, b: B.len }, { p: C, a: STUB - 2, b: C.len }, { p: DS, a: D_PRE, b: DS.len }, { p: SPUR, a: SPUR_AT, b: SPUR.len }]
    for (const st of STATIONS) if (LOOP[st.id]) { const p = PATHS[st.path]; runs.push({ p, a: Math.max(1, st.a - 62), b: Math.min(p.len, st.b + 58), off: loopOff(st), flat: true }) }
    this.wires = this.poles(); yield
    for (const r of runs) yield* this.run(r)
    const g = new THREE.BoxGeometry(1.62, .13, .2); { const u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * .12 + .01, u.getY(i) * 1.2) } { /* 底面埋在石碴裡，不畫 */ const I = Array.from(g.index!.array); I.splice(18, 6); g.setIndex(I) }
    { const k = new Kit(); k.tint(1.24, 1.36, 1.5); k.add('timber', g); this.sl = new THREE.InstancedMesh(k.pack(LAY), std({ arch: LAY }), 700) }
    this.sl.frustumCulled = false; this.sl.receiveShadow = true; this.group.add(this.sl)
    for (const p of [A, C, DS]) for (const q of p.structs) if (q.kind !== 'tunnel') { const f = () => q.kind === 'trestle' ? this.trestle(p, q.a, q.b) : p === DS ? this.steel(p, q.a, q.b) : this.girder(p, q.a, q.b); if (this.far(p, q.a, q.b)) this.late.push(f); else { f(); yield } } else { this.tunnel(p, q.a, q.b, q.name!); yield }
    const distant=STATIONS.filter(st=>this.far(PATHS[st.path],st.a,st.b))
    for(const st of STATIONS)if(!distant.includes(st)){yield* this.station(st);yield}
    // 遠站的站牌共用第二張圖集，使用相同材質程式。
    for(const st of distant)this.late.push(()=>{ for(const _ of this.station(st)); })
    this.buffer(A, A.len); this.buffer(B, B.len); this.gate = this.buffer(C, C.len); this.buffer(DS, DS.len); for (const r of DS.rack) this.cog(DS, r.a, r.b); this.spurEnd()
    for (const [p, s, side] of [[A, S1 + 4, -1], [B, S2 + 4, 1], [DN, SPUR_AT - 3, -1]] as const) this.switchStand(p, s, side)
    yield; this.level(); yield; this.scenery(); yield; this.signs(); yield; { const m = plates(this.boards, 2048); m.frustumCulled = false; this.group.add(m) }
    const start=this.boards.length
    if(distant.length)this.late.push(()=>{
      const m=plates(this.boards.slice(start),2048);m.frustumCulled=false;this.group.add(m)
    })
    this.group.traverse(o => { o.updateMatrix(); /* 欄杆會動，其他都固定 */ o.matrixAutoUpdate = !!o.userData.live })
  }
  /** 雲頂站盡頭的車止：往雪山開的時候打開 */ private gate!: THREE.Object3D; open(b: boolean) { for (const c of this.gate.children) c.visible = !b }
  private put(k: Kit, x: number, z: number, r: number, shadow = true) { const o = k.build(this.M, shadow); this.group.add(o); this.chunks.push({ o, x, z, r, pane: o.children.find(q => q.name === 'glass') }); return o }
  private *run(r: Run) {
    const M = this.M, { p } = r, off = r.off ?? (() => 0), CH = 160
    for (let a = r.a; a < r.b - 1; a += CH) { const b = Math.min(r.b, a + CH), one = () => {
      const n = Math.ceil((b - a) / 2), k = new Kit(), bq = k.buf('ballast'), rq = k.buf('rail'), kf = new Kit(), fb = kf.buf('ballast'), fr = kf.buf('rail'); let bo = -1, ro = 0, fo = -1, rf = -1; const F = new THREE.Matrix4(), q = v(), P = v(), m = (a + b) / 2, c = p.pos(m, { x: 0, y: 0, z: 0 })
      const prof: [number, number, number][] = [[-2.15, -.95, .5], [-1.3, -.2, .8], [-.95, -.15, .85], [.95, -.15, .85], [1.3, -.2, .8], [2.15, -.95, .5]]
      const rp: [number, number, number, number][] = [[-.062, -.11, -1, .3], [-.03, -.075, -1, .28], [-.028, -.004, -1, .5], [-.022, 0, 0, 1.25], [.022, 0, 0, 1.25], [.028, -.004, 1, .5], [.03, -.075, 1, .28], [.062, -.11, 1, .3]]
      for (let i = 0; i <= n; i++) {
        const s = Math.min(b, a + i * 2), o = off(s); frame(p, s, 0, F); const st = p.inStruct(s), bare = st && st.kind !== 'tunnel', lo = i === n || !(i & 1)
        if (!bare && !(r.off && Math.abs(o) < 1.2)) { const o0 = bq.p.length / 3; for (const [x, y, c2] of prof) { P.set(x + o, y, 0).applyMatrix4(F); bq.p.push(P.x, P.y, P.z); q.set(Math.abs(x) > 1.2 ? Math.sign(x) * .6 : 0, .8, 0).transformDirection(F); bq.n.push(q.x, q.y, q.z); bq.u.push((x + o) * .72, s * .72); bq.c.push(c2, c2, c2) } if (lo) { const o1 = fb.p.length / 3; for (const j of [0, 1, 4, 5]) { const w = (o0 + j) * 3; fb.p.push(bq.p[w], bq.p[w + 1], bq.p[w + 2]); fb.n.push(bq.n[w], bq.n[w + 1], bq.n[w + 2]); fb.u.push(bq.u[(o0 + j) * 2], bq.u[(o0 + j) * 2 + 1]); fb.c.push(1, 1, 1) } if (fo >= 0) for (let j = 0; j < 3; j++) fb.i.push(fo + j, fo + j + 1, o1 + j, fo + j + 1, o1 + j + 1, o1 + j); fo = o1 } if (bo >= 0) for (let j = 0; j < 5; j++) bq.i.push(bo + j, bo + j + 1, o0 + j, bo + j + 1, o0 + j + 1, o0 + j); bo = o0 } else bo = fo = -1
        const r0 = rq.p.length / 3; for (const sd of [-1, 1]) for (const [x, y, nx, c2] of rp) { P.set(sd * (GAUGE / 2 + .022) + x + o, y, 0).applyMatrix4(F); rq.p.push(P.x, P.y, P.z); q.set(nx, nx ? .15 : 1, 0).transformDirection(F); rq.n.push(q.x, q.y, q.z); rq.u.push(x * 2, s * .5); rq.c.push(c2, c2 * (c2 < 1 ? .82 : 1), c2 * (c2 < 1 ? .7 : 1)) }
        if (i) for (const e of [0, 8]) for (let j = 0; j < 7; j++) { const A0 = ro + e + j, B0 = r0 + e + j; rq.i.push(A0, A0 + 1, B0, A0 + 1, B0 + 1, B0) } ro = r0
        if (lo) { const o1 = fr.p.length / 3; for (const j of [0, 3, 4, 7, 8, 11, 12, 15]) { const w = (r0 + j) * 3; for (const [d, q2] of [[fr.p, rq.p], [fr.n, rq.n], [fr.c, rq.c]]) d.push(q2[w], q2[w + 1], q2[w + 2]); fr.u.push(rq.u[(r0 + j) * 2], rq.u[(r0 + j) * 2 + 1]) } if (rf >= 0) for (const e of [0, 4]) for (let j = 0; j < 3; j++) fr.i.push(rf + e + j, rf + e + j + 1, o1 + e + j, rf + e + j + 1, o1 + e + j + 1, o1 + e + j); rf = o1 }
      }
      if (!r.off) for (const q of this.pole) if (q.p === p && q.s >= a && q.s < b) for (const K of [k, kf]) K.in(q.F, () => { K.tint(1.5); K.cylY('timber', 0, 0, 0, .1, 7.4, K === k ? 7 : 4, .065, true); K.box('timber', 0, 3.2, 0, 1.3, .1, .1, 0) })
      if (!bq.p.length) for (const K of [k, kf]) K.bufs.delete('ballast'); const o = this.put(k, c.x, c.z, CH / 2, false), far = kf.build(M, false), near = o.children[0], ch = this.chunks[this.chunks.length - 1]; o.add(far); ch.near = near; ch.far = far; far.visible = false }
      if (this.far(p, a, b)) this.late.push(one); else { one(); yield }
    }
    for (let s = r.a + .3; s < r.b; s += .64) { const o = off(s); if (r.off && Math.abs(o) < 1.3) continue; if (p.inStruct(s)?.kind === 'tunnel' && 0) continue; const q = p.pos(s, { x: 0, y: 0, z: 0 }), t = p.at(p.th, s), x = q.x + Math.cos(t) * o, z = q.z + Math.sin(t) * o, key = (Math.floor(x / 48) + 500) * 2000 + Math.floor(z / 48) + 1000; let a = this.sc.get(key); if (!a) this.sc.set(key, a = []); a.push(x, q.y, z, t, (s * 7.31) % 1) }
  }
  private trestle(p: Path, a: number, b: number) {
    const k = new Kit(), n = Math.round((b - a) / 5.2), F = new THREE.Matrix4(), T = 'timber', prev: (THREE.Vector3[][] | null)[] = [null], q = rng(5)
    const W = (s: number, x: number, y: number) => v(x, y, 0).applyMatrix4(frame(p, s, 0, F))
    for (let i = 0; i <= n; i++) {
      const s = a + (b - a) * i / n; frame(p, s, 0, F); const c = p.pos(s, { x: 0, y: 0, z: 0 }), H = Math.min(...[-3, 0, 3].map(d => { const w = W(s, d, 0); return this.hf.height(w.x, w.z) })) - c.y - .4; frame(p, s, 0, F)
      const h = Math.min(H, -.8), t = .72 + q() * .3; k.tint(t, t, t); k.in(F.clone(), () => {
        k.box(T, 0, -.62, 0, 3.0, .3, .3, 0, 1); const bat = .17, lv = Math.max(1, Math.round((-h - .7) / 5.2)), X = (x0: number, sl: number, y: number) => x0 + Math.sign(x0) * (-y - .7) * sl
        for (const [x0, sl] of [[-.42, 0.02], [.42, .02], [-1.15, bat], [1.15, bat]] as const) k.beam(T, v(x0, -.75, 0), v(X(x0, sl, h), h, 0), .27, .27)
        for (let l = 0; l < lv; l++) { const y0 = lerp(-.8, h + .3, l / lv), y1 = lerp(-.8, h + .3, (l + 1) / lv), w0 = X(1.15, bat, y0) + .25, w1 = X(1.15, bat, y1) + .25; k.box(T, 0, y1, 0, w1 * 2, .22, .16, 0, 1); k.beam(T, v(-w0, y0 - .1, .19), v(w1, y1, .19), .08, .2); k.beam(T, v(w0, y0 - .1, -.19), v(-w1, y1, -.19), .08, .2) }
      })
      const lay: THREE.Vector3[][] = []; for (let l = 0; l < 6; l++) { const y = -2.6 - l * 5; if (y < h + .5) break; const w = 1.15 + (-y - .7) * .17; lay.push([W(s, -w, y), W(s, w, y), W(s, -w, y + 2.6 - 5), W(s, w, y - 2.4)]) }
      const pr = prev[0]; if (pr) for (let l = 0; l < Math.min(lay.length, pr.length); l++) for (const e of [0, 1]) { k.beam(T, pr[l][e], lay[l][e], .12, .2); if ((i + l) % 2 && l + 1 < Math.min(lay.length, pr.length)) k.beam(T, pr[l][e], lay[l + 1][e], .1, .18) } prev[0] = lay
      if (i < n) { const s2 = a + (b - a) * (i + 1) / n; k.tint(.85); for (const x of [-.62, -.38, .38, .62]) k.beam(T, W(s, x, -.36), W(s2, x, -.36), .2, .3); for (const x of [-.92, .92]) k.beam(T, W(s, x, -.04), W(s2, x, -.04), .14, .12)
        k.tint(.95); k.beam(T, W(s, 1.35, -.12), W(s2, 1.35, -.12), .62, .06); for (const y of [.5, .98]) k.beam(T, W(s, 1.66, y), W(s2, 1.66, y), .05, .07); k.beam(T, W(s, 1.66, -.3), W(s, 1.66, 1.02), .08, .08); const sm = (s + s2) / 2; k.beam(T, W(sm, 1.66, -.3), W(sm, 1.66, 1.02), .08, .08); k.beam(T, W(s, 1.1, -.5), W(s, 1.7, -.2), .1, .1) }
    }
    k.tint(1); for (const s of [a - .6, b + .6]) k.in(frame(p, s), () => { k.box('stone', 0, -1.9, 0, 4.4, 3.2, 1.4, .05, .33) })
    const c = p.pos((a + b) / 2, { x: 0, y: 0, z: 0 }); this.put(k, c.x, c.z, 70)
  }
  stream!: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshStandardMaterial>
  private girder(p: Path, a: number, b: number) {
    const k = new Kit(), n = 8, F = new THREE.Matrix4(); k.tint(.34, .42, .36)
    for (let i = 0; i < n; i++) { const s = a + (b - a) * i / n, e = a + (b - a) * (i + 1) / n; for (const x of [-.85, .85]) { const P = v(x, -.75, 0).applyMatrix4(frame(p, s, 0, F)), Q = v(x, -.75, 0).applyMatrix4(frame(p, e, 0, F)); k.beam('paint', P, Q, .035, 1.05, .5); for (const y of [.52, -.52]) k.beam('paint', P.clone().setY(P.y + y), Q.clone().setY(Q.y + y), .32, .04, .5); k.in(frame(p, s, 0, F), () => { k.box('paint', x, -.75, 0, .26, 1.0, .03, 0); for (let r = 0; r < 6; r++) k.rivet('paint', x + Math.sign(x) * .02, -1.15 + r * .16, .06, Math.sign(x), 0, 0, .02) }) } k.in(frame(p, s, 0, F), () => k.beam('paint', v(-.8, -1.1, 0), v(.8, -1.1, -4), .08, .08)) }
    k.tint(1); for (const s of [a, b, (a + b) / 2]) k.in(frame(p, s), () => k.box('stone', 0, -4.3, 0, 3.4, 5.9, 1.5, .06, .33))
    const c = p.pos((a + b) / 2, { x: 0, y: 0, z: 0 }); this.put(k, c.x, c.z, 25)
    // 溪水
    const w = new THREE.Mesh(new THREE.PlaneGeometry(9, 130, 6, 40).rotateX(-Math.PI / 2), fx(new THREE.MeshStandardMaterial({ color: 0x24443c, roughness: .08, metalness: .1, transparent: true, opacity: .86 }), 'water', s => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vUv;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvUv=uv;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nprecision highp sampler2DArray; uniform sampler2DArray tNrm; varying vec2 vUv; uniform float uTime;').replace('#include <normal_fragment_maps>', 'vec2 wq=vUv*vec2(3.,40.); vec3 w1=texture(tNrm,vec3(wq+vec2(0.,uTime*.12),9.)).xyz*2.-1.; vec3 w2=texture(tNrm,vec3(wq*1.7-vec2(.1,uTime*-.2),9.)).xyz*2.-1.; normal=normalize(normal+(viewMatrix*vec4(w1.x+w2.x,0.,w1.y+w2.y,0.)).xyz*.35);') }))
    this.stream = w
    w.geometry.computeVertexNormals(); const t = p.at(p.th, (a + b) / 2) + Math.PI / 2; w.rotation.y = -t; w.position.set(c.x, this.hf.height(c.x, c.z) + .55, c.z); w.receiveShadow = true; this.group.add(w); this.chunks.push({ o: w, x: c.x, z: c.z, r: 60 })
  }
  /** 雪山線的紅色鋼橋：兩片鋼板梁、斜撐，下面一座座鋼塔站到山溝裡 */
  private steel(p: Path, a: number, b: number) {
    const k = new Kit(), n = Math.round((b - a) / 9), F = new THREE.Matrix4(), W = (s: number, x: number, y: number) => v(x, y, 0).applyMatrix4(frame(p, s, 0, F)), R: [number, number, number] = [.62, .1, .05]
    for (let i = 0; i < n; i++) {
      const s = a + (b - a) * i / n, e = a + (b - a) * (i + 1) / n; k.tint(...R); for (const x of [-.95, .95]) { k.beam('paint', W(s, x, -1), W(e, x, -1), .04, 1.5, .5); for (const y of [-.28, -1.74]) k.beam('paint', W(s, x, y), W(e, x, y), .34, .05, .5) } k.beam('paint', W(s, -.95, -1.7), W(e, .95, -1.7), .09, .09); k.beam('paint', W(s, .95, -1.7), W(s, -.95, -1.7), .09, .09)
      k.tint(.9); for (const x of [-.72, .72]) k.beam('timber', W(s, x, -.02), W(e, x, -.02), .16, .12); k.tint(...R); for (const x of [-1.55, 1.55]) { for (const y of [.45, .95]) k.beam('paint', W(s, x, y), W(e, x, y), .05, .05); for (const q of [s, (s + e) / 2]) { k.beam('paint', W(q, x, -.3), W(q, x, .98), .06, .06); k.beam('paint', W(q, x * .6, -.32), W(q, x, -.28), .08, .06) } } k.tint(.8); for (const x of [-1.25, 1.25]) k.beam('timber', W(s, x, -.22), W(e, x, -.22), .56, .05)
      if (i && !(i % 2)) { // 鋼塔
        const g = Math.min(...[-2.6, 0, 2.6].map(x => { const w = W(s, x, 0); return this.hf.height(w.x, w.z) })) - p.at(p.y, s) - .5, T = -1.8, H = T - g; if (H < 1) continue; const lv = Math.max(1, Math.round(H / 4.5)), bx = (y: number) => 1 + (T - y) * .13, bz = 1.5, P = (x: number, y: number, z: number) => v(x, y, z).applyMatrix4(frame(p, s, 0, F)); k.tint(...R)
        for (const z of [-bz, bz]) for (const x of [-1, 1]) k.beam('paint', P(x * bx(T), T, z), P(x * bx(g), g, z), .24, .24)
        for (let l = 0; l < lv; l++) { const y0 = lerp(T, g, l / lv), y1 = lerp(T, g, (l + 1) / lv), w0 = bx(y0), w1 = bx(y1); for (const z of [-bz, bz]) { k.beam('paint', P(-w0, y0, z), P(w1, y1, z), .08, .12); k.beam('paint', P(w0, y0, z), P(-w1, y1, z), .08, .12); k.beam('paint', P(-w1, y1, z), P(w1, y1, z), .12, .14) } for (const x of [-1, 1]) { k.beam('paint', P(x * w0, y0, -bz), P(x * w1, y1, bz), .08, .1); k.beam('paint', P(x * w1, y1, -bz), P(x * w1, y1, bz), .1, .12) } }
        k.tint(1); for (const z of [-bz, bz]) for (const x of [-1, 1]) k.in(frame(p, s, 0, F), () => k.box('stone', x * bx(g), g - .1, z, 1.1, 1.5, 1.1, .05, .33)); k.tint(...R)
      }
    }
    k.tint(1); for (const s of [a - .7, b + .7]) k.in(frame(p, s), () => k.box('stone', 0, -2.4, 0, 4.4, 4.4, 1.6, .05, .33))
    const c = p.pos((a + b) / 2, { x: 0, y: 0, z: 0 }); this.put(k, c.x, c.z, (b - a) / 2 + 6)
  }
  /** 齒軌：兩條鋼板夾著一根根橫齒，躺在軌道正中央 */
  private cog(p: Path, a: number, b: number) {
    const F = new THREE.Matrix4(), W = (s: number, x: number, y: number) => v(x, y, 0).applyMatrix4(frame(p, s, 0, F))
    for (let s0 = a; s0 < b; s0 += 56) { const e0 = Math.min(b, s0 + 56), k = new Kit(); k.tint(1.05); for (let s = s0; s < e0; s += 4) { const e = Math.min(e0, s + 4); for (const x of [-.085, .085]) k.beam('rail', W(s, x, .005), W(e, x, .005), .022, .13) } const q = k.buf('rail'); for (let s = s0; s < e0; s += .16) { const o = q.p.length / 3, P = [W(s, -.075, .05), W(s, .075, .05), W(s + .055, .075, .062), W(s + .055, -.075, .062), W(s + .07, .075, -.03), W(s + .07, -.075, -.03)]; for (const w of P) { q.p.push(w.x, w.y, w.z); q.n.push(0, 1, 0); q.u.push(0, 0); q.c.push(1.5, 1.5, 1.45) } q.i.push(o, o + 1, o + 2, o, o + 2, o + 3, o + 3, o + 2, o + 4, o + 3, o + 4, o + 5) } const c = p.pos((s0 + e0) / 2, { x: 0, y: 0, z: 0 }), o = this.put(k, c.x, c.z, 28, false); this.chunks[this.chunks.length - 1].r = -200; void o }
    for (const [s, w] of [[a, 1], [b, -1]] as const) { const k = new Kit(); k.in(frame(p, s, 2.15), () => { k.tint(.86); k.cylY('paint', 0, .5, 0, .045, 2.1, 8) }); const c = p.pos(s, { x: 0, y: 0, z: 0 }); this.put(k, c.x, c.z, 3); this.boards.push({ t: 'cog' + w, w: .78, h: .78, x: 2.15, y: 1.7, z: .06, ry: 0, m: frame(p, s), round: true, o: { bg: '#1c4f86', fg: '#fff', w: 160, h: 160, font: '' }, draw: x => { x.fillStyle = '#1c4f86'; x.fillRect(0, 0, 160, 160); x.translate(80, 80); x.fillStyle = '#fff'; for (let i = 0; i < 10; i++) { x.rotate(Math.PI / 5); x.fillRect(-9, -62, 18, 24) } x.beginPath(); x.arc(0, 0, 44, 0, 7); x.fill(); x.fillStyle = '#1c4f86'; x.beginPath(); x.arc(0, 0, 20, 0, 7); x.fill(); if (w < 0) { x.rotate(-.8); x.fillStyle = '#c23a2a'; x.fillRect(-9, -76, 18, 152) } } }) }
  }
  private tunnel(p: Path, a: number, b: number, name: string) {
    const k = new Kit(), w = 2.1, sh = 2.3, F = new THREE.Matrix4(), prof: [number, number, number, number][] = [[-w, -.6, 1, 0], [-w, .9, 1, 0], [-w, sh, 1, 0]]; for (let i = 1; i < 8; i++) { const t = Math.PI * (1 - i / 8); prof.push([Math.cos(t) * w, sh + Math.sin(t) * w, -Math.cos(t), -Math.sin(t)]) } prof.push([w, sh, -1, 0], [w, .9, -1, 0], [w, -.6, -1, 0])
    const q = k.buf('stone'), P = v(), N = v(), n = Math.ceil((b - a) / 3); let po = 0
    for (let i = 0; i <= n; i++) { const s = a - .4 + (b - a + .8) * i / n; frame(p, s, 0, F); const o = q.p.length / 3; let u = 0; prof.forEach(([x, y, nx, ny], j) => { if (j) u += Math.hypot(x - prof[j - 1][0], y - prof[j - 1][1]); P.set(x, y, 0).applyMatrix4(F); N.set(nx, ny, 0).transformDirection(F); q.p.push(P.x, P.y, P.z); q.n.push(N.x, N.y, N.z); q.u.push(s * .33, u * .33); const e = Math.min(i, n - i), c = lerp(1, .5, clamp(e / 4)); q.c.push(c * .8, c * .78, c * .74) }); if (i) for (let j = 0; j < prof.length - 1; j++) q.i.push(po + j, o + j, po + j + 1, po + j + 1, o + j, o + j + 1); po = o }
    for (const [s, dir] of [[a, 1], [b, -1]] as const) k.in(frame(p, s), () => k.at(0, 0, 0, () => {
      const S = new THREE.Shape([new THREE.Vector2(-6.4, -1.4), new THREE.Vector2(6.4, -1.4), new THREE.Vector2(6.4, 4.4), new THREE.Vector2(4.6, 6.2), new THREE.Vector2(-4.6, 6.2), new THREE.Vector2(-6.4, 4.4)]), H = new THREE.Path(); H.moveTo(-w, -1.3); H.lineTo(-w, sh); H.absarc(0, sh, w, Math.PI, 0, true); H.lineTo(w, -1.3); H.closePath(); S.holes.push(H)
      const g = new THREE.ExtrudeGeometry(S, { depth: 1, bevelEnabled: false }); k.tint(1); k.add('stone', g, .33); k.box('stone', 0, 6.35, .5, 10, .4, 1.3, .05, .33); for (const x of [-3.4, 3.4]) k.box('stone', x, 2.2, 1.15, .9, 7.4, .5, .05, .33)
      for (let i = 0; i <= 12; i++) { const t = Math.PI * i / 12; k.tint(.82 + (i % 2) * .16); k.at(Math.cos(t) * (w + .22), sh + Math.sin(t) * (w + .22), 1.08, () => k.box('stone', 0, 0, 0, i === 6 ? .8 : .58, .54, .3, .03, .5), 0, 0, t) } k.tint(1)
      for (const x of [-1, 1]) k.box('stone', x * 7.9, .9, -1.6, .7, 4.6, 5, .05, .33, [0, x * -.35, 0])
    }, dir > 0 ? 0 : Math.PI))
    k.tint(1); for (let s = a + 14; s < b - 8; s += 24) k.in(frame(p, s), () => { k.box('iron', -1.95, 2.5, 0, .16, .1, .12, 0); k.sphere('lamp', -1.86, 2.42, 0, .07) })
    const c = p.pos((a + b) / 2, { x: 0, y: 0, z: 0 }); this.put(k, c.x, c.z, (b - a) / 2 + 15)
    for (const [s, dir] of [[a, 1], [b, -1]] as const) this.boards.push({ t: name, w: 2.6, h: .62, x: 0, y: 5.45, z: dir > 0 ? 1.02 : -1.02, ry: dir > 0 ? 0 : Math.PI, m: frame(p, s), o: { bg: '#d8d2c2', fg: '#1b1a17', w: 512, h: 122, font: '700 84px "Noto Serif TC","PMingLiU",serif' } })
    const pa = p.pos(a, { x: 0, y: 0, z: 0 }), pb = p.pos(b, { x: 0, y: 0, z: 0 }); this.tunnels.push({ a: new THREE.Vector4(pa.x, pa.y, pa.z, p.at(p.th, a)), b: new THREE.Vector4(pb.x, pb.y, pb.z, p.at(p.th, b) + Math.PI), c: v(c.x, c.y, c.z) })
  }
  private *station(st: Station) {
    const p = PATHS[st.path], mid = (st.a + st.b) / 2, len = st.b - st.a, k = new Kit(), S = st.side, main = st.kind === 'main'
    k.in(frame(p, mid), () => k.at(0, 0, 0, () => {
      const X = (x: number) => x * S
      k.tint(.95); k.box('stone', X(2.9), -.22, 0, 3.1, 1.25, len, .03, .4); k.tint(.42, .405, .37); k.box('plaster', X(2.9), .42, 0, 3.24, .07, len + .1, .02, .5); k.tint(.95, .78, .25); k.box('paint', X(1.62), .461, 0, .12, .012, len, 0)
      if (main) {
        const bx = 6.6, L = 9, D2 = 4.6, H = 2.9; k.tint(.62, .6, .56); k.box('stone', X(bx + .4), .05, 0, D2 + 2, .7, L + 1.4, .03, .4)
        k.tint(.78, .6, .44); for (const [x, z, w, d] of [[bx - D2 / 2, 0, .12, L], [bx + D2 / 2, 0, .12, L], [bx, -L / 2, D2, .12], [bx, L / 2, D2, .12]] as const) k.box('wood', X(x), .4 + H / 2, z, w, H, d, 0, .85)
        for (const z of [-L / 2, L / 2]) k.at(X(bx), .4 + H, z, () => k.extrude('wood', [[-D2 / 2, 0], [D2 / 2, 0], [0, 1.55]], .1, 0, .85))
        k.tint(.42, .3, .22); for (const z of [-4.5, -1.5, 1.5, 4.5]) { k.box('wood', X(bx - D2 / 2 - .05), .4 + H / 2, z, .16, H, .16, .01); k.box('wood', X(bx - D2 / 2 - 2.1), .35 + 1.35, z, .16, 2.7, .16, .01); k.beam('wood', v(X(bx - D2 / 2 - 2.1), 2.4, z), v(X(bx - D2 / 2 - 1.3), 3.05, z), .08, .1) } k.box('wood', X(bx - D2 / 2 - 2.1), 3.08, 0, .16, .18, L + .6, .01)
        for (const z of [-3, 3]) { k.tint(.3, .22, .16); k.box('wood', X(bx - D2 / 2 - .07), 1.95, z, .1, 1.5, 2.1, .01); k.box('glass', X(bx - D2 / 2 - .125), 1.95, z, .02, 1.34, 1.94, 0); k.tint(.86, .82, .74); for (const o of [-.5, 0, .5]) k.box('paint', X(bx - D2 / 2 - .14), 1.95, z + o, .03, 1.36, .05, 0); k.box('paint', X(bx - D2 / 2 - .14), 1.95, z, .03, .05, 1.96, 0) } k.tint(.36, .25, .17); k.box('wood', X(bx - D2 / 2 - .07), 1.5, 0, .1, 2.2, 1.5, .01); k.tint(1); k.box('lamp', X(bx - D2 / 2 - .5), 2.65, 0, .16, .2, .16, 0)
        // 屋頂：兩坡加前簷
        const rf = (x0: number, y0: number, x1: number, y1: number, z: number) => { const P = [v(X(x0), y0, z), v(X(x0), y0, -z), v(X(x1), y1, -z), v(X(x1), y1, z)], l = Math.hypot(x1 - x0, y1 - y0), uv = [[0, 0], [z, 0], [z, l * .5], [0, l * .5]]; const flip = S > 0; k.quad('roof', flip ? P : [P[1], P[0], P[3], P[2]], flip ? uv : [uv[1], uv[0], uv[3], uv[2]]); k.tint(.3, .24, .2); k.beam('wood', v(X(x0), y0 - .09, z), v(X(x0), y0 - .09, -z), .1, .16); for (const e of [z, -z]) k.beam('wood', v(X(x0), y0 - .08, e), v(X(x1), y1 - .08, e), .08, .18); k.tint(1) }
        k.tint(1); rf(bx - D2 / 2 - .75, 3.0, bx, 5.05, L / 2 + .7); rf(bx + D2 / 2 + .75, 3.0, bx, 5.05, -(L / 2 + .7)); rf(bx - D2 / 2 - 2.7, 2.95, bx - D2 / 2 - .3, 3.55, L / 2 + .5); k.tint(.55); k.cylZ('roof', X(bx), 5.08, 0, .14, L + 1.5, 8); k.tint(.5, .4, .3); k.box('wood', X(bx - 3.9), 2.9, 0, 2.3, .04, L + .8, 0)
        // 水塔
        const wz = len / 2 - 9; k.tint(.7); for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]] as const) k.beam('timber', v(X(6.2 + x * 1.25), -.3, wz + z * 1.25), v(X(6.2 + x), 3.8, wz + z), .22, .22); for (const y of [1.6, 3.7]) for (const e of [-1, 1]) { k.box('timber', X(6.2), y, wz + e * 1.1, 2.5, .18, .16, 0); k.box('timber', X(6.2 + e * 1.1), y, wz, .16, .18, 2.5, 0) } k.tint(.82, .66, .5); k.cylY('wood', X(6.2), 5.1, wz, 1.5, 2.4, 20, 1.42); k.tint(.4); for (const y of [4.2, 5, 5.9]) k.cylY('iron', X(6.2), y, wz, 1.52, .07, 20); k.tint(.8); k.lathe('roof', X(6.2), 6.28, wz, [[1.75, 0], [.02, .75]], 16); k.tint(.35); k.pipe('iron', [[X(4.8), 4.2, wz], [X(3.6), 4.1, wz], [X(2.6), 3.9, wz], [X(2.3), 3.2, wz]], .09, 8)
      } else { k.tint(.7, .55, .42); const bx = 3.4; for (const z of [-2, 2]) for (const x of [2.7, 4.2]) k.box('wood', X(x), 1.6, z, .13, 2.3, .13, .01); k.box('wood', X(4.25), 1.3, 0, .06, 1.6, 4, 0, .85); k.box('wood', X(3.95), .85, 0, .42, .06, 3.4, .01); k.tint(.9); k.box('roof', X(bx), 2.9, 0, 2.5, .08, 5, 0, .5, [0, 0, S * .16]) }
      // 站燈、長椅、花台、柵欄
      k.tint(.2, .27, .24); for (const z of [-len / 2 + 4, -len / 6, len / 6 + 6, len / 2 - 4]) { k.cylY('iron', X(4.15), 1.95, z, .045, 3.1, 8); k.pipe('iron', [[X(4.15), 3.45, z], [X(3.9), 3.7, z], [X(3.6), 3.55, z]], .025, 6); k.lathe('iron', X(3.6), 3.36, z, [[.2, 0], [.06, .16], [.02, .2]], 12); k.sphere('lamp', X(3.6), 3.36, z, .075) }
      for (const z of main ? [-9, 9, 14] : []) { k.tint(.6, .44, .3); k.box('wood', X(3.95), .88, z, .44, .05, 1.7, .01); k.box('wood', X(4.16), 1.22, z, .05, .34, 1.7, .01); k.tint(.25); for (const e of [-.7, .7]) k.box('iron', X(3.95), .66, z + e, .4, .4, .05, 0) }
      k.tint(.92, .9, .84); for (let z = -len / 2; z <= len / 2; z += 2) if (!main || Math.abs(z) > 6) k.box('paint', X(4.42), .85, z, .09, .9, .09, .01); if (main) for (const e of [-1, 1]) for (const y of [.75, 1.1]) k.box('paint', X(4.42), y, e * (len / 4 + 3), .04, .09, len / 2 - 6, 0); else for (const y of [.75, 1.1]) k.box('paint', X(4.42), y, 0, .04, .09, len, 0)
      // 站名牌
      k.tint(.3, .24, .2); for (const e of [-.95, .95]) k.box('wood', X(3.7), 1.15, len / 4 + e, .1, 1.5, .1, .01); k.box('wood', X(3.7), 1.78, len / 4, .1, .95, 2.15, .01)
      // 停車標
      k.tint(.95, .9, .82); const zs = -(st.stop - mid); { const z2 = -(st.a + 10 - mid); k.box('paint', X(1.75), .95, z2, .06, 1.1, .06, 0); k.tint(.8, .1, .06); k.box('paint', X(1.75), 1.55, z2, .05, .34, .34, .01); k.tint(.95, .9, .82) } k.box('paint', X(1.75), .95, zs, .06, 1.1, .06, 0); k.tint(.8, .1, .06); k.box('paint', X(1.75), 1.55, zs, .05, .34, .34, .01)
    }))
    yield; const c = p.pos(mid, { x: 0, y: 0, z: 0 }); this.put(k, c.x, c.z, 60); yield
    const i = STATIONS.indexOf(st), nx = STATIONS[i + 1]?.name ?? '', pv = STATIONS[i - 1]?.name ?? '', F = frame(p, mid)
    this.boards.push({ t: st.name, w: 2.05, h: .85, x: 3.63 * S, y: 1.78, z: len / 4, ry: -S * Math.PI / 2, m: F, o: { bg: '#efeadd', fg: '#1d1c1a', w: 512, h: 212, font: '' }, draw: board(st.name, pv, nx, altitude(p.y[st.stop])) })
    if (main) this.boards.push({ t: st.name + '驛', w: 1.9, h: .5, x: (6.6 - 2.3 - 2.24) * S, y: 3.0, z: 0, ry: -S * Math.PI / 2, m: F, o: { bg: '#3a271b', fg: '#e9dcc0', w: 384, h: 100, font: '700 72px "Noto Serif TC","DFKai-SB",serif' } })
    for (const z of [-len / 2 + 4, -len / 6, len / 6 + 6, len / 2 - 4]) this.lampPos.push(v(3.6 * S, 3.3, z).applyMatrix4(F))
    if (st.id !== 'yt') this.signals.push(new Signal(this, p, st.b + 26, st.side)); if (st.a > 60) this.signals.push(new Signal(this, p, st.a - 105, st.side))
  }
  addSignal(p: Path, s: number, side: 1 | -1) { const q = new Signal(this, p, s, side); this.signals.push(q); return q }
  private buffer(p: Path, s: number) { const k = new Kit(); k.in(frame(p, s - 1), () => { k.tint(.9); for (const x of [-.45, .45]) { k.beam('timber', v(x, -.3, 0), v(x, 1.05, 0), .24, .24); k.beam('timber', v(x, -.25, -1.8), v(x, .85, -.1), .2, .2) } k.tint(.75, .12, .08); k.box('paint', 0, .85, .2, 1.9, .34, .18, .02); k.tint(.95); for (const x of [-.6, 0, .6]) k.box('paint', x, .85, .296, .22, .34, .01, 0) }); const c = p.pos(s, { x: 0, y: 0, z: 0 }); return this.put(k, c.x, c.z, 4) }
  private spurEnd() { const k = new Kit(), p = SPUR; for (let s = SAND_FROM; s < SPUR.len - 6; s += 3) k.in(frame(p, s), () => { k.tint(1.35, 1.2, .95); k.box('ballast', 0, -.02 + noise(s, 1) * .02, 0, .5, .1, 3.05, 0, .7); for (const x of [-.75, .75]) k.box('ballast', x, -.05, 0, .55, .14, 3.05, 0, .7) }); k.in(frame(p, SPUR.len - 4), () => { k.tint(1.3, 1.15, .9); k.at(0, -.7, -3, () => k.add('ballast', new THREE.SphereGeometry(3.4, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, .62, 1.2), .7)) }); const c = p.pos(p.len - 120, { x: 0, y: 0, z: 0 }); this.put(k, c.x, c.z, 150); this.buffer(p, p.len - 3) }
  private switchStand(p: Path, s: number, side: number) { const k = new Kit(); k.in(frame(p, s), () => k.at(side * 1.75, -.2, 0, () => { k.tint(.25); k.box('iron', 0, .1, 0, .5, .16, .34, .02); k.cylY('iron', 0, .6, 0, .035, 1.0, 8); k.beam('iron', v(0, .15, 0), v(side * .55, .7, .1), .04, .05); k.tint(.85, .12, .08); k.cylY('paint', 0, 1.18, 0, .2, .02, 16); k.box('paint', 0, 1.3, 0, .34, .2, .02, 0); k.tint(.95); k.sphere('paint', side * .57, .73, .1, .075); k.tint(.3); k.box('iron', side * -.7, .02, 0, 1.3, .035, .06, 0) })); const c = p.pos(s, { x: 0, y: 0, z: 0 }); this.put(k, c.x, c.z, 4) }
  private level() {
    const s = 396, k = new Kit(), F = frame(A, s), hf = this.hf, W = v(); const arms: THREE.Object3D[] = [], lights: THREE.MeshStandardMaterial[] = []
    const q = k.buf('plaster'); let po = -1; for (let x = -95; x <= 95; x += 3) { const o = q.p.length / 3; for (const z of [-2.2, 0, 2.2]) { W.set(x, 0, z).applyMatrix4(F); const on = 1 - ss(2.2, 9, Math.abs(x)); W.y = lerp(hf.height(W.x, W.z) + .09, F.elements[13] - .012, on); q.p.push(W.x, W.y, W.z); q.n.push(0, 1, 0); q.u.push(x * .3, z * .3); const c = .2 + (z ? .02 : .0); q.c.push(c, c, c * 1.02) } if (po >= 0) for (const j of [0, 1]) q.i.push(po + j, po + j + 1, o + j, po + j + 1, o + j + 1, o + j); po = o }
    k.in(F, () => { for (const e of [-1, 1]) k.at(e * 3.3, 0, e * 2.8, () => { k.tint(.9); k.cylY('paint', 0, 1.4, 0, .06, 3.2, 8); k.tint(.95, .8, .2); for (const r of [-.78, .78]) k.box('paint', 0, 2.75, 0, 1.25, .16, .03, 0, 1, [0, 0, r]); k.tint(.08); k.box('paint', 0, 2.05, 0, .8, .26, .08, .01); k.tint(.4); k.box('iron', -e * .1, .75, 0, .3, .8, .3, .01) }) })
    this.truck(k, F, 13, -1.1, Math.PI / 2, [.1, .28, .55]); this.truck(k, F, -14.5, 1.1, -Math.PI / 2, [.86, .84, .78])
    const c = A.pos(s, { x: 0, y: 0, z: 0 }); this.put(k, c.x, c.z, 95)
    for (const e of [-1, 1]) { const a = new Kit(); for (let i = 0; i < 9; i++) { a.tint(...(i % 2 ? [.9, .75, .1] : [.08, .08, .08]) as [number, number, number]); a.box('paint', -e * (.3 + i * .52), 0, 0, .52, .1, .05, 0) } const g = a.build(this.M); const w = new THREE.Group(); w.add(g); g.position.set(0, 0, 0); w.applyMatrix4(new THREE.Matrix4().makeTranslation(e * 3.2, 1.1, e * 2.8)); w.updateMatrix(); const r = new THREE.Group(); r.applyMatrix4(F); r.add(w); w.rotation.z = -e * 1.4; w.userData.e = e; w.userData.live = true; this.group.add(r); arms.push(w); this.chunks.push({ o: r, x: c.x, z: c.z, r: 20 }); for (const o of [-.26, .26]) { const m = fx(new THREE.MeshStandardMaterial({ color: 0x300505, emissive: 0xff1a08, emissiveIntensity: 0 }), 'lamp'), l = new THREE.Mesh(new THREE.SphereGeometry(.1, 10, 8), m); l.position.set(e * 3.3 + o, 2.05, e * 2.8 + e * .06); l.applyMatrix4(F); this.group.add(l); lights.push(m); this.chunks.push({ o: l, x: c.x, z: c.z, r: 5, lit: m }) } }
    this.crossing = { arms, lights, s }
  }
  /** 台灣鄉間常見的小貨車 */
  private truck(k: Kit, F: THREE.Matrix4, x: number, z: number, ry: number, c: [number, number, number]) {
    const w = v(x, 0, z).applyMatrix4(F), y = this.hf.height(w.x, w.z) + .1 - F.elements[13]; k.in(F, () => k.at(x, y, z, () => {
      k.tint(...c); k.box('paint', 0, .95, -1.35, 1.5, 1.0, 1.25, .1); k.at(0, 1.45, -1.3, () => k.extrude('paint', [[-.72, 0], [.72, 0], [.62, .52], [-.62, .52]], .95, .03)); k.tint(1); k.box('glass', 0, 1.68, -1.84, 1.2, .42, .04, 0, 1, [-.16, 0, 0]); for (const e of [-1, 1]) k.box('glass', e * .7, 1.68, -1.3, .03, .36, .66, 0); k.tint(...c); k.box('paint', 0, .78, .55, 1.5, .1, 2.5, .01); for (const e of [-1, 1]) k.box('paint', e * .73, .98, .55, .05, .34, 2.5, .01); k.box('paint', 0, .98, 1.78, 1.5, .34, .05, .01); k.tint(.12); for (const a of [-1.25, 1.1]) for (const e of [-1, 1]) k.cylX('paint', e * .64, .32, a, .31, .2, 16); k.tint(.6); for (const a of [-1.25, 1.1]) for (const e of [-1, 1]) k.cylX('iron', e * .75, .32, a, .16, .02, 12); k.tint(.9); for (const e of [-1, 1]) k.box('paint', e * .52, .85, -2.0, .24, .16, .04, .01); k.tint(.5, .4, .25); k.box('wood', .1, 1.0, .4, 1.0, .35, 1.4, .02); k.tint(.32, .5, .16); k.box('paint', -.1, 1.24, .6, .8, .16, .9, .06)
    }, ry))
  }
  private scenery() {
    const q = rng(77), hf = this.hf
    const house = (s: number, off: number, ry: number, L: number, kind: number) => {
      const k = new Kit(), F = frame(A, s, off), x = F.elements[12], z = F.elements[14]; F.elements[13] = Math.min(hf.height(x - 3, z), hf.height(x + 3, z), hf.height(x, z + 4), hf.height(x, z - 4))
      const wing = (w: number, d: number, h: number) => { k.tint(...(kind ? [.86, .83, .76] : [.62, .3, .22]) as [number, number, number]); k.box('plaster', 0, h / 2 - .2, 0, w, h + .4, d, .02); k.tint(.5); k.box('stone', 0, .1, 0, w + .1, .7, d + .1, 0, .4); for (const e of [-1, 1]) k.at(e * w / 2, h, 0, () => { k.tint(...(kind ? [.8, .78, .72] : [.58, .28, .2]) as [number, number, number]); k.extrude('plaster', [[-d / 2, 0], [d / 2, 0], [0, d * .34]], .12) }, Math.PI / 2); const r = d * .34, R = .45; k.tint(...(kind ? [.9, .9, .92] : [1.5, .72, .5]) as [number, number, number]); for (const e of [-1, 1]) k.quad('roof', e > 0 ? [v(-w / 2 - R, h - .16, d / 2 + R), v(w / 2 + R, h - .16, d / 2 + R), v(w / 2 + R, h + r + .04, 0), v(-w / 2 - R, h + r + .04, 0)] : [v(w / 2 + R, h - .16, -d / 2 - R), v(-w / 2 - R, h - .16, -d / 2 - R), v(-w / 2 - R, h + r + .04, 0), v(w / 2 + R, h + r + .04, 0)], [[0, 0], [w * .5, 0], [w * .5, d * .3], [0, d * .3]]); k.cylX('roof', 0, h + r + .05, 0, .12, w + R * 2, 8); k.tint(.26, .2, .15); k.box('wood', 0, 1, d / 2 + .03, 1.1, 2, .08, .01); for (const e of [-1, 1]) { k.box('wood', e * w * .3, 1.45, d / 2 + .03, 1.1, 1, .07, .01); k.box('glass', e * w * .3, 1.45, d / 2 + .075, .95, .85, .01, 0) } }
      k.in(F, () => k.at(0, 0, 0, () => { wing(L, 4.6, 2.9); if (L > 9) for (const e of [-1, 1]) k.at(e * (L / 2 - 1.6), 0, 6, () => wing(7, 3.6, 2.5), e * -Math.PI / 2) }, ry)); this.put(k, x, z, 12)
    }
    house(250, 30, -1.2, 12, 0); house(330, -34, 1.4, 7, 1); house(520, 28, -1.7, 8, 0); house(900, -30, 1.6, 12, 0); house(940, 34, -1.5, 7, 1); house(1130, 36, -1.3, 7, 0); house(1420, -38, 1.8, 11, 0); house(60, -30, 1.5, 8, 1)
    // 土地公廟
    { const k = new Kit(), F = frame(A, 1290, 9.5); F.elements[13] = hf.height(F.elements[12], F.elements[14]); k.in(F, () => k.at(0, 0, 0, () => { k.tint(.8); k.box('stone', 0, .1, .4, 3.2, .5, 3.4, .03, .4); k.tint(.72, .3, .2); k.box('plaster', 0, 1.15, 0, 2, 1.7, 1.7, .02); k.tint(.1, .07, .05); k.box('paint', 0, 1.1, .86, 1, 1.3, .02, 0); k.tint(.8, .16, .08); for (const e of [-.85, .85]) k.cylY('paint', e, 1.15, 1.2, .09, 1.7, 10); k.tint(1.9, .75, .3); for (const e of [1, -1]) k.quad('roof', e > 0 ? [v(-1.6, 1.95, 1.7), v(1.6, 1.95, 1.7), v(1.5, 2.75, 0), v(-1.5, 2.75, 0)] : [v(1.6, 1.95, -1.2), v(-1.6, 1.95, -1.2), v(-1.5, 2.75, 0), v(1.5, 2.75, 0)], [[0, 0], [1.6, 0], [1.6, .6], [0, .6]]); k.tint(.75, .3, .12); k.pipe('paint', [[-1.9, 3.15, 0], [-1.2, 2.8, 0], [0, 2.76, 0], [1.2, 2.8, 0], [1.9, 3.15, 0]], .08, 8); k.tint(.55, .42, .2); k.lathe('iron', 0, .35, 1.75, [[.05, 0], [.22, .05], [.26, .3], [.3, .34]], 14); k.tint(1); k.sphere('lamp', 0, 1.3, .9, .05); k.tint(.85, .12, .06); for (const e of [-.55, .55]) k.sphere('paint', e, 1.75, 1.2, .16) }, -Math.PI / 2)); this.put(k, F.elements[12], F.elements[14], 4) }
    // 樹樁、原木堆（林業遺跡）
    for (const [p, s, o] of [[A, 3480, 9], [A, 3700, -8], [C, 1210, 9], [C, 760, 8.5]] as const) { const k = new Kit(), F = frame(p, s, o), x = F.elements[12], z = F.elements[14]; F.elements[13] = hf.height(x, z); k.in(F, () => { for (let r = 0; r < 3; r++) for (let i = 0; i < 4 - r; i++) { const R = .3 + q() * .08; k.tint(.75 + q() * .3); k.cylZ('bark', (i - (3 - r) / 2) * .7, .28 + r * .58, (q() - .5) * .5, R, 5 + q(), 12) } }); this.put(k, x, z, 5) }
  }
  private signs() {
    // 速限標：曲線前 45 m
    for (const [p, a, b] of [[A, 200, A.len - 130], [C, 260, C.len - 200], [DS, 430, DS.len - 200]] as const) { let last = -999; for (let s = a; s < b; s += 5) { const L = Math.round(curveLimit(p.k[s]) * 3.6 / 5) * 5; if (L <= 45 && s - last > 150 && Math.abs(p.k[s]) > .85 * Math.abs(p.k[Math.min(p.n - 1, s + 25)])) { last = s; const at = s - 45; if (p.inStruct(at)) continue; const k = new Kit(); k.in(frame(p, at, 1.9), () => { k.tint(.88); k.cylY('paint', 0, .6, 0, .04, 1.9, 8) }); const c = p.pos(at, { x: 0, y: 0, z: 0 }); this.put(k, c.x, c.z, 3); this.boards.push({ t: String(L), w: .66, h: .66, x: 1.9, y: 1.62, z: .06, ry: 0, m: frame(p, at), round: true, o: { bg: '#f3d34a', fg: '#161412', w: 128, h: 128, font: '800 74px Arial,sans-serif' } }) } } }
  }
  private poles() {
    const sh = new Kit(), P: number[] = []
    for (const [p, a, b, o] of [[A, 40, S1, 4.9], [C, 260, C.len - 40, -4.9], [DS, D_PRE + 30, DS.len - 40, 4.9]] as const) { let pr: THREE.Vector3[] | null = null; for (let s = a; s < b; s += 38) { const st = p.inStruct(s), near = STATIONS.some(t => PATHS[t.path] === p && s > t.a - 34 && s < t.b + 34); if (st || near) { pr = null; continue } const F = frame(p, s, o + noise(s, 3) * .4), y = this.hf.height(F.elements[12], F.elements[14]); F.elements[13] = y + 3.4; this.pole.push({ p, s, F }); sh.in(F, () => sh.cylY('x', 0, 0, 0, .1, 7.4, 3, .08, true)); const e = [-.55, .55].map(x => v(x, 3.35, 0).applyMatrix4(F)); if (pr) for (const i of [0, 1]) for (let j = 0; j < 8; j++) for (const t of [j / 8, (j + 1) / 8]) { const q = pr[i].clone().lerp(e[i], t); q.y -= Math.sin(Math.PI * t) * .7; P.push(q.x, q.y, q.z) } pr = e } }
    { const g = new THREE.BufferGeometry(), q = sh.bufs.get('x')!; g.setAttribute('position', new THREE.Float32BufferAttribute(q.p, 3)); g.setIndex(q.i); const m = ghost(new THREE.Mesh(g, SHADE)); m.frustumCulled = false; this.group.add(m) }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); const l = new THREE.LineSegments(g, fx(new THREE.LineBasicMaterial({ color: 0x15171a, transparent: true, opacity: .55 }), 'line')); l.frustumCulled = false; this.group.add(l); return l
  }
  /** span＝鏡頭看得到的方位；背後的枕木不送 */
  broken: { x: number, z: number } | null = null
  resetSleepers() { this.lx = 1e9 }
  private flashers: Track['chunks'] = []
  private lastCheck = new THREE.Vector3(Infinity, 0, 0)
  private checked = -1
  private checkedRange = 0
  update(cam: THREE.Vector3, span: { a: number, w: number }) {
    // 轉頭仍檢查枕木。固定區塊每移動兩公尺檢查，預留同樣的距離。
    if (this.checked !== this.chunks.length || this.checkedRange !== this.range || this.lastCheck.distanceToSquared(cam) >= 4) {
      if (this.checked !== this.chunks.length) this.flashers = this.chunks.filter(c => c.lit)
      this.checked = this.chunks.length
      this.checkedRange = this.range
      this.lastCheck.copy(cam)
      for (const c of this.chunks) {
        if (c.lit) continue
        const dx = c.x - cam.x, dz = c.z - cam.z, d2 = dx * dx + dz * dz, reach = this.range + 2 + c.r - (c.r < 12 ? 330 : 0)
        c.o.visible = reach > 0 && d2 < reach * reach
        if (c.pane) c.pane.visible = d2 < (c.r + PANE + 2) ** 2
        if (c.near) { const n = d2 < (c.r + 64) ** 2; c.near.visible = n; c.far!.visible = !n }
      }
      for (const s of this.signals) s.g.visible = s.g.position.distanceToSquared(cam) < 422 * 422
    }
    for (const c of this.flashers) {
      const d = (c.x - cam.x) ** 2 + (c.z - cam.z) ** 2
      c.o.visible = d < (this.range + c.r - 330) ** 2 && (d < 3600 || c.lit!.emissiveIntensity > 0)
    }
    let da = Math.abs(span.a - this.la) % 360; if (da > 180) da = 360 - da; if (hy(cam.x - this.lx, cam.z - this.lz) < 8 && da < 12) return; this.lx = cam.x; this.lz = cam.z; this.la = span.a; const co = span.w > 110 ? -2 : Math.cos((span.w + 16) / 57.29578), vx = Math.sin(span.a / 57.29578), vz = -Math.cos(span.a / 57.29578)
    const ci = Math.floor(cam.x / 48), cj = Math.floor(cam.z / 48), e = this.sl.instanceMatrix.array as Float32Array; let n = 0
    for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) { const a = this.sc.get((ci + i + 500) * 2000 + cj + j + 1000); if (a) for (let q = 0; q < a.length && n < 700; q += 5) { if (this.broken && (a[q] - this.broken.x) ** 2 + (a[q + 2] - this.broken.z) ** 2 < 196) continue
      const dx = a[q] - cam.x, dz = a[q + 2] - cam.z, r = Math.sqrt(dx * dx + dz * dz); if (r > 125 || (r > 22 && dx * vx + dz * vz < co * r)) continue; const o = n * 16, t = -a[q + 3] + (a[q + 4] - .5) * .05, c = Math.cos(t), s = Math.sin(t); e[o] = c; e[o + 2] = -s; e[o + 5] = 1; e[o + 8] = s; e[o + 10] = c; e[o + 12] = a[q]; e[o + 13] = a[q + 1] - .175 + (a[q + 4] - .5) * .012; e[o + 14] = a[q + 2]; e[o + 15] = 1; n++ } }
    this.sl.count = n; this.sl.instanceMatrix.clearUpdateRanges(); this.sl.instanceMatrix.addUpdateRange(0, n * 16); this.sl.instanceMatrix.needsUpdate = true
  }
}
/** 窗玻璃多遠以內才畫：再遠只剩幾個點 */ export const PANE = 110
/** 雙燈號誌 */
export class Signal {
  g = new THREE.Group(); private lens: THREE.Mesh; private lm: THREE.MeshStandardMaterial; state: 'red' | 'green' | 'dark' = 'green'; glow: THREE.Sprite
  constructor(t: Track, public path: Path, public s: number, public side: number) {
    const k = new Kit(), sd = -side; k.tint(.55); k.cylY('iron', 0, 1.7, 0, .06, 4.2, 10); k.box('plaster', 0, -.1, 0, .5, .5, .5, .02); k.tint(.04); k.box('paint', 0, 3.55, 0, .5, 1.05, .1, .04); for (const y of [3.8, 3.3]) k.at(0, y, .1, () => k.add('paint', new THREE.CylinderGeometry(.15, .15, .22, 14, 1, true, Math.PI * .5, Math.PI).rotateX(Math.PI / 2).rotateZ(Math.PI / 2))); k.tint(.5); for (let i = 0; i < 9; i++) k.box('iron', 0, .5 + i * .3, -.1, .3, .02, .02, 0); for (const [y, r, q] of [[3.8, .07, .008], [3.3, .008, .05]]) k.at(0, y, .069, () => { k.tint(r, q, q * .6); k.add('paint', new THREE.CircleGeometry(.115, 14)) })
    this.g.add(k.build(t.M)); this.lm = fx(new THREE.MeshStandardMaterial({ color: 0x000000, emissive: 0xff2010, emissiveIntensity: 7, roughness: .2 }), 'lamp'); this.lens = new THREE.Mesh(new THREE.CircleGeometry(.115, 14), this.lm); this.g.add(this.lens)
    this.glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, opacity: .7 })); this.glow.scale.setScalar(1.3); this.g.add(this.glow)
    this.g.applyMatrix4(frame(path, s, sd * 2.35)); t.group.add(this.g); this.set('green')
  }
  set(s: 'red' | 'green' | 'dark') { this.state = s; this.lens.visible = s !== 'dark'; this.lens.position.set(0, s === 'red' ? 3.8 : 3.3, .074); this.lm.emissive.set(s === 'red' ? 0xff2010 : 0x20ffa0); this.lm.emissiveIntensity = s === 'red' ? 7 : 5; this.glow.visible = s !== 'dark'; this.glow.position.set(0, s === 'red' ? 3.8 : 3.3, .2); this.glow.material.color.set(s === 'red' ? 0xff3018 : 0x30ffb0) }
}
let gt: THREE.Texture | undefined
export function glowTex() { if (gt) return gt; const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d')!, g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.12, 'rgba(255,255,255,.55)'); g.addColorStop(.4, 'rgba(255,255,255,.12)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); return gt = new THREE.CanvasTexture(c) }
export function canvasTex(w: number, h: number, f: (x: CanvasRenderingContext2D) => void) { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d')!); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t }
export function textMat(t: string, o: { bg: string, fg: string, w: number, h: number, font: string }) { return fx(new THREE.MeshStandardMaterial({ map: canvasTex(o.w, o.h, x => { x.fillStyle = o.bg; x.fillRect(0, 0, o.w, o.h); x.fillStyle = o.fg; x.font = o.font; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(t, o.w / 2, o.h / 2 + 4) }), roughness: .55 }), 'text') }
export type Plate = { t: string, w: number, h: number, x: number, y: number, z: number, ry: number, o: { bg: string, fg: string, w: number, h: number, font: string }, m?: THREE.Matrix4, round?: boolean, draw?: (x: CanvasRenderingContext2D) => void }
/** 一批牌子畫在同一張圖上，合成一個網格：不管幾面都只畫一次 */
export function plates(L: Plate[], W = 1024) {
  const at = new Map<string, [number, number]>(), key = (p: Plate) => p.t + JSON.stringify(p.o); let x = 0, y = 0, row = 0; for (const p of [...L].sort((a, b) => b.o.h - a.o.h)) { const k = key(p); if (at.has(k)) continue; const w = p.o.w + 4, h = p.o.h + 4; if (x + w > W) { x = 0; y += row; row = 0 } at.set(k, [x, y]); x += w; row = Math.max(row, h) } y += row; let H = 32; while (H < y) H *= 2; if (at.size === 1) W = L[0].o.w + 4
  const done = new Set<string>(), map = canvasTex(W, H, c => { for (const p of L) { const k = key(p); if (done.has(k)) continue; done.add(k); const [px, py] = at.get(k)!, o = p.o; c.fillStyle = o.bg; c.fillRect(px, py, o.w + 4, o.h + 4); c.save(); c.translate(px + 2, py + 2); if (p.draw) p.draw(c); else { c.fillStyle = o.fg; c.font = o.font; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(p.t, o.w / 2, o.h / 2 + 4) } c.restore() } })
  const P: number[] = [], N: number[] = [], U: number[] = [], I: number[] = [], M = new THREE.Matrix4(), v = new THREE.Vector3(); for (const p of L) { const g = p.round ? new THREE.CircleGeometry(p.w / 2, 20) : new THREE.PlaneGeometry(p.w, p.h), [px, py] = at.get(key(p))!, o0 = P.length / 3; M.makeRotationY(p.ry).setPosition(p.x, p.y, p.z); if (p.m) M.premultiply(p.m); for (let i = 0; i < g.attributes.position.count; i++) { v.fromBufferAttribute(g.attributes.position, i).applyMatrix4(M); P.push(v.x, v.y, v.z); v.fromBufferAttribute(g.attributes.normal, i).transformDirection(M); N.push(v.x, v.y, v.z); U.push((px + 2 + g.attributes.uv.getX(i) * p.o.w) / W, 1 - (py + 2 + (1 - g.attributes.uv.getY(i)) * p.o.h) / H) } for (const i of g.index!.array) I.push(o0 + i) }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); return new THREE.Mesh(g, fx(new THREE.MeshStandardMaterial({ map, roughness: .5 }), 'text'))
}
/** 減速彎的牌子：黃底菱形、轉彎箭頭、下面一塊寫時速 */
/** 牌面做過就留著用，同一個速度不重做 */ const FACE = new Map<string, THREE.MeshStandardMaterial>()
export function bendSign(v: number, right: boolean, M: Mats) {
  const k = new Kit(), g = new THREE.Group(); k.tint(.86); k.cylY('paint', 0, 1.05, 0, .045, 3.1, 10); k.tint(.05); k.at(0, 2.5, -.03, () => k.box('paint', 0, 0, 0, .98, .98, .025, .01), 0, 0, Math.PI / 4); k.box('paint', 0, 1.52, -.03, .86, .52, .025, .01); g.add(k.build(M))
  const mk = (id: string, w: number, h: number, f: (x: CanvasRenderingContext2D) => void) => { let m = FACE.get(id); if (!m) FACE.set(id, m = fx(new THREE.MeshStandardMaterial({ map: canvasTex(w, h, f), roughness: .55 }), 'text')); return m }, Y = '#f2c21c', I = '#17130f'
  const a = new THREE.Mesh(new THREE.PlaneGeometry(.92, .92), mk('a' + right, 256, 256, x => { x.fillStyle = I; x.fillRect(0, 0, 256, 256); x.fillStyle = Y; x.fillRect(10, 10, 236, 236); x.translate(128, 128); x.rotate(-Math.PI / 4); if (!right) x.scale(-1, 1); x.strokeStyle = I; x.lineWidth = 26; x.lineCap = 'butt'; x.beginPath(); x.moveTo(-34, 78); x.lineTo(-34, 20); x.quadraticCurveTo(-34, -28, 14, -28); x.lineTo(26, -28); x.stroke(); x.fillStyle = I; x.beginPath(); x.moveTo(22, -66); x.lineTo(78, -28); x.lineTo(22, 10); x.fill() })); a.position.set(0, 2.5, -.012); a.rotation.z = Math.PI / 4; g.add(a)
  const b = new THREE.Mesh(new THREE.PlaneGeometry(.8, .46), mk('v' + v, 256, 148, x => { x.fillStyle = Y; x.fillRect(0, 0, 256, 148); x.fillStyle = I; x.font = '800 128px Arial,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(String(v), 128, 82) })); b.position.set(0, 1.52, -.012); g.add(b); return g
}
const board = (name: string, prev: string, next: string, alt: number) => (x: CanvasRenderingContext2D) => {
  x.scale(2 / 3, 2 / 3); x.fillStyle = '#efeadd'; x.fillRect(0, 0, 768, 318); x.fillStyle = '#24483a'; x.fillRect(0, 218, 768, 100); x.fillStyle = '#1d1c1a'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = '700 128px "Noto Serif TC","PMingLiU",serif'; x.fillText(name.split('').join('　'), 384, 96); x.font = '600 34px "Noto Sans TC","Microsoft JhengHei",sans-serif'; x.fillText(`海拔 ${alt} 公尺`, 384, 188); x.fillStyle = '#efeadd'; x.font = '600 46px "Noto Sans TC","Microsoft JhengHei",sans-serif'; x.textAlign = 'left'; x.fillText(prev ? '← ' + prev : '', 36, 270); x.textAlign = 'right'; x.fillText(next ? next + ' →' : '', 732, 270); x.strokeStyle = '#b9b2a0'; x.lineWidth = 8; x.strokeRect(4, 4, 760, 310)
}
export { SPUR_LEN, G }
