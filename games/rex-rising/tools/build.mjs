// 建正式版：先建到暫存資料夾，成功才換進 dist，建置失敗或有人正在讀 dist 時都不會留下缺檔的版本
import { spawnSync, execFileSync } from 'child_process'; import fs from 'fs'; import path from 'path'
import { pack } from './opening.mjs'
const tmp = '.tmp/dist', out = 'dist'; if (spawnSync('node', ['tools/bake.mjs'], { stdio: 'inherit', shell: true }).status) { console.error('地形與植物沒算成，dist 保持原樣'); process.exit(1) }
const r = spawnSync('npx', ['vite', 'build', '--outDir', tmp, '--emptyOutDir'], { env: { ...process.env, VITE_PACKED: '1' }, stdio: 'inherit', shell: true }); if (r.status || !fs.existsSync(tmp + '/index.html')) { console.error('建置失敗，dist 保持原樣'); process.exit(1) }
pack(tmp)
/* 記下這份網頁是哪一版原始碼建的：打包 APK 和換線上版之前核對用 */ const git = (...a) => execFileSync('git', ['-c', `safe.directory=${process.cwd().replace(/\\/g, '/')}`, ...a]).toString().trim(), SRC = ['src', 'public', 'index.html', 'vite.config.ts', 'package.json']; fs.writeFileSync(tmp + '/revision.txt', git('log', '-1', '--format=%H', '--', ...SRC) + (git('status', '--porcelain', '--', ...SRC) ? '+未存檔的修改' : '') + '\n')
const list = (d, b = '') => fs.readdirSync(path.join(d, b), { withFileTypes: true }).flatMap((e) => e.isDirectory() ? list(d, path.join(b, e.name)) : [path.join(b, e.name)]), /* 轉檔程式用的是 basis/ 那一份；打包工具順手多抄的一份不要 */ now = list(tmp).filter((f) => f !== 'icon.png' /* 只給 Android 做圖示用 */ && f !== path.join('ui','trek.webp') /* 舊版遷徙按鈕，首頁已改用「玩」 */ && !/^assets.basis_transcoder/.test(f)), rest = now.filter((f) => f !== 'index.html')
const put = (f) => { fs.mkdirSync(path.dirname(path.join(out, f)), { recursive: true }); fs.copyFileSync(path.join(tmp, f), path.join(out, f)) }; rest.forEach(put); put('index.html')
let old = 0; for (const f of list(out)) if (!now.includes(f)) try { fs.rmSync(path.join(out, f), { maxRetries: 5, retryDelay: 200 }); old++ } catch { console.log('暫時刪不掉的舊檔', f) }
const bad = now.filter((f) => fs.statSync(path.join(out, f)).size !== fs.statSync(path.join(tmp, f)).size); console.log(`dist ${now.length} 檔、${(now.reduce((a, f) => a + fs.statSync(path.join(out, f)).size, 0) / 1048576).toFixed(1)} MB，清掉舊檔 ${old}`); if (bad.length) { console.error('大小不符', bad); process.exit(1) }
