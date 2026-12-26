// 自動降級：把處理器壓到跑不動，看它有沒有真的先降解析度、再降一檔；放開後畫面要正常
import { boot } from './lib.mjs'
export default async ({ p, wait, log, shot }) => {
  const c = await p.createCDPSession(); await boot(p, wait, 'decide', 1); const st = () => p.evaluate(() => JSON.stringify({ 每秒: +__game.g.gov.fps.toFixed(1), 縮放: +__game.w.scale.toFixed(2), 畫質: __game.w.q.name, 解析度: __game.stats().res })); log('開始', await st()); await c.send('Emulation.setCPUThrottlingRate', { rate: Number(process.env.RATE ?? 20) }); let last = ''
  for (let i = 0; i < 24; i++) { await wait(2000); const s = await st(); if (s !== last) log(i * 2 + 2 + ' 秒', s); last = s; if (s.includes('省電')) break } await c.send('Emulation.setCPUThrottlingRate', { rate: 1 }); await wait(1500); log('放開後', await st()); await shot('gov')
}
