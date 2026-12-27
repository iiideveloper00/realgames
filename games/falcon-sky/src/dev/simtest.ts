// 沒有畫面的試玩：機器人用同一套操作打完四個任務。 node tools/simtest.mjs [任務] [次數]
import * as THREE from 'three'
import { fetchPlace, forest, loadTerrain, place, setPlace, surfaceAt } from '../world/terrain'
import { MOODS, applyMood, current } from '../world/atmos'
import { placeThermals, thermals, windAt } from '../world/wind'
import { Sim } from '../game/sim'
import { DAILY, FREE, MISSIONS } from '../game/missions'
import { FEATHERS, KEY, type Move, TRAITS, YEAR, dayOf, freshSave, grow, knows, life, parseSave, pickSave } from '../game/save'
import { SKY_NAME, planFor } from '../game/daily'
import { Falcon } from '../game/flight'
import { rng } from '../core/math'
import { Bot } from './bot'
declare const process: any
/** 大群看得到嗎：每 2 秒數一次鏡頭方向 80 公尺內有幾隻、有沒有擋在鏡頭和獵隼之間 */
function crowd() {
  for (const mi of [7, 9, 11]) {
    const sv = freshSave(); sv.stage = sv.mission = mi; const s = new Sim(sv), b = new Bot(), M = s.missionOf(mi), d = new THREE.Vector3(), q = new THREE.Vector3(), out: string[] = []; applyMood(MOODS[M.mood]); s.begin(mi); let n = 0, seen = 0, all = 0, blk = 0
    for (let t = 0; t < 200 && s.phase === 'fly'; t += 1 / 60) {
      b.drive(s); s.update(1 / 60); s.events.length = 0; if (!s.murmur.on || n++ % 60) continue; const f = s.falcon; d.copy(f.vel).normalize(); let a = 0, c = 0
      for (let i = 0; i < s.murmur.n; i++) { q.fromArray(s.murmur.p, i * 3).sub(f.pos); const l = q.length(), k = q.dot(d); if (k > l * .72 && l < 80) a++; if (k < 0 && k > -2.6 && q.addScaledVector(d, -k).length() < .8) c++ }
      all++; if (a > 40) seen++; blk += c; if (!(n % 120 - 1)) out.push(`${s.cur.id}:${a}/${f.pos.y.toFixed(0)}`)
    }
    console.log(`${mi + 1} ${M.name}：前方 80 公尺內超過 40 隻的時間 ${(seen / all * 100).toFixed(0)}%，擋在鏡頭前 ${(blk / all).toFixed(2)} 隻\n   ${out.join(' ')}`)
  }
}
/** 教學影片第五步的排練：直直飛進氣柱，再照腳本推桿，看圈子有沒有蓋到光柱上、升多高（tutorial/make_record.py 用同一套數字） */
function rehearse(tries: number) {
  for (let k = 0; k < tries; k++) {
    const sv = freshSave(); sv.stage = sv.mission = 8; sv.done = true; sv.prey = 40; sv.pts = 30; const s = new Sim(sv), b = new Bot(); applyMood(MOODS[MISSIONS[8].mood]); s.begin(8); const lag = 3 + k * .4, n = s.input; let t = 0, u = 0; const set = (x: number, y: number, tk = false) => { n.x = x; n.y = y; n.tuck = tk; n.brake = false }
    for (; t < lag; t += 1 / 60) { set(0, 0); s.update(1 / 60) }
    const ok = () => { const m = s.marker, f = s.falcon; if (s.cur.id !== 'reach' || !m) return false; const x = m.p.x - f.pos.x, z = m.p.z - f.pos.z, d = Math.hypot(x, z), v = Math.hypot(f.vel.x, f.vel.z); return d < 125 && (x * f.vel.x + z * f.vel.z) / (d * v) > .995 }
    let a = 0; for (; a < 60 && !ok(); a += 1 / 60) { b.drive(s); s.update(1 / 60) } const d0 = s.marker?.p.distanceTo(s.falcon.pos)
    for (; u < 14 && !s.ring.on; u += 1 / 60) { set(0, .15); s.update(1 / 60) } const y0 = s.falcon.pos.y, out: string[] = []
    for (let r = 0; r < 9; r += 1 / 60) { set(r > .9 && r < 2.4 ? -.92 : 0, r > .9 && r < 2.4 ? .25 : 0); s.update(1 / 60); if (Math.round(r * 60) % 60 === 0) { const R = s.ring, x = R.core.x - R.c.x, z = R.core.z - R.c.z, S = Math.sin(R.yaw), C = Math.cos(R.yaw); out.push(`${R.str.toFixed(2)}/${s.falcon.pos.y.toFixed(0)}/${R.kettle.toFixed(0)}(右${(-C * x + S * z).toFixed(0)} 前${(S * x + C * z).toFixed(0)})`) } }
    const mid = s.cur.id; let c = 0; for (; c < 90 && (s.cur.id as string) !== 'sail'; c += 1 / 60) { b.drive(s); s.update(1 / 60) } const y1 = s.falcon.pos.y, on = s.ring.on
    for (let r = 0; r < 3.8; r += 1 / 60) { set(0, 0, r > .5 && r < 2); s.update(1 / 60) }
    console.log(`#${k} 對準用 ${a.toFixed(1)}s 距離 ${d0?.toFixed(0)}　進圈 ${u.toFixed(1)}s（${mid}）　每秒 圈/高/鷹 ${out.join(' ')}　高度 ${y0.toFixed(0)}→${y1.toFixed(0)}　再 ${c.toFixed(0)}s 到收翅 ${on ? '還在盤' : '已離開'}　甩出後 ${s.ring.on ? '沒離開' : '離開'} ${(s.falcon.speed * 3.6).toFixed(0)}km/h 高 ${s.falcon.pos.y.toFixed(0)}`)
  }
}
export async function run(only = -1, tries = 1, quiet = false) {
  await loadTerrain(() => { }); await fetchPlace(1); Sim.swap = k => { if (k !== place) { setPlace(k); placeThermals() } }; placeThermals(); applyMood(MOODS.day); if (only === -2) return logic(); if (only === -3) return dives()
  if (only === -5) return people(tries); if (only === -20) return lessons(); if (only === -21) return exits(); if (only === -22) return round5(); if (only === -6) return resume(); if (only === -7) return drift(); if (only === -8) return sight(tries); if (only === -9) return life2(tries); if (only === -10) return first(tries); if (only === -11) return duck(); if (only === -12) return land(); if (only === -13) return crowd(); if (only === -14) return rehearse(tries); if (only === -4) { const fs = await import('node:fs' as any); fs.writeFileSync('art/forest.bin', forest); fs.writeFileSync('art/thermals.json', JSON.stringify(thermals)); return }   // 給 tools/make_map.py 畫地圖用
  if (only < 0) {
    // 飛行基本數據
    const f = new Falcon(), P = (y = 600) => new THREE.Vector3(-3200, y, -3000), go = (inp: any, T: number, v = 15, y = 600, pre?: (f: Falcon) => void) => { f.reset(P(y), new THREE.Vector3(1, 0, 0), v); pre?.(f); const s0 = f.pos.clone(); let mx = 0, ng = 0; for (let t = 0; t < T; t += 1 / 60) { f.step(1 / 60, inp(t, f), t); mx = Math.max(mx, f.speed); ng = Math.max(ng, f.load) } return { v: f.speed, mx, ng, dy: f.pos.y - s0.y, dx: Math.hypot(f.pos.x - s0.x, f.pos.z - s0.z), st: f.stamina } }
    const w = MOODS.day.wind; applyMood({ ...MOODS.day, wind: 0 }); thermals.splice(0)
    const r = (n: string, o: any) => console.log(n.padEnd(18), Object.entries(o).map(([k, v]) => `${k}=${(v as number).toFixed(2)}`).join('  '))
    r('滑翔20s', go(() => ({ x: 0, y: 0, tuck: false, brake: false }), 20)); r('滿桿轉彎10s', go(() => ({ x: 1, y: 0, tuck: false, brake: false }), 10)); r('拍翅爬升15s', go(() => ({ x: 0, y: 1, tuck: false, brake: false }), 15)); r('收翅俯衝6s', go(() => ({ x: 0, y: 0, tuck: true, brake: false }), 6)); r('俯衝9s', go(() => ({ x: 0, y: -1, tuck: true, brake: false }), 9, 15, 800))
    r('俯衝後拉起', go((t: number) => ({ x: 0, y: t > 6 ? 1 : 0, tuck: t < 6, brake: false }), 11, 15, 800)); r('收翅俯衝9s滿頭朝下', go(() => ({ x: 0, y: -1, tuck: true, brake: false }), 9, 20, 900)); r('收翅俯衝14s', go(() => ({ x: 0, y: -1, tuck: true, brake: false }), 14, 20, 1500)); r('煞車4s', go(() => ({ x: 0, y: 0, tuck: false, brake: true }), 4, 25))
    placeThermals(); applyMood({ ...MOODS.day, wind: w }); const n = new Sim(freshSave()).nest
    for (const [dx, dy] of [[-120, 40], [-60, 40], [-30, 60], [0, 90], [40, 110], [120, 100]]) { const a = windAt(new THREE.Vector3(n.x + dx, n.y + dy, n.z), 0); console.log(`崖邊氣流 x${dx} y+${dy}  上升 ${a.v.y.toFixed(1)} m/s`) }
    console.log('nest surface', surfaceAt(n.x, n.z).toFixed(1), surfaceAt(n.x - 14, n.z).toFixed(1), 'thermals', thermals.length)
  }
  // only：0..7 章節、200+n 每日（今天起第 n 天）、100 自由
  const sum: string[] = []
  const lag = +(process.env.SLOPPY ?? 0), sloppy = lag > 0 ? clumsy(lag) : null   // SLOPPY=0.3：反應慢 0.3 秒、手會晃的玩家
  for (let k = 0; k < tries; k++) for (const m of only === -1 ? MISSIONS.map((_, i) => i) : [only >= 200 ? only + k : only]) {
    const day = m >= 200, mi = day ? DAILY : m, sv = freshSave(); sv.stage = sv.mission = day || m === FREE ? 8 : m; if (day) { sv.done = true; sv.pts = +(process.env.PTS ?? (m * 7) % 28) } const s = new Sim(sv), b = new Bot(); if (day) s.plan = planFor(new Date(2026, 11, 25 + (m - 200 >> 1)), sv.pts, m, +(process.env.STORY ?? 0))
    const M = s.missionOf(mi); applyMood(MOODS[M.mood]); if (M.wind) current.wind = M.wind; s.t = k * 7.3; if (process.env.SOUTH) s.south = true; s.begin(mi); let t = 0, log: string[] = [], fin = '逾時', c: Record<string, number> = {}, feed = 0; const lim = day ? 1100 : 700
    for (; t < lim; t += 1 / 60) {
      b.drive(s); if (sloppy) sloppy(s.input, t); s.update(1 / 60)
      for (const [e, d] of s.events) { c[e] = (c[e] ?? 0) + 1; if (!['flap', 'alert', 'landed', 'slowmo', 'stepDone', 'perch', 'jink', 'leaves', 'splash', 'bump', 'mission', 'takeoff'].includes(e)) log.push(`${t.toFixed(0)}s ${e}${e === 'step' ? ':' + d.text : e === 'style' ? ' ' + d.name + ' +' + d.p : e === 'hit' ? ' ' + d.kmh.toFixed(0) + 'km/h' : e === 'fail' ? ':' + d : ''} [y${s.falcon.pos.y.toFixed(0)} v${s.falcon.speed.toFixed(0)} 體${s.falcon.stamina.toFixed(2)}]`) }
      s.events.length = 0
      if (process.env.TRACE && Math.round(t * 60) % 240 === 0) { const f = s.falcon, q = s.lock?.p ?? s.fallen?.p ?? s.marker?.p; log.push(`   ${t.toFixed(0)}s ${s.murmur.mode === 'herd' ? `趕${s.herdD.toFixed(0)} 群${s.murmur.c.x.toFixed(0)},${s.murmur.c.z.toFixed(0)} 等${s.kids.post ? s.kids.post.x.toFixed(0) + ',' + s.kids.post.z.toFixed(0) : '-'} ` : ''}${s.murmur.on ? "密" + s.murmur.dense + " 群距" + s.murmur.c.distanceTo(s.falcon.pos).toFixed(0) + " 群高" + s.murmur.c.y.toFixed(0) + " " : ""}y${f.pos.y.toFixed(0)} v${f.speed.toFixed(0)} 位${f.pos.x.toFixed(0)},${f.pos.z.toFixed(0)} 巢距${f.pos.distanceTo(s.nest).toFixed(0)} ${f.perched ? '停' : ''} ${s.runner.on ? `林鴿氣${s.runner.wind.toFixed(2)} 距${s.runner.q.p.distanceTo(f.pos).toFixed(0)} ` : ''}${q ? `目標距${q.distanceTo(f.pos).toFixed(0)} 目標y${q.y.toFixed(0)}` : ''} x${s.input.x.toFixed(1)} y${s.input.y.toFixed(1)} ${s.input.tuck ? '收' : ''}${s.input.brake ? '煞' : ''} 體${f.stamina.toFixed(2)} 昇${f.lift.toFixed(1)} ttc${s.ttc.toFixed(1)}`) }
      if (s.phase === 'nest' && s.phaseT > 1) { s.leaveNest(); if (mi === FREE && ++feed >= 3) { fin = '三趟'; break } if ((s.phase as string) !== 'fly') { fin = '完成'; break } }
      if (s.phase === 'fail') { fin = '失敗:' + s.failWhy; break }
    }
    const st = s.st, name = day ? `每日 ${s.plan!.key} ${M.name}［${s.plan!.a}+${s.plan!.b}］` : `${m + 1} ${M.name}`
    sum.push(`${name} #${k + 1} ${fin}${fin === '逾時' ? '在「' + s.cur.text + '」' : ''} ${t.toFixed(0)}s ${(s.topSpeed * 3.6).toFixed(0)}km/h 分${s.res?.score ?? '-'} 評${s.res?.bits ?? '-'} 花式${st.style} 碰${st.bumps} 落空${st.miss} 拍翅${st.flap.toFixed(0)}`); if (!quiet) console.log(`\n== ${name}\n` + log.slice(0, +(process.env.TRACE ?? 90)).join('\n'))
  }
  console.log('\n' + sum.join('\n'))
}
/** 不用飛的部分：舊檔升級、每日題目的分布、成長與羽毛 */
function logic() {
  const ok = (n: string, v: boolean, x: any = '') => console.log(v ? '通過' : '失敗', n, x)
  const old = { mission: 4, stage: 4, best: 312.4, prey: 17, dist: 0, done: true, invert: true, quality: 1, music: .4, sfx: .8, tips: 7 }, a = parseSave(JSON.stringify(old))
  ok('舊檔（全破）', a.mission === 4 && a.stage === 4 && a.done && a.prey === 17 && a.invert && a.quality === 1 && a.music === .4 && a.fam.length === 3 && a.stars.join() === '1,1,1,1' && a.v === 2, `點數 ${a.pts} ${life(a.pts).name}`)
  const b = parseSave(JSON.stringify({ mission: 2, stage: 2, best: 250, prey: 1 })); ok('舊檔（打到第三章）', b.mission === 2 && !b.done && b.stars.length === 2 && b.fam.length === 0, `點數 ${b.pts}`)
  ok('升級後再讀一次不重複加', parseSave(JSON.stringify(a)).pts === a.pts && parseSave(JSON.stringify(a)).fam.length === 3); ok('壞檔與空檔', parseSave('{oops').mission === 0 && parseSave(null).pts === 0 && parseSave('{"pts":"x","today":3}').pts === 0, KEY)
  const D = (n: number) => new Date(2026, 11, 25 + n), P = Array.from({ length: 64 }, (_, i) => planFor(D(i), 14)); let rep = 0; P.forEach((p, i) => { if (i && P[i - 1].a === p.a) rep++ })
  ok('同一天結果固定', planFor(D(3), 14).title === planFor(D(3), 14).title && planFor(D(3), 14).goals.map(g => g.id).join() === planFor(D(3), 14).goals.map(g => g.id).join()); ok('連兩天主任務相同的次數', rep === 0, rep)
  const n = (f: (p: (typeof P)[0]) => string) => { const m: Record<string, number> = {}; P.forEach(p => m[f(p)] = (m[f(p)] ?? 0) + 1); return JSON.stringify(m) }; console.log('主任務', n(p => p.a)); console.log('天候', n(p => SKY_NAME[p.mood][0])); console.log('目標', n(p => p.goals.map(g => g.id).sort().join('+')))
  ok('兩個目標不同', P.every(p => p.goals[0].id !== p.goals[1].id)); for (let i = 0; i < 10; i++) { const p = P[i]; console.log(' ', p.key, p.title, '｜', p.mission.sub, '＋', p.b, '｜', p.wind[0], '｜', p.goals.map(g => g.text).join('；')) }
  const s = freshSave(); grow(s, YEAR * 2 + 3); ok('兩年多的成長', life(s.pts).year === 3 && s.fam.length === 6, JSON.stringify(s.fam)); ok('羽毛十二根', FEATHERS.length >= 12)
}
/** 從多高收翅才能到某個時速：確認挑戰條件做得到 */
function dives() {
  for (const trait of [0, 1, 2]) { const row: string[] = []
    for (const H of [150, 200, 250, 300, 350, 400, 500, 600, 700, 800]) { const sv = freshSave(); sv.stage = sv.mission = 8; sv.trait = trait; const s = new Sim(sv); s.begin(FREE); const f = s.falcon; f.reset(new THREE.Vector3(s.nest.x - 900, H, s.nest.z), new THREE.Vector3(-1, 0, 0), 15); let top = 0
      for (let k = 0; k < 60 * 40 && f.pos.y > 22; k++) { f.step(1 / 60, { x: 0, y: f.pos.y > H - 25 ? -1 : -.35, tuck: true, brake: false } as any, k / 60); top = Math.max(top, f.speed * 3.6) } row.push(`${H}m→${top.toFixed(0)}`) }
    console.log(TRAITS[trait].name, row.join('  ')) }
}
/** 不熟練的玩家：反應延遲、搖桿晃動、推不準、按鍵偶爾晚放 */
function clumsy(lag: number) {
  const n = Math.round(lag * 60), Q: { x: number; y: number; tuck: boolean; brake: boolean }[] = []; const r = rng(77); let nx = 0, ny = 0, tx = 0, ty = 0, held = 0
  return (i: { x: number; y: number; tuck: boolean; brake: boolean }, t: number) => {
    Q.push({ x: i.x, y: i.y, tuck: i.tuck, brake: i.brake }); const q = Q.length > n ? Q.shift()! : { x: 0, y: 0, tuck: false, brake: false }
    if (Math.floor(t * 3) !== Math.floor((t - 1 / 60) * 3)) { tx = (r() - .5) * .6; ty = (r() - .5) * .5 } nx += (tx - nx) * .1; ny += (ty - ny) * .1
    held = q.tuck ? .18 : Math.max(0, held - 1 / 60); i.x = Math.max(-1, Math.min(1, q.x * .85 + nx)); i.y = Math.max(-1, Math.min(1, q.y * .85 + ny)); i.tuck = q.tuck || held > 0; i.brake = q.brake
  }
}

