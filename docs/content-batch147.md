# 第一百四十七批｜加碼、篩選條件與待讀清單（2026-12-24，v1.111.0）

生成器為 `scripts/build-content-batch147.cjs`，圖由 `scripts/study-figures-batch147.cjs` 從台積電日線算出，實讀紀錄為 `scripts/zh-core-source-reviews-109.json`，選讀卡為 `scripts/community-batch147.json`。

## 新增的兩節

- `practice-risk-in-r`〈停損移近之後，可以再加多少？〉：依據 Ali Moin-Afshari 2015-07-28 的文章。原文用 1% 算 4 點停損，每口 200 美元，本來可以算出 5 口；他用偶數口數，表上只有 4 口（0.8%）和 6 口（1.2%），所以取 4 口。「舊的停損沒有移會變成 1,350 美元」是本站補算，正文有註明。台積電的買賣與成交都是假設。
- `pa3-research-register`〈加到第三個條件，隔天全漲，可以用了嗎？〉：依據 Quant Systems 產品頁的使用說明（篩選後至少 100 個交易日、條件三到四個）。四個條件是本站為了練習挑的。11/24 整天只有一個價格，收盤等於中點，不算「收在中點之上」。

## 待讀清單的整理

原本「待讀的文章與網頁」1,103 筆，其中 1,043 筆是 Brad Wolff 的每日盤勢，另外 60 筆混在裡面看不出來。這次把 60 筆全部開過：

| 結果 | 筆數 |
| --- | --- |
| 寫成摘要（正文 2、部分 4、只有介紹 2） | 8 |
| 看過，沒有教學內容（入口、課程介紹、授權政策 24；書籍與評分 18） | 42 |
| 需要會員登入 | 1 |
| 打不開 | 9 |

打不開的九頁：Forex Peace Army、NexusFi、Wiley Online Library 兩頁拒絕讀取（403）；Goodreads 四頁回傳空白；Rayner Teo 一頁不存在（404）。沒有改用其他方式取得。

新增兩個狀態：

- `daily-note`：Brad Wolff 的每日盤勢，這一篇沒有讀。由網址與作者判斷。讀過的盤勢仍列在正文摘要。
- `no-lesson`：頁面開過，本文沒有講解交易方法。清單在 `scripts/source-access.json` 的 `entry-page` 與 `book-or-rating`。

以後新增的英文來源如果沒有讀，會列在 `pending`，數字不再被每日盤勢蓋過。

## 部分讀取的範圍

- Top Traders Unplugged 的逐字稿只讀前半，後半沒有逐字讀。
- Better System Trader 是主持人的整理文章，影片沒有看。
- Binance 文件只讀委託簿變動一節。
- Quant Systems 的 CAD Standard 頁只整理使用說明段落，沒有逐字核對全頁。
