# 2026-12-13｜同一時間戳的棒內順序與成交回報

- 「同一根棒碰到停利又碰到停損」沿用開 100、高 106、低 94、收 102。此版本的合成記錄在 10:03:00 先列 106，再列 94。附逐步折線和事件表，問題在第二筆、第三筆出現。
- 「看盤中影片時，先檢查你究竟看見了什麼」用相同 OHLC 及時間戳，交換兩筆的列序。第三筆以前的價格事件只用來判定資料中的越線順序，另到第四步才附獨立模擬回報。目的在分開記錄事件時間、取得時點與成交欄。
- 圖表只繪已揭露的指定價位。橫軸是列序，沒有用等距暗示相同時間間隔。若沒有可檢查的列序，保持順序未明。沒有重建真實行情或實際執行交易。

## 採用與實讀

- Databento 官方 Trades 欄位與共用時間定義。實讀事件時間、資料商接收時間及交易場所指定的序號，亦核對來源時鐘的限制。頁面未標確切日期。未接取資料，未驗證跨通道排序或依據特定市場的重置條件。[Trades](https://databento.com/docs/schemas/trades) · [時間欄位](https://databento.com/docs/conventions/common-fields-enums-types)
- TradingView 官方 Pine Script 策略說明。實讀預設成交推定與使用較細歷史資料的段落。確切發布日未核對，未在平台執行程式。[策略文件](https://www.tradingview.com/pine-script-docs/concepts/strategies/)
- Sierra Chart 既有資料重讀。逐筆窗文件頁尾標 2026-11-26 最近修訂。實讀歷史資料非一筆成交一筆記錄時的顯示方式。同時複核函式序號由軟體實例產生，回放可重設。兩份舊索引和過往查核紀錄保留。[逐筆窗](https://www.sierrachart.com/index.php?page=doc%2FTimeandSalesWindow.html) · [ACSIL 函式](https://www.sierrachart.com/index.php?page=doc%2FACSIL_Members_Functions.html)

## 略過與取得範圍

- Reddit 的同棒停利停損原帖實讀到討論中的先後疑問，缺獨立可核對的測試。PTT 的搜尋摘錄提到一分 K 與下根開盤，原帖正文未能取得，未據此撰寫摘要。未採用任何社群勝率或回測自述。台北查核日均為 2026-12-13。[Reddit](https://www.reddit.com/r/algotrading/comments/mcg6sn/take_profit_and_stoploss_in_backtest_how_to_know/) · [PTT](https://www.ptt.cc/bbs/Option/M.1472229595.A.F3A.html)
