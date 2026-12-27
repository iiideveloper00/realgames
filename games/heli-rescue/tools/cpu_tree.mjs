// 剖析結果的呼叫樹：node tools/cpu_tree.mjs <函式名> [最小%] [深度]
import { readFileSync } from 'node:fs'
const [f, mn = '0.3', dp = '4'] = process.argv.slice(2), P = JSON.parse(readFileSync('.tmp/cpu/cpu.json', 'utf8')), N = new Map(P.nodes.map((n) => [n.id, n])), S = new Map(); let T = 0; P.samples.forEach((id, i) => { const d = P.timeDeltas[i] ?? 0; S.set(id, (S.get(id) ?? 0) + d); T += d })
const nm = (n) => (n.callFrame.functionName || '匿名') + ':' + (n.callFrame.lineNumber + 1), inc = (n) => { let t = S.get(n.id) ?? 0; for (const c of n.children ?? []) t += inc(N.get(c)); return t }
const show = (ns, d, pad) => { const G = {}; for (const n of ns) for (const c of n.children ?? []) (G[nm(N.get(c))] ??= []).push(N.get(c)); const L = Object.entries(G).map(([k, v]) => [k, v, v.reduce((a, q) => a + inc(q), 0) / T * 100]).sort((a, b) => b[2] - a[2]); for (const [k, v, p] of L) if (p >= +mn) { console.log(pad + p.toFixed(1) + ' ' + k); if (d > 1) show(v, d - 1, pad + '  ') } }
const R = P.nodes.filter((n) => n.callFrame.functionName === f); console.log(f, (R.reduce((a, q) => a + inc(q), 0) / T * 100).toFixed(1)); show(R, +dp, ' ')
