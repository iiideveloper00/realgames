// 連玩很多天的每日遠征（模擬器，不開瀏覽器）：node tools/days.mjs [天數=42] [種子] ，列出每天的結果，最後統計沒玩完的日子
import { spawn } from 'node:child_process'
const n = +(process.argv[2] ?? 42), seed = +(process.argv[3] ?? 1), P = 6, from = process.argv[4] ?? '2026-12-25', t0 = Date.now()
const js = (b) => `d=await g.nest.prepare(true)/* 模擬裡沒有空檔讓蟻巢在背景備好 */;const O=[];const f=new Date('${from}T12:00');for(let i=${b};i<${n};i+=${P}){const dt=new Date(f.getFullYear(),f.getMonth(),f.getDate()+i),k=dt.getFullYear()+'-'+String(dt.getMonth()+1).padStart(2,'0')+'-'+String(dt.getDate()).padStart(2,'0');await G.day(k);const D=g.daily.day,t=P.t;
if(g.march||g.garden){
  for(let j=0;j<7000&&g.mode==='play';j++){
    if(j%10===0)for(const type of ['pointerdown','pointerup'])api.pointer(type,19,document.body,g.hud.x,g.hud.y)
    P.frame(.05)
  }
}else if(g.living||g.burrow){
  // 特殊關卡沒有一般搖桿。照投影點亮圈或水路，不能靠逾時協助連過。
  for(let j=0;j<8400&&g.mode==='play';j++){
    if(j%10===0){
      const v=g.living??g.burrow
      const xy=g.living?v.sim.ready&&!v.help.hidden?v.screen():null:v.sim.guide.length?v.screen(v.sim.guide[0]):null
      if(xy)for(const type of ['pointerdown','pointerup'])api.pointer(type,19,v.pad??v.canvas,...xy)
    }
    P.frame(.05)
  }
}else P.day();const r=g.result;O.push([k,D.map,D.goal,D.cond,g.mode==='result'&&r?r.stars.map(x=>x?'★':'☆').join('')+' '+Math.round(r.time)+'s 糧'+r.got+' 加碼'+r.extra+' 損'+r.lost:'沒結束 step'+g.step+' '+g.mode,'全程'+Math.round(P.t-t)+'s'].join(' '))}return O`
const run = (b) => new Promise((ok) => { let o = ''; const c = spawn(process.execPath, ['tools/sim.mjs', '--w=22', '--s=4', `--seed=${seed + b}`, js(b)]); c.stdout.on('data', (d) => (o += d)); c.stderr.on('data', (d) => (o += d)); c.on('close', () => { const m = o.match(/■ d [\d.]+s (\[.*\])/); ok(m ? JSON.parse(m[1]) : [`錯誤 ${o.slice(-300)}`]) }) })
const all = (await Promise.all([...Array(P).keys()].map(run))).flat().sort(); console.log(all.join('\n')); const bad = all.filter((l) => /沒結束|錯誤/.test(l)); console.log(`${all.length - bad.length}/${all.length} 天玩得完，三星 ${all.filter((l) => l.includes('★★★')).length}，${((Date.now() - t0) / 1000).toFixed(0)} 秒`); process.exit(bad.length ? 1 : 0)
