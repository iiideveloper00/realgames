// 主頁與遊戲頁：一按「玩」就在同一頁直接進全螢幕、蓋上遊戲（換頁會掉出全螢幕，所以不換頁）
(()=>{const D=document,E=D.documentElement;let box=null,top0=0
const full=async()=>{if(!E.requestFullscreen||D.fullscreenEnabled===false)return;try{if(!D.fullscreenElement)await E.requestFullscreen({navigationUI:'hide'})}catch(e){}try{await screen.orientation.lock('landscape')}catch(e){}}
const close=pop=>{if(!box)return;box.remove();box=null;D.body.style.overflow='';scrollTo(0,top0);try{screen.orientation.unlock()}catch(e){}if(D.fullscreenElement)D.exitFullscreen().catch(()=>{});if(!pop&&history.state&&history.state.play)history.back()}
window.portalClose=()=>{const h=D.querySelector('a[href="../../index.html"]');close(!!h);if(h)location.replace(h.href)}
D.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href$="play.html"]');if(!a||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button)return;e.preventDefault();if(box)return
top0=scrollY;full();box=D.createElement('iframe');box.src=a.href+'?in=1';box.allow='autoplay; fullscreen; gamepad; screen-wake-lock; accelerometer; gyroscope';box.style.cssText='position:fixed;inset:0;width:100%;height:100%;border:0;background:#000;z-index:2147483647';D.body.style.overflow='hidden';D.body.appendChild(box);history.pushState({play:1},'')})
addEventListener('popstate',()=>close(true));addEventListener('pageshow',e=>{if(e.persisted)close(true)})})()
