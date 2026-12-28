// 不開瀏覽器。實際安裝雙手的 PointerEvent 監聽器，依照手勢起點與向量操作。
import { mk } from './sim.mjs'
import { Boom, padCenters } from '../src/game/boom.ts'
import { Coach } from '../src/game/coach.ts'
const noop=()=>{}
export function boomPanel(){
  const nodes=new Map()
  const find=k=>{
    if(!nodes.has(k))nodes.set(k,Object.assign(new EventTarget(),{isConnected:true,style:{},dataset:{},querySelectorAll:()=>[],querySelector:find,children:Array.from({length:5},()=>({}))}))
    return nodes.get(k)
  }
  return find('root')
}
export function follow(g,panel,how='follow',max=380,each=noop,reaction){
  const c=g.h.coach, centers=padCenters()
  const buttons=['.turnPad','.boomPad','.cannon'].map(k=>panel.querySelector(k))
  let finger=-1, prior='', delay=0
  const send=(i,type,dx=0,dy=0)=>{
    const [x,y]=centers[i]
    buttons[i].dispatchEvent(Object.assign(new Event(type),{pointerId:i+1,clientX:x+dx,clientY:y+dy}))
  }
  for(let i=0;i<max*30 && !g.res;i++){
    g.update(1/30);each(g,i)
    const d=c.cur
    if(how==='idle')continue
    if(!d && finger>=0)continue
    if(!d || d.id!==prior){
      if(finger>=0)send(finger,'pointerup')
      prior=d?.id??'';finger=-1;delay=Math.round(30*(reaction??(how==='slow'?1:.2)))
    }
    if(!d || finger>=0 || d.kind==='lift' || delay-->0)continue
    finger=centers.findIndex(([x,y])=>x===d.at[0]&&y===d.at[1])
    if(finger<0)throw Error('手指沒有指著控制盤')
    send(finger,'pointerdown')
    if(d.v)send(finger,'pointermove',...d.v)
  }
}
export function playBoom(m,how='follow',o={}){
  const {save:initial,pl,TIERS,stub}=mk(), save=o.save??initial
  Object.assign(save.seen,o.seen)
  const coach=new Coach(save.seen),learned=[]
  coach.onLearn=id=>learned.push(id)
  const g=new Boom(m,pl,TIERS[0],{fl:stub({extra:[]}),pt:stub()},{save,coach,audio:stub(),end:noop})
  for(const _ of g.build());
  const at=()=>[g.sim.s.x,g.sim.s.y,g.sim.s.reach].join(',')
  const at0=at(),panel=boomPanel()
  g.mount(panel,()=>true)
  follow(g,panel,how,o.max,o.each,o.reaction)
  return {G:g,ok:!!g.res,t:g.sim.s.t,why:g.res?'':g.sim.move,stars:g.res?.stars,at0,at1:at(),helps:+g.sim.s.assisted,learned,log:[],blind:[]}
}
