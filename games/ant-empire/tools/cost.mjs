// 每關每格花多少處理器，不受電腦忙不忙影響：同一個瀏覽器裡輪流玩各關兩輪，手動一格一格推，取較快的四分之一（被別的程式打斷的格子不算）。DIR=dist-test node tools/cost.mjs
import { execSync } from 'node:child_process'; import { lab, sleep } from './lab.mjs'
const luid = execSync(`powershell -NoProfile -Command "(Get-ChildItem HKLM:/SOFTWARE/Microsoft/DirectX | Get-ItemProperty | ? { $_.Description -like 'Intel*' } | Sort LastSeen -Desc | Select -First 1).AdapterLuid"`).toString().trim()
const S = { 草地開場: [0, 0], 扛餅乾重場: [0, 1], 跳蛛: [0, 3, "const b=g.food.byTag('berry').c;G.tp(b.x-44,b.z+24,.9,-.4)"], 廚房步行蟲: [1, 2], 花瓣浮橋: [2, 0], 蜜露牧場: [2, 1, 'G.tp(216,34,1,0)'], 踩翻瓢蟲: [2, 2, 'G.tp(-60,96,0,1);g.pot.waveT=.1'], 婚飛: [2, 3, "const f=g.pot.flight,b=g.player.b;b.c.set(-60,112,150);f.st='fly';b.fly=true"] }
const L = await lab({ dpr: 2.625, dir: process.env.DIR ?? 'dist-test', gl: ['--use-adapter-luid=0,' + luid] }), { pg } = L, R = {}; await L.boot(); await pg.waitForFunction(() => G.marks.some((m) => m[1] === '背景補完'), { timeout: 60000 })
for (let rep = 0; rep < 2; rep++) for (const [n, [c, i, js]] of Object.entries(S)) {
  const r = await pg.evaluate(async ([c, i, js]) => {
    G.manual(false); await G.play(c, i); G.manual(true); for (let k = 0; k < 60; k++) P.frame(); if (js) eval(js); for (let k = 0; k < 30; k++) P.frame(); const u = [], d = [], b = g.player.b, D = !(c === 2 && i === 3); P.mute(true); const step = (k) => { if (D) P.steer(b.c.x + Math.cos(k / 60) * 60, b.c.z + Math.sin(k / 60) * 60); else g.input.hold = b.c.y < 95; P.frame() }
    // 時鐘只準到 0.1 毫秒，所以十格一起量再除
    for (let k = 0; k < 480; k += 10) { const a = performance.now(); for (let j = 0; j < 10; j++) step(k + j); const e = performance.now(); P.mute(false); for (let j = 0; j < 10; j++) g.engine.render(); d.push((performance.now() - e) / 10); P.mute(true); u.push((e - a) / 10); await new Promise((r) => setTimeout(r, 0)) } P.mute(false)
    const q = (l) => { l.sort((x, y) => x - y); return l[l.length >> 2] }; return [q(u), q(d), g.engine.post.stats.calls, g.colony.ants.length] }, [c, i, js]); (R[n] ??= []).push(r) }
for (const [n, l] of Object.entries(R)) console.log(n.padEnd(7, '　'), '更新', l.map((x) => x[0].toFixed(2)).join(' / '), '｜繪製', l.map((x) => x[1].toFixed(2)).join(' / '), 'ms｜一格', Math.min(...l.map((x) => x[0] + x[1])).toFixed(2), '｜', l[0][2], '次繪製', l[0][3], '隻')
console.log([...new Set(L.errs)].slice(0, 4)); await L.close(); process.exit(0)
