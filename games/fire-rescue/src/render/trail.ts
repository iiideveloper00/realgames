// 抱著人往外走時，地上亮出一路腳印到出口。整串一次 draw。
import * as THREE from 'three'
const N = 34, STEP = 0.52
let T: THREE.CanvasTexture | null = null
/** 靴印：前掌、後跟，中間留溝紋 */
function boot() { if (T) return T; const c = document.createElement('canvas'); c.width = 64; c.height = 128; const g = c.getContext('2d', { willReadFrequently: true })!; g.filter = 'blur(1.2px)'; g.fillStyle = '#fff'; g.beginPath(); g.ellipse(33, 40, 21, 34, 0.05, 0, 7); g.fill(); g.beginPath(); g.ellipse(30, 103, 15, 19, 0, 0, 7); g.fill(); g.filter = 'none'; g.globalCompositeOperation = 'destination-out'; g.lineWidth = 3.4; for (const y of [18, 29, 40, 51, 62, 97, 108]) { g.beginPath(); g.moveTo(6, y + 4); g.lineTo(32, y - 3); g.lineTo(58, y + 4); g.stroke() } g.globalCompositeOperation = 'source-over'; T = new THREE.CanvasTexture(c); T.colorSpace = THREE.SRGBColorSpace; T.anisotropy = 4; return T }
let BM: THREE.MeshBasicMaterial | null = null
/** 每一場共用同一份，首頁就先編好 */
export const bootMat = () => (BM ??= new THREE.MeshBasicMaterial({ map: boot(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, side: THREE.DoubleSide, forceSinglePass: true /* 貼地的腳印：正反分兩趟畫會每格重建著色器參數 */, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }))
// 兩個相鄰格邊的中點間，沿格心控制的二次曲線走。整段在可走的格子內。
export function roundRoute(path:[number,number][]){
  const q:[number,number][]=[]
  for(let i=0;i<path.length;i++){
    const a=path[i-1],b=path[i],c=path[i+1]
    if(!a || !c || a[0]===c[0] || a[1]===c[1]){q.push(b);continue}
    for(let j=0;j<=4;j++){
      const t=j/4,u=(1-t)**2/2,v=t*t/2
      q.push([b[0]+u*(a[0]-b[0])+v*(c[0]-b[0]),b[1]+u*(a[1]-b[1])+v*(c[1]-b[1])])
    }
  }
  return q
}
export class Trail {
  private dots?:THREE.InstancedMesh<THREE.CircleGeometry,THREE.MeshBasicMaterial>
  light(){
    if(!this.dots){
      const mat=new THREE.MeshBasicMaterial({transparent:true,opacity:.87,depthWrite:false,fog:false})
      const dots=this.dots=new THREE.InstancedMesh(new THREE.CircleGeometry(.053,10).rotateX(-Math.PI/2),mat,72)
      dots.frustumCulled=false;dots.renderOrder=2;dots.count=0
      this.m.add(dots)
    }
    this.m.visible=false
    return this
  }
  flow(t:number,help:boolean,hint:boolean){
    const dots=this.dots,P=this.P
    if(!dots || !this.m.visible)return
    dots.material.color.setHex(help?0x72dcff:hint?0xfff4a2:0x9bffdd)
    // 從終點向回量距離，重算路線時光點仍在原處。只更新實例的變換矩陣。
    const step=.2
    let n=0,i=0
    for(let d=(1-t*2%1)*step;d<this.len-.35 && n<72;d+=step){
      if(d<this.len-14)continue
      while(i<P.length-2 && P[i+1][2]<d)i++
      const a=P[i],b=P[i+1],u=(d-a[2])/Math.max(1e-6,b[2]-a[2])
      dots.setMatrixAt(n++,this.M.makeTranslation(a[0]+(b[0]-a[0])*u,.022,a[1]+(b[1]-a[1])*u))
    }
    dots.count=n
    if(n)dots.instanceMatrix.needsUpdate=true
  }
  m: THREE.InstancedMesh; private P: [number, number, number][] = []; len = 0; private k = 0; private M = new THREE.Matrix4(); private E = new THREE.Euler(-Math.PI / 2, 0, 0, 'YXZ'); private Q = new THREE.Quaternion(); private V = new THREE.Vector3(); private S = new THREE.Vector3(0.23, 0.48, 1); private C = new THREE.Color()
  constructor() { this.m = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), bootMat(), N); this.m.frustumCulled = false; this.m.renderOrder = 2; for (let i = 0; i < N; i++) { this.m.setMatrixAt(i, this.M.makeTranslation(0, -50, 0)); this.m.setColorAt(i, this.C.setRGB(0, 0, 0)) } this.m.count = 1 /* 一直留一個看不見的：著色器在黑幕下就編好 */ }
  /** 路：從玩家到出口的格子。磨圓以後，從出口那頭往回量，重新找路時已經亮著的腳印才不會跳 */
  set(path: [number, number][]) { const q: [number, number][] = this.dots ? roundRoute(path) : path.map((_, i) => { let x = 0, z = 0, c = 0; for (let j = Math.max(0, i - 2); j <= Math.min(path.length - 1, i + 2); j++) { x += path[j][0]; z += path[j][1]; c++ } return [x / c, z / c] }); const n=q.length; this.P = []; let d = 0; for (let i = n - 1; i >= 0; i--) { if (i < n - 1) d += Math.hypot(q[i][0] - q[i + 1][0], q[i][1] - q[i + 1][1]); this.P.push([q[i][0], q[i][1], d]) } this.len = d }
  /** 路上離玩家 far 公尺的那一點 */
  ahead(far: number): [number, number] | null { const P = this.P, w = Math.max(0, this.len - far); for (let i = P.length - 1; i >= 0; i--) if (P[i][2] <= w) return [P[i][0], P[i][1]]; return P.length ? [P[0][0], P[0][1]] : null }
  update(dt: number, t: number, on: boolean) {
    this.k += ((on ? 1 : 0) - this.k) * Math.min(1, dt * (on ? 2.5 : 5)); let n = 0; const P = this.P
    if (this.k > 0.02 && P.length > 2) { let i = 0; const s0 = Math.ceil(Math.max(0, this.len - 14) / STEP), s1 = Math.floor((this.len - 0.8) / STEP); for (let s = s0; s <= s1 && n < N; s++) { const d = s * STEP; while (i < P.length - 2 && P[i + 1][2] < d) i++; const a = P[i], b = P[i + 1], u = Math.min(1, Math.max(0, (d - a[2]) / Math.max(1e-4, b[2] - a[2]))), A = P[Math.max(0, i - 1)], B = P[Math.min(P.length - 1, i + 2)], dx = A[0] - B[0], dz = A[1] - B[1], l = Math.hypot(dx, dz) || 1, side = s & 1 ? 0.15 : -0.15, far = this.len - d
        /* 一波光從腳邊往出口跑 */ const w = (((t * 0.85 - far / 4.4) % 1) + 1) % 1, k = this.k * (0.75 + 1.5 * Math.max(0, 1 - Math.min(w, 1 - w) * 4)) * Math.min(1, (14 - far) / 4) * Math.min(1, (far - 0.6) / 0.8); this.E.y = Math.atan2(-dx, -dz); this.Q.setFromEuler(this.E); this.V.set(a[0] + (b[0] - a[0]) * u - (dz / l) * side, 0.018, a[1] + (b[1] - a[1]) * u + (dx / l) * side); this.S.x = s & 1 ? 0.23 : -0.23; this.m.setMatrixAt(n, this.M.compose(this.V, this.Q, this.S)); this.m.setColorAt(n++, this.C.setRGB(0.5 * k, 1.55 * k, 0.85 * k)) } }
    if (!n) { if (this.m.count === 1 && this.k < 0.02) return; this.m.setMatrixAt(0, this.M.makeTranslation(0, -50, 0)); n = 1 } this.m.count = n; this.m.instanceMatrix.needsUpdate = true; this.m.instanceColor!.needsUpdate = true }
  dispose() { this.dots?.geometry.dispose(); this.dots?.material.dispose(); this.dots?.dispose(); this.m.removeFromParent(); this.m.geometry.dispose(); this.m.dispose() }
}
