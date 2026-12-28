import { clamp, damp } from '../core/math'
import { FARM, inValley, RIGAT, SEAS, VALLEY, areaAt } from '../game/places'
import { isleH } from '../ships/island'
import { HOSP } from '../ships/structures'
import type { Game } from '../game/game'
import { Mover } from './dom'
type C2 = CanvasRenderingContext2D
/** 基地島的海岸線，從地形高度描一圈 */
let coast: [number, number][] | null = null
const isle = () => (coast ??= Array.from({ length: 72 }, (_, i) => { const a = i / 72 * 6.28319; let r = 130; while (r > 30 && isleH(Math.cos(a) * r, Math.sin(a) * r) < 0.3) r -= 2; return [Math.cos(a) * r, Math.sin(a) * r] as [number, number] }))
/** 港都陸地與兩條防波堤：x0, z0, x1, z1 */
const cx = HOSP.at.x, cz = HOSP.at.z, CITY = [[cx - 750, cz - 445, cx + 750, cz + 25], [cx - 437, cz + 5, cx - 403, cz + 175], [cx + 500, cz + 5, cx + 540, cz + 155]]
/** 山谷：河道兩側各描一條線，再把山填滿。x、z 是世界座標；沒載入地形時用固定的河線 */
const RV: [number, number][] = [[-740, 46], [-560, -34], [-430, -8], [-330, -96], [-250, -30], [-150, -8], [-40, 66], [60, 50], [200, 20], [400, 60], [600, 20], [760, 0]]
const vale = (x: C2, X: (a: number) => number, Z: (b: number) => number, k: number, land: string, edge: string, water: string, pale: string) => { const q = 750; x.fillStyle = land; x.strokeStyle = edge; x.lineWidth = 3; x.beginPath(); for (let i = 0; i <= 40; i++) { const a = i / 40 * 6.28319, c = Math.cos(a), s = Math.sin(a), r = q * (0.97 + 0.03 * Math.sin(a * 7)) / Math.max(Math.abs(c), Math.abs(s)) ** 0.8; x.lineTo(X(VALLEY.x + c * Math.min(r, q * 1.1)), Z(VALLEY.z + s * Math.min(r, q * 1.02))) } x.closePath(); x.fill(); x.stroke(); x.fillStyle = pale; x.beginPath(); for (const [z, c] of [[90, 1], [400, 1], [400, -1], [90, -1]]) x.lineTo(X(VALLEY.x + 34 + c * 116), Z(VALLEY.z + z)); x.closePath(); x.fill(); x.strokeStyle = water; x.lineCap = 'round'; x.lineJoin = 'round'; x.lineWidth = Math.max(3, 34 * k); x.beginPath(); for (const [z, a] of RV) x.lineTo(X(VALLEY.x + a), Z(VALLEY.z + z)); x.stroke(); x.lineCap = 'butt' }
// 只在重畫底圖時取樣山谷高度。每個三角形內插等高線，谷底雪面蓋住河道。
function snowMap(x:C2,g:Game,k:number,cx:number,cz:number){
  const {width:W,height:H}=x.canvas,step=18,cols=Math.ceil(W/step)+1
  const land=g.valley!.land,row=new Float32Array(cols)
  const shade=x.createLinearGradient(0,0,W,H)
  shade.addColorStop(0,'#afc7d3');shade.addColorStop(.48,'#eef6f9');shade.addColorStop(1,'#b4ceda')
  x.fillStyle=shade;x.fillRect(0,0,W,H)
  x.strokeStyle='#61869b88';x.lineWidth=1.5;x.beginPath()
  function triangle(a:number,b:number,d:number,X:number,Y:number,s:number){
    const hi=Math.max(a,b,d)
    for(let h=Math.ceil(Math.min(a,b,d)/20)*20;h<hi;h+=20){
      if((a>h)!==(b>h))x.moveTo(X+s*(h-a)/(b-a),Y)
      else x.moveTo(X,Y+s*(h-a)/(d-a))
      if((b>h)!==(d>h))x.lineTo(X+s*(h-d)/(b-d),Y+s*(h-b)/(d-b))
      else x.lineTo(X,Y+s*(h-a)/(d-a))
    }
  }
  for(let Y=0;Y<H+step;Y+=step){
    let prev=0
    for(let i=0;i<cols;i++){
      const X=i*step,above=row[i],h=Math.max(16,land.h(cx+(X-W/2)/k,cz-(Y-H/2)/k))
      if(i && Y){
        triangle(prev,above,row[i-1],X-step,Y-step,step)
        triangle(h,row[i-1],above,X,Y,-step)
      }
      prev=above;row[i]=h
    }
  }
  x.stroke()
}
const DIR = ['北', '東北', '東', '東南', '南', '西南', '西', '西北']
export const dirName = (a: number) => DIR[((Math.round(a / 0.785398) % 8) + 8) % 8]
export const far = (d: number) => (d < 995 ? `${Math.round(d / 10) * 10} 公尺` : `${(d / 1000).toFixed(1)} 公里`)
const poly = (x: C2, L: [number, number][]) => { x.beginPath(); for (const [a, b] of L) x.lineTo(a, b); x.closePath() }
const plane = (x: C2, s: number, fill: string, edge: string) => { x.beginPath(); x.moveTo(0, -s); x.lineTo(s * 0.72, s * 0.78); x.lineTo(0, s * 0.36); x.lineTo(-s * 0.72, s * 0.78); x.closePath(); x.lineWidth = s * 0.34; x.lineJoin = 'round'; x.strokeStyle = edge; x.stroke(); x.fillStyle = fill; x.fill() }
/** 小地圖的外殼：底圖只在離開範圍或縮放變多時才重畫，平常只轉動和平移；標記是疊在上面的小圖形 */
export const MINI = `<span class="mm"><canvas id="mini" width="440" height="440"></canvas></span><svg class="mo" viewBox="0 0 104 104"><circle cx="52" cy="52" r="49.500" fill="none" stroke="rgba(230,240,244,.55)" stroke-width="1.500"/><path d="M52 44.600L57.300 57.700L52 54.600L46.700 57.700z" fill="#fff" stroke="#0c1a21" stroke-width="2.500" stroke-linejoin="round" paint-order="stroke"/></svg><svg class="mk0 home" viewBox="0 0 28 28"><circle cx="14" cy="14" r="13" fill="#0c1a21"/><path d="M14 4L24 13H21V22H7V13H4z" fill="#ffd98a"/></svg><i class="mk0 aim"></i><b class="mk0 nn">北</b>`
const HALF = 48 // 半徑（介面像素），對應目前範圍 R 公尺
export class MiniMap {
  private R = 700; private Rd = 0; private cx = 0; private cz = 0; private sig = -1; private age = 0; private base: Mover; private home: Mover; private aim: Mover; private n: Mover
  constructor(private x: C2, root: HTMLElement) { const q = (s: string) => root.querySelector(s) as HTMLElement; this.base = new Mover(q('#mini')); this.home = new Mover(q('.home')); this.aim = new Mover(q('.aim')); this.n = new Mover(q('.nn')) }
  reset() { this.Rd = 0 }
  /** 機頭永遠朝上，範圍依目標遠近自動縮放 */
  draw(g: Game, dt: number): void {
    const f = g.fl, p = f.pos, h = f.heading, s = Math.sin(h), c = Math.cos(h), at = g.goalNow, d = at ? Math.hypot(at.x - p.x, at.z - p.z) : 500; this.R = g.wash ? (g.wash.snow ? 165 : 68) : this.Rd ? damp(this.R, clamp(d * 1.3, 240, 1100), 2.2, dt) : clamp(d * 1.3, 240, 1100); this.age += dt
    let n = g.wash ? 1+g.wash.n : g.chart ? 1000 : 0; for (const v of g.victims) if (v.found && v.state === 'wait') n++; const q = this.Rd / this.R, k0 = HALF / (this.Rd || 1)
    if (!this.Rd || q > 1.3 || q < 0.75 || Math.hypot(p.x - this.cx, p.z - this.cz) > this.Rd * 2.29 - this.R * 1.05 || n !== this.sig || (n && this.age > 4)) { this.sig = n; this.age = 0; this.Rd = this.R; this.cx = p.x; this.cz = p.z; this.paint(g); return this.draw(g, 0) }
    // 先平移、再縮放、最後轉到機頭朝上；CSS 由右往左套
    const sc = this.Rd / this.R, ox = -(p.x - this.cx) * k0 * sc, oy = (p.z - this.cz) * k0 * sc; this.base.at(ox * c + oy * s, -ox * s + oy * c, -h, sc)
    const port=g.wash && !g.wash.snow ? g.wash : null
    this.pin(this.home, (port?.dock.x ?? 0)-p.x, (port?.dock.z ?? 0)-p.z, s, c, 43); const dest = port ? port.raft : at; this.aim.show(!!dest); if (dest) this.pin(this.aim, dest.x - p.x, dest.z - p.z, s, c, 44); this.n.at(-s * 44, -c * 44)
  }
  private pin(m: Mover, a: number, b: number, s: number, c: number, r: number) { const k = HALF / this.R; let u = (a * c - b * s) * k, v = -(a * s + b * c) * k; const l = Math.hypot(u, v); if (l > r) { u *= r / l; v *= r / l } m.at(u, v) }
  /** 北方朝上的底圖：海、島、港都、風場、平台、搜索範圍、看到的人 */
  private paint(g: Game) {
    const x = this.x, S = 440, m = S / 2, k = m / (this.Rd * 2.29), X = (a: number) => m + (a - this.cx) * k, Z = (b: number) => m - (b - this.cz) * k; x.fillStyle = '#0c2836'; x.fillRect(0, 0, S, S)
    const st = this.R > 520 ? 500 : 100, r = this.Rd * 2.3; x.strokeStyle = 'rgba(190,220,230,.15)'; x.lineWidth = 2; x.beginPath(); for (let i = Math.ceil((this.cx - r) / st) * st; i < this.cx + r; i += st) { x.moveTo(X(i), 0); x.lineTo(X(i), S) } for (let i = Math.ceil((this.cz - r) / st) * st; i < this.cz + r; i += st) { x.moveTo(0, Z(i)); x.lineTo(S, Z(i)) } x.stroke()
    x.fillStyle = '#8f9a72'; x.strokeStyle = '#d9d2a4'; x.beginPath(); for (const [a, b] of isle()) x.lineTo(X(a), Z(b)); x.closePath(); x.fill(); x.stroke(); x.fillStyle = '#7f8688'; for (const [a, b, e, q] of CITY) x.fillRect(X(a), Z(q), (e - a) * k, (q - b) * k)
    if (g.valley && inValley({ x: this.cx, z: this.cz }, this.Rd * 2.3)) { if(g.wash?.snow)snowMap(x,g,k,this.cx,this.cz);else vale(x, X, Z, k, '#5f7350', '#a9b58a', '#1d4a5e', '#77865f'); const c = g.valley.camp, q = Math.max(7, 14 * k); x.fillStyle = '#f1ede0'; x.beginPath(); x.arc(X(c.x), Z(c.z), q, 0, 7); x.fill() } x.fillStyle = '#e9eef0'; for (const p of FARM) { x.beginPath(); x.arc(X(p.x), Z(p.z), 4, 0, 7); x.fill() } { const q = Math.max(6, 24 * k); x.fillStyle = '#ffcf5a'; x.fillRect(X(RIGAT.x) - q, Z(RIGAT.z) - q, q * 2, q * 2) }
    if (g.wash) {
      x.fillStyle=g.wash.snow ? '#ad411b' : '#f47437'
      for (let i=g.wash.n+(g.wash.snow ? 0 : 1);i<3;i++) { const a=g.wash.sites[i]; x.fillRect(X(a.x)-5,Z(a.z)-5,10,10) }
      if (!g.wash.snow) {
        x.fillStyle='#72f4c0'
        x.fillRect(X(g.wash.dock.x)-15,Z(g.wash.dock.z)-12,30,7)
      }
    }
    const C = g.chart; if (C) { const e = X(C.lkp.x + C.cur.x * 60 * C.mins), q = Z(C.lkp.z + C.cur.z * 60 * C.mins); x.strokeStyle = '#ff8f78'; x.lineWidth = 3; x.beginPath(); x.moveTo(X(C.lkp.x), Z(C.lkp.z)); x.lineTo(e, q); x.stroke(); x.beginPath(); x.arc(e, q, C.r * k, 0, 7); x.fillStyle = 'rgba(255,110,80,.16)'; x.fill(); x.stroke() }
    x.fillStyle = '#6fe0a0'; for (const v of g.victims) if (v.found && v.state === 'wait') { x.beginPath(); x.arc(X(v.pos.x), Z(v.pos.z), 5.5, 0, 7); x.fill() }
  }
}
/** 大海圖：北方朝上。near＝放大到目前位置附近 */
export function seaMap(x: C2, g: Game, near: boolean, pick = false, wide = false): (a: number, b: number) => [number, number] {
  const wind=pick ? null : g.wash, center=wind?.sites[wind.snow ? 1 : 0]
  const W = x.canvas.width, H = x.canvas.height, f = g.fl.pos, open = pick ? wide : !!g.valley?.root.isEnabled(), hill = !pick && open, C = pick ? null : g.chart, k = wind ? (wind.snow ? near ? 3.6 : 1.68 : near ? 10 : 6.4) : near ? 0.6 : hill ? 0.30 : open ? 0.178 : 0.229, ox = wind ? near ? f.x : center!.x : near ? (C ? C.lkp.x + C.cur.x * 30 * C.mins : f.x) : pick ? (wide ? -430 : 340) : hill ? VALLEY.x + 760 : 230, oz = wind ? near ? f.z : center!.z+(wind.snow ? 0 : 20) : near ? (C ? C.lkp.z + C.cur.z * 30 * C.mins : f.z) : hill ? VALLEY.z + 330 : pick && wide ? -720 : -290, kx = pick ? (wide ? Math.max(k, W * 0.42 / 1950) : Math.max(k, W * 0.40 / 1300)) : k, X = (a: number) => W / 2 + (a - ox) * kx, Z = (b: number) => H / 2 - (b - oz) * k
  const T = (t: string, a: number, b: number, c = '#1b3441', px = 27, w = 600) => { x.font = `${w} ${px}px "Microsoft JhengHei",system-ui`; x.lineWidth = 6; x.strokeStyle = 'rgba(217,226,222,.85)'; x.lineJoin = 'round'; x.strokeText(t, a, b); x.fillStyle = c; x.fillText(t, a, b) }
  x.textBaseline = 'middle'; x.textAlign = 'center'; x.fillStyle = '#cfdcdb'; x.fillRect(0, 0, W, H); const st = wind ? wind.snow ? 50 : 20 : near ? 200 : 500; x.strokeStyle = 'rgba(40,80,95,.20)'; x.lineWidth = 1.5; x.beginPath(); for (let i = Math.floor(Math.min(ox-W/(2*kx),oz-H/(2*k))/st)*st; i <= Math.max(ox+W/(2*kx),oz+H/(2*k)); i += st) { x.moveTo(X(i), 0); x.lineTo(X(i), H); x.moveTo(0, Z(i)); x.lineTo(W, Z(i)) } x.stroke()
  x.strokeStyle = '#6b6847'; x.lineWidth = 3; x.fillStyle = '#c2b98c'; { // 淺水等深線：島、岸、礁石周圍一圈一圈變淡
    const rim = (d: () => void) => { x.save(); x.lineJoin = 'round'; for (const w of [150, 96, 48]) { x.lineWidth = w * (near ? 1.6 : 1); x.strokeStyle = 'rgba(247,250,240,.30)'; d(); x.stroke() } x.restore() }
    rim(() => poly(x, isle().map(([a, b]) => [X(a), Z(b)]))); rim(() => { x.beginPath(); for (const [a, b, e, q] of CITY) x.rect(X(a), Z(q), (e - a) * kx, (q - b) * k) }); rim(() => { x.beginPath(); x.arc(X(-440), Z(560), 6, 0, 7) })
  }
  if (open) { if(wind?.snow)snowMap(x,g,k,ox,oz);else vale(x, X, Z, k, '#9fae86', '#6b6847', '#7fa9b5', '#c9c79b'); if (!pick && g.valley) { const c = g.valley.camp; x.fillStyle = '#0c7a4a'; x.beginPath(); x.arc(X(c.x), Z(c.z), 9, 0, 7); x.fill(); T('營地', X(c.x), Z(c.z) - 30) } } x.strokeStyle = '#6b6847'; x.lineWidth = 3; x.fillStyle = '#c2b98c'; poly(x, isle().map(([a, b]) => [X(a), Z(b)])); x.fill(); x.stroke(); x.fillStyle = '#b9b3a4'; for (const [a, b, e, q] of CITY) { x.fillRect(X(a), Z(q), (e - a) * kx, (q - b) * k); x.strokeRect(X(a), Z(q), (e - a) * kx, (q - b) * k) }
  const hx = clamp(X(f.x), 26, W - 26), hy = clamp(Z(f.z), 26, H - 26); const tg = pick ? null : g.goalAt?.() ?? null; if (!pick && !wind) for (const [n, a, b] of SEAS) if ((Math.abs(X(a) - hx) > 125 || Math.abs(Z(b) - hy) > 78) && !(tg && Math.abs(X(a) - X(tg.x)) < 100 && Math.abs(Z(b) - Z(tg.z)) < 46)) T(n, X(a), Z(b), '#4d7280', near ? 30 : 27) // 名字會被「你在這裡」蓋住就不寫，旁邊的文字會說
  x.strokeStyle = '#1b3441'; x.lineWidth = 3; for (const p of FARM) { const a = X(p.x), b = Z(p.z), r = near ? 13 : 8; x.beginPath(); for (let i = 0; i < 3; i++) { const q = i * 2.0944; x.moveTo(a, b); x.lineTo(a + Math.sin(q) * r, b - Math.cos(q) * r) } x.stroke() } if (!pick) T('離岸風場', X(1130), Z(near ? 440 : 700)); { const r = near ? 18 : 10; x.fillStyle = '#e0a21c'; x.fillRect(X(RIGAT.x) - r, Z(RIGAT.z) - r, r * 2, r * 2); x.strokeRect(X(RIGAT.x) - r, Z(RIGAT.z) - r, r * 2, r * 2) } if (!pick) { T('海神平台', X(RIGAT.x), Z(RIGAT.z) + 36); if (near || Math.hypot(f.x, f.z) > 330) T('基地', X(0), Z(0) - (near ? 76 : 40)) } { const a = X(cx), b = Z(cz) + (near ? 30 : 14); x.fillStyle = '#0c7a4a'; x.fillRect(a - 4, b - 12, 8, 24); x.fillRect(a - 12, b - 4, 24, 8); if (!pick) T('港都醫院', a, b + 32) }
  if (pick) return (a, b) => [X(a) / W, Z(b) / H] // 選任務：只要底圖，圖釘由介面疊上去
  if (wind) {
    for (let i=0;i<3;i++) {
      const saved=i<wind.n, p=wind.snow || i>wind.n ? wind.sites[i] : saved ? wind.dock : wind.raft
      const a=X(p.x)+(saved && !wind.snow ? 26*(i-1) : 0), b=Z(p.z)
      x.fillStyle=saved ? '#107457' : '#bf5019'
      if (wind.snow) { x.beginPath(); x.moveTo(a-15,b); x.lineTo(a,b-13); x.lineTo(a+15,b); x.fill(); x.fillRect(a-11,b,22,13) }
      else { x.beginPath(); x.arc(a,b,10,0,7); x.fill() }
    }
    if(!wind.snow) {
      const a=X(wind.dock.x), b=Z(wind.dock.z+8)
      x.fillStyle='#107457'; x.fillRect(a-64,b-16,128,32)
      x.fillStyle='#fff'; x.fillRect(a-10,b-3,20,6); x.fillRect(a-3,b-10,6,20)
      x.strokeStyle='#107457'; x.lineWidth=3; x.setLineDash([6,9]); x.beginPath()
      x.moveTo(X(wind.raft.x),Z(wind.raft.z)); x.lineTo(a,b+16); x.stroke(); x.setLineDash([])
    }
  }
  if (g.track.length > 3) { x.strokeStyle = 'rgba(20,90,130,.75)'; x.lineWidth = 4; x.setLineDash([10, 8]); x.beginPath(); for (let i = 0; i < g.track.length; i += 2) x.lineTo(X(g.track[i]), Z(g.track[i + 1])); x.stroke(); x.setLineDash([]) }
  if (C) { const ex = C.lkp.x + C.cur.x * 60 * C.mins, ez = C.lkp.z + C.cur.z * 60 * C.mins, lx = X(C.lkp.x), lz = Z(C.lkp.z); x.strokeStyle = '#b3321c'; x.lineWidth = 4; x.beginPath(); x.moveTo(lx, lz); x.lineTo(X(ex), Z(ez)); x.stroke(); if (near) for (let m = 5; m <= C.mins; m += 5) { const a = X(C.lkp.x + C.cur.x * 60 * m), b = Z(C.lkp.z + C.cur.z * 60 * m); x.beginPath(); x.arc(a, b, 5, 0, 7); x.fillStyle = '#b3321c'; x.fill(); if (m % 10 === 0) T(m + ' 分', a + 30, b + 28, '#8c2613', 24) } x.fillStyle = 'rgba(200,60,30,.14)'; x.beginPath(); x.arc(X(ex), Z(ez), C.r * k, 0, 7); x.fill(); x.stroke(); x.lineWidth = 6; x.beginPath(); x.moveTo(lx - 11, lz - 11); x.lineTo(lx + 11, lz + 11); x.moveTo(lx + 11, lz - 11); x.lineTo(lx - 11, lz + 11); x.stroke(); T('最後座標', lx, lz + 34, '#8c2613') }
  for (const v of g.victims) if (v.found && v.state === 'wait') { x.fillStyle = '#0c7a4a'; x.beginPath(); x.arc(X(v.pos.x), Z(v.pos.z), 9, 0, 7); x.fill() }
  const at = g.goalAt?.() ?? null, a = clamp(X(f.x), 26, W - 26), b = clamp(Z(f.z), 26, H - 26); if (at && !(C && !near)) { const p = clamp(X(at.x), 24, W - 24), q = clamp(Z(at.z), 24, H - 24); x.strokeStyle = 'rgba(214,92,16,.8)'; x.lineWidth = 4; x.setLineDash([4, 9]); x.beginPath(); x.moveTo(a, b); x.lineTo(p, q); x.stroke(); x.setLineDash([]); x.save(); x.translate(p, q); x.rotate(0.7854); x.fillStyle = '#ef6c1a'; x.strokeStyle = '#fff'; x.lineWidth = 4; x.fillRect(-12, -12, 24, 24); x.strokeRect(-12, -12, 24, 24); x.restore(); const dd = Math.hypot(at.x - f.x, at.z - f.z); if (dd > 60) T(far(dd), clamp(p, 90, W - 90), q + (q > H - 80 ? -34 : 38), '#a4420a', 30, 800) }
  x.fillStyle = 'rgba(20,110,190,.18)'; x.beginPath(); x.arc(a, b, 34, 0, 7); x.fill(); x.save(); x.translate(a, b); x.rotate(g.fl.heading); plane(x, 21, '#0f6fc0', '#fff'); x.restore(); const up = b > 110 && !(at && Math.abs(X(at.x) - a) < 130 && Z(at.z) < b && b - Z(at.z) < 90); if (!wind) T('你在這裡', clamp(a, 80, W - 80), b + (up ? -48 : 50), '#0b4f8a', 32, 800)
  x.strokeStyle = '#1b3441'; x.lineWidth = 4; const L = wind ? wind.snow ? 50 : 20 : near ? 200 : 500; x.beginPath(); x.moveTo(26, H - 24); x.lineTo(26 + L * k, H - 24); x.stroke(); T(`${L} 公尺`, 26 + L * k / 2, H - 46, '#1b3441', 23); T('北', W - 40, H - 34, '#1b3441', 30, 800); x.beginPath(); x.moveTo(W - 40, H - 84); x.lineTo(W - 30, H - 56); x.lineTo(W - 50, H - 56); x.fillStyle = '#1b3441'; x.fill()
  return (a, b) => [X(a) / W, Z(b) / H]
}
/** 位置說明（給報讀與測試用，畫面上不顯示） */
export function whereText(g: Game): string {
  const f = g.fl.pos, at = g.goalAt?.() ?? null
  const d0 = Math.hypot(f.x, f.z), o = `你在${areaAt(f)}${d0 > 160 ? `，基地在${dirName(Math.atan2(-f.x, -f.z))}方 ${far(d0)}` : ''}`; if (!at) return o; const d = Math.hypot(at.x - f.x, at.z - f.z); return d < 60 ? o + '。目標就在附近' : `${o}。目標在${dirName(Math.atan2(at.x - f.x, at.z - f.z))}方 ${far(d)}`
}
