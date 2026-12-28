/** 所有時間都由遊戲更新推進，暫停時不會跨過救援門檻。 */
export class Guidance {
  idle = 0
  errors = 0
  best = Infinity
  walking = false
  returning = false
  private wrong = false
  private touch = -1
  reset() {
    this.best = Infinity
    this.walking = this.returning = this.wrong = false
    this.idle = this.errors = 0
  }
  get show() { return this.idle >= 3 || this.errors >= 2 }
  update(dt:number, distance:number, dot:number, touch:number, help:boolean, active=false, learned=false) {
    if (touch !== this.touch) {
      this.touch = touch
      if (this.returning || this.walking) this.idle = 0
      this.walking = this.returning = this.wrong = false
    }
    if (dot < -.15 && !this.wrong) this.errors++
    this.wrong = dot < -.15
    if (!this.returning && distance < this.best - .45) {
      this.best = distance
      this.idle = 0
      this.errors = 0
    } else this.idle += dt
    if(active) {
      this.returning=this.walking=false
      return false
    }
    if(!help)this.returning=false
    if (help && this.idle >= 6 && !this.walking) this.returning = true
    return help && !this.walking && this.idle >= (learned?20:10)
  }
}

export function steer(x:number, y:number, dx:number, dy:number, auto:boolean, help:boolean) {
  const length = Math.hypot(dx,dy) || 1
  const amount = Math.min(1,Math.hypot(x,y))
  const cos = (dx*x+dy*y)/length
  if (auto || help && cos > amount*.48) {
    const speed = auto ? 1 : amount
    return { x:dx/length*speed, y:dy/length*speed }
  }
  const norm = Math.max(1, Math.hypot(x,y))
  return {x:x/norm,y:y/norm}
}

export interface Frame {w:number;h:number;l:number;r:number;t:number;b:number}
/** 標記中心預留圖示、距離、暫停、兩側拇指及入口把手的位置。 */
export function pin(v:Frame,x:number,y:number,behind=false) {
  const cx=v.w/2, cy=v.h/2
  if (behind) { x=v.w-x; y=v.h+cy }
  const angle=Math.atan2(y-cy,x-cx)
  const left=v.l+74, right=v.w-v.r-74, top=v.t+102, bottom=v.h-v.b-106
  const edge=behind || x<left || x>right || y<0 || y>v.h
  if (edge) {
    const k=Math.min((x>cx?right-cx:cx-left)/Math.max(.01,Math.abs(x-cx)),
      (y>cy?bottom-cy:cy-top)/Math.max(.01,Math.abs(y-cy)))
    x=cx+(x-cx)*k; y=cy+(y-cy)*k
  }
  x=Math.max(left,Math.min(right,x))
  const side=x<v.l+220 || x>v.w-v.r-220
  const low=v.h-v.b-(v.h<350?198:218)
  y=Math.max(top,Math.min(side?low:bottom,y))
  if(x>right-40&&y<v.t+116){
    if(low<v.t+116)x=right-40
    else y=v.t+116
  }
  return {x,y,angle,edge}
}

/** 座標以 CSS 像素計。先留出圖示下方的距離和尾尖，頂部放不下時改指向側下方。 */
export function targetPin(v:Frame,x:number,y:number,hx:number,hy:number,behind=false,
                          heroW=34,heroH=58,targetW=30,stickX=-500,stickY=-500) {
  const p=pin(v,x,y,behind)
  const near=!behind && Math.hypot(x-hx,y-hy)<80
  const size=near?.68:1, r=32*size, below=58*size
  const clear=(u:number,t:number)=>(
    (Math.abs(u-hx)>heroW+r || t+below<hy-heroH || t-r>hy+heroH) &&
    (behind || Math.abs(u-x)>targetW+r || t+below<y-4) &&
    (u-stickX)**2+(t-stickY)**2>(68+r)**2)
  const top=v.t+102
  if(!behind)p.y=Math.max(top,Math.min(p.y,y-below-9))
  if(!clear(p.x,p.y)){
    let best=Infinity,px=p.x,py=p.y
    for(const u of [p.x,hx-heroW-r-4,hx+heroW+r+4,x-targetW-r-5,x+targetW+r+5,stickX-110,stickX+110,v.l+76,v.w-v.r-116]){
      if(u<v.l+74||u>v.w-v.r-74)continue
      const low=v.h-v.b-(u<v.l+220||u>v.w-v.r-220?(v.h<350?198:218):106)
      const t=Math.max(top,Math.min(p.y,low))
      if(u>v.w-v.r-114&&t<v.t+116)continue
      const d=(u-p.x)**2+(t-p.y)**2
      if(d<best&&clear(u,t)){best=d;px=u;py=t}
    }
    p.x=px;p.y=py
  }
  if(!p.edge)p.angle=Math.atan2(y-p.y,x-p.x)
  return {...p,near,size}
}

export function nextActivity(rope:boolean, flight:boolean, signal:boolean) {
  return rope?'rope':flight?'flight':signal?'signal':''
}
