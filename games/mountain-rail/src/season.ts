/** 景色：櫻花、紅葉、雪、雲海、星空、雪夜。只有資料與亂數，首頁載入時也用得到，不要引用三維 */
export type Look = 'sakura' | 'maple' | 'snow' | 'sea' | 'stars' | 'snownight'
/** 天色名稱、[雪, 櫻, 楓]、飄落的東西（0 沒有、1 雪、2 花瓣、3 落葉）、天是不是黑的 */
export const LOOK: Record<Look, { mood: string, se: [number, number, number], fall: number, dark: boolean, icon: string }> = {
  sakura: { mood: 'sakura', se: [0, 1, 0], fall: 2, dark: false, icon: 'sakura' }, maple: { mood: 'maple', se: [0, 0, 1], fall: 3, dark: false, icon: 'maple' }, snow: { mood: 'snow', se: [1, 0, 0], fall: 1, dark: false, icon: 'snow' },
  sea: { mood: 'seadawn', se: [0, 0, 0], fall: 0, dark: false, icon: 'sea' }, stars: { mood: 'stars', se: [0, 0, 0], fall: 0, dark: true, icon: 'stars' }, snownight: { mood: 'snownight', se: [1, 0, 0], fall: 1, dark: true, icon: 'snownight' },
}
/** 白天的景色每天往後輪一格；同一天早班、午班、末班一定不一樣 */
const DAY: Look[] = ['sakura', 'snow', 'maple'], EVE: Look[] = ['stars', 'snownight']
/** n＝第幾天、slot＝第幾班、high＝路線夠高看得到雲海 */
export function lookFor(n: number, slot: number, high: boolean): Look | undefined { if (slot === 2) return EVE[n % 2]; if (high && (n + slot) % 4 === 3) return 'sea'; return DAY[(n + slot) % 3] }
/** 首頁的景色：第一天是平常的樣子，之後跟著今天早班走 */
export const homeLook = (n: number, first: number): 'sakura' | 'snow' | 'maple' | undefined => first && n > first ? DAY[n % 3] as 'sakura' : undefined
