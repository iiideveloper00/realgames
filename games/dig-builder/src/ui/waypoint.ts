import { clamp, view } from '../core/util';

export type Point = {x:number; y:number};
export type Marker = Point & {t:string; rot?:number; meters:number; near:number; badge:Point; aim:Point; small:boolean};

/** 右下角情境鍵和隧道推桿共用 96px 觸區。 */
export function actionCenter(mirror=false) {
  return {x:mirror?view.sl+48:view.w-view.sr-48,y:view.h-view.sb-48};
}

/** x,y 是可點的圈心，badge 是圖示和距離的中心。兩者分開，避開搖桿時不改變行車方向。 */
export function waypoint(goal:Point,t:string,distance:number,behind=0,hand=0,action=0,actor?:Point) {
  const {w,h,sl,sr,sb}=view;
  const left=Math.max(sl+32,64), right=w-Math.max(sr+32,52);
  const edge=!!behind || goal.x<0 || goal.x>w || goal.y<0 || goal.y>h;
  let x=behind ? behind<0?left:right : clamp(goal.x,left,right);
  let y=clamp(goal.y,edge?104:82,h-sb-24);
  const corner=(side:number,u:number)=>side<0?u:w-u;
  for(const side of [hand,action]) {
    if(!side) continue;
    const stick=side===hand, width=(side<0?sl:sr)+(stick?168:130);
    const top=h-sb-(stick?160:112);
    if(corner(side,x)>=width || y<=top) continue;
    // 靠左/右邊時往上讓，靠底邊才往內讓。避免 x=23 被直接拉到 192。
    if(edge || y-top<=width-corner(side,x)) y=Math.max(104,top);
    else x=side<0?width:w-width;
  }
  const small=!!actor && !edge && Math.hypot(actor.x-goal.x,actor.y-goal.y)<80;
  const a=edge?{x,y}:goal, half=small?24:32;
  const badge={x,y};
  let best=Infinity;
  // 優先懸在圈上方；貼近頂欄或機身時移到側邊，保留指向圈的箭頭。
  for(const dx of [0,-74,74,-122,122,-176,176]) {
    const u=clamp(a.x+dx,left,right);
    let bottom=h-sb-half;
    if(hand && corner(hand,u)<(hand<0?sl:sr)+170) bottom-=156;
    if(action && corner(action,u)<(action<0?sl:sr)+128) bottom-=100;
    const v=clamp(a.y-(dx?40:half+62),80+half,Math.max(80+half,bottom));
    const overlap=Math.abs(u-a.x)<59 && Math.abs(v-a.y)<half+35;
    const body=actor && Math.abs(u-actor.x)<76 && Math.abs(v-actor.y)<half+43;
    const score=(overlap?1000:0)+(body?600:0)+(v>bottom?300:0)+Math.abs(dx)+Math.abs(v-a.y)*.2;
    if(score<best) { badge.x=u; badge.y=v; best=score; }
    if(!dx && score<100) break;
  }
  const mark:Marker={x,y,t,badge,aim:a,small,meters:Math.max(0,Math.round(distance)),near:clamp(1-distance/18)};
  if(edge) mark.rot=Math.atan2(-(behind || goal.x-x),behind?0:goal.y-y)*180/Math.PI || 360;
  return mark;
}

export function touches(p:Point|undefined,x:number,y:number,r=46) {
  return !!p && Math.hypot(p.x-x,p.y-y)<=r;
}
export function hitsMarker(p:Marker|undefined,x:number,y:number,r=46) {
  return touches(p,x,y,r) || touches(p?.badge,x,y,r);
}
