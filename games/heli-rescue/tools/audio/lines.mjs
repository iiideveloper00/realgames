// 從程式抽出所有固定的無線電台詞 → assets_src/voice_lines.json（誰、說什麼）。含變數的台詞不配音，只留字幕。
import fs from 'node:fs'
const src = ['src/game/missions.ts', 'src/game/events.ts', 'src/game/daily.ts', 'src/game/game.ts'].map((f) => fs.readFileSync(f, 'utf8')).join('\n'), NAME = Object.fromEntries([...src.matchAll(/\b([A-Z]{2,4}) = '([^']+)'/g)].map((m) => [m[1], m[2]])), L = [], skip = []
for (const m of src.matchAll(/radio\(([^,()]+),\s*/g)) { // 從第二個參數開始，數到對應的右括號
  let i = m.index + m[0].length, d = 1, q = '', a = i; for (; i < src.length && d; i++) { const c = src[i]; if (q) { if (c === '\\') i++; else if (c === q) q = '' } else if ('\'`"'.includes(c)) q = c; else if (c === '(') d++; else if (c === ')') d-- } const body = src.slice(a, i - 1); const who = m[1].trim().replace(/^'|'$/g, ''); if (/^(who|t|n)\b/.test(who) && !NAME[who]) continue
  for (const s of body.matchAll(/'((?:[^'\\]|\\.)*)'|`([^`]*)`/g)) { const t = s[1] ?? s[2]; if (!/[\u4e00-\u9fff]/.test(t) || t.length < 4 || /^[，。、！？]/.test(t)) continue; if (t.includes('${')) skip.push(t); else L.push({ who: NAME[who] ?? who, text: t }) }
}
const seen = new Set(), out = L.filter((x) => !seen.has(x.text) && seen.add(x.text)); fs.writeFileSync('assets_src/voice_lines.json', JSON.stringify(out, null, 1)); const by = {}; for (const x of out) by[x.who] = (by[x.who] ?? 0) + 1
console.log(out.length, '句', out.reduce((a, x) => a + x.text.length, 0), '字', JSON.stringify(by), '含變數不配', skip.length)
