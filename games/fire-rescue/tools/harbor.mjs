import { phone } from './novice.mjs'
import { view } from '../src/game/screen.ts'

export function playHarbor(m,how='follow',o={}){
  Object.assign(view,{w:915,h:412})
  const a=phone(14),i=a.input,log=[],blind=[],learned=[]
  Object.assign(a.save.seen,o.seen)
  a.save.set.precise=+(o.help===false)
  a.coach.onLearn=k=>learned.push(k)
  a.start(m,true)
  const G=a.tw, at=()=>[G.p.x,G.p.z,G.sim.n].join('/'),at0=at()
  learned.length=0
  let due=0,last=''
  for(let j=0;j<(o.max??420)*30 && !G.res;j++){
    const t=j/30
    i.poll(1/30)
    const d=a.coach.cur
    if(d?.id!==last){last=d?.id;due=t+(o.reaction??(how==='slow'?1.4:.65))}
    if(how==='push')i.my=-1
    else if(how!=='idle' && d && t>=due){
      log.push([t.toFixed(1),d.id,d.at.join('/')])
      const b=d.id==='pt'?i.el:a.controls.primary
      if(d.id==='pt'?!G.h.guide.hit(...d.at):!G.h.guide.action || b.hidden){
        blind.push(d.id);due=t+.2;G.update(1/30);continue
      }
      for(const type of ['pointerdown','pointerup'])b.dispatchEvent(Object.assign(new Event(type),
        {pointerType:'touch',pointerId:4,clientX:d.at[0],clientY:d.at[1]}))
      due=t+1
    }
    G.update(1/30)
  }
  return {G,at0,at1:at(),t:G.sim.t,ok:!!G.res?.ok,stars:G.res?.stars,why:G.res?.why??'time',
    helps:+G.h.guide.assisted,blind,learned,log,result:G.res}
}
