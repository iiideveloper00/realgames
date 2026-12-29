// 限速器模擬：各種螢幕刷新率（含 1 毫秒抖動、偶爾慢一格）實際會畫幾格。144Hz 抖動大時會改成每三次畫一格（48 格但間隔平均），可以接受。node tools/pace.mjs
import { buildSync } from 'esbuild'
buildSync({ entryPoints: ['src/pace.ts'], bundle: true, format: 'esm', outfile: 'artifacts/pace.mjs' })
const { Pace } = await import('file:///' + process.cwd().replaceAll('\\', '/') + '/artifacts/pace.mjs')
let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647; let bad = 0
for (const J of [.1, 1]) for (const hz of [60, 90, 120, 144, 165, 240, 4500]) {
  const p = new Pace(), P = 1000 / hz; let t = 0, n = 0, last = 0, mx = 0, busy = 0
  for (let k = 0; t < 30000; k++) {
    t = Math.max(t + P, busy); const now = hz > 1000 ? t : t + (rnd() - .5) * Math.min(J, P * .2)
    if (p.due(now)) { if (t > 5000) { n++; mx = Math.max(mx, now - last) } last = now; busy = t + (hz > 1000 ? 2 + rnd() * 4 : 0) }
  }
  const f = n / 25, ok = f >= (hz === 144 && J === 1 ? 47 : hz === 165 ? 54 : 57) && f <= 62; if (!ok) bad++; console.log('抖動' + J, hz + 'Hz', f.toFixed(1) + ' 格', '最長間隔 ' + mx.toFixed(1), ok ? '' : '←')
}
console.log(bad ? 'FAIL ' + bad : 'PASS'); process.exitCode = bad ? 1 : 0
