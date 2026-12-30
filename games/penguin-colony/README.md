# 企鵝大遊行

皇帝企鵝爸爸的一年：走很遠的路、接住蛋、跟幾百隻同伴擠在一起撐過極夜、等到孩子破殼、下海捉魚，最後陪孩子第一次跳進海裡。
Three.js＋Vite＋TypeScript，手機橫拿。設計見 [DESIGN.md](DESIGN.md)。

## 玩法

左手搖桿（或直接點地上）走路；右手只有一顆大鈕，圖示會跟著當下能做的事換：滑、跳、接、靠緊、輕碰、餵、叫、衝刺、閃、跳海。

| 關 | 做什麼 | 新學的 |
|---|---|---|
| 1 長長的隊伍 | 跟上隊伍、趴下滑過大下坡、跳過冰縫、找到牠 | 走、滑、跳 |
| 2 接住蛋 | 看準時機把蛋接到腳背上，走回去的路上遇到風就縮低護蛋 | 接、靠緊、叫 |
| 3 最長的夜 | 把凍僵的同伴換進中間，輪到自己站外圈擋風，再回去取暖（三輪） | 整團一起靠緊 |
| 4 第一口 | 蛋裂、餵第一口、聽聲音在幾百隻裡找到媽媽 | 輕碰、餵、聽聲辨位 |
| 5 火箭 | 追三群魚、閃開豹斑海豹三次、從冰洞衝出來 | 游、衝刺、閃 |
| 6 大海 | 帶著長大的孩子們滑到冰緣，看牠們第一次跳海 | 跳海 |

過完第六關就多一年、多一個自己的孩子，之後會真的走在隊伍裡。首頁的雪花是每天一題。

## 開發

```
npm install
npm run dev        # http://localhost:5314
npm run build      # 產出 dist/
node tools/check.mjs          # 建置＋單元測試＋傻瓜測試（同時跑，約 20 秒）
node tools/pace.mjs           # 純 Node，14 組螢幕刷新率與抖動模擬
node tools/scan-test.mjs      # 建置後跑，純 CPU 讀正式包，列六關八公尺內的掃描件數並驗滑行預熱
node tools/render-test.mjs    # 建置後跑，純 CPU 驗證 KTX2、品質與模型預算
node tools/shots.mjs [關鍵字] # 每一關、每一段演出截圖，總表在 artifacts/shots/all.jpg
node tools/idle60.mjs           # 清空存檔、完全不碰 60 秒的五張圖
node tools/strip.mjs 1 1 0 9 .1 # 連續動作底片
node tools/lab.mjs <場景>     # 不跑遊戲邏輯，只看模型與天光
```

- `src/contract.ts`：邏輯和畫面之間唯一的介面。`src/field.ts`：地形，兩邊共用。
- `src/sim/`：純邏輯，每秒 60 格、可重現。`camera.ts` 每個重要時刻有自己的鏡位。
- `src/render/`：企鵝與海洋生物使用自製模型，冰雪地景使用掃描素材，企鵝用實例化、動作在顯示晶片算。
- 量測入口 `window.__game`：`play(關)`、`goto(關, 步, 輪)`、`big(關)`、`run(秒)`、`manual(true)`、`stats()`。用過就不會寫進正式存檔。
- 存檔鍵 `penguin-colony.save.v1`。網址加 `?uncap=1` 解除 60 格上限。

第 120 輪的材質生成指令是 `python tools/surfaces.py`，需要 NumPy、SciPy 和相鄰 ant-empire 已安裝的 ktx2-encoder。正式遊戲只讀 `public/tex/*.ktx2`，首頁讀 `preview/`。舊的 make_tex.py 只供舊版使用。掃描素材接口見 [SCAN.md](SCAN.md)。

`window.__game.stats()` 的 `width/height` 是立體場景尺寸，`canvasWidth/canvasHeight` 是輸出尺寸。一般模式在支援計時器的裝置回報抽樣 `gpuMs`。無計時器或使用 `?uncap=1` 時為 null，請以外部量測為準。`dynamicBytes` 是主動更新的實例資料估計量，不含驅動程式額外傳輸。

冰雪掃描的授權成品是 `public/scan/penguin-colony.pak`，不入 Git。`node tools/polar.mjs` 依七個天光重算反射圖。自製材質和音效由 `tools/` 的程式產生。配樂四首（首頁、暴風雪、大海、夏天）由本機音樂模型生成（`tools/gen_music.py` → `tools/pick_music.py score` → `cut`）；極光那首新版分數比舊的低，保留 `tools/make_music.py` 用 NumPy 算的版本。

## 上架素材與手機版

- `tutorial/`：入口網站用的封面、六張教學圖、說明、影片。改版後 `node tutorial/make_record.mjs` → 照檔頭指令錄影 → `python tutorial/collect.py`。
- `node tools/subpath.mjs`：放在子資料夾、被入口網站包起來能不能玩，主頁鈕有沒有通知入口。
- 第 123 輪網頁版 0.1.1（Android `tw.ayan.penguincolony` 1.2，versionCode 3，尚未打包）調整了極光護蛋、雪痕與冰崖、暴風雪、群體跳海和水下藻斑。圖示由 `W=640 H=640 node tools/lab.mjs icon icon2` 與 `python tools/make_icons.py` 產生。
