# 蜜蜂王國（bee-kingdom）

你是一隻東方蜂工蜂。飛出樹洞、在巨大的花上採蜜，回家用搖擺舞告訴同伴花在哪裡，帶牠們出發；搧風降溫、雨前趕回家、一起包住大黃蜂，春天帶上千隻蜂找新家。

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

所有貼圖由 Codex 影像生成，音樂由本機模型生成，沒有使用網路素材。
