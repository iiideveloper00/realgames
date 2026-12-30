# 白蟻之城
一口泥一口泥，把地下小室蓋成會呼吸的高塔。設計與技術見 `DESIGN.md`。
- 開發：`npm run dev`（埠 5312）　正式版：`npm run build` → `dist/`（約 41 MB，按「玩」前含掃描塔預覽約 3.60 MB）
- 0.1.1（Android 1.2，versionCode 3）更新巢土、草原、大飛行與動物外觀，首頁會分段讀取掃描塔，伺服器不支援 Range 時先顯示原有剖面。
- 測試（不需瀏覽器）：`node tools/novice.mjs`（六關＋每日四種，各七種玩家）、`node tools/field_test.mjs`、`node tools/scene_test.mjs`。另跑 `node tools/scan_test.mjs` 核對實包和近景件數，`node tools/scene_test.mjs --scans` 測掃描版各關。建置後執行 `node tools/startup.mjs` 核對初始下載量、正式版入口及貼圖規格。
- 掃描素材替換與內建貼圖的重製方式見 [SCAN.md](SCAN.md)。`window.__game.stats()` 回報場景尺寸、畫布大小、畫質與缺圖。一般模式的 `gpuMs` 需瀏覽器提供 GPU 計時擴充，`?uncap=1` 保持高畫質，把 GPU 計時留給外部工具。
- 入口網站：`node tools/portal_test.mjs`（https 子路徑、主頁鈕、暫停）
- 流暢度：`python -X utf8 ../_shared/review/tools/phone.py termite-city`
- 截圖：`bash tools/shot.sh <標籤> '<步驟 json>'` 再 `python tools/sheet.py <標籤> 2 900`；`window.__game` 有 `level(n,step)`、`scene('chimney'|'elephant'|'sunrise'|'tongue'|'eye'|'plug'|'flight')`、`daily('2027-01-05')`、`home(cm,rooms)`，用過就不寫正式存檔
- 教學圖與影片：`npm run build` 後 `bash tutorial/record.sh`，再 `python tutorial/collect.py`
- 配樂：`tools/gen_music.py` 產生 → `tools/pick_music.py score [--cpu]` → `cut`
- Android：`android/` 已設定好（tw.ayan.termitecity，橫向、全螢幕、60 Hz）；打包見 `tools/build_apk.sh`
