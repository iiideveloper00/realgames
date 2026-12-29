// 世界單位 u（向下為正的深度）→ 顯示深度（公尺）。淺水 1:1，越深壓縮越多，讓 560 單位的世界涵蓋 1380 公尺。
const K = 0.0033
export const toMeters = (u: number) => (u <= 60 ? u : u + K * (u - 60) ** 2)
export const toUnits = (m: number) => (m <= 60 ? m : 60 + (-1 + Math.sqrt(1 + 4 * K * (m - 60))) / (2 * K))

export const REEF = { x: 0, z: -45 }
/** 第一次下潛沉到這裡：x、y、z、朝向（正前方是種得最密的珊瑚） */
export const LAND: [number, number, number, number] = [-12, -9.5, -8, 0]
export const WRECK = { x: 14, z: -236, floor: -176 }
export const VENT = { x: -6, z: -520, floor: -560 }
export const ARCH = { x: -64, z: -116 }                    // 礁緣海拱
export const RELIC = { x: 82, z: -106, floor: -54 }        // 木造商船遺址
export const BASE = { x: -58, z: -12, floor: -18 }         // 海底基地
export const FALL = { x: -92, z: -246, floor: -176 }       // 鯨落：陸棚階地西側
export const STERN = { x: 108, z: -90, floor: -52 }        // 福順號斷開的船尾
export const ICE = { x: 900, z: 0, lead: { x: 900, z: 22, rx: 13, rz: 24 }, exit: { x: 952, z: -172, rx: 7, rz: 17 }, stuck: { x: 868, z: -84 } } // 冰下區（獨立海域）

export type SpeciesId = 'fusilier' | 'angelfish' | 'turtle' | 'manta' | 'moonjelly' | 'sixgill' | 'lanternfish' | 'atolla'
  | 'siphonophore' | 'angler' | 'tubeworm' | 'squatlobster' | 'squid' | 'spermwhale'
  | 'whaleshark' | 'mola' | 'oarfish' | 'dumbo' | 'seal' | 'penguin' | 'icefish'
  | 'eagleray' | 'hagfish' | 'isopod' | 'osedax' | 'octopus'
