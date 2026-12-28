import { clamp, damp, lerp, smooth } from '../core/math'

// 橋上每批三隻搬運工，依序壓過四段。筏上每次移動一小隊，逆著浪把重量送往高側。
export const LINKS = 11
export interface LivingSave {
  links:number; stage:number; elapsed:number; finish:number; damage:number; assisted:boolean
  solved:number; idle:number; wrong:number; tilt:number; lane:number; slipped:boolean
}
export class Living {
  links=0; stage=0; elapsed=0; finish=0; damage=0; assisted=false
  solved=0; idle=0; wrong=0; tilt=0; lane=0; slipped=false
  hold=0; drag=0; replay=0
  constructor(readonly raft:boolean, readonly count:number, readonly seed:number, save?:LivingSave) {
    if (raft) this.links=LINKS
    if (save) for (const k of Object.keys(this.snapshot()) as (keyof LivingSave)[])
      Object.assign(this,{[k]:save[k]})
  }
  snapshot():LivingSave {
    const {links,stage,elapsed,finish,damage,assisted,solved,idle,wrong,tilt,lane,slipped}=this
    return {links,stage,elapsed,finish,damage,assisted,solved,idle,wrong,tilt,lane,slipped}
  }
  get building(){ return this.links<LINKS }
  get skill(){ return this.raft?'k:balance':this.building?'k:chain':'k:brace' }
  get period(){ return this.raft?4.55:4.7 }
  get double(){ return this.raft && this.stage>=6 && (this.stage+this.seed)%3===1 }
  get need(){ return this.double?2:1 }
  get ready(){ return !this.finish && this.solved<this.need }
  get help(){ return this.ready && (this.idle>=9.9) }
  get strider(){ return this.raft && this.stage>=2 && (this.stage+this.seed)%3===0 }
  get side(){ return [1,-1,1,1,-1,-1,1,-1,-1,1,-1][(this.stage+this.seed)%11] }
  get weak(){ return [9,6,4,1][this.stage%4] + ((this.seed+Math.floor(this.stage/4))%2 ? -1 : 0) }
  get interval(){ return this.building?.62:this.slipped?1.12:.78 }
  get deadline(){ return this.raft ? (this.stage<5?3.8:this.double?3.45:this.strider?2.55:2.95) : 3.65 }
  get stress(){ return this.building?0:this.ready?(this.slipped?1:clamp(this.elapsed/this.deadline,0,1)):0 }
  get progress(){ return this.building?0:this.finish?1:(this.stage+Math.min(1,this.elapsed/this.period))/this.count }
  get complete(){ return this.finish>=(this.raft?9:5) }
  get load(){ return this.raft ? this.side*(1-(this.solved+this.drag)/this.need) : 0 }
  miss(){ if(this.ready){ this.wrong++; this.replay=3 } this.cancel() }
  cancel(){ this.hold=this.drag=0 }
  // 唯一能接好一節、補上一隻或把一隊移到對面的地方。求助只解當下這一步。
  commit(help=false,tap=false) {
    if(!this.ready || (help && !this.help)) return ''
    if(!tap && !help && (this.raft?this.drag<1:this.hold<this.interval)) return ''
    const key=this.skill
    if(help) this.assisted=true
    if(this.building) this.links++
    else this.solved++
    this.cancel(); this.wrong=this.replay=this.idle=0
    return help?'assist':key
  }
  tick(dt:number) {
    this.replay=Math.max(0,this.replay-dt)
    if(this.finish){ this.finish+=dt; return '' }
    if(this.ready) this.idle+=dt
    if(this.building) return ''
    // 橋斷或翻筏時，隊伍抓住最後一節等待救援，不用把前面重玩一遍。
    if(!this.slipped || !this.ready) this.elapsed+=dt
    if(this.raft) {
      this.tilt=lerp(this.tilt,this.load*.155,damp(4,dt))
      const steer=this.side*(this.solved+this.drag)/this.need
      this.lane=lerp(this.lane,-steer*9*smooth(this.period,.78*this.period,this.elapsed),damp(3.6,dt))
    }
    if(this.ready && !this.slipped && this.elapsed>=this.deadline) {
      this.slipped=true; this.replay=3
      return 'hit'
    }
    if(!this.ready && this.elapsed>=this.period) {
      if(this.stage+1===this.count){ this.finish=.001; return 'land' }
      this.stage++; this.elapsed=this.solved=0; this.slipped=false
      return 'next'
    }
    return ''
  }
}
