# 第 133 批｜訂單流三篇換成真實價位，新增支撐壓力與停損單的研究

2026-12-23（台北時間）。生成器為 `scripts/build-content-batch133.cjs`，導讀為 `scripts/reading-guides-batch133.json`，圖由 `scripts/tsmc-figures-batch133.cjs` 畫出，實讀紀錄為 `scripts/zh-core-source-reviews-100.json`，選讀卡為 `scripts/community-batch133.json`。

## 改了哪些文章

| 文章 | 內容 |
| --- | --- |
| [支撐與壓力](https://yintsun66-tech.github.io/price-action-atlas/#read/licensed-support-resistance) | 新增一節。公布的支撐壓力反彈 60.8%，隨機價位 56.2%；另用台積電 28 天算任意 5 元檔位：216 次觸及、100 次回升 |
| [流動性說法](https://yintsun66-tech.github.io/price-action-atlas/#read/ict-liquidity) | 新增一節。一家外匯銀行 9,655 筆委託，停損單集中在整數附近 |
| [吸收假說](https://yintsun66-tech.github.io/price-action-atlas/#read/flow-absorption) | 阻力換成 2,350，後續路徑甲是真實行情；新增一節說明成交量差與委託流失衡 |
| [Footprint 與 Delta](https://yintsun66-tech.github.io/price-action-atlas/#read/flow-footprint) | 價位換成 2,345 與 2,190 至 2,200；補上台股的內盤與外盤 |
| [DOM 與熱力圖](https://yintsun66-tech.github.io/price-action-atlas/#read/flow-depth) | 近期成交量與逐單編號兩節換成 2,140、2,135、2,215 |
| [量度漲跌幅目標](https://yintsun66-tech.github.io/price-action-atlas/#read/licensed-measured-move) | 新增一節。含影線的目標 2,340，只看實體 2,215，差 125 元 |
| [威科夫圖式與未決](https://yintsun66-tech.github.io/price-action-atlas/#read/wyckoff-template-uncertainty) | 補上 Bruce Fraser 的數法，和本篇的口徑對照 |

重畫 4 張圖、新增 4 張，總數 129 張。訂單流三篇的張數、報價與成交方向仍是假設，公開日線沒有這些資料。

## 更正：八張圖放錯段落

逐張比對圖與段落後，把 8 張圖移到講解它的段落旁，圖的內容沒有改。其中流動性那篇有三張圖全部排在「紐約 01:30 出現兩次」之下。新增測試檢查這些位置。

## 採用來源

| 來源 | 實讀範圍 |
| --- | --- |
| [Osler｜Support for Resistance，2000-07](https://www.newyorkfed.org/medialibrary/media/research/epr/00v06n2/0007osle.pdf) | 全文文字 |
| [Osler｜Stop-Loss Orders and Price Cascades，2002-06](https://www.newyorkfed.org/medialibrary/media/research/staff_reports/sr150.pdf) | 摘要、前言、第一到三節與第四節前段 |
| [Osler｜Currency Orders and Exchange-Rate Dynamics，2001-03](https://www.newyorkfed.org/medialibrary/media/research/staff_reports/sr125.pdf) | 摘要、前言開頭與結論 |
| [Cont、Kukanov、Stoikov｜The Price Impact of Order Book Events](https://arxiv.org/abs/1011.6402) | 第一到五節的指定部分；日內型態與附錄未讀 |
| [Bruce Fraser｜點數圖的計數，2016-01-08](https://articles.stockcharts.com/article/articles-wyckoff-2016-01-unlocking-the-mysteries-of-point-and-figure-charts/) | 全文文字，圖未取得 |
| [Bruce Fraser｜為什麼用欄數，2016-12-03](https://articles.stockcharts.com/article/articles-wyckoff-2016-12-why-point-and-figure-works/) | 全文文字，圖未取得 |
| [ATAS｜足跡圖型態](https://learn.atas.net/volume-basics/volume-analysis/footprint-patterns) | 課文與測驗文字；頁面未標日期 |
| [Brooks 公開論壇｜Height of BO](https://www.brookstradingcourse.com/support-forum/20-measured-moves/height-of-bo/) | 全串兩則 |
| [Brooks 公開論壇｜20B 第 18 張投影片的 50%](https://www.brookstradingcourse.com/support-forum/20-measured-moves/20b-slide-18probability-of-reaching-measured-move-target-in-opposite-direction/) | 全串五則；投影片未取得 |
| [PTT 期權板｜兩種移動停利](https://www.ptt.cc/bbs/Option/M.1529750380.A.866.html) | 正文與全部推文；圖與影片未看 |
| [口袋學堂｜內盤、外盤與五檔](https://www.pocket.tw/school/articles/7750/) | 全文文字；券商教育文章 |

搜尋摘要曾把 56.2% 寫成公布價位的反彈率。原文是相反的：56.2% 屬於隨機價位，公布的是 60.8%。本站以原文為準。

## 略過與取得失敗

- 略過：一個只列自家回測數字、沒有對照組的流動性掃單部落格；數篇 TradingView 腳本說明，沒有新增定義。
- 取得失敗：櫃買中心逐筆交易頁、iThome 137206、StockCharts 的 Counting Monster Point & Figure Charts、PTT 股票板 M.1780615247 都拒絕讀取；Reddit 不開放搜尋。這些不能記成沒有新文。

## 還沒換的

| 類別 | 文章 | 說明 |
| --- | --- | --- |
| 可以用日線換 | 延續與反轉、價格預測、區間與整理、趨勢三種方向、先讀背景再讀訊號 | 例子仍是本站自編的折線 |
| 不適用 | 微台契約與切棒、成交筆數圖、微台與 BTC 的適用情境 | 內容是期貨或加密貨幣的規格 |
| 不是股價 | 機率、勝率樣本數、研究登記等統計題 | 維持原例 |

## 數量

英文來源由 2,522 筆增為 2,531 筆，選段摘要由 200 筆增為 208 筆，正文摘要由 94 筆增為 95 筆，待讀 2,201 筆不變。整理圖由 125 張增為 129 張，社群選讀由 65 篇增為 69 篇。62 篇教材與 18 篇主線入口不變。
