# 2026-12-14｜成交列、被動明細與委託簿更新

- 足跡篇補兩次撮合，主動量為 9、3 口，被動明細為 4、5、3 口。同一價位的 12 口成交可從兩側核對，不能計成 24 口。
- 深度篇沿用同組合成資料。可見賣量 20 口經 C 減 4、5，再減 3，成為 11 及 8 口。分開顯示成交欄與簿況更新；事件未結束的中間值保留待查。原雙向分類、CVD 及掛單識別碼例題沿用。

## 採用與實讀

- CME Group 英文 Wiki，實讀成交彙總的傳送順序、分封包、事件末尾與隱含委託的明細限制。站上只見 5 月 12 日，修訂年份未核對。查核日為 2026-12-14。[MDP 3.0 Trade Summary](https://cmegroupclientsite.atlassian.net/wiki/spaces/EPICSANDBOX/pages/457418925/MDP%2B3.0%2B-%2BTrade%2BSummary)
- Databento 兩份英文原始文件，實讀 T、F、C 類型與 F_LAST，另核對 CME 的成交及刪減委託分時發布、隱含流動性覆蓋限制。原頁未見確切發布或修訂日。查核日為 2026-12-14。未接取行情或驗證個別商品。[逐單狀態管理](https://databento.com/docs/examples/order-book/order-tracking) · [CME 資料慣例](https://databento.com/docs/examples/futures/futures-introduction?lang=python)
- 重讀 Sierra Chart 既有成交明細的合併與回放範圍，頁尾為 2026-11-26 修訂。舊來源索引及查核日期保留。另實讀 XQ 的 2025-08-18 繁中個股大單說明，其中按同一委託顯示合計；其台股現貨分類不能外推至微台。[Sierra Chart](https://www.sierrachart.com/index.php?page=doc%2FTimeandSalesWindow.html) · [XQ](https://www.xq.com.tw/lesson/beginner/blocktrades/)

## 略過與取得範圍

- 實讀 Reddit 使用者對兩家資料商列數的比較，以及帶 DatabentoHQ 標記的回應。採原始技術文件核對類型，未採用對其他供應商、單日比例或績效的說法。也實讀 Brooks 公開論壇的成交筆數圖討論，個人選用的筆數不當作官方交易參數。PTT 原帖未能取得，只有搜尋摘錄。查核均為 2026-12-14。[Reddit](https://www.reddit.com/r/algotrading/comments/1k9uimh/databento_vs_rithmic_different_ticks/) · [Brooks 公開論壇](https://www.brookstradingcourse.com/support-forum/general-trading-discussion/tick-chart/) · [PTT 原帖入口](https://www.ptt.cc/bbs/Option/M.1524907995.A.39F.html)
