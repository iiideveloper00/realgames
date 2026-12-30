import { BERGS, ceiling, edgeZ, ground, HOLES, trailX } from '../field'
import { angle,clamp,length,PI } from './body'
import type { Game } from './game'
import type { Cam } from '../contract'

const P={x:0,y:0,z:0,tx:0,ty:0,tz:0,fov:50}
const put=(x:number,y:number,z:number,tx:number,ty:number,tz:number,fov:number)=>{P.x=x;P.y=y;P.z=z;P.tx=tx;P.ty=ty;P.tz=tz;P.fov=fov}
/** 站在主角面前：f 往前幾公尺、r 往右幾公尺、h 離地、t 看多高 */
function face(g:Game,f:number,r:number,h:number,t:number,fov:number,k=.12){
  const a=g.b[3],s=Math.sin(a),c=Math.cos(a)
  put(g.x+s*f-c*r,g.y+h,g.z+c*f+s*r,g.x+s*k,g.y+t,g.z+c*k,fov)
}
/** 鏡頭往右挪幾公尺：主角讓到畫面左邊，頭才不會被上方的步驟圖示蓋住 */
function aside(d:number){
  const fx=P.tx-P.x,fz=P.tz-P.z,l=length(fx,fz)||1
  P.x-=fz/l*d;P.tx-=fz/l*d;P.z+=fx/l*d;P.tz+=fx/l*d
}
/** 兩隻企鵝的側面：從 a 看 b，站在旁邊 d 公尺 */
function pair(g:Game,i:number,d:number,h:number,t:number,fov:number){
  const b=g.b,mx=(g.x+b[i])/2,mz=(g.z+b[i+2])/2,l=length(b[i]-g.x,b[i+2]-g.z)||1,nx=(b[i+2]-g.z)/l,nz=-(b[i]-g.x)/l
  put(mx+nx*d,g.y+h,mz+nz*d,mx,g.y+t,mz,fov)
}
/** 要看清楚動作的時刻，換到看得到臉、蛋和對方的位置。回傳鏡位編號，0 是平常的跟隨 */
function shot(g:Game):number{
  const s=g.s,a=g.guide,t=s.filmT,x=g.x,y=g.y,z=g.z,film=g.film
  if(film==='meet'){pair(g,20,2.15-.25*clamp(t/2),.62,.55,42);return 1}
  if(g.level===2){
    if(s.stage===1&&film!=='farewell'){pair(g,20,2.35,.66,.50,42);return 2}
    if(s.stage===2&&(a.near||s.cool>0)){face(g,1.85,.9,.58,.50,46);return 3}
    if(film==='farewell'){const k=clamp(t/2.6);put(x-.95,y+1.12,z-1.9-.3*k,x+.35,y+.72,z+4,46);return 4}
  }
  if(g.level===4){
    if(film==='hatch'||film==='meal'||s.stage===1){if(film)face(g,1.48,.74,.46,.46,42,.12);else{face(g,1.68,.84,.50,.53,42,.12);aside(.46)}return 5}
    if(s.stage===0&&a.near){face(g,1.70,.85,.52,.46,42,.10);if(!film)aside(.45);return 6}
    if(s.stage===2){face(g,1.9,.8,.55,.50,46);if(!film)aside(.5);return 7}
  }
  if(g.level===3){
    if(film==='aurora'||g.mode==='win'){
      if(t<3.4){const q=.5+t*.10;put(Math.sin(q)*5.5,8.6-.5*t,-Math.cos(q)*5.5,0,.2,0,56);return 8}
      if(t<6.6){const k=(t-3.4)/3.2,l=length(x,z)||1,ux=x/l,uz=z/l;put(x*.1+ux*(8.3-.7*k),.62,z*.1+uz*(8.3-.7*k)-2.2+k,0,2.15+.35*k,0,62);return 9}
      // 低角度三分之四側面，蛋下留雪地，頭頂留出極光。
      face(g,1.42,1.21,.36,.65,50,.08);aside(.24);return 10
    }
    if(s.stage===1){
      // 站在團外看主角：順著圓心往外退，才不會被同伴擋住
      const l=length(x,z)||1,ux=x/l,uz=z/l,q=z>=0?1:-1
      put(x+ux*2.25-uz*q*.75,y+.80,z+uz*2.25+ux*q*.75,x-ux*.5,y+.58,z-uz*.5,52);return 11
    }
  }
  if(g.level===5){
    if(film==='plunge'&&!g.frame.under){put(x+3.1,1.25,s.startZ-2.7,x,Math.max(.45,y+.35),z,50);return 12}
    if(film==='plunge'){put(x+1.9,Math.min(y,-.8)-1.0,z-3.9,x-.1,y-.1,z,54);return 18}
    if(film==='breach'){
      const h=HOLES[0].z
      if(g.frame.under)return 0
      if(t<1.62){put(2.5,1.75,h+7.2,x,y+.55,z,50);return 13}
      put(x+2.5,y+.62,z+.9,x+.1,y+.42,z+.25,46);return 14
    }
  }
  if(film==='sea'||g.level===6&&g.mode==='win'){
    const e=edgeZ(4)
    if(t<2.3){put(x+4.3,1.75,e-3.4,x+1.2-t*.3,.85,e-.4,52);return 15}
    if(t<5.6){const k=(t-2.3)/3.3;put(x+4.4-1.4*k,-3.1+.5*k,e-13.5+k,x-.6,-2.0,e-4.5,64);return 16}
    const k=clamp((t-5.6)/3.4);put(x-1.6,2.35+.5*k,e+4.48,x+1.2,1.05,e-8,50);return 17
  }
  return 0
}