export interface Species { zh: string; sci: string; depth: string; fact: string; pts: number; time: number; range: number }
export const SPECIES: Record<SpeciesId, Species> = {
  fusilier: { zh: '黃背烏尾鮗', sci: 'Caesio teres', depth: '5–50 m', pts: 60, time: 1.6, range: 20, fact: '白天成群在礁坡外緣攝食浮游動物，晚上躲進礁縫睡覺。' },
  angelfish: { zh: '條紋蓋刺魚', sci: 'Pomacanthus imperator', depth: '1–100 m', pts: 80, time: 1.8, range: 14, fact: '幼魚是藍底白圈，長大後才換成藍黃條紋。' },
  turtle: { zh: '綠蠵龜', sci: 'Chelonia mydas', depth: '0–40 m', pts: 90, time: 2, range: 20, fact: '成龜以海草與海藻為主食，每隔一段時間要浮上海面換氣。' },
  manta: { zh: '礁蝠魟', sci: 'Mobula alfredi', depth: '0–120 m', pts: 120, time: 2.2, range: 24, fact: '用頭鰭把浮游生物導進嘴裡；腹面的斑點像指紋，每隻都不同。' },
  moonjelly: { zh: '海月水母', sci: 'Aurelia aurita', depth: '0–100 m', pts: 50, time: 1.6, range: 14, fact: '傘內四個馬蹄形是生殖腺，身體約 95% 是水。' },
  sixgill: { zh: '灰六鰓鯊', sci: 'Hexanchus griseus', depth: '90–2,000 m', pts: 160, time: 2.2, range: 24, fact: '多數鯊魚有五對鰓裂，牠有六對；白天在深處，夜裡上浮獵食。' },
  lanternfish: { zh: '眶燈魚', sci: 'Diaphus sp.', depth: '200–1,000 m', pts: 90, time: 1.8, range: 18, fact: '每晚成群往上游數百公尺覓食，是地球上規模最大的動物遷徙之一。' },
  atolla: { zh: '礁環冠水母', sci: 'Atolla wyvillei', depth: '600–4,000 m', pts: 140, time: 2, range: 16, fact: '被攻擊時身上會跑一圈藍光，像警報器一樣引來更大的獵食者。' },
  siphonophore: { zh: '巨型管水母', sci: 'Praya dubia', depth: '460–1,000 m', pts: 150, time: 2.2, range: 24, fact: '看起來是一條，其實是上千個分工的個體串成的群體，可長達 40 公尺以上。' },
  angler: { zh: '約氏黑角鮟鱇', sci: 'Melanocetus johnsonii', depth: '100–4,500 m', pts: 180, time: 2.4, range: 13, fact: '頭上的釣竿裡住著發光細菌；只有雌魚有燈，雄魚小得多。' },
  tubeworm: { zh: '熱泉管蟲', sci: 'Lamellibrachia sp.', depth: '300–2,000 m', pts: 120, time: 2, range: 11, fact: '沒有嘴也沒有消化道，靠體內細菌把硫化氫變成養分。' },
  squatlobster: { zh: '柯氏潛鎧蝦', sci: 'Shinkaia crosnieri', depth: '700–1,600 m', pts: 120, time: 2, range: 11, fact: '在腹面的剛毛上「種」細菌，再用口器梳下來吃。' },
  squid: { zh: '大王魷魚', sci: 'Architeuthis dux', depth: '300–1,000 m', pts: 400, time: 1.6, range: 40, fact: '眼睛直徑可達 27 公分，是動物界最大的眼睛之一。' },
  whaleshark: { zh: '鯨鯊', sci: 'Rhincodon typus', depth: '0–1,900 m', pts: 260, time: 2, range: 40, fact: '世界上最大的魚，卻只濾食浮游生物。背上的斑點排列每隻都不同，研究者拿來認個體。' },
  eagleray: { zh: '斑點鷂鱝', sci: 'Aetobatus ocellatus', depth: '1–100 m', pts: 150, time: 1.8, range: 26, fact: '背上的白斑每隻都不同。拍著翅膀成隊巡游，常常順著潮流滑行，省下不少力氣。' },
  octopus: { zh: '條紋蛸', sci: 'Amphioctopus marginatus', depth: '0–190 m', pts: 170, time: 1.8, range: 12, fact: '會抱著椰殼、貝殼走路，遇到危險就躲進去。韓國有艘古船，就是靠一隻抱著瓷盤的章魚才被找到。' },
  hagfish: { zh: '布氏黏盲鰻', sci: 'Eptatretus burgeri', depth: '10–740 m', pts: 150, time: 2, range: 14, fact: '沒有下巴，也沒有脊椎骨。被咬住時，一秒內就能放出一大團黏液把對方的鰓塞住。' },
  isopod: { zh: '大王具足蟲', sci: 'Bathynomus jamesi', depth: '300–2,100 m', pts: 180, time: 2, range: 12, fact: '跟鼠婦是親戚，可以長到 40 公分。深海食物很少，牠能好幾年不吃東西。' },
  osedax: { zh: '食骨蠕蟲', sci: 'Osedax sp.', depth: '10–4,000 m', pts: 200, time: 2, range: 9, fact: '沒有嘴也沒有胃，用綠色的根鑽進鯨骨，讓共生細菌替牠消化。看得到的紅色羽毛是鰓。' },
  mola: { zh: '翻車魨', sci: 'Mola mola', depth: '0–600 m', pts: 240, time: 2, range: 26, fact: '下潛到冷水裡吃水母，再回到水面側躺曬太陽，把身體曬暖。' },
  oarfish: { zh: '勒氏皇帶魚', sci: 'Regalecus russelii', depth: '200–1,000 m', pts: 280, time: 2.2, range: 24, fact: '身體像一條銀帶，靠整條紅色背鰭的波動前進，常常頭上尾下懸在水中。' },
  dumbo: { zh: '小飛象章魚', sci: 'Grimpoteuthis sp.', depth: '1,000–4,000 m', pts: 260, time: 2.2, range: 14, fact: '拍動像耳朵的鰭游泳，獵物整隻吞下。深海裡沒什麼光，牠也不需要墨囊。' },
  seal: { zh: '韋德爾氏海豹', sci: 'Leptonychotes weddellii', depth: '0–600 m', pts: 160, time: 1.8, range: 26, fact: '能閉氣超過一小時，用牙齒把冰洞磨大，免得呼吸孔凍起來。' },
  penguin: { zh: '阿德利企鵝', sci: 'Pygoscelis adeliae', depth: '0–180 m', pts: 140, time: 1.4, range: 26, fact: '羽毛裡藏著空氣，衝刺時放出來變成一層氣泡，減少水的阻力。' },
  icefish: { zh: '南極冰魚', sci: 'Chionodraco sp.', depth: '0–800 m', pts: 150, time: 2, range: 12, fact: '血液是透明的，沒有紅血球；冰冷的海水含氧量高，直接溶在血漿裡就夠用。' },
  spermwhale: { zh: '抹香鯨', sci: 'Physeter macrocephalus', depth: '0–2,000 m', pts: 400, time: 1.6, range: 45, fact: '能閉氣超過一小時，靠響亮的喀嗒聲在黑暗中定位獵物。' },
}

