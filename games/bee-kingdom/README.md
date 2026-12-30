# 蜜蜂王國（bee-kingdom）

你是一隻東方蜂工蜂。飛出樹洞、在巨大的花上採蜜，回家用搖擺舞告訴同伴花在哪裡，帶牠們出發；搧風降溫、雨前趕回家、一起包住大黃蜂，春天帶上千隻蜂找新家。

0.1.1（Android 1.2，第 3 版）改善天空、遠林、樹洞木紋、熱球與分蜂飛行，並分批載入開場掃描素材。

## 怎麼玩
- 左手一根搖桿：推哪裡就往哪裡飛。靠近花會自己落下來，採滿會自己起飛。
- 右手一顆大按鈕：只在需要時出現，圖示就是要做的事（跳舞、搧翅、抖動、集合）。
- 看不懂就停三秒，畫面會用手指示範。
- 六關：第一朵花 → 會跳舞的地圖 → 好熱好熱 → 雨要來了 → 大黃蜂 → 春天分蜂。另有每日一題，以及可以隨時回去看的家。

## 開發
```powershell
npm install
npm run dev        # http://localhost:5311
npm run build      # 產生 dist/
node tools/test.mjs     # 規則測試
node tools/novice.mjs   # 傻瓜玩家測試
node tools/tour.mjs rain --every=8 --n=12   # 自動玩一關並截圖到 .phone/tour/rain
node tools/idle.mjs     # 點「玩」後 60 秒不操作，加小螢幕截圖
```
效能：`python -X utf8 ../_shared/review/tools/phone.py bee-kingdom`（場景在 `tools/phone_scene.json`）。

## 結構
- `src/game/`：純規則，不碰畫面，可用 node 直接跑。六關各一檔在 `levels/`。
- `src/bees/`、`src/hive/`：蜜蜂、大黃蜂、蜂群、巢脾。
- `src/world/`、`src/render/`：草原、天氣、光、後製。
- `src/ui/`、`src/audio.ts`：圖示介面與聲音。
- `DESIGN.md`：設計。`art/`（不進版控）：原始素材，來源記在 `art/ledger.json`。

貼圖使用既有影像與程序產生的細節，原稿在 `assets_src/tex/`。建置直接沿用 `public/tex/` 的 KTX2。離線重製與掃描素材替換方式見 [SCAN.md](SCAN.md)。

## 離線畫面檢查

以下檢查都不開瀏覽器，也不建立 WebGL 環境。

```powershell
node tools/check_shaders.mjs  # npm run build 也會跑
node src/world/check.mjs
node --experimental-transform-types src/bees/check.mjs
node tools/check_ktx2.mjs
node tools/scene_budget.mjs
node tools/scan_check.mjs
node tools/scene_budget.mjs --scans
node tools/size.mjs
```

著色器檢查直接使用 Three.js 組裝的原始碼與本機 Babylon.js 的 glslang WASM，不啟動瀏覽器或 GPU。會依序找本專案、相鄰的 mars-base、heli-rescue、dig-builder 下的 `node_modules/@babylonjs/core/assets/glslang`，也可用 `GLSLANG_DIR` 指向含 glslang.js 和 glslang.wasm 的目錄。缺工具時建置會失敗。檢查為 SPIR-V 調整介面宣告，手機的 WebGL 編譯與連結仍需實測。

場景預算腳本以 high 跑九個情境，各取 600 次模擬更新，計算網格與屬性變動量。第一次建立緩衝、uniform、驅動程式和實際 GPU 時間需另外量測。容量腳本對 dist 內所有程式碼與首頁圖片採未壓縮上界。按下開始後才抓取掃描包、Basis、反光圖及場景貼圖。掃描包不進版控，部署前依 SCAN.md 準備。反光圖可用 `node tools/bake_env.mjs` 在 CPU 重製。
