// 把 check_voice.py 的聽寫和原句比讀音，每句由好到壞排：node tools/audio/rank_voice.mjs sample
import { readFileSync } from 'node:fs'
import { pinyin } from 'pinyin-pro'
const D = JSON.parse(readFileSync(`.tmp/asr_${process.argv[2]}.json`, 'utf8')), z = (s) => pinyin(s.replace(/[^\u4e00-\u9fff]/g, ''), { toneType: 'none', type: 'array' })
const sim = (a, b) => { const d = Array.from({ length: a.length + 1 }, (_, i) => [i]); for (let j = 0; j <= b.length; j++) d[0][j] = j; for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return 1 - d[a.length][b.length] / Math.max(a.length, b.length) }
for (const d of D) d.sim = sim(z(d.text), z(d.heard))
for (const i of new Set(D.map((d) => d.i))) { const L = D.filter((d) => d.i === i).sort((a, b) => Math.round((b.sim - a.sim) * 50) || Math.abs(a.rate - 4.6) - Math.abs(b.rate - 4.6)); console.log(i, L[0].text); for (const d of L) console.log(`   ${d.sim.toFixed(2)} 每秒${d.rate}字 ${d.dur}s ${d.db}dB ${d.f}  ${d.heard}`) }
