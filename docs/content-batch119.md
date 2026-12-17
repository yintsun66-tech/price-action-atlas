# 第 119 批｜主線第一篇的圖文對應與事後標記的訊號棒

來源實讀與盤點日期為 2026-12-16，編修與發布日期為 2026-12-17（台北時間）。本批依 2026-11-10 易讀性審查的順序，先修首頁數量與日期用語，再校讀主線第一篇和交易日誌一篇的圖文對應，最後補上相應來源。生成器為 `scripts/build-content-batch119.cjs`，實讀紀錄為 `scripts/zh-core-source-reviews-92.json`，導讀圖與進階分層為 `scripts/reading-guides-batch119.json`。

## 校讀的兩篇

| 文章 | 修改 |
| --- | --- |
| [先讀背景，再讀訊號：建立你的盤面地圖](https://yintsun66-tech.github.io/price-action-atlas/#read/brooks-context-first) | 原概念圖沒有數字，與開頭三欄表的上緣 110、最高 112、收 109 對不上。重畫 `brooks-context-first-map.svg`：同一根棒、10:20 收 111 的追加版本，以及第 1 版原文保留，並移到三欄表旁。新增進階一節「事後標出的訊號棒，當時看得出來嗎？」，比較公開討論區的會員問答與 Al 2014 年的公開文章，附反例。自測由 1 題增為 5 題，前三題是基礎（10:06 尚未收線時能寫的事實、可核對的改判條件、10:20 收 108 的反例），最後一題是來源判讀。來源說明改為「五節基礎正文、兩節進階延伸」，並列出 12A、18B、08A 三個單元。 |
| [一張圖要留兩次：盤中預期與盤後結果分開寫](https://yintsun66-tech.github.io/price-action-atlas/#read/practice-journal-before-after) | 原概念圖是通用流程。重畫 `practice-journal-before-after-map.svg`，與開頭表格共用識別碼 DEMO:X:10:05:LONG:v1 和 100／100.8／99.7，分出 10:05 原稿、10:15 追加、盤後結果欄與週末檢討。新增三題自測：重新整理後不重複計數、未成交時交易損益填「不適用」、結果與流程分開評。自測由 1 題增為 4 題。 |

兩篇的文章 ID、原有章節、表格、練習、來源與筆記格式都保留。新寫的段落、自測與來源摘要都避開中文呈現層會換字的英文詞（例如單獨的「ID」會被換成「識別碼」並另附英文原版，等於同段重複），並加測試確認經中文呈現層後內容不變。

## 閱讀器與首頁

- 62 篇中有 59 篇的導讀開頭已放整理圖，同一張圖又在後面章節整張出現；交易日誌一篇的兩處相距約 2,300 像素。現在章節中改放一行說明與「回到上方看圖」連結，點選後捲到開頭的圖，網址不變；「整理圖」分頁仍列出全部圖。有逐步練習的文章，開頭圖收在摺疊區，章節圖照常顯示。
- 首頁「123 張原創向量圖」改為「原創整理圖」，因為其中 4 張是 PNG。「12 篇 10.28 新增導讀」補上年份為「2026-10-28」。
- 英文來源索引封存紀錄的粗體開頭，原本重複摘要裡已有的短日期（如「11.14 」），改為刪去重複日期；沒有完整日期的「11.14 主線例題補齊」改為「2026-11-14 主線例題補齊」。修改同時寫入範本，重建時不回退。
- 第 93 批的 10:20／10:30:03 兩週期圖原本以「最後一節」定位。本批在其後新增一節，所以改成依章節標題定位，重建兩次結果相同。

## 採用來源

| 來源 | 實讀範圍與用途 |
| --- | --- |
| [Al Brooks｜Weak signals need strong breakouts（弱訊號需要強突破）](https://www.brookstradingcourse.com/trading-strategies/trading-range-weak-signal-bar-needs-breakout/)，2014-04-14 | 新增英文來源，正文摘要。實讀全文三段；附圖只見替代文字。採用「弱訊號棒出現時，多方應等向上突破轉強後再買」的觀點，短句附繁中譯文。文中約 40% 的反轉成功率是作者估計，照此標示，不當統計結果。頁面未列修訂日。 |
| [Brooks 公開討論區｜Video 8A – Slide 10 Signal Bars（訊號棒是事後才標的嗎？）](https://www.brookstradingcourse.com/support-forum/08-candles-setups-and-signal-bars/video-8a-slide-10-signal-bars/)，首帖 2025-06-30 | 新增英文社群來源，實讀全部 9 則公開貼文，並新增一張選讀卡。發問者 David，回覆者 Hunter、Daniel、Steven，版上身分皆為 Member，未見 Al 或管理員回覆，所以內容標為會員討論，不歸給 Al 或課程團隊。發問附圖與付費投影片都沒有看到，不重建那張圖。 |

課程對照：[08A｜K 棒、交易設定與訊號棒](https://www.brookstradingcourse.com/price-action-fundamentals/video-08a-candles-setups-signal-bars/)。已核對公開頁標題「Video 08A: Candles, Setups, and Signal Bars」，以及主課程與外匯課程會員才能觀看的說明。標為「相關主題補讀」：本篇不是該單元的翻譯，也沒有觀看付費影片或投影片。

## 略過與取得失敗

- [TradingView｜Trading Craft 101 · Lesson 05 — The Journal](https://www.tradingview.com/chart/CL1!/BR5RI1Jj-Trading-Craft-101-Lesson-05-The-Journal/)（ConfluenceEdge_）已讀。略過的原因有三：內容與交易日誌既有各節重疊；文中附推廣連結；「情緒欄能預測績效」的說法沒有提出依據。頁面日期只寫「Sep 16」，沒有年份，不推定年份。
- [TradingView｜Your ICT Trade Journal: 5 Fields to Log After Every Trade](https://www.tradingview.com/chart/EURUSD/U4K3m213-Your-ICT-Trade-Journal-5-Fields-to-Log-After-Every-Trade/) 取得失敗：回傳 404，未讀到內容，不據搜尋片段摘要。
- PTT 以訊號棒、交易日誌為主題的搜尋，結果多為鏡像站轉貼或主題不明的貼文，本批沒有開啟，也不據搜尋片段摘要；這不代表 PTT 沒有相關新文。
- Reddit 本批的搜尋工具無法存取，未讀到內容，不代表沒有新文。
- 其餘只在搜尋結果出現、沒有開啟的 TradingView 文章不列為略過，留待日後實讀評估。

## 數量

英文來源由 2,506 筆增為 2,508 筆，正文摘要由 80 筆增為 82 筆，待讀 2,206 筆，無法取得 4 筆。整理圖維持 123 張（重畫 2 張）；社群選讀由 56 篇增為 57 篇。62 篇教材與 18 篇主線入口不變。兩篇新增自測共 7 題。
