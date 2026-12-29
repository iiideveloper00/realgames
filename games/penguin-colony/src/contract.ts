// 畫面（src/render）與邏輯（src/sim）之間的約定。這個檔與 field.ts 都不可以碰 DOM、WebGL、three.js。
// 單位公尺、秒、弧度。朝向 yaw=0 面向 +z，前方＝(sin yaw, 0, cos yaw)，正的 yaw 往 +x 轉。

export type PlaceId = 'march' | 'colony' | 'edge'
/** 天光：dusk 秋天夕陽、twilight 接蛋的紫色暮光、storm 極夜暴風雪、aurora 風停後的極光、dawn 冬末第一道日出、spring 春天清晨的海、summer 永晝 */
export type MoodId = 'dusk' | 'twilight' | 'storm' | 'aurora' | 'dawn' | 'spring' | 'summer'

/** 一隻企鵝＝連續 20 個數字，直接當實例屬性送上顯示晶片。姿勢全部在頂點著色器裡算。 */
export const B = {
  X: 0, Y: 1, Z: 2, YAW: 3,
  /** 身體往前倒：0 站直、PI/2 肚子貼地或水平游泳；水裡可以超過或變負（往下鑽、往上衝）。站著走路時約 0.05 */ PITCH: 4,
  /** 側滾：滑行轉彎、游泳轉彎 */ ROLL: 5,
  /** 步態相位（週期，不是弧度）。一定要由走過的距離推進：phase += 距離 / (STRIDE * scale)，腳才不會滑 */ PHASE: 6,
  /** 步態幅度 0–1：站住 0、走路 1，起步停步約 0.25 秒過渡 */ GAIT: 7,
  /** 頭：往下點為正 */ HEADP: 8, /** 頭：往左右轉，正的往 +x */ HEADY: 9,
  /** 鰭翅張開 0 貼身–1 平舉 */ FLIP: 10, /** 鰭翅拍動角度（弧度，游泳划水、滑行撥雪、興奮拍翅） */ FLAP: 11,
  /** 擠團姿勢 0–1：縮脖子、低頭靠在前面那隻肩上、身體變圓 */ TUCK: 12,
  /** 身上的霜雪 0–1 */ SNOW: 13,
  /** 體溫 0 凍僵–1 暖：冷的偏藍發抖（畫面自己抖），暖的有暖色邊光 */ WARM: 14,
  /** 0 成鳥、1 灰絨毛小企鵝、2 換羽中的少年（0–1 之間不用；1–2 之間是換羽程度） */ KIND: 15,
  /** 身高倍率，成鳥 0.93–1.06；小企鵝 0.18 剛破殼 – 0.75 */ SCALE: 16,
  /** 0–1 固定亂數：花色、呼吸節奏 */ SEED: 17,
  /** 腳上頂著蛋：0 沒有、0–1 露出多少（1 整顆看得到、0.35 蓋在肚皮摺裡） */ EGG: 18,
  /** 標示：0 一般、1 主角、2 自己的家人、3 目前目標（暖色描邊） */ MARK: 19,
} as const
/** 每隻幾個數字 */ export const BN = 20
/** 走完一個完整週期（左右腳各一步）前進幾公尺（scale=1）。真實步幅約 0.5 */
export const STRIDE = 0.60
/** 站立身高（scale=1） */ export const TALL = 1.12

/** 一群企鵝。邏輯每格直接改 data，畫面照距離分細度 */
export interface Flock { data: Float32Array; n: number }

/** 一次性的事件：邏輯丟出來，畫面放粒子、聲音放音效、介面做回饋。每格由 main 取走清空 */
export type Ev =
  | { t: 'step'; x: number; y: number; z: number; yaw: number; side: 0 | 1; hero: boolean; scale: number }   // 一隻腳踩下去：腳印
  | { t: 'slide'; x: number; y: number; z: number; yaw: number; v: number; hero: boolean }                     // 肚子滑過（每 0.25 公尺一次）：滑痕＋雪噴
  | { t: 'puff'; x: number; y: number; z: number; k: number }                                                  // 雪塵（撲倒、落地），k 0–1 大小
  | { t: 'breath'; x: number; y: number; z: number; yaw: number }                                              // 呼一口白霧
  | { t: 'ripple'; x: number; z: number; r: number }                                                           // 靠緊的波浪開始，中心與最遠半徑
  | { t: 'heat'; x: number; y: number; z: number; k: number }                                                  // 冒蒸氣
  | { t: 'gust'; k: number; sec: number }                                                                      // 一陣大風
  | { t: 'call'; x: number; y: number; z: number; yaw: number; who: 'hero' | 'mate' | 'chick' | 'other' }      // 叫聲：聲波圈
  | { t: 'splash'; x: number; z: number; k: number; up: boolean }                                              // 入水／破水
  | { t: 'bubbles'; x: number; y: number; z: number; k: number }
  | { t: 'eat'; x: number; y: number; z: number }                                                              // 咬到魚
  | { t: 'crack'; x: number; y: number; z: number }                                                            // 蛋裂
  | { t: 'bump'; x: number; y: number; z: number }
  | { t: 'heart'; x: number; y: number; z: number }                                                            // 家人相認、孩子吃飽
  | { t: 'good'; x: number; y: number; z: number }                                                             // 做對了一步：星光
  | { t: 'win'; stars: number }
  | { t: 'ui'; s: 'tap' | 'next' | 'back' }

/** 鏡頭：邏輯算好（novice 測試要檢查標記），畫面照抄。fov 是垂直視角（度） */
export interface Cam { x: number; y: number; z: number; tx: number; ty: number; tz: number; fov: number; roll: number }

/** 邏輯每格交給畫面的一整包 */
export interface Frame {
  place: PlaceId; mood: MoodId
  /** 往下一個天光混合 0–1 */ mood2: MoodId; moodK: number
  t: number
  cam: Cam
  /** 主角也在 birds 裡，heroAt 是牠的列號 */ birds: Flock; heroAt: number
  /** 風向（單位向量）與強度 0–1：暴風雪粒子、能見度、貼地吹雪 */ windX: number; windZ: number; wind: number
  /** 海裡 */ under: boolean
  /** 魚群：xyz＋yaw＋pitch＋相位，每隻 6 個數字 */ fish: { data: Float32Array; n: number }
  /** 豹斑海豹：null 不在場。bite 0–1 張嘴 */ seal: { x: number; y: number; z: number; yaw: number; pitch: number; roll: number; phase: number; bite: number; warn: number } | null
  /** 單獨在地上的蛋（接蛋那一關滾過來）；cold 0–1 結霜；crack 0–1 裂痕 */ egg: { x: number; y: number; z: number; roll: number; cold: number; crack: number } | null
  /** 光路：從主角到目標，xyz 連續排列；n 是點數。n=0 不畫 */ path: { data: Float32Array; n: number }
  /** 目標圈：r=0 不畫。hot 站進去了 */ ring: { x: number; y: number; z: number; r: number; hot: boolean }
  /** 靠緊的波浪現在擴到哪裡（半徑，<0 沒有）*/ rippleR: number; rippleX: number; rippleZ: number
}
