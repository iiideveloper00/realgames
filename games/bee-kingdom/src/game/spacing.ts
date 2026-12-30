// Short-range occupancy on the comb, in centimetres. Cells can hold several
// feet. Reuse storage across frames, including in the 90-worker queen scene.
export class CombSpace {
  private head=new Int16Array(32*40)
  private next=new Int16Array(360)
  private x=new Float32Array(360)
  private y=new Float32Array(360)
  private radius=new Float32Array(360)
  private used=0
  private bin(x:number,y:number){return Math.floor(x/1.8+16)+32*Math.floor(y/1.8+20)}
  clear(){this.head.fill(0);this.used=0}
  reserve(x:number,y:number,r:number){
    const cell=this.bin(x,y),i=this.used++
    this.x[i]=x;this.y[i]=y;this.radius[i]=r
    this.next[i]=this.head[cell]
    this.head[cell]=i+1
  }
  room(x:number,y:number){
    const cell=this.bin(x,y)
    let gap=1
    for(let row=cell-32;row<=cell+32;row+=32)for(let i=row-1;i<=row+1;i++){
      for(let j=this.head[i]-1;j>=0;j=this.next[j]-1){
        const d=(x-this.x[j])**2+(y-this.y[j])**2
        if(d<3.24)gap=Math.min(gap,Math.sqrt(d)-this.radius[j])
      }
    }
    return gap
  }
}
