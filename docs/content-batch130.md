# 第 130 批｜例子換成台積電真實股價（第五組五篇）

2026-12-23（台北時間）。生成器為 `scripts/build-content-batch130.cjs`，導讀為 `scripts/reading-guides-batch130.json`，圖由 `scripts/tsmc-figures-batch130.cjs` 畫出。資料檔沿用第 127 批的 28 根日線，另加 0050 三天收盤（同一份證交所資料），只用於相對強弱算例。沒有新增英文來源。

| 文章 | 內容 |
| --- | --- |
| [威科夫循環](https://yintsun66-tech.github.io/price-action-atlas/#read/wyckoff-cycle) | 11/13 至 11/27 的下跌與區間 1,970 至 2,230；11/30、12/01 撤回續跌，12/07 重評。相對強弱用台積電與 0050 |
| [Spring 與 UTAD](https://yintsun66-tech.github.io/price-action-atlas/#read/wyckoff-spring) | 12/16 跌破 1,970 後收回；11/20、11/23、12/16 三次測試同一低點，連同成交股數比較 |
| [同一段行情，四種解讀](https://yintsun66-tech.github.io/price-action-atlas/#read/school-same-chart) | 12/07 至 12/22 收盤價；12/15 成交筆數多 147%、成交股數只多 24% |
| [突破失敗卻沒有續跌](https://yintsun66-tech.github.io/price-action-atlas/#read/community-failed-followthrough) | 12/07 之後兩次收盤都沒有低於 2,100，12/11 才跌到 2,010，在窗口之外 |
| [三根棒的預期筆記](https://yintsun66-tech.github.io/price-action-atlas/#read/community-three-bar-notes) | 12/08 至 12/10：第三根到過 2,160，收在 2,110 |

重畫 8 張圖，總數仍是 125 張。文章 ID、標題與網址不變。

## 判斷與限制

- 0050 的成分股包含台積電，兩者並不獨立，文中寫明。
- UTAD 專指派發末段。12/21 突破後收回只示範記法，沒有派發證據，圖上寫明不能直接套用。
- 新增編輯用的核對程式 `scripts/audit-real-prices.cjs`：列出文章、導讀與圖上「日期＋開高低收」和資料檔不同的地方。列出的不一定是錯，可能是前一天、邊界或題目假設，要逐條看。

## 還沒換的

| 類別 | 文章 | 說明 |
| --- | --- | --- |
| 可以用日線換 | 努力與結果、威科夫圖式與未決、量度漲跌幅目標、支撐與壓力、流動性說法、看圖筆記四篇、交易日誌、交易計畫、型態實驗簿、看盤工作區 | 點數圖與量度目標要從真實收盤重畫，工作量較大 |
| 只能換價位 | Footprint 與 Delta、吸收假說、DOM 與熱力圖的其餘各節 | 逐筆與掛單沒有公開資料，數量仍要標為假設 |
| 不適用 | 微台契約與切棒、成交筆數圖、微台與 BTC 的適用情境 | 內容是期貨或加密貨幣的規格，不能改成台積電 |
| 不是股價 | 機率、勝率樣本數、研究登記等統計題 | 維持原例 |
