# 第 135 批｜更正圖片說明，補齊測驗與導讀圖

2026-12-23（台北時間）。生成器為 `scripts/build-content-batch135.cjs`，導讀為 `scripts/reading-guides-batch135.json`，圖由 `scripts/tsmc-figures-batch135.cjs` 畫出。

## 更正

第 126 到 134 批陸續把整理圖換成台積電真實股價，但引用這些圖的地方沒有一起改：

- 38 張選讀卡的替代文字與圖說還寫「合成」「本站自編 25000 至 25120 區間」等舊內容。現在由 `scripts/real-price-batch.cjs` 的 `syncCardFigures` 從圖的紀錄帶入，每次換圖都會一起更新。
- 首頁寫「所有圖均為合成教學」，已改成股價圖用台積電真實日線、假設另外標明。
- 首頁四流派對照的文字還寫 99、104、115，已改成同一張圖的 2,000、2,020、2,195。
- 「本輪」「本批」看不出是哪一天，改成確切日期或「查核時」。

## 改了哪些文章

| 文章 | 內容 |
| --- | --- |
| [交易心理](https://yintsun66-tech.github.io/price-action-atlas/#read/brooks-psychology-audit) | 新增兩題測驗；四筆裡符合與不符合計畫的淨結果都是 ＋1 |
| [價格預測](https://yintsun66-tech.github.io/price-action-atlas/#read/licensed-price-forecasting) | 新增兩題測驗；五天平均差 92.7 元，要和同樣 23 天的 53.3 元比 |
| [先讀背景，再讀訊號](https://yintsun66-tech.github.io/price-action-atlas/#read/practice-context-hypothesis) | 新增兩題測驗；收盤當下知道什麼，兩個例子能不能下結論 |
| [看圖筆記](https://yintsun66-tech.github.io/price-action-atlas/#read/louie-chart-notes) | 導讀圖改成 12/21 收 2,195 與四欄內容 |
| [等待與取消](https://yintsun66-tech.github.io/price-action-atlas/#read/louie-wait-cancel) | 導讀圖改成候選 A、B 的時間與價格 |
| [交易計畫](https://yintsun66-tech.github.io/price-action-atlas/#read/practice-plan-not-stop-only) | 導讀圖改成甲、乙兩個計畫的真實日線 |

重畫 3 張圖，總數仍是 129 張。62 篇教材現在每篇都有例題、反例、自測與附理由的測驗。

## 數量

本批沒有新增英文來源。英文來源 2,531 筆、社群選讀 69 篇、62 篇教材與 18 篇主線入口都不變。
