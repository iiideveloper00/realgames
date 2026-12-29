// 只看畫面上的手指。動作與目標檢查沿用新手測試，每次看到手勢後等一秒。
import {trial} from './novice.mjs'
async function check(g,api,runs,i){
  const ui=new api.Panels(g,g.hud.root)
  ui.soon=f=>f()
  for(let n=0;n<runs;n++)await trial(g,api,ui,{ch:2,i,id:api.CH[2][i].id},'a',...(n%2?[640,300]:[915,412]),n+1)
  console.log(runs+'/'+runs,(i===4?'守護蜜田':'花瓣拼橋')+'慢反應通過')
}
export const slow=(g,api,n)=>check(g,api,n,4)
export const weave=(g,api,n)=>check(g,api,n,5)
