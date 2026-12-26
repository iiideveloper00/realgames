// 首頁實景 → shots/cover.png（給 tools/cover.py 壓成載入背景）
import { open, wait } from './lib.mjs'; const g = await open({ w: 1040, h: 480, dpr: 1 }); await g.p.evaluate(() => { __game.apply('high'); document.getElementById('ui').style.display = 'none'; }); await wait(1800); await g.shot('cover'); console.log(g.errs.slice(0, 3).join('\n')); await g.close();
