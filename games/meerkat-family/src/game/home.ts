/** 地下的家：房間、隧道、站位、鏡頭框。純資料，測試也能用。
 *  0 大廳、1 睡覺室、2 育兒室、3 備用出口、4 深處涼室、5 新家大廳。x、y＝中心，f＝地板高度。 */
export type Room={x:number,y:number,rx:number,ry:number,f:number}
const room=(x:number,y:number,rx:number,ry:number):Room=>({x,y,rx,ry,f:y-ry*.62})
export const ROOMS=[room(0,-2.3,2.75,1.22),room(-6.1,-4.0,2.05,1.0),room(5.7,-3.9,1.95,.98),room(10.2,-2.2,1.25,.75),room(-2.5,-6.3,2.5,1.05),room(4.6,-7.2,3.5,1.42)]
/** 隧道：起點、終點、半寬、屬於哪一間 */
export const WAYS:[number,number,number,number,number,number][]=[[-4.3,.5,-3.2,-1.35,.44,0],[-3.2,-1.35,-1.5,-2.35,.46,0],[-2.2,-2.75,-4.8,-4.2,.42,1],[2.2,-2.75,4.6,-4.1,.42,2],[6.9,-3.9,9.6,-2.4,.40,3],[10.4,-1.9,11.4,.5,.42,3],[-5.4,-4.6,-3.8,-6.3,.40,4],[-.7,-6.6,2.0,-7.4,.44,5]]
export const floorOf=ROOMS.map(r=>()=>r.f+.075)
/** 第 k 間裡第 i 位（共 n 位）站哪裡；面向鏡頭（+z） */
export function spot(k:number,i:number,n:number){const r=ROOMS[k],u=n<2?0:(i/(n-1)-.5)*2;return {x:r.x+u*r.rx*.70,z:-.60-.30*((i*2)%3),yaw:.55*Math.sin(i*2.9)-u*.35}}
/** 房間開到第 k 間時鏡頭看哪裡：x、y、要看到的寬度 */
export const FRAMES:[number,number,number][]=[[-.4,-1.75,9],[-2.9,-2.5,12.4],[-.4,-2.4,16.6],[1.9,-2.4,19.6],[1.7,-3.4,20.6],[1.7,-4.0,21.8]]
