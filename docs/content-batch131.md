# 第 131 批｜例子換成台積電真實股價（第六組八篇），更正 12/22 成交量

2026-12-23（台北時間）。使用者恢復每日排程與長期目標後的第一輪。生成器為 `scripts/build-content-batch131.cjs`，導讀為 `scripts/reading-guides-batch131.json`，圖由 `scripts/tsmc-figures-batch131.cjs` 畫出，實讀紀錄為 `scripts/zh-core-source-reviews-99.json`。

## 更正

12/22 的成交股數原本寫 23,081,444，取自當天下午的開放資料檔。隔天清晨更新後的檔案是 23,705,444 股、51,144,747,147 元、82,779 筆，開高低收不變。資料檔、[突破後的兩根棒](https://yintsun66-tech.github.io/price-action-atlas/#read/bp2-breakout-followthrough) 的正文與圖已改為約 2,371 萬股、前一天的 82.2%。當天下午的檔案可能還沒計入全部成交，之後一律用隔天清晨更新的版本。

## 改了哪些文章

| 文章 | 內容 |
| --- | --- |
| [看圖筆記](https://yintsun66-tech.github.io/price-action-atlas/#read/louie-chart-notes) | 12/21 收 2,195、12/22 收 2,145，上緣 2,165 |
| [等待與取消](https://yintsun66-tech.github.io/price-action-atlas/#read/louie-wait-cancel) | 候選 A、B 用 11/30 的突破；委託效期改用台股的張數與當日有效，補上證交所交易制度頁 |
| [遮住右側複盤](https://yintsun66-tech.github.io/price-action-atlas/#read/louie-replay-audit) | 11/17 同一天越過 2,265 與 2,160；先後順序仍是假設 |
| [外觀相似的 K 棒](https://yintsun66-tech.github.io/price-action-atlas/#read/louie-context-pairs) | 12/16 與 12/21：實體 40 與 35 元，距上緣 330 與 155 元 |
| [交易日誌](https://yintsun66-tech.github.io/price-action-atlas/#read/practice-journal-before-after) | 識別碼與價格換成 12/21、12/22；資料取得時間用檔案標示的更新時間 |
| [交易計畫](https://yintsun66-tech.github.io/price-action-atlas/#read/practice-plan-not-stop-only) | 開頭例題換成 11/30 與 12/10 |
| [努力與結果](https://yintsun66-tech.github.io/price-action-atlas/#read/wyckoff-effort) | 全部量價比較改用真實成交股數；同進度比較改成一週的前兩天與整週 |
| [四種讀圖方式](https://yintsun66-tech.github.io/price-action-atlas/#read/school4-comparison) | 共用的一根棒換成 12/16；棒幅與真實波幅用 12/17 |

重畫 12 張圖，總數仍是 125 張。另改寫 5 句，避免中文介面把同一個詞顯示兩次（市場結構、趨勢、延續與反轉、外觀相似的 K 棒、四種讀圖方式）。

## 採用來源

| 來源 | 實讀範圍與用途 |
| --- | --- |
| [Brad Wolff｜2024-11-20 日報](https://www.brookstradingcourse.com/analysis/emini-outside-up-bad-context-for-bulls/) | 日線與五分鐘兩節。棒不錯、背景不利，用於外觀相似的 K 棒 |
| [Brad Wolff｜2024-08-08 日報](https://www.brookstradingcourse.com/analysis/emini-low-1-but-bad-context/) | 日線與五分鐘兩節。賣出訊號棒收在最低，但位在支撐，用於同一篇 |
| [Brad Wolff｜2025-04-03 日報](https://www.brookstradingcourse.com/analysis/emini-large-gap-down-on-open/) | 日線與五分鐘兩節。開盤大跳空之後，用於強勢訊號棒之後跳空 |

三篇都由網頁擷取工具讀取文字，圖片、影片與留言未看。文中的機率說法沒有附樣本，不當作台積電的機率。

## 資料檔可以繼續延伸

新增 `scripts/append-tsmc-daily.cjs`，只讀證交所 OpenAPI 的最新一天，檢查價格與漲跌價差是否和前一天相接後才加入。已發布文章與測試固定用到 12-22 為止的資料，加入新日線不會改變它們。

## 還沒換的

| 類別 | 文章 | 說明 |
| --- | --- | --- |
| 可以用日線換 | 量度漲跌幅目標、威科夫圖式與未決、支撐與壓力、流動性說法、型態實驗簿、看盤工作區 | 前兩篇的點數圖要從真實收盤重畫 |
| 只能換價位 | Footprint 與 Delta、吸收假說、DOM 與熱力圖的其餘各節 | 逐筆與掛單沒有公開資料，數量仍要標為假設 |
| 不適用 | 微台契約與切棒、成交筆數圖、微台與 BTC 的適用情境 | 內容是期貨或加密貨幣的規格 |
| 不是股價 | 機率、勝率樣本數、研究登記等統計題 | 維持原例 |

## 數量

英文來源 2,522 筆不變，選段摘要由 197 筆增為 200 筆，正文摘要 94 筆，待讀由 2,204 筆減為 2,201 筆。整理圖 125 張、社群選讀 65 篇、62 篇教材與 18 篇主線入口都不變。