export type UpId = 'hull' | 'battery' | 'thruster' | 'lamp' | 'wing'
export const UPGRADES: Record<UpId, { zh: string; desc: string[]; cost: number[] }> = {
  hull: { zh: '耐壓殼', desc: ['120 m', '450 m', '1,500 m'], cost: [240, 420] },
  battery: { zh: '電池組', desc: ['標準', '+35%', '+70%'], cost: [180, 320] },
  thruster: { zh: '推進器', desc: ['標準', '+20%', '+40%'], cost: [160, 300] },
  lamp: { zh: '探照燈', desc: ['38 m', '50 m', '64 m'], cost: [140, 260] },
  wing: { zh: '滑翔翼', desc: ['標準', '+15%', '+30%'], cost: [260, 480] },
}
export const HULL_RATING = [120, 450, 1500]

export interface Mission { name: string; /** public/img/z_<pic>.webp */ pic: string; sub: string; /** 海圖上的位置：x、z、水深 */ at: [number, number, number]; /** 玩過之後直接從這裡下來：x、y、z、朝向 */ in?: [number, number, number, number, number?]; /** 第一次快速下潛的終點，最後一格是往下看的角度 */ first?: [number, number, number, number, number]; ship: { x: number; z: number }; hull: number; reward: number; /** 解鎖：要先完成哪個任務 */ after: number; /** 還要完成這個 */ also?: number; /** 二、三星條件 */ ch: [string, string]; ice?: boolean }
export const MISSIONS: Mission[] = [
  { name: '珊瑚礁普查', pic: 'reef', at: [2, -46, -22], in: [6, -10, -14, .15], sub: '0–60 m', ship: { x: 4, z: 14 }, hull: 0, reward: 120, after: -1, ch: ['6 種生物', '船殼 95%'] },
  { name: '沉船黑盒子', pic: 'wreck', at: [14, -236, -176], in: [-20, -150, -210, -.62, -.16], first: [-14, -155, -211, -.58, -.18], sub: '220 m', ship: { x: -10, z: -168 }, hull: 1, reward: 420, after: 0, ch: ['4 分鐘內', '沒被鯊魚撞'] },
  { name: '海溝熱泉', pic: 'vent', at: [-6, -520, -556], in: [8, -474, -462, .2], first: [4, -405, -432, .24, -.22], sub: '1,380 m', ship: { x: 0, z: -400 }, hull: 2, reward: 800, after: 1, ch: ['4 種生物', '船殼 40%'] },
  { name: '礁緣跟拍', pic: 'arch', at: [-64, -116, -44], in: [-57, -30, -92, .22, -.10], sub: '20–90 m', ship: { x: -44, z: -78 }, hull: 0, reward: 260, after: 0, ch: ['鯨鯊三星', '拍 5 種'] },
  { name: '古船拾遺', pic: 'relic', at: [82, -106, -54], in: [85, -36, -80, .10, -.42], sub: '58 m', ship: { x: 82, z: -76 }, hull: 0, reward: 320, after: 1, ch: ['文物 90%', '平穩上浮'] },
  { name: '冰下救援', pic: 'ice', at: [900, 0, -40], sub: '極區 50 m', ship: { x: 906, z: 24 }, hull: 1, reward: 700, after: 1, ch: ['雪燕號沒撞到', '氧氣 40%'], ice: true },
  // ── 新篇章：洋流與巨影 ──
  { name: '順流而行', pic: 'stream', at: [8, -140, -44], in: [-100, -16.6, -51, -.18, -.08], sub: '20–60 m', ship: { x: 56, z: -96 }, hull: 0, reward: 380, after: 1, ch: ['一路沒碰撞', '電力 70%'] },
  { name: '鯨落', pic: 'fall', at: [-92, -246, -176], in: [-70, -140, -208, .62, -.2], sub: '220 m', ship: { x: -62, z: -196 }, hull: 1, reward: 460, after: 6, ch: ['拍 3 種', '電力 50%'] },
  { name: '福順號後艙', pic: 'stern', at: [108, -90, -52], in: [97, -34, -62, -.36, -.34], sub: '54 m', ship: { x: 92, z: -54 }, hull: 0, reward: 420, after: 7, ch: ['章魚送的那片', '5 分鐘內'] },
  { name: '巨影', pic: 'giant', at: [10, -414, -300], in: [14, -246, -394, .3, -.2], sub: '570 m', ship: { x: 0, z: -400 }, hull: 2, reward: 1200, after: 8, also: 2, ch: ['看過牠的眼睛', '沒吵醒鯨魚'] },
  { name: '靜海回聲', pic: 'trench', at: [86, -305, -139], in: [0, -55, -180, .96, -.2], sub: '60–285 m', ship: { x: 0, z: -174 }, hull: 2, reward: 580, after: 9, ch: ['親自回應五站', '電力 40%'] },
  { name: '潮汐密碼', pic: 'reef', at: [0, -208, -48], in: [0, -48, -192, 0], sub: '48 m', ship: { x: 0, z: -176 }, hull: 2, reward: 620, after: 10, ch: ['親自解六碼', '零失誤'] },
  // 沉艦打撈
  { name: '沉艦打撈・銅鐘', pic: 'relic', at: [-30,-202,-168], in: [-30,-166,-205,Math.PI], sub: '206 m', ship: { x: -12, z: -199 }, hull: 2, reward: 720, after: 11, ch: ['沒有翻轉', '無碰撞・105 秒內'] },
  { name: '沉艦打撈・斷艙', pic: 'wreck', at: [64,-392,-426], in: [64,-424,-395,Math.PI], sub: '868 m', ship: { x: 88, z: -388 }, hull: 2, reward: 1100, after: 12, ch: ['沒有翻轉', '無碰撞・210 秒內'] },
  { name: '冰層之下・極光', pic: 'ice', at: [913,-137,-10], in:[900,-10,18,0], sub:'浮冰 10 m', ship:{x:900,z:52}, hull:1, reward:740, after:13, ch:['沿線融冰','90 秒內'] },
  { name: '冰層之下・白鯨', pic: 'ice', at: [905,-184,-10], in:[900,-10,18,0], sub:'冰緣 10 m', ship:{x:900,z:52}, hull:1, reward:1250, after:14, ch:['沿線融冰','每孔餘 9 秒'] },
  { name:'海龜回家', pic:'reef', at:[-155,28,-6], in:[-155,-5,41,0], sub:'月光淺灘 6 m', ship:{x:-155,z:52}, hull:0, reward:1350, after:15, ch:['親自引路','親自驅魚剪網'] },
  { name:'搭鯨魚便車・星光海山',pic:'arch',at:[-168,-177,-38],in:[-210,-38,24,0],sub:'星光海山 38 m',ship:{x:-168,z:-158},hull:0,reward:1450,after:16,ch:['親自換乘','全程親自領航'] },
  { name:'搭鯨魚便車・母子躍浪',pic:'giant',at:[-155,-388,-192],in:[-210,-192,24,0],sub:'鯨歌海溝 250 m',ship:{x:-155,z:-370},hull:0,reward:1650,after:17,ch:['親自救援','每次 12 秒內解圍'] },
]
export const DAILY = 99
export const iceSave = /^ice:(14|15|99):(\d{1,8}):([0-5]):(-?\d{1,6}):(-?\d{1,6}):(\d{1,9}):(\d{1,5}):(-?\d{1,5}):([01]):([01]):([01]):([01])(?::(\d{1,4}))?$/
/** 有編號的任務（每日下潛不算） */
export const isJob = (m: number) => m < MISSIONS.length

