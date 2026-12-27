// 第九關反覆從第二處岩棚飛：有沒有被岩壁「吸住」卻貼不上去。每局把機頭方向、起點偏移、陣風亂數都換掉
import { install } from './pilot.mjs'
import { valleyPilot } from './pilot_v.mjs'
export default async ({ ev }) => { const N = +(process.env.N ?? 8), E = +(process.env.EASE ?? 1), S = +(process.env.SEED ?? 1); await ev(install); let first = true, bad = 0
  for (let i = 0; i < N; i++) {
    await ev(async (e, i, S, first) => { const g = __game; Object.assign(__save, { quality: 0, assist: e }); for (let k = 1; k < 12; k++) __save.done['m' + k] = { stars: 1, best: 400 }; __save.tips.flown = 1; if (!first) { P.log.length = 0 } g.stage = 0; await g.play(g.missions()[8]); const R = Math.sin(i * 12.9 + S * 78.2) * 43758.5, r = R - Math.floor(R); g.input.auto = 0; window.JIT = r }, E, i, S, first)
    if (first) { await ev(valleyPilot); first = false }
    let stuck = 0, out = '', tr = []; for (let k = 0; k < 150; k++) { const r = await ev(() => { P.run('g.mode!=="play"', 2); const g = __game, W = g.wall, p = g.fl.pos, f = (q) => q == null ? '-' : q.toFixed(2); return { m: g.mode, cap: !!W?.cap, on: !!W?.on, done: !!W?.done, hp: g.hp, ab: g.aboard, s: `t${f(g.time)} cap${!!W?.cap} on${!!W?.on} gap${f(W?.gap)} along${f(W && (p.x - W.tgt.x) * Math.sin(W.yaw) + (p.z - W.tgt.z) * Math.cos(W.yaw))} dy${f(W && p.y - W.tgt.y)} 推${f(W?.push)} 要${f(W?.lo)} 風${f(W?.gust)} k${f(W?.k)} 朝${f(W && Math.atan2(Math.sin(W.yaw - g.fl.heading), Math.cos(W.yaw - g.fl.heading)))} 傾${f(g.fl.right.y)},${f(g.fl.fwd.y)} 速${f(g.fl.vel.x)},${f(g.fl.vel.y)},${f(g.fl.vel.z)} 桿${f(g.input.stick?.right)} 機身${f(g.hp)} 人${W?.waiting} auto${g.input.auto} 目標${g.goalText}` } })
      tr.push(r.s); if (r.cap && !r.on && !r.done) stuck++; else stuck = 0; if (stuck > 14) { bad++; console.log(`第 ${i} 局卡住`); console.log(tr.slice(-20, -14).concat(tr.slice(-1)).join('\n')); break } out = `${r.m} 載${r.ab} 機身${r.hp?.toFixed?.(0)}`; if (r.m !== 'play') break }
    console.log(`第 ${i} 局 ${out}`) }
  console.log(bad ? `FAIL 卡住 ${bad}/${N}` : `PASS ${N} 局都沒卡住`) }
