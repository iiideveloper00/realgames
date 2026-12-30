import type {Game} from '../game/game'
declare const __MUSIC__:string[]
const names=['wind','birds','peep','step','dig','bite','kit','sky','snake','hiss','soil','heart','eagle','wing','win']
export class Sound{
  ctx?:AudioContext
  clips=new Map<string,AudioBuffer>()
  loops=new Map<string,GainNode>()
  running=false
  enabled=true
  last=0
  start(){
    if(!window.AudioContext)return
    if(!this.ctx){
      const c=this.ctx=new AudioContext()
      for(const name of names)void this.decode(c,name)
    }
    if(this.enabled)this.resume(true)
  }
  requested=false
  music(){
    if(!this.ctx||this.requested)return
    this.requested=true
    // 空缺的配樂不送出請求；檔案放進 public/audio 再建置就會接上。
    for(const name of __MUSIC__)void this.decode(this.ctx,name)
  }
  async decode(c:AudioContext,name:string){
    for(let i=0;i<2;i++)try{
      const r=await fetch('audio/'+name+'.mp3')
      if(!r.ok)continue
      const b=await c.decodeAudioData(await r.arrayBuffer());this.clips.set(name,b)
      if(name==='birds'||name==='wind'||name==='heart'||name==='home'||name==='watch'||name==='cobra'){
        const out=c.createGain(),s=c.createBufferSource()
        s.buffer=b;s.loop=true;out.gain.value=0;s.connect(out).connect(c.destination);s.start()
        this.loops.set(name,out)
      }
      return
    }catch{}
  }
  resume(on:boolean){
    const c=this.ctx;if(!c)return
    this.running=on&&this.enabled
    if(this.running)void c.resume().catch(()=>{})
    else void c.suspend().catch(()=>{})
  }
  play(name:string){
    const c=this.ctx,b=this.clips.get(name)
    if(!b||!c||!this.running)return
    const s=c.createBufferSource(),v=c.createGain()
    s.buffer=b;v.gain.value=name==='step'?.18:name==='peep'?.27:.51
    s.playbackRate.value=.96+Math.random()*.08;s.connect(v).connect(c.destination);s.start()
  }
  update(g:Game){
    if(!this.ctx||g.clock<this.last+.16)return
    this.last=g.clock
    const t=this.ctx.currentTime
    const watch=g.mode==='play'&&!g.den&&(g.level===2&&g.kind!=='kits'||g.level===4&&(g.watch||g.kind==='stand'))
    const cobra=g.mode==='play'&&!g.den&&g.level===5
    const duck=g.alarm?.45:1 // 警報時配樂壓低，心跳和叫聲才聽得清楚
    this.loops.get('home')?.gain.setTargetAtTime(g.den?.128:watch||cobra?0:.32*duck,t,.43)
    this.loops.get('watch')?.gain.setTargetAtTime(watch?.34*duck:0,t,.43)
    this.loops.get('cobra')?.gain.setTargetAtTime(cobra?.36*duck:0,t,.43)
    this.loops.get('wind')?.gain.setTargetAtTime(g.den?.022:.15+.24*g.rise,t,.22)
    this.loops.get('birds')?.gain.setTargetAtTime(g.den||g.alarm||g.level===4&&(g.watch||g.kind==='stand'||g.round===3)||g.level===2&&g.step>=7?.0:.175,t,.21)
    this.loops.get('heart')?.gain.setTargetAtTime(g.alarm?.48:g.watch?.14:0,t,.2)
  }
}
