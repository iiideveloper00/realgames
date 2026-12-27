// README 用的長途遠征截圖（docs/9 起）
import { pilot } from './lib.mjs'
import fs from 'node:fs'
export default async ({ p, wait, log }) => {
  const save = async n => { fs.writeFileSync(`docs/${n}.jpg`, await p.screenshot({ type: 'jpeg', quality: 84 })); log(n) }, skip = async () => { for (let i = 0; i < 5; i++) { await p.evaluate(() => { const g = __game.g; if (g.cineQ) { g.busy = 0; g.skip() } }); await wait(200) } }
  const at = async id => { await p.evaluate(i => __game.jump(i), id); await p.waitForFunction(i => __game.g.step.id === i && !__game.g.frozen && !__game.g.trip.busy, { timeout: 30000 }, id); await wait(500); await skip(); await wait(700) }
  await p.waitForFunction('window.__game?.g.booted', { timeout: 60000 }); log('好了'); await p.evaluate(() => { __game.g.gov.auto = false; __game.g.w.setQuality(1); window.__aim = { get follow() { return __game.g.trip.guide.at } } }); await at('gorge'); await p.evaluate(() => __game.g.enter()); await pilot(p, `g.step.id !== 'gorge'`, 9); await save('9-大峽谷')
  await at('stars'); await p.evaluate(() => { const g = __game.g; g.step.spots(g)[0].run() }); await p.waitForFunction(() => __game.g.mini?.ph === 'link', { timeout: 9000 }); await p.evaluate(() => { const m = __game.g.mini; for (const [a, b] of m.c.e.slice(0, 3)) m.link(a, b) }); await wait(1300); await save('10-看星星')
  await at('follow'); await p.evaluate(() => __game.g.enter()); await pilot(p, `g.step.id !== 'follow'`, 14); await save('11-跟著星光')
  await at('launch'); await p.evaluate(() => { const g = __game.g; g.step.spots(g)[0].run() }); await wait(700); await p.keyboard.down('KeyE'); await p.waitForFunction('!__game.g.mini || __game.g.mini.ph > 0', { timeout: 15000 }); await p.keyboard.up('KeyE'); await wait(1500); await save('12-火箭升空')
}
