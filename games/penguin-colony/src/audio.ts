import type { Ev,Frame } from './contract'
import type { Save } from './sim/save'

// 只在解鎖聲音後載入。
const music=['home','storm','aurora','sea','summer']
export class Sound {
  ctx?:AudioContext
  private clips=new Map<string,AudioBuffer>()
  private pending=new Set<string>()
  private loops=new Map<string,GainNode>()
  private last:Record<string,number>={}
  private volumes:Record<string,number>={}
  private step=0
  private muted=false
  /** 配樂邊播邊讀：整首解開要吃好幾 MB，手機上還會讓畫面頓一下 */
  private songs=new Map<string,{el:HTMLAudioElement,gain:GainNode,v:number,off:number}>()
  constructor(private save:Save){}
  unlock(){
    if(!window.AudioContext)return
    this.ctx??=new AudioContext()
    if(!this.muted)void this.ctx.resume().catch(()=>{})
    if(!this.pending.size)for(const n of ['tap','step0','step1','step2','wind','murmur'])this.load(n)
  }
  freeze(v:boolean){
    this.muted=v
    if(v)for(const q of this.songs.values())q.el.pause()
    if(this.ctx)void (v?this.ctx.suspend():this.ctx.resume()).catch(()=>{})
  }
  private load(name:string){
    const c=this.ctx
    if(!c||this.pending.has(name)||this.clips.has(name))return
    this.pending.add(name)
    fetch('./audio/'+name+'.mp3').then(r=>{
      if(!r.ok)throw Error()
      return r.arrayBuffer()
    }).then(buf=>c.decodeAudioData(buf)).then(data=>this.clips.set(name,data)).catch(()=>{})
  }
  prepare(l:number){
    if(!this.ctx)return
    const names=['heart','win','hero','mate','other','chick']
    if(l===5||l===6)names.push('under','down','up','bubble','eat')
    if(l===3||l===4)names.push('crack','whistle')
    if(l===1||l===6||l===5)names.push('slide','ice')
    for(const n of names)this.load(n)
  }
  private source(name:string,volume:number,loop=false){
    const c=this.ctx,clip=this.clips.get(name)
    if(!c||!clip){this.load(name);return}
    const node=c.createBufferSource(),gain=c.createGain()
    node.buffer=clip;node.loop=loop;gain.gain.value=volume
    node.connect(gain);gain.connect(c.destination);node.start()
    if(loop)this.loops.set(name,gain)
  }
  play(name:string,volume=.44,delay=.08){
    const c=this.ctx
    if(!c||this.muted||!this.save.sound||c.currentTime<(this.last[name]??-1)+delay)return
    this.last[name]=c.currentTime
    this.source(name,volume)
  }
  private loop(name:string,v:number){
    if(!this.ctx)return
    if(!this.save.sound)v=0
    const node=this.loops.get(name)
    if(!node){if(v>0)this.source(name,v,true);return}
    if(this.volumes[name]!==v){this.volumes[name]=v;node.gain.setTargetAtTime(v,this.ctx.currentTime,.13)}
  }
  private song(name:string,v:number){
    const c=this.ctx!
    let q=this.songs.get(name)
    if(!q){
      if(v<=0)return
      const el=new Audio('./audio/'+name+'.mp3'),gain=c.createGain()
      el.loop=true;gain.gain.value=0
      c.createMediaElementSource(el).connect(gain);gain.connect(c.destination)
      this.songs.set(name,q={el,gain,v:0,off:0})
    }
    // 接回開頭前先輕輕收掉，接點才不會有一聲「喀」
    if(q.el.duration-q.el.currentTime<.7)v=0
    else if(v>0&&q.el.paused)void q.el.play().catch(()=>{})
    if(q.v!==v){q.v=v;q.off=c.currentTime;q.gain.gain.setTargetAtTime(v,c.currentTime,v?.3:.18)}
    else if(!v&&!q.el.paused&&c.currentTime-q.off>1.2)q.el.pause()
  }
  draw(f:Frame,events:readonly Ev[],home=false){
    if(!this.ctx||this.muted)return
    const under=f.under
    this.loop('under',under?.34:0);this.loop('wind',under?0:.12+.31*f.wind)
    this.loop('whistle',under?0:Math.max(0,f.wind-.43)*.46)
    this.loop('slide',!under&&f.birds.data[4]>1.15?.29:0)
    this.loop('murmur',f.place==='colony'?.14:0)
    const mood=f.moodK>.5?f.mood2:f.mood
    const track=(home?'home':under||mood==='spring'?'sea':mood==='summer'||mood==='storm'||mood==='aurora'?mood:'home')
    for(const n of music)this.song('m_'+n,n===track&&this.save.music?.23:0)
    for(const e of events){
      switch(e.t){
        case 'step':if(e.hero)this.play('step'+(this.step++%3),.29);break
        case 'call':this.play(e.who,e.who==='other'?.11:.55,.45);break
        case 'splash':this.play(e.up?'up':'down',.48,.18);break
        case 'bubbles':this.play('bubble',.18,.57);break
        case 'bump':this.play('down');break
        case 'crack':this.play('crack');break
        case 'win':case 'heart':case 'eat':this.play(e.t);break
        case 'ripple':this.play('heart');break
        case 'gust':this.play('wind',.24);break
        case 'good':case 'ui':this.play('tap',.25);break
        case 'puff':this.play('ice',.16);break
      }
    }
  }
}
