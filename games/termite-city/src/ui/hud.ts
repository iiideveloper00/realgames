import * as T from 'three'
import {V,clamp} from '../core/math'
import {icon} from './icons'
import {el,Touch} from './input'
import type {Game} from '../sim/level'

const cursor=new T.Vector3()
const dir=new V()
const labels={scoop:'啣泥',stick:'黏泥',dig:'挖開',bang:'敲頭',guard:'堵洞',fly:'展翅'}
const marker=el('goal'),hand=el('hand'),action=el('act') as HTMLButtonElement
const arrow=marker.querySelector('b')!,distance=marker.querySelector('small')!
let prev='',lastStep=-1,lastDist=-1,lastCount=-1
arrow.innerHTML=icon('arrow')
hand.firstElementChild!.innerHTML=icon('hand')
el('pause').innerHTML=icon('pause')
/** Anchor to the projected world target, with a safe corridor for edge arrows. */
export function hud(g:Game,cam:T.Camera,touch:Touch) {
  if (el('hud').hidden!==g.busy) el('hud').hidden=g.busy
  if (g.busy) return
  const {goal,guide,hero}=g
  if (prev!==goal.icon) {
    lastCount=-1
    prev=goal.icon
    marker.firstElementChild!.innerHTML=action.innerHTML=icon(prev)
    marker.ariaLabel=action.ariaLabel=labels[goal.icon]
  }
  const count=g.level===1 || g.level===3?-1:g.mouth+10*g.capacity
  if (lastCount!==count) {
    lastCount=count
    action.querySelector('span')?.remove()
    if ('mouth' in g && (g.level===2 || g.level===4 || goal.icon==='stick')) {
      const dots=document.createElement('span')
      for (let i=0;i<g.capacity;i++) {
        const dot=document.createElement('i')
        if (i<g.mouth) dot.className='full'
        dots.append(dot)
      }
      action.append(dots)
    }
  }
  const stepKey=g.level*100+g.step+(g.level===5?g.round*10:'climbing' in g && g.climbing?40:0)
  if (lastStep!==stepKey) {
    lastStep=stepKey
    el('steps').innerHTML=g.steps.map((s,i)=>{
      const status=i===g.step?'now':i<g.step?'past':''
      const holes=g.level===5 && i===2?'<small>'+'●'.repeat(g.round)+'○'.repeat(3-g.round)+'</small>':''
      return '<i class="'+status+'">'+icon(i<g.step?'yes':s)+holes+'</i>'
    }).join('')
  }
  if (action.hidden) action.hidden=false
  if (action.disabled===g.near) action.disabled=!g.near
  const w=innerWidth,h=innerHeight
  const p=goal.p
  cursor.set(p.x,p.y+1.6,p.z).project(cam)
  const behind=cursor.z>1
  const dx=cursor.x*(behind?-1:1),dy=behind?cursor.y:-cursor.y
  const x=w*.5*(1+dx),y=h*.5*(1+dy)-44
  const outside=behind || x<60 || x>w-60 || y<52 || y>h-65
  let sx=clamp(x,66,w-66),sy=clamp(y,53,h-78)
  if (behind) {
    sx=dx>0?w-66:66
    sy=h*.5
  }
  if (Math.abs(sx-w*.5)<117 || sx>w-108) sy=Math.max(sy,99)
  if (sy>h-169) sx=clamp(sx,165,w-165)
  const angle=outside?Math.atan2(dy*h,dx*w)+Math.PI/2:Math.PI
  arrow.style.transform='rotate('+angle+'rad) translateY(-35px)'
  const scale=.81+.2*clamp(1-guide.distance/35)+(guide.demo?.055*Math.sin(g.time*6):0)
  marker.style.transform='translate('+(sx-29)+'px,'+(sy-29)+'px) scale('+scale+')'
  const mm=Math.max(0,Math.ceil(guide.distance-goal.r))
  if (lastDist!==mm) {
    lastDist=mm
    distance.textContent=mm?mm+' mm':''
  }
  const show=guide.demo || guide.assisting
  if (hand.hidden===show) hand.hidden=!show
  if (hand.hidden) return
  hand.classList.toggle('tap',g.near)
  const left=g.near?touch.swap:!touch.swap
  const held=touch.active>=0 && !g.near
  const ax=touch.x,ay=touch.y
  const transform=held?'translate('+(ax-21)+'px,'+(ay-6)+'px)':
    'translate('+(left?'calc(var(--l) + 31px)':'calc(100vw - var(--r) - 73px)')+',calc(100vh - var(--b) - 58px))'
  if (hand.style.transform!==transform) hand.style.transform=transform
  const point=guide.path[Math.min(2,guide.path.length-1)]??p
  dir.copy(point).add(hero.p,-1)
  const a=dir.dot(touch.data.right),b=dir.dot(touch.data.up)
  const k=43/(Math.hypot(a,b)||1)
  hand.style.setProperty('--x',a*k+'px')
  hand.style.setProperty('--y',-b*k+'px')
  hand.style.opacity=guide.assisting?'.68':'1'
}
