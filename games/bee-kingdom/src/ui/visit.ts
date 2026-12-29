import { Vector3 } from 'three'
import { Cell, COLS, cellX, cellY, type Colony, type GameState } from '../game/contract'
import { initial } from '../game/state'
import { faceWall } from '../game/flight'
import type { Fx } from '../render/fx'
import type { BeeAudio } from '../audio'

const clamp=(v:number)=>Math.min(1,Math.max(0,v))
const smooth=(v:number)=>clamp(v)**2*(3-2*clamp(v))

// 參觀不移動模擬裡的主角，也不把孵化表演當成通關。
export class Visit {
  readonly state:GameState
  private x=0
  private y=0
  private width=0
  private height=0
  private pan=0
  private idle=0
  private hatch=new Vector3()
  private point=new Vector3()
  private tapped=-1
  private born=false
  constructor(colony:Colony,cell:number) {
    const s=this.state=initial(colony)
    s.place='hive'
    s.cam.fov=48
    const b=s.bee
    b.mode='walk'
    faceWall(b.q,0,1)
    let x1=Infinity,x2=-Infinity,y1=Infinity,y2=-Infinity
    for (let i=0;i<colony.kind.length;i++) {
      if (!colony.kind[i]) continue
      const row=Math.floor(i/COLS), x=cellX(i%COLS,row), y=cellY(row)
      x1=Math.min(x,x1); x2=Math.max(x,x2); y1=Math.min(y,y1); y2=Math.max(y,y2)
    }
    if (x1===Infinity) { x1=y1=-3; x2=y2=3 }
    this.x=(x1+x2)/2; this.y=(y1+y2)/2
    this.width=x2-x1+2; this.height=y2-y1+2
    this.born=cell>=0
    const r=Math.floor(cell/COLS)
    if (this.born) this.hatch.set(cellX(cell%COLS,r),cellY(r),0)
    else this.hatch.set(this.x,this.y,0)
    b.p.copy(this.hatch)
  }
  drag(dx:number) {
    this.idle=4
    this.pan=Math.max(-1,Math.min(1,this.pan-dx/innerWidth*2.5))
  }
  tap(px:number,py:number,fx:Fx,audio:BeeAudio) {
    const s=this.state, cam=s.cam, unit=cam.p.z*Math.tan(cam.fov*Math.PI/360)*2/innerHeight
    const x=cam.p.x+(px-innerWidth/2)*unit,y=cam.p.y-(py-innerHeight/2)*unit
    let dist=Math.max(.44,17*unit), hit=-1
    for (let i=0;i<s.colony.kind.length;i++) {
      if (s.colony.kind[i]!==Cell.Larva) continue
      const r=Math.floor(i/COLS), cx=cellX(i%COLS,r), cy=cellY(r)
      const d=Math.hypot(x-cx,y-cy)
      if (d<dist) { dist=d; hit=i; this.point.set(cx,cy,.16) }
    }
    if (hit<0) return
    fx.emit('greet',this.point,.48)
    audio.cue('greet')
    this.tapped=s.time
  }
  get showBee() { return this.born && this.state.time<5 }
  update(dt:number,fx:Fx,audio:BeeAudio) {
    const s=this.state, cam=s.cam, b=s.bee, prev=s.time
    s.time+=dt
    const t=s.time
    this.idle=Math.max(0,this.idle-dt)
    if (!this.idle) this.pan+=(Math.sin(t*.22)*.8-this.pan)*(1-Math.exp(-dt*.76))
    const wide=Math.max(this.height,this.width*innerHeight/innerWidth)/.88
    const zoom=this.born?smooth((t-2.1)/2.8):1
    const z=wide*(.84+.16*Math.cos(t*.32)-.22*Math.abs(this.pan))
    const cx=this.x+this.pan*this.width*.22,cy=this.y+this.height*.115*Math.sin(t*.29)
    cam.p.set(this.hatch.x+(cx-this.hatch.x)*zoom,this.hatch.y+.48+(cy-this.hatch.y-.48)*zoom,4.5+(z-4.5)*zoom)
    cam.look.set(cam.p.x,cam.p.y,0)
    cam.focus=cam.p.z
    if (this.showBee) {
      const u=smooth((t-.75)/1.45)
      b.p.set(this.hatch.x+.23*u,this.hatch.y+1.18*u,-.9+.92*smooth(t/1.15))
      b.stride=u*3.2
      b.wing=.18*Math.sin(t*8)**2
      b.t=t
      if (prev<.65 && t>=.65) { fx.emit('hatch',this.hatch,1); audio.cue('hatch') }
    }
    const since=t-this.tapped
    if (this.tapped>=0 && since<.48) cam.p.z-=.14*Math.sin(since*Math.PI/.48)
  }
}
