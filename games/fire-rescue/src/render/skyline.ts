// 遠處的城市：一圈夜景剪影（三層大樓、亮窗、航空警示燈、薄霧），一次繪製；近處的屋頂另外擺水塔、鐵皮屋、天線。
import * as THREE from 'three'
import type { Builder } from './geo.ts'
import { mat,patch } from './mats.ts'
const rng = (s: number) => () => { s = (s + 0x6d2b79f5) >>> 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
let T: THREE.CanvasTexture | null = null
function paint() {
  if (T) return T; const W = 2048, H = 256, c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d')!, R = rng(119)
  const layer = (lo: number, hi: number, wall: string, win: number, n: number) => { let x = -10; while (x < W) { const w = 26 + R() * n, h = lo + R() ** 1.7 * (hi - lo), y = H - h, k = R(); g.fillStyle = wall; g.fillRect(x, y, w + 1, h)
      /* 屋頂：機房、水塔、天線、斜頂 */ if (k < 0.45) g.fillRect(x + w * 0.2, y - 7, w * 0.34, 8); if (k > 0.3 && k < 0.7) { g.fillRect(x + w * 0.62, y - 9, 8, 9); g.fillRect(x + w * 0.62 - 1, y - 10, 10, 2) } if (k > 0.86) { g.fillRect(x + w / 2, y - 26, 1.6, 26); g.fillStyle = 'rgba(255,60,40,.95)'; g.fillRect(x + w / 2 - 1.2, y - 28, 4, 3) } if (k > 0.72 && k < 0.86) { g.beginPath(); g.moveTo(x, y); g.lineTo(x + w * 0.5, y - 11); g.lineTo(x + w, y); g.fill() }
      /* 窗：同一棟同一種燈色，樓層整齊，亮的只有幾戶 */ const px = 5 + (R() * 3 | 0), py = 7 + (R() * 3 | 0), warm = R(), lit = 0.1 + R() * 0.28, stair = R() < 0.4 ? (R() * w / px | 0) : -1; for (let j = 0; j * py < h - 12; j++) for (let i = 0; i * px < w - 7; i++) { const on = i === stair || R() < lit; if (!on && R() < 0.5) continue; const a = on ? win * (0.45 + R() * 0.55) : win * 0.07; g.fillStyle = warm < 0.62 ? `rgba(255,${190 + (R() * 30 | 0)},${110 + (R() * 50 | 0)},${a})` : `rgba(205,225,255,${a})`; g.fillRect(x + 4 + i * px, y + 6 + j * py, px * 0.55, py * 0.42) }
      x += w + (R() < 0.25 ? R() * 16 : -2) } }
  const fog = (a: number, y: number) => { const q = g.createLinearGradient(0, H, 0, y); q.addColorStop(0, `rgba(92,66,52,${a})`); q.addColorStop(1, 'rgba(60,46,42,0)'); g.fillStyle = q; g.fillRect(0, 0, W, H) }
  layer(70, 205, '#17151a', 0.42, 40); fog(0.55, 70); layer(44, 140, '#120f12', 0.7, 58); fog(0.4, 120); layer(24, 84, '#0a0809', 0.95, 82); fog(0.28, 170)
  T = new THREE.CanvasTexture(c); T.colorSpace = THREE.SRGBColorSpace; T.wrapS = THREE.RepeatWrapping; T.repeat.set(2, 1); T.anisotropy = 2; return T }
export function skyline() { const m = new THREE.Mesh(new THREE.CylinderGeometry(150, 150, 44, 40, 1, true), new THREE.MeshBasicMaterial({ map: paint(), side: THREE.BackSide, transparent: true, depthWrite: false, fog: false, color: 0xb8b0b0 })); m.position.set(18, 20, 0); m.renderOrder = -4; m.frustumCulled = false; m.name = 'skyline'; return m }
/** 屋頂：女兒牆、不鏽鋼水塔、鐵皮加蓋、樓梯間、天線、曬衣架。z0＝臨街那一面，往後 6 公尺 */
export function roof(b: Builder, x: number, z0: number, w: number, h: number, side: number, k: number) {
  const y = h + 0.5, Z = (d: number) => z0 + side * d, q = k % 7; for (const d of [0.02, 6.1]) b.box('concrete', x + w / 2, y, Z(d), w, 0.85, 0.16, 0.02); for (const X of [x + 0.1, x + w - 0.1]) b.box('concrete', X, y, Z(3), 0.16, 0.85, 6.1, 0.02)
  /* 樓梯間，門上一盞燈 */ const sx = x + w * (k & 1 ? 0.2 : 0.78); b.box('facade_tile', sx, y, Z(4.4), 2.6, 2.5, 2.4, 0.02); b.box('concrete', sx, y + 2.5, Z(4.4), 2.9, 0.16, 2.7, 0.02); b.box('metalD', sx, y, Z(3.18), 0.9, 2, 0.06, 0.01); b.box('sodium', sx, y + 2.2, Z(3.12), 0.3, 0.12, 0.1, 0.02)
  /* 水塔：一座兩座，站在鐵架上 */ for (let i = 0; i <= (k >> 3) % 2; i++) { const X = sx + (k & 1 ? 1 : -1) * (2.7 + i * 1.7), Q = Z(4.6); for (const [a, c] of [[-0.45, -0.45], [0.45, -0.45], [-0.45, 0.45], [0.45, 0.45]]) b.box('metalD', X + a, y, Q + c, 0.06, 1.1, 0.06, 0.004); b.cyl('chrome', X, y + 1.1, Q, 0.62, 0.62, 1.35, 16); b.cyl('alu', X, y + 2.45, Q, 0.62, 0.2, 0.22, 16); b.tube('metalD', [[X + 0.62, y + 1.25, Q], [X + 0.75, y + 1.1, Q], [X + 0.75, y, Q]], 0.03, 6, 5) }
  /* 鐵皮加蓋：斜頂、一排窗 */ if (q < 4 && w > 9) { const X = x + w * (k & 1 ? 0.68 : 0.3), W = w * 0.42, m = q % 2 ? 'green' : 'metal'; b.box('steel', X, y, Z(2.9), W, 2.2, 3.4, 0.01); b.push(X, y + 2.4, Z(2.9), 0, side * 0.09).box(m, 0, 0, 0, W + 0.5, 0.06, 4.1, 0.01).pop(); for (let i = 0; i < 3; i++) b.box(i === (k >> 5) % 3 ? 'lampOn' : 'glassB', X + (i - 1) * W * 0.3, y + 0.9, Z(1.18), W * 0.22, 0.85, 0.04, 0.01) } else { /* 曬衣架和盆栽 */ const X = x + w * (k & 1 ? 0.66 : 0.32); for (const e of [-1.3, 1.3]) b.box('metalD', X + e, y, Z(2.2), 0.05, 1.8, 0.05, 0.004); b.box('metalD', X, y + 1.78, Z(2.2), 2.7, 0.04, 0.04, 0.004); for (let i = 0; i < 5; i++) b.box(['white', 'blue', 'fabricW', 'red', 'white'][i], X - 1 + i * 0.5, y + 0.95 + (i % 2) * 0.14, Z(2.2), 0.42, 0.82 - (i % 2) * 0.14, 0.03, 0.01); for (let i = 0; i < 3; i++) b.box('green', X - 1.2 + i * 0.7, y, Z(0.5), 0.5, 0.55, 0.4, 0.1) }
  /* 天線 */ { const X = x + w * (0.45 + (q % 3) * 0.05), Q = Z(5.4), H = 3 + (k % 4) * 0.7; b.cyl('metalD', X, y, Q, 0.035, 0.025, H, 6); for (let i = 0; i < 5; i++) b.box('metalD', X, y + H - 0.15 - i * 0.17, Q, 1.1 - i * 0.12, 0.02, 0.02, 0.003) } }
/** 臨街的牆面：外推陽台、鐵窗、雨遮，打破整片平的貼圖 */
export function front(b: Builder, x: number, z: number, w: number, h: number, side: number, k: number) {
  const n = Math.max(2, Math.round(w / 3.4)), s = w / n; for (let y = 3.6, r = 0; y < h - 2.4; y += 3.2, r++) for (let i = 0; i < n; i++) { const q = (k >> ((i + r * 3) % 13)) & 7, X = x + (i + 0.5) * s, Q = z - side * 0.42; if (q < 2) { b.box('concrete', X, y - 0.12, Q, s * 0.78, 0.14, 0.84, 0.02); b.box('facade_tile', X, y, z - side * 0.8, s * 0.78, 0.82, 0.09, 0.01); b.box('metalD', X, y + 0.88, z - side * 0.8, s * 0.78, 0.05, 0.05, 0.01) } else if (q < 4) { for (let j = 0; j < 6; j++) b.box('metal', X - s * 0.27 + j * s * 0.108, y + 0.35, z - side * 0.4, 0.025, 1.35, 0.025, 0.003); for (const e of [0.35, 1.0, 1.68]) b.box('metal', X, y + e, z - side * 0.4, s * 0.58, 0.025, 0.025, 0.003); for (const e of [-1, 1]) b.box('metal', X + e * s * 0.28, y + 1.68, z - side * 0.2, 0.025, 0.025, 0.42, 0.003) } else if (q === 4) b.push(X, y + 1.86, z - side * 0.38, 0, -side * 0.35).box('green', 0, 0, 0, s * 0.66, 0.04, 0.86, 0.01).pop(); else if (q === 5) { b.box('white', X + s * 0.2, y + 0.1, z - side * 0.24, 0.82, 0.58, 0.34, 0.03); b.cyl('metalD', X + s * 0.17, y + 0.39, z - side * 0.41, 0.22, 0.22, -side * 0.012, 14, 1.571) } }
  b.tube('metalD', [[x + 0.3, 3.1, z - side * 0.09], [x + 0.3, h * 0.5, z - side * 0.09], [x + 0.3, h, z - side * 0.09]], 0.05, 6, 6) }

// 窗台細節併入原樓面。有人或需剪開的窗口只在窗框後留一折布。
export function windowBay(b:Builder,x:number,y:number,z:number,w:number,h:number,k:number,open:boolean){
  const side=k%2?1:-1
  b.push(x,y,z)
  const count=open?2:3+k%6
  for(let j=0;j<count;j++){
    const a=side*(w*.5-.046-j*.083)
    b.quad(k%3?'curtain':'fabricW',[a-.044,.03,-.08+(j%2)*.048],[.088,0,(j%2?-1:1)*side*.048],[0,h-.04,0])
  }
  if(!open){
    b.quad('metalD',[-w/2,h*.73,.005],[w,0,0],[0,.037,0])
    if(k%4===1){
      for(let j=1;j<8;j++)b.quad('metal',[(j/8-.5)*w,.01,.085],[.028,0,0],[0,h,0])
      for(const v of [.22,.69])b.quad('metalD',[-w/2,h*v,.092],[w,0,0],[0,.038,0])
    }else if(k%3===0){
      const a=-w*.29
      b.cyl('fabricR',a,-.02,.11,.115,.166,.24,9)
      b.cyl('metalD',a,.215,.11,.15,.15,.013,9)
      for(let j=0;j<7;j++){
        const ang=j*2.4,dx=Math.cos(ang)*.26
        b.quad('leaf',[a-.05,.21,.12],[.105,0,0],[dx,.23+.17*Math.sin(j*4),.18*Math.sin(ang)])
      }
    }
  }
  b.pop()
}

// 同一張半透明煙垢圖翻轉縮窄，做冷氣排水留下的不等長流痕。
export function runoff(b:Builder,x:number,y:number,z:number){
  for(let i=0;i<5;i++){
    const h=.32+.76*Math.abs(Math.sin(x+7*i+y)),w=i===0?.54:.038+.045*h
    b.quad('stain',[x-.34+i*.12,y-h,z],[w,0,0],[0,h,0],1,[0,1,1,0])
  }
}

// 不改共用磚材。用世界座標疊上分層修補的色差和沿牆雨痕，保留磚縫法線。
export function weatherWall(group:THREE.Group){
  const wall=group.getObjectByName('facade_tile') as THREE.Mesh
  return wall.material=patch(mat('facade_tile').clone(),{key:'weathered',burnable:0,mapF:`{
    vec2 p=vec2(vW.x+vW.z,vW.y);
    vec3 stain=texture2D(uNoise,p*vec2(.132,.034)).rgb;
    float band=fract(floor(p.y/3.)*.618);
    diffuseColor.rgb*=mix(vec3(.79,.72,.68),vec3(1.26,1.15,1.04),stain.g+.23*band);
    diffuseColor.rgb*=.69+.39*smoothstep(.24,.61,stain.r);
  }`})
}
