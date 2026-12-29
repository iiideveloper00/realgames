// 清空存檔、按「玩」之後完全不碰 60 秒，在 3/10/20/40/60 秒各截一張 → artifacts/idle60.jpg
import { writeFileSync, mkdirSync, readdirSync, rmSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
const out = 'artifacts/idle60'; rmSync(out, { recursive: true, force: true }); mkdirSync(out, { recursive: true })
const s = [['shot', '0'], ['big']]; let p = 0; for (const t of [3, 10, 20, 40, 60]) { s.push(['wait', (t - p) * 1000 - 150], ['shot', String(t).padStart(2, '0')]); p = t }
s.push(['audit', 'end'], ['js', "JSON.stringify([__game.g.s.stage,__game.g.guide.auto,__game.g.x,__game.g.z])"])
writeFileSync(out + '/s.json', JSON.stringify({ tag: 'i', w: 915, h: 412, dpr: 2, max: 100, do: s }))
execFileSync('node', ['E:/1000_claude/realgames/_shared/review/tools/probe.mjs', 'penguin-colony', 'dist', out, 'play:' + out + '/s.json'], { stdio: 'inherit' })
execFileSync('python', ['tools/sheet.py', 'artifacts/idle60.jpg', '2', ...readdirSync(out).filter((f) => /jpg$/.test(f) && !/_01_/.test(f)).map((f) => out + '/' + f)])
