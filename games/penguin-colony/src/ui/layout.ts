import {clamp} from '../sim/body'
export class Layout {
  x=0;y=0;arrow=false;angle=0;left=0;right=0;bottom=0;cx=0;cy=0;bx=0;by=0
  ready=false
  size(w:number,h:number,swap:boolean){
    this.ready=false
    this.cx=swap?w-95-this.right:95+this.left;this.cy=h-88-this.bottom
    this.bx=swap?76+this.left:w-76-this.right;this.by=h-76-this.bottom
  }
  locate(w:number,h:number,x:number,y:number,behind:boolean,joyX=this.cx,joyY=this.cy,dt=.5,school=false){
    // Keep the pin above the shoal. Preserve the direction of offscreen arrows.
    if(school&&!behind&&y>35&&y<h-46-this.bottom)y-=Math.min(55,h*.14)
    const dx=x-w/2,dy=y-h/2
    this.arrow=behind||x<38+this.left||x>w-38-this.right||y<35||y>h-46-this.bottom
    if(behind){x=dx>0?w:0;y=h*.65}
    this.angle=Math.atan2(y-h/2,x-w/2)+Math.PI/2
    if(this.arrow&&!behind){
      const k=Math.min((w/2-38)/Math.abs(dx||.01),(h/2-46)/Math.abs(dy||.01))
      x=w/2+dx*k;y=h/2+dy*k
    }
    const lo=40+this.left,hi=w-40-this.right
    // 換魚或轉身時讓標記沿畫面滑過，經過控制區仍要繞開。
    if(this.ready){
      const dx=x-this.x,dy=y-this.y,k=Math.min(1,w*.78*dt/(Math.hypot(dx,dy)||1))
      x=this.x+k*dx;y=this.y+k*dy
    }
    this.ready=true
    x=clamp(x,lo,hi);y=clamp(y,40,h-46-this.bottom)
    if(x<67&&Math.abs(y-h/2)<70)x=67
    if(x>w-112-this.right&&y<112)x=w-113-this.right
    if(Math.abs(x-w/2)<120&&y<98)y=98
    if(Math.abs(x-this.bx)<96&&Math.abs(y-this.by)<99)x=this.bx<w/2?this.bx+97:this.bx-97
    if(Math.abs(x-joyX)<99&&Math.abs(y-joyY)<104){
      if(joyX<w/2-25)x=joyX+101
      else if(joyX>w/2+25)x=joyX-101
      else y=joyY>h/2?joyY-106:joyY+106
    }
    this.x=Math.round(clamp(x,lo,hi));this.y=Math.round(clamp(y,40,h-46-this.bottom))
  }
}
