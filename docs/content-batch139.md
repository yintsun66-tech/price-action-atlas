# 第 139 批｜先寫規則的預測紀錄、手動補單、日線回放與處分效果

2026-12-24（台北時間）。生成器為 `scripts/build-content-batch139.cjs`，圖由 `scripts/tsmc-figures-batch139.cjs` 畫出，實讀紀錄為 `scripts/zh-core-source-reviews-103.json`，選讀卡為 `scripts/community-batch139.json`。

## 新增的章節

| 文章 | 內容 |
| --- | --- |
| [訪談筆記](https://yintsun66-tech.github.io/price-action-atlas/#read/pa3-podcast-to-hypothesis) | 先公開規則再讀 20 篇，能判定的只有 5 篇 |
| [人工篩選](https://yintsun66-tech.github.io/price-action-atlas/#read/practice-discretion-audit) | 手動補一筆，平均由 −5 元變成 ＋7.5 元 |
| [回放練習](https://yintsun66-tech.github.io/price-action-atlas/#read/practice-replay-evidence) | 日線分兩步揭開：先看開盤，再看整根棒 |
| [交易心理](https://yintsun66-tech.github.io/price-action-atlas/#read/brooks-psychology-audit) | 台灣散戶賣掉 35% 的賺錢部位、14% 的賠錢部位 |

## 第二次預測紀錄

規則寫在 [forecast-log-protocol.md](forecast-log-protocol.md)，挑句子的程式是 `scripts/forecast-log-select.cjs`。兩個檔案在 2026-12-24 07:34 推上 GitHub（提交 `e52ccc4`），之後才開始讀 2025 年 6 月的文章，讀完之後沒有再改。

| 判定 | 篇數 | 日期 |
| --- | --- | --- |
| 五個交易日內符合 | 4 | 6/5、6/11、6/13、6/27 |
| 沒有發生 | 1 | 6/10（價格在第七個交易日才碰到均線） |
| 無法核對 | 7 | 6/4、6/9、6/17、6/24、6/25、6/26、6/30 |
| 附條件 | 1 | 6/3 |
| 沒有可用的句子 | 7 | 6/2、6/6、6/12、6/16、6/18、6/20、6/23 |

無法核對的原因：6/4 在講已經走完的回落；6/9、6/17 說上方有賣方、下方有買方，後續文章沒有寫買賣方出現在哪裡；6/24、6/26 是「越……越可能」的比較；6/25 在講當天，後續文章沒有寫那天是哪一種；6/30 說會有第二段上漲，之後一路漲到 7/3，中間沒有回檔，看不出算不算第二段。

規則檔有兩個缺點，照實留著：

- 「怎麼報告」寫四類，實際上連同「沒有可用的句子」是五類。
- 6/20 原文漏了一個句點，程式把兩句併成一句，因為前半句有 hopeful 而跳過；其實後半句是可以判定的說法。

判定由 AI 協助做一次，沒有第二人複核，也沒有另外查行情。這是練習怎麼記預測，不是作者的準確率或績效。第一次（2026 年 9 月）與這一次的規則不同，不合併計算。

## 採用來源

- Brad Wolff 盤勢 25 篇：2025 年 6 月 20 篇、7 月 5 篇。書面文字全部讀過；影片與圖表未看。
- [Shu、Yeh、Chiu、Chen｜Who Are Reluctant to Realize Their Losses?](https://scholars.lib.ntu.edu.tw/bitstreams/17dfa8c5-9232-442a-b2b7-7aad46e9da60/download)：臺大典藏的作者稿，讀第一到五節與表 2。文件沒有標示發布日。摘要與內文的交易筆數不一致，本站沒有引用筆數。
- Sierra Chart 支援板三串：[106716](https://www.sierrachart.com/SupportBoard.php?ThreadID=106716)、[43739](https://www.sierrachart.com/SupportBoard.php?ThreadID=43739)、[16153](https://www.sierrachart.com/SupportBoard.php?ThreadID=16153)，都是全串。

## 取得失敗

- 政大典藏的「Is the Aggregate Investor Reluctant to Realise Losses?」連線中斷。
- 人工判斷與公式比較的統合分析（Grove 等，2000），明尼蘇達大學兩頁與 PubMed 都沒有取得內容，所以沒有引用它的數字。

## 用詞

首頁與四篇文章還留著的「既有專案」「共同驗收」「分開驗收」「本引擎」「實盤提示」改成一般說法，並加上測試。

## 數量

英文來源由 2,547 筆增為 2,551 筆。正文摘要由 132 筆增為 161 筆，待讀由 2,170 筆降為 2,145 筆。整理圖由 141 張增為 145 張，社群選讀由 80 篇增為 83 篇。62 篇教材與 18 篇主線入口不變。
