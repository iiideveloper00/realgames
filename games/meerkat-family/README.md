# 狐獴家族

手機橫拿，點右下角的播放鍵接續遊戲。推左側搖桿走向光點，靠近後按右側大鈕。也可以只用一根手指，先點目標標記，抵達後再點一次。暫停頁可交換左右手、調整聲音與省電模式，或按問號重看手指示範。

## 五關怎麼玩

1. **曬肚子**　跟媽媽找四處氣味。空手也沒關係。學大家站直看鳥，追甲蟲、分食，再跟著爸爸的叫聲回洞。
2. **第一次站哨**　上土堆站直，左右拖曳找鷹和蛇。看清楚再叫。錯過時爸爸會接手，再給你一次機會。
3. **蠍子課**　挖出蠍子，等尾巴甩完、大鈕亮起再撲。拔針後送給幼崽。第二隻學著自己抓，第三隻只要幫牠壓住尾巴。
4. **保母**　叫小的集合，跟光路走。鳥聲停下時站直找鷹，叫大家躲好。找到落後的幼崽，叼回隊伍，最後一起衝進樹下的洞。
5. **眼鏡蛇**　叫全家排成弧線，跟著亮起的按鈕蹦。蛇探頭時側移或向後跳，牠繞路時移到標記擋住兩秒。一起搬到新土丘，站直看夕陽。

每關末尾可以挖三下打開一間房，也能跳過剖面。全破後首頁的五個圖示可以選關，播放鍵可開始新一輪，保留各關最高星數。

## 開發與驗證

使用 Node.js 24 和專案鎖檔的依賴。Windows PowerShell 若封鎖 npm.ps1，請用 npm.cmd。開發時使用 `npm run dev`。正式產物由 `npm run build` 執行 TypeScript 型別檢查、Vite 建置與模型索引壓縮，輸出至 `dist/`。網站可部署在子路徑。

下列測試都直接用 Node，無須瀏覽器或 GPU。先完成正式建置再跑場景與大小檢查。

| 指令 | 檢查內容 |
|---|---|
| `node tools/logic.mjs` | 進度、暫停、隔離、成長、戰鬥、叼幼崽和支撐腳 |
| `node tools/novice.mjs` | 五個 Worker 分關並行，共 225 組，接著跑一輪一般玩家 |
| `node tools/round.mjs` | 單獨從首頁連玩五關。以 30 Hz、搖桿 43% 行程、換步觀察 1.5 秒、一般動作反應 1.3 秒模擬。設 DETAIL=1 可印每步秒數 |
| `node tools/scene.mjs` | 用真模型、替代材質貼圖與 CPU 場景圖估算三角形和繪製批次。此數字不能推算手機 FPS |
| `node tools/size.mjs` | 列出開始前下載量的保守上限，超過 4 MB 失敗 |

關卡資料與行為在 `src/game/levels/`，玩家操作、教學與流程在 `game.ts`，成員與進度分別在 `family.ts` 和 `save.ts`。剖面由 `den.ts` 使用 `home.ts` 的站位與隧道，交給 `render/stage.ts` 設定開挖程度。

## 量測與存檔

正式版可用 `?uncap=1`。在主審的瀏覽器量測環境，`window.__game.stats()` 唯讀。舊的 `jump(level,step)` 和 `until(level,step,seconds)` 保留前兩關原始步驟編號。新場景使用 `scene(level,kind,seconds,round,digs)`，round 從 0 起算。例如 `scene(5,'highest',1,5)`、`scene(5,'den',2,0,3)`。截圖與量測序列在 `tools/shots.json`、`tools/phone.json`。

存檔鍵為 `meerkat-family.v1`。舊檔依過關星數、解鎖關卡還原房間，保留技能和設定。寫入前檢查時間戳與版本。使用跳關、快轉、全新測試或自動操作後，本頁只寫入 `meerkat-family.v1.test`，重載才回到正式存檔。

## 素材

沿用本專案 `public/models/` 的狐獴與幼崽、`public/tex/` 的毛皮、蛇鱗、土壤、樹皮和植被貼圖。動物骨架與毛皮來自 `src/animal/`，眼鏡蛇、蠍子、甲蟲和幼蟲由 `src/critter/` 的專案模型生成。老鷹的逐根羽毛與骨架抄自同系列 `falcon-sky/src/birds/`（自製程式），羽毛貼圖由 `node tools/make_eagle.mjs` 烘成 `public/tex/eagle.webp`。地形、洞穴與光影使用 `src/render/`。音效在 `public/audio/`，相關生成程式在 `tools/synth_audio.py`。

配樂用本機 ACE-Step 1.5 生成（`tools/gen_music.py`），`tools/pick_music.py score` 評分、`cut` 剪成循環。檔名為 `public/audio/home.mp3`、`watch.mp3`、`cobra.mp3`。放入後重新建置，Vite 會列入可用曲目。開始遊戲才載入，缺檔不發請求。`node tools/mix.mjs` 會在正式版裡量各場景播哪首、配樂與其他聲音各多大、有沒有爆音。切到背景、手動暫停或入口網站發出 portal-pause 時會停聲。

## 上架素材與檢查

- `tutorial/`：入口網站用的封面、步驟圖、影片與文字。改版後改 `tutorial/make_record.mjs` 再重錄，指令寫在檔頭；`cover.json` 拍封面。
- `node tools/embed.mjs`：用 https＋子路徑＋iframe 開正式版，檢查相對路徑、主頁鈕（嵌入時才出現）與入口網站的暫停訊息。
- `android/`：設定照 `ant-empire`，代號 `tw.ayan.meerkatfamily`；圖示由 `art/img/ref_head.png` 去底換成暖色。還沒打包過。