// ───────── 海底基地 ─────────
export type ModId = 'hab' | 'nursery' | 'obs' | 'lab' | 'bay' | 'mast' | 'hall'
export const MODS: Record<ModId, { zh: string; eff: string[]; cost: number[] }> = {
  hall: { zh: '展廳', eff: ['每日分數', '+10%', '+20%', '+30%'], cost: [240, 620, 1200] },
  hab: { zh: '主艙', eff: ['氧氣', '+8%', '+16%', '+24%'], cost: [200, 480, 900] },
  nursery: { zh: '珊瑚苗圃', eff: ['掃描', '+10%', '+20%', '+30%'], cost: [160, 400, 800] },
  obs: { zh: '觀測窗', eff: ['攝影', '+15%', '+30%', '+45%'], cost: [240, 520, 950] },
  lab: { zh: '標本館', eff: ['文物', '+25%', '+50%', '+75%'], cost: [220, 500, 900] },
  bay: { zh: '船塢', eff: ['電力', '+8%', '+16%', '+24%'], cost: [260, 560, 1000] },
  mast: { zh: '聲納塔', eff: ['聲納', '+20%', '+40%', '+60%'], cost: [180, 420, 820] },
}
// ───────── 文物（虛構的「福順號」） ─────────
export const RELICS: { id: string; zh: string; note: string }[] = [
  { id: 'plate', zh: '青花纏枝蓮盤', note: '盤心畫一朵蓮，藤蔓繞了一圈剛好接回起點。' },
  { id: 'vase', zh: '青花梅瓶', note: '口小肩寬，原本裝酒；瓶底黏著一小片牡蠣殼。' },
  { id: 'jar', zh: '褐釉四繫罐', note: '肩上四個耳用來綁繩。裡面還有半罐胡椒粒。' },
  { id: 'compass', zh: '航海羅盤', note: '木盤二十四方位，磁針早就鏽光，只剩中間的銅軸。' },
  { id: 'coins', zh: '一串銅錢', note: '麻繩爛了，銅錢鏽成一條，邊緣還看得到字。' },
  { id: 'gong', zh: '銅鑼', note: '霧裡敲給別的船聽。邊緣有一道舊裂痕，被人補過。' },
  { id: 'teapot', zh: '紫砂小壺', note: '壺蓋不見了。壺嘴裡住過一隻小章魚。' },
  { id: 'lamp', zh: '銅油燈', note: '燈芯碗裡的油漬變成一層硬殼。' },
  { id: 'chest', zh: '樟木藥箱', note: '九個小抽屜，還分得出當歸和甘草的味道。' },
]
export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t
export const smooth = (a: number, b: number, v: number) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t) }
export const damp = (a: number, b: number, k: number, dt: number) => lerp(a, b, 1 - Math.exp(-k * dt))
