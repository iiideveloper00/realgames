// 自動駕駛：確認每段都跑得完、時間合理、雨天會打滑、失控段救得回來
import { Sim } from '../src/physics.ts'
import { A, B, C, DN, SPUR, SPUR_AT, SAND_FROM, S1, S2, curveLimit, Path } from '../src/route.ts'
const KM = 3.6, L = { len: 7.2, mass: 15.5, name: 'loco' }, T = { len: 4.5, mass: 8, name: 't' }, K = { len: 8.7, mass: 7.5, name: 'c' }, X = { len: 6.7, mass: 8.5, name: 'x' }
const H = 1 / 60
function drive(sim: Sim, target: number, o: { log?: string, sandWhenSlip?: boolean, maxV?: number, tmax?: number, noFire?: boolean, full?: boolean } = {}) {
  let t = 0, slipT = 0, minP = 99, maxOver = 0, coal = 0, vmax = 0, lastCoal = 0, stall = 0; const dir = Math.sign(target - sim.s), D = () => (target - sim.s) * dir
  sim.rev = (dir * sim.facing) as 1 | -1
  while (t < (o.tmax ?? 900)) {
    const d = D(), v = Math.abs(sim.v); let lim = o.maxV ?? 15
    for (let a = 0; a < 120; a += 6) { const s = sim.s + dir * a; if (s > 0 && s < sim.path.len) lim = Math.min(lim, Math.sqrt((curveLimit(sim.path.at(sim.path.k, s)) * .97) ** 2 + 2 * .3 * a)) }
    lim = Math.min(lim, Math.sqrt(2 * .42 * Math.max(d - .5, 0))); const g = sim.path.at(sim.path.g, sim.s) * dir
    if (d < .35 || (d < 1.2 && v < .05)) { sim.reg = 0; sim.brake = 1; if (v < .03) break } else {
      const e = lim - v; sim.reg = e > 0 ? Math.min(o.full ? 1 : .95, .25 + e * .35 + Math.max(0, g) * 8) : 0; sim.brake = e < -.25 ? Math.min(1, -e * .45 + Math.max(0, -g) * 5) : 0; if (d < 6 && v < .4) { sim.reg = .35 + g * 8; sim.brake = 0 }
      if (sim.slip > .2) { slipT += H; if (o.sandWhenSlip && sim.sandLeft > 0) sim.sand = true; else sim.reg = .3 } else if (sim.reg > 0) sim.reg = Math.min(sim.reg, .93 * sim.mu() * 134000 / (43000 * Math.min(1, 7.4 / Math.max(.1, Math.abs(sim.v))) * Math.min(1.06, sim.P / 9.5))); if (sim.slip === 0) sim.sand = false
    }
    if (!o.noFire) { if (sim.bed < .62 && t - lastCoal > 1.1) { sim.coal(); coal++; lastCoal = t } sim.injector = sim.W < .35 || (sim.injector && sim.W < .6) }
    sim.step(H); t += H; minP = Math.min(minP, sim.P); maxOver = Math.max(maxOver, sim.over); vmax = Math.max(vmax, v); if (sim.derail) { console.log('DERAIL', sim.s); break } if (v < .02 && t > 20) { stall += H; if (stall > 15) { console.log('  STALL at', sim.s.toFixed(0)); break } }
  }
  console.log((o.log ?? '').padEnd(26), `t=${t.toFixed(0)}s s=${sim.s.toFixed(1)} err=${D().toFixed(2)} vmax=${(vmax * KM).toFixed(0)}km/h minP=${minP.toFixed(1)} P=${sim.P.toFixed(1)} W=${sim.W.toFixed(2)} coal=${coal} slip=${slipT.toFixed(1)}s sand=${sim.sandLeft.toFixed(2)} over=${maxOver.toFixed(2)} imp=${sim.impact.toFixed(2)}`); return t
}
const s = new Sim(); s.setup([L, T, K], A, 128); drive(s, 803, { log: 'M1 青竹→溪橋' }); drive(s, 1563, { log: 'M1 溪橋→石坎' })
s.setup([L, T, K, K], A, 1563); s.wet = .2; drive(s, 3638, { log: 'M2 石坎→霧杉' })
s.setup([L, T, K, K], A, 1563); s.wet = .35; drive(s, 3638, { log: 'M2 不加煤(應拋錨)', noFire: true, tmax: 420 })
s.setup([L, T, K, X], A, 3638); s.wet = 1; drive(s, S1 + 60, { log: 'M3 到折返一', sandWhenSlip: true }); s.flipPath(B); console.log('  B s', s.s.toFixed(1), 'tail', s.tail.toFixed(1), 'f', s.facing); drive(s, S2 + 40, { log: 'M3 倒退上坡', sandWhenSlip: true }); s.flipPath(C); console.log('  C s', s.s.toFixed(1), 'f', s.facing); drive(s, 1155, { log: 'M3 →巨檜 雨+撒砂', sandWhenSlip: true }); s.sandLeft = 1; drive(s, 2450, { log: 'M3 →破雲', sandWhenSlip: true }); s.wet = .1; drive(s, 3235, { log: 'M3 →雲頂' })
s.setup([L, T, K, X], C, 200); s.wet = 1; drive(s, 1155, { log: 'M3 雨不撒砂', tmax: 400 })
// 失控：手煞車點放＋撒砂 / 什麼都不做
for (const mode of ['pump', 'hold', 'none']) { s.setup([L, T, K, K], DN, 71); s.wet = 0; s.sandLeft = 1; drive(s, 900, { log: 'M4 正常下坡 ' + mode, maxV: 12 }); s.u.fill(9); s.airFail = true; s.brake = 0; s.reg = 0; let t = 0, vm = 0, ov = 0, on = true; while (t < 400 && s.s < SPUR_AT && !s.derail) { if (mode === 'pump') { if (s.handHeat > .55) on = false; if (s.handHeat < .15) on = true; const near = Math.abs(s.v) > 9.5; s.hand = on && near ? 1 : 0; s.sand = s.hand > 0 && Math.abs(s.v) > 11.5 } else s.hand = mode === 'hold' ? 1 : 0; s.step(H); t += H; vm = Math.max(vm, s.v); ov = Math.max(ov, s.over) } const ds = s.s; console.log('  失控', mode, `t=${t.toFixed(0)} s=${ds.toFixed(0)} v=${(s.v * KM).toFixed(0)} vmax=${(vm * KM).toFixed(0)} over=${ov.toFixed(2)} derail=${s.derail} sand=${s.sandLeft.toFixed(2)}`)
  if (!s.derail) { s.swapPath(SPUR); while (s.v > .05 && s.s < SPUR.len + 5) { s.drag = s.s > SAND_FROM ? 1.7 : 0; s.step(H) } console.log('  側線停在', (SPUR.len - s.s).toFixed(0), '公尺前') } }
