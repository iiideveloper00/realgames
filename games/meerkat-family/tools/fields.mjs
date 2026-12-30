// Bake the same periodic fields the original shaders sampled. No WebGL context.
import * as THREE from 'three'
import {mkdirSync,writeFileSync} from 'node:fs'
const hyp=Math.hypot,U={uNoise:{},uND:{}}
/** 斜率貼圖的滿格值 */ export const NDK = 24;
/** 可平鋪雜訊：R fbm、G 另一組 fbm、B 脊狀、A 白噪 */
export function makeNoise(size = 256) {
    const d = new Uint8Array(size * size * 4), H = [new Float32Array(size * size), new Float32Array(size * size)];
    let seed = 7;
    const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
    const layer = (f) => {
        const g = new Float32Array(f * f).map(() => rnd());
        return (x, y) => {
            const u = x * f, v = y * f, i = Math.floor(u), j = Math.floor(v);
            let a = u - i, b = v - j;
            a = a * a * (3 - 2 * a);
            b = b * b * (3 - 2 * b);
            const i0 = i % f, i1 = (i + 1) % f, j0 = (j % f) * f, j1 = ((j + 1) % f) * f;
            return (g[j0 + i0] * (1 - a) + g[j0 + i1] * a) * (1 - b) + (g[j1 + i0] * (1 - a) + g[j1 + i1] * a) * b;
        };
    };
    const A = [4, 8, 16, 32, 64].map(layer), B = [6, 12, 24, 48, 96].map(layer), C = [5, 10, 20, 40, 80].map(layer);
    for (let y = 0; y < size; y++)
        for (let x = 0; x < size; x++) {
            const u = x / size, v = y / size, k = (y * size + x) * 4;
            let a = 0, b = 0, c = 0, w = 0.5;
            for (let o = 0; o < 5; o++) {
                a += A[o](u, v) * w;
                b += B[o](u, v) * w;
                c += (1 - Math.abs(2 * C[o](u, v) - 1)) * w;
                w *= 0.5;
            }
            d[k] = (H[0][k >> 2] = Math.min(1, Math.max(0, (a / 0.97 - 0.5) * 1.5 + 0.5))) * 255;
            d[k + 1] = (H[1][k >> 2] = Math.min(1, Math.max(0, (b / 0.97 - 0.5) * 1.5 + 0.5))) * 255;
            d[k + 2] = (c / 0.97) * 255;
            d[k + 3] = rnd() * 255;
        }
    const D = new Uint8ClampedArray(size * size * 4), m = size - 1;
    for (let y = 0; y < size; y++)
        for (let x = 0; x < size; x++) {
            const k = (y * size + x) * 4;
            for (let c = 0; c < 2; c++) {
                const h = H[c];
                D[k + c * 2] = 127.5 + (h[y * size + (x + 1 & m)] - h[y * size + (x - 1 & m)]) * size * .5 / NDK * 127.5;
                D[k + c * 2 + 1] = 127.5 + (h[(y + 1 & m) * size + x] - h[(y - 1 & m) * size + x]) * size * .5 / NDK * 127.5;
            }
        }
    const mk = (q) => { const t = new THREE.DataTexture(q, size, size, THREE.RGBAFormat); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t; };
    U.uND.value = mk(new Uint8Array(D.buffer));
    U.uND.value.anisotropy = 1;
    return mk(d);
}
U.uNoise.value = makeNoise();
/** 毛束貼圖：R 毛尖高度（每束一個錐形）、G 束的明暗、B 成簇起伏 */
function strand() {
    const N = 256, C = 52, H = new Float32Array(N * N), T = new Float32Array(N * N);
    let s = 11;
    const rnd = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
    const cells = Array.from({ length: C * C }, () => ({ x: rnd(), y: rnd(), h: .35 + .65 * Math.pow(rnd(), .7), t: rnd() }));
    const row = (y) => {
        for (let x = 0; x < N; x++) {
            const u = x / N * C, v = y / N * C, i = Math.floor(u), j = Math.floor(v);
            let best = 0, tone = .5;
            for (let a = -1; a <= 1; a++)
                for (let b = -1; b <= 1; b++) {
                    const c = cells[((j + b + C) % C) * C + (i + a + C) % C];
                    const d = hyp(u - i - a - c.x, v - j - b - c.y);
                    const h = c.h * Math.max(0, 1 - Math.pow(d / .98, 1.6));
                    if (h > best) {
                        best = h;
                        tone = c.t;
                    }
                }
            H[y * N + x] = best;
            T[y * N + x] = tone;
        }
    };
    const done = () => {
        const d = new Uint8Array(N * N * 4);
        for (let i = 0; i < N * N; i++) {
            d[i * 4] = Math.min(255, H[i] * 285);
            d[i * 4 + 1] = T[i] * 255;
            d[i * 4 + 3] = 255;
        }
        const t = new THREE.DataTexture(d, N, N);
        t.wrapS = t.wrapT = THREE.RepeatWrapping;
        t.magFilter = THREE.LinearFilter;
        t.minFilter = THREE.LinearMipmapLinearFilter;
        t.generateMipmaps = true;
        t.anisotropy = 4;
        t.needsUpdate = true;
        return t;
    };
    return { N, row, done };
}

const s=strand()
for(let y=0;y<s.N;y++)s.row(y)
mkdirSync('.tmp/bake',{recursive:true})
for(const [name,t] of Object.entries({noise:U.uNoise.value,slope:U.uND.value,strand:s.done()})){
  const h=Buffer.alloc(8);h.writeUInt32LE(256);h.writeUInt32LE(256,4)
  writeFileSync('.tmp/bake/full-'+name+'.raw',Buffer.concat([h,t.image.data]))
}
// The CPU only needs two cloud samples per upper hemisphere ray for sky SH.
const data=U.uNoise.value.image.data
const sample=(u,v,k)=>data[(((v*256)&255)*256+((u*256)&255))*4+k]
const clouds=Array.from({length:160},(_,i)=>{
  const y=1-(i+.5)/160,r=Math.sqrt(1-y*y),a=i*2.399963
  const u=Math.cos(a)*r/(y+.09),v=Math.sin(a)*r/(y+.09)
  return Math.round((sample(u*.085+5,v*.085+5,0)*.62+sample(u*.31+9,v*.24+9,1)*.28))
})
writeFileSync('src/render/cloudSamples.ts','// Generated by tools/fields.mjs in sky hemisphere order.\nexport const cloudSamples='+JSON.stringify(clouds)+'\n')
