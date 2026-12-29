import { baseHeight, CELL, fillSoil, HALF, N, surface } from './layout';
import { Soil } from './soil';
import { clamp, inFrames, fbm, lerp, noise2, rng } from '../core/util';

export async function outerGrid(mission: number, background = false) {
    const VB=28, Q=32767, i16=(v:number)=>clamp(v,-1,1)*Q;
    const xs: number[] = []; for (let v = 0; v <= 32; v += 2) xs.push(v); let st = 3; while (xs[xs.length - 1] < 430) { xs.push(xs[xs.length - 1] + st); st *= 1.17; } const ax = [...xs.slice(1).reverse().map(v => -v), ...xs]; const az = mission >= 6 && mission < 11 ? [...ax.filter(z => z < -134 || z > -90), -132, -129, -126, -123, -112, -101, -98, -95, -92].sort((a, b) => a - b) : ax; const V = ax.length, W = az.length, ind: number[] = [], ring: [number, number][] = [], ix = [ax.indexOf(-32), ax.indexOf(32)], jz = [az.indexOf(-32), az.indexOf(32)]; for (const i of ix) for (let j = jz[0]; j < jz[1]; j++) ring.push([j * V + i, (j + 1) * V + i]); for (const j of jz) for (let i = ix[0]; i < ix[1]; i++) ring.push([j * V + i, j * V + i + 1]); const n = V * W + ring.length * 2, B = new ArrayBuffer(n * VB), F = new Float32Array(B), I = new Int16Array(B);
    const row = (j:number) => { for (let i = 0; i < V; i++) { const x = ax[i], z = az[j], y = baseHeight(x, z, mission), e = Math.max(.5, Math.hypot(x, z) * .02); const a = baseHeight(x - e, z, mission) - baseHeight(x + e, z, mission), b = baseHeight(x, z - e, mission) - baseHeight(x, z + e, mission), l = Math.hypot(a, b, 2 * e); const k = (j * V + i) * 7, o = k * 2; F[k] = x; F[k + 1] = y - .015; F[k + 2] = z; I[o + 6] = a / l * Q; I[o + 7] = 2 * e / l * Q; I[o + 8] = b / l * Q; const [g, r] = surface(x, z, mission); I[o + 12] = i16((1 + clamp(g) * .5 + (r > .5 ? 10 : 0)) / 16); } };
    if (background) { for(let j=0;j<W;j++) row(j); } else await inFrames('outer', W, row);
    for (let j = 0; j < W - 1; j++) for (let i = 0; i < V - 1; i++) { const mx = (ax[i] + ax[i + 1]) / 2, mz = (az[j] + az[j + 1]) / 2; if (Math.abs(mx) < 32 && Math.abs(mz) < 32) continue; const p = j * V + i; ind.push(p, p + 1, p + V + 1, p, p + V + 1, p + V); }
    // 外圈的格子粗，陡坡的地方會跟內圈對不齊：沿著接縫往下垂一片，才不會看穿
    { const U = new Uint8Array(B); ring.forEach(([a, b], q) => { const o = V * W + q * 2; for (const [f, t] of [[a, o], [b, o + 1]]) { U.copyWithin(t * VB, f * VB, (f + 1) * VB); F[t * 7 + 1] -= 2.6; } ind.push(a, b, o + 1, a, o + 1, o, b, a, o, b, o, o + 1); }); }
    return {B, ind, n};
}

// 共用同一份高度、材質與頂點公式，傳回陣列，顯示資源留在主執行緒建立。
export async function initialGround() {
  const s = new Soil(N,CELL,-HALF,-HALF);
  fillSoil(s,1);
  const st=new Uint32Array(N*N);
  for(let y=0;y<N;y++) for(let x=0;x<N;x++){
    const [g,r]=surface(-HALF+(x+.5)*CELL,-HALF+(y+.5)*CELL,1);
    st[y*N+x]=128 | (g*255)<<8 | (r*255)<<16;
  }
  const {h,l,o,pipe,hard}=s;
  return {m:1,a:{h,l,o,pipe},hard,st,outer:await outerGrid(1,true),plants:await initialPlants(true)};
}

// 首關草木的隨機序列和主執行緒備援共用，網格仍在場景內建立。
export async function initialPlants(background=false) {
    const SH = (x: number) => Math.sin(x * .011) * Math.max(0, Math.abs(x) - 60) * .35;
    const r = rng(42), T: any[][] = [[], [], []], far: any[] = [], reed: any[] = []; const free = (x: number, z: number, m: number) => { const zz = z - SH(x); if (zz > -3 && zz < 27) return false; if (Math.abs(x) < 10 && zz < 120 && z > -260) return false; if (Math.abs(x) < 34 && z > -36 && z < 30) return false; if (z < -44 && z > -96 && Math.abs(x) < 112) return x < -10 ? r() < .06 : r() < .05; return m > 0; };
    for (let i = 0; i < 2600 && T[0].length + T[1].length + T[2].length < 150; i++) { const a = r() * 6.283, d = 36 + 120 * r() ** 1.2, x = Math.sin(a) * d, z = Math.cos(a) * d; if (fbm(x * .02 + 4, z * .02, 3) < .47 || !free(x, z, 1)) continue; const k = (r() * 3) | 0; T[k].push({ x, y: baseHeight(x, z, 1) - .1, z, r: r() * 6.28, s: .75 + r() * .6 }); } for (const t of T) for (let i = t.length - 1; i >= 0; i--) if (Math.hypot(t[i].x - 37, t[i].z + 21) < 17) t.splice(i, 1); /* 吊車關鏡頭的位置 */
    for (let i = 0; i < 5200 && far.length < 620; i++) { const a = r() * 6.283, d = 125 + 260 * r(), x = Math.sin(a) * d, z = Math.cos(a) * d; if (fbm(x * .011 + 4, z * .011, 3) < .46 || !free(x, z, 1)) continue; far.push({ x, y: baseHeight(x, z, 1) - 1.4, z, r: r() * 6.28, s: 5 + r() * 5, sy: .8 + r() * .5 }); }
    for (let i = 0; i < 2400 && reed.length < 260; i++) { const x = (r() - .5) * 180, zz = r() < .5 ? lerp(5.6, 7.8, r()) : lerp(17.8, 20.4, r()); if (Math.abs(x) < 6.5 || noise2(x * .16, zz * .5) < .42) continue; const z = zz + SH(x); reed.push({ x, y: baseHeight(x, z, 2) - .08, z, r: r() * 6.28, s: .8 + r() * .8 }); }
    const tu: any[] = []; const batch = () => { for (let i = 0; i < 100 && tu.length < 2100; i++) { const x = (r() - .5) * 86, z = (r() - .5) * 78; const [g] = surface(x, z, 1); if (g < .55 || r() > g * noise2(x * .35, z * .35) * 1.5 || (z > 7.6 && z < 18.6)) continue; tu.push({ x, y: baseHeight(x, z, 1) - .04, z, r: r() * 6.28, s: .55 + r() * .7 }); } };
    if(background) { for(let i=0;i<300 && tu.length<2100;i++) batch(); }
    else await inFrames('grass',300,batch);
    return {T,far,reed,tu};
}
