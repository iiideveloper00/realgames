// 建正式版：先建到暫存資料夾，成功才換進 dist，建置失敗或有人正在讀 dist 時都不會留下缺檔的版本
import { spawnSync } from 'child_process'; import fs from 'fs'; import path from 'path'
const tmp = '.tmp/dist', out = 'dist'; const r = spawnSync('npx', ['vite', 'build', '--outDir', tmp, '--emptyOutDir'], { stdio: 'inherit', shell: true }); if (r.status || !fs.existsSync(tmp + '/index.html')) { console.error('建置失敗，dist 保持原樣'); process.exit(1) }
const list = (d, b = '') => fs.readdirSync(path.join(d, b), { withFileTypes: true }).flatMap((e) => e.isDirectory() ? list(d, path.join(b, e.name)) : [path.join(b, e.name)]), now = list(tmp), rest = now.filter((f) => f !== 'index.html')
const put = (f) => { fs.mkdirSync(path.dirname(path.join(out, f)), { recursive: true }); fs.copyFileSync(path.join(tmp, f), path.join(out, f)) }; rest.forEach(put); put('index.html')
let old = 0; for (const f of list(out)) if (!now.includes(f)) try { fs.rmSync(path.join(out, f), { maxRetries: 5, retryDelay: 200 }); old++ } catch { console.log('暫時刪不掉的舊檔', f) }
const bad = now.filter((f) => fs.statSync(path.join(out, f)).size !== fs.statSync(path.join(tmp, f)).size); console.log(`dist ${now.length} 檔、${(now.reduce((a, f) => a + fs.statSync(path.join(out, f)).size, 0) / 1048576).toFixed(1)} MB，清掉舊檔 ${old}`); if (bad.length) { console.error('大小不符', bad); process.exit(1) }
