# 第 128 批｜例子換成台積電真實股價（第三組八篇）

2026-12-23（台北時間）。生成器為 `scripts/build-content-batch128.cjs`，共用步驟在 `scripts/real-price-batch.cjs`，導讀為 `scripts/reading-guides-batch128.json`，圖由 `scripts/tsmc-figures-batch128.cjs` 畫出。資料檔沿用第 127 批的 28 根日線，沒有新增英文來源。

| 文章 | 內容 |
| --- | --- |
| [強勢訊號棒之後跳空](https://yintsun66-tech.github.io/price-action-atlas/#read/pp2-signal-gap) | 11/27 收 2,180，11/30 開 2,225：報酬風險比由 3.4 變成約 1.32；三個真實開盤用同一張含成本風險表判斷。平均 K 改用 12/16 |
| [突破後遲遲不走](https://yintsun66-tech.github.io/price-action-atlas/#read/pp2-time-exit) | 12/01 進場，第四根收 2,260，12/07 開盤 2,215 退出 |
| [同一根棒碰到停利又碰到停損](https://yintsun66-tech.github.io/price-action-atlas/#read/pp2-intrabar-path) | 11/25 的開高低收，兩種先後 |
| [看盤中影片時](https://yintsun66-tech.github.io/price-action-atlas/#read/practice-replay-evidence) | 與上一篇共用 11/25；四種證據用 12/22 範圍內的價格 |
| [固定目標與追蹤停損](https://yintsun66-tech.github.io/price-action-atlas/#read/pp2-target-trailing) | 逐日重算追蹤停損；11/27 與 12/01 進場，比較結果相反 |
| [停損觸發之後](https://yintsun66-tech.github.io/price-action-atlas/#read/pa3-stop-execution) | 12/11 跳空：市價退出約 2.31R，限價等待曾到約 3.08R |
| [從虧損案例建立拒絕清單](https://yintsun66-tech.github.io/price-action-atlas/#read/pa3-anti-playbook) | 11/30 距停損 95 元，超過 80 元上限而取消 |
| [第二次進場標記不一致](https://yintsun66-tech.github.io/price-action-atlas/#read/pa3-label-consistency) | 12/02 至 12/11 的盲標練習；一致率與 κ 的張數例不變 |

重畫 11 張圖，總數仍是 125 張。文章 ID、標題與網址不變。

## 判斷與限制

- 棒內先後、分鐘時間、委託與成交回報沒有公開資料，寫明是假設。限價等待的例子假設每天重送同一張委託，因為台股一般委託當天有效。
- 停損監看口徑一節原本比較最新成交價與標記價格，台股沒有標記價格，改為比較最新成交價與收盤價；Binance 的文件保留為其他市場的說明。
- 平均 K 以 11/13 為第一根起算。起算日不同，數值會略有差別。
- 固定目標與追蹤停損一篇中「一口與多口」一節沒有價格，維持期貨口數的說法。

## 還沒換的

FVG、市場結構、多週期、威科夫、流派比較、看圖筆記、授權節譯的自編例與社群選讀仍有合成例。
