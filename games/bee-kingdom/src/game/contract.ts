// 全案共用的約定：模擬（game/）只算、不畫；畫面（world/、hive/、render/）與介面（ui/）只讀這裡的狀態。
// 1 單位＝1 公分。y 向上，家門口面向 -z，右手邊是 +x。方位角 bearing = atan2(x, -z)，正前方 0、往右為正（弧度）。
import type { PerspectiveCamera, Quaternion, Scene, Vector3, WebGLRenderer } from 'three'

export type LevelId = 'first' | 'dance' | 'fan' | 'rain' | 'hornet' | 'swarm' | 'daily'
export type Place = 'meadow' | 'hive'
export type FlowerKind = 'daisy' | 'poppy' | 'foxglove' | 'sunflower'
/** 介面圖示的名字：步驟、大鈕、標記共用同一套 */
export type Icon = 'flower' | 'foxglove' | 'sunflower' | 'home' | 'cell' | 'dance' | 'team' | 'fan' | 'heat' | 'honey' | 'friend' | 'rain' | 'hornet' | 'surround' | 'shake' | 'queen' | 'branch' | 'tree' | 'gather'
export type BeeMode = 'fly' | 'walk' | 'collect' | 'dance' | 'fan' | 'cling' | 'rest' | 'tumble'

/** 可以採的花。p 是降落點（花心表面），n 是花面朝向，毛地黃的 n 指向鐘口外 */
export interface Flower { id: number; kind: FlowerKind; p: Vector3; n: Vector3; r: number; /** 莖的高度（地面到花） */ h: number; seed: number; patch: number; /** 0 採空、1 滿：畫面的發光亮度 */ nectar: number }

export interface BeeState {
  water?: number
  p: Vector3; q: Quaternion; /** 每秒公分 */ v: Vector3; mode: BeeMode
  /** 0 收翅、1 全力拍 */ wing: number
  /** 身上沾的花粉、後腿花粉籃、肚子裡的蜜，都是 0–1，畫面要看得見地變多 */ pollen: number; basket: number; nectar: number
  /** 走路的步伐相位（圈），照實際移動距離推進，腳才不會滑 */ stride: number
  /** 抖動強度 0–1（舞、熱球）與方向相位 */ waggle: number; /** 進到目前模式多久 */ t: number
}
/** 算得出每一隻位置的同伴（跟隨、採蜜、圍觀、搧翅、熱球）。畫面直接讀陣列 */
export interface Crowd { readonly cap: number; n: number; pos: Float32Array /* 3n */; quat: Float32Array /* 4n */; /** 0 收翅–1 拍 */ wing: Float32Array; pollen: Float32Array; waggle: Float32Array; stride: Float32Array; scale: Float32Array; seed: Float32Array; /** 熱球的熱 0–1 */ heat: Float32Array }
/** 分蜂：數千隻只在顯示晶片上算。畫面依 path 與 head 自己排每一隻 */
export interface Swarm { on: boolean; count: number; /** 飛行路線（平滑後的取樣點，世界座標） */ path: Vector3[]; /** 隊伍頭在路線上的距離 */ head: number; /** 隊伍前後拉多長、橫向散多開 */ length: number; spread: number; /** 0 在飛、1 全部掛成一串 */ gather: number; hang: Vector3; /** 從 origin 湧出的比例 0–1 */ pour: number; origin: Vector3 }
export interface Hornet { on: boolean; p: Vector3; q: Quaternion; mode: 'hover' | 'chase' | 'balled' | 'dizzy' | 'gone'; /** 0–1 */ heat: number; t: number }
export interface Weather { /** 0 上午、0.5 正午、1 夕陽 */ day: number; /** 太陽方位角（弧度） */ sun: number; storm: number; rain: number; /** 蜂巢裡的熱 0–1 */ heat: number; wind: number }

/** 巢房。0 還沒蓋 1 空 2 稀蜜 3 封蓋蜜 4 花粉 5 卵 6 幼蟲 7 封蓋的蛹 */
export const enum Cell { None, Empty, Nectar, Honey, Pollen, Egg, Larva, Brood }
export const COLS = 48, ROWS = 36, PITCH = 0.62, ROWH = PITCH * 0.866
/** 主巢脾正面在 z=0、面向 +z；奇數列往右錯半格。c 由左到右、r 由上到下 */
export const cellX = (c: number, r: number) => (c - (COLS - 1) / 2 + (r & 1 ? 0.25 : -0.25)) * PITCH
export const cellY = (r: number) => ((ROWS - 1) / 2 - r) * ROWH
export interface Colony { bees: number; /** 背後還有幾片巢脾 0–4 */ sheets: number; kind: Uint8Array /* COLS*ROWS */; /** 蜜面高度 0–1 */ fill: Float32Array; /** 每格色調 0–1：每日的蜜顏色 */ tint: Float32Array; /** 有改動就加一 */ version: number; days: number; hatched: number }

