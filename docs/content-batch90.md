# 2026-12-13｜高週期最後一棒與 FVG 端點對齊

## 教材

- 高週期背景沿用 09:00–09:30、09:30:02 到齊及 09:30:03 算完的原案例。另設 09:30:06 才新增下一棒，把依時間與完整性更新的甲、另要求新增下一棒的乙分列。這些是兩個假設的資料處理方案，不視為各平台的內建交易方式。
- 三棒失衡區間（FVG）保留第一棒最高 101、第三棒 10:00–10:15 的原條件。另設已收的第三棒最低 102.5、第二棒最高 103，對比同時配對第一棒與第三棒和混入第二棒的差別。原先低到 100.8 不成立的例子保留。
- 兩篇均補圖、反例及自測理由。既有圖片、題目、深連結及筆記格式保留。

## 採用和實讀

- Sierra Chart 英文函式參考實讀 GetBarHasClosedStatus、IsLastBarClosedBasedOnElapsedTime 與概念頁的最後一棒段落。指定段落未見發布或修訂日；現在時鐘、圖表列索引及行情完整性各自核對。沒有安裝或試跑軟體。[函式原文](https://www.sierrachart.com/index.php?page=doc/ACSIL_Members_Functions.html#scGetBarHasClosedStatus) · [程式概念](https://www.sierrachart.com/index.php?page=doc/ACSILProgrammingConcepts.html)
- Sierra Chart 公開討論串實讀三則。User725043 於 2023-03-18 發問，User431178 於 2023-03-25 引用官方語意及參考圖索引。回覆是會員發言，沒有把提問者的回放自述當作本次實測。[公開討論](https://www.sierrachart.com/SupportBoard.php?ThreadID=82522)
- TradingView Pine Script v6 英文段落實讀 Lookahead 與 Avoiding repainting 的高週期部分，說明單純提前對齊和請求上一個已確認值的差異。查核到公開文字及範例說明，未執行腳本或觀看影片；未見指定段落個別日期。[英文手冊](https://www.tradingview.com/pine-script-docs/concepts/other-timeframes-and-data/)
- TradingView 繁中支援文實讀內建指標的「等待時間週期關閉」選項，適用有該設定的指標。同頁影片未看，正文未標發布或修訂日期。[繁中原文](https://tw.tradingview.com/support/solutions/43000591555/)

## 略過與界線

- 另讀 Reddit 外匯區的回補口徑討論及 Doctor_Paradox_001 回覆。發言著眼於觸影線、收盤與回補深度，與本批的高週期端點對齊不同，未採為資料依據或績效。本批採用的正文皆可取得，沒有把未看影片視為已讀。[公開討論](https://www.reddit.com/r/Forex/comments/1nnh77i/blew_my_account_chasing_an_fvg_need_help/)
- 本批查核日期均為 2026-12-13，未新增 Brooks 付費課引用。價格與時鐘均為教學資料。
