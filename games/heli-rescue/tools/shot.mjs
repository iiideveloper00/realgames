// 截圖：node tools/shot.mjs 腳本檔.mjs   腳本 export default async ({p, snap, ev, wait}) => {}
import { open, wait } from './chrome.mjs'
import { pathToFileURL } from 'node:url'
const OUT = 'D:/ClaudeTemp/claude/s/664804081997/scratchpad/'
const { b, p, errors } = await open(process.env.DIST ?? 'dist', 'index.html', { w: +(process.env.W ?? 844), h: +(process.env.H ?? 390), dpr: +(process.env.DPR ?? 2) })
const t0 = Date.now(), ev = (f, ...a) => p.evaluate(f, ...a), snap = async (n) => { await p.screenshot({ path: OUT + n + '.jpg', type: 'jpeg', quality: 88 }); console.log('shot', n, ((Date.now() - t0) / 1000).toFixed(1) + 's') }
try { await p.waitForFunction(() => window.__game?.mode === 'title' && !document.getElementById('boot'), { timeout: 45000 }); console.log('ready', ((Date.now() - t0) / 1000).toFixed(1) + 's'); if (process.env.LEARNED) await ev(() => { for (const k of ['rfwd', 'lyaw', 'lup', 'ldown', 'release', 'lower', 'raise', 'water', 'raft', 'ir', 'rwall', 'rout', 'look']) __save.tips['op_' + k] = 1 }) /* 每個操作都自己做對過的玩家：遊戲才會幫忙 */; await (await import(pathToFileURL(process.argv[2]).href)).default({ p, snap, ev, wait }) } catch (e) { process.exitCode = 1; console.log('ERR', String(e.message).slice(0, 600)); await snap('err') }
if (errors.some(e=>!e.startsWith('warn '))) process.exitCode = 1
console.log([...new Set(errors)].slice(0, 12).join('\n') || 'no errors'); await b.close()
