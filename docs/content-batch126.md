# 第 126 批｜例子換成台積電真實股價（第一組五篇）

2026-12-22（台北時間）。使用者要求把交易的例子都換成台積電的真實股價。本批先做只需要一到兩根日線的五篇，並依每日流程實讀四筆英文來源。生成器為 `scripts/build-content-batch126.cjs`，實讀紀錄為 `scripts/zh-core-source-reviews-98.json`，導讀為 `scripts/reading-guides-batch126.json`，圖由 `scripts/tsmc-figures-batch126.cjs` 依資料檔畫出。

## 資料從哪裡來

| 項目 | 內容 |
| --- | --- |
| 資料檔 | `dist/reading/tsmc-2330-daily.json`：2026-12-21、12-22 兩根日線，11 月高低價，以及由漲跌價差回算的 12/18 收盤 |
| 來源 | 臺灣證券交易所「上市個股日成交資訊」，[政府資料開放平臺 11549](https://data.gov.tw/dataset/11549)，政府資料開放授權條款第 1 版 |
| 取得方式 | 只用平臺列出的公開資料連結與證交所 OpenAPI。這兩個入口只給最新一個交易日，沒有歷史日線 |
| 不能用的方式 | 證交所網站的[使用條款](https://www.twse.com.tw/zh/terms/use.html)禁止未經同意以指令碼等自動化方式下載網站資料。不要用程式抓「個股日成交資訊」查詢頁的歷史月份 |
| 其他評估過的來源 | FinMind 的條款不允許對外再散布原始資料，沒有採用 |

製作本批時，曾在讀到上述條款之前，用指令碼向證交所查詢頁取過 2025-01 至 2026-12 的月資料與除權息資料。發現條款後就停止，那批檔案沒有用在網站上，也沒有提交。

## 改了哪些文章

| 文章 | 內容 |
| --- | --- |
| [讀 K 棒](https://yintsun66-tech.github.io/price-action-atlas/#read/brooks-candle-evidence) | 單棒改用 12/21 日線。兩種背景改成 11 月高低區間與前一日收盤，用 12/22 收盤核對：一邊失敗成立，一邊兩條都未成立。精度一節改成「最高價 2,180.00 與均價 2,180.01」，內包棒改用兩根真實日線判定 |
| [訂單卡](https://yintsun66-tech.github.io/price-action-atlas/#read/brooks-order-intent) | 買進觸發 2,205 當天沒到，賣出觸發 2,140 到過。限價回測改用「最低價剛好等於限價 2,135」 |
| [小賺多次就夠嗎](https://yintsun66-tech.github.io/price-action-atlas/#read/brooks-scalp-math) | 二十筆清單改成每股賺 20 元、虧 100 元，成本用 2,165 元與當沖費率算出 9.42 元。計入成本後，兩平勝率由 85% 變成 95% |
| [R 與部位大小](https://yintsun66-tech.github.io/price-action-atlas/#read/practice-risk-in-r) | 進場 2,195、停損 2,140，改算張數與零股。逐步練習改用兩根真實日線 |
| [結構停損](https://yintsun66-tech.github.io/price-action-atlas/#read/pp2-structural-stop) | 每檔 5 元的取整例，以及停損觸發後分兩次成交的對帳 |

[DOM 與熱力圖](https://yintsun66-tech.github.io/price-action-atlas/#read/flow-depth)的撤單順位一節和訂單卡共用情境，只有這一節與它的圖、自測改成 2,135 元與張數。

兩篇標題把「口」改成「股」「張」，文章 ID 與網址不變。10 張圖重畫，總數仍是 125 張。

## 真實資料與假設怎麼分

- 真實：日線的開高低收、成交股數與金額、11 月高低價、升降單位、手續費標準費率與稅率。
- 假設：委託、張數、帳戶金額、預算、盤中時間、掛單排隊與成交回報。公開日線沒有這些資料，文中與圖上都寫明是假設。
- 讀 K 棒的延續與失敗條件是資料公開後編寫的教學例，文中寫明不是事前預測。
- 小賺多次的進階一節（六筆權益曲線）和交易計畫一篇共用，內容是帳戶權益，不是股價，本批未改。

## 採用來源

| 來源 | 實讀範圍與用途 |
| --- | --- |
| [證交所｜Trading Mechanism Introduction](https://www.twse.com.tw/en/products/system/trading.html) | 新增。一般交易、盤後定價與盤中零股三節。用於升降單位、委託種類、費用與零股限制 |
| [財政部｜Securities Transaction Tax Act](https://law-out.mof.gov.tw/EngLawContent.aspx?id=20707&lan=E) | 新增。第 2、2-2、3、4 條。當沖稅率 0.15% 適用到 2027-12-31；證交所英文頁仍寫 2024-12-31，本站採條例 |
| [Brad Wolff｜2025-12-19 日報](https://www.brookstradingcourse.com/analysis/e-mini-weak-follow-through-for-bears/) | 佇列既有。日線與五分鐘兩節。用於「棒有利、背景不利」 |
| [Brad Wolff｜2023-12-01 日報](https://www.brookstradingcourse.com/analysis/emini-high-1-buy-signal-bar-at-resistance/) | 佇列既有。日線與五分鐘兩節。用於訊號棒所在位置 |

略過：[Brad Wolff｜2024-07-30 日報](https://www.brookstradingcourse.com/analysis/emini-consecutive-inside-bars/)談連續內包棒，經網頁擷取讀過，沒有用在本批，維持待讀，不列入完成數。

## 還沒換的

其餘文章的例子大多需要連續多根棒，例如十根逐根練習、突破與續跌、區間、FVG、威科夫循環。需要可公開使用的歷史日線才能換。拿到後的順序建議是：十根逐根練習的七篇，再來是停損觸發、跳空與時間退出，最後是 FVG、威科夫與流派比較。訂單流幾篇的逐筆與掛單資料沒有公開來源，只能把價位換成真實價格，數量仍標為假設。

## 數量

英文來源由 2,520 筆增為 2,522 筆，選段摘要由 193 筆增為 197 筆，正文摘要 94 筆，待讀由 2,206 筆減為 2,204 筆，無法取得 4 筆。整理圖 125 張、社群選讀 65 篇、62 篇教材與 18 篇主線入口都不變。
