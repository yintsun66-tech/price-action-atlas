# 第一百五十三、一百五十四批｜更正 stop entry 譯名（2026-12-24，v1.115.0）

生成器為 `scripts/build-content-batch153.cjs` 與 `build-content-batch154.cjs`，導讀為 `scripts/reading-guides-batch153.json`，圖由 `scripts/study-figures-batch154.cjs` 畫出，實讀紀錄為 `scripts/zh-core-source-reviews-113.json`。

## 更正

站內 `brooks-order-intent` 專門說明 stop 可能是進場、也可能是停損，不能都翻成停損。v1.111.0 與 v1.112.0 新增的內容卻把 stop entry 寫成「停損單進場」：

- `pp2-signal-gap`〈等拉回再買比較便宜〉、`practice-risk-in-r`〈停損移近之後〉
- 選讀卡 `brooks-forum-stop-or-limit`、`brooks-forum-good-entries`，以及同名的兩筆來源摘要

都改為「觸發式進場（stop entry）」。測試會檢查文章、導讀、選讀卡與來源摘要，不再允許「停損單進場」這類寫法。

另外：期貨的 tick 不再寫成台股的「檔」；Always In 依站內術語表改為「持續方向判斷」；「止損」「回調」改為站內一致的用詞。方方土影片原題有「回調」，照原題保留。

## 術語名稱

八個英文術語在不同文章原本有兩種以上中文名稱，已統一。replay 例外：一篇指逐步揭露歷史資料，一篇指錄影，意思不同，保留兩個名稱。測試會檢查。

## 開頭導讀

- 版面程式支援分段：導讀文字裡的換行會變成新的段落。
- 依句子長度與生硬用語排序，改寫排在前面的 25 篇。`check-rewrite.cjs` 現在也會比對只改導讀、沒有改文章檔的情況；這次沒有列出任何少掉的數字、名稱或限制。

## 新增的兩節

- `brooks-order-intent`〈想等突破才買，掛更高的限價單可以嗎？〉：Adam 的問題在討論串裡沒有人直接回答，答案是本站補的，正文有寫明。台積電的委託與成交是假設。官方課綱 32A「訂單」列為相關補讀；沒有看過課程影片。
- `flow-footprint`〈分類有八成是對的，量差會差多少？〉：論文只讀到公開摘要。張數與兩成錯誤都是假設，圖上有標示。

## 略過與沒有找到

- Brooks 討論區 beginners-and-trading-range、take-profit-in-trading-range、questions-for-limit-order-traders 三串都讀過，回覆只有一兩則，沒有可以核對的內容，沒有收錄。
- 搜尋台指期開盤區間突破的中文回測，只找到新聞與單日盤勢。
- Reddit 與 PTT 這次沒有再試。
