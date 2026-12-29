import { Vector3, type Camera } from 'three'
import { clamp, VW, VH } from './util.ts'
import type { Path } from './route.ts'

// 操作、示範與測試共用同一份座標。桿子的行程上下各 3 格。
export function layout(w = VW, h = VH, swap = false) {
  const rail = Math.min(216, h - 126), y = h - 20 - rail / 2
  return { rail, y, travel: (rail - 58) / 2, x: swap ? w - 78 : 88,
    ax: swap ? 88 : w - 78, ay: h - 78, pauseX: w - 48, pauseY: 48 }
}
export class Guidance {
  intro = 0
  previewed = false
  backing = false
  haltAt = Infinity
  brakeAt = Infinity
  rails = ''
  brakeLine = ''
  haltLine = ''
  speedX = 0
  speedY = 0
  kmh = 0
  freeze = 0
  greenDelay = 0
  glance = 0
  idle = 0
  wait = 0
  wrong = 0
  slow = 0
  replay = 0
  away = 0
  helped = 0
  awaitInput = false
  lesson = ''
  delay = 0
  lastSpeed = 0
  last = NaN
  key = ''
  action = ''
  icon = 'stn'
  target = 0
  distance = 0
  notch = 1
  track?: Path
  scanned = NaN
  trackLimit = Infinity
  speed = 12
  stop = Infinity
  go = false
  own = 0
  whistle = 0
  honked = -1
  manual = false
  mail = -1
  sawing = false
  snow: Vector3 | null = null
  point: Vector3 | null = null
  pulse = 0
  phase = 0
  steps = ['fast','car','stn']
  hand = ''
  cue = ''
  rawX = 0
  rawY = 0
  x = 0
  y = 0
  arrow = false
  small = false
  angle = 0
  progress = 0
  from = 0
  to = 0
  path = ''
  private q = new Vector3()
  fork?: import('./eve.ts').Fork
  eve=false
  beacon=false
  avalanche=false
  private due = 0
  private projectedKey = ''
  private projectedPath?: Path
  private projectedPoint: Vector3 | null = null
  private origin = new Vector3()
  private fixed = false
  private screenW = 0
  private screenH = 0
  private lift = 0
  private liftTime = 0
  glow = 0
  ringX = 0
  ringY = 0
  // 取樣軌道，近處密、遠處疏。路徑轉到鏡頭後方時斷筆，避免跨山連線。
  project(p: Path, start: number, cam: Camera, now: number, fixed?: {x:number,y:number,tx:number,ty:number}) {
    // 雪崩中的雪球每格都有新里程。光路與距離同時取樣，切換目標仍立即重畫。
    const interval=this.avalanche ? .078 : .048
    const same = !!this.path && this.projectedKey===this.key && this.projectedPath===p && this.projectedPoint===this.point &&
      this.fixed===!!fixed && this.screenW===VW && this.screenH===VH && (this.avalanche || this.to===this.target)
    if (same && !fixed && now < this.due && this.due - now <= interval+.001 && Math.abs(this.from-start)<(this.avalanche?1.7:1)) return
    const parked=same && this.from===start
    const elapsed=now-(this.due-interval)
    this.screenW=VW; this.screenH=VH
    this.projectedKey=this.key; this.projectedPath=p; this.projectedPoint=this.point; this.fixed=!!fixed
    this.due = now + interval
    cam.updateMatrixWorld()
    const q = this.q
    this.from = start
    this.to = this.target
    // 和光路同一套投影，枕木方向的橫線落在實際停車點、煞車點和限速區。
    const bar=(at:number,width:number)=>{
      if(this.eve || fixed || at<0 || at>p.len || Math.abs(at-start)>180)return ''
      const a=p.at(p.th,at)
      let path=''
      for(const side of [-width,width]){
        p.pos(at,q);q.x+=side*Math.cos(a);q.z+=side*Math.sin(a);q.y+=.24;q.project(cam)
        if(Math.abs(q.z)>=1 || Math.abs(q.x)>1 || Math.abs(q.y)>1)return ''
        path+=(path?'L':'M')+Math.round((1+q.x)*VW/2)+' '+Math.round((1-q.y)*VH/2)
      }
      return path
    }
    this.haltLine=bar(this.haltAt,2.3)
    this.brakeLine=bar(this.brakeAt,2)+bar(this.brakeAt+2,2)
    this.rails=''
    if(!fixed && !this.avalanche && !this.eve) {
      for(let a=12;a<=40 && a<this.haltAt-start;a+=7)this.rails+=bar(start+a,1.1)
      p.pos(Math.min(start+19,p.len),q);q.y+=.4;q.project(cam)
      if(Math.abs(q.z)<1 && Math.abs(q.x)<.64 && Math.abs(q.y)<.65 && this.rails){
        this.speedX=Math.round((1+q.x)*VW/2);this.speedY=Math.round((1-q.y)*VH/2)
        this.kmh=Math.round(this.speed*3.6)
      } else this.kmh=0
    } else this.kmh=0
    if(this.eve) {
      this.rails=this.brakeLine=this.haltLine=''
      this.kmh=0
      if(this.fork) {
        const f=this.fork
        const trace=(route:Path)=>{
          let path=''
          for(let d=0;d<=54;d+=3) {
            route.pos(f.at+d,q);q.y+=.21;q.project(cam)
            if(Math.abs(q.z)<1) path+=(path?'L':'M')+Math.round((1+q.x)*VW/2)+' '+Math.round((1-q.y)*VH/2)
          }
          return path
        }
        this.brakeLine=trace(f.branch?f.main:f.far)
        this.haltLine=trace(f.branch?f.far:f.main)
      }
    }
    let line = '', pen = false
    for (let a = 0, len = Math.abs(this.to - start); ; a = Math.min(len, a + (a < 45 ? 3 : a < 160 ? 9 : 24))) {
      p.pos(start + Math.sign(this.to - start) * a, q)
      q.y += .26
      q.project(cam)
      if (q.z < 1 && q.z > -1 && Math.abs(q.x) < 2 && Math.abs(q.y) < 2) {
        line += (pen ? 'L' : 'M') + Math.round((1+q.x)*VW/2) + ' ' + Math.round((1-q.y)*VH/2)
        pen = true
      } else pen = false
      if (a >= len) break
    }
    const cow=this.icon==='cow'
    if (this.point) q.copy(this.point)
    else p.pos(this.target+(cow?2.7:0),q)
    const height=this.beacon?4.85:this.point ? (this.icon==='man'?3:this.action==='sell'?2:.9) : cow?2:3.6
    q.y += height
    q.project(cam)
    if (!Number.isFinite(q.x+q.y+q.z)) q.set(0,0,2)
    const behind = q.z > 1 || q.z < -1
    const rx = this.rawX = fixed ? fixed.tx : (1 + (behind ? -q.x : q.x))*VW/2
    const ry = this.rawY = fixed ? fixed.ty : behind ? VH + 60 : (1-q.y)*VH/2
    // 光圈與光路都落在實物或軌面，不連到浮動的標記。
    this.glow=fixed?0:clamp(1-this.distance/150)
    if(this.glow) {
      if(this.point)q.copy(this.point)
      else p.pos(this.target+(cow?2.7:0),q)
      q.y+=.18
      q.project(cam)
      this.ringX=(1+q.x)*VW/2; this.ringY=(1-q.y)*VH/2
      if(!(Math.abs(q.z)<=1 && Math.abs(q.x)<=1 && Math.abs(q.y)<=1)) this.glow=0
    }
    this.arrow = !fixed && (behind || rx < 0 || rx > VW || ry < 0 || ry > VH)
    // 以車頭兩端的車頂、輪軸投影出保護範圍。不讀 DOM，與光路共用取樣頻率。
    let left=Infinity,right=-Infinity,top=Infinity,bottom=-Infinity
    for(let i=0;i<8;i++) {
      const s=start+(i&1?4.6:-4.6), a=p.at(p.th,s), dx=i&2?1.4:-1.4
      p.pos(s,q)
      q.x+=dx*Math.cos(a); q.z+=dx*Math.sin(a); q.y+=i&4?3.6:0
      q.project(cam)
      if(Math.abs(q.z)>1) continue
      const x=(1+q.x)*VW/2,y=(1-q.y)*VH/2
      left=Math.min(left,x); right=Math.max(right,x); top=Math.min(top,y); bottom=Math.max(bottom,y)
    }
    // 進度條底端 73.5，向下留 12px。沿目標垂線避開車頂、光圈和吊鉤。
    const ceiling=86, x=clamp(rx,48,VW-48)
    let tip=behind && !fixed?ceiling+20:Math.min(ry-(fixed?42:10),VH-20)
    // 近看時保護整個目標，不只保護中心點。斜視時外側角可能比中心高很多。
    if(!fixed && (this.point || Math.abs(this.to-start)<70 || behind)) {
      const center=this.to+(cow?2.7:0)
      let x0=Infinity,x1=-Infinity,y0=Infinity,y1=-Infinity
      const origin=this.point?p.pos(center,this.origin):null
      for(let i=0;i<8;i++) {
        const at=center+(i&1?1:-1)*(cow?2.5:1), a=p.at(p.th,at), dx=(i&2?1:-1)*(cow?2.6:1.3)
        p.pos(at,q)
        if(origin && this.point)q.sub(origin).add(this.point)
        q.x+=dx*Math.cos(a);q.z+=dx*Math.sin(a);q.y+=i&4?height:0
        q.project(cam)
        if(Math.abs(q.z)>=1)continue
        const sx=(1+q.x)*VW/2,sy=(1-q.y)*VH/2
        x0=Math.min(x0,sx);x1=Math.max(x1,sx);y0=Math.min(y0,sy);y1=Math.max(y1,sy)
      }
      if(x>x0-34 && x<x1+34 && y1>0 && y0<VH)tip=Math.min(tip,y0-4)
    }
    let limit=tip
    if(x>left-34 && x<right+34 && tip>top && tip-74<bottom) limit=Math.min(limit,top-5)
    if(this.glow && Math.abs(x-this.ringX)<82) limit=Math.min(limit,this.ringY-18)
    if(fixed && Math.abs(x-fixed.x)<64) limit=Math.min(limit,fixed.y-34)
    const controlTop=x<168 || x>VW-168 ? VH-20-layout().rail-2 : VH-20
    limit=Math.min(limit,controlTop)
    if(!parked) {
      const lift=tip-limit
      if(!same) { this.lift=lift; this.liftTime=0 }
      else if(lift!==this.lift) {
        if(this.liftTime<=0) this.liftTime=.22
        this.lift+=(lift-this.lift)*clamp(elapsed/this.liftTime)
        this.liftTime=Math.max(0,this.liftTime-elapsed)
      }
      this.small=this.arrow || Math.min(limit,tip-this.lift)<ceiling+74 || x<52 || x>VW-52
      const half=this.small?10:37
      this.x=x
      this.y=Math.max(ceiling+half,Math.min(tip-this.lift,limit,controlTop)-half)
    }
    if(this.small && Math.abs(this.x-this.ringX)<58 && Math.abs(this.y-this.ringY)<25) this.glow=0
    this.angle=this.arrow?Math.atan2(ry-this.y,rx-this.x):Math.PI/2
    if (fixed) line = 'M'+fixed.x+' '+fixed.y+'L'+fixed.tx+' '+fixed.ty
    else {
      if (!line) line = 'M'+VW/2+' '+(VH-26)
      if (this.point || !line.includes('L')) line += 'L'+Math.round(rx)+' '+Math.round(ry)
    }
    this.path = line
  }
}
