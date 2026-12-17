# 第 121 批｜切棒移植的數字與成本算例，以及成交筆數圖的跨平台差異

來源實讀、編修與發布日期都是 2026-12-17（台北時間）。本批依 2026-11-10 易讀性審查的順序，先修一個全站的語境翻譯錯誤，再校讀主線第五階段的一篇文章，最後補上成交筆數圖的公開社群來源。生成器為 `scripts/build-content-batch121.cjs`，實讀紀錄為 `scripts/zh-core-source-reviews-94.json`，導讀為 `scripts/reading-guides-batch121.json`。

## 全站語境翻譯

| 問題 | 修改 |
| --- | --- |
| 中文呈現層把英文 Support 一律換成「支撐」。Sierra Chart 支援人員的署名「SC Support」因此在 8 篇教材與社群區共 16 處顯示成「John - SC 支撐」，看板名「Sierra Chart Support Board」顯示成「Sierra Chart 支撐 Board」。 | 在中文呈現層保留原名的標籤清單（2026-12-16 已用於 CME Group）加入 Sierra Chart Support Board、Sierra Chart Support、SC Support 與 Support Board。價格意義的 Support and Resistance 照舊譯為「支撐與壓力」，有測試確認。 |
| 產品名 Price Action Trading System 被譯成「價格行為交易系統」，讀者無法對應到原網站。 | 一併保留原名；複數的 Price Action Trading Systems 不受影響。 |
| 三張 640 寬的直式整理圖（主線第一篇、交易日誌、威科夫循環）在「整理圖」分頁裡，被版面的 680px 最小寬度撐開，手機上要左右捲動。 | 直式圖改用同一張圖作手機版，在窄版畫面縮放到欄寬。 |

## 校讀的文章

