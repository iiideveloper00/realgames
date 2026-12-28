import * as THREE from 'three'
import { U, WAVE_GLSL } from './ocean'
import { mulberry } from './util'

// 同一次繪製的飛沫、浪圈與艙側排水。靜態種子只上傳一次，時間跟著打撈暫停。
export function breachWater(load: THREE.Group, section: boolean) {
  const rnd = mulberry(573), pos: number[] = [], seed: number[] = [], indices: number[] = []
  const count = section ? 416 : 232
  for (let i=0;i<count;i++) {
    const kind = i<count*.54 ? 0 : i<count*.82 ? 1 : 2
    const a = i*2.39996, b = rnd(), c = rnd(), d = rnd()
    for (const x of [-1,1]) for (const y of [-1,1]) {
      pos.push(x,y,kind); seed.push(Math.cos(a),Math.sin(a),b,c,d)
    }
    const k = 4*i
    indices.push(k,k+2,k+1,k+1,k+2,k+3)
  }
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3))
  const buf = new THREE.InterleavedBuffer(new Float32Array(seed),5)
  geo.setAttribute('seed',new THREE.InterleavedBufferAttribute(buf,4,0))
  geo.setAttribute('delay',new THREE.InterleavedBufferAttribute(buf,1,4))
  geo.setIndex(indices)
  // 浪沫沿浪圈切線攤在波面上，用原有水紋的亮脊切碎。飛沫和兩舷水絲仍朝向鏡頭。
  const vary = 'varying vec2 q; varying float alpha,run,foam;'
  const mat = new THREE.ShaderMaterial({
    transparent:true, depthWrite:false, uniforms:{
      age:{value:0}, span:{value:section ? 4.7 : 1.45}, cargo:{value:load.matrix}, uCaus:U.uCaus, uTime:U.uTime
    },
    vertexShader:`uniform float age,span,uTime; uniform mat4 cargo;
attribute vec4 seed; attribute float delay; ${vary}
${WAVE_GLSL}
void main(){
  q=position.xy; float k=position.z,b=seed.z,c=seed.w;
  vec2 dir=seed.xy,size=vec2(0.); vec3 p;
  float t=age-.83-delay*.44;
  vec2 edge=dir*vec2(span,1.42);
  foam=0.;
  if(k<1.5){
    p.xz=cargo[3].xz+edge+dir*t*(.9+4.3*b);
    p.y=0.;
    if(k<.5){
      float v=(4.+5.3*c)*(span<2. ? .77 : 1.);
      p.y=t*(v-6.*t);
      size=vec2(.017+.031*b,.032+.014*abs(v-12.*t));
      alpha=1.-smoothstep(.75,1.,t*6./v);
    }else{
      foam=1.;
      p.xz+=mat2(-dir.y,dir.x,dir.x,dir.y)*(q*vec2(.34+.43*c,.12+.25*b));
      alpha=1.-smoothstep(.25,2.1,t);
    }
    p.y+=wave((modelMatrix*vec4(p,1.)).xz).x+.055;
  }else{
    t=age-.99-delay*.68;
    float h=.28+b*.65;
    vec3 lip=span>2.0 ? vec3((2.*c-1.)*4.5,-h,sign(dir.y)*sqrt(1.32*1.32-h*h)) : vec3(edge.x,-.94,edge.y);
    p=(cargo*vec4(lip,1.)).xyz;
    float len=min(1.4+b*2.7,5.5*t*t);
    float drop=(1.-q.y)*.5*len;
    p.y-=drop; p.z+=sign(dir.y)*(.035+.08*drop);
    size=vec2(.028+.115*b,0.);
    alpha=.74*(1.-smoothstep(.3,1.54,t))*(.75+.25*q.y);
  }
  run=c*29.-age*mix(4.,.14,foam); alpha*=smoothstep(0.,.09,t);
  vec4 mv=modelViewMatrix*vec4(p,1.);
  mv.xy+=q*size; gl_Position=projectionMatrix*mv;
}`,
    fragmentShader:`uniform sampler2D uCaus; ${vary}
void main(){
  float n=texture2D(uCaus,q*vec2(.22,.13)+run*vec2(.03,.31)).g;
  float a=alpha*(1.-smoothstep(.2,1.,dot(q,q)));
  a*=mix(1.,smoothstep(.064,.151,n),foam);
  gl_FragColor=vec4(vec3(.85,1.3,1.48)+n*4.,a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`
  })
  const mesh = new THREE.Mesh(geo,mat)
  mesh.visible = mesh.frustumCulled = false
  mesh.renderOrder = 10
  return mesh
}
