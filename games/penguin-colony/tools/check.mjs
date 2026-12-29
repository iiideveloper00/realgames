// 三件事同時跑：型別＋建置、單元測試、傻瓜測試（分三份）。node tools/check.mjs
import { spawn } from 'node:child_process'
const run = (n, c, a, env) => new Promise((r) => { let o = ''; const p = spawn(c, a, { shell: true, env: { ...process.env, ...env } }); p.stdout.on('data', (d) => (o += d)); p.stderr.on('data', (d) => (o += d)); p.on('exit', (k) => { console.log(`== ${n} ${k ? '失敗' : '通過'}\n` + o.split('\n').filter((l) => k || /PASS|FAIL|first|splash|ms\/tick|min|error/.test(l)).slice(-22).join('\n')); r(k) }) })
const k = await run('建置', 'npm', ['run', 'build'])
const R = await Promise.all([run('單元', 'node', ['tools/test.mjs']), ...['1,2,3', '4,5,6', '7,8,9'].map((l) => run('傻瓜 ' + l, 'node', ['tools/novice.mjs'], { LV: l }))])
process.exit(k || R.some(Boolean) ? 1 : 0)
