import {Field,smoothMin} from './field'
import {V} from '../core/math'
export const spawn=new V(-16,0,25)
export const source=new V(-24,0,1)
export const site=new V(17,10,-5)
export const breach=new V(9,36,-9)
const sq=(n:number)=>n*n
/** A rounded vault, side burrows and a broad earthen apron beneath the lip. */
export function room(x:number,y:number,z:number) {
  const wave=Math.sin(x*.19+z*.13)*.56+Math.cos(.31*z-.08*x)*.31
  const grain=.32*Math.sin(.87*x+.5*y)*Math.cos(.66*z-y*.29)
  const slope=19*Math.exp(-sq((x-27)/15)-sq((z+6)/13))
  const pile=2.5*Math.exp(-sq((x+24)/5)-sq((z-1)/5))
  const floor=y-wave-grain*.6-slope-pile
  const radius=Math.hypot(x*.91,z)
  const rim=41-radius+wave+grain-.012*sq(y-15)
  const roof=36-.003*sq(radius)+wave+grain-y
  const opening=8.6-Math.hypot(x-9,z+9)+grain
  const top=-smoothMin(-roof,-opening,2)
  const wall=smoothMin(rim,top,6)
  const tunnels=Math.max(
    5-Math.hypot(y-6,z-11-.12*x),
    4.5-Math.hypot(y-9,x+13+z*.18))
  const passage=Math.min(tunnels,59-radius)
  return smoothMin(floor,-smoothMin(-wall,-passage,3),4)
}
export function chamber() {
  const field=new Field(room)
  const pool=field.settle(source.clone())
  field.addMud(pool,3.6,new V(0,1,0),1e5)
  field.edits.length=0
  return field
}
