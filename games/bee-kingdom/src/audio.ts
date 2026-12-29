import type { EventType, GameState } from './game/contract'

declare const __BEE_MUSIC__: string[]
type Track = { name:string; source:AudioBufferSourceNode; gain:GainNode }
const slow = (p:AudioParam,v:number,t:number,r=.055) => p.setTargetAtTime(v,t,r)
const clamp = (v:number) => Math.max(0,Math.min(1,v))
const mallets=[0,4,7,9,12]

// 長音只在第一次手勢時建一次，改變翼頻時保留相位，避免每格重啟的爆音。
class Voice {
  private gain: GainNode
  private pitch?: AudioParam
  private filter: BiquadFilterNode
  constructor(c:AudioContext,bus:GainNode,cut:number,pan=0,noise?:AudioBuffer) {
    this.gain=c.createGain()
    this.gain.gain.value=0
    this.filter=c.createBiquadFilter()
    this.filter.type='lowpass'
    this.filter.frequency.value=cut
    this.filter.Q.value=noise?-.5:2.2
    const stereo=c.createStereoPanner()
    stereo.pan.value=pan
    this.filter.connect(stereo).connect(this.gain).connect(bus)
    if (noise) {
      const n=c.createBufferSource()
      n.buffer=noise
      n.loop=true
      n.connect(this.filter)
      n.start(0,Math.random()*noise.duration)
    } else {
      const osc=c.createOscillator()
      osc.type='sawtooth'
      this.pitch=osc.frequency
      osc.connect(this.filter)
      osc.start()
    }
  }
  play(t:number, hz:number, amp:number, cutoff=0, fade=.065) {
    if (this.pitch) slow(this.pitch,hz,t,.035)
    if (cutoff) slow(this.filter.frequency,cutoff,t)
    slow(this.gain.gain,amp,t,fade)
  }
}

export class BeeAudio {
  private ctx?: AudioContext
  private effects!: GainNode
  private songs!: GainNode
  private ambience!: GainNode
  private buzz!: Voice
  private left!: Voice
  private right!: Voice
  private bass!: Voice
  private threat!: Voice
  private wind!: Voice
  private rain!: Voice
  private hum!: Voice
  private noise!: AudioBuffer
  private music=.65
  private sfx=.85
  private paused=false
  private voices=0
  private lastSpeed=0
  private vx=0
  private vz=0
  private bird=4
  private ping=0
  private build=0
  private last=new Map<EventType,number>()
  private buffer=new Map<string,Promise<AudioBuffer|null>>()
  private track?:Track
  private tail?:Track
  private wanted=''
  private request=0
  private wave!:PeriodicWave

