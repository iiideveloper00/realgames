/** 自製材質共用：與 Babylon 內建材質同一套 ACES 色調映射，海、天、物件接得起來。 */
export const TONE = `
uniform vec4 uTone; // 曝光, 對比, 1=輸出線性(後製), 1=熱像
vec3 aces(vec3 c){c=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*c;vec3 a=c*(c+.0245786)-.000090537;vec3 b=c*(.983729*c+.4329510)+.238081;return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*(a/b),0.,1.);}
vec4 outC(vec3 c,float a){ if(uTone.z>.5)return vec4(c,a); c=aces(c*uTone.x);c=pow(c,vec3(1./2.2));vec3 h=c*c*(3.-2.*c);c=uTone.y<1.?mix(vec3(.5),c,uTone.y):mix(c,h,uTone.y-1.);return vec4(c,a);}
float dith(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
`
