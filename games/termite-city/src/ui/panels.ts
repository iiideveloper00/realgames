import {el,Touch} from './input'
import {icon} from './icons'
import type {Save} from '../sim/save'

export async function fullscreen() {
  if (window.top!==window) return
  try {
    if (!document.fullscreenElement) await document.documentElement.requestFullscreen?.()
    const orientation=screen.orientation as ScreenOrientation & {lock?(mode:string):Promise<void>}
    await orientation?.lock?.('landscape')
  } catch { /* WebViews may already own orientation. */ }
}
type Actions={
  pause:(v:boolean)=>void,home:()=>void,restart:()=>void,help:()=>void,settings:()=>void
}
export function panels(save:Save,touch:Touch,actions:Actions) {
  for (const key of ['portal','back','restart','swap','volume','help','yes','no','assist']) {
    el(key).innerHTML=icon(key)
  }
  const confirm=el('confirm')
  el('portal').hidden=window.parent===window
  el('portal').onclick=()=>parent.postMessage({type:'portal-home'},location.origin)
  el('pause').onclick=()=>actions.pause(true)
  el('resume').onclick=()=>actions.pause(false)
  el('no').onclick=()=>confirm.hidden=true
  function ask(restart:boolean) {
    confirm.hidden=false
    confirm.querySelector('span')!.textContent=restart?'重來？':'回首頁？'
    el('yes').onclick=()=>{
      confirm.hidden=true
      if (restart) actions.restart()
      else actions.home()
    }
  }
  el('back').onclick=()=>ask(false)
  el('restart').onclick=()=>ask(true)
  el('help').onclick=actions.help
  function sync() {
    touch.swap=save.swap
    el('ui').classList.toggle('swap',save.swap)
    el('volume').innerHTML=icon(save.volume?'volume':'mute')
    el('assist').style.opacity=save.help?'1':'.48'
  }
  el('volume').onclick=()=>{
    save.volume=save.volume===0?.35:save.volume<.6?.65:save.volume<1?1:0
    sync()
    actions.settings()
  }
  for (const [key,button] of [['help','assist'],['swap','swap']] as const) {
    el(button).onclick=()=>{
      save[key]=!save[key]
      sync()
      actions.settings()
    }
  }
  sync()
}