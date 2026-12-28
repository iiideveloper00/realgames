import type { Save } from './save'

export type Leg = 1 | 2
export const padRadius = 2.4
export interface Stick { x: number; z: number; lift: number }
export interface FlightLog { run?: Flight; pad?: number; lake?: number; date?: string; daily?: number; history?: Record<string,number> }
export interface Flight {
  leg: Leg; day: string; i: number; time: number; power: number; clean: number
  x: number; y: number; z: number; vx: number; vy: number; vz: number
  brake: number; lifted: boolean; moved: boolean; braked: boolean; down: boolean; assisted: boolean
}
export const launch = (leg: Leg, day = ''): Flight => ({
  leg, day, i: 0, x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, time: 0, power: 230, clean: 0,
  brake: 0, lifted: false, moved: false, braked: false, down: false, assisted: false
})
const ridge = [[0,3,32],[-6,5,92],[7,3,156],[1,6,211],[0,0,267]]
const ice = [[0,4,38],[7,7,102],[-5,4,169],[-7,6,234],[5,3,300],[7,7,369],[-6,4,441],[5,6,508],[0,4,574]]
export function route(f: Flight) {
  const seed = f.day ? Date.parse(f.day) / 86400000 : 0
  return (f.leg === 1 ? ridge : ice).map(([x,y,z],i) => ({
    x: seed % 2 ? -x : x, y, z,
    gust: f.leg === 2 && i ? ((i+seed)%2 ? 1 : -1)*(2.8+seed%4*.25) : 0
  }))
}
export type Route = ReturnType<typeof route>
export const wind = (f: Flight, p: Route[number]) => p && p.z-f.z < 38 && p.z-f.z > 16 ? p.gust : 0
const clamp = (x: number, a: number, b: number) => Math.max(a,Math.min(b,x))
// 推力先改速度，鬆開仍有滑行距離。前後輸入不能取代升降或反推。
export function fly(f: Flight, path: Route, u: Stick, dt: number) {
  const p = path[f.i]
  if (!p || f.power <= 0) return
  f.time += dt
  if (f.leg === 2) f.power = Math.max(0, f.power-dt*(1+.12*Math.abs(u.lift)))
  const air = f.y > .15, drag = air ? .72 : 5
  f.vy += (u.lift*4.4 - f.vy*1.8)*dt
  f.vx += ((air ? u.x*3.5+wind(f,p)*(f.assisted ? .25 : 1) : 0)-drag*f.vx)*dt
  f.vz += ((air ? u.z*3.5 : 0)-drag*f.vz)*dt
  f.y = clamp(f.y+dt*f.vy,0,10)
  f.x = clamp(f.x+dt*f.vx,-11,11)
  f.z = clamp(f.z+dt*f.vz,Math.max(-3,p.z-80),p.z+5)
  if (!f.y || f.y===10) f.vy = 0
  if (Math.abs(f.x)===11) f.vx = 0
  if (f.z===p.z+5 || f.z===Math.max(-3,p.z-80)) f.vz = 0
  if (u.lift > .08 && f.y >= .45) f.lifted = true
  if (u.z > .2 && f.vz > .5) f.moved = true
  // 限第一圈附近，煞車要有實際減速，短碰一下或放開滑行都不算。
  if (f.moved && !f.braked && p.z-f.z < 13 && u.z*f.vz < -.12) {
    f.brake += Math.abs(u.z)*3.5*dt
    if (f.brake>=.42) f.braked=true
  } else if (!f.braked) f.brake=0
  const r = Math.hypot(f.x-p.x,f.z-p.z), dy = Math.abs(p.y-f.y)
  if (!p.y) f.down = r<=padRadius && (f.down || u.lift<-.2 && f.vy<0)
  const wide = f.assisted ? 1.5 : 1
  if (!f.moved || !f.lifted || !f.power) return
  if (!p.y) {
    if (!f.down || f.y > .1 || Math.hypot(f.vx,f.vz) > .85) return
  } else {
    if (r > 3.3*wide || dy > 2*wide) return
    if (f.leg === 1 && !f.i && (!f.braked || Math.abs(f.vz)>1.6)) return
  }
  if (Math.abs(f.x-p.x)<1.6 && dy<1 && (p.y || r<1.1)) f.clean++
  f.i++
}
export function rescueFlight(f: Flight, path: Route) {
  const p = path[f.i-1]
  Object.assign(f,{x:p?.x ?? 0,y:p?.y ?? 0,z:p?.z ?? 0,vx:0,vy:0,vz:0,brake:0,down:false,assisted:true,power:230})
}
export function grade(f: Flight) {
  return f.assisted ? 1 : 1 + Number(f.time < (f.leg===1 ? 105 : 177)) + Number(f.clean >= (f.leg===1 ? 4 : 7))
}
export function awardFlight(s: Save, f: Flight) {
  const log = s.flight!
  const key = f.day ? 'daily' : f.leg===1 ? 'pad' : 'lake'
  if (f.day && log.date !== f.day) {
    const history=log.history??={}
    if(log.date && log.daily) history[log.date]=log.daily
    log.date=f.day; log.daily=history[f.day]??0
  }
  const bonus = Math.max(0,grade(f)-(log[key] ?? 0))
  log[key] = (log[key] ?? 0)+bonus
  delete log.run
  s.sp += bonus
  return bonus
}

/** 依畫面方向飛行，系統沿下一個信標調整高度。 */
export function pilot(f:Flight,path:Route,x:number,z:number,dt:number,help:boolean) {
  const p=path[f.i]
  if(!p)return
  f.time+=dt
  const d=Math.hypot(p.x-f.x,p.z-f.z), moving=Math.hypot(x,z)>.04
  const y=p.y || (d<3?0:Math.min(4,d*.5))
  f.vy=clamp((y-f.y)*4,-5,5)
  f.y+=f.vy*dt
  const speed=Math.min(12,Math.max(3,d*2))
  f.vx=moving?x*speed+wind(f,p)*(help?.18:.55):0
  f.vz=moving?z*speed:0
  f.x=clamp(f.x+f.vx*dt,-11,11)
  f.z=clamp(f.z+f.vz*dt,Math.max(-3,p.z-81),p.z+6)
  f.lifted ||= f.y>.45
  f.moved ||= moving && f.vz>.4
  if(f.leg===2) f.power=Math.max(1,f.power-dt)
  if(d>(p.y?help?4:2.6:padRadius)||Math.abs(f.y-p.y)>(p.y?1.5:.15))return
  if(Math.abs(f.x-p.x)<1.6 && Math.abs(f.y-p.y)<1)f.clean++
  f.braked=true; f.down=!p.y
  f.vx=f.vz=f.vy=0
  f.i++
}
