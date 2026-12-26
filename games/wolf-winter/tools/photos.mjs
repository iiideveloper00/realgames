// 見聞錄的照片真的拍得到嗎：真實時間玩幾個場景，把照片存出來看：node tools/photos.mjs
import { lab } from './lib.mjs'; import fs from 'node:fs'
const L = await lab(), pg = await L.open({ tier: 'mid' })
for (const a of [['trip', 'hare', 3, {}, 'chase', .5], ['trip', 'musk', 3, {}, 'ring', .5], ['trip', 'patrol', 5, {}, 'duel', .5]]) { await pg.evaluate((q) => __game.untilTrip(...q), a.slice(1)); await pg.waitForTimeout(3800) }
const b = await pg.evaluate(() => Object.entries(__game.S.book).map(([k, v]) => [k, v.img || ''])); fs.rmSync('shots/ph', { recursive: true, force: true }); fs.mkdirSync('shots/ph', { recursive: true }); for (const [k, v] of b) if (v) fs.writeFileSync(`shots/ph/${k}.jpg`, Buffer.from(v.split(',')[1], 'base64'))
console.log(b.map(([k, v]) => `${k} ${v.length ? (v.length / 1000).toFixed(1) + 'KB' : '沒有照片'}`).join('　')); await L.done()
