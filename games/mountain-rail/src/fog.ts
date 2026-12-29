import { Group, Matrix4, Mesh, Vector3 } from 'three'
import { Kit } from './kit.ts'
import { frame } from './track.ts'
import { C } from './route.ts'
import { clamp, lerp, ss } from './util.ts'
import type { Sim } from './physics.ts'
import type { World } from './world.ts'

export type FogSave = { signal:number, pushed:boolean, aided:boolean }
const calls = [2090, 2290]
const lights = [2016,2090,2154,2225,2290,2475,2544,2615,2680,2747,2810,2884,2960,3036]
export const rear = 2410
// 列車中心、推板接合面及前車車尾都以同一條軌道里程定位。
export class FogRescue {
  signal=0
  pushed=false
  aided=false
  touching=false
  compression=0
  wrong=0
  wait=0
  private root=new Group()
  private restore:()=>void
  private shoe=new Group()
  private red:Group[]=[]
  private green:Group[]=[]
  private positions=[0,0]
  private rolls=[0,0]
  private pose={p:new Vector3(),t:new Vector3(),fov:52}
  private beam={p:new Vector3(),t:new Vector3()}
  private w:World
  crest:number
  constructor(w:World,crest:number,saved?:FogSave,private clearClimb=false) {
    this.w=w; this.crest=crest
    if(saved) { this.signal=saved.signal; this.pushed=saved.pushed; this.aided=saved.aided }
    const k=new Kit()
    for(const s of [...lights,crest]) {
      const i=calls.indexOf(s)
      k.in(frame(C,s),()=>{
        for(const x of [-2.15,2.15]) {
          const stain=.87+.12*Math.sin(s*x)
          k.tint(.78*stain,.69*stain,.58*stain); k.box('timber',x,1.9,0,.18,5.45,.22,0)
          k.tint(.44); k.cylY('iron',x,.31,0,.17,.85,8)
          k.beam('timber',new Vector3(x,3.34,0),new Vector3(x*.54,4.46,0),.13,.16)
        }
        k.tint(.91,.78,.64); k.box('timber',0,4.56,0,4.85,.21,.24,0)
        k.tint(.4); k.cylZ('iron',0,4.4,.19,.43,.37,14)
        if(i<0) { k.tint(1.65); k.cylZ('lamp',0,4.4,.39,.31,.04,12) }
      })
      if(i<0) continue
      for(const on of [false,true]) {
        const lens=new Kit()
        if(on) lens.tint(1.8); else lens.tint(2,.13,.04)
        lens.cylZ(on?'lamp':'lampion',0,4.4,.39,.32,.06,16)
        const g=lens.build(w.tr.M,false)
        g.applyMatrix4(frame(C,s)); this.root.add(g)
        if(on) this.green.push(g); else this.red.push(g)
      }
    }
    this.root.add(k.build(w.tr.M))
    const plates=new Kit()
    for(const x of [-.69,.69]) {
      plates.tint(.42); plates.cylZ('iron',x,.76,-.12,.14,.54,12)
      plates.tint(1.25,.66,.1); plates.cylZ('paint',x,.76,.13,.23,.11,14)
      plates.tint(.38); plates.cylZ('iron',x,.76,.2,.18,.06,14)
      plates.tint(2,.17,.03); plates.sphere('lampion',x,1.2,-.22,.105)
    }
    this.shoe.add(plates.build(w.tr.M)); this.root.add(this.shoe)
    // 西側兩棵冷杉在拉遠鏡頭和車窗之間。只在本趟讓出視線。
    this.restore=w.veg.clearBank(frame(C,crest-10).multiply(new Matrix4().makeRotationY(Math.PI)))
    w.sc.add(this.root)
    w.env.cy.value=242
    w.env.extraFog=w.env.extraFogT=.022
  }
  save():FogSave { return {signal:this.signal,pushed:this.pushed,aided:this.aided} }
  get gate() { return calls[this.signal] }
  get phase() { return this.pushed?2:this.signal<2?0:1 }
  get seating() { return this.compression>0 }
  get lamp() { return this.pushed?this.beam:undefined }
  target(front:number) {
    if(this.phase===1) return rear
    for(const s of lights) if(s>front+3 && (this.pushed || s<=this.gate)) return s
    return this.pushed?this.crest:this.gate
  }
  // 靠車與急彎只需降到低檔。往下推可以煞停，但不會溜回前一支號誌。
  notch(front:number) {
    return this.phase===1 && rear-front<52 || this.pushed && (front>2610 && front<2720 || front>2850 && front<2950) ? 1/3 : 1
  }
  act(push:boolean) {
    if(push) { this.pushed=true; this.touching=false; this.compression=1 }
    else this.signal++
    this.wait=0
  }
  step(s:Sim,dt:number,reg:number,brake:number) {
    const front=s.s+s.cars[0].len/2
    const gap=this.pushed?this.crest-s.s:this.phase===0?this.gate-10-front:rear-front
    const soft=reg<=.67
    const limit=this.pushed?(soft?4.65:5.45):7.1
    const creep=this.phase===1?(soft ? .42 : .94):0
    const cap=Math.min(limit,Math.sqrt(Math.max(0,gap)*1.25+creep*creep))
    const slope=C.at(C.g,s.s)
    const effort=reg>0?(this.pushed ? .88 : 1.45)*(.72+.28*reg):0
    const acc=effort-.1-5*slope-1.8*brake
    // 收小汽門後靠慣性滑入彎道，接近車尾時才限制接觸速度。
    const v=clamp(s.v+dt*acc,0,this.pushed && gap>40?Math.max(cap,s.v-.6*dt):cap)
    // 頂車行程計入全列位移，輪軸、連桿和車身一起前移，前車不倒滑。
    const stroke=this.compression-Math.max(0,this.compression-dt*1.3)
    const d=Math.min(Math.max(0,gap),(s.v+v)*dt*.5+stroke*.21)
    const stop=d>=gap-1e-6 || gap<.003
    s.acc=dt?(v-s.v)/dt:0
    s.reg=v>=cap && cap<limit?0:reg
    s.brake=stop?1:Math.max(brake,clamp(-s.acc*.45)); s.bc.fill(s.brake)
    for(let i=0;i<s.n;i++) { s.q[i]+=d; s.u[i]=stop?0:v; s.roll[i]=C.at(C.k,s.q[i])*v*v*.1 }
    s.dist+=d; s.drv+=d/.42
    if(stop && this.phase===1 && !this.touching) {
      this.touching=true
      return v>.7?'bump':'soft'
    }
    if(stop && this.pushed) return 'summit'
    return ''
  }
  burst() {
    for(const x of [-1,1]) {
      const p=this.w.at(C,rear,x,.72)
      for(let i=0;i<9;i++) this.w.puffs.add(p.x,p.y,p.z,x*(1+Math.random()*2),Math.random()*1.6,Math.random()-.5,
        {life:.55+Math.random()*.65,s0:.1,s1:.8+Math.random(),a:.45,drag:1.6,buoy:.45})
    }
  }
  update(s:Sim,dt:number,end:number) {
    const w=this.w,o=w.opp,front=s.s+s.cars[0].len/2
    this.compression=Math.max(0,this.compression-dt*1.3)
    const press=this.pushed ? .21*(1-this.compression) : 0
    const tail=this.pushed?front+.32-press:rear+.32
    for(let i=0;i<2;i++) {
      this.red[i].visible=i>=this.signal
      this.green[i].visible=!this.red[i].visible
    }
    o.g.visible=tail-front<140
    if(o.g.visible) {
      const a=this.positions[1]=tail+o.cars[1].len/2
      this.positions[0]=a+(o.cars[0].len+o.cars[1].len)/2+.1
      o.dist=tail-rear-.32
      o.place(C,this.positions,1,this.rolls)
      this.shoe.matrixAutoUpdate=false
      frame(C,tail,0,this.shoe.matrix); this.shoe.matrixWorldNeedsUpdate=true
      this.shoe.scale.z=1-press+.1*Math.sin(this.compression*10)*this.compression
      this.shoe.matrix.scale(this.shoe.scale)
      w.beside(C,this.positions[0]+3.6,0,this.beam.p).y+=2.2
      w.beside(C,this.positions[0]+29,0,this.beam.t).y+=.4
    }
    this.shoe.visible=o.g.visible
    const close=1-ss(3,36,Math.abs(front-rear))
    const lift=ss(1.5,7.2,end)
    // 推坡時保留山谷的霧帶，車頭上方留空。登頂接回原本的雲海高度。
    const climb=this.pushed && this.clearClimb
    const rise=climb?ss(rear,rear+50,s.s)*(1-ss(3000,this.crest,s.s)):0
    w.env.cy.value=242-rise*32
    w.env.extraFogT=(.021+.003*Math.sin(s.s*.044)-close*.012-rise*.012)*(1-ss(3030,this.crest,s.s)*.58)*(1-ss(0,2.4,end))
    // 離開山壁的一側看進客車。結尾先貼窗，再拉到稜線西側，向東看晨光與雲海。
    const q=this.pose, lead=this.pushed?9:6
    const eyeS=end?s.s+8+lift*12:s.s-lerp(this.pushed?14-4*rise:11,1,close)
    const side=end?-lerp(7,25,lift):-lerp(this.pushed?6+rise*1.9:3.6,7,close)
    w.beside(C,eyeS,side,q.p)
    q.p.y=Math.max(w.hf.height(q.p.x,q.p.z)+1.4,q.p.y+(end?lerp(2.45,12,lift):lerp(this.pushed?7-1.6*rise:5.6,3,close)))
    w.beside(C,s.s+(end?8-4*lift:lerp(lead,4,close)),0,q.t)
    q.t.y+=end?1.7+lift*2:lerp(1.75,1.45,close)
    q.fov=end?lerp(44,48,lift):lerp(54-rise*5,48,close)
    // 里程已平滑控制跟車鏡頭，停車後不能再向前滑掉標記。
    w.override=q
    if(!end) w.cut()
  }
  dispose() {
    this.restore()
    this.root.removeFromParent()
    this.root.traverse(o=>{ if(o instanceof Mesh) o.geometry.dispose() })
    this.w.env.extraFog=this.w.env.extraFogT=0
  }
}
