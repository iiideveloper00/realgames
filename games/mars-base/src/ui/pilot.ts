import { Guidance, PinMotion, targetPin, steer } from '../game/navigation'
import type { Game } from '../game/game'
import { icon } from './icons'
import { VP, sty, txt } from './view'

export function steps(el:HTMLElement, icons:string[], index:number) {
  const key=icons.join()+index
  if(el.getAttribute('data-stage')===key)return
  el.setAttribute('data-stage',key)
  el.innerHTML=icons.map((i,n)=>'<i class="'+(n<index?'done':n===index?'now':'')+'">'+icon(i,26)+'</i>').join('')
}

export const deck = (action:string) => `
  <div class="stages"></div><div class="beam"></div><div class="pilotAid" hidden>${icon('hand',22)}</div>
  <div class="destination"><i>${icon(action,30)}</i><b></b><s></s></div>
  <div class="pad move"><b></b><i>${icon('tap',44)}</i></div>
  <div class="sparkle">✦ ★ ✦</div>`

export class Pilot {
  nav=new Guidance()
  stick={x:0,z:0}
  working=false
  private id=-1
  private touch=0
  get touches(){return this.touch}
  private node:Record<string,HTMLElement>={}
  private q=(s:string)=>this.node[s]??=this.root.querySelector<HTMLElement>(s)!
  private point={x:0,y:0}
  private motion=new PinMotion()
  private paintTime=0
  private dock=false
  private ping=0
  private hold=0
  private helped=false
  private spent=false
  private skill=''
  private learned=new Set<string>()
  preview=3
  get blocked(){return this.g.paused||this.g.shell||this.g.hud.background||this.root.classList.contains('end')}
  constructor(private g:Game,private root:HTMLElement){
    let ox=0,oy=0,drag=false
    const pad=this.q('.pad'), knob=this.q('.pad b')
    const work=()=>{if(this.blocked||!this.dock||this.working)return
      this.spent=false;this.working=true;if(!g.phobos)g.snd.click();navigator.vibrate?.(18)
    }
    const button=root.querySelector<HTMLElement>('.work')
    if(button)button.onpointerdown=work
    root.onpointerdown=e=>{
      if(this.blocked||this.id!==-1||(e.target as HTMLElement).closest('button'))return
      // 另一側仍可點目的地，但空白處的手掌不能獨佔搖桿。
      if ((e.clientX < VP.w/2) === g.leftHand &&
          Math.hypot(e.clientX-this.point.x,e.clientY-this.point.y)>=64 &&
          Math.hypot(e.clientX-this.rawX,e.clientY-this.rawY)>=68) return
      this.spent=false
      this.nav.update(0,Infinity,0,++this.touch,g.helpOn)
      root.setPointerCapture(this.id=e.pointerId)
      ox=e.clientX;oy=e.clientY;drag=false
      if((ox<VP.w/2)!==g.leftHand && !this.dock){
        sty(pad,'left',Math.min(VP.w-VP.r-76,Math.max(VP.l+90,ox))-VP.l-56+'px')
        sty(pad,'top',Math.min(VP.h-VP.b-76,Math.max(VP.t+76,oy))-VP.t-56+'px')
      }
    }
    root.onpointermove=e=>{
      if(e.pointerId!==this.id||this.blocked)return
      const x=e.clientX-ox,z=oy-e.clientY,r=Math.hypot(x,z)
      drag ||= r>8
      if((ox<VP.w/2)===g.leftHand || this.dock)return
      const n=Math.max(44,r)
      this.stick.x=r<3?0:x/n;this.stick.z=r<3?0:z/n
      if(drag)this.preview=0
      knob.style.transform='translate('+this.stick.x*34+'px,'+(-this.stick.z*34)+'px)'
    }
    root.onpointerup=root.onpointercancel=root.onlostpointercapture=e=>{
      if(this.id!==e.pointerId)return
      this.drop()
      if(!drag && e.type==='pointerup' && !this.blocked){
        if(Math.hypot(ox-this.point.x,oy-this.point.y)<64 || Math.hypot(ox-this.rawX,oy-this.rawY)<68){
          this.preview=0
          this.nav.update(0,Infinity,0,this.touch,this.g.helpOn)
          if(this.dock)work()
          else {this.nav.walking=true;if(!g.phobos)g.snd.pick()}
        }else this.nav.errors++
      }
    }
  }
  drop(){
    this.id=-1;this.stick.x=this.stick.z=0
    this.q('.pad b').style.transform=''
    this.q('.pad').style.left=this.q('.pad').style.top=''
  }
  finish(){
    if(this.helped)this.spent=true
    else if(this.skill){
      if(this.nav.walking)this.skill='tapRoute'
      this.learned.add(this.skill)
      if(this.g.S)this.g.S.flags['k_'+this.skill]=1
    }
    this.helped=false
    this.nav.reset(); this.working=false;this.q('.destination').classList.remove('led')
    this.hold=.13;this.preview=1
    this.q('.sparkle').animate?.([{opacity:1,transform:'scale(.6)'},{opacity:0,transform:'scale(1.6)'}],650)
  }
  input(dx:number,dy:number,docked:boolean,dt:number,f:{assisted:boolean}){
    this.paintTime+=dt
    const n=this.nav, d=Math.hypot(dx,dy), u=this.stick, help=this.g.helpOn
    this.dock=docked
    if(this.hold>0){this.hold-=dt;return null}
    this.preview=Math.max(0,this.preview-dt)
    const active=this.id!==-1||!!this.g.hud.input?.touching
    this.skill=docked?(this.g.rappel?.f.leg===2?'mountLamp':'takeCore'):this.g.flight?'fly':'rappel'
    const learned=this.learned.has(this.skill)||!!this.g.S?.flags['k_'+this.skill]
    const rescue=n.update(dt,d,(dx*u.x+dy*u.z)/(d||1),this.touch,help&&!this.spent&&(learned||this.touch>0||n.errors>0),active,learned)
    if(active)this.q('.destination').classList.remove('led')
    const waiting=!rescue&&d<(this.g.flight?6:1.65)
    if(!this.helped && (n.returning&&!docked&&!waiting || rescue&&docked&&!this.working)){
      this.helped=f.assisted=true;this.g.snd.beep()
      this.q('.destination').classList.add('led')
    }
    if(rescue&&docked)this.working=true
    if(!docked&&(this.ping-=dt)<=0){this.ping=.32+Math.min(2,d*.08);this.g.snd.beep()}
    const v=steer(u.x,u.z,dx,dy,n.walking||n.returning,help)
    if(n.returning && !rescue){
      const speed=waiting?0:.7
      v.x*=speed;v.y*=speed
    }
    return v
  }
  private rawX=0;private rawY=0
  paint(x:number,y:number,hx:number,hy:number,dx:number,dy:number,index:number,total:number,icons:string[],dock=false,behind=false,
        stage?:{phase:number;show:boolean;aid:boolean;dt:number}){
    const d=Math.hypot(dx,dy), n=this.nav, el=this.q('.destination')
    this.rawX=x;this.rawY=y;this.dock=dock
    const pin=targetPin(VP,x,y,hx,hy,behind)
    // 風暴跟拍把角色放在下方，短螢幕也要保留距離。
    if(stage && pin.small && !pin.edge && x>VP.l+30 && x<VP.w-VP.r-30){
      pin.small=false;pin.size=.82;pin.y=pin.base=pin.minY=VP.t+95
    }
    const p=this.point=this.motion.update(pin,index,stage?.dt??this.paintTime)
    if(this.g.phobos&&!p.edge)p.x=x
    this.paintTime=0
    this.q('.pilotAid').hidden=!(stage?.aid??(this.helped&&(n.returning||this.working)))
    const phase=stage?.phase??(icons[0]==='rope'?(dock?1:0):index===total-1?2:1)
    const face=this.q('.destination i')
    if(face.getAttribute('data-icon')!==icons[phase]){
      face.setAttribute('data-icon',icons[phase]);face.innerHTML=icon(icons[phase],30)
    }
    if(!stage){
      const a=(p.edge?p.x:x)-hx,b=(p.edge?p.y:y)-hy, beam=this.q('.beam')
      sty(beam,'width',Math.hypot(a,b)+'px')
      sty(beam,'transform','translate('+(hx-VP.l)+'px,'+(hy-VP.t)+'px) rotate('+Math.atan2(b,a)+'rad)')
    }
    sty(el,'transform','translate('+(p.x-VP.l)+'px,'+(p.y-VP.t)+'px) scale('+p.size+')')
    sty(el,'--dir',p.angle+'rad')
    el.classList.toggle('small',p.small);el.classList.toggle('edge',p.edge);el.classList.toggle('bounce',n.show)
    txt(this.q('.destination b'),Math.ceil(d)+' m')
    steps(this.q('.stages'),icons,phase)
    const hand=this.q('.move i'),scale=36/(d||1)
    this.q('.pad').hidden=dock&&!this.g.phobos;hand.hidden=!(stage?.show??(n.show||!index||this.spent||!this.g.S?.flags['k_'+(this.g.flight?'fly':'rappel')]))
    sty(hand,'--dx',dx*scale+'px');sty(hand,'--dy',-dy*scale+'px')
    this.root.classList.toggle('swap',this.g.leftHand)
    this.root.classList.toggle('slow',n.errors>=2)
  }
}