export function camera(g:Game,snap=false) {
  const f=g.frame,c=f.cam,s=g.s,a=g.guide,x=g.x,z=g.z,y=g.y
  let yaw=Math.atan2(a.x-x,a.z-z)
  const slide=s.speed>2.4 && !f.under, home=g.mode==='home'
  if(a.dist<.45||a.locked)yaw=g.heading
  if(g.level===1&&s.stage<5)yaw=Math.atan2(trailX(z+5)-trailX(z),5)
  if(g.level===6||g.level===5&&(!f.under||g.film==='plunge'))yaw=PI
  if(home)yaw=.11*Math.sin(f.t*.15)
  if(f.under&&s.stage===2)yaw=g.heading
  const diff=angle(yaw-g.heading)
  g.heading+=snap?diff:clamp(diff*.065,-.047,.047)
  const sn=Math.sin(g.heading),cs=Math.cos(g.heading)
  const id=shot(g),cut=id!==g.shot&&(id>=8&&id<=10||id>=12)||f.under!==g.wet&&!id
  if(id!==g.shot)g.shotT=0
  g.shot=id;g.wet=f.under;g.shotT+=1/60
  if(!id){
    let d=f.under?3.0:g.level===3?3.5:slide?3.1:g.level===6?3.5:2.9
    let h=f.under?.62:g.level===3?2.05:slide?1.05:g.level===6?1.75:1.5
    const fov=f.under?66:slide?68:s.boost>0?74:58
    // 主角站在畫面中間偏左一點，光路和目的地才不會被自己擋住
    const side=home?0:f.under?.25:g.level===1?-.34:.34
    let tx=x-cs*side,ty=y+(f.under?.22:slide?.61:.76),tz=z+sn*side
    if(home){d=2.75+.2*Math.sin(f.t*.22);h=.86;tx=x+.85;tz=z;ty=y+.72}
    if(!f.under)for(let i=20;i<g.n*20;i+=20){
      const dx=g.b[i]-x,dz=g.b[i+2]-z,back=-sn*dx-cs*dz
      if(back>.25&&back<d&&Math.abs(dx*cs-dz*sn)<.34)h=Math.max(h,1.8)
    }
    let cx=x-sn*d-cs*side*.6,cz=z-cs*d+sn*side*.6,cy=y+h
    if(f.under){
      // Keep the first school between the HUD and the swimmer's back.
      const fishing=g.level===5&&s.stage===1
      if(fishing){
        cx+=sn*.65;cz+=cs*.65;cy+=.76
        ty=y+1.08+clamp((a.y-y)*.10,-.55,.17)
      }else ty+=clamp((a.y-y)*.21,-1,1)
      cy=Math.min(cy,ceiling(cx,cz)-.42)
    }else{
      const rocks=BERGS(f.place)
      for(let j=0;j<rocks.length;j++){
        const r=rocks[j],k=clamp(((r.x-x)*(cx-x)+(r.z-z)*(cz-z))/(d*d))
        if(length(x+(cx-x)*k-r.x,z+(cz-z)*k-r.z)<r.r+.28)cy=Math.max(cy,y+r.h+.48)
      }
      cy=Math.max(cy,ground(f.place,cx,cz)+.43)
    }
    put(cx,cy,cz,tx,ty,tz,fov)
  }
  // 換鏡位時慢慢移過去；場面大的地方直接切
  const k=snap||cut?1:id?.055+.06*clamp(g.shotT):.07+(slide?.17:.065)*clamp(g.shotT*1.2)
  c.x+=(P.x-c.x)*k;c.y+=(P.y-c.y)*k;c.z+=(P.z-c.z)*k
  c.tx+=(P.tx-c.tx)*k;c.ty+=(P.ty-c.ty)*k;c.tz+=(P.tz-c.tz)*k
  if(!f.under&&!(id>=12&&id<=18))c.y=Math.max(c.y,ground(f.place,c.x,c.z)+.22)
  c.fov+=((g.w/g.h<1?Math.max(74,P.fov):P.fov)-c.fov)*k
  c.roll+=((id?0:-g.b[5]*.09)-c.roll)*.08
}
export function project(c:Cam,w:number,h:number,x:number,y:number,z:number,out:{x:number;y:number;z:number}){
  const dx=c.tx-c.x,dz=c.tz-c.z,dy=c.ty-c.y,l=length(dx,dz)||.001,m=length(l,dy)
  const u=x-c.x,v=y-c.y,t=z-c.z,depth=(u*dx+v*dy+t*dz)/m
  const k=h*.5/Math.tan(c.fov*PI/360)/Math.max(.05,Math.abs(depth))
  out.x=w/2+(t*dx-u*dz)/l*k;out.y=h/2-(v*l-(u*dx+t*dz)*dy/l)/m*k;out.z=depth<.01?2:0
  return out
}
