import * as THREE from 'three'
import { fx } from '../core/g'
/** 白鷺：站著或拍翅飛。一次繪製，翅膀在顯示卡裡拍 */
export class Birds {
  mesh: THREE.Mesh; private g: THREE.InstancedBufferGeometry; private n = 0
  constructor(public cap = 24) {
    const P: number[] = [], K: number[] = [], C: number[] = [], I: number[] = [], W = [0.80, 0.79, 0.75], Y = [0.75, 0.48, 0.10], D = [0.10, 0.09, 0.07]
    const tube = (pts: number[][], seg: number, col: number[], k: number) => { const o = P.length / 3; pts.forEach(([y, z, r, rx], i) => { for (let j = 0; j < seg; j++) { const a = j / seg * 6.2832; P.push(Math.cos(a) * r * (rx ?? 1), y + Math.sin(a) * r, z); K.push(0, k); C.push(...col) } if (i) for (let j = 0; j < seg; j++) { const a = o + (i - 1) * seg + j, b = o + (i - 1) * seg + (j + 1) % seg; I.push(a, b, a + seg, b, b + seg, a + seg) } }) }
    tube([[0.33, -0.20, 0.004], [0.335, -0.10, 0.045], [0.36, 0.0, 0.065], [0.39, 0.09, 0.045], [0.44, 0.13, 0.022], [0.50, 0.12, 0.017], [0.56, 0.15, 0.019], [0.575, 0.19, 0.016]], 6, W, 0); tube([[0.575, 0.19, 0.010], [0.56, 0.27, 0.002]], 4, Y, 0)
    // Crossed leg strips stay visible from the side as well as head-on.
    for(const s of [-1,1])for(const side of [false,true]){
      const o=P.length/3
      for(const [y,z] of [[.33,0],[.17,-.022],[0,.012]])for(const d of [-.008,.008]){
        P.push(s*.027+(side?0:d),y,z+(side?d:0));K.push(0,1);C.push(...D)
      }
      I.push(o,o+1,o+2,o+1,o+3,o+2,o+2,o+3,o+4,o+3,o+5,o+4)
    }
    for (const s of [-1, 1]) { const o = P.length / 3; for (let i = 0; i <= 4; i++) { const t = i / 4, x = s * (0.04 + t * 0.44); P.push(x, 0.40, 0.09 - t * t * 0.05, x, 0.40, -0.10 + t * 0.02 - (t === 1 ? -0.10 : 0)); K.push(s * t, 2, s * t, 2); C.push(...W, ...W) } for (let i = 0; i < 4; i++) { const a = o + i * 2; I.push(a, a + 1, a + 2, a + 2, a + 1, a + 3) } }
    const g = this.g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('aK', new THREE.Float32BufferAttribute(K, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setIndex(I); g.computeVertexNormals(); g.setAttribute('aT', new THREE.InstancedBufferAttribute(new Float32Array(cap * 4), 4)); g.setAttribute('aF', new THREE.InstancedBufferAttribute(new Float32Array(cap * 4), 4)); g.instanceCount = 0
    const m = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }); fx(m, { key: 'birds', vertPars: 'attribute vec2 aK; attribute vec4 aT, aF; varying vec2 vQuill;',
      vertNormal:'float sn=sin(aT.w),cs=cos(aT.w);objectNormal.xz=mat2(cs,-sn,sn,cs)*objectNormal.xz;',
      fragPars:'varying vec2 vQuill;',
      frag:[['#include <normal_fragment_maps>',`
        float bands=sin(vQuill.x*83.+vQuill.y*16.)*sin(vQuill.y*142.);
        float fine=bands*(1.-smoothstep(.002,.03,fwidth(vQuill.y)));
        normal=normalize(normal+vec3(.08*fine,.04*fine,0.));
        diffuseColor.rgb*=(.96+.065*fine)*(1.-.18*uWet);`],
        ['#include <emissivemap_fragment>',`
          vec3 Hq=normalize(uSunDir+normalize(cameraPosition-vFogW));
          float rough=.76+.12*fine-.32*uWet;
          totalEmissiveRadiance+=uFogSun*pow(saturate(dot(normal,mat3(viewMatrix)*Hq)),mix(37.,8.,rough))*.057;`]],
      vert: `vQuill=vec2(abs(position.x)+position.y*.2,position.z);/* aF：飛行 0..1、拍翅相位、低頭、大小 */ vec3 p = position; float f = aF.x; if ( aK.y > 1.5 ) { float s = sign( p.x ), t = abs( aK.x ); float a = sin( aF.y - t * 0.9 ) * 0.75 * t + 0.10; vec3 q = vec3(s*(.04+cos(a)*t*.44),.40+sin(a)*t*.44,p.z);
        vec3 c=vec3(s*(.052-.024*t),.365+.43*p.z-.041*t,p.z*.83-.14*t); p = mix( c, q, f ); } else if ( aK.y > 0.5 ) p = mix( p, vec3(p.x,.33-.13*(.33-p.y),p.z*.24-(.33-p.y)), f ); else { // Fold the neck forward without pulling the head through the breast.
        float n=smoothstep(.39,.565,p.y),bend=aF.z*(1.-f);
        p.y-=n*(f*.105+bend*.31);
        p.z+=n*(f*.04+bend*.13);
        p.y-=bend*.08*smoothstep(.06,.15,p.z); } p *= aF.w; float s_ = sin( aT.w ), c_ = cos( aT.w ); transformed = aT.xyz + vec3( p.x * c_ + p.z * s_, p.y, p.z * c_ - p.x * s_ );` })
    this.mesh = new THREE.Mesh(g, m); this.mesh.frustumCulled = false; this.mesh.matrixAutoUpdate = false; this.mesh.castShadow = false; this.mesh.visible = false
  }
  begin() { this.n = 0 }
  add(x: number, y: number, z: number, yaw: number, fly: number, ph: number, peck: number, S: number) { if (this.n >= this.cap) return; const i = this.n++; (this.g.attributes.aT as THREE.InstancedBufferAttribute).setXYZW(i, x, y, z, yaw); (this.g.attributes.aF as THREE.InstancedBufferAttribute).setXYZW(i, fly, ph, peck, S) }
  end() { this.g.instanceCount = this.n; this.mesh.visible = this.n > 0; if (this.n) for (const k of ['aT', 'aF']) { const a = this.g.attributes[k] as THREE.InstancedBufferAttribute; a.clearUpdateRanges(); a.addUpdateRange(0, this.n * 4); a.needsUpdate = true } }
}