[ES 的成交筆數圖，為什麼不能直接搬成微台十分鐘規則](https://yintsun66-tech.github.io/price-action-atlas/#read/practice-tick-time-transfer)（主線第五階段；文章 ID 不變）。

| 問題 | 修改 |
| --- | --- |
| 標題、摘要與來源說明寫「tick 圖」「FAQ」，中文呈現層逐字替換後留下多餘空格（「ES 的 成交筆數圖」），每處還附一份重複的英文原版文字。 | 改寫成中文：標題改為「ES 的成交筆數圖，為什麼不能直接搬成微台十分鐘規則」，同步更新閱讀庫、機率註記、流派標題與翻譯索引裡的標題。 |
| 五節基礎正文的標題都以「原創導讀｜」開頭，重複的前綴沒有提供資訊。 | 改為「一、」到「五、」編號。 |
| 導讀表與雙圖用同六筆成交算出「2 秒」與「18 分 59 秒」，第一節卻改用沒有數字的「五根棒、五十分鐘」。 | 第一節改用導讀表的 08:45:01–08:45:03（2 秒）與 08:46:00–09:04:59（18 分 59 秒）。 |
| 第三節談成本占比，但沒有算例；「幾個 tick」沒有說明是筆數還是跳動。 | 以期交所規格（每點新臺幣 10 元、最小升降單位 1 點）與本站假設的來回成本 NT$60 計算：目標 8 點占 75%、20 點占 30%、40 點占 15%。另加反例：「2000 tick」的圖是筆數，「目標 8 tick」是 8 個最小跳動。 |
| 文章開頭的整理圖是四格文字示意，沒有任何正文數字。 | 原圖重畫為成本占比圖，放在第三節旁，長條長度與 8／20／40 點同比例；整理圖總數不變。 |
| 自測只有 1 題（合併列）。 | 增為 6 題：兩種棒的時長、成本占比、tick 的兩種意思、同棒碰到停損與目標的記法、原有的合併列題，以及兩個平台棒數不同時先查什麼。 |
| 沒有說明「同樣設定，換平台卻畫出不同的棒」。 | 新增進階一節「同樣「2000 tick」，兩個平台卻對不上：先查三件事」：交易時段起訖、是否合併成交、資料是否缺筆，附「把 2000 改成 2002 讓外觀接近」的反例。 |

原有五節的限制說明、合併列進階一節、合併列圖與雙圖、原有來源與筆記格式都保留。新寫的段落、自測、選讀卡與來源說明都經中文呈現層測試，內容不變。

## 採用來源

| 來源 | 實讀範圍與用途 |
| --- | --- |
| [Sierra Chart 公開支援區｜Tick chart does not match other platform](https://www.sierrachart.com/SupportBoard.php?ThreadID=73714)，2022-05-04 至 2023-09-01 | 新增英文來源與選讀卡。實讀全部 6 則貼文。2000 筆一棒的圖和 NinjaTrader 對不上；工程支援說以成交筆數切棒的圖要和其他系統一致非常困難或不可能；一位使用者回報取消夜盤選項、改設交易時段後對上約 99%（自述，未附對照資料）。 |
| [Sierra Chart 公開支援區｜Denali data feed - Tick chart issue (number of candles)](https://www.sierrachart.com/SupportBoard.php?ThreadID=65558)，2021-07-07 | 新增英文來源。實讀 2 則貼文。同一段回檔 NinjaTrader 有 5 根、Sierra Chart 只有 2 根；支援人員說最可能是開了合併成交的選項。發問者沒有回報結果。 |
| [Sierra Chart 公開支援區｜2000 Tic chart different from Ninja Trader Tic chart](https://www.sierrachart.com/SupportBoard.php?ThreadID=99131)，2025-03-28 | 新增英文來源，用作反例。實讀 2 則貼文。發問者把 2000 改成 2002 後當天外觀幾乎一樣；工程支援認為計數起點與資料缺筆會造成差異，完全一致大概非常困難。 |
| [PTT Option 板｜[心得] Tick 資料分享及數據分析](https://www.ptt.cc/bbs/Option/M.1524907995.A.39F.html)（cory8249），2018-04-28 | 新增繁中社群來源與選讀卡。實讀正文、作者補充與 37 則推文；文中的資料下載連結與附圖未開啟，不轉載資料。作者寫 MultiCharts 的資料分不出每筆內外盤、快市逐筆報價會併筆；推文有人提醒成交筆數或量可視為波動程度的量化指標。作者自言資料不完整。 |
| [期交所｜微型臺指期貨契約規格](https://www.taifex.com.tw/cht/2/tMF?menuid1=12) | 既有官方來源，2026-12-17 重新核對：契約價值為指數乘上新臺幣 10 元，最小升降單位為指數 1 點（相當於新臺幣 10 元）；頁面未列期貨交易稅率。本篇的成本 NT$60 是本站假設，不是規格內容。 |

## 略過、未讀與取得失敗

- Reddit 取得失敗：網頁擷取工具回覆無法連到 reddit.com 與 old.reddit.com；內建瀏覽器也回覆不能存取該網站，並要求不要以其他方式重試。未讀到任何討論串，不代表 Reddit 沒有相關新文。
- NinjaTrader 舊論壇取得失敗：[〈2x more bars on NT chart vs TS〉](https://forum.ninjatrader.com/forum/ninjatrader-7/platform-technical-support/6203-2x-more-bars-on-nt-chart-vs-ts)、[〈data in volume charts〉](https://forum.ninjatrader.com/forum/ninjatrader-7/platform-technical-support/4053-data-in-volume-charts) 與 [〈total 2000 tick bars in a day on ES〉](https://ninjatrader.com/support/forum/forum/ninjatrader-8/platform-technical-support-aa/1103466-total-2000-tick-bars-in-a-day-on-es) 都轉址到新論壇後回傳 404，未讀到內容。
- CME Group 的 E-mini S&P 500 規格頁兩次連線逾時，未核對 ES 的每跳金額，所以正文不寫 ES 的金額數字，只提醒要查交易所規格重算。
- [Sierra Chart 公開支援區 ThreadID=72137](https://www.sierrachart.com/SupportBoard.php?ThreadID=72137)（2022-03）已讀，略過：問題出在特定資料商的歷史資料改版與一個已修正的提示錯誤，和一般讀者的移植問題距離較遠。
- [ThreadID=73119](https://www.sierrachart.com/SupportBoard.php?ThreadID=73119)（2022-04）已讀，略過：DAX 200 筆圖的零成交缺口來自特定資料商的歷史資料，結論只有「改用逐筆歷史資料」。
- [ThreadID=70488](https://www.sierrachart.com/SupportBoard.php?ThreadID=70488)（2022-01）已讀，略過：支援人員只附說明頁，沒有可整理的討論。
- PTT Option 板搜尋「tick」的其他結果多為徵求或販售逐筆資料、價差詢問，沒有教學內容，未逐篇開啟，不列為略過。
- 其他只在搜尋結果出現、沒有開啟的教學網站頁面（Optimus Futures、Benzinga、Warrior Trading 等談成交筆數圖的文章）不列為略過，留待日後實讀評估。

## 數量

英文來源由 2,511 筆增為 2,514 筆，正文摘要由 85 筆增為 88 筆，待讀 2,206 筆，無法取得 4 筆。整理圖維持 123 張（重畫 1 張）；社群選讀由 60 篇增為 62 篇。62 篇教材與 18 篇主線入口不變。切棒移植的自測由 1 題增為 6 題。
