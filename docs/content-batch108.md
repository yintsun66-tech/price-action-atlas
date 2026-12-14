# 2026-12-14｜同價限價單與撤單順位

本批校讀「訊號不等於成交」及「DOM 與熱力圖」。既有 101 限價驗價題保留。新增一組獨立合成圖、兩個反例與有理由的自測。假設同價按時間優先，掛量依序 12、10、6；撤的位置不同時，自己的 3 口委託分別成交 2 口或 0 口。其他交易場所或不同撮合機制須另行核對。

## 採用與實讀

- 臺灣期貨交易所公開「撮合原則介紹」及既有交易面問答。實讀盤中逐筆撮合、當盤有效的委託、限價未成交及如何查詢回報。官網未核對確切發表日，查核 2026-12-14。保留既有問答的歷史查核紀錄。[撮合原則](https://www.taifex.com.tw/cht/4/oamPrinciple) · [交易面問答](https://www.taifex.com.tw/cht/9/tradersQATrading)
- CME Group Client Systems Wiki 的演算法表、FIFO、例題和 Pro-Rata 段。初版與修訂日未核對，查核 2026-12-14。用於區分規則，未查任一合約現行分配，也未重刊其例題。[Supported Matching Algorithms](https://cmegroupclientsite.atlassian.net/wiki/spaces/EPICSANDBOX/pages/457218479/Supported%2BMatching%2BAlgorithms)
- Sierra Chart Engineering 公開支援帖，2017-12-01 發表，首帖標示 2018-01-22 編輯。實讀第 1、3 則工程內容，核對 EP 為委託線上的估計位置。另重讀已收錄的模擬文件及條件，未在平台測試。感謝數僅為社群反應。[支援帖](https://www.sierrachart.com/SupportBoard.php?ThreadID=31173) · [模擬文件](https://www.sierrachart.com/index.php?page=doc/TradeSimulation.php)
- TradingView 實讀 FOREX.com 整合的完整短答。發布與修訂日未核對，查核 2026-12-14。僅用來區分圖表中間價與執行端報價；未用來推論期貨撮合規則。三筆英文紀錄均保留連結並提供繁中選讀。[TradingView 支援](https://www.tradingview.com/support/solutions/43000612409-why-was-my-order-executed-not-executed-although-the-price-on-the-chart-reached-or-didn-t-reach-the-order-level/)

## 略過與取得範圍

- Reddit 實讀 2023-02-27 的提問和數則回覆，留為排隊常見疑問，未把個人經驗當作規則或績效。PTT 實讀 2017-09-09 的日經期貨個案與留言，說法涉及不同圖與交易所，未核驗其委託回報。Brooks 公開問答候選取得搜尋中的逐字稿摘錄，正文入口開啟失敗；主題偏向進場與主觀機率，未用作本批撮合或課程依據。[Reddit](https://www.reddit.com/r/FuturesTrading/comments/11datgw/is_an_limit_entry_like_that_a_fill_for_you/) · [PTT](https://www.ptt.cc/bbs/Foreign_Inv/M.1504971964.A.5ED.html) · [Brooks 候選入口](https://www.brookstradingcourse.com/ask-al/structuring-limit-stop-order-trades/)
- 合併兩篇 FVG 教材原有的重複交叉連結，保留相同文章 ID 與入口。
