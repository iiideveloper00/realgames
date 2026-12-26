// node --experimental-transform-types tools/logsim.ts：重車下山與兩次折返的純計算檢查
import { Sim } from '../src/physics.ts'
import { DN, DB, DA, STUB, curveLimit, stopAt, type Path } from '../src/route.ts'
const C = [['老樟號', 7.2, 15.5], ['煤水車', 4.5, 8], ...Array(3).fill(['運木車', 7.4, 13.5])].map(([name, len, mass]) => ({ name, len, mass }) as { name: string, len: number, mass: number })
const s = new Sim(); s.setup(C, DN, stopAt('jk', DN).stop, 1); s.wet = 1; s.rev = 1; let T = 0, clank = 0; s.onClank = v => { clank = Math.max(clank, v) }
const legs: [Path, number][] = [[DN, DN.len - STUB + 36], [DB, DB.len - STUB + 24], [DA, stopAt('ws', DA).stop]]
for (const [p, tgt] of legs) { if (s.path !== p) { s.flipPath(p); s.rev = s.facing } const t0 = T; let last = 0
  while (T - t0 < 700) { const dt = 1 / 20, v = Math.abs(s.v), D = tgt - s.s; let lim = 7.65; for (let a = 0; a < 120; a += 6) if (s.s + a < p.len) lim = Math.min(lim, Math.sqrt((curveLimit(p.at(p.k, s.s + a)) * .93) ** 2 + .6 * a)); lim = Math.min(lim, Math.sqrt(.8 * Math.max(D - .5, 0))); const g = p.at(p.g, s.s), e = lim - v; s.reg = e > 0 ? Math.min(.95, .25 + e * .35 + Math.max(0, g) * 8) : 0; s.brake = e < -.25 ? Math.min(1, -e * .45 + Math.max(0, -g) * 5) : 0; if (D < 6 && v < .4 && D > .4) { s.reg = .35 + g * 8; s.brake = 0 } if (D < .4 || lim < .06) { s.reg = 0; s.brake = 1 } if (s.slip > .1) s.sand = true; if (s.bed < .6) s.coal(); s.injector = s.W < .35 || (s.injector && s.W < .6); s.step(dt); T += dt
    if (T - last > 20) { last = T; console.log(T.toFixed(0), 's', s.s.toFixed(1), 'D', D.toFixed(1), 'v', (s.v * 3.6).toFixed(1), 'g', g.toFixed(3), 'reg', s.reg.toFixed(2), 'brk', s.brake.toFixed(2), 'P', s.P.toFixed(1), 'slip', s.slip.toFixed(1), 'tail', (s.facing > 0 ? s.tail : s.s - 3.6).toFixed(1)) } if (D < .6 && v < .05) break }
  console.log('— 到', p.len, '用時', (T - t0).toFixed(0), '尾端過道岔', ((s.facing > 0 ? s.tail : s.s - 3.6) - (p.len - STUB)).toFixed(1), '最大撞擊', clank.toFixed(2)) }
