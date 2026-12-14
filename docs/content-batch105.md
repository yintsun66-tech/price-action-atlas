# 2026-12-14｜回報晚於切分點，還能用來訓練嗎？

- 研究登記篇加入合成的 10:00 測試起點。甲在 09:40 取得結果。乙在 09:50 結束、10:05 才取得結果。丙在 10:10 才結束並取得。用圖表跟正文對照後，10:00 僅可用甲。
- 型態實驗簿補上開發期的下一個起點 10:06。甲乙可以用於該起點，丙仍待結果。保留每個起點的可用快照，前處理參數逐折從合格訓練資料估計。

## 採用與實讀

- Hyndman 與 Athanasopoulos 第三版 5.10 節。實讀樣本外測試的滾動起點、只用較早的觀測與多步預測誤差。查核日 2026-12-14。本節網頁修訂確日未核對。[OTexts 原文](https://otexts.com/fpp3/toolbox.html#time-series-cross-validation)
- scikit-learn 兩份英文公開文件。實讀 TimeSeriesSplit 的 gap 列數和等間隔限制，以及資料洩漏章節中前處理、特徵選擇與訓練資料分開。頁面修訂確日未核對，查核日 2026-12-14。未在四個合成候選上執行程式，沒有計算策略績效。[TimeSeriesSplit](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.TimeSeriesSplit.html) · [資料洩漏](https://scikit-learn.org/stable/common_pitfalls.html#data-leakage)

## 略過與取得失敗

- 核對型態實驗簿既有 TradingView 來源。繁中網址本輪顯示英文正文，談的是策略取得未來資料。維持既有來源紀錄，新算例的延遲條件以本站自編資料另列。[TradingView 文件](https://tw.tradingview.com/support/solutions/43000614705/)
- 可讀的 Reddit 原帖自述最佳化與向前測試表現不同，無可重現資料，未採為驗證證據。Brooks 公開論壇讀到原帖是在問用港股日線怎麼起步，未建議用作無洩漏切分的依據。Sierra Chart 讀到回測成交記錄與箭頭的差別，屬平台執行範圍。PTT 原帖只取得搜尋摘要，正文開啟失敗。以上查核日為 2026-12-14。[Reddit](https://www.reddit.com/r/algotrading/comments/1gd9yuj/ml_evaluation_process/) · [Brooks 公開論壇](https://www.brookstradingcourse.com/support-forum/general-trading-discussion/backtesting-basics/) · [Sierra Chart](https://www.sierrachart.com/index.php?l=doc%2FBacktesting.php) · [PTT 原帖入口](https://www.ptt.cc/bbs/Stock/M.1613288438.A.178.html)
