# 第 118 批｜候選期限、委託效期與筆記追加

編輯與查核日期為 2026-12-16（台北時間）。本批先處理語境與日期一致性，再校讀兩篇自 2026-10-26 起未修訂的主線，最後補上相應來源。生成器為 `scripts/build-content-batch118.cjs`，實讀紀錄為 `scripts/zh-core-source-reviews-91.json`，進階分層為 `scripts/reading-guides-batch118.json`。

## 校讀的兩篇主線

| 文章 | 修改 |
| --- | --- |
| [看圖筆記：把已知事實與交易推論分開](https://yintsun66-tech.github.io/price-action-atlas/#read/louie-chart-notes) | 新增「10:15 收回 100 以下，筆記怎麼追加？」。沿用導讀表的上緣 100、10:05 收 100.8、10:15 收 99.7，示範第 1 版保留、第 2 版追加，附反例與兩題自測。新增原創圖 `louie-notes-append-version.svg`，只標收盤與上緣，未補造開高低。 |
| [等待與取消：把交易想法寫成有期限的計畫](https://yintsun66-tech.github.io/price-action-atlas/#read/louie-wait-cancel) | 新增兩節進階：同一筆紙上模擬「買進限價 101、2 口」在 IOC、FOK、ROD 下各成交幾口，以及候選期限 10:15 與 ROD 當盤有效的差別；另以 Sierra Chart 公開討論說明附掛停損效期設錯的風險。附三題自測與原創圖 `candidate-expiry-vs-order-tif.svg`。 |

兩篇都設定 `advancedFrom: 5`，原五節為基礎層，新增節收在進階層。原章節、四狀態圖與四欄流程圖、練習、來源、文章 ID 及筆記格式保留。IOC、FOK、ROD、GTC 首次出現時附中文解釋與英文。

## 語境與日期一致性

- 文章內的歷史「本批」改成確切日期（例如「2026-11-01 補齊」）或仍成立的本站立場（例如「本站沒有獨立重建」）；`contentRevisions` 的「另見本批選讀卡」改為「另見同日選讀卡」。涉及 15 篇文章，原文、來源日期與查核範圍不變。
- 社群區標頭原寫「本批新增 1 篇」，實際是 2026-11-14 的收錄。改為按最新收錄批次的日期顯示，並說明只用於單篇文章的來源列在該篇「來源與授權」及英文來源索引。社群卡裡的五處相對用語一併修正，批次篩選選項補上年份。
- 英文來源索引的 29 則封存紀錄，摘要由「前批：」改為各批的確切日期；修改寫入範本 `scripts/translation-section.html`，避免重建時回退。
- 閱讀器的中文呈現原本把作者欄的「CME Group」譯成「芝加哥商業交易所 Group」。依「品牌、作者與商品名稱保留識別用途」的原則，`CME Group`、`CME Globex` 保留原名，單獨出現的 CME 仍顯示中文。影響既有九筆以上 CME 來源的作者與標題顯示，原資料不變。中文段落裡單獨的 CME 會被換字，並在下方另附一份「英文原版」，等於同段中文重複一次；本次新寫的段落改寫為「交易所傳回的…」或「CME Globex …」，並加測試防止再出現。
- 首頁「早期教材入口」的日期補上年份，改為由新到舊排序；「閱讀本批選讀」等按鈕改為不含相對用語的文字。來源卡的「本批術語選讀」改為「術語選讀」。

## 採用來源

| 來源 | 實讀範圍與用途 |
| --- | --- |
| [臺灣期貨交易所｜期貨市場盤後交易制度問答](https://www.taifex.com.tw/file/taifex/CHINESE/4/AHTradeQA_ch.pdf)，首頁標 114.6.23（2025-06-23） | 實讀 Q3 交易與部位歸屬、Q5 委託申報種類與條件表。採用 ROD 只在申報的交易時段有效，以及 ROD 只列於限價單欄位。表格經文字擷取，格內勾選對應不完整，不採逐格結論。 |
| [臺灣期貨交易所｜盤後交易介紹](https://www.taifex.com.tw/cht/4/aHIntroduction) | 實讀交易及部位歸屬原則與委託申報種類段落。採用「當日有效」改為「當盤有效」的說明。頁面未列發布日。 |
| [CME Group Client Systems Wiki｜Order Qualifiers](https://cmegroupclientsite.atlassian.net/wiki/spaces/EPICSANDBOX/pages/457218264/Order+Qualifiers) | 新增英文來源，正文摘要。實讀效期表與最小成交量、揭示數量兩節。頁首僅見「Updated Mar 11」無年份，不推定修訂年。Day 與期交所 ROD 的範圍不同，分開說明。 |
| [Sierra Chart 公開支援區｜stop order disappeared](https://www.sierrachart.com/SupportBoard.php?ThreadID=32022)，2018-01-11 | 新增英文社群來源，實讀全部三則貼文並新增一張選讀卡。單一使用者 2018 年個案，未重現軟體，不推論所有平台預設。 |

## 略過與取得失敗

- [期交所委託單種介紹](https://www.taifex.com.tw/cht/4/oamIntroduction) 已讀。只列委託條件名稱，條件表在文字擷取中無法可靠對應，改用有版本日期的問答 PDF。
- [期交所一定範圍市價委託新制專區](https://www.taifex.com.tw/CHINESE/10305_1/event.asp) 已讀（2014 年新制說明）。「只撮合一次、不接受 ROD」與問答一致，本批未另列。
- [NinjaTrader 論壇 Day 與 GTC 討論串](https://forum.ninjatrader.com/forum/ninjatrader-7/platform-technical-support/71376-day-order-and-gtc) 取得失敗：轉址後回傳 404，未讀到內容。
- [PTT Option 板停損設定文章](https://www.ptt.cc/bbs/Option/M.1525875525.A.701.html) 取得失敗：回傳 403，未讀到內容，不據搜尋片段摘要。PTT 以委託效期為主題的搜尋未找到可讀候選。
- 期交所盤後問答首次以網頁工具讀取時只得到 PDF 二進位內容，改以本機文字擷取讀取同一份檔案。
- 方方土兩支原片仍未取得字幕或正文，兩篇的原片狀態不變；新增練習均為本站原創，不歸給作者。

## 數量

英文來源由 2,504 筆增為 2,506 筆，正文摘要 80 筆，待讀 2,206 筆，無法取得 4 筆。整理圖由 121 張增為 123 張；社群選讀由 55 篇增為 56 篇。62 篇教材與 18 篇主線入口不變。
