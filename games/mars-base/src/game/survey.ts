import { Vector3 } from '@babylonjs/core/Maths/math.vector'
import type { Game, Spot } from './game'
import type { Step } from './story'

// 自由模式的出勤單，不佔主線關卡編號。沿途只用既有的地表科學點。
const sites = ['cross', 'pebble', 'probe', 'mud']
const home = new Vector3(0, 0, -6.7)
const car = (g: Game) => g.rover.root.absolutePosition
const dest = (g: Game) => {
  const id = surveySite(g)
  if (id) for (const site of g.sites) if (site.d.id === id) return site.pos
  home.y = g.w.terrain.height(home.x, home.z)
  return home
}
export const surveySite = (g: Game) => sites[g.S.flags.survey - 1]
const homeward = (g: Game) => g.S.flags.survey > sites.length
const board = (g: Game) => g.mode === 'walk' && !g.S.flags.parked
const target = (g: Game) => board(g) || g.S.flags.sample && g.mode === 'walk' ? car(g) : dest(g)
const symbol = (g: Game) => board(g) ? 'wheel' : g.S.flags.sample && g.mode === 'walk' ? 'box' : homeward(g) ? 'home' : 'scan'
const range = (g: Game) => {
  const a = car(g), b = dest(g)
  return Math.hypot(a.x - b.x, a.z - b.z)
}

const HELP_AFTER = 40
const approach = (speed: number) => Math.max(13, 10 + speed * speed / 12)
export const nearParking = (g: Game) => range(g) <= approach(g.rover.horizontalSpeed)
const helped = (g: Game) => g.S.flags.waitPark > HELP_AFTER
const grounded = (g: Game) => !g.rover.landing && g.rover.air <= 2 && g.rover.up.y > .6
export const safeExit = (g: Game) => g.rover.horizontalSpeed < 2.2 && grounded(g)
const stable = (g: Game) => safeExit(g) && (helped(g) || g.rover.horizontalSpeed < 1.4)
export const parkingWait = (g: Game) => range(g) <= 13 && (!g.S.flags.parked || !stable(g))
export const needsRight = (g: Game) => !grounded(g) && g.rover.horizontalSpeed < 2.2 &&
  (range(g) <= 13 ? helped(g) : g.S.flags.stuckSlope >= 4)
// 玩家按救援才移車。避開站點中心，沿平緩地面重新落地，仍須實際停穩。
export function recoverParking(g: Game) {
  delete g.S.flags.stuckSlope
  if (range(g) > 13) { g.rover.right(); g.hud.assisting(); return }
  const target = dest(g), T = g.w.terrain, p = new Vector3()
  let slope = Infinity, yaw = 0
  for (let i = 0; i < 16; i++) {
    const a = i * Math.PI / 8, x = target.x - Math.sin(a) * 7, z = target.z - Math.cos(a) * 7
    const y = T.height(x, z)
    if (!g.w.rocks.free(x, z, 2.5) || g.S.sim.mods.some(m => (m.x - x) ** 2 + (m.z - z) ** 2 < 49)) continue
    let rise = 0
    for (const dx of [-2, 2]) for (const dz of [-2, 2]) rise = Math.max(rise, Math.abs(T.height(x + dx, z + dz) - y))
    if (rise < slope) { slope = rise; yaw = a; p.set(x, y + 1.1, z) }
  }
  if (slope < Infinity) g.rover.teleport(p, yaw)
  else g.rover.right()
  g.hud.assisting()
}

export function clearSurvey(f: Record<string, number>) {
  delete f.survey; delete f.settling
  delete f.parked; delete f.sample; delete f.parking; delete f.waitPark; delete f.stuckSlope
}

export function setSurvey(g: Game, active: boolean) {
  clearSurvey(g.S.flags)
  if (active) g.S.flags.survey = 1
  g.wpt = null
  g.hud.gesture(''); g.hud.gauge(null)
}

function work(g: Game): Spot[] {
  const f = g.S.flags, loading = !!f.sample, last = homeward(g)
  if (!f.parked || g.cave.on || g.trip.on) return []
  return [{
    id: loading ? 'loadSample' : last ? 'deliver' : 'collect', pri: 4,
    p: () => loading ? car(g) : dest(g), r: loading ? 3.8 : 3.4,
    label: loading ? '裝車' : last ? '交樣' : '採樣', icon: loading ? 'box' : last ? 'home' : 'scan',
    hold: loading ? .8 : 1.8, ok: () => !!f.parked && !g.rover.driven && stable(g) && range(g) <= 14,
    run: () => {
      if (last) return g.deliverSurvey()
      if (loading) {
        f.survey++; delete f.sample; delete f.parked; delete f.parking; delete f.waitPark; delete f.stuckSlope
        g.rover.gain(.15)
      } else f.sample = 1
      g.snd.ok()
      g.checkpoint()
    },
  }]
}

export const SURVEY: Step = {
  id: 'survey', m: 10, t: '地質接力', i: 'scan', gentle: .5,
  s: g => Math.min(sites.length, g.S.flags.survey - 1) + '/' + sites.length,
  at: target, mi: symbol, spots: work,
  enter: (g, resume) => { if (!resume) g.hud.award(['wheel', 'brake', 'scan', 'box']) },
  tick: (g, dt) => {
    const f = g.S.flags
    if (g.mode !== 'drive' && !f.parked && f.parking === undefined) return
    const d = range(g)
    if (g.mode === 'drive' && d > 13 && !grounded(g) && g.rover.horizontalSpeed < 2.2) f.stuckSlope = (f.stuckSlope ?? 0) + dt
    else if (f.stuckSlope) delete f.stuckSlope
    if (f.parked && g.rover.landing) {
      f.settling = (f.settling ?? 0) + dt
      if (f.settling < 3) return
    }
    delete f.settling
    if (f.parked && (d > 14 || !stable(g))) { delete f.parked; delete f.parking }
    if (g.mode !== 'drive' || g.rover.flipped > .5 || f.parked) {
      if (f.parking !== undefined) { delete f.parking; g.hud.gauge(null); g.hud.gesture('') }
      return
    }
    const speed = g.rover.horizontalSpeed
    if (d > approach(speed)) {
      if (f.parking !== undefined) { delete f.parking; g.hud.gesture(''); g.hud.gauge(null) }
      return
    }
    f.waitPark = (f.waitPark ?? 0) + dt
    const help = f.waitPark > HELP_AFTER
    if (help && f.waitPark - dt <= HELP_AFTER) g.hud.assisting()
    const v = Math.min(1, speed / 8), limit = help ? 2.2 : 1.4
    const inside = d <= (help ? 13 : 10), contact = inside && grounded(g), eligible = contact && speed < limit
    const rescue = help && inside && !contact && speed < limit
    f.parking = eligible ? (f.parking ?? 0) + dt : 0
    g.hud.gauge({ html: '', v, eligible, lo: 0, hi: contact ? limit / 8 : 0, p: Math.min(1, f.parking / (help ? .25 : 1)) })
    g.hud.gesture(rescue ? 'hold' : speed >= limit || eligible ? 'jump' : '', rescue ? 'tap' : 'press')
    if (f.parking >= (help ? .25 : 1)) {
      f.parked = 1
      delete f.parking; g.hud.gauge(null); g.hud.gesture(''); g.snd.beep()
    }
  },
  done: () => false, // 交樣存妥後才切回自由探索
}
