import { Matrix4, Quaternion, Vector3 } from 'three'
import type { Sim } from '../sim'
import { Cell, type Flower } from '../contract'
import { HOME } from '../field'
import { built, cx, cy, nearest, order, setCell } from '../colony'
import { clamp, mode } from '../state'

const align=new Quaternion(),basis=new Matrix4(),ceiling=new Vector3()
const cell=new Vector3(),side=new Vector3(),up=new Vector3(0,1,0)
function onPetal(f:Flower,x:number,y:number) {
  side.crossVectors(up,f.n).normalize()
  return cell.copy(f.p).addScaledVector(side,x*f.r).addScaledVector(side.crossVectors(f.n,side),y*f.r)
    .addScaledVector(f.n,f.kind==='sunflower'?.72:.14)
}
function floret(g:Sim,f:Flower) {
  const big=f.kind==='sunflower'
  const a=g.floret*2*Math.PI/3
  const p=big?onPetal(f,.43*Math.cos(a),.43*Math.sin(a)):onPetal(f,0,0)
  const icon=big?'sunflower':'flower'
  g.goal('forage',p,icon,.31,icon,g.state.step)
  g.flower=f
}
export function pick(g:Sim,patch:number) {
  const s=g.state
  let flower:Flower|undefined,best=Infinity
  for(let j=0;j<s.flowers.length;j++) {
    const f=s.flowers[j]
    const d=s.bee.p.distanceTo(f.p)
    if(f.patch===patch && f.nectar>0.99 && d<best) { flower=f; best=d }
  }
  if(!flower) throw new Error('花田已空')
  targetFlower(g,flower)
}
export function targetFlower(g:Sim,flower:Flower) {
  const s=g.state
  const icon=flower.kind==='sunflower'?'sunflower':flower.kind==='foxglove'?'foxglove':'flower'
  const walk=flower.kind!=='foxglove' && s.level!=='daily'
  if(walk) onPetal(flower,flower.kind==='sunflower'?-.46:-.71,0)
  else cell.copy(flower.p).addScaledVector(flower.n,flower.kind==='sunflower'?.8:0)
  g.floret=0
  g.goal('flower',cell,icon,flower.kind==='foxglove'?1.5:3,walk?null:icon,s.step)
  g.flower=flower
}
export function collect(g:Sim,amount:number) {
  const s=g.state,b=s.bee,f=g.flower!
  if(g.stage==='flower' && !g.action) {
    if(g.arrived) floret(g,f)
    return false
  }
  if(g.stage==='forage' && f.kind==='sunflower' && g.floret<2) {
    if(g.act()) {
      g.emit('pollen',++g.floret/3)
      f.nectar=1-g.floret/3
      b.pollen=b.basket=(g.collected+g.floret/3)/3
      floret(g,f)
    }
    return false
  }
  if(b.mode!=='collect') {
    if(!g.act()) return false
    mode(b,'collect')
    g.emit('collect')
  }
  const t=clamp(b.t/1.3)
  if(f.kind==='foxglove') {
    // 足落在鐘口內壁上方，頭往 -n，背朝花心。進入後短暫停在花蕊，沿原路退出。
    const depth=Math.min(1,Math.sin(Math.PI*t)*1.18)
    ceiling.copy(up).projectOnPlane(f.n).normalize().negate()
    side.crossVectors(ceiling,f.n)
    b.q.slerp(align.setFromRotationMatrix(basis.makeBasis(side,ceiling,f.n)),.32)
    b.p.copy(f.p).addScaledVector(f.n,-3.36*depth).addScaledVector(ceiling,-Math.min(1,depth*4)*1.67)
    b.stride+=Math.abs(Math.cos(Math.PI*t))*.12
  }
  else b.q.setFromAxisAngle(f.n,t*Math.PI*2).multiply(align.setFromUnitVectors(up,f.n))
  b.wing=0.2
  f.nectar=(1-t)/(g.floret+1)
  if(t<1) return false
  b.p.copy(g.target.p)
  b.nectar=b.basket=b.pollen=clamp(b.nectar+amount)
  g.emit('pollen',b.pollen)
  if(b.nectar>=0.99) g.emit('full')
  g.collected++
  mode(b,'rest')
  return true
}
export function home(g:Sim,step:number) {
  g.goal('home',HOME.hole,'home',5,null,step)
}

const sights=[new Vector3(0,119,-112),new Vector3(58,128,-170)]
const deposits=[[-3,4.4],[3,6.7],[.1,2.3]]
export function deposit(g:Sim) {
  const s=g.state,[x,y]=deposits[g.progress]
  g.index=nearest(s.colony,x,y,true)
  cell.set(cx(g.index),cy(g.index),0)
  g.goal('cell',cell,'cell',.42,'cell',2)
}
export function storeHoney(g:Sim) {
  const s=g.state,c=s.colony,b=s.bee
  if(g.stage==='cell') {
    if(!g.act()) return
    g.base=built(c)
    g.show('build')
    g.emit('unload')
    return
  }
  const k=clamp(g.timer/.43)
  b.nectar=1-(g.progress+k)/3
  const daily=s.level==='daily'
  setCell(c,g.index,k===1 && s.level!=='first'?Cell.Honey:Cell.Nectar,k,daily?g.day.tint:0)
  const count=daily?6:Math.max(0,Math.min(1500-g.base,s.level==='first'?70:90))
  for(let j=g.base;j<g.base+Math.floor(k*count) && j<order.length;j++) {
    const id=order[j]
    if(c.kind[id]) continue
    setCell(c,id,Cell.Empty,0)
    if(j%5===0) g.emit('build',id,cell.set(cx(id),cy(id),0))
  }
  if(k<1) return
  g.emit('cellfill',g.index)
  if(++g.progress<3) deposit(g)
  else g.win(s.level==='first'?80:130,!g.assisted && (s.level==='first'||s.dance.recruits>=22))
}
export function first(g:Sim) {
  const s=g.state,b=s.bee
  switch(g.stage) {
    case 'start':
      b.p.copy(HOME.hole)
      b.p.z+=1.5
      s.steps=['tree','flower','home']
      g.goal('orient',sights[0],'tree',6,null,0)
      s.phase='intro'
      break
    case 'orient':
      if(!g.arrived) return
      g.emit('greet')
      if(++g.index<sights.length) g.goal('orient',sights[g.index],'tree',6,null,0)
      else {
        s.steps=['flower','home','cell']
        pick(g,0)
      }
      break
    case 'flower': case 'forage':
      if(collect(g,.2)) {
        if(g.collected===5) home(g,1)
        else pick(g,0)
      }
      break
    case 'home':
      if(g.arrived) g.cross('hive','deposit')
      break
    case 'deposit': deposit(g); break
    case 'cell': case 'build': storeHoney(g); break
  }
}
