import { Cell, COLS, ROWS, PITCH, ROWH, cellX, cellY, type Colony } from './contract'

export const size = COLS*ROWS
export const cx = (i:number) => cellX(i%COLS, Math.floor(i/COLS))
export const cy = (i:number) => cellY(Math.floor(i/COLS))
export const order = Array.from({length:size}, (_,i)=>i)
// 上方懸在樹皮，兩側較直，下緣收成圓弧。固定排序讓下一圈從舊邊緣繼續長。
function radius(i:number) {
  const x = cx(i), y = cellY(0)-cy(i)
  return Math.hypot(x*1.24,y) + y*0.07
}
order.sort((a,b)=>radius(a)-radius(b))
export const counts = [330, 540, 810, 1030, 1260, 1470, 1500]
const populations = [60,110,180,320,600,3000,900]
export function makeColony(): Colony {
  const c = { bees:60, sheets:0, days:0, hatched:0, version:0,
    kind:new Uint8Array(size), fill:new Float32Array(size), tint:new Float32Array(size) }
  grow(c,counts[0])
  return c
}
export function built(c:Colony) {
  let n=0
  for(let i=0;i<size;i++) if(c.kind[i]) n++
  return n
}
export function setCell(c:Colony, i:number, kind:Cell, fill=1, tint=0) {
  c.kind[i]=kind
  c.fill[i]=fill
  c.tint[i]=tint
  c.version++
}
export function grow(c:Colony, total:number) {
  total=Math.min(size,total)
  const depth=cellY(0)-cy(order[total-1])
  const height=Math.max(depth, Math.min(18,Math.sqrt(total)*0.56))
  for(let j=0;j<total;j++) {
    const i=order[j]
    if(c.kind[i]) continue
    const d=Math.hypot(cx(i)*0.83,cellY(0)-cy(i)-height*0.59)/height
    const k=(i*31+j*17)%13
    const kind=d<0.29 ? Cell.Egg+k%3 : d<0.40 ? Cell.Pollen :
      k<4 ? Cell.Empty : k<8 ? Cell.Nectar : Cell.Honey
    setCell(c,i,kind,kind===Cell.Empty ? 0 : kind===Cell.Nectar ? 0.55 : 1)
  }
}
export function advance(c:Colony, stage:number) {
  grow(c,counts[stage])
  c.bees=stage===6 ? 900 : Math.max(c.bees,populations[stage])
  c.sheets=Math.max(c.sheets,stage>=5 ? 4 : stage>=2 ? 2 : 0)
  c.version++
}
export function mature(c:Colony, days:number) {
  c.hatched=0
  // 空巢房只在育幼區重新產卵。
  const n=built(c), height=Math.min(18,Math.sqrt(n)*0.56)
  for(let i=0;i<size;i++) {
    if(c.kind[i]===Cell.Empty && Math.hypot(cx(i)*0.83,cellY(0)-cy(i)-height*0.59)<height*0.29) {
      setCell(c,i,Cell.Egg)
      continue
    }
    const k=c.kind[i]
    if(k<Cell.Egg) continue
    if(k+days>Cell.Brood) {
      c.hatched++
      setCell(c,i,Cell.Empty,0)
    } else setCell(c,i,k+days)
  }
  c.days+=days
  c.bees+=c.hatched
  c.version++
  return c.hatched
}

// 依實際格子求落點，包含舊版已有色蜜與不完整的外圈。
export function under(c:Colony,x:number,y:number) {
  const r=Math.round((cellY(0)-y)/ROWH)
  const col=Math.round((x-cellX(0,r))/PITCH)
  if(r<0||r>=ROWS||col<0||col>=COLS) return -1
  const i=r*COLS+col
  return c.kind[i]?i:-1
}
export function nearest(c:Colony,x:number,y:number,empty=false):number {
  let best=Infinity,id=-1
  for(let i=0;i<size;i++) {
    if(!c.kind[i] || (empty && c.kind[i]!==Cell.Empty)) continue
    let d=(cx(i)-x)**2+(cy(i)-y)**2
    if(empty && (under(c,cx(i),cy(i)-1)<0 || under(c,cx(i),cy(i)+1)<0)) d+=12
    if(d<best) { best=d; id=i }
  }
  return id<0 && empty ? nearest(c,x,y) : id
}
export function landing(c:Colony) {
  let y=9
  for(let i=0;i<size;i++) if(c.kind[i] && Math.abs(cx(i))<.6) y=Math.min(y,cy(i))
  return y+1.05
}
