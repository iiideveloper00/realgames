// node --experimental-transform-types tools/phystest.ts：停住不滑、坡上放煞車會溜、任何掛鉤狀態都推得動
import { Sim } from '../src/physics.ts'
import { A, DN, DB, STUB } from '../src/route.ts'
let bad = 0; const ok = (n: string, c: boolean, x = '') => { console.log(c ? 'ok  ' : 'BAD ', n, x); if (!c) bad++ }, K: Record<string, [string, number, number][]> = { 客車: [['a', 7.2, 15.5], ['b', 4.5, 8], ['c', 8, 9], ['c', 8, 9]], 運木: [['a', 7.2, 15.5], ['b', 4.5, 8], ['c', 7.4, 13.5], ['c', 7.4, 13.5], ['c', 7.4, 13.5]] }
for (const [k, L] of Object.entries(K)) { const C = L.map(([name, len, mass]) => ({ name, len, mass })), run = (s: Sim, t: number, f: () => void) => { for (let i = 0; i < t * 20; i++) { f(); s.step(1 / 20) } }
  let stuck = 0, min = 99; for (let t0 = 0; t0 < 24; t0++) for (const wet of [0, 1]) { const s = new Sim(); s.setup(C, DN, DN.len - STUB + 15, 1); s.wet = wet; run(s, 3 + t0 * .15, () => { s.reg = .4; s.brake = 0 }); run(s, 5, () => { s.reg = 0; s.brake = 1 }); s.flipPath(DB); s.rev = s.facing; const a = s.s; run(s, 10, () => { s.reg = .5; s.brake = 0 }); min = Math.min(min, s.s - a); if (s.s - a < 5) stuck++ } ok(k + '：折返後 48 種停法都推得動', !stuck, `最少走 ${min.toFixed(1)} m`)
  { const s = new Sim(); s.setup(C, A, 2300, 1); run(s, 20, () => { s.reg = 0; s.brake = 1 }); ok(k + '：坡上煞住不滑', Math.abs(s.s - 2300) < .3, (s.s - 2300).toFixed(2)); run(s, 8, () => { s.brake = 0 }); ok(k + '：放煞車會往下溜', s.v < -.5, s.v.toFixed(2)) }
  { const s = new Sim(); s.setup(C, A, 128, 1); run(s, 15, () => { s.reg = 0; s.brake = 0 }); ok(k + '：平地不會自己走', Math.abs(s.s - 128) < .3, (s.s - 128).toFixed(2)); run(s, 10, () => { s.reg = .3 }); ok(k + '：輕推就起步', s.v > .8, s.v.toFixed(2)) } }
process.exit(bad ? 1 : 0)
