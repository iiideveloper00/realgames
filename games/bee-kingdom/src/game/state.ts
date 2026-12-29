import { Quaternion, Vector3 } from 'three'
import { allFlowers, BRANCH, HOME, rng } from './field'
import type { BeeState, Colony, Crowd, GameState } from './contract'

export const dt=1/60
export const rad=Math.PI/180
export const clamp=(x:number,lo=0,hi=1)=>Math.min(hi,Math.max(lo,x))
export const wrap=(a:number)=>Math.atan2(Math.sin(a),Math.cos(a))
export const smooth=(x:number)=>clamp(x)**2*(3-2*clamp(x))
export const horizontal=(a:Vector3,b:Vector3)=>Math.hypot(a.x-b.x,a.z-b.z)
export function mode(b:BeeState,m:BeeState['mode']) {
  if(b.mode!==m) { b.mode=m; b.t=0 }
}
function crowd():Crowd {
  const cap=200, random=rng(102)
  const a=(n=1)=>new Float32Array(cap*n)
  return {cap,n:0,pos:a(3),quat:a(4),wing:a(),pollen:a(),waggle:a(),stride:a(),
    scale:a().fill(1),seed:a().map(()=>random()),heat:a()}
}
export function initial(colony:Colony):GameState {
  const v=()=>new Vector3()
  return {
    place:'meadow',phase:'title',level:'first',time:0,veil:0,
    dew:{on:false,p:new Vector3(-55,35,-92),r:3},
    bee:{water:0,p:HOME.hole.clone(),v:v(),q:new Quaternion(),mode:'rest',wing:0,pollen:0,basket:0,nectar:0,stride:0,waggle:0,t:0},
    crowd:crowd(),queen:{on:false,p:v(),q:new Quaternion()},
    swarm:{on:false,count:3000,path:[],head:0,length:155,spread:28,gather:0,hang:BRANCH.hang.clone(),pour:0,origin:HOME.hole.clone()},
    hornet:{on:false,p:v(),q:new Quaternion(),mode:'hover',heat:0,t:0},
    weather:{day:0.1,sun:0.35,storm:0,rain:0,heat:0,wind:0.15},
    flowers:allFlowers(),colony,steps:['flower','home','cell'],step:0,stars:0,
    target:null,path:{n:0,pts:new Float32Array(192)},action:null,actionReady:false,
    beat:{on:false,ring:1,count:0,total:0},
    dance:{on:false,angle:0,center:v(),length:4,run:0,lap:0,laps:4,phase:'aim',ring:1,grade:0,recruits:0},
    coach:{show:false,kind:'stick',x:0,y:1,nudge:false,helping:false},
    cam:{p:v(),look:v(),fov:62,focus:7},events:[],
    drops:{n:0,pos:new Float32Array(48*4)},airflow:{on:false,from:v(),to:v(),k:0}
  }
}
