// 沒有畫面的試玩：機器人用同一套操作打完四個任務。 node tools/simtest.mjs [任務] [次數]
import * as THREE from 'three'
import { SeaGate } from '../world/seaGate'
import { Balloons } from '../world/balloons'
import { Storm } from '../world/storm'
import { Falls } from '../world/falls'
import { makeSea } from '../world/skysea'
import { TerrainMesh, normalAt, fetchPlace, forest, loadTerrain, place, setPlace, surfaceAt } from '../world/terrain'
import { MOODS, applyMood, current } from '../world/atmos'
import { placeThermals, thermals, windAt } from '../world/wind'
import { Sim } from '../game/sim'
import { DAILY, FREE, FREEM, FREES, MISSIONS, TASKS } from '../game/missions'
import { FEATHERS, KEY, type Move, TRAITS, YEAR, dayOf, freshSave, grow, knows, life, parseSave, pickSave } from '../game/save'
import { SKY_NAME, dayFan, planFor } from '../game/daily'
import { Falcon } from '../game/flight'
import { rng } from '../core/math'
import { Controls, Flick } from '../core/input'
import { VIEW } from '../core/view'
import { Pace } from '../core/pace'
import { after, clock } from '../core/clock'
import { Hud } from '../ui/hud'
import { GameAudio } from '../core/audio'
import { Wake } from '../world/fx'
import { City } from '../world/city'
import { Stage, catchCamera } from '../world/stage'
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
  if (only === -35) return festivalStory()
  if (only === -34) return stormStory()
  if (only === -32) return catchStory()
  if (only === -31) return seaRetry()
  if (only === -33) return dailyCrown()
  if (only === -30) return journey()
  if (only === -29) return seaStory()
  if (only === -28) return slowWind()
  if (only === -27) return opening()
  if (only === -26) return slowRelay()
  if (only === -25) return regressions()
  if (only === -5) return people(tries); if (only === -20) return lessons(); if (only === -21) return exits(); if (only === -24) return relay(); if (only === -23) return round7(); if (only === -22) return round5(); if (only === -6) return resume(); if (only === -7) return drift(); if (only === -8) return sight(tries); if (only === -9) return life2(tries); if (only === -10) return first(tries); if (only === -11) return duck(); if (only === -12) return land(); if (only === -13) return crowd(); if (only === -14) return rehearse(tries); if (only === -4) { const fs = await import('node:fs' as any); fs.writeFileSync('art/forest.bin', forest); fs.writeFileSync('art/thermals.json', JSON.stringify(thermals)); return }   // 給 tools/make_map.py 畫地圖用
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
  const sum: string[] = [], bad: string[] = []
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
    if (fin !== '完成' && fin !== '三趟') bad.push(name + ' ' + s.cur.id + ' 預期完成，實際' + fin)
    sum.push(`${name} #${k + 1} ${fin}${fin === '逾時' ? '在「' + s.cur.text + '」' : ''} ${t.toFixed(0)}s ${(s.topSpeed * 3.6).toFixed(0)}km/h 分${s.res?.score ?? '-'} 評${s.res?.bits ?? '-'} 花式${st.style} 碰${st.bumps} 落空${st.miss} 拍翅${st.flap.toFixed(0)}`); if (!quiet) console.log(`\n== ${name}\n` + log.slice(0, +(process.env.TRACE ?? 90)).join('\n'))
  }
  console.log('\n' + sum.join('\n'))
  if (bad.length) throw Error(bad.join('、'))
}
/** 不用飛的部分：舊檔升級、每日題目的分布、成長與羽毛 */
function assertions() {
  const bad: string[] = []
  return {
    ok(n: string, v: boolean, x: any = '') {
      console.log(v ? '通過' : '失敗', n, x)
      if (!v) bad.push(n + ' 預期 true，實際 false ' + x)
    },
    finish() { if (bad.length) throw Error(bad.join('、')) },
  }
}
function logic() {
  const { ok, finish } = assertions()
  const old = { mission: 4, stage: 4, best: 312.4, prey: 17, dist: 0, done: true, invert: true, quality: 1, music: .4, sfx: .8, tips: 7 }, a = parseSave(JSON.stringify(old))
  ok('舊檔（全破）', a.mission === 4 && a.stage === 4 && a.done && a.prey === 17 && a.invert && a.quality === 1 && a.music === .4 && a.fam.length === 3 && a.stars.join() === '1,1,1,1' && a.v === 2, `點數 ${a.pts} ${life(a.pts).name}`)
  const b = parseSave(JSON.stringify({ mission: 2, stage: 2, best: 250, prey: 1 })); ok('舊檔（打到第三章）', b.mission === 2 && !b.done && b.stars.length === 2 && b.fam.length === 0, `點數 ${b.pts}`)
  ok('升級後再讀一次不重複加', parseSave(JSON.stringify(a)).pts === a.pts && parseSave(JSON.stringify(a)).fam.length === 3); ok('壞檔與空檔', parseSave('{oops').mission === 0 && parseSave(null).pts === 0 && parseSave('{"pts":"x","today":3}').pts === 0, KEY)
  const D = (n: number) => new Date(2026, 11, 25 + n), P = Array.from({ length: 64 }, (_, i) => planFor(D(i), 14)); let rep = 0; P.forEach((p, i) => { if (i && P[i - 1].a === p.a) rep++ })
  ok('同一天結果固定', planFor(D(3), 14).title === planFor(D(3), 14).title && planFor(D(3), 14).goals.map(g => g.id).join() === planFor(D(3), 14).goals.map(g => g.id).join()); ok('連兩天主任務相同的次數', rep === 0, rep)
  const n = (f: (p: (typeof P)[0]) => string) => { const m: Record<string, number> = {}; P.forEach(p => m[f(p)] = (m[f(p)] ?? 0) + 1); return JSON.stringify(m) }; console.log('主任務', n(p => p.a)); console.log('天候', n(p => SKY_NAME[p.mood][0])); console.log('目標', n(p => p.goals.map(g => g.id).sort().join('+')))
  ok('兩個目標不同', P.every(p => p.goals[0].id !== p.goals[1].id)); for (let i = 0; i < 10; i++) { const p = P[i]; console.log(' ', p.key, p.title, '｜', p.mission.sub, '＋', p.b, '｜', p.wind[0], '｜', p.goals.map(g => g.text).join('；')) }
  const s = freshSave(); grow(s, YEAR * 2 + 3); ok('兩年多的成長', life(s.pts).year === 3 && s.fam.length === 6, JSON.stringify(s.fam)); ok('羽毛十二根', FEATHERS.length >= 12)
  finish()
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
const pro = (sv: ReturnType<typeof freshSave>) => { for (const k of ['steer', 'tuck', 'pull', 'circle', 'brake', 'sprint', 'drop', 'ring', 'fling', 'herd', 'aim', 'repel', 'split', 'pass']) sv.cnt['m_' + k] = 1; return sv }
/** 第一次玩：完全不動時，每一刻都有示範、不會替他做完、也不會掉下去；照著示範做的人一步一步學會 */
function lessons() {
  const bad: string[] = [], A = ['steer', 'circle', 'ring', 'tuck', 'pull', 'brake', 'sink', 'release']
  for (const mi of MISSIONS.keys()) { const stop = mi ? '' : 'steer'   // 放著不動：不會過關
    const sv = freshSave(); sv.mission = sv.stage = mi === 12 ? 12 : Math.min(mi, 8); if (mi === 12) { sv.done = true; sv.cnt.m_drop = 0 } const s = new Sim(sv); applyMood(MOODS[s.missionOf(mi).mood]); s.begin(mi); let none = 0, worst = 0, falls = 0, t = 0, y0 = 1e9, got = '', skip = '', last = s.step; const need = s.mission.steps.map(q => q.learn && !s.knows(q.learn) ? q.learn : '')
    for (; t < 150 && s.phase === 'fly'; t += 1 / 60) { s.update(1 / 60); for (const [e, d] of s.events) { if (e === 'crash') falls++; if (e === 'learned') got += d + ' ' } s.events.length = 0; if (s.step > last) { for (let k = last; k < s.step; k++) if (need[k]) skip += need[k] + ' '; last = s.step } y0 = Math.min(y0, s.falcon.agl); none = s.cruise?.stormHint || s.cruise?.demo || s.airCatch?.demo || s.sea?.demo || A.includes(s.teach as string) || s.pressing || s.wind > 0 || s.downT > 0 ? 0 : none + 1 / 60; if (s.phase === 'fly' && none > worst) worst = none }
    const ok = (!stop || s.cur.id === stop) && s.phase === 'fly' && worst < 5.5 && falls < 2 && !got && !skip; if (!ok) bad.push(`放著 第${mi + 1}章`); console.log(`放著不動 第${mi + 1}章：停在 ${s.cur.id}（${t.toFixed(0)}s）、最久沒有示範 ${worst.toFixed(1)}s、摔 ${falls}、最低 ${y0.toFixed(0)}m${got ? '、代學了 ' + got : ''}${skip ? '、沒學就過 ' + skip : ''} ${ok ? '✓' : '✗'}`)
  }
  for (const mi of MISSIONS.keys()) {   // 只照示範做：手指推哪就推哪
    const sv = freshSave(); sv.mission = sv.stage = mi === 12 ? 12 : Math.min(mi, 8); if (mi === 12) { sv.done = true; sv.cnt.m_drop = 0 } const s = new Sim(sv), log: string[] = []; applyMood(MOODS[s.missionOf(mi).mood]); s.begin(mi); let t = 0, on = '', hold = 0, fin = '時間到', w = 0
    for (; t < 480; t += 1 / 60) { const i = s.input; i.x = i.y = 0; i.tuck = i.brake = false; const h = s.teach; if (h && hold <= 0) { on = h; hold = h === 'tuck' ? 2.2 : h === 'brake' ? .3 : 1; w = s.way < 0 ? 0 : s.way } hold -= 1 / 60; if (hold > 0) { if (on === 'tuck') i.tuck = true; else if (on === 'brake') i.brake = true; else { i.x = Math.cos(w * Math.PI / 4); i.y = -Math.sin(w * Math.PI / 4) } } if (h === 'release') hold = 0
      if ((s.cruise?.storm || s.cruise?.festival) && s.cruise.demo) s.cruise.tap()
      if (s.sea?.ready) i.swipe = 1
      if (s.airCatch?.ready) i.swipe = 2 + s.airCatch.drift
      s.update(1 / 60); for (const [e, d] of s.events) { if (e === 'learned') log.push(`${d}${t.toFixed(0)}s`) } s.events.length = 0; if (s.phase === 'nest' && s.phaseT > 1) { s.leaveNest(); if ((s.phase as string) !== 'fly') { fin = '完成'; break } } if (s.phase === 'fail') { fin = '失敗'; break } }
    if (fin !== '完成' || mi === 12 && (!sv.cnt.m_drop || t < 180 || t > 300)) bad.push(`照做 第${mi + 1}章`); console.log(`照示範做 第${mi + 1}章：${fin} ${t.toFixed(0)}s，在 ${s.cur.id}，學會 ${log.join(' ')}`)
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
  // 提前按住煞車須先提示鬆開，且等到真正救援才准放手（另見 -25）。
  wrong('放手鍵提前按住不算學會', 7, 5, s => { s.input.y = .8; s.input.brake = true }, (s, g) => s.cur.id === 'drop' && s.teach === 'releaseBrake' && !g.includes('drop') && !!s.held)
  { const s = new Sim(pro(freshSave())); s.begin(1); s.review(); const seen: string[] = []; for (let t = 0; t < 20 && s.lesson.length; t += 1 / 60) { const h = s.teach, i = s.input; if (h && seen[seen.length - 1] !== h) seen.push(h); i.x = h === 'steer' || !h && Math.abs(i.x) > .4 ? .9 : 0; i.y = h === 'pull' || !h && i.y > .4 ? .9 : 0; i.tuck = h === 'tuck' || !h && i.tuck; s.update(1 / 60); s.events.length = 0 } if (seen.join() !== 'steer,pull,tuck' || s.lesson.length) bad.push('重看'); console.log('重看一次：' + seen.join(' → ')) }
  if (bad.length) throw Error(bad.join('、'))
  console.log('通過 操作教學')
}
/** 一直試、一直做錯：四十五秒以後要被帶過去，而且不可以記成學會 */
function exits() {
  const bad: string[] = [], back = (s: Sim) => { const w = s.way, a = (w < 0 ? 0 : w) * Math.PI / 4 + Math.PI; return [Math.cos(a), -Math.sin(a)] }
  const T: [Move, number, number, (s: Sim, t: number) => void][] = [
    ['aim', 1, 0, s => { s.input.brake = true }], ['repel', 3, 0, s => { s.input.brake = true }],
    ['pass', 6, 3, s => { s.input.brake = true }], ['split', 7, 0, s => { s.input.brake = true }],
    ['steer', 0, 0, s => { s.input.x = -.9 }], ['tuck', 0, 1, (s, t) => { s.input.tuck = t % 2 < .12; s.input.x = Math.sin(t) * .5 }], ['pull', 0, 3, (s, t) => { s.input.y = -.6; s.input.x = Math.sin(t * .6) * .6 }], ['circle', 0, 4, (s, t) => { s.input.y = Math.sin(t) * .9 }], ['brake', 0, 5, (s, t) => { s.input.x = Math.sin(t) * .7; s.input.y = .3 }],
    ['sprint', 4, 0, (s, t) => { s.input.x = s.way === 4 ? -.8 : s.way === 0 ? .8 : 0; s.input.brake = t % 3 < .4 }], ['drop', 7, 5, (s, t) => { s.input.x = Math.sin(t) * .3; s.input.y = s.cur.id === 'lift' ? .8 : .2; s.input.tuck = s.cur.id === 'drop' && t % 4 < .4 }],
    ['ring', 8, 0, s => { if (s.ring.on) [s.input.x, s.input.y] = back(s); else s.input.x = 0, s.input.y = .15 }], ['fling', 8, 2, (s, t) => { if (s.cur.id === 'sail' && s.ring.on) s.input.brake = t % 2 < 1; else if (s.ring.on) { const w = Math.max(s.way, 0) * Math.PI / 4; s.input.x = Math.cos(w); s.input.y = -Math.sin(w) } else s.input.x = s.canRing && s.ring.near(s) ? .6 : 0 }],
    ['herd', 9, 0, (s, t) => { const c = s.murmur.c, p = s.falcon.pos, v = s.falcon.vel, x = p.x - c.x, z = p.z - c.z; s.input.x = Math.hypot(x, z) < 420 && v.x * x + v.z * z < Math.hypot(v.x, v.z) * Math.hypot(x, z) * .7 ? .8 : .1; s.input.y = Math.sin(t) * .2 }], ['brake', 9, 4, (s, t) => { s.input.x = Math.sin(t) * .5 }],
  ]
  for (const [k, mi, at, act] of T) {
    const sv = freshSave(); sv.mission = sv.stage = Math.min(mi, 8); for (const q of MISSIONS[mi].steps.slice(0, at)) if (q.learn && q.learn !== k) sv.cnt['m_' + q.learn] = 1; if (mi === 9) sv.cnt.m_ring = sv.cnt.m_fling = 1; const s = new Sim(sv); applyMood(MOODS[s.missionOf(mi).mood]); s.begin(mi, false, at ? { s: at, t: 20 } : undefined); let seen = -1, out = 0, t = 0, got = '', where = -1
    for (; t < 260 && s.phase === 'fly'; t += 1 / 60) { const i = s.input; i.x = i.y = 0; i.tuck = i.brake = false; act(s, t); s.update(1 / 60); for (const [e, d] of s.events) { if (e === 'learned') got += d + ' '; if (e === 'assist' && d.k === k && !out) { out = t; where = d.to } } s.events.length = 0; if (s.must === k && seen < 0) seen = t; if (out && s.step > where && !(k === 'ring' && s.cur.id === 'reach')) break }
    const ok = out > 0 && !got.includes(k) && !knows(sv, k) && (s.phase === 'nest' || s.phase === 'fly' && s.step > where); if (!ok) bad.push(k); console.log(`一直做錯 ${k}（第${mi + 1}章）：${seen.toFixed(0)}s 開始教、${out.toFixed(0)}s 先帶過、${t.toFixed(0)}s 走到 ${s.phase === 'fly' ? s.cur.id : s.phase}，學會 ${got || '（沒有）'} ${ok ? '✓' : '✗'}`)
  }
  if (bad.length) throw Error(bad.join('、'))
  console.log('通過 每一步都有出口')
}
/** Codex 第五輪逐條的重現步驟 */
function round5() {
  const { ok, finish } = assertions(), run = (s: Sim, sec: number, act: (t: number) => void = () => { }, until: () => boolean = () => false, h = 1 / 60) => { let t = 0; for (; t < sec && !until(); t += h) { const i = s.input; i.x = i.y = 0; i.tuck = i.brake = false; act(t); s.update(h); s.events.length = 0 } return t }
  const at = (mi: number, sv = pro(freshSave()), from?: number) => { sv.stage = sv.mission = Math.min(mi, 12); const s = new Sim(sv), M = s.missionOf(mi); applyMood(MOODS[M.mood]); if (M.wind) current.wind = M.wind; s.begin(mi, false, from === undefined ? undefined : { s: from, t: 60 }); s.events.length = 0; return s }
  // 1 舊分頁
  { const S = (o: any) => JSON.stringify({ ...freshSave(), ...o }); ok('1 新槽優先，空缺或損毀才讀舊槽', parseSave(pickSave(S({ mission: 10, pts: 20 }), S({ mission: 8, pts: 16 }))).mission === 10 && parseSave(pickSave(null, S({ mission: 8 }))).mission === 8 && parseSave(pickSave(S({ mission: 8, pts: 16 }), S({ mission: 8, pts: 18 }))).pts === 16 && pickSave(null, null) === null && parseSave(pickSave('{壞', S({ mission: 3 }))).mission === 3) }
  { const old = { mission: 6, stage: 6, v: 2, stars: [7, 3, 1, 5, 7, 3], fam: [{ n: 2, y: 1 }], fe: 15, cnt: { duck: 4 }, days: 2, pts: 15, hist: { '2026-12-25': 3 }, today: { k: '2026-12-26', bits: 5, best: 640, n: 1, p: 14 }, invert: true, quality: 0, vol: .35, music: 0, sfx: .6, tips: 7, trait: 2, at: { i: 6, s: 1, n: 5, t: 18, v: 120, st: { miss: 1 } } }
    const copy = parseSave(JSON.stringify(parseSave(pickSave(null, JSON.stringify(old)))))
    ok('舊版首次搬移後重讀', Object.entries(old).every(([k, v]) => JSON.stringify(copy[k as keyof typeof copy]) === JSON.stringify(v))) }
  { const s = at(0, freshSave()); run(s, 44.6, () => { s.input.x = -.9 }); run(s, 1, () => { s.input.x = .9 })
    ok('45 秒前轉對且持續推，算親手學會', s.knows('steer') && s.save.cnt.m_steer === 1) }
  { const s = at(0, freshSave()); run(s, 44.6, () => { s.input.x = -.9 }); run(s, 60)
    ok('快到時放手仍等玩家', s.must === 'steer'); run(s, 2, () => { s.input.x = -.9 })
    s.save.mission = 1; ok('帶過後過章重讀仍不算學會', !knows(parseSave(JSON.stringify(s.save)), 'steer')) }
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
  for (const from of [2, 3]) { const s = at(11, undefined, from), a = s.cur.id, t0 = s.t0; const B = new Bot(); const t = run(s, 90, () => B.drive(s), () => s.phase !== 'fly'); ok('11 燈海最後一段接著玩 ' + from, a === (from === 2 ? 'break' : 'lead') && t0 === 60 && t < 80 && s.phase === 'nest', `從 ${a} 開始（${t0.toFixed(0)}s），${t.toFixed(0)}s 後 ${s.phase}`) }
  // 12 日期調回去
  { const s = freshSave(); s.pts = 20; s.mission = 8; const a = dayOf(s, '2026-12-28'); a.bits = 3; a.best = 700; a.n = 1; s.hist['2026-12-28'] = 3; s.mission = 10; s.pts = 26; dayOf(s, '2026-12-29').bits = 1; const b = dayOf(parseSave(JSON.stringify(s)), '2026-12-28'); ok('12 日期調回去：題目和星星都是那天的', b.bits === 3 && b.best === 700 && b.n === 1 && b.p === 20 && b.m === 8, JSON.stringify(b)); const o = freshSave(); o.hist['2026-12-20'] = 7; ok('12 只有星星、不知道題目的那天只算飛過', dayOf(o, '2026-12-20').bits === 1); for (let i = 0; i < 90; i++) dayOf(o, planFor(new Date(2027, 0, 1 + i), 0).key); ok('12 只留六十天', Object.keys(o.dates!).length === 60) }
  // 13 幀率
  for (const fps of [30, 50, 60, 90]) { const s = at(11, undefined, 2), h = 1 / fps; run(s, 5, () => { s.input.tuck = true }, () => !s.ring.on, h); const a = run(s, 8, () => { }, () => s.cur.id === 'lead', h); s.falcon.pos.set(s.away.x, 400, s.away.z); const b = run(s, 12, () => { }, () => s.phase !== 'fly', h); ok(`13 每秒 ${fps} 格`, Math.abs(a - 1.7) < .15 && Math.abs(b - 3.6) < .15, `${a.toFixed(2)}s ${b.toFixed(2)}s`) }
  finish()
}
/** 每一章從每一步接著玩，只偶爾碰一下搖桿也要能走到最後 */
function resume() {
  const bad: string[] = []
  const bot = process.env.WHO === 'bot'
  for (let mi = 0; mi < MISSIONS.length; mi++) { const row: string[] = [], L = MISSIONS[mi].steps
    for (let k = 1; k < L.length; k++) { const sv = pro(freshSave()); sv.stage = sv.mission = mi; const s = new Sim(sv), B = new Bot(), M = s.missionOf(mi); applyMood(MOODS[M.mood]); if (M.wind) current.wind = M.wind; s.begin(mi, false, { s: k, t: 30 }); const from = s.step; let t = 0, fin = '✗'
      for (; t < 400; t += 1 / 60) { if (bot || s.sea || s.airCatch || s.cruise?.storm || s.cruise?.festival) B.drive(s); else s.input.x = Math.round(t * 60) % 1200 === 0 ? .2 : 0 /* 每二十秒碰一下，表示人還在 */; s.update(1 / 60); s.events.length = 0; if (s.phase === 'nest' && s.phaseT > 1) { s.leaveNest(); if ((s.phase as string) !== 'fly') { fin = '✓'; break } } if (s.phase === 'fail') { fin = '失敗'; break } }
      if (fin !== '✓') bad.push('第' + (mi + 1) + '章步驟' + k + ' 預期完成，實際' + fin + ' ' + s.cur.id)
      row.push(`${k}${L[k].id}→${from}${L[from].id} ${fin}${t.toFixed(0)}s`) }
    console.log(`第${mi + 1}章 ` + row.join('｜')) }
  if (bad.length) throw Error(bad.join('、'))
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

/** 第七輪：只跑遊戲邏輯，時鐘、長按和播放器以替身接事件，不啟動 WebGL。 */
async function round7() {
  let n = 0
  const check = (name: string, v: boolean) => { if (!v) throw Error(name); console.log('通過', ++n, name) }
  for (const hz of [30, 60, 90]) {
    const s = new Sim(freshSave()); s.begin(0)
    for (let j = 0; j < 44 * hz; j++) { s.input.x = -.8; s.update(1 / hz) }
    for (let j = 0; j < hz; j++) { s.input.x = .8; s.update(1 / hz) }
    check(hz + ' 格逾時前改推正確方向', s.save.cnt.m_steer === 1)
  }
  const s = new Sim(freshSave()), b = new Bot(); s.begin(0)
  for (let j = 0; j < 9000; j++) { s.update(1 / 60); s.events.length = 0 }
  check('靜置 150 秒仍指向右方', s.must === 'steer' && s.teach === 'steer' && s.way === 0)
  for (let j = 0; j < 3000 && s.must === 'steer'; j++) { s.input.x = -.8; s.update(1 / 60) }
  for (let j = 0; j < 36000 && !s.res; j++) {
    b.drive(s); s.update(1 / 60); s.events.length = 0
    if (s.phase === 'nest') s.leaveNest()
  }
  const replay = new Sim(parseSave(JSON.stringify(s.save))); replay.begin(0)
  check('實際過關重讀後仍示範被帶過的轉向', !!s.res && replay.save.mission === 1 && replay.must === 'steer')
  const home = new Sim(replay.save); home.begin(1, false, { s: 3, t: 80 })
  let guided = false, released = false
  for (let j = 0; j < 1200 && home.phase === 'fly'; j++) {
    home.input.tuck = !released; home.update(1 / 60)
    if (home.teach === 'release') released = true
    if (home.teach === 'steer' && home.marker?.kind === 'nest') guided = true
  }
  check('第二章只按收翅，回巢有手指和巢標記', released && guided)
  const texts = [...MISSIONS, FREEM, FREES].flatMap(m => [m.name, m.reward ?? '', ...m.steps.map(q => q.text), ...m.goals.map(g => g.text)])
  for (const a of Object.values(TASKS)) texts.push(a.place, ...a.steps(3).map(q => q.text))
  for (const f of FEATHERS) texts.push(f.name, f.how)
  const long = texts.filter(t => [...t].length > 8)
  check('任務、挑戰、羽毛短詞 ' + long.join('/'), !long.length)
  for (const mode of ['北方', '南方', '每日']) {
    const v = freshSave(); v.stage = v.mission = 12; v.done = true; v.stars = Array(12).fill(7); v.cnt.m_aim = v.cnt.m_sprint = 0
    const x = new Sim(v); x.south = mode === '南方'
    const m = mode === '每日' ? DAILY : FREE
    if (m === DAILY) for (let d = 1; d < 60; d++) {
      const plan = planFor(new Date(2026, 11, d), 12, 0, 12)
      if (plan.a === 'pigeon') { x.plan = plan; break }
    }
    applyMood(MOODS[x.missionOf(m).mood]); x.begin(m)
    let shown = false
    for (let j = 0; j < 1800; j++) { x.update(1 / 60); if (j >= 1200 && x.teach) shown = true; x.events.length = 0 }
    check(mode + '有星仍重示範、靜置不代學', shown && !x.held && !x.knows('aim') && !x.knows('sprint'))
  }
  const terrain = new TerrainMesh({}), camera = new THREE.PerspectiveCamera(65, 2, .1, 7000)
  const tiles = terrain.mesh.geometry.attributes.aTile as THREE.InstancedBufferAttribute
  camera.position.set(-1200, 400, 300); camera.lookAt(0, 20, 0); camera.updateMatrixWorld()
  terrain.update(camera); const revision = tiles.version; terrain.update(camera)
  check('固定視角不重傳地形', terrain.count > 0 && revision > 0 && revision === tiles.version)
  for (let j = 0; j < 15; j++) { camera.position.z += 50; camera.updateMatrixWorld(); terrain.update(camera) }
  check('移動跨區塊沿用地形緩衝', tiles === terrain.mesh.geometry.attributes.aTile && tiles.version > revision && terrain.count <= tiles.count)
  const wake = new Wake(), samples = new Set((wake as any).P.flat()), pt = new THREE.Vector3(), eye = new THREE.Vector3(1, 2, 3)
  const attr = wake.mesh.geometry.attributes.position as THREE.BufferAttribute
  for (let j = 0; j < 120; j++) wake.update(1 / 60, pt.set(j * .3, 0, 0), pt, eye, 1)
  check('尾流重用 32 個樣本', samples.size === 32 && (wake as any).P.flat().every((v: unknown) => samples.delete(v)) && attr.version > 0 && attr.array.every(Number.isFinite))
  const ver = attr.version; wake.off(); wake.update(1 / 60, pt, pt, eye, 0)
  check('尾流隱藏後停止更新頂點', !wake.mesh.visible && attr.version === ver)
  let writes = 0
  const button = { set innerHTML(_: string) { writes++ }, setAttribute() { writes++ }, classList: { toggle() { writes++ } } }
  const panel = Object.assign(Object.create(Hud.prototype), { last: {}, tuck: button, brake: button })
  panel.mode(false, false); const initial = writes
  for (let j = 0; j < 120; j++) panel.mode(false, false)
  check('常駐雙鍵未變時不寫 DOM', initial > 0 && initial === writes)
  panel.mode(true, true); check('切換衝刺和放手會換圖示', writes === 2 * initial)
  const times: number[] = []; let ms = 0
  const pace = new Pace(() => times.push(ms)); pace.start(1, true, false)
  for (ms = 20; ms <= 15000; ms += 20) pace.tick(ms)
  console.log('固定每格 20ms 時的換檔時間', times)
  check('持續慢格才調整，沒有連格重配', times.length > 1 && times[1] >= 3900 && times.every((t, i) => !i || t - times[i - 1] > 3200))
  pace.uncap = true; times.length = 0
  for (ms = 15020; ms <= 30000; ms += 20) pace.tick(ms)
  check('uncap 不降檔', !times.length)
  const city = new City(), { order, walls, avenue } = city as any
  const cityMeshes = city.group.children.slice()
  const warm = new Set()
  await city.warmOrders(async () => { for (const m of city.group.children) warm.add((m as THREE.Mesh).geometry) })
  check('預熱回呼包含全部四組牆面', warm.size === cityMeshes.length + 3 && order.every((g: THREE.BufferGeometry) => warm.has(g)))
  const cam = new THREE.Camera()
  for (let j = 0; j < 4; j++) { cam.matrixWorld.makeRotationY(j * Math.PI / 2); city.frame(cam, true); check('轉向 ' + j + ' 使用不同的已預熱牆面', warm.delete(walls.geometry)) }
  check('城市四向均有預熱，臨時模型已移除', city.group.children.length === cityMeshes.length && cityMeshes.every(m => city.group.children.includes(m)))
  const streetTris = avenue.geometry.index.count / 3
  check('高樓街景併成一批並預熱，三角形 ' + streetTris, warm.has(avenue.geometry) && avenue.visible && streetTris > 0 && streetTris < 15000)
  const { position, drive } = avenue.geometry.attributes
  check('街樹和樓房不跟車移動', drive.array.every((v:number,i:number) => i%2 || !v || Math.abs(position.getX(i/2)-150)<4))
  city.frame(cam, false)
  check('切換場景不再畫追逐街景', !avenue.visible)
  const G = globalThis as any
  const doc: Record<string, Function> = {}
  G.addEventListener = () => {}
  G.document = { querySelectorAll: () => [], addEventListener: (k: string, f: Function) => doc[k] = f }
  Object.assign(VIEW, { w: 640, h: 360 })
  // 不建立 renderer，只用正交相機跑實際投影。
  const stage = Object.assign(Object.create(Stage.prototype), { cam: new THREE.OrthographicCamera(0, 640, 360, 0, .1, 10) })
  const project = (x: number, y: number, margin: number) => stage.project(new THREE.Vector3(x, 360 - y, -1), margin)
  for (const margin of [12, 40, 58]) {
    const map = project(520, 56, margin), key = project(556, 288, margin)
    check('瞄準與箭頭避開小地圖及動作鍵 ' + margin, map.off && Math.hypot(map.x - 520, map.y - 56) >= 46 + margin && key.off && Math.hypot(key.x - 565.4, key.y - 287.4) >= 48.6 + margin && !project(320, 180, margin).off)
  }
  VIEW.left = 20
  check('瞄準避開左瀏海、預設及當下搖桿', project(65, 180, 52).off && project(140.8, 248, 52).off &&
    stage.project(new THREE.Vector3(300, 160, -1), 52, undefined, 300, 200).off)
  const arrow = stage.project(new THREE.Vector3(320, 179, -1), 58, undefined, 300, 200)
  check('搖桿蓋住中央時箭頭仍看得見', arrow.off && Math.hypot(arrow.x - 300, arrow.y - 200) >= 61.2 + 58)
  check('中央標記搬移後指回原點', Math.abs(arrow.ang - Math.atan2(320 - arrow.x, arrow.y - 181)) < .001)
  const overlay = { gauge: 105, status: true, caption: 0 }
  const projected = (x: number, y: number, pad: number) => stage.project(new THREE.Vector3(x, 360 - y, -1), pad, undefined, 140.8, 248, 112, overlay)
  check('滿桿握把和示範不被瞄準圈蓋住', projected(225, 248, 21).off)
  check('箭頭避開速度表和狀態條', projected(320, 302, 58).y < 255 && projected(320, 58, 58).y >= 113)
  Object.assign(VIEW, { left: 0, w: 522, h: 320 })
  stage.cam = new THREE.OrthographicCamera(0, 522, 320, 0, .1, 10)
  for (const side of [-1,1]) for (const caption of [0,106]) for (const liftX of [0,43]) {
    const p = stage.project(new THREE.Vector3(261 - side * 200,160,-1), 58, undefined, 114.84,208,112,
      {gauge:84,status:false,caption,liftX,liftY:126}, side)
    check('窄框風羽與箭頭同側 ' + [side,caption,liftX], p.off && (p.x - 261) * side > 20 && p.ang === side * Math.PI / 2 &&
      p.x >= 40 && p.x <= 482 && p.y >= 83 && p.y <= 280)
  }
  check('入口網站窄框正中央仍能瞄準', !stage.project(new THREE.Vector3(262, 160, -1), 52).off)
  Object.assign(VIEW, { w: 640, h: 360 })
  const mock = (): any => ({
    style: { setProperty() {} }, classList: { add() {}, toggle() {}, remove() {} },
    getBoundingClientRect: () => ({ left: 42, top: 0, right: 400, bottom: 340, width: 358 }),
    addEventListener(k: string, f: Function) { Object.assign(this, { [k]: f }) },
  })
  const pad = mock(), stick = mock(), tuck = mock(), brake = mock()
  const ctrl = new Controls(pad, stick, mock(), tuck, brake); ctrl.enabled = true
  const touch = { pointerId: 1, clientX: 43, clientY: 339, preventDefault() {} }
  pad.pointerdown(touch); doc.pointermove({ ...touch, clientX: 115 })
  tuck.pointerdown({ ...touch, pointerId: 2 }); ctrl.update(1 / 60)
  const xy = ctrl.anchor.match(/[\d.]+/g)!.map(Number)
  check('瀏海旁搖桿和收翅可同時按', ctrl.tuck && ctrl.x > .9 && xy[0] - ctrl.R >= 42 && xy[1] + ctrl.R <= 340)
  doc.pointerup({ pointerId: 2 }); brake.pointerdown({ ...touch, pointerId: 3 }); ctrl.update(1 / 60)
  check('放開收翅改按煞車不丟搖桿', !ctrl.tuck && ctrl.brake && ctrl.x > .9)
  doc.pointercancel(touch); doc.pointercancel({ pointerId: 3 }); ctrl.update(1 / 60)
  check('取消觸控復位', !ctrl.anchor && !ctrl.x && !ctrl.brake)
  const edgePad = mock()
  edgePad.getBoundingClientRect = () => ({ left: 0, top: 0, right: 358.4, bottom: 360, width: 358.4 })
  const base = mock(), edgeCtrl = new Controls(edgePad, base, mock(), mock(), mock()); edgeCtrl.enabled = true
  for (const [x, y] of [[10, 180], [52, 180], [53, 180], [350, 180], [100, 100], [170, 290], [145, 185]]) {
    edgePad.pointerdown({ ...touch, clientX: x, clientY: y }); edgeCtrl.update(1 / 60)
    const [cx, cy, scale = 1] = edgeCtrl.anchor.match(/[\d.]+/g)!.map(Number)
    check('握把和手勢共用縮放 ' + x, base.style.transform === edgeCtrl.anchor && cx >= (edgeCtrl.R + 25) * scale)
    check('落指為零，手勢避開任務列 ' + [x, y], !edgeCtrl.x && !edgeCtrl.y && cx >= 110 * scale &&
      cx + 110 * scale <= 358.4 && cy - 110 * scale >= 66 && cy + 110 * scale <= 360)
    doc.pointermove({ ...touch, clientX: x - 1, clientY: y }); edgeCtrl.update(1 / 60)
    check('一像素不急轉 ' + x, Math.abs(edgeCtrl.x) < .1)
    if (edgeCtrl.regrip) {
      doc.pointermove({ ...touch, clientX: x === 350 ? 358 : 0, clientY: y }); edgeCtrl.update(1 / 60)
      check('邊緣可直接往外推或照手勢重按 ' + x, (x === 350 ? edgeCtrl.x : -edgeCtrl.x) > .9)
      check('靠邊先抬起 ' + x, !!edgeCtrl.liftAt && !edgeCtrl.repress)
      doc.pointerup(touch); check('抬起後才提示重按 ' + x, edgeCtrl.repress && !edgeCtrl.regrip); edgePad.pointerdown({ ...touch, clientX: cx, clientY: cy })
    }
    const [ax, ay, k = 1] = edgeCtrl.anchor.match(/[\d.]+/g)!.map(Number)
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      doc.pointermove({ ...touch, clientX: ax + 60 * k * dx, clientY: ay + 60 * k * dy }); edgeCtrl.update(1 / 60)
      check('示範終點 ' + [x, y, dx, dy], !edgeCtrl.regrip && dx * edgeCtrl.x - dy * edgeCtrl.y > .9)
    }
    doc.pointerup(touch)
  }
  edgePad.pointerdown({ ...touch, clientX: 43, clientY: 25 })
  check('抬指動畫避開任務列', edgeCtrl.regrip && edgeCtrl.liftY >= 126)
  doc.pointerup(touch)
  edgePad.pointerdown({ ...touch, clientX: 140, clientY: 111 })
  doc.pointermove({ ...touch, clientX: 140, clientY: 27 })
  check('往上拖過門檻不跳回內圈', !edgeCtrl.regrip && edgeCtrl.centerY <= 111)
  doc.pointerup(touch)
  edgeCtrl.enabled = false
  doc.pointerdown({ ...touch, target: { closest: () => true } })
  edgeCtrl.enabled = true
  check('地圖拖曳指不接成搖桿', !edgeCtrl.holding)
  let tick: ((t: number) => void) | undefined, now = performance.now(), active = true, fired = 0, held = 0
  let scheduled = 0
  G.requestAnimationFrame = (f: typeof tick) => { tick = f; scheduled++; return 1 }
  clock.run = () => active
  const step = (n: number) => { while (n--) { now += 100; const next = tick; tick = undefined; next?.(now) } }
  after(1000, () => fired++); step(5)
  let choices: any[] = []
  const hud = Object.create(Hud.prototype); Object.assign(hud, { click() {}, dropHold() {}, e: { panel: { classList: { contains: () => false } } } })
  const fakeAnimation = () => ({ playState: 'running', pause() { this.playState = 'paused' }, play() { this.playState = 'running' } })
  const transition = { ...fakeAnimation(), transitionProperty: 'opacity' }
  G.document.getAnimations = () => [transition]
  hud.flashing = fakeAnimation(); hud.fading = fakeAnimation(); hud.freeze(true)
  const effects = [transition, hud.flashing, hud.fading]
  check('閃光、載入淡出與過場同時暫停', effects.every(a => a.playState === 'paused'))
  hud.freeze(false); check('閃光、載入淡出與過場同時恢復', effects.every(a => a.playState === 'running'))
  G.window = { setTimeout }
  hud.open = () => ({ querySelector: () => ({ addEventListener() {} }) })
  hud.portal = () => {}
  hud.btns = (_: unknown, buttons: any[]) => { choices.push(...buttons) }
  hud.pause({ home: () => held++ })
  choices.find(b => b.t === '回標題').go()
  check('點回標題先等確認', !held && choices.some(b => b.t === '是'))
  await new Promise(r => setTimeout(r, 480)); active = false; hud.dropHold(); choices.find(b => b.t === '是').go(); step(80)
  check('外層暫停時過場不前進', !fired)
  active = true; clock.reset(); step(7); await new Promise(r => setTimeout(r, 180))
  check('恢復只續過場，暫停時不接受確認', fired === 1 && !held)
  after(201, () => fired++); clock.reset(); step(3)
  active = false; now += 60000; active = true; clock.reset(); step(1)
  check('鎖屏完全沒有動畫幀，恢復首幀不扣時', fired === 1)
  step(1); check('恢復後只走剩下的時間', fired === 2)
  clock.playing = () => false
  after(100, () => fired++, true); after(100, () => fired += 10); clock.reset(); step(10)
  check('暫停選單繼續，遊戲音效與提示停住', fired === 12)
  const count = scheduled; step(2)
  check('僅有凍結工作不再要求動畫幀', scheduled === count)
  clock.playing = () => true; clock.reset(); step(2)
  check('遊戲排程從暫停處接續', fired === 13)
  after(100, () => fired++, true); clock.clearPlay(); step(4)
  check('換局取消舊音效', fired === 13)
  const a: any = new GameAudio(), tracks: string[] = []
  a.ctx = {}; a.track = (k: string) => { tracks.push(k); a.tracks[k] = {} }
  G.requestAnimationFrame = (f: () => void) => setTimeout(f, 0)
  await a.prime(true); await a.prime(true)
  check('第一章只建立一次兩首播放器', tracks.join() === 'soar,home')
  await a.prime(false); check('換章補齊播放器且不重建', tracks.length === 8 && new Set(tracks).size === 8)
  let polls = 0, freed = 0
  const gl = { fenceSync: () => ({}), flush() {}, TIMEOUT_EXPIRED: 1, ALREADY_SIGNALED: 2, CONDITION_SATISFIED: 3, WAIT_FAILED: 4,
    clientWaitSync: (_: unknown, flags: number, timeout: number): number => { if (flags || timeout) throw Error('暖機阻塞等待'); return ++polls < 3 ? 1 : 2 },
    deleteSync: () => freed++ }
  stage.r = { getContext: () => gl }
  await stage.finishWarmup(); await stage.finishWarmup()
  check('首次暖機逐格查詢、用完釋放且不重等', polls === 3 && freed === 1)
  for (const [code, state] of [[4, 'failed'], [1, 'timeout']] as const) {
    stage.warmState = 'cold'; gl.clientWaitSync = () => code
    await stage.finishWarmup(0)
    check('暖機未完成 ' + state, stage.warmState === state)
    gl.clientWaitSync = () => 3
    await stage.finishWarmup()
    check('暖機失敗後能重新確認 ' + state, stage.warmState === 'ready')
  }
  stage.draws = 0; stage.invalidateWarmup()
  const freedBefore = freed, wait = stage.finishWarmup()
  stage.invalidateWarmup()
  await Promise.all([wait,stage.finishWarmup()])
  check('暖機等待中追加提交須再同步一次', stage.warmState === 'ready' && freed === freedBefore + 2)
  G.Path2D = G.Image = class {}
  const { GameMap } = await import('../ui/map')
  const map = new GameMap(), loads: (() => void)[] = []
  const tile = { style: { visibility: '' }, decode: () => new Promise<void>(resolve => loads.push(resolve)) }
  Object.assign(map, { mr: { querySelector: () => tile } })
  Sim.swap(1); map.land(); Sim.swap(0); map.land()
  loads[0](); await Promise.resolve()
  check('南圖晚到時不能提早揭開北圖', tile.style.visibility === 'hidden')
  loads[1](); await Promise.resolve()
  check('目前底圖解碼後才顯示', tile.style.visibility === '')
  console.log('第七輪通過', n)
}

function regressions() {
  const bad: string[] = []
  const check = (name: string, ok: boolean) => { console.log(ok ? '通過' : '失敗', name); if (!ok) bad.push(name) }
  const start = (mi: number, at = 0) => {
    const sv = freshSave(); sv.stage = sv.mission = mi; sv.cnt.m_drop = 0
    const s = new Sim(sv); applyMood(MOODS[MISSIONS[mi].mood]); s.begin(mi, false, at ? { s: at, t: 10 } : undefined)
    return s
  }
  for (const natural of [true, false]) {
    const s = start(6, 3)
    let assists = 0, early = false, at = 0, drops = 0
    for (let j = 0; j < 60 * 150 && !drops; j++) {
      s.input.brake = j % 18 === 0
      if (!natural) { s.mate.p.copy(s.falcon.pos); s.mate.p.y += 9 }
      s.update(1 / 60)
      for (const [e,d] of s.events) {
        if (e === 'assist' && d.k === 'pass') { assists++; at = s.stepT }
        if (e === 'passDrop') { drops++; early ||= !assists }
      }
      s.events.length = 0
    }
    check('交接連點煞車不提前放手，救援一次 ' + (natural ? '自然' : '定位'), at >= 45 && assists === 1 && !early && drops === 1 && !s.knows('pass'))
  }
  for (const mi of [7, 12]) for (const period of [0, 60, 8]) {
    const s = start(mi, mi === 7 ? 5 : 2), f = s.falcon
    s.update(1 / 60); f.perched = true; f.pos.y = surfaceAt(f.pos.x, f.pos.z) + .3
    f.air.setScalar(0); f.vel.setScalar(0); s.input.brake = true
    let tookOff = false
    for (let j = 0; j < 180 * 60 && s.cur.id === 'lift'; j++) {
      s.input.brake = !period || j % (period * 2) < period
      s.update(1 / 60); tookOff ||= s.events.some(([e]) => e === 'takeoff'); s.events.length = 0
    }
    check('第' + (mi + 1) + '章落地煞車仍能起飛到放手 ' + period, tookOff && s.cur.id === 'drop' && !s.knows('drop'))
  }
  const checkpoint = (s: Sim) => {
    for (const [e, d] of s.events) if (e === 'step') s.checkpoint(d)
    s.events.length = 0
  }
  {
    const a = { ...freshSave(), mission: 5, pts: 120, days: 60 }
    for (let i = 1; i <= 60; i++) a.hist[new Date(Date.UTC(2026,0,i)).toISOString().slice(0,10)] = 1
    const b = { ...a, mission: 6, hist: { ...a.hist, '2026-03-02': 3 } as Record<string,number>, pts: 121 }
    delete b.hist['2026-01-01']
    const merge = (v: typeof a) => parseSave(pickSave(JSON.stringify(v), JSON.stringify(b)))
    const joined = merge(a)
    check('兩份完整六十天先算聯集再裁切', joined.days === 61 && joined.pts === 123 && Object.keys(joined.hist).length === 60 && merge(joined).pts === 123)
  }
  {
    const merge = (mission: number, step: number) => {
      const a = { ...freshSave(), mission }
      const b = { ...a, days: 1, pts: 2, hist: {'2026-12-27':1}, at: {i:mission,s:step,n:MISSIONS[mission].steps.length,t:80,st:{miss:3}} }
      return new Sim(parseSave(pickSave(JSON.stringify(a), JSON.stringify(b))))
    }
    const duck = merge(5,3); duck.begin(5,false,duck.save.at)
    check('同章接回返巢和每日紀錄', duck.step === 3 && duck.held?.k === 'duck' && duck.save.days === 1 && duck.save.pts === 2)
    const later = { ...freshSave(), mission: 5, days: 1, pts: 2, hist: {'2026-12-28':1} }
    const once = pickSave(JSON.stringify(duck.save), JSON.stringify(later))
    const twice = parseSave(pickSave(once, JSON.stringify(later)))
    check('保留新版檢查點，舊頁每日只領一次', twice.at?.s === 3 && twice.pts === 4 && twice.days === 2)
    const pair = merge(6,4); pair.begin(6,false,pair.save.at)
    check('合併舊分頁中間步驟退回交接點', pair.step === 3 && pair.t0 === 60 && !pair.st.miss)
  }
  // 這兩條街道回窗台會穿進氣柱，必須真的操作收翅才能離開。
  for (const seed of [20,64]) {
    const s = new Sim({ ...freshSave(), mission:8, stage:8 }), bot = new Bot(), steps = FREES.steps
    applyMood(MOODS[s.missionOf(FREE).mood]); s.south = true
    try {
      FREES.steps = TASKS.tower.steps(seed)
      s.begin(FREE)
      let feed = 0, ring = false
      for (let j = 0; j < 700 * 60 && feed < 3; j++) {
        bot.drive(s); s.update(1/60); s.events.length = 0
        ring ||= s.ring.on
        if (s.phase === 'nest' && s.phaseT > 1) { feed++; s.leaveNest() }
      }
      check('南方自由飛行能離開氣柱並交付三趟 ' + seed, ring && feed === 3)
    } finally { FREES.steps = steps }
  }
  // 以兩版 Sim + Bot 實際飛到第 13 章返巢，依各版 step 事件序列化。
  const capture = '{"v":2,"mission":12,"stage":12,"best":176.7490471645461,"prey":10,"dist":0,"done":true,"invert":false,"quality":-1,"eco":false,"music":0.7,"sfx":1,"vol":1,"tips":0,"pts":30,"days":0,"today":{"k":"","bits":0,"best":0,"n":0},"hist":{},"stars":[],"fam":[],"fe":0,"cnt":{"duck":2,"runner":1,"m_drop":1,"teach":1},"trait":0,"top":0,"at":{"i":12,"s":9,"n":10,"t":104,"v":49.096957545707255,"st":{"flap":60.86044391628312,"bumps":3,"miss":0,"hits":2,"low":0,"skim":0,"hurt":0,"splits":0,"style":340}}}'
  const delivery = '{"v":2,"mission":12,"stage":12,"best":176.7490471645461,"prey":8,"dist":0,"done":true,"invert":false,"quality":-1,"eco":false,"music":0.7,"sfx":1,"vol":1,"tips":0,"pts":30,"days":0,"today":{"k":"","bits":0,"best":0,"n":0},"hist":{},"stars":[],"fam":[],"fe":0,"cnt":{"duck":1,"runner":1,"m_drop":1,"teach":1},"trait":0,"top":0,"at":{"i":12,"s":9,"n":10,"t":104,"v":49.096957545707255,"st":{"flap":60.86044391628312,"bumps":3,"miss":0,"hits":2,"low":0,"skim":0,"hurt":0,"splits":0,"style":340}}}'
  for (const [version, raw] of [['3641033', capture], ['cae51a1', delivery]]) {
    const s = new Sim(parseSave(raw)), before = s.save.prey
    s.begin(12, false, s.save.at); checkpoint(s)
    check(version + ' 缺少交付資訊，續玩保留原數量', s.held?.k === 'duck' && s.save.prey === before)
    s.arrive(); s.begin(12, false, parseSave(JSON.stringify(s.save)).at); checkpoint(s); s.arrive()
    check(version + ' 未知版本不重發或提前解鎖', s.save.prey === before && s.save.cnt.duck === (version === '3641033' ? 2 : 1) && !!(s.save.fe & 2) === (version === '3641033'))
  }
  for (const i of [4, 10]) {
    const n = MISSIONS[i].steps.length
    const s = new Sim(parseSave(JSON.stringify({v:2, mission:i, prey:3, cnt:{runner:1,city:1}, at:{i,s:n-1,n,t:22,delivery:1,fed:false}})))
    s.begin(i, false, s.save.at); checkpoint(s); s.arrive()
    check('捕獲統計不能代替交巢 ' + i, s.save.prey === 4 && s.save.cnt.pigeon === 1)
  }
  {
    const a = { ...freshSave(), mission: 4, pts: 12, stars: [3,1,1,1] }
    const b = { ...freshSave(), mission: 5, pts: 13, stars: [1,1,1,1,1], at: {i:5,s:3,n:4,t:83} }
    const merge = () => parseSave(pickSave(JSON.stringify(a), JSON.stringify(b)))
    const s = merge()
    check('合併接回舊分頁返巢檢查點', s.at?.t === 83 && s.at.fed === true && parseSave(pickSave(JSON.stringify(s), JSON.stringify(b))).at?.s === 3)
    check('分岔星星與成長一併補齊', s.pts === 14 && s.stars[0] === 3 && s.fam.length === 3)
    const k = '2026-12-27'
    a.today = {k,p:10,m:4,n:0,best:0,bits:0}
    b.today = {...a.today,n:2,best:790,bits:3}; b.hist[k] = 3; b.days = 1; b.pts += 3
    const merged = merge(), day = dayOf(merged,k)
    check('同題合併領獎與最佳紀錄', day.bits === 3 && day.best === 790 && day.n === 2 && merged.pts === 17 && merged.days === 1 && merged.hist[k] === 3)
    b.today.p = 11; b.today.bits = b.hist[k] = 7; b.pts++
    const same = merge()
    check('10 和 11 點仍是同題', same.today.bits === 7 && same.today.best === 790 && same.pts === 18)
    const plan = (p: number, m: number) => planFor(new Date(2026, 11, 27), p, 0, m)
    const id = (p: number, m: number) => { const q = plan(p,m); return [q.a,q.b,...q.goals.map(g => g.id + g.v)].join() }
    b.today.m = 12
    b.today.p = Array.from({length:28}, (_,i)=>i).find(p => id(p,12) !== id(10,4))
    check('正式出題確認異題', b.today.p !== undefined && id(b.today.p,12) !== id(10,4))
    const other = merge()
    check('不同題保留本題並記已領獎', !other.today.bits && other.today.p === 10 && other.hist[k] === 7)
    const again = new Sim(other), before = other.pts
    again.plan = planFor(new Date(2026, 11, 27), 10, 0, 4)
    again.begin(DAILY); again.step = again.mission.steps.length - 1; again.arrive(); again.leaveNest()
    check('異題重飛當天不重發獎勵', again.plan.key === k && again.res?.pts === 0 && other.pts === before && other.days === 1)
  }
  {
    const s = start(5, 3); s.save.prey = 8; s.save.cnt.duck = 1; checkpoint(s)
    const sv = parseSave(JSON.stringify(s.save))
    s.begin(5, false, sv.at); checkpoint(s); s.arrive()
    check('新檔明存尚未交付，重開後第二隻鴨仍要計數', sv.at?.fed === false && s.save.prey === 9 && s.save.cnt.duck === 2)
  }
  {
    const s = start(2, 3); checkpoint(s); s.arrive()
    s.begin(2, false, parseSave(JSON.stringify(s.save)).at); checkpoint(s)
    const q = s.held!
    s.emit('eagleGrab'); s.update(1 / 60); checkpoint(s)
    const lost = s.cur.id === 'pick' && s.fallen === q
    q.t = 1; q.p.copy(s.falcon.pos); s.update(1 / 60); checkpoint(s)
    const back = s.cur.id === 'home' && s.held === q && s.save.at?.fed
    s.arrive()
    check('風雨回巢動畫重開，被搶再撿不重算', lost && !!back && s.save.prey === 1 && s.save.cnt.pigeon === 1)
  }
  {
    const s = start(5, 3); checkpoint(s); s.save.cnt.m_aim = 1; s.arrive()
    const now = JSON.stringify(s.save), old = JSON.stringify({ ...freshSave(), mission: 5, pts: 88 })
    check('同章高分舊分頁不能沖掉檢查點及學習紀錄', pickSave(now, old) === now)
    const later = JSON.stringify({ ...freshSave(), mission: 7, pts: 20, stars: [3], cnt: { m_aim: 0, m_pass: 0 } })
    check('舊分頁多過一章也不蓋掉進行中的檢查點', pickSave(now, later) === now)
    s.save.at = undefined; s.save.stars = [5]
    const merged = parseSave(pickSave(JSON.stringify(s.save), later))
    check('沒有檢查點才合併較遠章節，保留新版學習與收藏', merged.mission === 7 && merged.pts === 21 && merged.stars[0] === 7 && merged.cnt.m_aim === 1 && merged.cnt.m_pass === 0 && merged.cnt.duck === 1)
  }
  for (const mi of [7, 12]) {
    const s = start(mi, mi === 7 ? 5 : 2)
    let assisted = false, released = 0, prompt = false
    for (let j = 0; j < 180 * 60 && s.cur.id !== 'watch'; j++) {
      s.input.brake = true; s.input.y = .8
      s.update(1 / 60)
      prompt ||= s.cur.id === 'drop' && s.teach === 'releaseBrake'
      for (const [e, d] of s.events) {
        if (e === 'assist' && d.k === 'drop') assisted = true
        if (e === 'letGo') released++
      }
      s.events.length = 0
    }
    check('第' + (mi + 1) + '章爬高前按住煞車，第一次救援不代學', prompt && assisted && released === 1 && s.cur.id === 'watch' && !s.knows('drop'))
    // 幼鳥已追出去才讓獵物落地，走正式的 kidMiss → pick → lift → drop。
    const q = s.kids.target!
    s.update(1 / 60); q.st = 'down'; q.t = 1
    let miss = false, pick = false, lift = false, retry = 0
    for (let j = 0; j < 9000 && retry < 300; j++) {
      if (s.cur.id === 'pick') { pick = true; q.p.copy(s.falcon.pos) }
      if (pick && s.cur.id === 'lift') { lift = true; s.falcon.pos.y += 2 }
      if (lift && s.cur.id === 'drop' && s.teach === 'releaseBrake') retry++
      s.update(1 / 60)
      for (const [e] of s.events) { if (e === 'kidMiss') miss = true; if (e === 'letGo') released++ }
      s.events.length = 0
      if (released > 1) break
    }
    check('第' + (mi + 1) + '章失手後重新教放手，不連續代放', miss && pick && lift && retry === 300 && released === 1 && !s.knows('drop'))
  }
  {
    const s = start(12, 2), bot = new Bot()
    let missed = false, picked = false, raised = false, retried = false
    for (let j = 0; j < 18000 && !retried; j++) {
      bot.drive(s); s.update(1 / 60)
      if (!missed && s.cur.id === 'watch' && s.kids.target && s.stepT > .5) {
        s.kids.target.st = 'down'; s.kids.target.t = 1
      }
      for (const [e] of s.events) {
        if (e === 'kidMiss') missed = true
        if (missed && e === 'grab') picked = true
        if (picked && s.cur.id === 'lift') raised = true
        if (raised && e === 'letGo') retried = true
      }
      s.events.length = 0
    }
    check('幼鳥失手後僅用正常飛行撿回、爬升再放手', retried)
  }
  {
    const s = start(12)
    s.runner.run = true; s.update(1 / 60); s.events.length = 0
    s.runner.q.p.copy(s.falcon.pos); s.runner.q.p.x += 5
    check('五公尺內仍標記林鴿', s.marker?.p === s.runner.q.p)
    s.runner.q.p.copy(s.falcon.pos).addScaledVector(s.falcon.vel, .05)
    s.input.tuck = true; s.update(1 / 30)
    for (const [e, d] of s.events) if (e === 'step') s.checkpoint(d)
    const a = parseSave(JSON.stringify(s.save)).at
    check('30 格同一幀抓到林鴿並爬高，保存第 2 步', s.step === 3 && a?.s === 2 && a.st?.hits === 1)
    check('抓到林鴿不算回巢', !!s.held && s.save.prey === 0)
    for (let j = 0; j < 45; j++) s.update(1 / 60)
    check('衝刺長按不變俯衝', s.teach === 'release' && s.falcon.tuck < .1)
    s.input.tuck = false; s.update(1 / 60)
    s.falcon.pos.y += 200; for (const k of s.kids.birds) k.p.copy(s.falcon.pos).addScalar(150)
    check('高度足夠但孩子太遠，改指孩子並提示減速', s.marker?.kind === 'family' && s.teach === 'brake' && s.cur.bar!(s) < 1)
    s.st.miss = 10; s.input.brake = true; s.update(1 / 60)
    check('高輔助下等待幼鳥仍能煞車', s.help > .45 && s.waitingKid && s.falcon.brake > 0)
    const second = s.kids.birds[1]; second.p.copy(s.falcon.pos)
    check('第二隻在身邊就不用等第一隻', s.kidNear === 1 && s.kids.learner(s.falcon.pos) === second)
    s.begin(9); s.serve(0); s.begin(12, false, a)
    check('濕地接續第 13 章不殘留田鷸', s.held?.k === 'pigeon')
  }
  {
    const s = start(5), b = new Bot(); s.save.cnt.duck = 1
    const advance = (x: Sim) => {
      b.drive(x); x.update(1 / 60)
      for (const [e, d] of x.events) if (e === 'step') x.checkpoint(d)
      x.events.length = 0
    }
    for (let j = 0; j < 24000 && !s.st.hits; j++) advance(s)
    const read = parseSave(JSON.stringify(s.save))
    check('擊中鴨子後離開，尚未帶回不增加收藏', !!s.fallen && read.prey === 0 && read.cnt.duck === 1)
    for (let j = 0; j < 24000 && s.phase === 'fly'; j++) advance(s)
    check('帶鴨回巢才增加一次並解鎖羽毛', s.phase === 'nest' && s.save.prey === 1 && s.save.cnt.duck === 2 && !!(s.save.fe & 2))
    const again = new Sim(parseSave(JSON.stringify(s.save)))
    again.begin(5, false, again.save.at)
    for (let j = 0; j < 24000 && again.phase === 'fly'; j++) advance(again)
    check('回巢動畫中重開，不重複計同一隻鴨', again.phase === 'nest' && again.save.prey === 1 && again.save.cnt.duck === 2)
  }
  for (const [mi, k] of [[1, 'aim'], [3, 'repel'], [7, 'split']] as const) {
    const s = start(mi), f = s.falcon
    if (mi !== 3) s.step = 1
    const p = mi === 1 ? (s.lock = s.flock.birds[0]).p : mi === 3 ? s.eagle.p : s.murmur.c
    f.reset(p.clone().add(new THREE.Vector3(0, 100, -180)), new THREE.Vector3(0, 0, 1), 24)
    s.eagleLock = mi === 3; s.input.tuck = true
    s.input.brake = true
    check(k + ' 雙鍵同按先提示鬆煞車', s.teach === 'releaseBrake')
    s.input.brake = false
    let valid = 0
    for (let j = 0; j < 24; j++) { s.update(1 / 60); if (s.good) valid++ }
    check(k + ' 遠處按對但未命中不記學會', valid >= 18 && p.distanceTo(f.pos) > 100 && !knows(parseSave(JSON.stringify(s.save)), k))
    // 將同一次俯衝移到接觸前一格，仍由正式碰撞、速度、密度判定產生事件。
    s.events.length = 0; s.murmur.cool = s.eagle.cool = f.invuln = 0
    f.pos.copy(p); f.pos.y += 1; f.air.set(0, -35, 25); f.vel.copy(f.air)
    s.update(1 / 60)
    const success = mi === 1 ? 'hit' : mi === 3 ? 'eagleHit' : 'split'
    check(k + ' 真正命中才學會', s.events.some(([e]) => e === success) && s.save.cnt['m_' + k] === 1)
  }
  {
    const s = start(7); s.step = 1; s.murmur.cool = 0
    s.falcon.reset(s.murmur.c, new THREE.Vector3(0, 0, 1), 42)
    s.update(1 / 60)
    check('未親手發動就穿過密集區，無音效事件及冷卻', s.murmur.dense > 110 && !s.murmur.cool && !s.murmur.splits && !s.events.some(([e]) => e === 'split'))
  }
  for (const mi of [6, 7]) {
    const s = start(mi), bot = new Bot(); s.save.cnt.m_aim = 0; s.save.prey = 8
    let waiting = false, target: typeof s.lock = null, prompt = false, pressed = false, hit = false, early = false
    for (let j = 0; j < 18000 && !hit; j++) {
      waiting ||= mi === 6 ? s.mate.mode === 'drive' && !s.must : s.st.splits > 0
      if (target !== s.lock) { target = null; prompt = pressed = false }
      if (waiting && s.must === 'aim' && s.lock && !s.lock.hide) {
        if (s.lock.st === (mi === 6 ? 'driven' : 'flee')) target = s.lock
        if (target && s.teach === 'tuck') prompt = true
      }
      bot.drive(s); pressed ||= prompt && s.input.tuck
      early ||= s.knows('aim')
      s.update(1 / 60)
      hit = s.events.some(([e]) => e === 'hit')
      if (!hit) early ||= s.knows('aim')
      s.events.length = 0
    }
    check(s.mission.name + ' 趕鳥或衝散後有活目標、鎖定和收翅提示', waiting && !!target && prompt && pressed)
    check(s.mission.name + ' 親手命中才重學瞄準', hit && !early && !!target && s.fallen === target && s.save.cnt.m_aim === 1)
  }
  for (const ask of [true, false]) {
    const s = start(3); s.input.brake = true
    if (ask) s.input.x = .8
    for (let j = 0; j < 3600 && !s.events.some(([e]) => e === 'assist'); j++) { s.events.length = 0; s.update(1 / 60) }
    const guided = !!s.nudging && !s.must
    if (!ask) {
      Object.assign(s.input, { x: 0, y: 0, brake: false, tuck: false })
      for (let j = 0; j < 294; j++) s.update(1 / 60)
      check('救援靜置 4.9 秒還未提示', !s.teach && s.quiet > 4.8)
      for (let j = 0; j < 12; j++) s.update(1 / 60)
      check('救援靜置 5.1 秒示範接手', s.teach === 'steer')
    }
    if (ask) {
      s.input.x = .22; s.input.tuck = true; s.update(1 / 60)
      s.input.x = .8; s.update(1 / 60)
      check('持續晃桿亂按不會反覆打斷救援', !!s.nudging && !s.must && !s.knows('repel'))
      s.review()
    } else { s.input.x = .85; s.update(1 / 60) }
    check((ask ? '重看' : '重新推桿') + '能取回救援控制', guided && s.must === 'repel' && !!s.teach && !s.knows('repel'))
  }
  {
    const s = start(6, 3), m = s.mate
    for (let j = 0; j < 80; j++) {
      m.p.copy(s.falcon.pos); m.p.y += 16
      s.input.y = j < 20 ? 0 : -.8
      s.update(1 / 60)
    }
    check('交接點內停住或反推不會填滿進度', m.inRange && !m.hold && !!m.has && !s.knows('pass'))
    for (let j = 0; j < 60; j++) {
      m.p.copy(s.falcon.pos); m.p.y += 16; s.input.y = j < 21 ? .8 : 0
      s.update(1 / 60)
      if (j === 20) check('交接已累積 0.3 秒', m.hold >= .3 && !!m.has)
    }
    check('交接推滿 0.3 秒後回中仍須重推', !!m.has && !m.hold && !s.knows('pass'))
    for (let j = 0; j < 60 && m.has; j++) { m.p.copy(s.falcon.pos); m.p.y += 16; s.input.y = .8; s.update(1 / 60) }
    check('跟手勢接近到伴侶放手才學會交接', !m.has && s.knows('pass') && s.events.some(([e]) => e === 'passDrop'))
    s.input.y = 0; s.update(1 / 60)
    check('交接後玩家回中不重複交接', !m.hold && s.events.filter(([e]) => e === 'passDrop').length === 1)
  }
  if (bad.length) throw Error(bad.join('、'))
}

function relay() {
  for (const prey of [0, 12]) for (const hz of [30, 60]) {
    const old = JSON.stringify({ ...freshSave(), prey, stage: 12, mission: 12, stars: Array(12).fill(7), done: true, pts: 30, cnt: { south: 1, duck: prey ? 1 : 0, pigeon: prey ? 11 : 0 }, fe: 15 })
    const checkpoints = new Map<number, string>()
    const play = (raw: string, from = 0) => {
      const save = parseSave(raw), s = new Sim(save), b = new Bot()
      if (from && save.at?.s !== from) throw Error('讀檔缺少檢查點 ' + from)
      applyMood(MOODS[MISSIONS[12].mood]); s.begin(12, false, save.at)
      if (s.step !== from || s.mission.name !== '山谷接力' || s.mission.place) throw Error('舊檔接續位置')
      if (from && (s.runner.on || s.t0 !== save.at!.t || s.st.hits !== save.at!.st?.hits || s.topSpeed !== save.at!.v ||
        (from === 2 ? s.held?.k !== 'pigeon' : from === 6 ? !s.flock.active || !!s.held : s.held?.k !== 'duck'))) throw Error('接續錯誤 ' + from)
      const need = ['caught', 'letGo', 'kidCatch', 'hit', 'grab', 'nest', 'complete'].slice(from === 9 ? 5 : from === 6 ? 3 : from === 2 ? 1 : 0)
      let j = 0
      for (; j < 400 * hz && !s.res; j++) {
        b.drive(s); s.update(1 / hz)
        if (s.phase === 'nest' && s.phaseT > 4.6) s.leaveNest()
        for (const [e, d] of s.events) {
          if (e === 'step' && s.checkpoint(d) && !from && save.at) checkpoints.set(save.at.s, JSON.stringify(save))
          if (e === 'assist') throw Error('不應靠帶過通關')
          if (e === need[0] && (e !== 'hit' || d.k === 'duck')) need.shift()
        }
        s.events.length = 0
      }
      const read = parseSave(JSON.stringify(save))
      if (!from && (!prey && j / hz < 180 || j / hz > 300)) throw Error('完整流程時間異常 ' + j / hz)
      if (!s.res || need.length || read.mission !== 13 || read.stage !== 13 || !read.stars[12] || !read.stars.slice(0, 12).every(v => v === 7) || (read.fe & 15) !== 15 || read.prey !== 1 + parseSave(raw).prey) throw Error('山谷接力 ' + hz + 'Hz ' + from + ' ' + s.cur.id + ' ' + need)
      console.log(hz + ' 格', '起點', from, '完成', Math.round(j / hz) + 's', '成長 +' + s.res.pts)
      return read
    }
    const done = play(old)
    for (const k of [2, 6, 9]) {
      const raw = checkpoints.get(k)
      if (!raw) throw Error('未寫入檢查點 ' + k)
      play(raw, k)
    }
    const replay = play(JSON.stringify(done))
    if (replay.pts !== done.pts || replay.stars[12] !== done.stars[12]) throw Error('重複領取成長點數')
  }
  console.log('山谷接力通過，30／60 格實際存讀、三處續玩至結算、同星重玩')
}

/** 只看畫面手勢，每次按下、轉向、放開均延遲一秒。每隔幾次推反或按錯。 */
function touchRig() {
  const G = globalThis as any, doc: Record<string, Function> = {}
  G.addEventListener = () => {}
  G.document = { querySelectorAll: () => [], addEventListener: (k: string, f: Function) => doc[k] = f }
  Object.assign(VIEW, { w: 640, h: 360 })
  const mock = (): any => ({
    style: { setProperty() {} }, classList: { add() {}, toggle() {}, remove() {} },
    getBoundingClientRect: () => ({ left: 0, top: 0, right: 358.4, bottom: 360, width: 358.4 }),
    addEventListener(k: string, f: Function) { Object.assign(this, { [k]: f }) },
  })
  const pad = mock(), tuck = mock(), brake = mock(), ctrl = new Controls(pad, mock(), mock(), tuck, brake)
  // 依 640×360 的 CSS 圓心派送 document capture，再交給真正的目標。
  for (const [el, x, y] of [[pad, 140.8, 248], [tuck, 565.4, 287.4], [brake, 468.6, 307.8]]) {
    const down = el.pointerdown
    el.contains = (target: unknown) => target === el
    el.pointerdown = (e: any) => {
      const event = { ...e, target: el, pointerType: 'touch', clientX: el === pad ? e.clientX : x, clientY: el === pad ? e.clientY : y }
      doc.pointerdown(event); down(event)
    }
  }
  const touch = { pointerId: 1, clientX: 140.8, clientY: 248, preventDefault() {} }
  ctrl.enabled = true
  return { pad, tuck, brake, ctrl, touch, doc }
}

/** 重播 small 的雙指節奏，另跑一趟最快照做的路徑。只列首次事件，不把模擬時間當成幀耗時。 */
function opening() {
  for (const release of [0,1,2,3]) {
    const { pad, tuck, ctrl, touch, doc } = touchRig()
    pad.pointerdown({...touch,clientX:140,clientY:140})
    doc.pointermove({...touch,clientX:140,clientY:85})
    tuck.pointerdown({...touch,pointerId:2})
    const anchor = ctrl.anchor
    ctrl.enabled = false; ctrl.release()
    if (release & 1) doc.pointerup(touch)
    if (release & 2) doc.pointerup({pointerId:2})
    ctrl.enabled = true; ctrl.update(1/60)
    if (ctrl.holding !== !(release & 1) || ctrl.tuck !== !(release & 2) || ctrl.regrip ||
        ctrl.holding && (ctrl.anchor !== anchor || ctrl.y < .9)) throw Error('暫停接回握法 ' + release)
  }
  for (const follow of [false, true]) {
    const { pad, tuck, ctrl, touch, doc } = touchRig(), s = new Sim(freshSave())
    applyMood(MOODS.day); s.begin(0)
    const x = 640 * .16, y = 360 * .72, seen = new Set<string>()
    pad.pointerdown({ ...touch, clientX: x, clientY: y })
    let next = 0, up = -1, i = 0
    console.log(follow ? '照做' : 'small')
    for (let j = 0; j < 1800; j++) {
      const ms = j * 1000 / 60
      if (up >= 0 && ms >= up) { doc.pointerup({ pointerId: 2 }); up = -1 }
      if (follow && !j) doc.pointermove({ ...touch, clientX: x + 60, clientY: y })
      if (follow && s.cur.id === 'stoop' && !ctrl.tuck) tuck.pointerdown({ ...touch, pointerId: 2 })
      if (!follow && ms >= next) {
        const a = i * .35
        doc.pointermove({ ...touch, clientX: x + Math.sin(a) * 34, clientY: y - 30 - Math.cos(a * .6) * 18 })
        next += 140
        if (i % 9 === 4) {
          tuck.pointerdown({ ...touch, pointerId: 2 })
          const hold = i % 27 === 4 ? 900 : 110
          up = ms + hold; next += hold
        }
        i++
      }
      if (!follow && j === 48) { ctrl.enabled = false; ctrl.release(); ctrl.enabled = true }
      ctrl.update(1 / 60)
      if (!follow && j === 48 && (!ctrl.holding || !ctrl.tuck)) throw Error('雙指沒有接回')
      if (!follow && j === 90 && ctrl.tuck) throw Error('收翅放開仍然按住')
      Object.assign(s.input, { x: ctrl.x, y: ctrl.y, tuck: ctrl.tuck })
      s.update(1 / 60)
      const mark = (name: string) => { if (!seen.has(name)) { seen.add(name); console.log(Math.round(ms), name) } }
      for (const [e, d] of s.events) mark(e === 'step' ? 'step ' + d.s : e === 'learned' ? 'learned ' + d : e)
      if (s.teach) mark('hint ' + s.teach)
      if (ctrl.tuck && s.falcon.tuck > .4 && !s.falcon.perched && s.phase === 'fly') mark('tuck')
      if (s.falcon.speed > 30 && s.falcon.tuck > .3) mark('rush')
      s.events.length = 0
    }
    if (!seen.has('tuck') || !seen.has('learned steer') || !seen.has('step 1') || follow && (!seen.has('hit') || !seen.has('learned tuck')) || !follow && seen.has('learned tuck')) throw Error('開場輸入沒有生效')
  }
}
function slowRelay() {
  const { pad, tuck, brake, ctrl, touch, doc } = touchRig()
  let passed = 0
  for (let n = 0; n < 10; n++) {
    const hz = n % 2 ? 60 : 30, r = rng(2100 + n), sv = freshSave()
    sv.done = true; sv.stage = sv.mission = 12; sv.prey = 12; sv.pts = 30; sv.cnt.m_sprint = sv.cnt.m_drop = sv.cnt.m_aim = n % 4 < 2 ? 0 : 1
    const s = new Sim(sv); applyMood(MOODS[MISSIONS[12].mood]); s.t = n * 5.1; s.begin(12)
    let previous = -1
    const queue = Array<number>(hz).fill(-1), assist: string[] = [], seen = new Set<number>()
    let wrong = 0, next = 3 + n % 5, last = -1, mistake = 0, visible = 0, j = 0, action = -1
    for (; j < hz * 600 && !s.res && s.phase !== 'fail'; j++) {
      visible++
      // 每 1/3 秒看一次手勢。錯誤也先排隊，不用當下的提示修正一秒前的動作。
      if (j % (hz / 3) === 0) {
        const h = visible > hz * .6 ? s.teach : null
        const cue = !h || h === 'release' || h === 'releaseBrake' ? -1 : h === 'tuck' ? 8 : h === 'brake' ? 9 : s.direction(h) === -1 ? (Math.floor(j / hz) % 2 ? 4 : 0) : s.direction(h)
        if (cue >= 0 && cue !== last && --next === 0) { next = 6 + Math.floor(r() * 7); mistake = 2; wrong++ }
        last = cue
        action = cue < 0 || mistake <= 0 ? cue : cue >= 8 ? 17 - cue : (cue + 4) % 8
        if (mistake > 0) mistake--
      }
      queue.push(action)
      const delayed = queue.shift()!
      if (previous !== delayed) {
        doc.pointerup(touch); previous = delayed
        if (delayed === 8 || delayed === 9) (delayed === 8 ? tuck : brake).pointerdown(touch)
        else if (delayed >= 0) {
          const angle = delayed * Math.PI / 4
          pad.pointerdown(touch)
          doc.pointermove({ ...touch, clientX: touch.clientX + Math.round(Math.cos(angle) * 60), clientY: touch.clientY + Math.round(Math.sin(angle) * 60) })
        }
      }
      ctrl.update(1 / hz)
      s.input.x = ctrl.x; s.input.y = ctrl.y; s.input.tuck = ctrl.tuck; s.input.brake = ctrl.brake
      s.update(1 / hz)
      if (s.phase === 'nest' && s.phaseT > 4.6) s.leaveNest()
      for (const [e, d] of s.events) {
        if (e === 'step') { visible = 0; seen.add(d.s) }
        if (e === 'assist') assist.push(d.k)
      }
      s.events.length = 0
    }
    doc.pointerup(touch)
    const ok = !!s.res && sv.mission === 13 && sv.prey === 13 && seen.size === 10 && wrong > 0 && assist.length === 0
    if (ok) passed++
    console.log('#' + (n + 1), hz + '格', ok ? '完成' : '未過 ' + s.cur.id, Math.round(j / hz) + 's', '做錯', wrong, '救援', assist.join(',') || '無')
  }
  console.log('慢一秒舊玩家', passed + '/10')
  if (passed !== 10) throw Error('山谷接力慢反應')
}

/** 每 1.2 秒才回應上次看到的方向。每五次恰三次正確，失手推反。 */
function slowWind() {
  const { ok, finish } = assertions()
  const enter = (raw: string) => {
    const s = new Sim(parseSave(raw)); applyMood(MOODS.day); s.begin(13, false, s.save.at)
    return s
  }
  const old = JSON.stringify({v:2, mission:13, stage:13, done:true, stars:Array(13).fill(7), pts:36, prey:13, cnt:{duck:2}})
  const review = enter(old)
  review.input.x = 1
  for (let i = 0; i < 60 && !review.good; i++) review.update(1/60)
  review.review()
  ok('按問號重播，壓翼進度隨放手歸零', review.bankReplay > 0 && review.good && review.cur.bar!(review)! > 0)
  review.input.x = 0; review.update(1/60)
  ok('中斷不累加也不代學', !review.cur.bar!(review) && !review.knows('bank') && !review.good)
  const short = enter(old)
  for (let j = 0; j < 60 * 46 && !short.step; j++) { short.input.x = j % 60 < 18 ? 1 : 0; short.update(1 / 60) }
  ok('方向正確但反覆短推仍有出口', short.step === 1 && short.save.cnt.m_bank === 0 && short.events.some(([e]) => e === 'assist'))
  for (const step of [0,1]) {
    const s = enter(old)
    if (step) s.begin(13,false,{s:step,t:2.375})
    for (const [e,d] of s.events) if (e === 'step') s.checkpoint(d)
    for (let j = 0; j < 1291; j++) s.update(1 / 60)
    const copy = enter(JSON.stringify(s.save))
    ok('續玩保留三次失手和小數秒 ' + step, copy.step === step && copy.st.miss === 3 && copy.t0 === s.t0)
  }
  const untouched = enter(old)
  for (let j = 0; j < 3600; j++) untouched.update(1 / 60)
  ok('整分鐘不操作不代學', !untouched.step && !untouched.knows('bank') && untouched.teach === 'steer')
  const idle = enter(old)
  idle.input.x = -1; idle.update(1 / 60); idle.input.x = 0
  for (let j = 0; j < 1800; j++) idle.update(1 / 60)
  const times = [idle.t0,idle.stepT,idle.gateTime].join()
  for (let j = 0; j < 3600; j++) idle.update(1 / 60)
  ok('靜置兩種計時一致', times === [idle.t0,idle.stepT,idle.gateTime].join())
  ok('靜置不過關不學會', !idle.step && !idle.knows('bank') && idle.teach === 'steer' && idle.way === 0)
  idle.input.x = -.8; idle.update(1 / 60)
  ok('靜置回來仍可自己試', idle.step === 0)
  for (let j = 0; j < 60 * 43 && !idle.step; j++) idle.update(1 / 60)
  ok('錯過倒數仍有出口，救援不代學', idle.step === 1 && !idle.knows('bank') && idle.events.some(([e]) => e === 'assist'))
  for (let n = 0; n < 10; n++) {
    const hz = n % 2 ? 60 : 30, r = rng(1400 + n), {pad, ctrl, touch, doc} = touchRig()
    let s = enter(old), assisted = 0, learned = 0, saved = false, j = 0, pending = 0
    const bag: boolean[] = []
    for (; j < hz * 220 && !s.res; j++) {
      if (j % (hz * 1.2) === 0) {
        doc.pointerup(touch)
        if (pending) {
          if (!bag.length) bag.push(true, true, true, false, false)
          const hit = bag.splice(Math.floor(r() * bag.length), 1)[0]
          pad.pointerdown(touch)
          doc.pointermove({...touch, clientX: touch.clientX + (hit ? 1 : -1) * pending * 54})
        }
        pending = s.teach === 'steer' && s.stepT > .6 ? s.way === 4 ? -1 : s.way === 0 ? 1 : 0 : 0
      }
      ctrl.update(1 / hz); s.input.x = ctrl.x; s.update(1 / hz)
      if (s.phase === 'nest' && s.phaseT > 4.6) s.leaveNest()
      for (const [e,d] of s.events) {
        if (e === 'step') s.checkpoint(d)
        if (e === 'assist') assisted++
        if (e === 'learned' && d === 'bank') learned++
      }
      s.events.length = 0
      if (!saved && s.step === 3) {
        const raw = JSON.stringify(s.save), t = s.save.at?.t
        s = enter(raw); saved = s.step === 3 && s.t0 === t && s.knows('bank')
        doc.pointerup(touch); pending = 0
      }
    }
    doc.pointerup(touch)
    const end = JSON.parse(JSON.stringify(s.save))
    const bits = 1 | (s.st.miss ? 0 : 2) | (s.t0 <= 60 ? 4 : 0)
    const pts = 2 + Number(!s.st.miss) + Number(s.t0 <= 60)
    ok('追風慢反應 #' + (n+1), saved && learned === 1 && !assisted && !!s.res && end.mission === 14 && !end.at &&
      end.stars[13] === bits && s.res.bits === bits && s.res.pts === pts && end.pts === 36 + pts && end.stars.slice(0,13).every((v: number) => v === 7) && end.cnt.duck === 2, Math.round(j/hz) + 's ' + s.cur.id + ' 救援' + assisted)
  }
  const replay = enter(old)
  for (const [t,miss,bits,pts] of [[60.01,1,1,2],[60,0,7,2],[60,0,7,0]]) {
    replay.begin(13,false,{s:6,t,st:{miss}})
    for (const [e,d] of replay.events) if (e === 'step') replay.checkpoint(d)
    replay.events.length = 0
    replay.arrive(); replay.leaveNest()
    ok('一分鐘邊界及同星重玩 ' + [t,miss,bits,pts], replay.res?.bits === bits && replay.res.pts === pts && !replay.save.at)
  }
  finish(); console.log('追風計時 1.2 秒／60% 10/10')
}

async function seaRetry() {
  const { ok, finish } = assertions(), { ctrl } = touchRig()
  const pad: any = { classList: { contains: () => false }, addEventListener(k: string, f: Function) { this[k] = f } }
  ctrl.bindFlick(pad)
  const touch = { pointerId: 1, clientX: 400, clientY: 210, timeStamp: 0 }
  pad.pointerdown(touch); pad.lostpointercapture?.(touch)
  pad.pointerdown({ ...touch, pointerId: 2, timeStamp: 100 })
  pad.pointerup({ ...touch, pointerId: 2, clientX: 450, timeStamp: 250 })
  ok('撥到一半失去觸控捕捉，下一指仍可橫撥', ctrl.flick.take() === 1)
  pad.pointerdown(touch); ctrl.release()
  pad.pointerup({ ...touch, clientX: 450, timeStamp: 150 })
  ok('暫停取消未完成的橫撥', !ctrl.flick.take())

  const a = new Sim(Object.assign(freshSave(), { mission: 14 })), bot = new Bot()
  const fly = (s: Sim, seconds: number) => {
    for (let j = 0; j < seconds * 60; j++) {
      bot.drive(s); s.update(1/60)
      for (const [e,d] of s.events) if (e === 'step') s.checkpoint(d)
      s.events.length = 0
    }
  }
  a.begin(14); fly(a, 7)
  const b = new Sim(parseSave(JSON.stringify(a.save)))
  b.begin(14, false, b.save.at)
  ok('第一道門後中途離開，續玩保留飛行位置與時間', b.step === 1 && b.t0 === a.t0 && b.sea!.distance === a.sea!.distance)
  fly(a, 9); fly(b, 9)
  ok('同樣準時穿過第二道門，續玩沒有少給連擊分', b.st.hits === 2 && b.chain === 2 && b.st.style === a.st.style, [a.st.style, b.st.style])
  b.begin(14)
  ok('重來清掉本趟分數與位置，保留已學的手勢', !b.chain && !b.st.hits && !b.sea!.distance && b.save.cnt.m_edge === 1)
  b.begin(0)
  ok('重玩舊關不殘留橫撥輸入或門', !b.sea && !b.input.swipe && b.cur.id === 'steer')

  // 只替換 WebGL 暖機，沿用 Stage 的開關場與貼圖列舉。
  const scene = new THREE.Scene(), sea = makeSea(0), albedo = new THREE.DataArrayTexture(), detail = new THREE.DataArrayTexture()
  const terrain = new TerrainMesh({ albedo, detail })
  scene.add(sea, new THREE.Mesh(new THREE.BufferGeometry(), new THREE.ShaderMaterial({ uniforms: terrain.uni })))
  const stage = Object.assign(Object.create(Stage.prototype), { scene, sea, terrain, warm() {} })
  const before = stage.textures(), children = scene.children.length
  for (let i = 0; i < 5; i++) {
    const cave = i % 2 === 0, n = cave ? 18 : 10
    await stage.openSea(cave, n)
    let freed = 0
    const group = stage.gate.group as THREE.Group
    for (const m of group.children as THREE.InstancedMesh[]) {
      m.geometry.addEventListener('dispose', () => freed++)
      m.addEventListener('dispose', () => freed++)
    }
    ;((group.children[0] as THREE.Mesh).material as THREE.Material).addEventListener('dispose', () => freed++)
    const shared = stage.textures().size === before.size
    stage.closeSea()
    const after = stage.textures()
    ok('進出海蝕門後物件、貼圖與釋放數 ' + (i+1), shared && !stage.gate && scene.children.length === children &&
      freed === n*2+1 && before.size === after.size && [...before].every(t => after.has(t)), [children, before.size, freed])
  }
  finish()
}

// 從舊版全破存檔按主鈕開始。按遊戲的 step 事件寫入，穿到一半完全重建玩家與模擬器。
function seaStory() {
  const { ok, finish } = assertions()
  const finger = new Flick()
  const event = (x: number, y: number, t: number) => ({ clientX: x, clientY: y, timeStamp: t, pointerId: 7 }) as PointerEvent
  const flick = (x: number, y = 0, ms = 170) => {
    finger.down(event(0, 0, 0)); finger.move(event(x, y, ms)); finger.up(7)
    return finger.take()
  }
  ok('點按、直推、慢拖、取消都不算橫撥', !flick(12) && !flick(40, 60) && !flick(84, 0, 650) && !finger.take())
  ok('左右都只觸發一次', flick(52) === 1 && !finger.take() && flick(-65) === -1 && !finger.take())
  let save = parseSave(JSON.stringify({ ...freshSave(), mission: 14, done: true, stage: 14, pts: 61, stars: Array(14).fill(7), cnt: { m_bank: 1 } }))
  ok('舊版全破首頁下一章霧崖，舊星等和成長保留', MISSIONS[save.mission]?.sea === 1 && save.pts === 61 && save.stars[13] === 7 && !save.cnt.m_edge)
  const s0 = new Sim(parseSave(JSON.stringify(save)))
  s0.begin(14); s0.input.swipe = flick(-62)
  for (let j = 0; j < 1300; j++) s0.update(1/60)
  ok('太早撥或放著都不過，示範持續，有出口', !s0.step && !s0.save.cnt.m_edge && !!s0.sea?.demo && s0.sea.canSkip)
  s0.sea!.skip = true
  for (let j = 0; j < 60; j++) s0.update(1/60)
  ok('略過不記學會也不送準時分', s0.step === 1 && !s0.save.cnt.m_edge && !s0.st.hits && !!s0.sea?.demo)
  for (const mi of [14, 15]) {
    let game = new Sim(save), t = 0, reload = false, seen = false, lit = false
    game.begin(save.mission)
    // 只建幾何與相機，不建立 renderer 或圖形環境。
    const albedo = new THREE.DataArrayTexture(), detail = new THREE.DataArrayTexture()
    const ground = new TerrainMesh({ albedo, detail }), water = makeSea(0)
    const reef = water.material.uniforms.uReef.value
    const gate = new SeaGate(game.sea!, ground.uni, reef), cam = new THREE.PerspectiveCamera(52, 915/412, .35, 17000), scene = new THREE.Scene()
    scene.add(gate.group)
    applyMood(MOODS[game.mission.mood])
    let freed = 0, lights = 0, sprays = 0, impacts = 0, surf = false, exitFrames = 0, width = Infinity, peakTris = 0, peakCalls = 0
    const foam = { emit(k: number, _p: unknown, _v: unknown, n: number) { if (k === 1) sprays++; if (k === 1 && n >= 30) impacts++ } } as unknown as Parameters<SeaGate['frame']>[2]
    const ray = new THREE.Raycaster(), center = new THREE.Vector3(), edge = center.clone()
    const mat = (gate.group.children[0] as THREE.Mesh).material as THREE.ShaderMaterial
    ok('岩壁沿用地形顏色、法線與雙尺度投影', mat.uniforms.tAlb.value === albedo && mat.uniforms.tDet.value === detail &&
      mat.fragmentShader.includes('DET(S,.085,0.)') && mat.fragmentShader.includes('ALB(S,.32,5.)'))
    for (const mesh of gate.group.children as THREE.InstancedMesh[]) {
      mesh.geometry.addEventListener('dispose', () => freed++)
      if (!mesh.count || mesh.count > mesh.instanceMatrix.count) throw Error('岩柱數目超過批次')
      // 封口和側壁分開編號，按位置合併後每條邊必須有反向鄰面。
      const g = mesh.geometry, edges = new Set<string>(), matrix = new THREE.Matrix4()
      for (let k = 0; k < mesh.count; k++) {
        mesh.getMatrixAt(k, matrix)
        if (!(matrix.determinant() > 0)) throw Error('岩石縮放翻面')
      }
      for (let j = 0; j < g.index!.count; j += 3) {
        const pts = [0,1,2].map(k => new THREE.Vector3().fromBufferAttribute(g.attributes.position, g.index!.getX(j+k)))
        const [a,b,c] = pts
        const normal = THREE.Triangle.getNormal(a,b,c,new THREE.Vector3())
        if (normal.dot(a) <= 0) throw Error('岩面朝內或退化 ' + [mi,j])
        const ids = pts.map(v => v.toArray().map(x => Math.round(x * 1e5)).join(','))
        ids.forEach((x,k) => {
          const y = ids[(k+1)%3]
          if (!edges.delete(y+'>'+x)) edges.add(x+'>'+y)
        })
      }
      if (edges.size) throw Error('崖面有開口')
    }
    const hz = mi === 14 ? 30 : 60
    let narrowest = 1
    for (; t < 300 && game.phase === 'fly'; t += 1/hz) {
      const r = game.sea!
      if (!game.marker || !Number.isFinite(game.falcon.pos.x) || surfaceAt(game.falcon.pos.x, game.falcon.pos.z) >= game.falcon.pos.y) throw Error('航線不在海面或缺指引')
      gate.camera(r, game.falcon, cam)
      if (gate.frame(r, 1/hz, foam)) lights++
      let calls = 0, tris = 0
      for (const mesh of gate.group.children as THREE.InstancedMesh[]) if (mesh.visible) {
        calls++; tris += mesh.count * mesh.geometry.index!.count / 3
      }
      peakCalls = Math.max(peakCalls,calls); peakTris = Math.max(peakTris,tris)
      surf ||= reef.z > .9
      cam.updateMatrixWorld()
      if (r.eta <= 1.04) {
        // 在主角飛行高度投影兩側最窄面，含石柱前後厚度、彎道與鏡頭滾轉。
        const mesh = gate.group.children[r.index] as THREE.InstancedMesh
        const geo = mesh.geometry, a = geo.attributes.geology, m = new THREE.Matrix4()
        for (const aspect of [640/360, 915/412, 21/9]) {
          cam.aspect = aspect; gate.camera(r, game.falcon, cam); cam.updateMatrixWorld()
          let left = -1, right = 1
          for (let j = 0; j < mesh.count; j++) {
            if (Math.abs(a.getX(j)) !== 3) continue
            mesh.getMatrixAt(j, m)
            const side = Math.sign(a.getX(j))
            for (const z of [-.35,.35]) {
              edge.set(-side * Math.cos(Math.PI/10), 0, z).applyMatrix4(m)
              edge.x += side * mat.uniforms.spread.value * (a.getZ(j) - mat.uniforms.course.value)
              edge.y = r.target.y; edge.project(cam)
              if (side < 0) left = Math.max(left, edge.x)
              else right = Math.min(right, edge.x)
            }
          }
          narrowest = Math.min(narrowest, (right - left) / 2)
        }
        cam.aspect = 915/412; gate.camera(r, game.falcon, cam); cam.updateMatrixWorld()
      }
      center.copy(game.falcon.pos).project(cam)
      if (center.z < -1 || center.z > 1 || Math.abs(center.y) > .65 || Math.abs(center.x) > .45) throw Error('獵隼離開畫面')
      if (r.exitTime >= 3) {
        exitFrames++
        // 以一公尺翼展估算 915×412 畫面寬度，並翼時另檢查兩鳥間距。
        width = Math.min(width, Math.abs(edge.copy(game.falcon.pos).setX(game.falcon.pos.x + .5).project(cam).x - center.x) * 915)
        if (!r.cave && (edge.copy(r.gull).project(cam).x - center.x < .28 || edge.x > .78 || Math.abs(edge.y) > .65 || edge.z > 1)) throw Error('海鷗離開畫面或重疊')
      }
      ray.set(cam.position, edge.copy(game.falcon.pos).sub(cam.position).normalize())
      ray.far = cam.position.distanceTo(game.falcon.pos)
      for (let j = Math.max(0, r.index - 1); j <= Math.min(r.index, r.gates.length - 1); j++) {
        const mesh = gate.group.children[j] as THREE.InstancedMesh
        if (ray.intersectObject(mesh, false).length) throw Error('岩石擋住主角 ' + [mi, r.index, r.distance])
      }
      if (!cam.projectionMatrix.elements.every(Number.isFinite) || !Number.isFinite(cam.quaternion.w)) throw Error('鏡頭方向異常')
      if (r.precise && r.eta <= .55) game.input.swipe = flick(game.step % 2 ? 58 : -58)
      game.update(1/hz)
      for (const [e,d] of game.events) if (e === 'step') game.checkpoint(d)
      game.events.length = 0
      seen ||= game.slow > 0 && Math.abs(r.roll) > .9
      lit ||= r.exitTime > 4
      if (!reload && game.step === 4) {
        reload = true; save = parseSave(JSON.stringify(save))
        game = new Sim(save); game.begin(save.mission, false, save.at)
        ok('續玩保留門數、學會狀態與準時分', game.step === 4 && game.st.hits === 4 && !!save.cnt.m_edge)
        game.review(); ok('問號重播', !!game.sea?.demo)
      }
    }
    ok('橫撥時段最窄處超過畫寬 8%', narrowest >= .08 && narrowest < 1, (100*narrowest).toFixed(2) + '%')
    ok('岩面封閉、朝外，記錄可見批次與三角形峰值', peakCalls > 0 && peakTris > 0, [peakCalls,peakTris])
    ok('海面有浪花，暴風轉晴只重算分段環境光', sprays > 0 && (mi === 14 ? !lights : lights > 0 && lights <= 41 && current.storm === 0))
    ok('出海取景與並翼間距，浪沫和落石入水', exitFrames >= hz * 2 && width > 110 && surf && impacts === (mi === 15 ? 18 : 0), [exitFrames, width.toFixed(1), impacts])
    gate.dispose()
    if (reef.z) throw Error('離場後殘留浪沫')
    ok('每道門的岩柱和相機有效，離場釋放全部幾何', !scene.children.length && freed === game.sea!.gates.length)
    ok('立翼、慢動作、衝出海面和時長', seen && lit && game.phase === 'nest' && t >= (mi === 14 ? 60 : 120) && t < (mi === 14 ? 180 : 300), t.toFixed(1))
    game.leaveNest()
    ok('結算三星、回首頁解鎖下一站', game.res?.bits === 7 && save.stars[mi] === 7 && save.mission === mi + 1 && !save.at)
    save = parseSave(JSON.stringify(save))
  }
  const retry = new Sim(parseSave(JSON.stringify({ ...save, mission: 15 })))
  retry.begin(15)
  for (const [e, d] of retry.events) if (e === 'step') retry.checkpoint(d)
  for (let j = 0; j < 220; j++) retry.update(1/60)
  const back = new Sim(parseSave(JSON.stringify(retry.save)))
  back.begin(15, false, back.save.at)
  ok('第一道門撞退後讀檔，仍保留擦撞與耗時', back.st.miss === 1 && back.t0 > 3.5 && back.step === 0)
  ok('累計準時穿門獲銀羽', save.cnt.edge === 28 && !!(save.fe & 1 << 16))
  const daily = Array.from({ length: 12 }, (_,i) => planFor(new Date(2027, 0, 1+i), save.pts, 0, save.mission)).find(p => p.mission.sea === 1)!
  const d = new Sim(save); d.plan = daily; dayOf(save, daily.key); d.begin(DAILY)
  for (let j = 0; j < 12000 && d.phase === 'fly'; j++) {
    if (d.sea!.ready && d.sea!.eta <= .91) d.input.swipe = flick(63)
    d.update(1/60); d.events.length = 0
  }
  d.leaveNest()
  ok('每日普通穿縫只得兩星，主線不變', d.res?.bits === 3 && save.today.bits === 3 && save.days === 1 && save.mission === 16 && save.cnt.edge === 28)
  finish()
}

function catchStory() {
  const {ok, finish} = assertions()
  const setup = () => parseSave(JSON.stringify({ ...freshSave(), mission: 16, stage: 16, done: true, pts: 67,
    stars: Array(16).fill(7), cnt: { m_edge: 1 }, fe: 65535, prey: 43 }))
  const input = new Flick()
  function gesture(dx: number, dy: number, armed = true, ms = 220) {
    const e = (x:number,y:number,t:number) => ({ clientX:x, clientY:y, timeStamp:t, pointerId:8 }) as PointerEvent
    input.down(e(0,0,0), true, armed); input.move(e(dx,dy,ms)); input.up(8)
    return input.take()
  }
  ok('不收點按、橫撥、慢拖、提早按下或重送', !gesture(0,-12) && gesture(70,0)<0 && !gesture(0,-50,true,590) &&
    gesture(0,-56,false)<0 && gesture(0,-46)===2 && !input.take())
  const wrong = new Sim(setup())
  wrong.begin(17)
  for (let i=0;i<1320;i++) {
    if (i===2 || i===200 || i===220) wrong.input.swipe = gesture(-32,-48)
    wrong.update(1/60)
  }
  ok('停住、錯向與早撥皆不會接到，有重播與出口', !wrong.step && !wrong.save.cnt.m_talon && wrong.airCatch!.demo && wrong.airCatch!.canSkip)
  wrong.airCatch!.skip = true; wrong.update(1/60)
  ok('略過只跳本棒，沒有學會、精準分或獎勵', wrong.step===1 && !wrong.st.hits && !wrong.st.style && !wrong.save.cnt.m_talon && wrong.airCatch!.demo)
  const patient = new Sim(setup())
  patient.begin(17)
  for (let j=0; j<360; j++) patient.update(1/60)
  patient.input.swipe = gesture(32,-48)
  for (let j=0; j<60; j++) patient.update(1/60)
  ok('教學停住後親手接住才學會，沒有白送精準分', patient.step===1 && !!patient.save.cnt.m_talon && !patient.st.hits && !patient.airCatch!.demo)
  for (let j=0; j<300; j++) patient.update(1/60)
  ok('五秒未操作再示範下一棒', patient.airCatch!.demo && patient.step===1)
  let save = setup()
  ok('舊檔直達第五季，保留羽毛星等與成長', MISSIONS[save.mission].catchRun===1 && save.fe===65535 && save.stars[15]===7 && save.pts===67)
  for (const mi of [16,17]) {
    let s = new Sim(save), reload = false, frames = 0, perfect = 0, mist = false
    const bot = new Bot(), hz = mi===16 ? 30 : 60, prey = save.prey
    applyMood(MOODS[MISSIONS[mi].mood]); current.wind = MISSIONS[mi].wind!
    s.begin(save.mission)
    const falls = mi===17 ? new Falls({ tAlb: { value: new THREE.Texture() }, tDet: { value: new THREE.Texture() } }, s.mission.steps.length-2) : null
    const fx = { emit(kind: number) { if (kind === 1) mist = true } } as unknown as Parameters<Falls['frame']>[2]
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(), projected = new THREE.Vector3()
    let restored = false
    let disposed = 0
    if (falls) {
      scene.add(falls.group)
      for (const mesh of falls.group.children) if (mesh instanceof THREE.InstancedMesh) {
        mesh.addEventListener('dispose',()=>disposed++)
        if (mesh.count>mesh.instanceMatrix.count) throw Error('岩壁批次溢位')
      }
    }
    while (s.phase === 'fly' && frames++ < hz*300) {
      const a = s.airCatch
      if (a) {
        if (!s.marker || s.falcon.pos.y < surfaceAt(s.falcon.pos.x,s.falcon.pos.z)+3) throw Error('缺少標記或航線穿地')
        if (frames % 5 === 0) for (const [w,h] of [[522,320],[915,412]]) {
          camera.aspect = w/h; catchCamera(camera,s.falcon.pos,a); camera.updateMatrixWorld()
          for (const p of a.ready ? [s.falcon.pos, s.mate.p, a.food.p] : [s.falcon.pos]) {
            projected.copy(p).project(camera)
            if (Math.abs(projected.x)>.84 || Math.abs(projected.y)>.94 || projected.z>=1) throw Error('接食出框 '+projected.toArray())
          }
        }
        if (a.ready && a.eta <= .55) s.input.swipe = gesture(32*a.drift,-48)
        falls?.frame(a,1/hz,fx)
      } else bot.drive(s)
      s.update(1/hz)
      for (const [e,d] of s.events) {
        if (e === 'step') s.checkpoint(d)
        if (e === 'talon' && d && Math.abs(s.falcon.bank)>3 && a!.reach>.98) perfect++
      }
      if (!restored && s.cur.id==='home' && s.stepT > 6) {
        restored=true
        const pos=s.falcon.pos.clone(), energy=s.falcon.stamina, chain=s.chain
        save=parseSave(JSON.stringify(save)); s=new Sim(save); s.begin(save.mission,false,save.at)
        ok('回程續飛保留位置、體力、連擊和獵物', pos.equals(s.falcon.pos) && energy===s.falcon.stamina && chain===s.chain && !!s.held)
      }
      s.events.length = 0
      if (!reload && (mi === 16 ? frames === hz : s.step===5 && s.stepT>3)) {
        save = parseSave(JSON.stringify(save)); reload=true
        const t=s.t0, x=s.falcon.pos.x
        s = new Sim(save); s.begin(save.mission,false,save.at)
        ok('中途重開還原位置、計時、棒次與分數', Math.abs(x-s.falcon.pos.x)<.1 && s.t0===t && s.step===perfect && s.st.hits===perfect)
        s.review(); ok('問號重播當前動作', !!s.airCatch?.demo)
      }
    }
    const t=frames/hz
    ok('翻身伸爪、回巢餵食與時長', restored && s.phase==='nest' && perfect===(mi===16?1:13) && save.prey===prey+1 &&
      t>=(mi===16?60:120) && t<(mi===16?180:300), [mi+1,t.toFixed(1),perfect])
    if (falls) {
      falls.dispose()
      ok('穿過水霧並釋放崖面與水簾', mist && !scene.children.length && disposed===13)
    }
    s.leaveNest()
    ok('三星解鎖、無殘留檢查點', save.stars[mi]===7 && save.mission===mi+1 && !save.at && !!save.cnt.m_talon)
    save=parseSave(JSON.stringify(save))
  }
  ok('精準分累積羽毛', save.cnt.talon===14 && !!(save.fe & (1<<18)))
  const dates = Array.from({length:12},(_,i)=>planFor(new Date(2027,2,i+1),save.pts,0,save.mission))
  const d = new Sim(save); d.plan=dates.find(p=>p.mission.catchRun===1)!
  dayOf(save,d.plan.key); d.begin(DAILY)
  const bot=new Bot()
  for (let n=0;n<12000 && d.phase==='fly';n++) {
    if (d.airCatch) { if (d.airCatch.ready) d.input.swipe=gesture(0,-48) } else bot.drive(d)
    d.update(1/60); d.events.length=0
  }
  d.leaveNest()
  ok('每日普通接食兩星，主線與精準分不變', d.res?.bits===3 && save.today.bits===3 && save.mission===18 && save.cnt.talon===14)
  finish()
}

function festivalStory() {
  const {ok,finish}=assertions()
  const old={...freshSave(),mission:19,stage:19,done:true,pts:77,stars:Array(19).fill(7),cnt:{tap_shield:1}}
  let save=parseSave(JSON.stringify(old))
  ok('燈塔舊檔直達熱氣球，星星和既有動作保留',MISSIONS[save.mission].festival===1 && save.pts===77 &&
    save.stars.join()===old.stars.join() && save.cnt.tap_shield===1 && !save.cnt.tap_grip && !save.cnt.tap_kick)
  const s=new Sim(save,true), c=s.cruise!
  const fly=(t:number)=>{for(let j=0;j<60*t;j++){
    s.update(1/60)
    for(const [k,v] of s.events) if(k==='step') s.checkpoint(v)
    s.events.length=0
  }}
  s.begin(19); fly(32)
  ok('完全沒碰不學會，第一個示範留著',!s.step && c.ready && c.demo && !c.assists)
  c.mistake(); c.mistake(); fly(20)
  ok('卡住只幫落腳，不教會、不代蹬',s.step===1 && s.falcon.perched && c.demo && c.assists===1 && !save.cnt.tap_grip && !save.cnt.tap_kick)
  s.begin(19,false,parseSave(JSON.stringify(save)).at); fly(1)
  ok('在球上重開保留輔助，等新按鍵',s.falcon.perched && c.action==='kick' && c.assists===1 && c.ready)
  c.tap(); c.tap(); fly(2)
  ok('第二次按才起飛，不會順便落下一站',s.step===2 && !s.falcon.perched && !save.cnt.tap_grip && save.cnt.tap_kick===1)
  const dates=Array.from({length:12},(_,d)=>new Date(2027,1,1+d))
  const days=dates.filter(d=>planFor(d,77,0,21).a==='festival')
  ok('每日各一趟，昨日舊題不變',days.length===2 && days.every(d=>planFor(d,77,0,19).a!=='festival' &&
    planFor(d,77,0,20).mission===MISSIONS[19]) && new Set(days.map(d=>planFor(d,77,1,21).mission.festival)).size===2)
  save=parseSave(JSON.stringify(old))
  for (const mi of [19,20]) {
    const a=new Sim(save,true), cruise=a.cruise!, hz=mi===19 ? 30 : 60
    a.begin(mi)
    const run=cruise.festival!, sky=new Balloons(), scene=new THREE.Scene()
    const eye=new THREE.PerspectiveCamera(50,915/412,.075,17000), q=new THREE.Vector3()
    const land=new TerrainMesh({}); land.trim=.39; land.rangeK=.88
    const resources=new Set<THREE.BufferGeometry|THREE.Material|THREE.InstancedMesh>()
    scene.add(sky.group)
    sky.group.traverse(m=>{
      if(m instanceof THREE.Mesh){ resources.add(m.geometry); resources.add(m.material) }
      if(m instanceof THREE.InstancedMesh) resources.add(m)
    })
    let released=0, peak=0, reach=0, landings=0, kicks=0, frame=0, edge=0, low=99, maxTris=0
    let clearance=Infinity, summit=Infinity, panorama=0, escapes=0
    for(const r of resources) (r as THREE.EventDispatcher<{dispose:{}}>).addEventListener('dispose',()=>released++)
    for(;frame<310*hz && a.phase==='fly';frame++){
      if(cruise.ready) cruise.tap()
      a.update(1/hz)
      for(const [e,v] of a.events){
        if(e==='fabric') landings++
        if(e==='spring') kicks++
        if(e==='call' && run.kick && run.child.distanceTo(a.falcon.pos)>.5) escapes++
        if(e==='step')a.checkpoint(v)
      }
      a.events.length=0
      cruise.camera(eye); eye.updateMatrixWorld()
      q.copy(a.falcon.pos).project(eye)
      edge=Math.max(edge,Math.abs(q.x),Math.abs(q.y))
      if(run.contact && !run.basket(run.index)) low=Math.min(low,eye.position.y-a.falcon.pos.y)
      if(frame%5)continue
      sky.frame(run); land.update(eye)
      for(const [j,p] of run.seats.entries()) {
        const floor=p.y-(run.basket(j) ? .13 : 2.84)*run.radius(j)
        clearance=Math.min(clearance,floor-surfaceAt(p.x,p.z))
      }
      let tris=0,n=0,visible=0
      for(const m of sky.group.children)if(m.visible && m instanceof THREE.Mesh){
        const count=m instanceof THREE.InstancedMesh ? m.count : 1
        tris+=count*m.geometry.index!.count/3
        if(m instanceof THREE.InstancedMesh && m.geometry.attributes.piece) {
          n+=count
          if(run.sun===1) for(let j=0;j<count;j++){
            q.fromArray(m.instanceMatrix.array,16*j+12)
            if(q.distanceTo(run.seats[run.last])<.01)continue
            summit=Math.min(summit,run.seats[run.last].y-q.y)
            q.y-=m.instanceMatrix.array[16*j+5]; q.project(eye)
            if(Math.max(Math.abs(q.x),Math.abs(q.y),Math.abs(q.z))<1) visible++
          }
        }
      }
      panorama=Math.max(panorama,visible)
      reach=Math.max(reach,n); peak=Math.max(peak,tris)
      maxTris=Math.max(maxTris,tris+land.count*land.mesh.geometry.index!.count/3)
    }
    const sec=frame/hz
    ok(hz+'Hz 逐站接觸、回彈與日出',a.phase==='nest' && run.sun===1 && sec>=(mi===19?120:180) &&
      sec<=(mi===19?180:300) && kicks===run.last && landings===run.last+1,[sec.toFixed(1),landings,kicks])
    if(run.windy) ok('幼鳥四次飛走，最後停在身旁',escapes===4 && run.child.distanceTo(a.falcon.pos)<1,escapes)
    ok('鏡頭看得見主角且不沉入球冠',edge<.96 && low>0,[edge.toFixed(2),low.toFixed(2)])
    ok('吊籃離地，終點最高，日出視野有百顆氣球',clearance>10 && summit>0 && panorama>=100,
      [clearance.toFixed(1),summit.toFixed(1),panorama])
    ok('百顆升空，場景與地面留出鳥和樹的預算',reach>=100 && maxTris<196000,[reach,peak,maxTris])
    sky.dispose()
    ok('共用材質、實例與幾何各釋放一次',!scene.children.length && released===resources.size,released)
    a.leaveNest()
    save=parseSave(JSON.stringify(save))
    ok('三星與紀念章重開保留',save.stars[mi]===7 && !save.at && save.cnt.festival===mi-18 && save.mission===mi+1)
  }
  finish()
}

async function stormStory() {
  const {ok,finish} = assertions()
  // 直接投影遠景批次的烘焙頂點，涵蓋滑翔、拍翼、側身與空中接食翻轉。
  const cam=new THREE.PerspectiveCamera(50,2,.09,17000)
  const stage=Object.assign(Object.create(Stage.prototype),{cam}), q=new THREE.Quaternion()
  const before=VIEW.h, fs=await import('node:fs' as any)
  for(const name of ['pigeon','juvenile']){
    let min=Infinity
    for(const file of ['mesh0','mesh1']){
      const b=fs.readFileSync('public/data/'+file+'.bin'), n=b.readUInt32LE()
      const head=JSON.parse(b.toString('utf8',4,n+4))
      const key=Object.keys(head).find(k=>k.startsWith('flock_'+name+'_2_'))
      if(!key)continue
      const [,,,offset,len]=head[key].a.p, row=len/14
      const p=Float32Array.from(new Uint16Array(b.buffer,b.byteOffset+4+((n+3)&~3)+offset,len),THREE.DataUtils.fromHalfFloat)
      for(const h of [300,412,540])for(let roll=0;roll<=90;roll+=15)for(let yaw=0;yaw<180;yaw+=15){
        VIEW.h=h
        q.setFromEuler(new THREE.Euler(0,yaw*Math.PI/180,roll*Math.PI/180,'ZYX'))
        const m=new THREE.Matrix4().makeRotationFromQuaternion(q).elements
        const x=(i:number)=>m[0]*p[i]+m[4]*p[i+1]+m[8]*p[i+2]
        for(let frame=0;frame<(name==='pigeon'?26:13);frame++){
          const span=name==='juvenile' ? .38 : frame>=14 ? .28 : frame===13 ? .24 : .22
          const scale=stage.birdSize(140,span,true,q)*4.4
          let lo=Infinity,hi=-Infinity
          for(let i=0;i<row;i+=4){
            const a=frame<14 ? x(frame*row+i) : .28*x((frame-14)*row+i)+.72*x(12*row+i)
            lo=Math.min(lo,a);hi=Math.max(hi,a)
          }
          min=Math.min(min,(hi-lo)*scale*cam.projectionMatrix.elements[5]*h/280)
        }
      }
    }
    ok(name+' 遠景模型三種螢幕投影寬度 ≥28px',Number.isFinite(min)&&min>=28,min.toFixed(1))
  }
  VIEW.h=before
  const old = { ...freshSave(), mission:18, stage:18, done:true, pts:87, days:20, stars:Array(18).fill(7), cnt:{tap_flip:1} }
  const sv = parseSave(JSON.stringify(old))
  ok('舊全破保留星、成長、教學，開到燈塔', sv.stars.join()===old.stars.join() && sv.pts===87 && sv.cnt.tap_flip===1 &&
    !sv.cnt.tap_shield && MISSIONS[sv.mission].stormRun===true)
  const s = new Sim(sv,true), c=s.cruise!
  s.begin(18,false,{s:1,t:4})
  const fly=(n:number)=>{for(let j=0;j<60*n;j++){s.update(1/60);for(const [e,d] of s.events)if(e==='step')s.checkpoint(d);s.events.length=0}}
  c.tap(); s.input.x=-1; fly(7)
  ok('早按與反推不記學會，風浪到時可操作', c.ready && c.returning && c.demo && !!c.storm?.warning && !sv.cnt.tap_shield)
  fly(13)
  ok('只代做一次，沒有學會或加分',s.step===2 && c.assists===1 && !s.st.hits && !s.st.style && !sv.cnt.tap_shield)
  s.input.x=0; fly(40)
  ok('下一步重新等手指',s.step===2 && c.assists===1 && c.ready && c.demo)
  const saved=parseSave(JSON.stringify(sv))
  s.begin(18,false,saved.at)
  ok('重開仍保留代做紀錄',s.step===2 && c.assists===1 && !sv.cnt.tap_shield)
  s.begin(18,false,{s:1,t:4}); fly(6.1); c.tap(); c.tap(); fly(3.3)
  ok('展翅只計一次',s.st.hits===1 && s.st.precise===1 && sv.cnt.tap_shield===1)
  s.begin(18,false,{s:6,t:90}); fly(14); c.replay()
  ok('問號重播本次展翅', c.ready && c.demo && c.action==='shield')
  const dates = Array.from({length:12},(_,i)=>new Date(2027,1,1+i))
  const days=dates.filter(d=>planFor(d,87,0,19).a==='beacon')
  ok('舊檔今日題目不換，過關後才加入每日', days.length===2 && days.every(d=>planFor(d,87,0,18).a!=='beacon' && planFor(d,87,1,19).mission===MISSIONS[18]))
  for (const hz of [30,60]) {
    const save=parseSave(JSON.stringify(old)), a=new Sim(save,true), r=a.cruise!
    if(hz===30){save.mission=19; a.plan=planFor(days[0],87,0,19)}
    applyMood(MOODS.storm)
    a.begin(a.plan?DAILY:18)
    const reef=new THREE.Vector3(), tex={value:new THREE.Texture()}, scene=new THREE.Scene()
    const base=new THREE.MeshStandardMaterial(), props=new THREE.Mesh(new THREE.BufferGeometry(),base)
    const storm=new Storm({tAlb:tex,tDet:tex},reef,props)
    ok('燈室材質只在新關變更',props.material!==base)
    scene.add(storm.group)
    let released=0, tris=0, cues=0, gusts=0, t=0
    storm.group.traverse(o=>{
      if(o instanceof THREE.Mesh) {
        tris+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3*(o instanceof THREE.InstancedMesh?o.count:1)
        for(const x of [o.material,o.geometry])x.addEventListener('dispose',()=>released++)
      }
    })
    const fx={emit(){}}
    for(;t<300 && a.phase==='fly';t+=1/hz){
      if(r.ready) r.tap()
      a.update(1/hz)
      for(const [e] of a.events){if(e==='squall')cues++; if(e==='shield')gusts++}
      a.events.length=0
      storm.frame(r,1/hz,fx as any)
    }
    ok(hz+'Hz 三次預告、三次擋風、進光後放晴', a.phase==='nest' && t>=180 && t<=300 && cues===3 && gusts===3 && current.storm===0 && r.storm?.clear===1,t.toFixed(1))
    a.leaveNest()
    ok(hz+'Hz 三星結算',a.res?.bits===7 && save.mission===19 && (hz===30 ? save.today.bits===7 && !save.stars[18] : save.stars[18]===7))
    storm.dispose()
    ok('新場景幾何、材質、浪花都釋放',released===6 && props.material===base && !scene.children.length && reef.lengthSq()===0 && tris<12000,tris)
  }
  finish()
}
function dailyCrown() {
  const {ok,finish} = assertions()
  const old = parseSave('{"mission":16,"days":14,"pts":63,"v":2}')
  ok('舊檔完成日直接點亮兩枚印記', dayFan(old.days).awards===2 && dayFan(old.days).feathers===7)
  let sv = freshSave()
  sv.mission = sv.stage = 18
  const tasks = new Set<string>()
  for (let i=0;i<7;i++) {
    const date = new Date(2027,1,1+i+(i>2 ? 3 : 0))
    for (let replay=0;replay<2;replay++) {
      const s = new Sim(sv)
      s.plan=planFor(date,sv.pts,0,sv.mission)
      tasks.add(s.plan.a)
      dayOf(sv,s.plan.key)
      // 直接落在已完成的每日最後一步，測正式結算的去重和換日。
      s.begin(DAILY); s.step=s.mission.steps.length-1; s.arrive(); s.leaveNest()
      sv=parseSave(JSON.stringify(sv))
      if (sv.days !== i+1 || dayFan(sv.days).feathers!==i+1) throw Error('重玩或隔日遺失羽冠')
    }
  }
  ok('七個完成日途中休息三天，重飛不重複得羽', tasks.size>=4 && dayFan(sv.days).awards===1, [...tasks])
  ok('第八天開新色，前一枚仍在', dayFan(8).season===1 && dayFan(8).awards===1 && dayFan(8).feathers===1)
  finish()
}

function journey() {
  const { ok, finish } = assertions()
  const s = new Sim(freshSave())
  s.begin(0, false, { s: 5, t: 40 })
  // 在巢邊找一塊確實能停棲的緩坡，模擬低速擦地。
  const f = s.falcon
  search: for (let dx = -16; dx <= 16; dx++) for (let dz = -16; dz <= 16; dz++) {
    const x = s.nest.x + dx, z = s.nest.z + dz, y = surfaceAt(x,z)
    if (y <= 0 || normalAt(x,z).y < .72) continue
    const p = new THREE.Vector3(x, y + .35, z)
    if (p.distanceTo(s.nest) > 19) continue
    f.reset(p, new THREE.Vector3(0,-.3,1), 8); f.invuln = 0
    f.step(1/60, s.input, 0)
    if (f.perched) break search
  }
  s.stepT = 2
  ok('巢邊低速可停棲', f.perched && f.pos.distanceTo(s.nest) < 20)
  ok('還沒學煞車時停棲，先提示重新起飛', s.canGo && s.teach === 'pull')
  s.input.y = .9
  for (let n = 0; n < 20; n++) s.update(1/60)
  ok('推桿能離地且不誤記煞車', !f.perched && !s.knows('brake'))
  const save = freshSave(); save.mission = save.stage = 11
  const a = new Sim(save), bot = new Bot()
  a.begin(11, false, { s: 2, t: 60 })
  for (let n = 0; n < 12000 && !save.cnt.beam; n++) {
    bot.drive(a); a.update(1/60)
    for (const [e,d] of a.events) if (e === 'step') a.checkpoint(d)
    a.events.length = 0
  }
  ok('燈海放走候鳥', save.cnt.beam === 1 && a.cur.id === 'lead')
  const b = new Sim(parseSave(JSON.stringify(save)))
  b.begin(11, false, b.save.at)
  ok('放走候鳥後離開，重開不用再甩出光柱', b.cur.id === 'lead' && !b.ring.on && b.murmur.mode === 'away')
  for (let n = 0; n < 240; n++) b.update(1/60)
  ok('候鳥只計一次，仍回到結算', b.phase === 'nest' && b.save.cnt.beam === 1)
  finish()
}
