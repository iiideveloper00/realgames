export type Point={x:number;z:number}
export class Input {
  stick={x:0,y:0}
  pressed=false
  tapped=false
  x=0;z=0
  touched=false
  id=-1;cx=0;cy=0
  swap=false
  enabled=false
  private keys=new Set<string>()
  private points=new Map<number,{x:number;y:number}>()
  press(){this.pressed=this.touched=true}
  tap(x:number,z:number){this.tapped=this.touched=true;this.x=x;this.z=z}
  consume(){this.touched=this.tapped=this.pressed=false}
  reset(){
    this.consume();this.keys.clear();this.points.clear()
    this.id=-1;this.stick.x=this.stick.y=0
  }
  bind(canvas:HTMLCanvasElement, ray:(x:number,y:number)=>Point|null,back:()=>void){
    canvas.addEventListener('pointerdown',e=>{
      if(!this.enabled || (e.clientX<28 && Math.abs(e.clientY-innerHeight/2)<29))return
      this.touched=true
      canvas.setPointerCapture(e.pointerId)
      this.points.set(e.pointerId,{x:e.clientX,y:e.clientY})
      if(this.id<0 && (e.clientX<innerWidth/2)!==this.swap){
        this.id=e.pointerId;this.cx=e.clientX;this.cy=e.clientY
      }
    })
    canvas.addEventListener('pointermove',e=>{
      const start=this.points.get(e.pointerId)
      if(start && Math.hypot(e.clientX-start.x,e.clientY-start.y)>9)this.points.delete(e.pointerId)
      if(e.pointerId!==this.id)return
      const x=e.clientX-this.cx,y=e.clientY-this.cy,d=Math.hypot(x,y)
      const k=d<4?0:Math.min(1,(d-4)/41)/d
      this.stick.x=x*k;this.stick.y=y*k
    })
    const up=(e:PointerEvent)=>{
      if(e.pointerId===this.id){this.id=-1;this.stick.x=this.stick.y=0}
      if(this.points.delete(e.pointerId)&&this.enabled&&e.type==='pointerup'){
        const at=ray(e.clientX,e.clientY)
        if(at)this.tap(at.x,at.z)
      }
    }
    canvas.addEventListener('pointerup',up);canvas.addEventListener('pointercancel',up)
    canvas.addEventListener('lostpointercapture',up)
    const key=(e:KeyboardEvent)=>{
      if(e.repeat)return
      const down=e.type==='keydown'
      if(e.code==='Escape'&&down){back();return}
      if(!this.enabled)return
      if(e.code==='Space'){e.preventDefault();if(down)this.press();return}
      if(!/^Key[WASD]$/.test(e.code))return
      if(down){this.touched=true;this.keys.add(e.code)}else this.keys.delete(e.code)
      const x=+this.keys.has('KeyD')-+this.keys.has('KeyA'),y=+this.keys.has('KeyS')-+this.keys.has('KeyW')
      const d=Math.max(1,Math.hypot(x,y))
      this.stick.x=x/d;this.stick.y=y/d
    }
    addEventListener('keydown',key);addEventListener('keyup',key)
    addEventListener('blur',()=>this.reset())
  }
}
