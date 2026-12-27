// 開場在慢手機上主執行緒忙什麼：照 phone.py 的開場動作跑，錄處理器剖析，列出自用時間與含子呼叫時間最多的函式。
// 用獨立顯卡跑（不用搶內顯鎖），只看主執行緒。python ../_shared/heavy.py -- bash -c "BASE… " 或直接：node tools/cpu.mjs <沒壓縮的 dist> [秒] [關卡編號]
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
const dist = process.argv[2], sec = +(process.argv[3] ?? 14), mi = process.argv[4], W = process.cwd().replace(/\\/g, '/'), O = W + '/.tmp/cpu'; mkdirSync(O, { recursive: true })
let s = readFileSync('../_shared/review/tools/probe.mjs', 'utf8'); const rep = (a, b) => { if (s.split(a).length !== 2) throw Error('評測腳本改過了，對不上：' + a); s = s.replace(a, b) }
rep("m0 = await met() }", "m0 = await met(); await cdp.send('Profiler.enable'); await cdp.send('Profiler.setSamplingInterval', { interval: 250 }); await cdp.send('Profiler.start') }")
rep('m1 = PH && (await met());', "m1 = PH && (await met()); { const r = await cdp.send('Profiler.stop'); writeFileSync(join(out, 'cpu.json'), JSON.stringify(r.profile)) }")
s = s.replace(/LUID = PH && execSync[^\n]*/, "LUID = ''"); rep("...(PH ? ['--use-adapter-luid=0,' + LUID] : []),", '')
writeFileSync(O + '/probe.mjs', s); const D = [['big'], ['wait', 5000], ['big'], ['wait', 2500], ...(mi ? [['js', `(async()=>{void __game.play(__game.missions()[${mi}]);return 1})()`], ['wait', 5000]] : []), ['mark'], ['wander', sec, 99, 'x'], ['fps', '開場_慢4倍']]
writeFileSync(O + '/steps.json', JSON.stringify({ tag: 'cpu', phone: 1, w: 915, h: 412, dpr: 2.625, cpu: 4, max: 120, do: D })); const r = spawnSync('node', [O + '/probe.mjs', 'heli-rescue', W + '/' + dist, O, 'play:' + O + '/steps.json'], { encoding: 'utf8', timeout: 150000 }); if (r.status) console.log((r.stdout + r.stderr).slice(-600))
const f = JSON.parse(readFileSync(O + '/heli-rescue_cpu.json', 'utf8')).fps['開場_慢4倍']; console.log(`平均 ${f.avg} 最長 ${f.max} 忙 ${f.主執行緒忙} 程式 ${f.程式} 樣式 ${f.樣式每秒} 重排 ${f.重排每秒}`)
const P = JSON.parse(readFileSync(O + '/cpu.json', 'utf8')), N = new Map(P.nodes.map((n) => [n.id, n])), self = new Map(), par = new Map(); for (const n of P.nodes) for (const c of n.children ?? []) par.set(c, n.id)
let tot = 0; P.samples.forEach((id, i) => { const d = P.timeDeltas[i] ?? 0; self.set(id, (self.get(id) ?? 0) + d); tot += d }); const nm = (n) => { const c = n.callFrame; return (c.functionName || '(匿名)') + ' ' + c.url.split('/').pop().slice(0, 14) + ':' + (c.lineNumber + 1) }
const A = {}, B = {}; for (const [id, t] of self) { A[nm(N.get(id))] = (A[nm(N.get(id))] ?? 0) + t; const seen = new Set(); for (let q = id; q; q = par.get(q)) { const k = nm(N.get(q)); if (!seen.has(k)) { seen.add(k); B[k] = (B[k] ?? 0) + t } } }
const top = (o, n) => Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, n).map(([k, v]) => (v / tot * 100).toFixed(1) + '% ' + k).join('\n'); console.log('— 自用'); console.log(top(A, 45)); console.log('— 含子呼叫'); console.log(top(B, 75))
