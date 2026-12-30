import type { Elephant } from '../ele/elephant'
import type { Well } from '../world/land'
/** 規則（src/game）與畫面（src/render、src/ui）之間的約定。src/game 不建立任何 three 物件，Node 裡就能整關跑完。 */
export type Icon = 'stand' | 'walk' | 'mom' | 'twig' | 'tail' | 'suck' | 'spray' | 'mud' | 'ring' | 'sand' | 'lion' | 'charge' | 'listen' | 'family' | 'dig' | 'drink' | 'wade' | 'lift' | 'push' | 'shore' | 'snag' | 'tree' | 'baby' | 'rain'
export type Kind = 'adult' | 'juv' | 'calf'
/** 一頭象。el 負責動作與位置；其他是規則與畫面都要看的狀態 */
export type Actor = { id: number; name: 'me' | 'gran' | 'mom' | 'sis' | 'aunt' | 'bro' | 'cousin' | 'friend' | 'newborn'; kind: Kind; el: Elephant; /** 目前縮放 */ S: number; /** 泡過水 0..1 */ wet: number; on: boolean; tint: number; fade?: number }
export type BeastKind = 'lion' | 'zebra' | 'impala' | 'egret'
/** 其他動物：鏡頭外也照算。act：stand 站、walk 走、run 跑、drink 低頭喝、crouch 壓低、flee 逃、fly 飛 */
export type Beast = { kind: BeastKind; x: number; y: number; z: number; yaw: number; speed: number; act: 'stand' | 'walk' | 'run' | 'drink' | 'crouch' | 'flee' | 'fly'; S: number; t: number; on: boolean }
export type PropKind = 'twig' | 'snag' | 'log' | 'fruit'
/** 會動的東西。lean 0..1＝枯樹倒了多少；held＝被誰的鼻子捲著 */
export type Prop = { kind: PropKind; x: number; y: number; z: number; yaw: number; lean: number; held: number; S: number; on: boolean }
export type FxKind = /** 腳步或撒沙的塵 */ 'dust' | 'sand' | /** 水花、噴水（dx dy dz 是方向與力道） */ 'spray' | 'splash' | 'mud' | 'leaf' | /** 低沉呼喚的地面波紋 */ 'rumble' | /** 做對了的光點 */ 'joy' | 'ripple'
export type FxEvent = { footprint?: number; heading?: number; k: FxKind; x: number; y: number; z: number; p: number; dx: number; dy: number; dz: number }
export type SkyName = 'dawn' | 'morning' | 'dusk' | 'dry' | 'cloudy' | 'storm' | 'clear'
/** 目前要去哪裡、做什麼。target 除了演出與結算，任何時候都不可以是 null */
export type Guide = { target: { x: number; y: number; z: number; icon: Icon; /** 到達圈半徑 */ r: number } | null; /** 光路：xz 交錯，n 個點 */ path: Float32Array; n: number; steps: [Icon, Icon, Icon]; step: number; /** 這一步做到幾分（0..1，例如補了三個缺口中的兩個） */ part: number; parts: number }
export type Cam = { x: number; y: number; z: number; tx: number; ty: number; tz: number; fov: number; shake: number }
export type Mood = { sky: SkyName; /** 0 乾季金黃 … 1 雨季全綠 */ green: number; rain: number; /** 綠色從這裡一圈圈長出去：半徑 <0 不用 */ bloom: [number, number, number]; /** 低頻呼喚時畫面變暗、只剩地面波紋 0..1 */ hush: number }
/** 畫面每格讀這一份 */
export interface View { actors: Actor[]; beasts: Beast[]; props: Prop[]; wells: Well[]; fx: FxEvent[]; guide: Guide; cam: Cam; mood: Mood; time: number; /** 這一格地面被改過（踩出路、挖井）的範圍，沒有就 null */ dirty: [number, number, number, number] | null; /** 大鈕：null＝不出現 */ button: { icon: Icon; ready: boolean } | null; me: Actor; mode: 'home' | 'play' | 'scene' | 'result'; level: number; /** 正在做鼻子動作（目標圈先收起來） */ acting?: boolean }
