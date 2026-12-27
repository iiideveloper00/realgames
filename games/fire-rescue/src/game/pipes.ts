import { I } from './icons.ts'
import type { Coach } from './coach.ts'

// 水源在左上，出口在右下。直管轉一格，彎管最多轉三格，接好後卡榫鎖住。
const route = [0,1,2,5,4,3,6,7,8]
const angles = [0,0,0,-90,0,90,180,0,0]
const turns = [1,1,2,3,1,1,2,1,1]
export type PipeSave = { round:number; left:number[]; time:number }
export function readPipes(p?:PipeSave):PipeSave {
  const value = (n=0) => Number.isSafeInteger(n) && n>0 ? n : 0
  const left=turns.map((n,i)=>Math.min(n,value(p?.left?.[i]??n)))
  return {round:value(p?.round), left:left.some(Boolean)?left:[...turns], time:value(p?.time)}
}
export function joinPipes(a:PipeSave,b:PipeSave) {
  if (a.round!==b.round) return readPipes(a.round>b.round?a:b)
  const left=a.left.map((n,i)=>Math.min(n,b.left[i]))
  // 兩頁各自解出一半，保留最後一下給玩家，不能在合併時過關。
  if (!left.some(Boolean)) left[8]=1
  return {round:a.round,left,time:Math.max(a.time,b.time)}
}
export class Pipes {
  state:PipeSave
  el?:HTMLElement
  idle=5
  constructor(save?:PipeSave) { this.state=readPipes(save) }
  get next() { return route.find(i=>this.state.left[i]) }
  turn(i:number) {
    if (!this.state.left[i]) { this.idle=5; return false }
    this.state.left[i]--
    this.idle=0
    this.paint()
    return true
  }
  teach(c:Coach,dt:number) {
    const i=this.next
    this.idle+=dt
    if (i===undefined || (c.knows('pipe') && this.idle<5)) { if (c.cur) c.none(); return }
    c.idle=5
    c.teach(dt,[{id:'pipe',kind:'tap',at:'.pipes [data-a=p'+i+']'}])
  }
  html() {
    const cells=turns.map((_,i)=>{
      const d=[2,3,5,6].includes(i)?'M0 32H18Q32 32 32 46V64':'M0 32H64'
      return `<button data-a="p${i}" aria-label="轉水管 ${i+1}"><svg viewBox="0 0 64 64" fill="none"><path d="${d}" stroke="#0c151f" stroke-width="24"/><path d="${d}" stroke="currentColor" stroke-width="17"/><path d="${d}" stroke="#fff" opacity=".36" stroke-width="4"/></svg></button>`
    }).join('')
    return `<div class="pipes"><i>${I.straight}</i>${cells}<i>${I.heat}</i></div>`
  }
  paint() {
    if (!this.el) return
    let water=true
    for (const i of route) {
      const b=this.el.querySelector<HTMLButtonElement>('[data-a=p'+i+']')!
      const n=this.state.left[i]
      water=water && n===0
      b.className=water?'wet':i===this.next?'target':!n?'fit':''
      b.firstElementChild!.setAttribute('style','transform:rotate('+(angles[i]-90*n)+'deg)')
    }
    if (water) this.el.querySelector('.pipes i:last-child')!.innerHTML=I.check
  }
}
