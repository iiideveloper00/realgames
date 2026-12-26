// 全程試玩：全新存檔 → 四章故事 → 巢穴 → 第五、六章 → 每日雪地 → 結算 → 幼狼長大。所有選單都用真的按鈕點過去。
// node tools/journey.mjs [存檔JSON，預設全新]
import { lab } from './lib.mjs'
const L = await lab(), pg = await L.open({ tier: 'low', save: JSON.parse(process.argv[2] || '{}') }), ev = (f, a) => pg.evaluate(f, a), log = [], T0 = Date.now(); let days = 0, same = 0, prev = ''
for (let i = 0; i < 90 && Date.now() - T0 < 150000; i++) {
  const q = await ev(() => { const g = __game.g, S = __game.S, P = document.querySelector('.panel.on'), has = (s) => !!P?.querySelector(s); return { st: g.state, m: S.m, cp: S.cp, run: S.run?.T.type, title: g.mission?.title || '', head: P?.querySelector('h1,h2,.hd b')?.textContent || '', card: has('.card'), ok: has('[data-k=ok]'), go: has('[data-k=go]'), story: has('[data-go=story]'), day: has('[data-go=day]'), main: has('.btn.main') } }); const k = JSON.stringify(q); same = k === prev ? same + 1 : 0; prev = k; if (same > 6) { log.push('卡住：' + k); break }
  const tap = async (s, why) => { log.push(why); await pg.locator('.panel.on ' + s).first().tap({ timeout: 3000 }).catch((e) => log.push('點不到 ' + s)); await pg.waitForTimeout(700) }
  if (q.st === 'play') { const r = await ev(() => __game.run(420)); const n = await ev(() => __game.g.state); log.push(`玩 ${q.title}（${q.run || '第' + (q.m + 1) + '章'}）${r.T}s → ${n}${n === 'fail' ? ' 失敗：' + r.log.slice(-2).join(' | ') : ''}`); await pg.waitForTimeout(700) }
  else if (q.st === 'title') { if (days) break; await tap('[data-k=go]', '標題 → 開始') }
  else if (q.st === 'fail') await tap('.btn.main', '失敗 → 重來')
  else if (q.card) await tap('.card', '選：' + q.head)
  else if (q.st === 'end') { if (q.ok) { if (/^\d/.test(await ev(() => __game.g.den.last?.key || ''))) days++; await pg.waitForTimeout(1200); await tap('[data-k=ok]', '結算「' + q.head + '」' + await ev(() => document.querySelector('[data-sum]')?.dataset.sum || '') + ' 分') } else await tap('.btn.main', '繼續：' + q.head) }
  else if (q.st === 'den') { if (q.go) await tap('[data-k=go]', '出發前 → 出發'); else if (q.ok) await tap('[data-k=ok]', '巢穴事件：' + q.head); else if (days >= 1) { log.push('回到巢穴：第 ' + await ev(() => __game.S.nights) + ' 夜'); break } else if (q.story) await tap('[data-go=story]', '巢穴 → 故事'); else if (q.day) await tap('[data-go=day]', '巢穴 → 今日雪地'); else await pg.waitForTimeout(500) }
  else if (q.main) await tap('.btn.main', q.st + '：' + q.head); else await pg.waitForTimeout(500)
}
console.log(log.map((l, i) => `${String(i + 1).padStart(2)} ${l}`).join('\n')); const s = await ev(() => { const S = __game.S; return { 章: S.m, 夜: S.nights, 狼: S.pack.map((q) => `${q.name}${['幼', '半大', '成'][q.stage]}${q.grow}`).join(' '), 領地: S.land, 見聞: Object.keys(S.book).length, 每日: S.days } }); console.log(JSON.stringify(s)); const good = days >= 1 && s.章 >= 6; console.log(good ? 'ok   從頭走到每日雪地' : 'FAIL 沒走完'); await L.done(); process.exit(good && !L.errs.length ? 0 : 1)
