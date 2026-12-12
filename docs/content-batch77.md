# 2026-12-12｜成交方向未知量與合併成交列

補兩篇教材的進階反例及有理由的自測解答。足跡圖沿用 120、180，加 100 單位已知成交但方向未判定的量。切棒練習沿用原六列合成資料，另設其中一列 101／8 含兩筆同價成交，量為 3 與 5。新圖另有手機版。

## 採用

- **Sierra Chart 成交明細**。實讀顯示筆數、報價列語意、歷史資料與回放差異。頁尾列最後修訂 2026-11-26，首次發布日未核實。未測試軟體或資料商。[官方文件](https://www.sierrachart.com/index.php?page=doc%2FTimeandSalesWindow.html)
- **John（SC Support）**。實讀 2021-11-15 的公開首帖及第 2、4 則答覆。採用合併時間和切棒邊界的排查說明。私有附件未取得，未將歷史個案當成現行問題。[公開支援串](https://www.sierrachart.com/SupportBoard.php?ThreadID=68724)
- **Binance Developer Docs**。從現行公開目錄選讀 aggTrade 的聚合規則及 m、q、nq 欄位。舊頁面導向通用入口，未使用其結果作為內容證據。發布與修訂日未核實。[官方英文文件](https://developers.binance.com/en/docs/catalog/core-trading-derivatives-trading-usd-s-m-futures/api/ws-streams/market#aggregate-trade-streams)
- **嘉實資訊／XQ**。實讀內外盤標記及 ReadTicks 輸出，前者核對方向未知，後者核對合併列的成交方式標記、最後量及合計量。發布與修訂日未核實。[內外盤欄位](https://xshelp.xq.com.tw/XSHelp/?HelpName=%E5%85%A7%E5%A4%96%E7%9B%A4&group=TPRICE) · [ReadTicks](https://xshelp.xq.com.tw/XSHelp/?HelpName=ReadTicks&group=PRICERELFUNC)

## 略過與範圍

- Reddit 的逐筆資料討論，實讀首帖及公開回覆。不同資料商的經驗及偏好欠缺同一批匯出記錄可核對，未據此推薦或排序。[公開討論](https://www.reddit.com/r/FuturesTrading/comments/1djo19z/accurate_tick_data_is_there_such_a_thing/)
- PTT 的試撮顏色討論，讀到原文和公開文字回覆。由於討論涉及試撮且原帖也記載互相矛盾的解讀，本次不外推到正式成交欄。[公開討論](https://www.ptt.cc/bbs/Stock/M.1555305509.A.981.html)
- Sierra Chart 的 Data Recording Modes 選段另核對，重點與本次選讀高度重疊，未增加獨立索引。
- 本輪查核日為 2026-12-12。僅整理選段，未轉載圖表或以社群投票與交易自述評估獲利。
