// 逐關截圖：把 controls_steps.json 拆成幾份同時跑，出一張總表。node tools/shots.mjs [關鍵字…]
import { readFileSync, writeFileSync, mkdirSync, rmSync, readdirSync } from 'node:fs'
import { spawn } from 'node:child_process'
const T = 'E:/1000_claude/realgames/_shared/review/tools/probe.mjs', out = 'artifacts/shots'
const want = process.argv.slice(2), src = JSON.parse(readFileSync('tools/controls_steps.json', 'utf8'))
rmSync(out, { recursive: true, force: true }); mkdirSync(out, { recursive: true })
const head = src.do[0], groups = []; let cur = []
for (const s of src.do.slice(1)) { cur.push(s); if (s[0] === 'shot') { groups.push(cur); cur = [] } }
const pick = groups.filter((g) => !want.length || want.some((w) => g.at(-1)[1].includes(w)))
const N = Math.min(3, pick.length), jobs = []
for (let i = 0; i < N; i++) {
  const a = Math.floor(i * pick.length / N), b = Math.floor((i + 1) * pick.length / N)
  const f = `${out}/p${i}.json`
  writeFileSync(f, JSON.stringify({ tag: 'p' + i, w: src.w, h: src.h, dpr: 2, max: 170, do: [head, ...pick.slice(a, b).flat()] }).replaceAll('PC.run(0)', 'PC.run(1.4)'))
  jobs.push(new Promise((r) => { const c = spawn('node', [T, 'penguin-colony', 'dist', out, 'play:' + f], { stdio: 'inherit' }); c.on('exit', r) }))
}
await Promise.all(jobs)
for (let i = 0; i < N; i++) { const l = JSON.parse(readFileSync(`${out}/penguin-colony_p${i}.json`, 'utf8')); if (l.errors.length) console.log('錯誤', l.errors.slice(0, 6)); for (const e of l.ev) if (e[1] === '失敗') console.log(e) }
console.log(readdirSync(out).filter((f) => f.endsWith('.jpg')).length, '張')
await new Promise((r) => spawn('python', ['tools/sheet.py', `${out}/all.jpg`, '3', ...readdirSync(out).filter((f) => f.endsWith('.jpg') && !(/載入/.test(f) && !/p0/.test(f))).map((f) => `${out}/${f}`)], { stdio: 'inherit' }).on('exit', r))
