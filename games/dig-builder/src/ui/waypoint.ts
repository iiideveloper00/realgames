import { clamp, view } from '../core/util';

export type Point = {x:number; y:number};
export type Marker = Point & {t:string; rot?:number; meters:number; near:number; badge:Point; aim:Point; small:boolean; lift:number};

/** 右下角情境鍵和隧道推桿共用 96px 觸區。 */
export function actionCenter(mirror=false) {
  return {x:mirror?view.sl+48:view.w-view.sr-48,y:view.h-view.sb-48};
}

/** x,y 是可點的圈心，badge 是圖示和距離的中心。兩者分開，避開搖桿時不改變行車方向。 */
export function waypoint(goal:Point,t:string,distance:number,behind=0,hand=0,action=0,actor?:Point,prev?:Marker,dt=0) {
  const {w,h,sl,sr,sb}=view;
  const left=Math.max(sl+32,64), right=w-Math.max(sr+32,52);
  const edge=!!behind || goal.x<0 || goal.x>w || goal.y<0 || goal.y>h;
  let x=behind ? behind<0?left:right : clamp(goal.x,left,right);
  const limit=view.st+50+12, edgeTop=Math.max(104,limit+18);
  // 背後的投影跨過鏡頭平面時會從正無窮變負無窮，固定在側邊中段。
  let y=clamp(behind?h*.55:goal.y,edge?edgeTop:82,h-sb-24);
  const corner=(side:number,u:number)=>side<0?u:w-u;
  for(const side of [hand,action]) {
    if(!side) continue;
    const stick=side===hand, width=(side<0?sl:sr)+(stick?168:130);
    const top=h-sb-(stick?160:116);
    if(corner(side,x)>=width || y<=top) continue;
    // 靠左/右邊時往上讓，靠底邊才往內讓。避免 x=23 被直接拉到 192。
    if(edge || y-top<=width-corner(side,x)) y=Math.max(edgeTop,top);
    else x=side<0?width:w-width;
  }
  // 圈心仍可點。圖示不跟著觸區左右避讓，只在同一條垂直線上抬高。
  const a=edge?{x,y}:goal, u=clamp(a.x,sl+12,w-sr-12);
  const base=a.y-82; // 64px 圖示與距離，24px 尾箭，留出目標圈
  let bottom=h-sb;
  if(hand && corner(hand,u)<(hand<0?sl:sr)+170) bottom-=156;
  if(action && corner(action,u)<(action<0?sl:sr)+120) bottom=Math.min(bottom,h-sb-96);
  const same=prev && prev.t===t && !!prev.rot===edge && Math.hypot(prev.aim.x-a.x,prev.aim.y-a.y)<48;
  const margin=same && prev.lift>0?6:0;
  const body=actor && Math.abs(u-actor.x)<74+margin && actor.y+42+margin>base-32;
  const wanted=Math.max(0,base+56-bottom,body?base+32+42-actor.y:0);
  // 只平滑避讓量，鏡頭和目標本身的移動仍同步。0.25 秒內走完最大避讓距離。
  const room=Math.max(0,base-32-limit), step=room*dt/.25;
  const lift=Math.min(room,same ? clamp(wanted,prev.lift-step,prev.lift+step) : wanted);
  // 縮成箭頭後，多空出 4px 才恢復，避免輕微鏡頭震動讓圖示反覆閃現。
  const gap=same && prev.small?4:0;
  // 目標回到車後方時，抬高量還沒降回去，也要檢查這一格實際畫到的位置。
  const crossing=actor && lift>wanted && Math.abs(u-actor.x)<74 && Math.abs(base-lift-actor.y)<74;
  const small=!!crossing || base-32-wanted<limit+gap || wanted-lift>16 || u<sl+24+gap || u>w-sr-24-gap;
  const arrowY=clamp(base+44-lift,limit+12,bottom-12);
  const badge={x:u,y:small ? (edge?y:arrowY) : arrowY-44};
  const mark:Marker={x,y,t,badge,aim:a,small,lift,meters:Math.max(0,Math.round(distance)),near:clamp(1-distance/18)};
  if(edge) mark.rot=Math.atan2(-(behind || goal.x-x),behind?0:goal.y-y)*180/Math.PI || 360;
  return mark;
}

export function touches(p:Point|undefined,x:number,y:number,r=46) {
  return !!p && Math.hypot(p.x-x,p.y-y)<=r;
}
export function hitsMarker(p:Marker|undefined,x:number,y:number,r=46) {
  return touches(p,x,y,r) || touches(p?.badge,x,y,r);
}
