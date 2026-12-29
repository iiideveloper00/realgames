import type { Sim } from '../game/sim'
import type { PlayerInput } from '../game/contract'

export type StartOptions = { part?:string|number; skipIntro?:boolean; seed?:number; time?:number }
const aliases:Record<string,string>={ team:'parade', flight:'migration', hang:'gather', storm:'cover', heat:'ball', end:'won' }

// 量測跳段沿用模擬的卡關出口，不送任何玩家手勢，也不把半途的事件帶進截圖。
export function seek(sim:Sim, opts:StartOptions, aspect:number) {
  const s=sim.state, part=opts.part
  const input:PlayerInput={mx:0,my:0,press:false,tap:null,aspect}
  if (opts.skipIntro || part!==undefined) sim.skipIntro()
  let wanted=typeof part==='string' && Object.hasOwn(aliases,part)?aliases[part]:part
  if(wanted==='start') return
  // 轉場函式會在同一個物理步給出下一個目標，這些別名落在第一個可操作畫格。
  if(wanted==='unload'||wanted==='deposit') wanted='cell'
  if(wanted==='floor') wanted='stage'
  if(wanted==='water') wanted='wet'
  if (wanted!==undefined) {
    let found=false
    for (let n=0;n<7200;n++) {
      if (typeof wanted==='number' ? s.step===wanted :
        (wanted==='poppy' && sim.flower?.kind==='poppy') ||
        (wanted==='bell' && sim.flower?.kind==='foxglove' && !sim.team) ||
        (wanted==='towers' && sim.team && sim.stage==='flower') ||
        (wanted==='collect' && s.bee.mode==='collect') ||
        (wanted==='return' && sim.stage==='home' && sim.team) ||
        sim.stage===wanted || s.phase===wanted || (s.dance.on && s.dance.phase===wanted) ||
        (wanted==='beat' && s.beat.on) || (wanted==='action' && s.actionReady)) {
        found=true
        break
      }
      if (s.phase==='won') break
      sim.idle=30
      sim.step(1/15,input)
      s.events.length=0
    }
    if (!found) throw Error('找不到段落 '+s.level+'/'+wanted)
    // 量測直接停在指定鏡位；剛穿過洞口時，不能把尚未淡出的黑幕當作該段畫面。
    if (sim.stage!=='fade') s.veil=0
    sim.resetCoach()
    sim.rig.update(sim,true)
  }
  for (let t=Math.min(180,opts.time??0);t>0;t-=.1) {
    sim.step(Math.min(.1,t),input)
    s.events.length=0
  }
}
