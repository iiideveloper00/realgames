// 生存模擬：氧氣、電力、水、溫度互相牽動。純邏輯、不碰畫面，單元測試直接測這裡。
// 單位：電力 kW、電量 kWh、水 L、氧氣 kg、溫度 °C、時間為火星時。
export type ModKind = 'hab' | 'solar' | 'oxy' | 'battery' | 'greenhouse' | 'tower' | 'shop' | 'dome'
export type SysId = 'heat' | 'oxy' | 'green' | 'tower' | 'charge'
export interface Mod { id: number; kind: ModKind; x: number; z: number; yaw: number; linked: boolean; ok: boolean; dust: number; built: number }
export interface Sim {
  mods: Mod[]; nextId: number
  battery: number; water: number; o2: number; food: number; habT: number; greenT: number
  on: Record<SysId, boolean>
  suitO2: number; suitPow: number; suitT: number; health: number     // 0..1（體溫 °C）
  grow: number; planted: boolean; plantHealth: number
  gen: number; load: number; dead: SysId[]                            // 上一步結果，給介面看
  up: Record<string, number>
  crop?: [number, number]; tree?: number                              // 溫室兩排各種什麼；圓頂裡那棵樹長多大
}
export const PANEL_KW = 3.2, WATER_PER_O2 = 1.125      // 電解：1.125 kg 水 → 1 kg 氧 + 0.125 kg 氫
export const LOADS: Record<SysId, number> = { heat: 1.1, oxy: 1.5, green: 1.4, tower: .5, charge: .9 }
export const newSim = (): Sim => ({
  mods: [{ id: 1, kind: 'hab', x: 0, z: 0, yaw: 0, linked: true, ok: true, dust: .2, built: 1 }, { id: 2, kind: 'oxy', x: 6.4, z: -4.6, yaw: .5, linked: true, ok: false, dust: .3, built: 1 }],
  nextId: 3, battery: 2.2, water: 6, o2: .5, food: 0, habT: 17, greenT: 15, on: { heat: true, oxy: true, green: true, tower: true, charge: true },
  suitO2: .42, suitPow: .8, suitT: 36.6, health: 1, grow: 0, planted: false, plantHealth: 1, gen: 0, load: 0, dead: [], up: {},
})
export const cap = (s: Sim) => 5 + 9 * s.mods.filter(m => m.kind === 'battery' && m.linked).length
export const waterCap = 220, o2Cap = 12
export interface Env { sunY: number; direct: number; storm: number; outT: number; charging: boolean; inHab: boolean; nearO2: boolean; exert: number }
/** 火星地表氣溫：午後約 -15 °C，黎明前約 -85 °C（中緯度夏季） */
export const outTemp = (hour: number, storm = 0) => { const p = Math.cos((hour - 14) / 24 * Math.PI * 2), clear = -50 + 35 * p; return clear * (1 - storm * .5) + -46 * storm * .5 }
export const panelKW = (m: Mod, e: Env, s: Sim) => e.sunY <= 0 ? 0 : PANEL_KW * (1 + .25 * (s.up.panel ?? 0)) * (e.direct * Math.min(1, e.sunY * 1.25 + .12) + .05 * e.sunY) * (1 - m.dust * .93)
/** dt 以火星時計 */
export function stepSim(s: Sim, e: Env, dt: number) {
  const has = (k: ModKind) => s.mods.some(m => m.kind === k && m.linked && m.ok && m.built >= 1)
  let gen = 0
  for (const m of s.mods) {
    if (m.kind === 'solar') { if (m.linked && m.built >= 1) gen += panelKW(m, e, s); m.dust = Math.min(1, m.dust + dt * (.004 + e.storm * .10)) }
    else m.dust = Math.min(.8, m.dust + dt * (.001 + e.storm * .02))
  }
  const cold = Math.max(0, (18 - e.outT) / 70)
  const want: [SysId, number][] = []
  if (s.on.heat) want.push(['heat', LOADS.heat * (.35 + cold)])
  if (has('oxy') && s.on.oxy && s.o2 < o2Cap && s.water > 0) want.push(['oxy', LOADS.oxy])
  if (has('greenhouse') && s.on.green) want.push(['green', LOADS.green * (.45 + cold * .8)])
  if (has('tower') && s.on.tower) want.push(['tower', LOADS.tower])
  if (e.charging && s.on.charge) want.push(['charge', LOADS.charge])
  const load = want.reduce((a, w) => a + w[1], 0), net = (gen - load) * dt, avail = s.battery + gen * dt
  const f = load * dt <= 0 ? 1 : Math.min(1, avail / (load * dt)), alive = f > .35   // 供電比例不足就全部跳電
  s.battery = Math.max(0, Math.min(cap(s), s.battery + (alive ? net : gen * dt))); s.gen = gen; s.load = alive ? load : 0
  s.dead = alive ? [] : want.map(w => w[0]); const run = (k: SysId) => alive && want.some(w => w[0] === k)
  if (run('oxy')) { const w = Math.min(s.water, .95 * dt * (1 + .4 * (s.up.oxy ?? 0))); s.water -= w; s.o2 = Math.min(o2Cap, s.o2 + w / WATER_PER_O2) }
  const relax = (T: number, target: number, tau: number) => T + (target - T) * (1 - Math.exp(-dt / tau))
  s.habT = relax(s.habT, run('heat') ? 21 : e.outT, run('heat') ? 1.6 : 11)
  if (has('greenhouse')) {
    s.greenT = relax(s.greenT, run('green') ? 22 : e.outT, run('green') ? 1 : 6)
    if (s.planted) {
      const light = run('green') ? 1 : Math.max(0, e.sunY) * e.direct, w = Math.min(s.water, .16 * dt * (.3 + s.grow)); s.water -= w
      const good = light * (s.greenT > 8 ? 1 : 0) * (w > 0 ? 1 : 0); s.grow = Math.min(1, s.grow + dt * .058 * good * (.4 + .6 * s.plantHealth))
      if (s.greenT < 2) s.plantHealth = Math.max(0, s.plantHealth - dt * .16 * Math.min(1, (2 - s.greenT) / 12)); else if (good) s.plantHealth = Math.min(1, s.plantHealth + dt * .05)
      if (good) s.o2 = Math.min(o2Cap, s.o2 + dt * .02 * s.grow)      // 光合作用補一點氧
    }
  }
  return { run, net }
}
/** 太空衣（dt 以真實秒計）：在外面耗氧耗電，回基地補充 */
export function stepSuit(s: Sim, e: Env, dt: number) {
  const o2max = 1 + .5 * (s.up.tank ?? 0)
  if (e.inHab || e.nearO2) {
    const need = Math.min(o2max - s.suitO2, dt * .16), kg = need * .9
    if (need > 0 && s.o2 > 0) { const g = Math.min(s.o2, kg); s.o2 -= g; s.suitO2 += g / .9 }
    s.suitPow = Math.min(1, s.suitPow + dt * .12)
  } else { s.suitO2 = Math.max(0, s.suitO2 - dt * (.00135 + .0012 * e.exert)); s.suitPow = Math.max(0, s.suitPow - dt * (.0009 + Math.max(0, -e.outT - 40) * .00003)) }
  const tgt = e.inHab ? 36.7 : s.suitPow > 0 ? 36.6 : 28; s.suitT += (tgt - s.suitT) * Math.min(1, dt * (s.suitPow > 0 || e.inHab ? .1 : .012))
  let d = 0; if (s.suitO2 <= 0) d += 1 / 22; if (s.suitT < 33) d += 1 / 60
  s.health = Math.max(0, Math.min(1, d ? s.health - d * dt : s.health + dt * .05))
}