/** 各種真人玩家：idle 完全不動；kid 亂推亂按；follow 只會朝標記推、看到圖示亮了才按。看多久失敗、卡在哪一步 */
function people(tries: number) {
  const list = (process.env.WHO ?? 'one,kid,follow').split(','), chap = (process.env.CH ?? '0,1').split(',').map(Number)
  for (const who of list) for (const mi of chap) { const out: string[] = []; let done = 0, fails = 0
    for (let k = 0; k < tries; k++) {
      const r = rng(900 + k * 17 + mi), sv = freshSave(), day = mi >= 200; sv.stage = sv.mission = day ? 8 : mi; if (day) { sv.done = true; sv.pts = 14; sv.prey = 9 } const s = new Sim(sv); if (day) s.plan = planFor(new Date(2026, 11, 25 + mi - 200 + (k >> 1)), 14, k, +(process.env.STORY ?? 0)); const id = day ? DAILY : mi, M = s.missionOf(id); applyMood(MOODS[M.mood]); if (M.wind) current.wind = M.wind; s.t = k * 5.1; s.begin(id)
      let t = 0, tx = 0, ty = 0, tk = 0, bk = 0, nx = 0, mode = 0, falls = 0, fin = '時間到'; const at: Record<string, number> = {}, why: string[] = [], lim = +(process.env.LIM ?? 300)
      for (; t < lim; t += 1 / 60) {
        const f = s.falcon, i = s.input; i.x = i.y = 0; i.tuck = i.brake = false; tk -= 1 / 60; bk -= 1 / 60
        if (who === 'one') { const h = s.teach; if (h === 'tuck' && (nx -= 1 / 60) < 0) { tk = 5; nx = .5 } if (h === 'pull' || s.fallen || s.held && !s.chasing) tk = 0; if (h === 'brake') bk = .4; i.tuck = tk > 0; i.brake = bk > 0 && !i.tuck }   // 單手：只按亮起來的那顆
        if (who === 'kid') { if ((nx -= 1 / 60) < 0) { nx = .3 + r() * 1.4; tx = r() * 2 - 1; ty = r() * 2 - 1; const a = r(); if (a < .28) tk = .15 + r() * 1.6; else if (a < .4) bk = .3 + r() } i.x = tx; i.y = ty; i.tuck = tk > 0; i.brake = bk > 0 && !i.tuck }
        if (who === 'hold') { if ((nx -= 1 / 60) < 0) { nx = .6 + r() * 1.6; tx = r() * 1.4 - .7; ty = r() * 1.4 - .7 } i.x = tx; i.y = ty; i.tuck = true; if (s.teach === 'brake') { if ((bk += 2 / 60) > 6) i.brake = true } else bk = 0 }   // 一直按著收翅不放；煞車鈕上的手指看了六秒才會去按
        if (who === 'follow') {   // 反應慢 0.35 秒：每 0.35 秒才看一次畫面
          if ((nx -= 1 / 60) < 0) { nx = .35; const m = s.marker?.p ?? (s.lock ? s.lock.p : s.eagleLock ? s.eagle.p : s.chasing ? s.runner.q.p : null)
            if (m) { const dx = m.x - f.pos.x, dz = m.z - f.pos.z, e = Math.atan2(Math.sin(Math.atan2(dx, dz) - Math.atan2(f.vel.x, f.vel.z)), Math.cos(Math.atan2(dx, dz) - Math.atan2(f.vel.x, f.vel.z))), ev = Math.atan2(m.y - f.pos.y, Math.hypot(dx, dz)) - Math.asin(Math.max(-1, Math.min(1, f.vel.y / Math.max(f.vel.length(), 1)))); tx = Math.max(-1, Math.min(1, -e * 1.6)) + (r() - .5) * .3; ty = Math.max(-1, Math.min(1, ev * 2.2)) + (r() - .5) * .25; if (Math.abs(tx) < .12) tx = 0 } else { tx = (r() - .5) * .3; ty = s.cur.id === 'lift' ? 1 : 0 }
            const h = s.teach; if (h === 'steer') tx = r() < .5 ? .9 : -.9; if (h === 'circle') tx = .5; if (h === 'ring') { const w = s.way * Math.PI / 4; tx = Math.cos(w); ty = -Math.sin(w) } bk = h === 'brake' ? .4 : bk
            if (h === 'pull') mode = 2; else if (h === 'tuck') { mode = 1; tk = 4 } else if (mode === 2 || tk < 0 || s.fallen || s.held) mode = 0 }   // 看到按鈕亮就按住，直到抓到、叫你拉起、或四秒沒結果
          i.x = tx; i.y = mode === 2 ? 1 : ty; i.tuck = mode === 1; i.brake = bk > 0 }
        s.update(1 / 60); for (const [e, d] of s.events) { if (e === 'crash') falls++; if (process.env.LOG && k === +process.env.LOG && !['flap', 'alert', 'landed', 'jink', 'stepDone'].includes(e)) console.log(`   ${t.toFixed(0)}s ${e} ${d?.text ?? (typeof d === 'string' ? d : '')} y${s.falcon.pos.y.toFixed(0)} v${s.falcon.speed.toFixed(0)} 鳥y${s.flock.c.y.toFixed(0)} 距${s.falcon.pos.distanceTo(s.flock.c).toFixed(0)} 鎖${s.lock ? s.lock.p.y.toFixed(0) + '/' + s.lock.p.distanceTo(s.falcon.pos).toFixed(0) : '-'} 體${s.falcon.stamina.toFixed(2)}`) } at[s.cur.id] = (at[s.cur.id] ?? 0) + 1 / 60; s.events.length = 0
        if (process.env.POS && k === +(process.env.LOG ?? 0) && Math.round(t * 60) % (60 * +process.env.POS) === 0) { const q = s.marker?.p ?? s.lock?.p; console.log(`     ${t.toFixed(0)}s ${s.cur.id} x${f.pos.x.toFixed(0)} y${f.pos.y.toFixed(0)} z${f.pos.z.toFixed(0)} vy${f.vel.y.toFixed(0)} 地${f.agl.toFixed(0)} 停${f.perched} 標${q ? q.distanceTo(f.pos).toFixed(0) + '/y' + q.y.toFixed(0) : '-'} 推${i.x.toFixed(1)},${i.y.toFixed(1)} 收${i.tuck}/${f.tuck.toFixed(1)} 瞄${f.aim ? f.aimK.toFixed(1) : "-"} 拍${f.flapping.toFixed(1)} 風${f.wind.x.toFixed(0)},${f.wind.y.toFixed(1)},${f.wind.z.toFixed(0)} 失${f.stall.toFixed(1)} 率${f.speed.toFixed(0)} 空y${f.air.y.toFixed(1)}`) }
        if (s.phase === 'nest' && s.phaseT > 1) { s.leaveNest(); if ((s.phase as string) !== 'fly') { fin = '完成'; done++; break } }
        if (s.phase === 'fail') { fails++; why.push(`${t.toFixed(0)}s${s.failWhy}`); s.begin(id) }
      }
      out.push(`  #${k} ${day ? s.plan!.a + '+' + s.plan!.b + ' ' : ''}${fin} ${t.toFixed(0)}s 在「${s.cur.text}」 摔${falls} 碰${s.st.bumps} 體${s.falcon.stamina.toFixed(2)} 幫${s.help.toFixed(2)} 失敗[${why.join(' ')}] 各步${Object.entries(at).map(([a, b]) => a + b.toFixed(0)).join(' ')}`)
    }
    console.log(`== ${who} 第${mi + 1}章 完成 ${done}/${tries}，失敗 ${fails} 次\n` + out.join('\n')) }
}
/** 每一種操作都親手做過了 */
const pro = (sv: ReturnType<typeof freshSave>) => { for (const k of ['steer', 'tuck', 'pull', 'circle', 'brake', 'sprint', 'drop', 'ring', 'fling', 'herd']) sv.cnt['m_' + k] = 1; return sv }
/** 第一次玩：完全不動時，每一刻都有示範、不會替他做完、也不會掉下去；照著示範做的人一步一步學會 */
function lessons() {
  const bad: string[] = [], A = ['steer', 'circle', 'ring', 'tuck', 'pull', 'brake', 'sink', 'release']
  for (const mi of [0, 1, 4, 7, 8, 9, 10, 11]) { const stop = mi ? '' : 'steer'   // 放著不動：不會過關
    const sv = freshSave(); sv.mission = sv.stage = Math.min(mi, 8); const s = new Sim(sv); applyMood(MOODS[s.missionOf(mi).mood]); s.begin(mi); let none = 0, worst = 0, falls = 0, t = 0, y0 = 1e9, got = '', skip = '', last = s.step; const need = s.mission.steps.map(q => q.learn && !s.knows(q.learn) ? q.learn : '')
    for (; t < 150 && s.phase === 'fly'; t += 1 / 60) { s.update(1 / 60); for (const [e, d] of s.events) { if (e === 'crash') falls++; if (e === 'learned') got += d + ' ' } s.events.length = 0; if (s.step > last) { for (let k = last; k < s.step; k++) if (need[k]) skip += need[k] + ' '; last = s.step } y0 = Math.min(y0, s.falcon.agl); none = A.includes(s.teach as string) || s.pressing || s.wind > 0 || s.downT > 0 ? 0 : none + 1 / 60; if (s.phase === 'fly' && none > worst) worst = none }
    const ok = (!stop || s.cur.id === stop) && s.phase === 'fly' && worst < 5.5 && falls < 2 && !got && !skip; if (!ok) bad.push(`放著 第${mi + 1}章`); console.log(`放著不動 第${mi + 1}章：停在 ${s.cur.id}（${t.toFixed(0)}s）、最久沒有示範 ${worst.toFixed(1)}s、摔 ${falls}、最低 ${y0.toFixed(0)}m${got ? '、代學了 ' + got : ''}${skip ? '、沒學就過 ' + skip : ''} ${ok ? '✓' : '✗'}`)
  }
  for (const mi of [0, 1, 4, 6, 7, 8, 9, 10, 11]) {   // 只照示範做：手指推哪就推哪
    const sv = freshSave(); sv.mission = sv.stage = Math.min(mi, 8); const s = new Sim(sv), log: string[] = []; applyMood(MOODS[s.missionOf(mi).mood]); s.begin(mi); let t = 0, on = '', hold = 0, fin = '時間到', w = 0
    for (; t < 480; t += 1 / 60) { const i = s.input; i.x = i.y = 0; i.tuck = i.brake = false; const h = s.teach; if (h && hold <= 0) { on = h; hold = h === 'tuck' ? 2.2 : h === 'brake' ? .3 : 1; w = s.way < 0 ? 0 : s.way } hold -= 1 / 60; if (hold > 0) { if (on === 'tuck') i.tuck = true; else if (on === 'brake') i.brake = true; else { i.x = Math.cos(w * Math.PI / 4); i.y = -Math.sin(w * Math.PI / 4) } } if (h === 'release') hold = 0
      s.update(1 / 60); for (const [e, d] of s.events) if (e === 'learned') log.push(`${d}${t.toFixed(0)}s`); s.events.length = 0; if (s.phase === 'nest' && s.phaseT > 1) { s.leaveNest(); if ((s.phase as string) !== 'fly') { fin = '完成'; break } } if (s.phase === 'fail') { fin = '失敗'; break } }
    if (fin !== '完成') bad.push(`照做 第${mi + 1}章`); console.log(`照示範做 第${mi + 1}章：${fin} ${t.toFixed(0)}s，在 ${s.cur.id}，學會 ${log.join(' ')}`)
  }
  // 一直做錯的人：錯的不可以算學會，最多六秒要再看到示範；推淺一點、換上下反向也要學得會
  const wrong = (name: string, mi: number, at: number, act: (s: Sim, t: number) => void, okay: (s: Sim, got: string[], worst: number) => boolean, secs = 40, inv = false) => {
    const sv = freshSave(); sv.mission = sv.stage = Math.min(mi, 8); sv.invert = inv; if (at) for (const q of MISSIONS[mi].steps.slice(0, at)) if (q.learn) sv.cnt['m_' + q.learn] = 1; const s = new Sim(sv); applyMood(MOODS[s.missionOf(mi).mood]); if (s.missionOf(mi).wind) current.wind = s.missionOf(mi).wind!; s.begin(mi, false, at ? { s: at, t: 20 } : undefined); const got: string[] = []; let none = 0, worst = 0
    for (let t = 0; t < secs && s.phase === 'fly'; t += 1 / 60) { const i = s.input; i.x = i.y = 0; i.tuck = i.brake = false; act(s, t); s.update(1 / 60); for (const [e, d] of s.events) if (e === 'learned') got.push(d); s.events.length = 0; none = s.teach || s.pressing || s.wind > 0 || s.downT > 0 || s.glimT0 ? 0 : none + 1 / 60; if (process.env.DBG && Math.round(t * 60) % 60 === 0) console.log(t.toFixed(0), s.cur.id, s.teach, 'lag' + s.lag.toFixed(1), 'ring' + s.ring.on, s.marker ? s.marker.p.distanceTo(s.falcon.pos).toFixed(0) : '-', 'y' + s.falcon.pos.y.toFixed(0), 'str' + s.ring.str.toFixed(2)); worst = Math.max(worst, none) }
    const ok = okay(s, got, worst); if (!ok) bad.push(name); console.log(`${name}：在 ${s.cur.id}，學會 ${got.join(' ') || '（沒有）'}，最久沒有示範 ${worst.toFixed(1)}s ${ok ? '✓' : '✗'}`)
  }
  wrong('搖桿一直推淺（0.30）', 0, 0, s => { s.input.x = .3 }, (s, g, w) => !g.length && s.cur.id === 'steer' && w < 1)
  wrong('搖桿推 0.42', 0, 0, s => { s.input.x = .42 }, (_s, g) => g[0] === 'steer', 10)
  wrong('一直往反方向推', 0, 0, s => { s.input.x = -.9 }, (s, g, w) => !g.length && s.cur.id === 'steer' && w < 1)
  wrong('該收翅只點一下', 0, 1, (s, t) => { s.input.tuck = t > 2 && t < 2.12 }, (s, g, w) => !g.length && !s.held && w < 1, 14)
  wrong('該拉高卻一直收翅', 0, 3, s => { s.input.tuck = true }, (_s, g, w) => !g.length && w < 6)
  wrong('該畫圈卻推上', 0, 4, s => { s.input.y = .9 }, (_s, g, w) => !g.includes('circle') && w < 8)
  wrong('該衝刺卻只轉彎', 4, 0, s => { if (s.runner.on) s.input.x = Math.max(-1, Math.min(1, s.way === 4 ? -.8 : s.way === 0 ? .8 : 0)); s.input.y = .1 }, (s, g) => !g.length && !s.held, 60)
  wrong('盤旋一直往反方向推', 8, 1, s => { const w = s.way; if (s.ring.on) { const a = (w < 0 ? 0 : w) * Math.PI / 4 + Math.PI; s.input.x = Math.cos(a); s.input.y = -Math.sin(a) } else s.input.x = .6 }, (_s, g, w) => !g.includes('ring') && w < 16, 40)
  for (const inv of [false, true]) wrong(`照手指推圈子${inv ? '（下拉爬升）' : ''}`, 8, 0, s => { const h = s.teach; if (h === 'ring' || h === 'circle' || h === 'steer') { const a = (s.way < 0 ? 0 : s.way) * Math.PI / 4; s.input.x = Math.cos(a); s.input.y = -Math.sin(a) * (inv ? -1 : 1) } }, (_s, g) => g.includes('ring'), 60, inv)
  wrong('該甩出去卻按煞車', 8, 2, s => { if (s.ring.on) s.input.brake = true; else s.input.x = .6 }, (_s, g, w) => !g.includes('fling') && w < 16, 60)
  { const sv = pro(freshSave()); sv.stage = sv.mission = 7; delete sv.cnt.m_drop; const s = new Sim(sv); s.begin(7, false, { s: 5, t: 60 }); const B = new Bot(); let seen = '', t = 0; for (; t < 200 && s.phase === 'fly' && s.cur.id !== 'watch'; t += 1 / 60) { if (s.cur.id === 'drop') { s.input.brake = true; if (s.stepT > 40) break } else { B.drive(s); s.input.brake = s.cur.id === 'lift' } s.update(1 / 60); for (const [e, d] of s.events) if (e === 'learned') seen += d; s.events.length = 0 } const ok = !seen && !!s.held; if (!ok) bad.push('爬高時就按著放手'); console.log(`爬高時就先按著放手（四十秒）：學會 ${seen || '（沒有）'}，獵物${s.held ? '還在爪上' : '掉了'} ${ok ? '✓' : '✗'}`) }
  { const s = new Sim(pro(freshSave())); s.begin(1); s.review(); const seen: string[] = []; for (let t = 0; t < 20 && s.lesson.length; t += 1 / 60) { const h = s.teach, i = s.input; if (h && seen[seen.length - 1] !== h) seen.push(h); i.x = h === 'steer' || !h && Math.abs(i.x) > .4 ? .9 : 0; i.y = h === 'pull' || !h && i.y > .4 ? .9 : 0; i.tuck = h === 'tuck' || !h && i.tuck; s.update(1 / 60); s.events.length = 0 } if (seen.join() !== 'steer,pull,tuck' || s.lesson.length) bad.push('重看'); console.log('重看一次：' + seen.join(' → ')) }
  console.log(bad.length ? '沒過：' + bad.join('、') : '通過 操作教學')
}
/** 一直試、一直做錯：四十五秒以後要被帶過去，而且不可以記成學會 */
function exits() {
  const bad: string[] = [], back = (s: Sim) => { const w = s.way, a = (w < 0 ? 0 : w) * Math.PI / 4 + Math.PI; return [Math.cos(a), -Math.sin(a)] }
  const T: [Move, number, number, (s: Sim, t: number) => void][] = [
    ['steer', 0, 0, s => { s.input.x = -.9 }], ['tuck', 0, 1, (s, t) => { s.input.tuck = t % 2 < .12; s.input.x = Math.sin(t) * .5 }], ['pull', 0, 3, (s, t) => { s.input.y = -.6; s.input.x = Math.sin(t * .6) * .6 }], ['circle', 0, 4, (s, t) => { s.input.y = Math.sin(t) * .9 }], ['brake', 0, 5, (s, t) => { s.input.x = Math.sin(t) * .7; s.input.y = .3 }],
    ['sprint', 4, 0, (s, t) => { s.input.x = s.way === 4 ? -.8 : s.way === 0 ? .8 : 0; s.input.brake = t % 3 < .4 }], ['drop', 7, 5, (s, t) => { s.input.x = Math.sin(t) * .3; s.input.y = s.cur.id === 'lift' ? .8 : .2; s.input.tuck = s.cur.id === 'drop' && t % 4 < .4 }],
    ['ring', 8, 0, s => { if (s.ring.on) [s.input.x, s.input.y] = back(s); else s.input.x = 0, s.input.y = .15 }], ['fling', 8, 2, (s, t) => { if (s.cur.id === 'sail' && s.ring.on) s.input.brake = t % 2 < 1; else if (s.ring.on) { const w = Math.max(s.way, 0) * Math.PI / 4; s.input.x = Math.cos(w); s.input.y = -Math.sin(w) } else s.input.x = s.canRing && s.ring.near(s) ? .6 : 0 }],
    ['herd', 9, 0, (s, t) => { const c = s.murmur.c, p = s.falcon.pos, v = s.falcon.vel, x = p.x - c.x, z = p.z - c.z; s.input.x = Math.hypot(x, z) < 420 && v.x * x + v.z * z < Math.hypot(v.x, v.z) * Math.hypot(x, z) * .7 ? .8 : .1; s.input.y = Math.sin(t) * .2 }], ['brake', 9, 4, (s, t) => { s.input.x = Math.sin(t) * .5 }],
  ]
  for (const [k, mi, at, act] of T) {
    const sv = freshSave(); sv.mission = sv.stage = Math.min(mi, 8); for (const q of MISSIONS[mi].steps.slice(0, at)) if (q.learn && q.learn !== k) sv.cnt['m_' + q.learn] = 1; if (mi === 9) sv.cnt.m_ring = sv.cnt.m_fling = 1; const s = new Sim(sv); applyMood(MOODS[s.missionOf(mi).mood]); s.begin(mi, false, at ? { s: at, t: 20 } : undefined); let seen = -1, out = 0, t = 0, got = ''
    for (; t < 260 && s.phase === 'fly'; t += 1 / 60) { const i = s.input; i.x = i.y = 0; i.tuck = i.brake = false; act(s, t); s.update(1 / 60); for (const [e, d] of s.events) if (e === 'learned') got += d + ' '; s.events.length = 0; if (s.must === k && seen < 0) seen = t; if (!out && (s.past(k) || seen >= 0 && s.cur.learn !== k)) out = t; if (out && s.cur.learn !== k && !(k === 'ring' && s.cur.id === 'reach')) break }
    const ok = out > 0 && !got.includes(k) && !knows(sv, k) && (s.phase !== 'fly' || s.cur.learn !== k); if (!ok) bad.push(k); console.log(`一直做錯 ${k}（第${mi + 1}章）：${seen.toFixed(0)}s 開始教、${out.toFixed(0)}s 先帶過、${t.toFixed(0)}s 走到 ${s.phase === 'fly' ? s.cur.id : s.phase}，學會 ${got || '（沒有）'} ${ok ? '✓' : '✗'}`)
  }
  console.log(bad.length ? '沒過：' + bad.join('、') : '通過 每一步都有出口')
}
/** Codex 第五輪逐條的重現步驟 */
function round5() {
  const ok = (n: string, v: boolean, x: any = '') => console.log(v ? '通過' : '失敗', n, x), run = (s: Sim, sec: number, act: (t: number) => void = () => { }, until: () => boolean = () => false, h = 1 / 60) => { let t = 0; for (; t < sec && !until(); t += h) { const i = s.input; i.x = i.y = 0; i.tuck = i.brake = false; act(t); s.update(h); s.events.length = 0 } return t }
  const at = (mi: number, sv = pro(freshSave()), from?: number) => { sv.stage = sv.mission = Math.min(mi, 12); const s = new Sim(sv), M = s.missionOf(mi); applyMood(MOODS[M.mood]); if (M.wind) current.wind = M.wind; s.begin(mi, false, from === undefined ? undefined : { s: from, t: 60 }); s.events.length = 0; return s }
  // 1 舊分頁
  { const S = (o: any) => JSON.stringify({ ...freshSave(), ...o }); ok('1 兩份存檔：挑走得遠的', parseSave(pickSave(S({ mission: 10, pts: 20 }), S({ mission: 8, pts: 16 }))).mission === 10 && parseSave(pickSave(null, S({ mission: 8 }))).mission === 8 && parseSave(pickSave(S({ mission: 8, pts: 16 }), S({ mission: 8, pts: 18 }))).pts === 18 && pickSave(null, null) === null && parseSave(pickSave('{壞', S({ mission: 3 }))).mission === 3) }
  // 2 第八章：放手以後離開很久，兩隻都吃完才回來
  { for (const low of [false, true]) { const s = at(7, undefined, 5), B = new Bot(); let n = 0, t = 0; for (; t < 500 && s.phase === 'fly' && !(s.cur.id === 'drop' && ++n === 2); t += 1 / 60) { B.drive(s); s.update(1 / 60); s.events.length = 0; if (s.cur.id === 'drop' && n === 1) run(s, 60, () => B.drive(s), () => s.cur.id !== 'drop') }
      const f = s.falcon; if (low) f.pos.y = surfaceAt(f.pos.x, f.pos.z) + 40; s.input.brake = true; s.update(1 / 60); const let1 = !s.held; for (const k of s.kids.birds) if (k.st !== 'off' && !k.fed) { k.fed = true; k.st = 'follow' } s.kids.target = null; if (!low) run(s, 60); const id = s.cur.id; const u = run(s, 120, () => { B.drive(s) }, () => s.cur.id === 'home' || s.phase !== 'fly'); ok(`2 第八章${low ? '放手時太低' : '離開一分鐘才回來'}`, let1 && (s.cur.id === 'home' || s.phase === 'nest'), `回來時在 ${id}，${u.toFixed(0)} 秒後走到 ${s.phase === 'fly' ? s.cur.id : s.phase}`) } }
  // 4 剛好推到手指變淡的程度就要進得了圈；快慢不能是零
  for (const x of [.36, .38, .45, .8]) { const sv = freshSave(); const s = at(8, sv), B = new Bot(); run(s, 60, () => B.drive(s), () => s.canRing && !!s.ring.near(s)); const t = run(s, 12, () => { s.input.x = x }, () => s.ring.on); ok(`4 第一次進圈推 ${x}`, s.ring.on && t < 1.3, t.toFixed(2) + 's') }
  // 5 重看不插隊、不放寬
  { const s = at(0, freshSave()); s.review(); run(s, 3, () => { s.input.x = -.9 }); ok('5 按「？」以後往反方向推', !s.knows('steer') && s.must === 'steer' && !s.lesson.length); run(s, 3, () => { s.input.x = .8 }, () => s.cur.id !== 'steer'); run(s, .2); ok('5 下一步示範的是收翅', s.teach === 'tuck', s.teach) }
  { const s = at(1); s.review(); const n = s.lesson.length; s.goto('dive'); (s as any).step = 1; (s as any).enter(); ok('5 換步驟就清掉', n > 0 && !s.lesson.length) }
  // 6 零碎點按、收翅抵消煞車、撿獵物
  { const s = at(0, Object.assign(freshSave(), { cnt: { m_steer: 1 } }), 1); run(s, 30, t => { s.input.tuck = t % .7 < .35 }); ok('6 收翅每次只按 .35 秒', !s.knows('tuck') && !s.held, `進度 ${s.giftK.toFixed(2)}`); const t = run(s, 8, () => { s.input.tuck = true }, () => !!s.held); ok('6 按住就抓得到', !!s.held && s.knows('tuck'), t.toFixed(1) + 's') }
  { const sv = Object.assign(freshSave(), { cnt: { m_steer: 1, m_tuck: 1, m_pull: 1, m_circle: 1 } }), s = at(0, sv, 5); run(s, 60, () => { }, () => s.teach === 'brake'); s.quiet = 0; run(s, 3, () => { s.input.brake = s.input.tuck = true }); ok('6 收翅加煞車不算煞車', !s.knows('brake')); run(s, 40, () => { s.input.brake = s.teach === 'brake' }, () => s.knows('brake')); ok('6 單獨煞車就算', s.knows('brake')) }
  // 7 盤旋時先按住暗的收翅
  { const sv = freshSave(); sv.cnt.m_ring = 1; const s = at(8, sv), B = new Bot(); run(s, 60, () => B.drive(s), () => s.ring.on); run(s, 90, () => { B.drive(s); s.input.tuck = true }, () => s.cur.id === 'sail'); const y = s.cur.id; run(s, 6, () => { s.input.tuck = true }); ok('7 先按住不會自己甩出去', y === 'sail' && s.ring.on && !s.knows('fling') && s.teach === 'release', `${y} ${s.teach}`); run(s, .3); ok('7 放開以後改示範按下', s.teach === 'tuck', s.teach); run(s, 1, () => { s.input.tuck = true }, () => !s.ring.on); ok('7 重新按下才甩出去、才算學會', !s.ring.on && s.knows('fling')); const f = s.falcon; run(s, 3, () => { s.input.tuck = true }); ok('7 手指還按著不會立刻俯衝', f.tuck < .1 && f.vel.y > -8, `收翅 ${f.tuck.toFixed(2)} 下沉 ${(-f.vel.y).toFixed(1)}`) }
  // 10 趕鳥
  { const s = at(9, freshSave()); s.save.cnt.m_ring = s.save.cnt.m_fling = 1; const d0 = s.herdD; run(s, 40, t => { s.input.x = t % 10 < .5 ? .3 : 0 }); ok('10 只在遠處晃：牠們不會自己靠過去', s.cur.id === 'herd' && s.step === 0 && !s.knows('herd') && s.herdD > d0 - 60, `${d0.toFixed(0)} → ${s.herdD.toFixed(0)}`); const B = new Bot(); const t = run(s, 200, () => B.drive(s), () => s.step > 0); ok('10 真的從後面趕就過', s.step > 0 && s.knows('herd'), t.toFixed(0) + 's') }
  // 11 燈海接著玩
  { const s = at(11, undefined, 3), a = s.cur.id, t0 = s.t0; const B = new Bot(); const t = run(s, 90, () => B.drive(s), () => s.phase !== 'fly'); ok('11 燈海最後一段接著玩', a === 'break' && t < 80 && s.phase === 'nest', `從 ${a} 開始（${t0.toFixed(0)}s），${t.toFixed(0)}s 後 ${s.phase}`) }
  // 12 日期調回去
  { const s = freshSave(); s.pts = 20; s.mission = 8; const a = dayOf(s, '2026-12-28'); a.bits = 3; a.best = 700; a.n = 1; s.hist['2026-12-28'] = 3; s.mission = 10; s.pts = 26; dayOf(s, '2026-12-29').bits = 1; const b = dayOf(parseSave(JSON.stringify(s)), '2026-12-28'); ok('12 日期調回去：題目和星星都是那天的', b.bits === 3 && b.best === 700 && b.n === 1 && b.p === 20 && b.m === 8, JSON.stringify(b)); const o = freshSave(); o.hist['2026-12-20'] = 7; ok('12 只有星星、不知道題目的那天只算飛過', dayOf(o, '2026-12-20').bits === 1); for (let i = 0; i < 90; i++) dayOf(o, planFor(new Date(2027, 0, 1 + i), 0).key); ok('12 只留六十天', Object.keys(o.dates!).length === 60) }
  // 13 幀率
  for (const fps of [30, 50, 60, 90]) { const s = at(11, undefined, 2), h = 1 / fps; run(s, 5, () => { s.input.tuck = true }, () => !s.ring.on, h); const a = run(s, 8, () => { }, () => s.cur.id === 'lead', h); s.falcon.pos.set(s.away.x, 400, s.away.z); const b = run(s, 12, () => { }, () => s.phase !== 'fly', h); ok(`13 每秒 ${fps} 格`, Math.abs(a - 1.7) < .15 && Math.abs(b - 3.6) < .15, `${a.toFixed(2)}s ${b.toFixed(2)}s`) }
}
/** 每一章從每一步接著玩，只偶爾碰一下搖桿也要能走到最後 */
function resume() {
  const bot = process.env.WHO === 'bot'
  for (let mi = 0; mi < MISSIONS.length; mi++) { const row: string[] = [], L = MISSIONS[mi].steps
    for (let k = 1; k < L.length; k++) { const sv = pro(freshSave()); sv.stage = sv.mission = mi; const s = new Sim(sv), B = new Bot(), M = s.missionOf(mi); applyMood(MOODS[M.mood]); if (M.wind) current.wind = M.wind; s.begin(mi, false, { s: k, t: 30 }); const from = s.step; let t = 0, fin = '✗'
      for (; t < 400; t += 1 / 60) { if (bot) B.drive(s); else s.input.x = Math.round(t * 60) % 1200 === 0 ? .2 : 0 /* 每二十秒碰一下，表示人還在 */; s.update(1 / 60); s.events.length = 0; if (s.phase === 'nest' && s.phaseT > 1) { s.leaveNest(); if ((s.phase as string) !== 'fly') { fin = '✓'; break } } if (s.phase === 'fail') { fin = '失敗'; break } }
      row.push(`${k}${L[k].id}→${from}${L[from].id} ${fin}${t.toFixed(0)}s`) }
    console.log(`第${mi + 1}章 ` + row.join('｜')) }
}
/** 亂推的人：每五秒看一次離目標多遠，還有隔多久碰到一根羽毛 */
function drift() {
  for (const mi of [0, 1, 4, 5, 200, 201, 203]) { const out: string[] = []; let gap = 0, n = 0, sum = 0, all = 0, see = 0, blind = 0, worst = 0
    for (let k = 0; k < 8; k++) { const r = rng(40 + k * 7 + mi), sv = freshSave(), day = mi >= 200; sv.stage = sv.mission = day ? 8 : mi; if (day) { sv.done = true; sv.pts = 14; sv.prey = 9 } const s = new Sim(sv); if (day) s.plan = planFor(new Date(2026, 11, 25 + mi - 200), 14, 0); const id = day ? DAILY : mi; applyMood(MOODS[s.missionOf(id).mood]); s.begin(id); const row: string[] = []; let nx = 0, tx = 0, ty = 0, tk = 0, last = 0
      let on = mi !== 0; for (let t = 0; t < (mi ? 30 : 75) && s.phase === 'fly'; t += 1 / 60) { if (!on && s.cur.id === 'find') { on = true; last = t } if ((nx -= 1 / 60) < 0) { nx = .4 + r() * 1.2; tx = r() * 2 - 1; ty = r() * 2 - 1; tk = r() < .3 ? .2 + r() : 0 } tk -= 1 / 60; s.input.x = tx; s.input.y = ty; s.input.tuck = tk > 0; s.update(1 / 60); for (const [e] of s.events) if (e === 'mote' && on) { gap = Math.max(gap, t - last); sum += t - last; last = t; n++ } s.events.length = 0; { const f = s.falcon, V = f.speed; if (s.marker && !s.lock || s.cur.id === 'climb') { all++; if (s.trail.motes.some(q => { const l = q.p.distanceTo(f.pos); return q.on && l < 160 && ((q.p.x - f.pos.x) * f.vel.x + (q.p.y - f.pos.y) * f.vel.y + (q.p.z - f.pos.z) * f.vel.z) / V > l * .77 })) { see++; blind = 0 } else worst = Math.max(worst, blind += 1 / 60) } else blind = 0 }
        if (Math.round(t * 60) % 300 === 0) { const q = s.marker?.p; row.push((mi ? '' : s.cur.id + s.falcon.pos.y.toFixed(0) + ':') + (q ? `${q.distanceTo(s.falcon.pos).toFixed(0)}${s.trail.lost > .3 ? '*' : ''}`   : '-')) } }
      out.push(row.join(' ')) }
    console.log(`${mi} 羽毛 ${n} 根、平均隔 ${(sum / Math.max(n, 1)).toFixed(1)}s、最久 ${gap.toFixed(1)}s｜前方看得到羽毛 ${(see / Math.max(all, 1) * 100).toFixed(0)}%、最久沒有 ${worst.toFixed(1)}s\n   ` + out.join('\n   ')) }
}

