// 原始碼指紋：把 src/、public/、index.html、vite.config.ts 算成一個雜湊。node tools/srchash.mjs 印出來；加 write 寫進 dist/build.txt。打包時重算一次，不一樣就是 dist 不是這份原始碼建的
import { createHash } from 'node:crypto'
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { dirname, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'
const R = join(dirname(fileURLToPath(import.meta.url)), '..'), H = createHash('sha256'), F = ['index.html', 'vite.config.ts'], walk = (d) => { for (const e of readdirSync(join(R, d), { withFileTypes: true })) e.isDirectory() ? walk(d + '/' + e.name) : F.push(d + '/' + e.name) }
walk('src'); if (existsSync(join(R, 'public'))) walk('public'); F.sort(); for (const f of F) { H.update(relative(R, join(R, f)).replaceAll('\\', '/') + '\0'); H.update(readFileSync(join(R, f))) }
const v = /versionName "([^"]+)"/.exec(readFileSync(join(R, 'android/app/build.gradle'), 'utf8'))[1], t = `${v} ${H.digest('hex').slice(0, 24)}`
if (process.argv[2] === 'write') writeFileSync(join(R, 'dist/build.txt'), t + '\n'); console.log(t)
