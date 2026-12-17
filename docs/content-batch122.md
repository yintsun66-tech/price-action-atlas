# 第 122 批｜同一根 K 棒放在兩種背景，以及 Brooks 公開論壇的訊號棒討論

來源實讀、編修與發布日期都是 2026-12-17（台北時間）。本批依 2026-11-10 易讀性審查的順序，先修四處中文呈現層的語境翻譯，再校讀主線第一階段的一篇文章，最後補上 Brooks 公開支援論壇的會員討論。生成器為 `scripts/build-content-batch122.cjs`，實讀紀錄為 `scripts/zh-core-source-reviews-95.json`，導讀為 `scripts/reading-guides-batch122.json`，新圖原檔為 `scripts/candle-two-backgrounds.svg`。

## 全站語境翻譯

| 問題 | 修改 |
| --- | --- |
| 中文呈現層把底線當成字詞邊界。研究登記一篇的規則代號 PA_BREAKOUT_V1 因此顯示成「價格行為_突破_V1」，帶底線的使用者名稱也可能被拆開翻譯。 | 字詞邊界不再包含底線，帶底線的識別碼整串保留原樣。一般的 breakout、Price action 照舊翻譯，有測試確認。 |
| 訂單流一篇的 Session Volume Profile 顯示成「Session 成交總量 Profile」。 | 把 Volume Profile 加入保留原名的標籤清單。 |
| 停損執行一篇的來源摘要寫「CME 交易所」，替換後成了「芝加哥商業交易所 交易所」。 | 摘要改寫為 CME Group（已在保留清單內，也是來源網站的公司名）。中文呈現層另加一條規則，日後若再出現「CME 交易所」，不會重複「交易所」。 |
| 研究登記一篇的「版本 ID」顯示成「版本 識別碼」，中間多一個空格。 | 原文改為「版本編號」。 |

## 校讀的文章

[K 棒是證據：避免只看顏色與形態名字](https://yintsun66-tech.github.io/price-action-atlas/#read/brooks-candle-evidence)（主線第一階段第二篇；文章 ID 不變）。

| 問題 | 修改 |
| --- | --- |
| 導讀表用開 100、高 110、低 98、收 108 算出振幅 12、實體 8、上下影線各 2，但五節基礎正文都沒有數字。第二節說「同一根棒要有兩張身分證」，讀者看不到兩張身分證實際長什麼樣。 | 第二節補上合成例：同一根棒放在甲（前 20 根在 96–112 來回，停在上半部、離上緣 2 點）與乙（前 20 根在 90–100 來回，這根從上緣 100 拉到 108）。兩案的單棒欄相同，差在背景欄。 |
| 第五節要求寫延續與失敗版本，但沒有示範條件怎麼寫成能核對的形式，也沒有「兩條都沒發生」的反例。 | 第五節寫出兩案的條件：乙的延續是下一根收在 108 以上、失敗是收回 100 以下；甲的延續是收破 112、失敗是收回中點 104 以下。接著揭露乙的下一根開 108、高 109、低 101、收 102：陰線但仍在 100 之上，兩條都未成立，紀錄寫「後續不足，再看下一根」。 |
| 文章只有開頭的形狀圖與進階的等高圖，第二到第五節沒有圖。 | 新增直式圖「同一根棒，放在兩種背景」放在第二節旁，價位刻度每點 10 px，與正文的區間、條件與下一根數字相同；手機版縮放到欄寬。整理圖由 123 張增為 124 張。 |
| 自測只有 2 題，都在進階層。 | 增為 6 題：四個數字能否判定先後、哪個失敗條件可以核對、下一根收 102 時哪條成立、原有兩題，以及論壇「好買點不一定是好訊號棒」的意思。 |
| 沒有對照社群裡真實的訊號棒爭論。 | 新增進階一節「論壇裡的爭論：好買點不一定是好訊號棒」，整理下列兩串會員討論，限制寫在同節最後一段。 |

導讀的反例欄改寫一句，指向第二節的圖。原有五節、兩節進階、兩張圖、原有來源與筆記格式都保留。課程對照補上 08A，標明官方頁面只公開標題、本站未觀看內容。新寫的段落、自測、選讀卡與來源說明都經中文呈現層測試，內容不變。

## 採用來源

| 來源 | 實讀範圍與用途 |
| --- | --- |
| [Brooks Trading Course 公開支援論壇｜Signal Bars](https://www.brookstradingcourse.com/support-forum/08-candles-setups-and-signal-bars/signal-bars-2/)，首帖 2026-09-03，末帖 2026-09-08 | 新增英文來源與選讀卡。實讀全部 8 則貼文（閱讀不需登入）。發問者問一根收在高點附近的陽線為什麼不算訊號棒；會員 TraderG 說它在下跌後的窄幅區間高處、背景不好；會員 Zunquan 說訊號棒與背景是兩件事，好買點不一定是好訊號棒；也有會員補充突破棒需要後續確認。回覆者都只標示為會員，沒有 Al Brooks、版主或課程團隊；Zunquan 引述的 08D 句子無法核對。討論未標示已解決。 |
| [Brooks Trading Course 公開支援論壇｜Video 08A - weak signal bar - still can be good](https://www.brookstradingcourse.com/support-forum/08-candles-setups-and-signal-bars/video-08a-weak-signal-bar-still-can-be-good/)，首帖 2026-07-21，末帖 2026-08-01 | 新增英文來源。實讀全部 3 則貼文。兩位會員對一根上影線長、只收在中點之上的棒描述相近，一位把背景讀成楔形底，一位讀成交易區間，都說背景優先。用作「分歧出在背景欄」的例子。 |
| Brooks 官方 [08A](https://www.brookstradingcourse.com/price-action-fundamentals/video-08a-candles-setups-signal-bars/) 與 [08D](https://www.brookstradingcourse.com/price-action-fundamentals/video-08d-candles-setups-signal-bars/) 單元頁 | 2026-12-17 核對：兩頁只公開標題「Candles, Setups, and Signal Bars」，並註明限 Brooks Trading Course 與 Brooks Forex Trading Course 會員觀看，沒有公開說明文字。08A 列為相關主題補讀，不是本篇的原課出處。 |

論壇日期以頁面的「日/月/年」格式換算；同站其他帖的 22/07、21/07 可佐證這個順序。頁面沒有標時區。

## 略過、未讀與取得失敗

- [Video 08A - Sell Reversal Basr - Minimum Needed](https://www.brookstradingcourse.com/support-forum/08-candles-setups-and-signal-bars/video-08a-sell-reversal-basr-minimum-needed/)（2026-07-22，4 則）已讀，略過：重點也是「看背景」，和採用的兩串重複；會員引述的 Al Brooks 句子沒有出處可核對。
- 同分區第 1、2 頁其餘 16 串只讀標題列表，未開啟，不列為略過；第 3–6 頁未讀。已在第 119 批採用的〈Video 8A - Slide 10 Signal Bars〉不重複收錄。
- Reddit 取得失敗：網頁擷取工具與內建瀏覽器都無法存取 reddit.com，本批未再嘗試。未讀到任何討論串，不代表 Reddit 沒有相關新文。
- StockCharts 文章（403）與 NinjaTrader 舊論壇（404）的狀況同第 121 批，本批未重試。

## 數量

英文來源由 2,514 筆增為 2,516 筆，正文摘要由 88 筆增為 90 筆，待讀 2,206 筆，無法取得 4 筆。整理圖由 123 張增為 124 張；社群選讀由 62 篇增為 63 篇。62 篇教材與 18 篇主線入口不變。K 棒證據一篇的自測由 2 題增為 6 題。