export interface Target { place: Place; p: Vector3; icon: Icon; /** 進到這個半徑就算到了 */ r: number; dist: number }
/** 要示範的手勢。stick：推搖桿往 (x,y)；button：按大鈕；tap：點標記 */
export interface Coach { show: boolean; kind: 'stick' | 'button' | 'tap'; x: number; y: number; /** 標記要不要跳動提醒 */ nudge: boolean; /** 系統正在帶路 */ helping: boolean }
export interface Dance { on: boolean; /** 這一趟要走的方向：與正上方的夾角，順時針為正 */ angle: number; center: Vector3; length: number; /** 這趟走了多少 0–1 */ run: number; /** 已完成幾趟／共幾趟 */ lap: number; laps: number; phase: 'aim' | 'run' | 'beat' | 'turn' | 'done'; /** 拍點：1 圈很大 → 0 剛好 */ ring: number; /** 上一趟的品質 0 歪 1 對 2 完美 */ grade: number; recruits: number }
/** 只在需要節奏時出現（熱球、搧翅） */
export interface Beat { on: boolean; ring: number; count: number; total: number }
export type EventType = 'takeoff' | 'land' | 'collect' | 'pollen' | 'full' | 'enter' | 'exit' | 'unload' | 'cellfill' | 'cap' | 'build' | 'hatch' | 'greet' | 'waggle' | 'beat' | 'perfect' | 'miss' | 'recruit' | 'fanstart' | 'cool' | 'thunder' | 'drop' | 'splash' | 'join' | 'hornet' | 'chase' | 'bump' | 'surround' | 'ballbeat' | 'dizzy' | 'queen' | 'pour' | 'cluster' | 'arrive' | 'step' | 'win' | 'star'
export interface GameEvent { type: EventType; p: Vector3; k: number }
export interface CamState { p: Vector3; look: Vector3; fov: number; /** 對焦距離 */ focus: number }

export interface GameState {
  level: LevelId; place: Place; /** play 可操作；intro 開場看目標（≤3 秒、碰到就結束）；show 大場面演出；won 過關 */ phase: 'title' | 'intro' | 'play' | 'show' | 'won'
  /** 換場遮罩 0–1（進出洞口） */ veil: number; time: number
  dew?: { on: boolean; p: Vector3; r: number }
  bee: BeeState; crowd: Crowd; swarm: Swarm; /** 女王在草原上的位置；沒出場時 on=false */ queen: { on: boolean; p: Vector3; q: Quaternion }
  hornet: Hornet; weather: Weather; flowers: Flower[]; colony: Colony; dance: Dance; beat: Beat
  target: Target | null; /** 光路：從主角到目標走得到的路線，n 個點 */ path: { n: number; pts: Float32Array /* 3*64 */ }
  steps: Icon[]; step: number; /** 右手大鈕：null 就不出現 */ action: Icon | null; actionReady: boolean
  coach: Coach; cam: CamState; stars: number; /** 這一格發生的事；畫面、聲音、介面讀完由主迴圈清掉 */ events: GameEvent[]
  /** 雨滴（大顆、慢）：只有靠近主角的這些有碰撞 */ drops: { n: number; pos: Float32Array /* 4n：xyz＋大小 */ }
  /** 搧翅時的氣流：從 from 吹向 to，k 是強度 */ airflow: { on: boolean; from: Vector3; to: Vector3; k: number }
}
export interface PlayerInput { /** 搖桿，螢幕座標：右、上為正，長度 ≤1 */ mx: number; my: number; /** 這一格按下大鈕 */ press: boolean; /** 這一格點了畫面：-1–1，右上為正 */ tap: { x: number; y: number } | null; aspect: number }

/** 畫面檔次 */
export interface Tier { name: 'low' | 'mid' | 'high'; /** 裝飾密度倍率 */ density: number; shadow: number }
/** 一個場景的畫面。建構時只建看得到的；其餘在 more() 分批補 */
export interface View { scene: Scene; /** 第一眼要的都好了 */ ready: Promise<void>; update(s: GameState, dt: number, cam: PerspectiveCamera): void; setTier(t: Tier): void; /** 每格最多做約 3 毫秒的延後工作，做完回傳 true */ more(): boolean; /** 把遊玩中會用到、但現在藏著的物件全部列出，給預編著色器用 */ hidden(): import('three').Object3D[]; dispose(): void }
export type MakeView = (r: WebGLRenderer, s: GameState) => View
