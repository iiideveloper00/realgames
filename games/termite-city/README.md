# 白蟻之城
一口泥一口泥，把地下小室蓋成會呼吸的高塔。設計與技術見 `DESIGN.md`。
- 開發：`npm run dev`（埠 5312）　正式版：`npm run build` → `dist/`（約 14 MB，開始前只下載約 1.4 MB）
- 測試（不需瀏覽器）：`node tools/novice.mjs`（六關＋每日四種，各七種玩家）、`node tools/field_test.mjs`、`node tools/scene_test.mjs`
- 入口網站：`node tools/portal_test.mjs`（https 子路徑、主頁鈕、暫停）
- 流暢度：`python -X utf8 ../_shared/review/tools/phone.py termite-city`
- 截圖：`bash tools/shot.sh <標籤> '<步驟 json>'` 再 `python tools/sheet.py <標籤> 2 900`；`window.__game` 有 `level(n,step)`、`scene('chimney'|'elephant'|'sunrise'|'tongue'|'eye'|'plug'|'flight')`、`daily('2027-01-05')`、`home(cm,rooms)`，用過就不寫正式存檔
- 教學圖與影片：`npm run build` 後 `bash tutorial/record.sh`，再 `python tutorial/collect.py`
- 配樂：`tools/gen_music.py` 產生 → `tools/pick_music.py score [--cpu]` → `cut`
- Android：`android/` 已設定好（tw.ayan.termitecity，橫向、全螢幕、60 Hz）；打包見 `tools/build_apk.sh`
