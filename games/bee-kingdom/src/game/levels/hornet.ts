import { Quaternion, Vector3 } from 'three'
import type { Sim } from '../sim'
import { bearing, HOME } from '../field'
import { clamp,dt,mode } from '../state'
import { faceWall } from '../flight'
import { pulse } from '../dance'

// 下唇凸出的木瘤頂約 y=113、z=-44，外層半徑 4.43。
const rally=new Vector3(0,117.65,-44),up=new Vector3(0,1,0),v=new Vector3()
const turn=new Quaternion().setFromAxisAngle(up,Math.PI)
const guards=[new Vector3(-7,119,-40.5),new Vector3(0,128,-40.5),new Vector3(7,122,-40.5)]
// 每組沿洞口一段弧散開，預算樹皮的曲率和下緣隆起。
const sentries=Array.from({length:165},(_,i)=>{
  const j=i%55,sector=[Math.PI,Math.PI/2,0][Math.floor(i/55)]
  const a=sector+(sector===0?-.48:sector===Math.PI?.48:0)+((j*.618034)%1-.5)*2.08
  const r=4.5+8.8*(j/55)**1.16, x=Math.cos(a)*r, y=Math.sin(a)*(r+2.35)
  const angle=Math.asin(x/38),h=120+y
  const k=Math.min(1,Math.max(Math.abs(y)/18,Math.abs(x)/13))**2
  const bark=38+k*(-y/15+2.1*Math.sin(angle*11+h*.029)+1.38*Math.sin(angle*21-h*.071)+.86*Math.sin(angle*47+h*.04))
  const lip=Math.max(0,1-Math.abs(r-6)/3.5)
  return new Vector3(x,h,-bark*Math.cos(angle)-.64-lip*1.24-7.8*Math.max(0,-Math.sin(a))**5*lip)
})
export function guardPoint(i:number,p:Vector3) { return p.copy(sentries[i]) }

function hover(g:Sim,retreat=0) {
  const h=g.state.hornet, t=h.t
  // 第一次擊退後繞過洞口上方，從另一側俯衝。
  const u=g.index===4?clamp(t/2.8):0,side=Math.cos(Math.PI*u)
  h.p.set(side*(10+retreat*3.5)+.4*Math.sin(3*t),
    120+Math.sin(4*t)+5*Math.sin(Math.PI*u)+retreat*2,-45-1.7*retreat+.52*Math.cos(2*t))
  h.q.setFromAxisAngle(up,-bearing(-h.p.x,-39-h.p.z))
}
export function resumeGuard(g:Sim) {
  // 早期存檔的三個集合點在新活動範圍外，保留已叫醒的組數。
  const s=g.state
  s.bee.p.copy(HOME.hole)
  s.bee.p.z-=3
  g.goal('guard',guards[g.index],'team',3,'team',0)
  hover(g)
  g.rig.update(g,true)
}
export function hornet(g:Sim) {
  const s=g.state,h=s.hornet,b=s.bee
  h.t+=dt
  switch(g.stage) {
    case 'start':
      s.steps=['team','shake','hornet']
      s.crowd.n=165
      h.on=true
      b.p.copy(HOME.hole)
      b.p.z-=3
      hover(g)
      g.emit('hornet',0,h.p)
      g.goal('guard',guards[0],'team',3,'team',0)
      break
    case 'guard':
      hover(g)
      if(g.arrived) {
        faceWall(b.q,-b.p.x,b.p.y-120)
        b.q.premultiply(turn)
      }
      if(!g.act()) return
      g.emit('join',g.index)
      if(g.index<3 && ++g.index<3) g.goal('guard',guards[g.index],'team',3,'team',0)
      else {
        g.goal('wave',b.p,'shake',1,null,1)
        mode(b,'cling')
        b.wing=0
        g.beatStart=1.1
      }
      break
    case 'wave': {
      g.timer+=dt
      const flank=g.index===4,total=flank?5:4
      if(pulse(g,total,flank?2.35:2.7)) g.waveTime=s.time
      const age=s.time-g.waveTime
      const retreat=clamp((age-.36)/.48)*clamp((2.2-age)/1.36)
      b.waggle=clamp(1-age*2.5)
      hover(g,retreat)
      if(s.beat.count===total && age>=2.1) {
        s.beat.count=g.beatStart=g.hits=0
        mode(b,'rest')
        if(!flank) {
          g.index=4
          h.t=0
          g.emit('chase')
          g.goal('guard',guards[0],'team',1.1,'team',0)
          break
        }
        s.steps=['hornet','surround','shake']
        h.p.set(-18,126,-98)
        g.goal('bait',h.p,'hornet',10,null,0)
      }
      break
    }
    case 'bait':
      h.p.y=126+Math.sin(h.t*3)
      if(g.arrived) {
        mode(b,'fly')
        h.mode='chase'
        h.t=0
        g.emit('chase')
        g.goal('chase',rally,'surround',5,'surround',1)
      }
      break
    case 'chase': {
      v.subVectors(b.p,h.p)
      const distance=v.length()
      h.q.setFromAxisAngle(up,-bearing(v.x,v.z))
      if(distance>4) h.p.addScaledVector(v,Math.min(0.9,dt*76/distance))
      else if(h.t>0.7 && !g.arrived) {
        h.t=0
        h.p.addScaledVector(v.normalize(),-7)
        b.v.addScaledVector(v,24)
        g.emit('bump')
      }
      if(!g.arrived || distance>10) { g.button(null); return }
      g.button('surround')
      if(g.act()) {
        h.p.copy(rally)
        h.mode='balled'
        h.t=0
        g.emit('surround')
        g.goal('ball',h.p,'shake',1,null,2)
        s.crowd.n=200
        g.beatStart=1.15
        mode(b,'cling')
      }
      break
    }
    case 'ball':
      g.timer+=dt
      b.p.lerp(v.copy(h.p).add(g.shell),0.12)
      if(pulse(g,8,2.35)) g.waveTime=s.time
      h.heat=s.beat.count/8
      b.waggle=h.heat
      if(h.heat>=1 && g.timer>=g.beatStart-.85) {
        g.show('escape')
        h.mode='dizzy'
        h.t=0
        b.waggle=0
        b.wing=1
        mode(b,'fly')
        g.emit('dizzy')
      }
      break
    case 'escape':
      h.p.x+=dt*(22+14*Math.cos(h.t*9))
      h.p.y+=dt*38*Math.sin(h.t*6)
      h.p.z-=dt*(22+35*h.t)
      h.q.setFromAxisAngle(up,Math.sin(h.t*6))
      if(h.t>=3) {
        s.crowd.n=0
        h.mode='gone'
        h.on=false
        g.win(80,g.hits===8 && !g.assisted)
      }
      break
  }
}
