// 任意除錯截圖：node tools/dbg.mjs "<在頁面執行的程式>" 秒數 [輸出名]；程式可用 G（遊戲）與 A（__game）
import { lab } from './lib.mjs'
const L = await lab(); const [, , code, w = '1500', out = 'dbg'] = process.argv; const pg = await L.open({ raw: { v: 1, m: 4, cp: 0, done: true, hunts: 3, tier: 'high', traits: ['coat', 'legs'], food: .8, time: 900, music: 0, fx: 0, sens: 1 } })
let i = 0; for (const c of code.split('§')) { const r = await pg.evaluate(new Function('return (async()=>{const A=__game,G=A.g,S=A.S;' + c + '})()')); if (r !== undefined) console.log(JSON.stringify(r)); await pg.waitForTimeout(+w); await pg.screenshot({ path: `shots/${out}${i++ || ''}.png` }) }
await L.done()
