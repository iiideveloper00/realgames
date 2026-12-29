import { grow, roster } from './family.ts'
export const rooms=['sleep','nursery','exit','cool','hall']
export const legacySteps=[[0,1,4,10,11,12,15,16,17,18,19],[0,1,3,4,7,8,12,13,14,15]]
export const KEY='meerkat-family.v1'
export function fresh(){
  return {version:1,chapterFormat:2,stamp:0,level:1,step:0,penalty:0,stars:[0,0,0,0,0],members:roster.slice(0,7).map(m=>({...m,skills:[] as string[]})),
    rooms:[] as string[],settings:{left:false,help:true,eco:false,sound:true}}
}
export type Save=ReturnType<typeof fresh>
type Store=Pick<Storage,'getItem'|'setItem'>
export class Journal{
  data=fresh()
  key=KEY
  blocked=false
  store?:Store
  constructor(store?:Store){
    this.store=store
    try{
      const raw=store?.getItem(KEY)
      if(raw){
        const d=JSON.parse(raw)
        if(d.version!==1||!Number.isSafeInteger(d.stamp)||!Array.isArray(d.members)||d.members.length<7||
           !d.members.every((m:any)=>Array.isArray(m?.skills))||!Array.isArray(d.stars)||!Number.isInteger(d.level)||d.level<1)throw Error()
        if(d.chapterFormat>2||d.level>5)throw Error()
        d.stars=rooms.map((_,i)=>Math.max(0,Math.min(3,Number(d.stars[i])||0)))
        const done=Math.max(d.stars.findLastIndex((v:number)=>v>0)+1,d.level-1)
        if(!d.chapterFormat){
          d.step=legacySteps[d.level-1]?.[d.step]??0
          if(done>=2){d.level=3;d.step=0}
        }
        d.rooms=rooms.slice(0,done)
        grow(d.members,done)
        this.data={...this.data,...d,settings:{...this.data.settings,...d.settings}}
      }
    }catch{this.blocked=true}
  }
  isolate(reset=false){
    if(this.key===KEY||reset){
      this.key=KEY+'.test'
      this.data=reset?fresh():structuredClone(this.data)
      this.blocked=false
      try{this.data.stamp=JSON.parse(this.store?.getItem(this.key)||'null')?.stamp||0}catch{this.blocked=true}
    }
  }
  write(){
    if(this.blocked||!this.store)return false
    try{
      const old=JSON.parse(this.store.getItem(this.key)||'null')
      if((old?.stamp??0)!==this.data.stamp||old&&old.version!==1){this.blocked=true;return false}
      const stamp=Math.max(Date.now(),this.data.stamp+1)
      this.store.setItem(this.key,JSON.stringify({...this.data,stamp}))
      this.data.stamp=stamp
      return true
    }catch{return false}
  }
}
export class Pause{
  manual=false
  portal=false
  hidden=false
  get stopped(){return this.manual||this.portal||this.hidden}
  message(e:MessageEvent,parent:unknown,origin:string){
    if(e.origin!==origin||e.source!==parent||e.data?.type!=='portal-pause'||typeof e.data.paused!=='boolean')return false
    this.portal=e.data.paused
    return true
  }
}
