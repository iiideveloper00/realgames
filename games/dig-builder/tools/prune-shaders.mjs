// 打包時剪掉 Babylon 著色器裡這款遊戲永遠不會打開的功能分支（清漆、布料絨毛、次表面、點光源……）。
// 只處理「條件一定不成立」的 #if 區塊，其餘原封不動，所以編出來的著色器和原本逐字相同；載入時要處理的文字少一半。
const OFF = /^(CLEARCOAT|SHEEN|SS_|SUBSURFACE|ANISOTROPIC|IRIDESCENCE|PREPASS|ORDER_INDEPENDENT_TRANSPARENCY|LOGARITHMICDEPTH|CLUSTLIGHT|AREALIGHT|BAKED_VERTEX_ANIMATION_TEXTURE|MORPHTARGETS|MULTIVIEW|COLORGRADING|COLORCURVES|VIGNETTE|DITHER|PARALLAX|DECAL|DETAIL|LIGHTMAP|SPOTLIGHT|POINTLIGHT|HEMILIGHT|SHADOWPCSS|SHADOWPOISSON|SHADOWESM|SHADOWCLOSEESM|SHADOWCSM|SHADOWCUBE|PROJECTEDLIGHTTEXTURE|IESLIGHTTEXTURE|RECTAREALIGHT|REFLECTIONMAP_(SPHERICAL|PLANAR|SKYBOX|EXPLICIT|EQUIRECTANGULAR|MIRROREDEQUIRECTANGULAR|PROJECTION|OPPOSITEZ)|USEIRRADIANCEMAP|USE_IRRADIANCE|CLIPPLANE\d?$|RGBDLIGHTMAP|METALLIC_REFLECTANCE|REFLECTANCE$)/;
const ZERO = new Set(['DEBUGMODE', 'NUM_BONE_INFLUENCERS']);

/** true／false／null（不確定） */
function evalExpr(src) {
  const T = src.match(/defined\s*\(\s*[\w{}]+\s*\)|defined\s+[\w{}]+|[\w{}.]+|&&|\|\||[<>=!]=|[<>!()]/g) ?? []; let i = 0;
  const NOT = v => (v === null ? null : !v), AND = (a, b) => (a === false || b === false ? false : a === true && b === true ? true : null), OR = (a, b) => (a === true || b === true ? true : a === false && b === false ? false : null);
  const atom = () => {
    const t = T[i++]; if (t === undefined) return null; if (t === '!') return NOT(atom()); if (t === '(') { const v = or(); i++; return v; }
    if (/^defined/.test(t)) return OFF.test(t.replace(/^defined\s*\(?\s*/, '').replace(/\s*\)$/, '')) ? false : null;
    if (/^([<>]|[<>=!]=)$/.test(T[i] ?? '')) { const op = T[i++], r = T[i++]; if (!ZERO.has(t) || !/^\d+$/.test(r)) return null; return op === '>' ? 0 > +r : op === '<' ? 0 < +r : op === '>=' ? 0 >= +r : op === '<=' ? 0 <= +r : op === '==' ? +r === 0 : +r !== 0; } return null;
  };
  const and = () => { let v = atom(); while (T[i] === '&&') { i++; v = AND(v, atom()); } return v; }, or = () => { let v = and(); while (T[i] === '||') { i++; v = OR(v, and()); } return v; };
  const v = or(); return i >= T.length ? v : null;
}
export function prune(src) {
  const L = src.replace(/\/\*[\s\S]*?\*\//g, '').split('\n'); let p = 0;   // 註解裡也有 #else，先拿掉
  const body = () => { const o = []; while (p < L.length && !/^\s*#(elif|else|endif)\b/.test(L[p])) { if (/^\s*#(if|ifdef|ifndef)\b/.test(L[p])) o.push(...group()); else o.push(L[p++]); } return o; };
  const group = () => {
    const B = []; let m = /^\s*#(ifdef|ifndef|if)\b\s*(.*)$/.exec(L[p++]); const k = m[1], n = m[2].trim(); B.push({ c: k === 'if' ? evalExpr(n) : OFF.test(n) ? k === 'ifndef' : null, h: `#${k} ${n}`, e: k === 'if' ? n : k === 'ifdef' ? `defined(${n})` : `!defined(${n})`, b: body() });
    while (p < L.length && !/^\s*#endif\b/.test(L[p])) { m = /^\s*#(elif|else)\b\s*(.*)$/.exec(L[p++]); B.push(m[1] === 'else' ? { c: true, h: '#else', b: body(), z: 1 } : { c: evalExpr(m[2]), h: `#elif ${m[2].trim()}`, e: m[2].trim(), b: body() }); } p++;
    const K = []; for (const q of B) { if (q.c === false) continue; K.push(q); if (q.c === true) break; } if (!K.length) return []; if (K[0].c === true) return K[0].b;
    const o = []; K.forEach((q, i) => { o.push(i === 0 ? (q === B[0] ? q.h : `#if ${q.e}`) : q.c === true ? '#else' : q.h, ...q.b); }); o.push('#endif'); return o;
  };
  const o = []; while (p < L.length) { o.push(...body()); if (p < L.length) o.push(L[p++]); } return o.join('\n').trim() ? o.join('\n') : ' ';
}
export const pruneShaders = () => ({
  name: 'prune-shaders', apply: 'build', enforce: 'pre',
  transform(code, id) {
    // 本專案只建立 WebGL Engine。保留所有 GLSL，省下從未呼叫的 WebGPU 載入器分塊。
    if (id.replaceAll('\\','/').includes('/@babylonjs/core/') && code.includes('ShadersWGSL/')) {
      const gl = code.replace(/import\(["'][^"']*\/ShadersWGSL\/[^"']+["']\)/g, 'Promise.resolve({})');
      if (gl !== code) return { code: gl, map:null };
    }
    // 材質外掛的 GLSL 以字串打包。只去掉縮排和整行註解，保留換行和所有指令。
    if (/[\\/]src[\\/](world|geo)[\\/]\w+\.ts$/.test(id) && code.includes('CUSTOM_')) {
      return { code: code.replace(/CUSTOM_\w+:\s*`[^`$\\]*`/g, s => s.replace(/^[ \t]*(?:\/\/.*)?/gm, '')), map: null };
    }
    // WebGL 與 WGSL 內嵌了同一批未啟用分支，兩者都在建置時裁掉。
    if (!/@babylonjs[\\/]core[\\/]Shaders(?:WGSL)?[\\/].*\.js$/.test(id.split('?')[0])) return null; const a = code.indexOf('const shader = `'), b = code.indexOf('`;', a + 16); if (a < 0 || b < 0) return null; const t = code.slice(a + 16, b); if (t.includes('${') || t.includes('\\')) return null; return { code: code.slice(0, a + 16) + prune(t) + code.slice(b), map: null };
  },
});
