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
    if (!this.returning && distance < this.best - .45) {
      this.best = distance
      this.idle = 0
      this.errors = 0
    } else this.idle += dt
    // 第一下就反推也要計入，不能讓第一次設定距離清掉它。
    if (dot < -.15 && !this.wrong) this.errors++
    this.wrong = dot < -.15
    if(active) {
      this.returning=this.walking=false
      return false
    }
    if(!help)this.returning=false
    if (help && this.idle >= (learned?6:20) && !this.walking) this.returning = true
    return help && !this.walking && this.idle >= 20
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

/** 步驟列底部 14 + 45，再空 12px。畫面內的目標只沿垂直方向避讓。 */
export function targetPin(v:Frame,x:number,y:number,hx:number,hy:number,behind=false,
                          heroW=34,heroH=58,stickX=-500,stickY=-500) {
  const edge=behind || x<v.l || x>v.w-v.r || y<0 || y>v.h
  const p=edge?pin(v,x,y,behind):{x,y,angle:Math.PI/2,edge:false}
  const near=!behind && Math.hypot(x-hx,y-hy)<80
  const size=near?.86:1, r=28*size, below=38*size
  const side=p.x<v.l+220 || p.x>v.w-v.r-220
  const top=v.t+(p.x>v.w-v.r-110?88:71)
  const bottom=v.h-v.b-(side?(v.h<350?150:170):20)
  const base=Math.min(bottom,edge?Math.max(top+38,p.y)+below:y-6)-below
  let limit=base+below
  if(Math.abs(p.x-stickX)<68+r && limit>stickY-68 && limit-below-r<stickY+68)
    limit=stickY-72
  if(Math.abs(p.x-hx)<heroW+r+20 && limit>hy-heroH-4 && limit-below-r<hy+heroH+42)
    limit=hy-heroH-4
  const small=limit-below-r<top || p.x<v.l+r || p.x>v.w-v.r-r
  p.y=small?Math.max(top+10,Math.min(limit-10,top+r)):limit-below
  if(small)p.x=Math.max(v.l+38,Math.min(v.w-v.r-38,p.x))
  return {...p,edge,near,size:small?1:size,small,base:Math.max(p.y,base),minY:top+(small?10:r),
    anchorX:x,anchorY:y,hx,hy,stickX,stickY}
}

/** 固定微晃的投影。只平滑避讓的高度，橫向仍跟著目標，觸控使用同一個座標。 */
export class PinMotion {
  private last?:ReturnType<typeof targetPin>
  private key?:string|number
  private from=0
  private to=0
  private elapsed=0
  update(p:ReturnType<typeof targetPin>,key:string|number,dt:number) {
    const prev=this.last
    const lift=p.base-p.y
    // 在縮放、碰到主角或畫面邊界的臨界點，微小的鏡頭晃動不能反覆切換版面。
    if(prev && key===this.key && prev.edge===p.edge && this.elapsed>=.20 && p.stickX===prev.stickX && p.stickY===prev.stickY &&
      Math.hypot(p.anchorX-prev.anchorX,p.anchorY-prev.anchorY)<=3 &&
      Math.hypot(p.hx-prev.hx,p.hy-prev.hy)<=3)return prev
    if(!prev || key!==this.key || p.edge || prev.edge ||
       Math.abs(p.x-prev.x)>48 || Math.abs(p.base-prev.base)>48){
      this.from=this.to=lift
      this.elapsed=.20
    }else{
      if(Math.abs(lift-this.to)>2){
        this.from=prev.base-prev.y;this.to=lift;this.elapsed=0
      }
      this.elapsed=Math.min(.20,this.elapsed+dt)
      const t=this.elapsed/.20
      const y=p.base-(this.from+(this.to-this.from)*t*(2-t))
      p.y=Math.max(p.minY,Math.min(p.base,y))
    }
    this.key=key
    return this.last=p
  }
}

export function nextActivity(rope:boolean, flight:boolean, signal:boolean) {
  return rope?'rope':flight?'flight':signal?'signal':''
}
