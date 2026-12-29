// 連續動作底片：node tools/strip.mjs <關> <步> <輪> <幾張> <間隔秒> [按鍵]   推著搖桿朝目標走，看步態與鏡頭順不順
import { writeFileSync, mkdirSync, readdirSync, rmSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
const [l, s, r = 0, n = 12, d = .1, btn = '0'] = process.argv.slice(2), out = `artifacts/strip${l}${s}`
rmSync(out, { recursive: true, force: true }); mkdirSync(out, { recursive: true })
const go = `(async()=>{const a=PC.g.guide;for(let i=0;i<${Math.max(1, Math.round(d * 60 / 3))};i++){PC.ui.input.mx=a.near||a.locked?0:a.ux;PC.ui.input.my=a.near||a.locked?0:a.uy;PC.ui.input.btn=${btn === '1'}&&!!a.act;PC.run(3/60)}return PC.g.film+PC.g.s.stage})()`
const steps = [['js', "(async()=>{for(let i=0;!window.__game&&i<300;i++)await new Promise(r=>setTimeout(r,100));window.PC=window.__game;PC.manual(true);await PC.goto(" + `${l},${s},${r}` + ');PC.run(1);return 1})()']]
for (let i = 0; i < n; i++) steps.push(['js', go], ['wait', 40], ['shot', 'f'])
writeFileSync(out + '/s.json', JSON.stringify({ tag: 'f', w: 915, h: 412, dpr: 1, max: 100, do: steps }))
execFileSync('node', ['E:/1000_claude/realgames/_shared/review/tools/probe.mjs', 'penguin-colony', 'dist', out, 'play:' + out + '/s.json'], { stdio: 'inherit' })
execFileSync('python', ['tools/sheet.py', out + '/all.jpg', '3', ...readdirSync(out).filter((f) => /_f_(?!01)\d+.*jpg/.test(f)).map((f) => out + '/' + f)])
