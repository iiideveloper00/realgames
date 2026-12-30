# 蜜蜂王國的掃描素材

部署時只放 `public/scan/bee-kingdom.pak`，正式包由共用打包流程提供，大小上限為 10 MB。這個檔案受授權限制且已列入 .gitignore。請勿匯出或部署解開的模型及貼圖。

開始遊戲後先顯示內建場景。載入器在 Worker 解開資料，轉碼、分批上傳完成後才逐步顯示九件掃描素材。缺包、解碼失敗或尺寸不合時保留內建場景。原本的花位、樹洞、分蜂掛點及碰撞仍由遊戲決定。

`node tools/scan_check.mjs` 在記憶體內驗證封包及七條路線。它每 15 個模擬步取樣一次，計算戶外鏡頭 800 公分內各素材同時提交的最高件數。苔蘚地表是整片地形的材質，記為一件。視錐粗篩通過仍可能受遮擋。

`node tools/scene_budget.mjs --scans` 使用相同封包計算 high 場景預算，省略參數可測備援場景。程式以外的檢查包括兩個洞口的接縫、逆光輪廓、草葉是否遮住標記，以及不同裝置的壓縮貼圖支援。

## 舊版設計備查

以下為先前空白欄位及比例的紀錄，程式已停用散檔入口，這些欄位沒有部署用途。

<details>
<summary>舊清單</summary>

```json
{
  "priority": [
    "bark",
    "oak",
    "soil",
    "moss",
    "lichen",
    "grass",
    "stone",
    "leaf",
    "clover",
    "twig",
    "clod",
    "dandelion",
    "litter",
    "bud",
    "wilt",
    "newOak"
  ],
  "maps": {
    "bark": null,
    "bark_n": null,
    "soil": null,
    "soil_n": null,
    "moss": null,
    "moss_n": null,
    "lichen": null,
    "lichen_n": null,
    "grass": null,
    "grass_n": null,
    "stone": null,
    "stone_n": null,
    "leaf": null,
    "leaf_n": null,
    "litter": null,
    "litter_n": null
  },
  "models": {
    "oak": null,
    "stone": null,
    "leaf": null,
    "clover": null,
    "twig": null,
    "clod": null,
    "dandelion": null,
    "bud": null,
    "wilt": null,
    "newOak": null
  }
}
```

</details>

## 依畫面影響排序

每組貼圖都是上述兩張 1024²。純材質沿用遊戲幾何，三角形欄為 0。小物面數是單件上限。

|序|欄位|拍攝物與用途|實際大小（公尺）|三角形上限|共用貼圖|
|---|---|---|---|---:|---|
|1|maps.bark|裂開的老橡樹皮，巢入口特寫|0.34 × 0.48|0|bark|
|2|models.oak|起點老橡樹，洞朝 −Z，洞心 (0,1.20,−0.38)|高 5.45，底徑 0.92，洞寬 0.070、高 0.131|21000|bark|
|3|maps.soil|潮土、砂粒與泥縫|0.345 × 0.345|0|soil|
|4|maps.moss|地表短苔與樹根|0.43 × 0.43|0|moss|
|5|maps.lichen|黃綠色殼狀地衣|0.18 × 0.25|0|lichen|
|6|maps.grass|草葉縱脈與葉鞘|0.022 × 0.21|0|grass|
|7|models.stone、maps.stone|溪石及礦物紋路|長 0.022，高 0.011|80|stone|
|8|models.leaf、maps.leaf|帶破損的落葉，褐色葉脈也供綠葉取樣|長 0.056，寬 0.027|72|leaf|
|9|models.clover|三葉草連葉柄|冠徑 0.045，高 0.013|96|grass|
|10|models.twig|分岔小枯枝|長 0.075，粗 0.005|80|bark|
|11|models.clod|帶裂口的土塊|寬 0.020，高 0.010|48|soil|
|12|models.dandelion|蒲公英種球與莖|高 0.18，球徑 0.037|180|程序絨絲，無額外貼圖|
|13|maps.litter|乾燥花瓣的纖維|0.035 × 0.035|0|litter|
|14|models.bud|合攏的綠色花苞|高 0.29，寬 0.020|96|grass|
|15|models.wilt|下垂褐色殘花|高 0.30，寬 0.045|96|litter|
|16|models.newOak|分蜂新家，洞朝 +Z，洞心 (0,1.50,0.48)|高 5.45，底徑 1.04，洞寬 0.070、高 0.131|19000|bark|

重新編碼內建素材可執行 `node tools/make_ktx2.mjs`。它讀取 `assets_src/tex/`，需要 Python 的 Pillow、NumPy、SciPy 和專案既有的 ktx2-encoder。執行 `node tools/check_ktx2.mjs` 可離線核對所有內建貼圖的兩種手機轉碼。
