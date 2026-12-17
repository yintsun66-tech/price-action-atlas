# 第 120 批｜威科夫循環的開頭與兩條候選，以及量價、足跡比值與時段回測選讀

來源實讀、編修與發布日期都是 2026-12-17（台北時間）。本批依 2026-11-10 易讀性審查的順序，先校讀一篇開頭與本篇問題不符的既有文章，再補上威科夫、訂單流與 ICT 的公開社群來源。生成器為 `scripts/build-content-batch120.cjs`，實讀紀錄為 `scripts/zh-core-source-reviews-93.json`，導讀為 `scripts/reading-guides-batch120.json`。

## 校讀的文章

[威科夫循環：先記錄區間，再判斷累積或派發](https://yintsun66-tech.github.io/price-action-atlas/#read/wyckoff-cycle)（文章 ID 不變）。

| 問題 | 修改 |
| --- | --- |
| 導讀開頭問的是「標的一直下跌，為什麼還能比基準強？」，那是第六、七節的進階內容，和本篇題目「先記錄區間，再判斷累積或派發」不符。 | 導讀改問「下跌後停在 100–110 來回，現在能說是累積嗎？」。三欄表列出第 12、30、31 根收線各自已知的事實、候選與撤回條件，附反例與可核對的檢查題。相對強弱的算例仍在第六、七節。 |
| 基礎層的區間圖沒有對應正文數字，例題用中文數字「一百二十」「一百一十」，而且兩條假說都沒有寫撤回條件。 | 重畫 `wyckoff-cycle-path.svg`（640×900），與導讀表、第二節、自測共用 120／100／110／112／111；第 30 根以後的區域以淺色標出「事後才知道」。第二節改用阿拉伯數字，補上兩條候選各自的撤回條件，以及第 31 根依事前條件撤回續跌、第 12 根原文不改。圖已移到導讀表旁；第二節改為「回到上方看圖」的連結。 |
| 自測只有 3 題，沒有撤回條件或事後改寫的反例。 | 增為 7 題：首題改用阿拉伯數字，新增「哪個撤回條件隔天能核對」「之後漲到 130，第 12 根紀錄怎麼處理」，進階層新增兩題（缺少事件時要補什麼、爆量棒的事實欄寫什麼）。原有兩題保留。 |
| 缺少事件時如何記錄，正文沒有說明。 | 新增進階一節「缺了彈簧還算累積嗎？讓標籤留下撤回條件」，以下面兩篇社群文章對照記錄方式，並附反例。詞彙表補上 Spring（彈簧，區間下緣假突破回收）。來源說明補上兩篇社群文章只作記錄方式的對照，不當作證據。 |

原七節、相對強弱圖、原有兩題自測、原來源與筆記格式都保留。新段落、自測、導讀與選讀卡都避開中文呈現層會換字的英文詞（例如單獨的 Spring），並加測試確認經中文呈現層後內容不變。

## 採用來源

| 來源 | 實讀範圍與用途 |
| --- | --- |
| [TradingView｜Wyckoff Schematics broken down](https://www.tradingview.com/chart/BTCUSD/CGbQ6dWK-Wyckoff-Schematics-broken-down/)（Mayfair_Ventures），2022-08-18 | 新增英文來源，正文摘要，用於威科夫循環進階一節。實讀正文與免責聲明；附圖讀不到數值。作者寫典型累積有彈簧，但彈簧沒出現時圖式仍然成立，本站據此說明：缺少的事件要記成「未出現」，另寫撤回條件。題目稱拆解各種圖式，正文只談累積；前言的喊單成功是作者自述。 |
| [PTT Option 板｜[心得] 量價關係(代po)](https://www.ptt.cc/bbs/Option/M.1344903360.A.6C1.html)（米迦樂 makoto0952 撰文，yoya37 代貼），2012-08-14 | 新增繁中社群來源與選讀卡，用於威科夫循環進階一節。實讀正文與 8 則推文。作者寫高檔爆大量可能反轉，也可能整理後續漲，要看之後幾根 K 棒和量，本站用來示範把爆量寫進事實欄、方向留給之後的收盤。屬 2012 年經驗分享，沒有樣本或對帳紀錄。 |
| [Sierra Chart 公開支援區｜Diagonal footprint/Volume imbalance & diagonal Delta](https://www.sierrachart.com/SupportBoard.php?ThreadID=5246)，2014-01-22 至 2015-04-14 | 新增英文社群來源與選讀卡，關聯〈足跡圖〉一篇。實讀全部 14 則貼文。使用者指出只用比值時，3 比 1 與 300 比 100 都算 300%；回覆者答應下一版加入最小量門檻。只有標示為工程支援的貼文能確認是官方回覆；後續版本未核對。 |
| [TradingView 開源腳本｜Silver Bullet [GBB]](https://www.tradingview.com/script/teL2dDvS-Silver-Bullet-GBB/)（GoodBadBitcoin） | 新增英文來源與選讀卡，關聯 ICT 事件比率與 FVG 兩篇。實讀腳本說明全文，未讀程式碼。作者以 2011 到 2026 年一分鐘期貨資料測固定規則：扣成本後 92 個組合全部虧損；銀彈時段勝過平均時段只因交易熱絡；未成交的掛單有 70–76% 先到目標。頁面只寫 Oct 13，沒有年份，不推定；沒有交易筆數與勝率數字，保留年份的選法未說明。 |

## 略過、未讀與取得失敗

- [StockCharts｜Bruce Fraser〈Reaccumulation Roundup〉](https://stockcharts.com/articles/wyckoff/2015/07/reaccumulation-roundup.html) 與 [〈Reaccumulation Review〉](https://stockcharts.com/articles/wyckoff/2018/01/reaccumulation-review.html) 取得失敗：網頁擷取回傳 403。改以內建瀏覽器開啟需要使用者核准，當時無人可核准，未讀到內容，不據搜尋片段摘要。這不代表沒有可用內容，留待日後重讀。
- [TradingView｜Understanding Wyckoff Reaccumulation: A Comprehensive Guide](https://www.tradingview.com/chart/LINKUSDT/ldAN3Mui-Understanding-Wyckoff-Reaccumulation-A-Comprehensive-Guide/)（javaman1376，2024-12-12）已讀，略過：同一篇內對支撐測試的量前後矛盾（先寫量縮，後寫量增），階段標記也和一般威科夫用法不同，案例只有事後敘述。
- [Sierra Chart 公開支援區｜Diagonal Comparison of Bid Volume and Ask Volume](https://www.sierrachart.com/SupportBoard.php?ThreadID=8512)（2014-07）已讀，略過：零值比較與對角量差的討論，與 ThreadID=5246 及〈足跡圖〉第八節「零分母要另外寫明」重疊；「下一版解決」未見後續確認。
- [PTT Option 板｜台指期 2026W51 觀察筆記](https://www.ptt.cc/bbs/Option/M.1797401722.A.EC6.html)（2026-12-16）已讀，略過：只列價位，沒有說明判斷方法，教學價值不足。
- PTT Stock 板搜尋「威科夫」「Wyckoff」「吸籌」「價格行為」，Option 板搜尋「威科夫」「訂單流」「價格行為」「footprint」，都沒有相關結果（Stock 板「訂單流」只有一則 2019 年券商新聞）；Option 板「量價」找到上表採用的舊文。Futures、DayTrade 板的搜尋網址回傳 404。這只表示這些關鍵字在這些看板查無結果，不代表 PTT 沒有相關討論。
- Reddit：搜尋結果沒有出現 Reddit 討論串，內建瀏覽器開新網站需要核准，未讀到內容，不代表沒有新文。
- 其他只在搜尋結果出現、沒有開啟的頁面（LuxAlgo 概念頁、Backtrex 回測頁、NexusFi 討論串等）不列為略過，留待日後實讀評估。

## 數量

英文來源由 2,508 筆增為 2,511 筆，正文摘要由 82 筆增為 85 筆，待讀 2,206 筆，無法取得 4 筆。整理圖維持 123 張（重畫 1 張）；社群選讀由 57 篇增為 60 篇。62 篇教材與 18 篇主線入口不變。威科夫循環的自測由 3 題增為 7 題。
