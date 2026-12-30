import type { LevelId, Tier } from '../game/contract'
import { el, levelIcon, svg, visible, type Glyph } from './icons'

const key='bee-kingdom-settings'
const tiers=['low','mid','high'] as const
export const isTier=(v:unknown):v is Tier['name'] => v==='low'||v==='mid'||v==='high'
export const settings={ swap:false, assist:true, music:.65, sfx:.85, tier:'high' as Tier['name'] }
type Setting=keyof typeof settings
try {
  const d=JSON.parse(localStorage.getItem(key) || '{}')
  if (isTier(d.tier)) settings.tier=d.tier
  for (const k of ['swap','assist'] as const) if (typeof d[k]==='boolean') settings[k]=d[k]
  for (const k of ['music','sfx'] as const) if (Number.isFinite(d[k])) settings[k]=Math.min(1,Math.max(0,d[k]))
} catch { /* 網頁檢視器可能不提供儲存空間。 */ }
const btn=(cmd:string, name:string, icon:Glyph, label='', cls='') =>
  `<button data-cmd="${cmd}" aria-label="${name}" class="${cls}">${svg(icon)}${label}</button>`
const portal=parent===window?'':btn('portal','主頁','portal','主頁')
const next=(level:LevelId)=>svg(levelIcon[level])
export class Panels {
  private home=el('home')
  private menu=el('menu')
  private hud=el('hud')
  private task=''
  private pending:'home'|'restart'='home'
  constructor() {
    el('shortcuts').innerHTML=btn('daily','今天的花','daily')+btn('visit','我的蜂巢','hive')
    el('utilities').innerHTML=portal+btn('settings','設定','gear')
  }
  get screen() { return this.task }
  private show(task:string,html='') {
    this.task=task
    this.menu.className=task
    this.menu.innerHTML=html
    visible(this.menu,!!html)
    visible(this.home,task==='home' || task==='settings' || task==='loading')
    visible(this.hud,task==='game')
    document.body.classList.toggle('loading',task==='loading')
  }
  title(level:LevelId) {
    el('play').querySelector('i')!.innerHTML=next(level)
    this.show('home')
  }
  loading() { this.show('loading') }
  visit() { this.show('visit',btn('home','首頁','back','','corner left')) }
  play() { this.show('game') }
  pause() {
    this.show('paused',`<div class="corner left row">${btn('askHome','回首頁','home','回首頁')}${btn('askRestart','重來','retry','重來')}${portal}</div>
      <div class="pause-options row">${btn('swap','換手','swap')+btn('music','音樂','music')+btn('sfx','音效','sfx')+btn('assist','幫忙','hand')+btn('help','重看示範','help')}</div>
      ${btn('resume','繼續','resume','繼續','gold continue')}`)
    this.sync()
  }
  confirm(cmd:'home'|'restart') {
    this.pending=cmd
    this.show('confirm',svg(cmd==='home'?'home':'retry')+btn('cancel','否','no')+btn('yes','是','yes','','gold'))
  }
  get confirmed() { return this.pending }
  settings() {
    const labels=['低','中','高']
    const q=tiers.map((t,i)=>`<button data-cmd="${t}">${labels[i]}</button>`).join('')
    this.show('settings',`${btn('home','返回','back','','corner left')}
      <div class="options"><div class="row">${btn('swap','換手','swap','換手')+btn('assist','幫忙','hand','幫忙')}</div>
      <div class="row">${btn('music','音樂','music','音樂')+btn('sfx','音效','sfx','音效')}</div>
      <div class="row">畫質${q}</div></div>`)
    this.sync()
  }
  private sync() {
    for (const b of this.menu.querySelectorAll('button[data-cmd]')) {
      const k=b.getAttribute('data-cmd')!
      if (isTier(k)) b.setAttribute('aria-pressed',String(k===settings.tier))
      else if (Object.hasOwn(settings,k)) b.setAttribute('aria-pressed',String(!!settings[k as Setting]))
    }
  }
  change(cmd:string, persist:boolean) {
    let k:Setting
    if (isTier(cmd)) { k='tier'; settings.tier=cmd }
    else if (cmd==='music'||cmd==='sfx') {
      k=cmd
      settings[k]=settings[k]?0:k==='music'?.65:.85
    } else if (cmd==='swap'||cmd==='assist') { k=cmd; settings[k]=!settings[k] }
    else return false
    if (persist) {
      try {
        // 只更新剛按下的選項，另一分頁改過的音量要留下來。
        const data=JSON.parse(localStorage.getItem(key)||'{}')
        data[k]=settings[k]
        localStorage.setItem(key,JSON.stringify(data))
      } catch { /* 空間不足仍能在本頁使用。 */ }
    }
    this.sync()
    return true
  }
  won(stars:number, growth:number, level:LevelId) {
    let row=''
    for (let i=0;i<3;i++) row+=`<i class="${i<stars?'earned':''}" style="animation-delay:${i*.28}s">${svg('star')}</i>`
    this.show('won',`<div class="score row">${row}<span>${svg('friend')}+${Math.max(0,growth)}</span></div>
      <button data-cmd="next" class="gold">下一關${next(level)}</button>
      <div class="row">${btn('restart','再一次','retry','再一次')+btn('home','首頁','home','首頁')}</div>`)
  }
}
