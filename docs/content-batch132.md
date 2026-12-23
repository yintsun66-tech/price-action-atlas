# 第 132 批｜修正中文介面的換字錯誤，第七組六篇換成台積電真實股價

2026-12-23（台北時間）。生成器為 `scripts/build-content-batch132.cjs`，導讀為 `scripts/reading-guides-batch132.json`，圖由 `scripts/tsmc-figures-batch132.cjs` 畫出，點數圖的欄位由 `scripts/pnf-columns.cjs` 從收盤價算出。

## 更正：中文介面換錯字

`dist/chinese.js` 會把畫面上的英文換成中文。它原本不分情況，講解英文單字的句子也一起換掉：

| 作者寫的 | 先前顯示 | 問題 |
| --- | --- | --- |
| may 最合適的翻法是？ | 可能最合適的翻法是？ | 題目看不懂 |
| 原文的 is thought 應如何理解？ | 原文的被認為應如何理解？ | 答案露出來了 |
| 趨勢 Trends | 趨勢趨勢 | 首頁連結重複 |
| Main 版課綱 | 主課程版版課綱 | 重複一個字 |
| 時區設為 America/New_York | 時區設為美國紐約時區 | 設定值不能照抄 |
| Trading Price Action Trends | Trading 價格行為 趨勢 | 書名半中半英 |

現在的規則：

- 「」或（）裡的英文、緊接在中文譯名後的英文、同一句已寫過「譯名（英文）」的英文，都不換。
- 英文片語要整段都有譯名才換，否則保留原文。
- 設定值、檔案格式與教材已解釋過的簡稱（CSV、API、Podcast、Spring、UTAD 等）不換。

另外把約 200 句直接改成「中文譯名（英文）」，涵蓋 42 篇教材、社群卡與首頁。新增測試逐句檢查，之後寫好的教材文字不會再被改動。詞表改成只建一次，首頁 864 段文字的換字時間在本機由約 440 毫秒降到約 12 毫秒。

## 改了哪些文章

| 文章 | 內容 |
| --- | --- |
| [量度漲跌幅目標](https://yintsun66-tech.github.io/price-action-atlas/#read/licensed-measured-move) | 11 月下旬的突破，量前一波得 2,440，量整理區高度得 2,340，後來最高 2,350 |
| [威科夫圖式與未決](https://yintsun66-tech.github.io/price-action-atlas/#read/wyckoff-template-uncertainty) | 前五點用到 12/22 的真實收盤；點數圖由收盤價重畫；投射 180 元、每股風險 70 元、成本約 13.6 元 |
| [支撐與壓力](https://yintsun66-tech.github.io/price-action-atlas/#read/licensed-support-resistance) | 觀察區 1,970–2,000，記錄 12/11、12/15、12/16 三次測試 |
| [型態實驗簿](https://yintsun66-tech.github.io/price-action-atlas/#read/practice-pattern-laboratory) | 上緣 2,160：12/18 只有最高價越過，12/21 收盤越過，12/22 收回 |
| [看盤工作區](https://yintsun66-tech.github.io/price-action-atlas/#read/brooks-workspace-routine) | 補上除息還原價 2,113 與 2,120，以及同一天兩個版本的成交股數 |
| [流動性說法](https://yintsun66-tech.github.io/price-action-atlas/#read/ict-liquidity) | 前高 2,160 與 12/18 的 K 棒；80 張的成交分類是假設 |

重畫 9 張圖，總數仍是 125 張。兩篇授權節譯的英文原文與中文譯文沒有改動。

量度目標與點數圖的格值是看過行情後選的，用來示範算法，不能估計到價機率。甲、乙兩條後續、買進、停損與成交分類都是假設。

## 還沒換的

| 類別 | 文章 | 說明 |
| --- | --- | --- |
| 可以用日線換 | 延續與反轉、價格預測、區間與整理、趨勢三種方向、先讀背景再讀訊號 | 例子仍是本站自編的折線 |
| 只能換價位 | Footprint 與 Delta、吸收假說、DOM 與熱力圖的其餘各節 | 逐筆與掛單沒有公開資料，數量仍要標為假設 |
| 不適用 | 微台契約與切棒、成交筆數圖、微台與 BTC 的適用情境 | 內容是期貨或加密貨幣的規格 |
| 不是股價 | 機率、勝率樣本數、研究登記等統計題 | 維持原例 |

## 數量

本批沒有新增或重新查核英文來源。英文來源 2,522 筆、整理圖 125 張、社群選讀 65 篇、62 篇教材與 18 篇主線入口都不變。
