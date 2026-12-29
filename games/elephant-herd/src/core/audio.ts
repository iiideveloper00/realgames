import type { Game } from '../game/game'
import { depthAt, grassAt } from '../world/land'

const chords=[[0,4,7,14],[5,9,12,16],[-3,0,4,7],[-5,0,2,7],[-2,2,5,9],[0,5,7,12]]
const hz=(n:number)=>196*2**(n/12)
export class Sound {
  private c?:AudioContext
  private noise!:AudioBuffer
  private music!:GainNode
  private effects!:GainNode
  private muted=false
  private next=0;private note=0;private birds=0;private wind=0;private ping=0
  private last=new Map<string,number>()
  constructor(private g:Game){g.sound=(k,v)=>this.play(k,v)}
  start(){
    if(this.muted)return
    if(!this.c){
      if(!window.AudioContext)return
      const c=this.c=new AudioContext()
      this.effects=c.createGain();this.music=c.createGain()
      const limiter=c.createDynamicsCompressor()
      limiter.threshold.value=-16;limiter.ratio.value=5
      this.effects.connect(limiter);this.music.connect(limiter);limiter.connect(c.destination)
      this.noise=c.createBuffer(1,c.sampleRate*2,c.sampleRate)
      const a=this.noise.getChannelData(0)
      for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1
      this.sync(false)
    }
    if(this.c.state==='suspended')void this.c.resume().catch(()=>{})
  }
  sync(stop:boolean){
    this.muted=stop
    const c=this.c;if(!c)return
    const s=this.g.save.settings
    this.effects.gain.setTargetAtTime(s.sound,c.currentTime,.03)
    this.music.gain.setTargetAtTime(s.music,c.currentTime,.03)
    if(stop)void c.suspend().catch(()=>{})
    else void c.resume().catch(()=>{})
  }
  private env(t:number,len:number,v:number,attack:number,music=false,hold=0){
    const c=this.c!,a=c.createGain()
    a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(v,t+attack)
    if(hold)a.gain.linearRampToValueAtTime(v*.7,t+Math.max(attack+.01,len*hold))
    a.gain.exponentialRampToValueAtTime(.0001,t+len)
    a.connect(music?this.music:this.effects)
    return a
  }
  private air(f:number,end:number,len:number,v:number,q=.75,delay=0){
    const c=this.c!,t=c.currentTime+delay,n=c.createBufferSource(),b=c.createBiquadFilter()
    n.buffer=this.noise;n.loop=true;b.type='bandpass';b.Q.value=q
    b.frequency.setValueAtTime(f,t);b.frequency.exponentialRampToValueAtTime(end,t+len)
    n.connect(b).connect(this.env(t,len,v,Math.min(.09,len*.18),false,len>1?.55:0))
    n.start(t,Math.random());n.stop(t+len)
  }
  private tone(f:number,end:number,len:number,v:number,attack=.009,delay=0,music=false,kind:OscillatorType='sine'){
    const c=this.c!,t=c.currentTime+delay,n=c.createOscillator()
    n.type=kind;n.frequency.setValueAtTime(f,t);n.frequency.exponentialRampToValueAtTime(end,t+len)
    n.connect(this.env(t,len,v,attack,music));n.start(t);n.stop(t+len)
  }
  private voice(f:number,len:number,v:number,roar=false){
    const c=this.c!,t=c.currentTime,n=c.createOscillator()
    // Breath pressure affects all harmonics together. Suppress the sub-bass fundamental.
    const re=new Float32Array(17),im=new Float32Array(17)
    for(let h=1;h<17;h++)im[h]=.06+Math.exp(-(((h*f-148)/65)**2))+.42*Math.exp(-(((h*f-258)/51)**2))
    n.setPeriodicWave(c.createPeriodicWave(re,im))
    const breath=c.createGain()
    for(let j=0;j<=40;j++){
      const x=j/40
      n.frequency.linearRampToValueAtTime(f*(.92+.15*Math.sin(4*x)+.04*Math.random()),t+x*len)
      breath.gain.linearRampToValueAtTime(.55+Math.random()*.39+.12*Math.sin(j*2.4),t+x*len)
    }
    n.connect(breath).connect(this.env(t,len,v,len*.27));n.start(t);n.stop(t+len)
    this.air(roar?630:235,90,len,v*(roar?1.2:.48))
  }
  /** 象鳴：粗糙的泛音＋氣流，先衝高、撐住、再裂開往下掉 */
  private bugle(v:number,len=1.15){
    const c=this.c!,t=c.currentTime,f=330+Math.random()*70,sum=c.createGain(),rough=c.createGain()
    const out=this.env(t,len,v,.07,false,.72),body=c.createBiquadFilter(),edge=c.createBiquadFilter()
    body.type='bandpass';body.frequency.setValueAtTime(700,t);body.frequency.linearRampToValueAtTime(1500,t+len*.3);body.frequency.linearRampToValueAtTime(620,t+len);body.Q.value=.8
    edge.type='peaking';edge.frequency.value=2500;edge.gain.value=9;edge.Q.value=1.1
    for(const d of [1,1.013,.503]){
      const n=c.createOscillator();n.type='sawtooth';n.frequency.setValueAtTime(f*.72*d,t)
      n.frequency.exponentialRampToValueAtTime(f*1.55*d,t+len*.2)
      for(let j=1;j<=12;j++)n.frequency.linearRampToValueAtTime(f*d*(1.55-.1*j/12+.05*Math.random()),t+len*(.2+.5*j/12))
      n.frequency.exponentialRampToValueAtTime(f*.62*d,t+len);n.connect(sum);n.start(t);n.stop(t+len)
    }
    const am=c.createOscillator(),depth=c.createGain();am.type='triangle';am.frequency.setValueAtTime(58,t);am.frequency.linearRampToValueAtTime(94,t+len)
    rough.gain.value=.55;depth.gain.value=.42;am.connect(depth).connect(rough.gain);am.start(t);am.stop(t+len)
    sum.gain.value=.5;sum.connect(rough).connect(body).connect(edge).connect(out)
    this.air(1500,700,len*.9,v*.35,1.2)
  }
  play(k:string,v=1){
    const c=this.c;if(!c||this.muted||v<.015)return
    const t=c.currentTime
    if(t-(this.last.get(k)??-10)<(k==='foot'?.085:.12))return
    this.last.set(k,t)
    switch(k){
      case 'rumble':case 'call':this.voice(20+Math.random()*9,2.9,.41*v)
        if(k==='call')this.tone(91,72,3,.17,.54);break
      case 'roar':case 'lion':this.voice(k==='lion'?34:29,2.1,.54*v,true);this.air(840,120,1.7,.38);break
      case 'trumpet':this.bugle(.36+.1*Math.min(1,v),1+Math.random()*.4);break
      case 'sneeze':this.air(440,2100,.32,.34);this.air(3100,320,.48,.52,.8,.2);this.tone(520,190,.42,.15,.018,.2);break
      case 'foot':this.tone(124-40*v,48,.34,v*.36);this.air(380,82,.23,.3*v);this.air(1500,420,.13,.22*v,.6);break
      case 'suck':this.air(300,1800,1.18,.5,2.4);this.tone(270,710,.55,.07,.16,.52);break
      case 'spray':this.air(3100,810,1.6,.24);this.air(690,260,1.3,.2,1,.2);break
      case 'mud':case 'splash':case 'water':this.air(890,180,.62,.6*v);this.air(3400,1500,.32,.3*v);break
      case 'sand':this.air(5100,760,.91,.42);break
      case 'snap':this.air(2500,190,.19,1.1);this.tone(400,90,.15,.3);break
      case 'fall':this.play('snap');this.air(530,56,2,.73,1,.36);this.tone(115,38,1.5,.35,.04,1.05);break
      case 'thunder':this.air(124,46,5,1.1);this.air(220,60,3,.65,1.3,.46);break
      case 'ok':case 'win':
        for(let i=0;i<(k==='win'?4:2);i++)this.tone(hz([7,14,16,19][i]),hz([7,14,16,19][i]),.72,.1,.008,i*.13)
    }
  }
  update(){
    const c=this.c,g=this.g;if(!c||this.muted)return
    const t=c.currentTime,finale=g.level===6&&g.mode==='scene'
    if(t>this.wind){
      this.wind=t+.56
      if(g.mood.rain)this.air(3400,1850,2.2,.16*g.mood.rain)
      if(depthAt(g.p.x,g.p.z,g.wells)>.05)this.air(640,420,1.7,.09)
      if(g.p.speed>.2&&grassAt(g.p.x,g.p.z)>.18)this.air(2700,1050,.76,.055)
    }
    if(t>this.birds){
      this.birds=t+3+Math.random()*5
      for(let j=0;j<4;j++)this.tone(4300,4200,.14,.013,.035,j*.14)
      if(g.level!==3){this.tone(1650,2360,.25,.039,.06);this.tone(2380,1480,.34,.027,.04,.21)}
    }
    if(t>this.ping&&g.mode==='play'&&!g.near&&g.distance<6){
      this.ping=t+.42+g.distance*.23;this.tone(790,785,.28,.023)
    }
    if(t<this.next)return
    this.next=t+(finale?.58:1.7+Math.random()*.55)
    const a=chords[(g.level-1+Math.floor(this.note/4))%6]
    if(this.note%4===0||finale&&this.note%2===0){
      for(const n of a)this.tone(hz(n-12),hz(n-12)*1.005,finale?3.3:9,.061,1.35,0,true,'triangle')
    }
    const f=hz(a[(this.note*3+g.level)%4]+(finale?12:0))
    this.tone(f,f,1.4,.12,.006,0,true);this.tone(f*3.96,f*3.96,.21,.031,.004,0,true)
    this.note++
  }
}