/** 守巢開場：像測試的人那樣左右亂推（或完全不動），前二十秒有多少時間看得到金鵰、看得到巢 */
function sight(tries: number) {
  const cone = (s: Sim, p: THREE.Vector3, far: number) => { const f = s.falcon, V = Math.max(f.speed, 1), dx = p.x - f.pos.x, dy = p.y - f.pos.y, dz = p.z - f.pos.z, l = Math.hypot(dx, dy, dz), h = Math.atan2(dx, dz) - Math.atan2(f.vel.x, f.vel.z), a = Math.abs(Math.atan2(Math.sin(h), Math.cos(h))), e = Math.asin(dy / Math.max(l, 1)) - Math.asin(Math.max(-1, Math.min(1, f.vel.y / V))) * .6; return l < far && a < .72 && e > -.62 && e < .34 }
  for (const who of ['idle', 'weave', 'kid']) { let eagle = 0, near = 0, nest = 0, n = 0, hits = 0, blind = 0; const row: string[] = []
    for (let k = 0; k < tries; k++) {
      const r = rng(300 + k * 13), sv = freshSave(); sv.stage = sv.mission = k & 1 ? 3 : 0; const s = new Sim(sv); applyMood(MOODS[s.missionOf(3).mood]); s.t = k * 5; s.begin(3); let nx = 0, tx = 0, ty = 0, tk = 0, w = 0, out = 0, hit = 0; const q: string[] = []
      for (let t = 0; t < 20 && s.phase === 'fly'; t += 1 / 60) {
        const i = s.input; i.x = i.y = 0; i.tuck = i.brake = false
        if (who === 'weave') { const a = t / .16 * .35; i.x = Math.sin(a) * .57; i.y = .5 + Math.cos(a * .6) * .3; const c = Math.floor(t / .16) % 27; i.tuck = c >= 4 && c < 10 || c === 13 || c === 22 }
        if (who === 'kid') { if ((nx -= 1 / 60) < 0) { nx = .3 + r() * 1.4; tx = r() * 2 - 1; ty = r() * 2 - 1; tk = r() < .3 ? .2 + r() * 1.4 : 0 } tk -= 1 / 60; i.x = tx; i.y = ty; i.tuck = tk > 0 }
        s.update(1 / 60); for (const [e] of s.events) if (e === 'eagleHit') hit++; s.events.length = 0
        const a = cone(s, s.eagle.p, 420), b = cone(s, s.nest, 420); n++; if (a) { eagle++; w = 0 } else out = Math.max(out, w += 1 / 60); if (a && s.eagle.p.distanceTo(s.falcon.pos) < 160) near++; if (b) nest++
        if (Math.round(t * 60) % 150 === 0) { const E = s.eagle.p, F = s.falcon, x = E.x - F.pos.x, z = E.z - F.pos.z; q.push(`${E.distanceTo(F.pos).toFixed(0)}(${((Math.atan2(x, z) - Math.atan2(F.vel.x, F.vel.z)) * 57 % 360).toFixed(0)}°,高差${(E.y - F.pos.y).toFixed(0)},y${F.pos.y.toFixed(0)} v${F.speed.toFixed(0)} vy${F.vel.y.toFixed(0)})${a ? '看' : ''}${b ? '巢' : ''}`) }
      } hits += hit; blind = Math.max(blind, out); row.push(q.join(' ') + ` 中${hit}`)
    }
    console.log(`${who} 看得到金鵰 ${(eagle / n * 100).toFixed(0)}%（160 公尺內 ${(near / n * 100).toFixed(0)}%）、看得到巢 ${(nest / n * 100).toFixed(0)}%、最久看不到 ${blind.toFixed(1)}s、平均擊中 ${(hits / tries).toFixed(1)}\n   ` + row.slice(0, 6).join('\n   ')) }
  const s = new Sim(freshSave()), n = s.nest; console.log('巢', n.toArray().map(v => v.toFixed(0)).join(), '地面', [-60, -30, 0, 20, 40, 60, 90, 130].map(d => `${d}:${surfaceAt(n.x + d, n.z).toFixed(0)}`).join(' '))
}
/** 前方草原：亂推與照標記飛的人，有多少時間看得到羊、野兔、野鴿，衝散過幾次 */
function life2(tries: number) {
  for (const mi of [0, 1, 4]) { let n = 0, any = 0, land = 0, S = 0, H = 0, D = 0, hit = 0, herd = 0; const t0 = performance.now()
    for (let k = 0; k < tries; k++) { const r = rng(70 + k * 11), sv = freshSave(); sv.stage = sv.mission = mi; const s = new Sim(sv); applyMood(MOODS[s.missionOf(mi).mood]); s.begin(mi); let nx = 0, tx = 0, ty = 0, tk = 0
      for (let t = 0; t < 70 && s.phase === 'fly'; t += 1 / 60) { if ((nx -= 1 / 60) < 0) { nx = .4 + r() * 1.2; tx = r() * 2 - 1; ty = r() * 2 - 1; tk = r() < .3 ? .2 + r() : 0 } tk -= 1 / 60; s.input.x = tx; s.input.y = ty; s.input.tuck = tk > 0; s.update(1 / 60); for (const [e, d] of s.events) { if (e === 'doves' && d.dive) hit++; if (e === 'herd') herd++ } s.events.length = 0
        const f = s.falcon, V = Math.max(f.speed, 1), see = (x: number, y: number, z: number, far: number) => { const a = x - f.pos.x, b = y - f.pos.y, c = z - f.pos.z, l = Math.hypot(a, b, c); return l < far && (a * f.vel.x + b * f.vel.y + c * f.vel.z) / (l * V) > .74 }; if (surfaceAt(f.pos.x + f.vel.x * 5, f.pos.z + f.vel.z * 5) < 6) continue; land++; if (process.env.D && k === 0 && Math.round(t * 60) % 60 === 0) { const M = s.meadow, x = M.c.x - f.pos.x, z = M.c.z - f.pos.z; console.log(t.toFixed(0), s.cur.id, 'y', f.pos.y.toFixed(0), 'agl', f.agl.toFixed(0), '鴿', M.on, Math.hypot(x, z).toFixed(0), 'dy', (M.c.y - f.pos.y).toFixed(0), '角', ((Math.atan2(x, z) - Math.atan2(f.vel.x, f.vel.z)) * 57).toFixed(0), '群速', M.cv.length().toFixed(0)) }
        const M = s.meadow, a = M.herdOn && M.sheep.some((q, i) => i % 6 === 0 && see(q.x, q.y, q.z, 330)), b = M.hareOn && M.hares.some((q, i) => i % 4 === 0 && see(q.x, q.y, q.z, 170)), c = M.on && see(M.c.x, M.c.y, M.c.z, 260); if (a) S++; if (b) H++; if (c) D++; if (a || b || c) any++ } n++ }
    const p = (x: number) => (x / Math.max(land, 1) * 100).toFixed(0) + '%'; console.log(`第${mi + 1}章 在陸地上方 ${(land / 60 / n).toFixed(0)}s：看得到動物 ${p(any)}（羊 ${p(S)}、野兔 ${p(H)}、野鴿 ${p(D)}），衝散野鴿 ${(hit / n).toFixed(1)} 次、羊群跑開 ${(herd / n).toFixed(1)} 次，耗時 ${(performance.now() - t0).toFixed(0)}ms`) }
}
/** 第一章：各種玩家幾秒抓到第一隻、幾秒回到巢 */
export function first(tries: number) {
  for (const who of ['idle', 'one', 'kid', 'mash', 'hold']) { const c: number[] = [], n: number[] = [], v: number[] = []; let falls = 0
    for (let k = 0; k < tries; k++) { const r = rng(500 + k * 19), s = new Sim(freshSave()); applyMood(MOODS.day); s.t = k * 3.3; s.begin(0); let nx = 0, tx = 0, ty = 0, tk = 0, bk = 0, at = 0, home = 0, real = 0
      for (; real < 240; real += 1 / 60) { const i = s.input; i.x = i.y = 0; i.tuck = i.brake = false; tk -= 1 / 60; bk -= 1 / 60
        if (who === 'one') { const h = s.teach; if (h === 'steer') i.x = .8; if (h === 'tuck') tk = .5; if (h === 'pull') { tk = 0; i.y = 1 } i.tuck = tk > 0 }
        if (who === 'kid' || who === 'mash') { if ((nx -= 1 / 60) < 0) { nx = who === 'mash' ? .15 + r() * .3 : .3 + r() * 1.4; tx = r() * 2 - 1; ty = r() * 2 - 1; const a = r(); if (a < .28) tk = who === 'mash' ? .08 : .15 + r() * 1.6; else if (a < .4) bk = .3 + r() } i.x = tx; i.y = ty; i.tuck = tk > 0; i.brake = bk > 0 && !i.tuck }
        if (who === 'hold') { i.tuck = true; i.x = Math.sin(real) }
        s.update(1 / 60); for (const [e] of s.events) { if (e === 'crash') falls++; if (e === 'hit' && !at) { at = real; v.push(s.kmh) } } s.events.length = 0
        if (s.phase === 'nest') { home = real; break } }
      c.push(at || 999); n.push(home || 999) }
    const f = (a: number[]) => { const b = [...a].sort((x, y) => x - y); return `中位 ${b[b.length >> 1].toFixed(1)}、最慢 ${b[b.length - 1].toFixed(1)}` }; console.log(`${who} 抓到第一隻：${f(c)} 秒（時速 ${Math.min(...v).toFixed(0)} 到 ${Math.max(...v).toFixed(0)}）｜回到巢：${f(n)} 秒｜摔 ${falls}`) }
}
/** 第六章完全不動手：每 10 秒印一次在做什麼 */
export function duck() {
  for (const seed of [0, 1, 2]) { const sv = freshSave(); sv.stage = sv.mission = 5; const s = new Sim(sv); applyMood(MOODS.mist); s.t = seed * 7; s.begin(5, false, seed === 2 ? undefined : { s: 1, t: 30 }); let t = 0; const row: string[] = []
    for (; t < 400; t += 1 / 60) { s.update(1 / 60); for (const [e] of s.events) if (['crash', 'miss', 'hit', 'dodge', 'alert', 'grab', 'splash'].includes(e)) row.push(e); s.events.length = 0; if (s.phase !== 'fly') break; if (Math.round(t * 60) % 600 === 0) { const f = s.falcon, q = s.lock?.p ?? s.flock.c; row.push(`\n ${t.toFixed(0)}s ${s.cur.id} h${f.pos.y.toFixed(0)} 鴨h${q.y.toFixed(0)} 距${Math.hypot(q.x - f.pos.x, q.z - f.pos.z).toFixed(0)} 幫${s.help.toFixed(2)} 體${f.stamina.toFixed(2)} v${s.kmh.toFixed(0)} 鎖${s.lock ? 1 : 0}`) } }
    console.log(`== ${seed} ${s.phase} ${t.toFixed(0)}s`, row.join(' ')) }
}
/** 找開場的位置：河道、鴨路線和幾個候選點的地面高、樹冠與坡度 */
export function land() {
  const at = (x: number, z: number) => `${x},${z}:地${surfaceAt(x, z).toFixed(0)}`
  console.log('巢', new Sim(freshSave()).nest.toArray().map(v => v.toFixed(0)).join())
  for (let z = -1000; z <= 1200; z += 200) console.log(z, Array.from({ length: 16 }, (_, i) => surfaceAt(-1700 + i * 200, z).toFixed(0).padStart(4)).join(' '))
  console.log([[-690, 380], [-300, 180], [-90, 520], [320, 742], [560, 120], [900, -300]].map(p => at(p[0], p[1])).join(' '))
}
