import { Vector3 } from '@babylonjs/core/Maths/math.vector';
import { smooth } from '../core/util';

export type Rail = 'flat' | 'bend' | 'rise' | 'dive';
export const thrill = {flat:0,bend:1,rise:1,dive:3};
export const tau = Math.PI*2;

// 每節的兩端都回到水平切線。限制可升高度，讓剩餘節數一定足夠接回車站。
export class Track {
  readonly n:number;
  readonly radius:number;
  readonly lift:number;
  readonly levels=[0];
  readonly bends=[0];
  readonly route:Rail[]=[];
  score=0;
  constructor(readonly sea:boolean,readonly day=0) {
    this.n=sea?36:24;
    this.radius=sea?21:14;
    this.lift=sea?1.64:1.15;
  }
  options():Rail[] {
    const i=this.route.length, h=this.levels[i], left=this.n-i-1;
    if(left<0) return [];
    // 最後的接頭仍能選直線或外彎。最後數節的緩降由接頭吸收。
    if(h>left) return ['dive','bend'];
    const a:Rail[]=['flat','bend'];
    if(h<Math.min(this.sea?5:3,left-1)) a.push('rise');
    if(h>0) {
      if(a.length===3) a.splice((this.day+i)%2,1);
      a.push('dive');
    }
    if(this.day && i%3===this.day%3) a.unshift(a.pop()!);
    return a;
  }
  add(k:Rail) {
    const i=this.route.length;
    if(!this.options().includes(k)) return false;
    const h=this.levels[i];
    this.levels.push(Math.min(this.n-i-1, h+(k==='rise'?1:k==='dive'?-1:0)));
    this.bends.push(i===this.n-1?0:k==='bend'?(this.bends[i]>.1?-.54:.68):this.bends[i]*.45);
    this.route.push(k); this.score+=thrill[k]; return true;
  }
  // t 以節計。鋼軌、吊點、支架、試坐使用同一條閉合曲線。
  sample(t:number,out:Vector3,side=0) {
    t=(t%this.n+this.n)%this.n;
    const i=Math.floor(t), u=t-i, q=smooth(0,1,u), a=t*tau/this.n;
    const h=this.levels[i]??0, b=this.bends[i]??0;
    const arc=this.route[i]==='bend' && i===this.n-1?.29*Math.sin(Math.PI*u)**2:0;
    const next=this.bends[i+1]??b;
    if(this.route[i]==='flat'){
      const l=i*tau/this.n,r=(i+1)*tau/this.n;
      const start=(this.radius+b)*(1-u),end=(this.radius+next)*u;
      return out.set(Math.sin(l)*start+Math.sin(r)*end+side*Math.sin(a),3.45+this.lift*h,
        -Math.cos(l)*start-Math.cos(r)*end-side*Math.cos(a)-2);
    }
    const r=this.radius+b+(next-b)*q+arc+side;
    return out.set(Math.sin(a)*r,3.45+this.lift*(h+((this.levels[i+1]??h)-h)*q),-Math.cos(a)*r-2);
  }
}
