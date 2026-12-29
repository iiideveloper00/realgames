/** 算久了就讓一下：載入時播放鈕隨時按得動。用訊息排隊，計時器一次至少 4 毫秒、切到背景更會變成 1 秒 */
let turn=performance.now(),line:MessageChannel|undefined
const wait:(()=>void)[]=[]
export async function breathe(ms=22){
  if(performance.now()-turn<ms)return
  if(!line){line=new MessageChannel();line.port1.onmessage=()=>wait.shift()?.()}
  await new Promise<void>(r=>{wait.push(r);line!.port2.postMessage(0)})
  turn=performance.now()
}
