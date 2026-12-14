# 第 116 批｜相對量先對齊時間窗口

2026-12-15，Asia/Taipei。兩篇教材保留既有章節、原始來源日期與閱讀 ID，另外補上共用算例、原創圖及附理由的自測。 另修正五張既有圖解的段落位置，使價格棒幅、紐約跳時及換月等圖依各自例題顯示。

- [威科夫努力與結果](https://yintsun66-tech.github.io/price-action-atlas/#read/wyckoff-effort) 以同一根十分鐘棒，算出前半 60 ÷ 40＝1.50 倍、後半 30 ÷ 60＝0.50 倍、全棒 90 ÷ 100＝0.90 倍。前後段各自與同長度、同截止位置的歷史資料比較。
- [切棒、日盤與契約月份](https://yintsun66-tech.github.io/price-action-atlas/#read/pa3-session-contract) 以 2／3 日的有效覆蓋示範缺漏。保留丙日缺漏而僅用甲乙均量 40；錯把缺漏當零才會得到 2.25 倍。
- 新增四個英文原文的指定段落摘要。原始待讀佇列沒有因新增來源而減量，未提高全文翻譯完成數。

## 採用與實讀

- Sierra Chart 第 356 號 Relative Volume 指標說明。讀取單棒、累積比、日盤與時間容許值、最低資料比例。頁末最後修訂 2025-01-24，未確認首次發布。文內 24 小時資料比例與本站的 2／3 日樣本覆蓋不同。[Sierra Chart 文件](https://www.sierrachart.com/index.php?ID=356&page=doc/StudiesReference.php)
- StockCharts ChartSchool 的計算、RVOL-TOD 五分鐘棒例與比值顯示。只用來核對相同起始時刻，未驗證選股範例或任何成效。確切發布日未確認。[ChartSchool](https://chartschool.stockcharts.com/table-of-contents/technical-indicators-and-overlays/technical-indicators/relative-volume-rvol)
- TradingView 篩選器說明，實讀兩個平均定義、五分鐘棒與時段限制。另重讀已收錄的圖表版指標文件的未收線與缺對應棒段落，其既有來源日期保留。未執行 Pine 程式。[篩選器說明](https://www.tradingview.com/support/solutions/43000635874-how-do-we-calculate-relative-volume-and-relative-volume-at-time/) · [圖表指標說明](https://www.tradingview.com/support/solutions/43000705489-relative-volume-at-time/)
- Reddit r/thinkorswim。實讀 outta_gas 的同時間累積量提問及 Mobius_ts 回覆開頭的使用條件。未執行程式，原帖僅見相對日期。社群案例用於說明需核對分母，沒有採用其平台預設推測。[公開討論](https://www.reddit.com/r/thinkorswim/comments/1f52o25/relative_volume_calculated_using_volume_totals_up/)
- XQ 全球贏家繁中「量比」欄位與其官方論壇 2023-04-13 首帖及 04-17 客服答覆。自訂的同時段累積量比較和內建估計量除昨量各自對應不同欄位，未執行腳本。[量比欄位](https://xshelp.xq.com.tw/XSHelp/?HelpName=%E9%87%8F%E6%AF%94&group=TVOLUME) · [公開論壇](https://forum.xq.com.tw/thread/xq%E9%87%8F%E6%AF%94%E7%A8%8B%E5%BC%8F%E7%96%91%E5%95%8F/)

## 略過

- Sierra Chart 支援第 76421 串含兩個問題，初帖比的是當日滾動均量，後問切分可比時段。已讀指定回覆；同批採規格更完整的第 356 號指標文件。[支援討論](https://www.sierrachart.com/SupportBoard.php?ThreadID=76421)
- PTT 的候選主要談分點或盤後量，沒有足夠上下文補足同進度算例，未採用。
