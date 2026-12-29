import { VP } from './util'
import { clamp } from './config'
import { Act, Hud } from './hud'
/** 按住游向指尖，拖動為浮動搖桿，輕點可指定航點。 */
export class Input {
  surge = 0; sway = 0; dx = 0; dy = 0; lever = 0; lh = false; /** 單手模式：右手沒在滑時，搖桿左右＝轉彎；機械臂時關掉 */ solo = true; private turn = 0; /** 剛按下或放開了什麼 */ tap = false; /** 手指滑了多少；擺著不動就慢慢歸零 */ mv = 0; /** 過場中點了一下 */ skip = false; held = new Set<Act>(); onPress: (a: Act) => void = () => {}; keys = new Set<string>(); enabled = false; private st: { id: number; x: number; y: number } | null = null; private lk: { id: number; x: number; y: number } | null = null; used = { stick: 0, steer: 0, /** 右手真的拖了多少（單手轉彎不算） */ look: 0, lever: 0 }
  leftHand = false
  private contacts = new Map<number, [number, number]>()
  point: {x:number;y:number;id:number;drag:boolean;stick:boolean;age:number} | null = null
  aimAt?: (x:number,y:number,tap:boolean)=>void
  get steering(){return !!this.point || this.lt || !!this.sway}
  onUseEnd = () => {}
  onMove = () => {}
  onClear: (k?: Act) => void = () => {}
  constructor(public hud: Hud) {
    // 過場中觸控層是關著的，點擊會落到畫布上，所以在整個視窗聽
    const z = hud.zone, R = 52, at = this.contacts
    for (const n of ['pointerdown', 'pointerup', 'pointercancel'] as const) addEventListener(n, (e) => { this.tap = true; if (n === 'pointerdown') { if (at.size >= 2 && e.pointerType === 'touch') { e.preventDefault(); e.stopImmediatePropagation(); return } at.set(e.pointerId, [e.clientX, e.clientY]); if (hud.inCine && !(e.target as Element).closest?.('button')) this.skip = true } else at.delete(e.pointerId) }, true)
    addEventListener('pointermove', (e) => { const q = at.get(e.pointerId); if (!q) return; this.mv += Math.abs(e.clientX - q[0]) + Math.abs(e.clientY - q[1]); q[0] = e.clientX; q[1] = e.clientY }, true)
    // 左拇指還壓著時，瀏覽器不會替第二根手指產生 click，選單按鈕就沒反應：自己補上
    const tap = new Map<number, { b: Element; x: number; y: number }>(), hit = (x: number, y: number) => document.elementFromPoint(x, y)?.closest('button') ?? null
    addEventListener('pointerdown', (e) => { if (e.isPrimary || e.pointerType === 'mouse') return; const b = (e.target as Element).closest?.('button'); if (b && !b.dataset.hold) tap.set(e.pointerId, { b, x: e.clientX, y: e.clientY }) }, true)
    addEventListener('pointerup', (e) => { const q = tap.get(e.pointerId); if (!q) return; tap.delete(e.pointerId); if (Math.hypot(e.clientX - q.x, e.clientY - q.y) < 24 && hit(e.clientX, e.clientY) === q.b) (q.b as HTMLButtonElement).click() }, true); addEventListener('pointercancel', (e) => tap.delete(e.pointerId), true)
    const rng = new Map<number, HTMLInputElement>(), slide = (r: HTMLInputElement, x: number) => { const q = r.getBoundingClientRect(), a = +r.min, b = +r.max; r.value = String(a + clamp((x - q.left - 9) / (q.width - 18)) * (b - a)); r.dispatchEvent(new Event('input', { bubbles: true })) }
    addEventListener('pointerdown', (e) => { const r = e.target as HTMLInputElement; if (!e.isPrimary && e.pointerType === 'touch' && r.type === 'range') { rng.set(e.pointerId, r); slide(r, e.clientX) } }, true); addEventListener('pointermove', (e) => { const r = rng.get(e.pointerId); if (r) slide(r, e.clientX) }, true); for (const n of ['pointerup', 'pointercancel'] as const) addEventListener(n, (e) => rng.delete(e.pointerId), true)
    z.addEventListener('pointerdown', e => {
      if(this.enabled && !this.aimAt && e.clientX>=VP.w/2){
        this.lk={id:e.pointerId,x:e.clientX,y:e.clientY};return
      }
      if (!this.enabled || this.point || (e.clientX<=28 && Math.abs(e.clientY-VP.h/2)<=29)) return
      const x=e.clientX, y=e.clientY, stick=(x<VP.w/2)!==this.leftHand && e.pointerType!=='mouse'
      z.setPointerCapture(e.pointerId)
      this.point={id:e.pointerId,x,y,drag:false,stick,age:0}
      if(stick) {this.st={id:e.pointerId,x,y};hud.setStick(x,y,0,0)}
      this.onMove()
      this.aimAt?.(x,y,false)
    })
    z.addEventListener('pointermove', e => {
      if(this.lk?.id===e.pointerId){
        this.dx+=e.clientX-this.lk.x;this.dy+=e.clientY-this.lk.y
        this.lk.x=e.clientX;this.lk.y=e.clientY;return
      }
      const p=this.point
      if (!this.enabled || p?.id!==e.pointerId) return
      const dx=e.clientX-p.x, dy=e.clientY-p.y, l=Math.hypot(dx,dy)
      if(!p.drag && l<12)return
      p.drag=true
      if (p.stick) {
        const k=l<6?0:1/Math.max(R,l)
        this.sway=dx*k;this.surge=-dy*k
        hud.setStick(p.x,p.y,this.sway*R,-this.surge*R)
      } else {
        if(this.aimAt)this.aimAt(e.clientX,e.clientY,false)
        else {this.dx+=dx;this.dy+=dy}
        p.x=e.clientX;p.y=e.clientY
      }
    })
    const up=(e:PointerEvent)=>{
      if(this.lk?.id===e.pointerId)this.lk=null
      const p=this.point
      if(p?.id!==e.pointerId)return
      this.point=null;this.st=null;this.surge=this.sway=0;hud.restStick()
      if(this.enabled && !p.drag && p.age<1.2 && e.type!=='pointercancel' && e.type!=='lostpointercapture')
        this.aimAt?.(p.x,p.y,true)
    }
    for(const n of ['pointerup','pointercancel','lostpointercapture'] as const) z.addEventListener(n,up)
    // 壓載桿：放哪就停哪，中間有卡榫
    const L = hud.lever; let mid = 0; const mv = (e: PointerEvent) => { let v = clamp(-(e.clientY - mid) / 74, -1, 1); if (Math.abs(v) < .16) v = 0; this.setLever(v, true); this.used.lever += Math.abs(v) * .1 }
    L.addEventListener('pointerdown', (e) => { if (!this.enabled || this.lid >= 0) return /* 第二根手指碰到不算 */; const r = L.getBoundingClientRect(); mid = r.top + r.height / 2 /* 按下時量一次就好 */; this.lid = e.pointerId; this.lh = true; L.setPointerCapture(e.pointerId); mv(e) }); L.addEventListener('pointermove', (e) => e.pointerId === this.lid && mv(e)); for (const n of ['pointerup', 'pointercancel', 'lostpointercapture'] as const) L.addEventListener(n, (e) => { if (e.pointerId === this.lid) { this.lid = -1; this.lh = false } })
    // 小地圖：放開而且手指沒滑動才打開；在上面滑就是轉方向，不會誤開
    { const b = hud.btn.map; let d: { id: number; x: number; y: number; t: number; mv: boolean } | null = null; this.cancelTouch = () => { d = null; at.clear(); tap.clear(); rng.clear() }; b.addEventListener('pointerdown', (e) => { e.preventDefault(); if (!this.enabled || d) return; b.setPointerCapture(e.pointerId); d = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), mv: false } }); b.addEventListener('pointermove', (e) => { if (d?.id !== e.pointerId) return; const x = e.clientX - d.x, y = e.clientY - d.y; if (!d.mv && Math.hypot(x, y) < 12) return; if (d.mv && this.enabled) { this.dx += x; this.dy += y; this.used.steer += Math.abs(x) + Math.abs(y) } d.mv = true; d.x = e.clientX; d.y = e.clientY }); b.addEventListener('pointerup', (e) => { if (d?.id !== e.pointerId) return; const ok = !d.mv && performance.now() - d.t < 700; d = null; if (ok && this.enabled) this.onPress('map') }); for (const n of ['pointercancel', 'lostpointercapture'] as const) b.addEventListener(n, (e) => { if (d?.id === e.pointerId) d = null }) }
    for (const k of Object.keys(hud.btn) as Act[]) { const b = hud.btn[k]; if (k === 'map') continue; const ids = new Set<number>(); this.ids.push(ids); b.addEventListener('pointerdown', (e) => { e.preventDefault(); if (!this.enabled) return; b.setPointerCapture(e.pointerId); ids.add(e.pointerId); if (ids.size > 1) return /* 兩根手指按同一顆：只算一次，最後一根離開才放開 */; this.held.add(k); this.onPress(k) }); for (const n of ['pointerup', 'pointercancel', 'lostpointercapture'] as const) b.addEventListener(n, (e) => { if (ids.delete(e.pointerId) && !ids.size) { this.held.delete(k); if (n !== 'pointerup') this.onClear(k); if (k === 'use') this.onUseEnd() } }) }
    const map: Record<string, Act> = { Space: 'scan', KeyQ: 'sonar', KeyF: 'lamp', KeyE: 'arm', KeyC: 'cam', Escape: 'pause', KeyG: 'drop', KeyT: 'film', KeyH: 'use', KeyM: 'map' }
    addEventListener('keydown', (e) => { if (e.repeat) return; this.tap = true; if (hud.inCine) this.skip = true; if (e.code === 'Escape') { this.onPress('pause'); return } if (e.code === 'KeyM' && !this.enabled) { this.onPress('map'); return } if (!this.enabled) return; if (['KeyW','KeyA','KeyS','KeyD'].includes(e.code)) this.onMove(); this.keys.add(e.code); const a = map[e.code]; if (a) { this.held.add(a); this.onPress(a) } if (e.code === 'KeyX') this.setLever(0, true) }); addEventListener('keyup', (e) => { this.keys.delete(e.code); const a = map[e.code]; if (a) this.held.delete(a); if (a === 'use') this.onUseEnd() }); addEventListener('blur', () => this.clear()); addEventListener('contextmenu', (e) => e.preventDefault())
  }
  private cancelTouch: () => void
  private lid = -1; private ids: Set<number>[] = []
  /** 左手在搖桿上、右手在轉方向 */ get lt() { return !!this.st || !!this.surge || this.keys.has('KeyW') || this.keys.has('KeyS') || this.keys.has('KeyA') || this.keys.has('KeyD') } get rt() { return !!this.lk }
  get touching() { return !!(this.contacts.size || this.point || this.st || this.lk || this.keys.size || this.held.size) }
  /** 桿子現在的位置是不是玩家自己放的（遊戲也會替他回正，那不算他會） */ mine = false
  setLever(v: number, me = false) { if (me && Math.abs(v) >= .16) this.onMove(); this.lever = v; this.mine = me; this.hud.setLever(v) }
  clear() { this.onClear(); this.onUseEnd(); this.cancelTouch(); this.tap = this.skip = false; this.dx = this.dy = this.turn = this.mv = 0; this.keys.clear(); this.held.clear(); for (const s of this.ids) s.clear(); this.point = this.st = this.lk = null; this.lid = -1; this.lh = false; this.surge = this.sway = 0; this.hud.restStick() }
  private sample = { surge: 0, sway: 0, dx: 0, dy: 0 }
  private axis = (a: string, b: string) => Number(this.keys.has(a)) - Number(this.keys.has(b))
  read(dt: number) { const h = this.axis; const ks = h('KeyW', 'KeyS'), kx = h('KeyD', 'KeyA'), kv = h('KeyR', 'KeyV'); if (kv) { this.setLever(clamp(this.lever + kv * dt * 1.6, -1, 1), true); this.used.lever += dt } this.used.stick += dt * Math.max(0, ks, this.surge) /* 往前推才算 */; const ax = h('ArrowRight', 'ArrowLeft'), ay = h('ArrowDown', 'ArrowUp'); if (ax || ay) { this.dx += ax * dt * 260; this.dy += ay * dt * 200; this.used.steer += dt * 200; this.used.look += dt * 200 } if(this.point)this.point.age+=dt; const sw=this.sway; const o = this.sample; o.surge = clamp(this.surge + ks, -1, 1); o.sway = clamp(sw + kx, -1, 1); o.dx = this.dx; o.dy = this.dy; this.dx = this.dy = 0; return o }
}
