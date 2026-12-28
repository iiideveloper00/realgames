// 三個動手的小遊戲：轉壓力閥、鑽冰、對準天線。
import { Vector3 } from '@babylonjs/core/Maths/math.vector'
import type { Game } from './game'
import { ic } from '../ui/hud'
import { at, cls, VP } from '../ui/view'
import { Drill } from '../base/props'
export interface Mini { readonly presenting?:boolean; target?():Vector3; joy?: boolean; /** 右下角的大按鈕有用處；沒有的話就收起來，不留一顆按了沒反應的 */ btn?: boolean; start(g: Game): void; /** 重看示範 */ replay?(): void; cancelPress?(): void; update(g: Game, dt: number, held: boolean): void; end?(): void }
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x)), V = (x: number, y: number, z: number) => new Vector3(x, y, z)

/** 玩家按一下啟動，設備自行調節壓力或轉速。救援完成不登記技能。 */
abstract class ToolMini implements Mini {
  btn=true
  protected g!:Game
  private elapsed=0
  private running=false
  get presenting(){return this.running}
  private progress=0
  constructor(private kind:'valve'|'drill',private done:()=>void){}
  abstract start(g:Game):void
  update(g:Game,dt:number,_held:boolean){
    this.elapsed+=dt
    if(g.hud.input.act)this.running=true
    const aid=!this.running && g.takeHelp(this.kind,this.elapsed)
    if(aid)this.progress=1
    if(this.running)this.progress=Math.min(1,this.progress+dt/(this.kind==='drill'?3:1.8))
    const k=this.progress, drill=this.kind==='drill'
    g.hud.action({icon:this.kind,label:drill?'鑽冰':'轉手輪'},k)
    g.hud.gesture(k?'':'hold','tap')
    g.hud.gauge({html:'',v:.12+Math.min(1,k*4)*.5,lo:.42,hi:.79,p:k})
    g.hero.reachT=k?1:0
    g.snd.loop(this.kind,this.running,.8)
    if(drill)g.drill!.set(k,k?1:0,dt)
    else {
      const o=g.view('oxy')!
      o.valve!.rotation.z=-k*8
      o.needle!.rotation.z=1.6-Math.min(1,k*4)*2.1
    }
    if(k<1)return
    if(!aid)g.learn(this.kind)
    g.endMini()
    if(drill){g.drill!.core.setEnabled(true);g.drill!.core.position.set(.42,1.1,0);g.snd.ok()}
    else g.snd.powerUp()
    this.done()
  }
  end(){this.g.snd.loop(this.kind,false)}
}
export class ValveMini extends ToolMini {
  constructor(done:()=>void){super('valve',done)}
  start(g:Game){
    this.g=g;const o=g.view('oxy')!
    g.camFix={p:o.world(-.10,1.24,-2),l:o.world(-.05,1.03,-.72),fov:.60,solo:true}
    g.hero.teleport(ground(g,o.world(-1.25,0,-1.35)),o.m.yaw+.5)
  }
}
export class DrillMini extends ToolMini {
  constructor(private at:Vector3,done:()=>void){super('drill',done)}
  start(g: Game) { this.g = g; const T = g.w.terrain, y = g.yaw; g.drill?.dispose(); g.drill = new Drill(g.w.scene, T, this.at.x, this.at.z, .4); g.w.addCaster(g.drill.meshes); const f = V(Math.sin(y), 0, Math.cos(y)), h = this.at.subtract(f.scale(1.15)); g.hero.teleport(ground(g, h), y); const r = V(f.z, 0, -f.x); g.camFix = { p: this.at.subtract(f.scale(2.5)).add(r.scale(2.9)).add(V(0, 1.75, 0)), l: this.at.add(V(0, 1.0, 0)), fov: .74 }; g.snd.clunk(); }
}
/** 拖曳轉天線，嗶聲越密訊號越強 */
export class DishMini implements Mini {
  get presenting(){return this.locked}
  btn=true
  private locked=false
  private az = 0; private el = 0; private tx: number; private ty: number; private p = 0; private bt = 0; private t = 0; private low = 0; private stall = 0; private eff = 0
  constructor(private done: () => void) { this.tx = (Math.random() < .5 ? -1 : 1) * (.75 + Math.random() * .3); this.ty = .35 + Math.random() * .3 }
  start(g: Game) { const v = g.view('tower')!; g.camFix = { p: v.world(2.9, 10.6, -2.9), l: v.world(0, 9.7, 0), fov: .8 }; v.spin!.rotation.set(0, 0, 0) }
  update(g: Game, dt: number) {
    const I = g.hud.input, v = g.view('tower')!, st = g.w.atmo.storm; this.t += dt; this.az = clamp(this.az + I.dragX * .0042 + I.mx * dt * .7 + Math.sin(this.t * .9) * st * dt * .10, -1.5, 1.5); this.el = clamp(this.el - I.dragY * .0036 + I.my * dt * .6 + Math.sin(this.t * 1.3 + 1) * st * dt * .08, -.8, .8)
    if(I.act)this.locked=true
    if(this.locked){this.az=this.tx;this.el=this.ty}
    g.hud.action(this.locked?null:{icon:'dish',label:'對準'},this.p)
    v.spin!.rotation.set(-this.el * .55, this.az, 0); const d = Math.hypot(this.az - this.tx, this.el - this.ty), sig = clamp(Math.exp(-((d / .52) ** 2)) + (Math.random() - .5) * .03); this.bt -= dt; if (this.bt < 0) { this.bt = 1.05 - .95 * sig; g.snd.beep() }
    this.eff += dt; const lost = !this.locked && g.takeHelp('dish',this.eff); if(lost){this.az=this.tx;this.el=this.ty;this.p=1}   // 轉很久都找不到：訊號自己靠過來，但不算學會
    g.S.sim.on.tower=true; const pow = g.power && g.S.sim.on.tower; if (!pow) { this.low += dt; if (this.low > .5) { this.low = -6; g.hud.toast(ic('bolt', '', 'n')) } } else if (sig > .78) this.p += dt / 3.6; else this.p = Math.max(0, this.p - dt * .1)
    g.hud.gauge({ html: pow ? '' : ic('dish') + ic('bolt', '0', 'n'), v: sig, lo: .78, hi: 1, p: this.p })
    // 手指往訊號強的方向拖；到了就收掉，停著別動
    this.stall = sig > .78 ? 0 : this.stall + dt; const n = d || 1; if(this.stall>=3)g.hud.gesture('hold','tap');else g.hud.gesture(pow && sig < .78 && (!g.knows('dish') || this.stall > 3) ? 'look' : '', 'drag', (this.tx - this.az) / n * 110, (this.el - this.ty) / n * 70)
    if (lost || this.p >= 1) { if (!lost) g.learn('dish'); v.spin!.rotation.set(0, this.az, 0); g.endMini(); g.snd.big(); this.done() }
  }
}
export const ground = (g: Game, p: Vector3) => { p.y = g.w.terrain.height(p.x, p.z); return p }