  unlock() {
    if (this.paused) return
    if (!this.ctx) {
      try {
        const c=new AudioContext({latencyHint:'interactive'})
        const limiter=c.createDynamicsCompressor()
        limiter.threshold.value=-16
        limiter.ratio.value=5
        limiter.attack.value=.004
        limiter.release.value=.19
        limiter.connect(c.destination)
        this.effects=c.createGain()
        this.songs=c.createGain()
        this.effects.connect(limiter)
        this.songs.connect(limiter)
        this.noise=c.createBuffer(1,c.sampleRate*2,c.sampleRate)
        const data=this.noise.getChannelData(0)
        for (let i=0;i<data.length;i++) data[i]=Math.random()*2-1
        this.wave=c.createPeriodicWave(new Float32Array(5),new Float32Array([0,1,.18,.06,.16]))
        // 長音在配樂進場時退後，按鍵、拍點與到達提示維持原音量。
        const bus=this.ambience=c.createGain()
        bus.connect(this.effects)
        this.buzz=new Voice(c,bus,820)
        this.left=new Voice(c,bus,620,-.62)
        this.right=new Voice(c,bus,680,.62)
        this.bass=new Voice(c,bus,430)
        this.threat=new Voice(c,bus,540)
        this.wind=new Voice(c,bus,500,-.15,this.noise)
        this.rain=new Voice(c,bus,3900,.18,this.noise)
        this.hum=new Voice(c,bus,360)
        this.ctx=c
        this.volume(this.music,this.sfx)
      } catch { return }
    }
    if (this.ctx.state!=='running') void this.ctx.resume().catch(()=>{})
  }
  volume(m:number,s:number) {
    this.music=m
    this.sfx=s
    const c=this.ctx
    if (!c) return
    slow(this.songs.gain,m*.36,c.currentTime)
    slow(this.effects.gain,s,c.currentTime)
  }
  pause(on:boolean) {
    if (this.paused===on) return
    this.paused=on
    const c=this.ctx
    if (c) void (on?c.suspend():c.resume()).catch(()=>{})
  }
  private async musicFor(name:string) {
    const c=this.ctx
    if (!c) return
    this.wanted=name
    const request=++this.request
    if (this.track?.name===name) return
    let b:AudioBuffer|null=null
    if (__BEE_MUSIC__.includes(name)) {
      let pending=this.buffer.get(name)
      if (!pending) {
        pending=fetch('./audio/'+name+'.mp3').then(async r=>r.ok?c.decodeAudioData(await r.arrayBuffer()):null).catch(()=>null)
        this.buffer.set(name,pending)
      }
      b=await pending
      if (request!==this.request) return
    }
    const t=c.currentTime
    slow(this.ambience.gain,b ? .68 : 1,t,.48)
    if (this.tail) {
      this.tail.source.stop()
      this.tail.gain.disconnect()
    }
    this.tail=this.track
    if (this.track) {
      const old=this.track
      const level=old.gain.gain.value
      old.gain.gain.cancelScheduledValues(t)
      old.gain.gain.setValueAtTime(level,t)
      old.gain.gain.linearRampToValueAtTime(0,t+1.7)
      old.source.stop(t+1.75)
      old.source.onended=()=>{ if (this.tail===old) this.tail=undefined }
      this.track=undefined
    }
    if (!b) return
    const source=c.createBufferSource(), gain=c.createGain()
    source.buffer=b
    source.loop=true
    gain.gain.setValueAtTime(0,t).linearRampToValueAtTime(1,t+1.7)
    source.connect(gain).connect(this.songs)
    source.start()
    this.track={name,source,gain}
  }
  // 八個持續聲部、兩個配樂淡接位置，剩下六個給短音（含尚未響的音）。
  private note(hz:number,end:number,amp:number,dur:number,delay=0,kind:'wood'|'sine'|'noise'='wood',pan=0) {
    const c=this.ctx
    if (!c || !this.sfx || this.voices>=6 || this.paused) return
    const t=c.currentTime+delay, g=c.createGain(), stereo=c.createStereoPanner()
    let src:AudioScheduledSourceNode
    if (kind==='noise') {
      const n=c.createBufferSource(), f=c.createBiquadFilter()
      n.buffer=this.noise
      f.type='lowpass'
      f.frequency.setValueAtTime(hz,t).exponentialRampToValueAtTime(end,t+dur)
      n.connect(f).connect(g)
      src=n
    } else {
      const osc=c.createOscillator()
      if (kind==='wood') osc.setPeriodicWave(this.wave)
      osc.frequency.setValueAtTime(hz,t).exponentialRampToValueAtTime(end,t+dur*.74)
      osc.connect(g)
      src=osc
    }
    stereo.pan.value=pan
    g.connect(stereo).connect(this.effects)
    g.gain.setValueAtTime(0,t).linearRampToValueAtTime(amp,t+Math.min(.012,dur*.1))
      .exponentialRampToValueAtTime(.0001,t+dur)
    this.voices++
    src.onended=()=>{ this.voices--; stereo.disconnect() }
    src.start(t)
    src.stop(t+dur+.01)
  }
  touch() { this.note(365,270,.085,.09) }
  cue(e:EventType,k=1) {
    const c=this.ctx
    if (!c || (e!=='star' && c.currentTime-(this.last.get(e)??-2)<(e==='drop'?.14:.052))) return
    this.last.set(e,c.currentTime)
    switch (e) {
      case 'collect': case 'pollen': this.note(500,1060,.105,.24); break
      case 'full': case 'arrive': this.note(660,660,.13,.34); this.note(990,990,.11,.46,.1); break
      case 'unload': case 'cellfill': this.note(225,490,.19,.21); this.note(420,270,.12,.17,.12); break
      case 'cap': this.note(1200,230,.34,.11,0,'noise'); this.note(340,170,.18,.16); break
      case 'build': {
        const f=440*2**(mallets[this.build++%5]/12)
        this.note(f*1.01,f,.14,.25)
        break
      }
      case 'beat': case 'ballbeat': this.note(345,190,.24,.19); break
      case 'perfect': this.note(1047,1050,.14,.34); this.note(1568,1572,.085,.45,.065); break
      case 'greet': case 'join': case 'recruit': this.note(450,690,.1,.18); this.note(710,890,.08,.21,.09); break
      case 'hatch': this.note(1300,420,.18,.13,0,'noise'); this.note(470,940,.14,.41,.08); break
      case 'star': this.note(740*1.2**clamp(k/3),1140+90*k,.14,.52,.22+.28*Math.max(0,k-1)); break
      case 'drop': case 'splash': this.note(390,1170,.075,.14,0,'sine',Math.random()*1.6-.8); break
      case 'thunder': this.note(800,155,.72,1.85,0,'noise'); this.note(154,63,.22,1.3,.12); break
      case 'miss': case 'bump': case 'land': case 'enter': this.note(265,91,.16,.25); break
      case 'takeoff': case 'exit': case 'fanstart': this.note(950,400,.14,.36,0,'noise'); break
      case 'cool': case 'step': case 'win': this.note(523,784,.12,.32); break
    }
  }
  quiet() {
    if (!this.ctx) return
    const t=this.ctx.currentTime
    for (const v of [this.buzz,this.left,this.right,this.bass,this.threat,this.wind,this.rain,this.hum]) v.play(t,180,0)
    void this.musicFor('')
  }
  update(s:GameState,dt:number,visit=false) {
    const c=this.ctx
    if (!c) return
    const b=s.bee, v=b.v, t=c.currentTime, hive=s.place==='hive'
    const speed=Math.hypot(v.x,v.z), rush=clamp(speed/225)
    const accel=clamp((speed-this.lastSpeed)/Math.max(.01,dt)/470)
    const turn=clamp(Math.abs(v.x*this.vz-v.z*this.vx)/Math.max(1,speed*this.lastSpeed*dt*3))
    this.vx=v.x; this.vz=v.z; this.lastSpeed=speed
    const dance=b.mode==='dance' || b.waggle>.1, collect=b.mode==='collect'
    const freq=dance?250:collect?365:221+rush*32+accel*14+turn*19+Math.sin(t*19)*2
    const amp=dance?.04+.095*(.5+.5*Math.sin(t*42)):collect?.094:.126*b.wing
    this.buzz.play(t,freq,visit?0:amp,collect?1450:790+280*rush,dance?.012:.054)
    let nearby=0
    const group=s.crowd
    for (let i=0;i<group.n;i+=3) {
      const j=i*3, x=group.pos[j]-b.p.x, y=group.pos[j+1]-b.p.y, z=group.pos[j+2]-b.p.z
      nearby+=(.18+.82*group.wing[i])/(1+(x*x+y*y+z*z)/500)
    }
    const mass=s.swarm.on?s.swarm.pour*(1-.55*s.swarm.gather):0
    const thickness=visit?0:Math.min(.085,.025*Math.sqrt(nearby)+.05*mass)
    this.left.play(t,207+7*Math.sin(t*4)-mass*47,thickness)
    this.right.play(t,216+4*Math.sin(t*5)-mass*39,thickness*.94)
    this.bass.play(t,122+Math.sin(t*1.5)*3,.129*mass)
    const h=s.hornet
    this.threat.play(t,90+Math.sin(t*9)*3+(h.mode==='chase'?9:0),h.on && !visit?.24/(1+h.p.distanceTo(b.p)/39):0)
    this.hum.play(t,139+Math.sin(t*2),hive?.067:0)
    const fan=s.airflow.on?s.airflow.k:0
    this.wind.play(t,0,hive?.14*fan:.045+.06*rush+.05*s.weather.wind,470+820*rush+1520*fan)
    this.rain.play(t,0,hive?0:s.weather.rain*.135)
    if (!hive && !s.weather.rain && (this.bird-=dt)<=0) {
      const f=1550+Math.random()*760, pan=Math.random()*1.8-.9
      this.note(f,f*1.41,.026,.22,0,'sine',pan)
      this.note(f*1.36,f*.95,.019,.19,.136,'sine',pan)
      this.bird=6+Math.random()*15
    }
    const goal=s.target
    if (goal && s.phase==='play' && !s.action && !s.dance.on && (this.ping-=dt)<=0) {
      const near=clamp(1-goal.dist/(hive?10:105))
      if (near>0) this.note(770,810,.028*near,.18,0,'sine')
      this.ping=1.35-near
    }
    for (let i=0;i<s.events.length;i++) this.cue(s.events[i].type,s.events[i].k)
    const name=!this.music?'':hive?'hive':s.weather.storm>.45?'storm':s.swarm.on?'flight':'meadow'
    if (this.wanted!==name) void this.musicFor(name)
  }
}
