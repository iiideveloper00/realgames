import type { ShadowGenerator } from '@babylonjs/core/Lights/Shadows/shadowGenerator';
import type { AbstractMesh } from '@babylonjs/core/Meshes/abstractMesh';
import { Frustum } from '@babylonjs/core/Maths/math.frustum';
import { Plane } from '@babylonjs/core/Maths/math.plane';

/** 油壓桿、連桿這些細東西，離遠了影子就和旁邊的大零件疊在一起 */
const BIT = new Set(['cr', 'rocker', 'hlink', 'ram0', 'ram1', 'dr0', 'dr1']);
/** 陰影通道減量：影子範圍外的不畫、影子落不進鏡頭的不畫、就緒檢查只做一次、只留深度（手機少讀寫一張 8 MB 的顏色圖） */
export function tuneShadow(sg: ShadowGenerator, floor: () => number) {
  const rt = sg.getShadowMap()!, out: AbstractMesh[] = [], g = sg as any, F = Array.from({ length: 6 }, () => new Plane(0, 0, 0, 0));
  const along = new Float64Array(6);
  rt.getCustomRenderList = (_, list, len) => {
    out.length = 0; if (!list) return out; const M = sg.getTransformMatrix().m, k = Math.hypot(M[0], M[4], M[8]), L = (sg.getLight() as any).direction, cam = g._scene.activeCamera, off = +((rt as any).all ?? 0) && ((rt as any).all === true ? 7 : (rt as any).all) /* 檢查用：1 朝陽的地、2 小零件、4 鏡頭外，關掉哪幾條 */, E = cam?.globalPosition, low = floor(), Ly = Math.max(.2, -L.y); const clip = E && !(off & 4);
    if (clip) {
      Frustum.GetPlanesToRef(cam.getTransformationMatrix(), F);
      // 投影長度 t 非負，只需檢查兩端較靠近平面內側的一端。
      for (let q = 0; q < 6; q++) if (q !== 1) {
        const n = F[q].normal;
        along[q] = Math.max(0, n.x * L.x + n.y * L.y + n.z * L.z);
      }
    }
    for (let i = 0; i < len; i++) {
      const m = list[i] as AbstractMesh; if (!m.isEnabled() || !m.isVisible || (m as any)._flat && !(off & 1) || (m as any)._lit && !(off & 1)) continue; /* _lit＝整塊地都朝著太陽，投不出影子 */
      if (m.alwaysSelectAsActiveMesh && m.hasThinInstances && !(m as any).thinInstanceCount) continue;
      const b = m.getBoundingInfo().boundingSphere, c = b.centerWorld, R = b.radiusWorld;
      const r = 1 + R * k;
      if (!m.alwaysSelectAsActiveMesh && (Math.abs(c.x*M[0]+c.y*M[4]+c.z*M[8]+M[12]) > r ||
          Math.abs(c.x*M[1]+c.y*M[5]+c.z*M[9]+M[13]) > r)) continue;
      if (E) {
        const x = c.x - E.x, y = c.y - E.y, z = c.z - E.z, d2 = x*x + y*y + z*z;
        if (R < 1 && !(off & 2) && !m.hasThinInstances) {
          const limit = BIT.has(m.name) ? 14 : R / .012;
          if (d2 > limit * limit) continue;
        }
        if (clip && !m.alwaysSelectAsActiveMesh) {
          const t = Math.max(0, c.y + R - low) / Ly, w = -(R + 1.5 + .06 * Math.sqrt(d2));
          let hid = false;
          for (let q = 0; q < 6 && !hid; q++) if (q !== 1) {
            const P = F[q], n = P.normal, d = n.x*c.x + n.y*c.y + n.z*c.z + P.d;
            hid = d < w && d + along[q]*t < w;
          }
          if (hid) continue;
        }
      }
      out.push(m);
    }
    return out;
  };
  // 原本每格每件都重組一次定義字串；材質不變時結果一樣，記住就好
  let life = 0; /* 顯示晶片重來過，之前編好的都不算 */ g._scene.getEngine().onContextRestoredObservable.add(() => { life += 4; }); const ask = g.isReady.bind(sg); g.isReady = (s: any, inst: boolean, tr: boolean) => { const k = life + (inst ? 2 : 1) + (s.getMesh().nonUniformScaling ? 2 : 0); if (s._shOk === k && s._shMat === s.getMaterial()) return true; const ok = ask(s, inst, tr); if (ok) { s._shOk = k; s._shMat = s.getMaterial(); } return ok; };
  const slim = () => {
    const w = rt.renderTarget as any, gl = (sg as any)._scene.getEngine()._gl as WebGL2RenderingContext, e = (sg as any)._scene.getEngine(); if (!w?._framebuffer || !w._depthStencilTexture) return;
    e._bindUnboundFramebuffer(w._framebuffer); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, null, 0); gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE); const ok = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
    if (!ok) { const t = w.texture._hardwareTexture.underlyingResource; gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); gl.drawBuffers([gl.COLOR_ATTACHMENT0]); gl.readBuffer(gl.COLOR_ATTACHMENT0); }
    e._bindUnboundFramebuffer(null); if (!ok) return;
    const t = w.texture; e._bindTextureDirectly(gl.TEXTURE_2D, t, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); const gone = gl.getError(); e._bindTextureDirectly(gl.TEXTURE_2D, null, true); if (!gone) w._slim = true; // t.width 不能改：陰影取樣間距是從它算的
  };
  return slim;
}
