import type { Game } from './game'
import type { Input } from '../core/input'
import { App } from '@capacitor/app'
import { Capacitor } from '@capacitor/core'

export const framed=window.top!==window
export function portalHome(){if(framed)parent.postMessage({type:'portal-home'},location.origin)}
export async function fullscreen(){
  if(window.top!==window)return
  try{if(!document.fullscreenElement)await document.documentElement.requestFullscreen?.()}catch{}
  try{await (screen.orientation as ScreenOrientation & {lock(s:string):Promise<void>}).lock('landscape')}catch{}
}
export class Bridge {
  portal=false;hidden=document.hidden;native=false
  get blocked(){return this.portal||this.hidden||this.native}
  constructor(private g:Game,private input:Input,private sync:()=>void,back:()=>void){
    addEventListener('message',e=>{
      if(!framed||e.origin!==location.origin||e.source!==parent||e.data?.type!=='portal-pause'||typeof e.data.paused!=='boolean')return
      this.portal=e.data.paused;this.change()
    })
    document.addEventListener('visibilitychange',()=>{this.hidden=document.hidden;this.change()})
    addEventListener('pagehide',()=>{this.hidden=true;this.change()})
    addEventListener('pageshow',()=>{this.hidden=document.hidden;this.change()})
    if(Capacitor.isNativePlatform()){
      void App.addListener('appStateChange',e=>{this.native=!e.isActive;this.change()})
      void App.addListener('backButton',()=>{
        if(this.blocked)return
        if(g.mode==='home'&&!g.pause)void App.minimizeApp()
        else back()
      })
    }
  }
  private change(){
    this.input.reset()
    if(this.blocked)this.g.checkpoint()
    this.sync()
  }
}
