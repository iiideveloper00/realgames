import { mk } from './sim.mjs'
import { boomPanel } from './boom.mjs'
import { Ridge } from '../src/game/ridge.ts'
import { Coach } from '../src/game/coach.ts'

export function followRidge(g,panel,how='follow',max=300,each=()=>{},reaction=.45){
  const slope=panel.querySelector('.slope')
  let delay=0,prior=null
  const send=(type,x,y)=>slope.dispatchEvent(Object.assign(new Event(type),{pointerId:4,clientX:x,clientY:y}))
  for(let i=0;i<max*30&&!g.res;i++){
    g.update(1/30);each(g,i)
    const d=g.h.coach.cur
    if(!d||how==='idle'){prior=null;continue}
    if(prior!==d.at){prior=d.at;delay=30*reaction}
    if(delay-->0)continue
    const [x,y]=d.at
    send('pointerdown',x,y)
    if(d.v){
      const [a,b]=d.v
      for(let n=1;n<13;n++)send('pointermove',x+a*n/13,y+b*n/13)
      send('pointerup',x+a,y+b)
    }else{
      for(let n=0;n<53&&!g.res;n++)g.update(1/30)
      send('pointerup',x,y)
    }
    prior=null
  }
}
export function playRidge(m,how,o){
  const {pl,TIERS,stub,save}=mk(),coach=new Coach(save.seen),learned=[]
  coach.onLearn=id=>learned.push(id)
  const g=new Ridge(m,pl,TIERS[0],{fl:stub({extra:[]}),pt:stub()},{save,coach,audio:stub(),end(){}})
  for(const _ of g.build());
  const panel=boomPanel(),at=()=>g.sim.blade.join(','),at0=at()
  g.mount(panel,()=>true);followRidge(g,panel,how,o.max,o.each,o.reaction??(how==='slow'?1.4:.45))
  return {G:g,ok:!!g.res,why:g.res?'':g.sim.task,t:g.sim.s.t,stars:g.res?.stars,at0,at1:at(),helps:+g.sim.s.assisted,learned,log:[],blind:[]}
}
