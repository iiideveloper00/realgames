import type * as THREE from 'three'
import { Mission } from './missions'
import type { Game } from './game'
import { TYPE, type Trip } from './daily'
import { brood } from './clan'
import { Pup } from './young'
import { clamp, damp, type Creature } from './creature'
import { S } from '../core/save'
import { Valley, bend, course, hill, slope, type Gate } from '../render/valley'
import { invalidateMini } from '../ui/map'
import type { Hand } from '../ui/hud'
import { VIEW } from '../render/shared'

export class Descent extends Mission {
  readonly rush: boolean
  readonly gates: Gate[]
  private world?: Valley
  private family: Creature[] = []
  private index = 0
  private at = 0
  private x = 0
  private bank = 0
  private speed = 0
  private gap = 36
  private held = 0
  private pawCancel = 0
  private stuck = 0
  private helped = false
  private tumble = 0
  private takeoff = 0
  private landing = 0
  private air = 0
  private good = false
  private steered = false
  private rescued = false
  private rescue = -1
  private hop = 0
  private pan = 0
  private runout = 22
  private spray = 0
  private grabs = 0
  private lastMap = -1
  private mappedAt = -1
  private mappedGap = -1
  private mappedX = -10
  private mappedGate = -1
  private lastAsk: Hand = ''
  private focus = { x: 0, y: 0, z: 0, on: false, behind: false }
  private controls = ['pause','pounce']
  constructor(g: Game, T: Trip) {
    super(g); this.T = T; this.rush = T.type === 'rush'
    this.title = TYPE[T.type].name
    this.gates = course(this.rush, T.seed)
    this.rescue = this.gates.findIndex(q => q.kind === 'cub')
  }
  private sliding=false
  private nav={x:0,z:0}
  get fraction(){return this.index/this.gates.length}
  get destination(){return this.gate.kind==='cub'?'carry':this.turn?'ski':'pounce'}
  lead(){
    const s=this.landing || this.gate.at
    this.nav.x=bend(s)+(this.turn?this.gate.x:this.x)
    this.nav.z=-s
    return this.nav
  }
  get button(){
    if(this.landing||this.tumble>0||this.step==='over')return ''
    return this.picking?'carry':this.jump?'pounce':!this.sliding?'ski':''
  }
  glide(auto=false){
    if(this.picking||this.jump)this.g.input.pressed.add('pounce')
    this.sliding=true
    if(auto)this.helped=true
  }
  get feat() { return this.index }
  private get gate() { return this.gates[this.index] }
  private get distance() { return this.gate.at - this.at }
  private get picking() { return this.gate.kind === 'cub' && this.distance <= 1.6 && Math.abs(this.x - this.gate.x) < 1.65 }
  private get turn() { return this.gate.kind === 'turn' || this.gate.kind === 'cub' }
  private get jump() { return !this.turn && this.distance <= 16 && this.held >= .42 }
  start(cp: number) {
    const g = this.g, T = this.T!, run = S.run!, saved = run.descent
    this.index = Math.min(cp, this.gates.length - 1)
    this.go('descent')
    this.at = saved?.at ?? (cp ? this.gates[cp-1].at + this.gates[cp-1].width + 8 : 0)
    this.x = saved?.x ?? 0; this.gap = saved?.gap ?? 36
    this.stuck = saved?.stuck ?? 0; this.helped = !!saved?.assisted
    this.steered = !!saved?.steered
    if (saved?.flight) {
      const f = saved.flight
      this.speed = f.speed; this.good = f.good
      this.arc(f.takeoff)
      this.fly(0)
    }
    this.rescued = this.rush && cp > this.rescue
    this.dress(T); g.sound.mood(this.rush ? 'chase' : 'calm')
    g.env.ground = slope; g.stage.look2 = null
    if (!g.noRender) this.world = new Valley(g.stage, this.gates, T.seed, this.rush)
    this.world?.focus(this.at)
    if (this.world && this.rush) this.world.avalanche(this.at-this.gap,0,1)
    run.party = this.rush ? g.crew(2) : []
    g.team(run.party, bend(this.at) + this.x, -this.at, Math.PI)
    const pups = brood(this.rush ? 2 : 1, run.party, run.pups)
    run.pups = pups.map(p => p.id)
    for (const m of pups) {
      const p = new Pup(g.env, m.name, m.coat === 'sand' ? 'pup' : m.coat, .67)
      p.place(g.player.pos.x, -this.at, Math.PI); g.pups.push(p)
    }
    this.family = [g.player, ...g.mates, ...g.pups]
    if (this.rescued) this.pickup(false)
    else if (this.rush) {
      const gate = this.gates[this.rescue]
      g.pups[g.pups.length-1].place(bend(gate.at)+gate.x, -gate.at, 0)
    }
    g.hud.root.classList.add('descent')
    g.hud.unlock(this.controls); g.hud.place('雪崩谷')
    g.hud.vitals(1,1,1,0,0,false); g.hud.duck(false); g.hud.foe(false)
    this.position(); this.instruct()
  }
  end() {
    this.world?.dispose(); this.world = undefined
    const g = this.g
    g.hud.root.classList.remove('descent'); g.hud.auto(false)
    g.hud.marker(0,0,false); g.hud.cine(false)
    const r = g.player.rig
    r.glide = r.want.air = r.airY = r.airPitch = r.yawRate = r.speed = r.earBack = 0
    g.player.a.fur.u.uSnow.value = 0
    invalidateMini()
  }
  moves(): Hand[] { return this.rush ? ['slide','move','lift','pounce'] : ['slide','move','lift'] }
  progress() {
    const run = S.run
    if (!run || run.T !== this.T || run.cp === 99) return
    run.cp = this.index; run.stat = { ...this.stat }
    run.descent = { at: this.at, x: this.x, gap: this.gap, stuck: this.stuck, assisted: this.helped, steered: this.steered }
    if (this.landing) run.descent.flight = { takeoff: this.takeoff, speed: this.speed, good: this.good }
  }
  private pickup(manual: boolean) {
    const g = this.g, pup = g.pups[g.pups.length - 1]
    this.rescued = true; pup.rig.glide = 1
    if (manual) { g.grab(pup); g.coach.did('slopeCarry') }
    else { g.carrying = pup; pup.carried = true }
  }
  private advance(nice: boolean) {
    const g = this.g
    if (nice && !this.helped) { this.stat.nice++; g.sound.play('chime', .58, 1.18); g.buzz(16); this.gap = Math.min(40, this.gap + 5) }
    // 通過門或落地就算成功，漂亮的時機另加分。
    if (this.index === this.gates.length - 1) return this.finale()
    if (this.helped) this.held = 0
    this.index++; this.stuck = 0; this.helped = this.steered = false
    g.track(this.index)
  }
  // 續玩使用原來的拋物線，不重播起跳，也不提前發落地獎勵。
  private arc(start: number) {
    this.takeoff = start; this.landing = this.gate.at + this.gate.width + 7
    if (this.gate.kind === 'river') this.runout = (this.gate.at-start+this.gap-4)*.36
  }
  private fly(dt: number) {
    const river = this.gate.kind === 'river'
    this.at = Math.min(this.landing, this.at + dt * this.speed * (river ? .76 : 1))
    const u = (this.at - this.takeoff) / (this.landing - this.takeoff)
    this.air = (river ? 4.5 : 2.05) * 4*u*(1-u)
  }
  private launch() {
    const g = this.g
    this.good = this.distance >= 6 && this.distance <= 12 && this.speed >= 11
    this.arc(this.at)
    this.speed = Math.max(14, this.speed)
    g.kick(5); g.buzz(22); g.sound.play('whoosh', .85, this.good ? 1.22 : .94)
    g.stage.puffs.burst(g.player.pos, 15, 3, .8)
  }
  private blocked(dt: number) {
    const was = this.stuck
    this.stuck += dt
    if (Math.floor(was / 3) !== Math.floor(this.stuck / 3)) this.g.hud.rehand()
    const skill=this.picking?'slopeCarry':this.jump?'slopeJump':this.sliding?'slopeTurn':'slopeSlide'
    if (!this.helped && (this.g.guide ? this.g.guide.canHelp(skill,this.stuck) : this.stuck>=60)) {
      this.helped = true; this.stat.miss += 3; this.g.hud.auto(true); this.g.hud.press('slide')
    }
  }
  protected tick(dt: number) {
    if (this.step === 'over') return this.celebrate(dt)
    const g = this.g, I = g.input, q = this.gate, d = this.distance
    if (this.pawCancel !== I.pawCancel) { this.pawCancel = I.pawCancel; this.held = 0 }
    const tap = I.take('pounce'), lift = I.take('lift')
    if(g.guide&&tap)this.sliding=true
    const down = this.sliding || I.pawDown || this.helped
    const steer = !g.guide && this.helped || g.guide?.easy && !I.busy && !I.mag ? clamp(q.x - this.x,-1,1) : I.mx * Math.min(1,I.mag)
    I.lookX = I.lookY = 0
    this.pan = Math.max(0,this.pan-dt)
    if (this.hop > 0) { this.hop = Math.max(0,this.hop-dt); if (!this.hop) this.air = 0 }
    if (this.tumble > 0) {
      this.tumble -= dt; this.held = 0
    } else if (this.hop > 0) {
      // 放得早仍會躍起，短跳不能穿越下一道障礙。
      this.at += Math.min(Math.max(0,d-3),this.speed*dt*.65)
      this.air = Math.sin(Math.PI*this.hop/.48)*.75
      if (this.hop <= dt) { this.air = this.hop = 0; g.stage.puffs.burst(g.player.pos,8,2,.5) }
    } else if (this.landing) {
      this.fly(dt)
      if (this.at === this.landing) {
        this.landing = this.air = this.held = 0
        if (!this.helped) g.coach.did('slopeJump')
        g.impact(g.player.pos,.6); this.advance(this.good)
      }
    } else if (this.picking) {
      this.speed = this.held = 0
      if (this.helped || tap && (this.lastAsk !== 'lift' || lift)) {
        this.pickup(!this.helped); this.pan = 3.6; this.advance(true)
      } else this.blocked(dt)
    } else if ((lift || this.helped || g.guide && tap) && this.jump) {
      this.launch()
    } else if (down) {
      if (!this.held) g.sound.play('whoosh', .42, .86)
      this.held += dt
      if (this.held >= .42 && this.held - dt < .42 && !this.helped) g.coach.did('slopeSlide')
      this.bank = damp(this.bank,steer,10,dt)
      const prev = this.x
      this.x = clamp(this.x + this.bank * 8.5 * dt,-6.3,6.3)
      if (this.turn && Math.abs(steer) > .2 && (q.x-prev)*steer > 0 && Math.abs(this.x-q.x) < Math.abs(prev-q.x)) this.steered = !g.guide || I.mag>.15 && I.mx*(q.x-prev)>0
      const aligned = Math.abs(q.x-this.x) < 1.65 && (!!g.guide || this.helped || (this.steered || !!S.hands.slopeTurn) && !!S.hands.slopeSlide)
      const stop = this.turn ? (q.kind === 'cub' ? 1.45 : aligned ? 0 : 3) : 3
      this.speed = Math.min(this.rush ? 21 : 17, this.speed + dt*11)
      const step = Math.max(0, Math.min(d-stop, this.speed*dt))
      this.at += step
      // 比剩餘距離，容許小狼前 1.45 公尺的浮點誤差；高幀率起步時單步也可能不到一毫米。
      if (d-stop < .001) {
        this.speed = 0; this.blocked(dt)
        if (this.turn && !aligned && steer * (q.x-this.x) < -.2 && this.stuck > 20) this.blocked(dt)
      }
      if (this.turn && aligned && this.distance < .01 && q.kind !== 'cub') {
        if (!this.helped && this.steered) g.coach.did('slopeTurn')
        this.advance(Math.abs(q.x-this.x) < 1.1 && this.speed > 10)
      }
    } else {
      if (lift) {
        if (this.held >= .42) {
          this.stat.miss++; this.hop = .48
          g.sound.play('whoosh', .55); g.buzz(9)
        }
        g.hud.rehand()
      }
      this.held = 0; this.speed = Math.max(0, this.speed - dt*30)
      this.bank = damp(this.bank,0,9,dt)
      this.blocked(dt)
    }
    if (this.step === 'over') return
    if (this.rush) {
      if (this.index === this.rescue && d > 32 && this.distance <= 32) {
        g.sound.play('pupcry',.85); g.stage.puffs.burst(g.pups[g.pups.length-1].pos,8,2,.7)
      }
      // 撞上雪牆只跌一跤，保留已救回的小狼與已越過的障礙。
      if (this.at > 0 && !this.landing && this.tumble <= 0) {
        const loss = this.speed > 12 && down ? (this.T!.hard ? .32 : .20) : 3.8
        this.gap -= dt * loss
        if(g.guide?.easy)this.gap=Math.max(5,this.gap)
        if (this.gap <= 4) {
          this.gap = 32; this.tumble = 1.1; this.stat.miss++; this.speed = 0
          g.impact(g.player.pos,1.2); g.stage.puffs.burst(g.player.pos,32,6,2.5)
        }
      }
      g.gust = clamp(.68-this.gap*.014,.12,.72)
      const close = clamp((17-this.gap)/12,0,1)
      if (close) g.shake = Math.max(g.shake,.74*close)
      let front = this.at-this.gap
      if (this.landing && q.kind==='river') {
        const u = (this.at-this.takeoff)/(this.landing-this.takeoff)
        front = q.at-4-this.runout*(1-.64*u)/.36
      }
      // 正面跟拍且雪崩還很遠時，整個浪頭都在鏡頭後方。翻滾相位仍跟著遊戲時間。
      this.world?.avalanche(front,this.t,this.pan || this.gap<18 || this.landing && q.kind==='river' ? 1 : 0,dt,close)
    }
    this.world?.focus(this.at)
    this.position(); this.instruct()
    if (this.speed && this.held && !this.air && (this.spray -= dt) <= 0) {
      this.spray = .028
      const p = g.player.pos, yaw = g.player.rig.yaw, sn = Math.sin(yaw), cs = Math.cos(yaw)
      for (let j = -1; j <= 1; j += 2) {
        const x = p.x+j*.29*cs-.61*sn, z = p.z-j*.29*sn-.61*cs
        const spray = 2.2+Math.random()+Math.max(0,j*this.bank)*2.6
        g.stage.puffs.emit(x,hill(-z)+.09,z,cs*j*spray-sn*2,2.4+Math.random(),-sn*j*spray-cs*2,.48,.13,.68,.83,6)
        g.stage.puffs.emit(x+.85*sn,hill(-z)-.08,z+.85*cs,cs*j*spray,1.9,-sn*j*spray,.32,.065,.32,.78,7)
      }
    }
  }
  private position() {
    const g = this.g, s = this.at, center = bend(s), yaw = (bend(s+2)-center)/2
    for (let i = 0; i < this.family.length; i++) {
      const c = this.family[i], r = c.rig
      if (c === g.carrying) continue
      const pup = c instanceof Pup, lost = this.rush && !this.rescued && i === this.family.length-1
      if (lost) {
        r.want.crouch = .32; r.earBack = .8; c.a.fur.u.uSnow.value = .4
        continue
      }
      const side = i % 2 ? 1 : -1
      const x = center + (i ? this.x*.55 + side*(1.45+Math.floor((i-1)/2)*1.25) : this.x)
      const z = -s + (i ? (pup ? -1.5 : .7) + Math.sin(this.t*3+i)*.32 : 0)
      c.pos.set(x, hill(-z), z)
      r.yaw = Math.PI - Math.atan(yaw + (i ? 0 : this.bank*.58))
      r.glide = 1; r.speed = 0; r.yawRate = this.held && !this.air ? this.bank*(i ? .62 : 1.35) : 0
      r.want.crouch = this.held > 0 && !this.air ? 1 : .06
      r.want.air = this.air ? 1 : 0; r.airY = this.air
      r.airPitch = this.landing ? clamp((this.landing+this.takeoff-2*s)*.04,-.32,.32) : 0
      r.want.shake = this.tumble > 0 ? 1 : 0
      r.earBack = this.speed*.04
      c.a.fur.u.uSnow.value = this.rush ? .34 : .12
    }
  }
  private instruct() {
    const g = this.g, h = g.hud, q = this.gate
    let ask: Hand = ''
    if (!this.landing && !this.hop && this.tumble <= 0) {
      if(g.guide)ask=this.button?'pounce':''
      else if (this.picking) ask = g.input.pawDown ? 'lift' : 'pounce'
      else if (this.held < .42) ask = 'slide'
      else if (this.jump) ask = 'lift'
      else if (this.turn && (Math.abs(this.x-q.x) >= 1.65 || (!this.steered && !S.hands.slopeTurn))) ask = 'move'
    }
    if (ask === 'move') {
      h.aim(this.x < q.x ? -Math.PI/2 : Math.PI/2)
      if (this.grabs !== g.input.grabs) { this.grabs = g.input.grabs; h.rehand() }
    }
    if (ask !== this.lastAsk) {
      this.lastAsk = ask
      if (ask === 'lift') { g.sound.play(this.picking ? 'pupcry' : 'icecrack',.55); g.buzz(12) }
    }
    h.hand(ask); h.coax(ask); h.auto(this.helped)
    if(g.guide)return
    const icon = this.picking ? 'carry' : ask === 'lift' ? 'pounce' : 'ski'
    h.act(icon, !!ask && ask !== 'move'); h.ready(this.tumble > 0 || this.landing ? 0 : ask ? 2 : 1)
    h.objective(q.kind === 'cub' ? 'carry' : this.turn ? 'ski' : 'pounce',
      ask === 'lift' ? '放開' : this.picking ? '叼起' : ask === 'slide' ? '按住' : ask === 'move' ? '傾身' : '')
    if (this.rush) h.alert(1-this.gap/40)
  }
  ui() {
    const g = this.g, h = g.hud
    if (this.step === 'over'||g.guide) return
    const q = this.gate, s = this.landing || Math.min(q.at,this.at+24)
    const x = bend(s) + (this.turn ? q.x : this.x)
    const v = g.proj(x,hill(s)+1.45,-s,this.focus)
    if (v.behind) { v.x = VIEW.w/2; v.y = VIEW.h*.49 }
    h.marker(v.x, Math.min(v.y,VIEW.h*.54), true, null, clamp(1-this.distance/80,0,1))
    if (!g.noRender && this.t-this.lastMap >= .1 &&
      (this.mappedAt !== this.at || this.mappedX !== this.x || this.mappedGate !== this.index || this.mappedGap !== Math.round(this.gap))) {
      this.lastMap = this.t; this.mappedAt = this.at; this.mappedX = this.x
      this.mappedGate = this.index; this.mappedGap = Math.round(this.gap)
      this.map(h.mini,false)
    }
  }
  atlas() {
    const c = document.createElement('canvas'); c.width = c.height = 560; this.map(c,true); return c
  }
  private map(c: HTMLCanvasElement, all: boolean) {
    const ctx = c.getContext('2d')!, end = this.gates[this.gates.length-1].at+28
    const y = (s: number) => all ? 178 - s/end*160 : 131 - (s-this.at)*.93
    const x = (s: number) => 92 + bend(s)*3
    ctx.setTransform(c.width/184,0,0,c.width/184,0,0)
    ctx.fillStyle = '#203e56'; ctx.fillRect(0,0,184,184)
    ctx.beginPath()
    for (let i = 0; i <= 100; i++) {
      const s = all ? end*i/100 : this.at-70+i*2.3
      ctx.lineTo(x(s),y(s))
    }
    ctx.lineWidth = all ? 7 : 48; ctx.strokeStyle = '#b2d5e4'; ctx.stroke()
    for (const q of this.gates) {
      const v = y(q.at)
      if (v < 0 || v > 184) continue
      ctx.fillStyle = q === this.gate ? '#ffb031' : q.at < this.at ? '#78bd8c' : '#493c37'
      ctx.beginPath(); ctx.arc(x(q.at)+q.x*3,v,all?3:7,0,7); ctx.fill()
    }
    if (this.rush) { ctx.fillStyle='#f7fbffba'; ctx.fillRect(0,y(this.at-this.gap),184,80) }
    ctx.translate(x(this.at)+this.x*3,y(this.at)); ctx.beginPath(); ctx.moveTo(0,-11); ctx.lineTo(8,8); ctx.lineTo(-8,8); ctx.closePath()
    ctx.lineWidth=3; ctx.strokeStyle='#182536'; ctx.stroke(); ctx.fillStyle='#ff9343'; ctx.fill()
  }
  finale() {
    const g = this.g, q = this.gates[this.gates.length-1]
    this.index = this.gates.length-1; this.at = q.at + q.width + 9
    this.air = this.landing = this.speed = this.held = 0
    this.go('over'); g.clinch(); g.hud.coax(''); g.hud.cine(true); g.sound.mood('calm')
    if (g.carrying) g.drop()
    this.position()
    g.sound.play('icebreak', .85); g.buzz([45,50,80])
  }
  private celebrate(dt: number) {
    const t = this.st, g = this.g, q = this.gate
    if (this.rush) {
      const k = clamp(1-(t-1.8)/2.9,0,1)
      this.world?.fracture(t)
      const crash = clamp(1-Math.abs(t-1.35)/.65,0,1)
      this.world?.avalanche(q.at-4-this.runout*Math.max(0,1-t/1.35),this.t,k,dt,crash)
      g.shake = Math.max(g.shake,.84*crash)
      if (t>=1.35 && t-dt<1.35) {
        g.sound.play('icebreak',.8,.74)
        for (let i=-6;i<=6;i++) g.stage.puffs.emit(bend(q.at)+i*1.8,hill(q.at)+.3,-q.at,0,5+Math.random()*6,-11,1.65,1,5,.86,8)
      }
      g.gust = k*.46
    }
    for (let i = 0; i < this.family.length; i++) {
      const c = this.family[i], r = c.rig, age = t-i*.12
      // 先回望雪牆，再轉向谷底的鏡頭，讓小狼也露臉。
      r.yaw = Math.PI*(1-clamp(age/1.7,0,1)-clamp((age-2.7)/1.5,0,1))
      r.want.shake = age >= 1.8 && age < 2.9 ? 1 : 0
      c.a.fur.u.uSnow.value = .38*clamp((2.65-age)*2,0,1)
      if (age >= 1.8 && age-dt < 1.8) g.stage.puffs.burst(c.pos,13,3,.85)
      if (age >= 4 && age-dt < 4) { r.want.howl = 1; g.sound.howl(c,.62) }
    }
    if (t >= (this.rush ? 8 : 6)) void g.finish()
  }
  camera(C: {pos: THREE.Vector3; look: THREE.Vector3; fov: number}) {
    const s = this.at, p = this.g.player.pos
    if (this.step === 'over') {
      if (this.rush) {
        // 落地時已在下坡側，留住對岸浪頂，雪霧散後才推近全家。
        const u = clamp((this.st-1.85)/2.55,0,1), k = u*u*(3-2*u)
        C.pos.set(p.x*.72+bend(s)*.28+2.1*(1-k),p.y+1.15-.05*k,p.z-5.56-1.64*k)
        C.look.set(p.x*.72+bend(s)*.28,p.y+2.41-1.54*k,p.z)
        C.fov = 54+k
        return
      }
      const t = clamp(this.st/4,0,1), a = Math.PI*t*t*(3-2*t)
      const radius = 7.2 + Math.sin(a)*1.8
      C.pos.set(p.x+Math.sin(a)*radius,p.y+2.2+Math.cos(a)*1.45,p.z+Math.cos(a)*radius)
      C.look.set(p.x*.36+bend(s)*.64,p.y+.87,p.z-.2); C.fov = 58
      return
    }
    const speed = this.speed/21, leap = this.air/4.5
    const close = this.rush ? clamp((13-this.gap)/8,0,1) : 0
    C.pos.set(p.x-(bend(s+4)-bend(s))*.65+this.bank*.42,p.y+2.88+this.air*.7+2.8*close,p.z+4.5+speed*.52-2.05*close)
    C.look.set(p.x+(bend(s+7)-bend(s))*.53,p.y+.32+this.air*.64,p.z-4.1+3.25*close)
    C.fov = 56 + speed*9 + leap*6 + close*7
    if(this.g.guide){
      // 雪牆逼近時回到原本較高的俯拍，避免浪頭擋住狼胸口。
      const k=1-clamp(close*1.5,0,1)
      C.pos.y+=(p.y+2.18+this.air*.82-C.pos.y)*k
      C.pos.z+=(p.z+3.4+speed*.2-C.pos.z)*k
      C.look.y+=(p.y+.12+this.air*.75-C.look.y)*k
      C.look.z+=(p.z-2.65-C.look.z)*k
      C.fov+=(51+speed*3+leap*4-C.fov)*k
    }
    if (this.landing && this.gate.kind==='river') {
      const u = (s-this.takeoff)/(this.landing-this.takeoff)
      // 跟到落地才切反打。從靠近河心的一側拍，視線留在腳掌下方。
      const k = clamp(u*4,0,1), mix = k*k*(3-2*k), side = this.x>0 ? -1 : 1
      C.pos.x += (p.x+side*4.9-C.pos.x)*mix
      C.pos.y += (p.y+2.4+this.air-C.pos.y)*mix
      C.pos.z += (p.z+3.1-C.pos.z)*mix
      C.look.x += (p.x-C.look.x)*mix
      C.look.y += (p.y+this.air-.95-C.look.y)*mix
      C.look.z += (p.z-1.25-C.look.z)*mix
      C.fov += (60-C.fov)*mix
    }
    if (this.pan > 0) {
      const u = clamp(Math.min(this.pan,3.6-this.pan)/1.04,0,1), k=u*u*(3-2*u), a=Math.PI*k
      const side = this.gates[this.rescue].x>0 ? -1 : 1
      C.pos.x += (p.x-C.pos.x)*k + side*Math.sin(a)*5.6
      C.pos.y += (p.y+2.95-C.pos.y)*k
      C.pos.z = p.z+Math.cos(a)*(C.pos.z-p.z+(9.35-(C.pos.z-p.z))*k)
      C.look.x += (p.x+(bend(s-this.gap)-p.x)*.15-C.look.x)*k
      C.look.y += (p.y+4.35-C.look.y)*k
      C.look.z += (p.z-C.look.z)*k
      C.fov += (61-C.fov)*k
    }
  }
}
