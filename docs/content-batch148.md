# 第一百四十八批｜五個常見說法的對照檢查（2026-12-24，v1.112.0）

生成器為 `scripts/build-content-batch148.cjs`，圖由 `scripts/study-figures-batch148.cjs` 畫出，實讀紀錄為 `scripts/zh-core-source-reviews-110.json`，選讀卡為 `scripts/community-batch148.json`。

## 新增的五節

| 文章 | 問題 | 依據 |
| --- | --- | --- |
| `wyckoff-spring` | 挑出最好的一組彈簧規則，後來還有用嗎？ | MQL5 部落格的黃金測試；台積電日線 |
| `ict-liquidity` | 掃過前高再收回，比隨便進場好嗎？ | TradingEdge Journal、Backtrial、Holdout；台積電日線 |
| `flow-depth` | 畫面上的掛單，最後有多少成交？ | 美國證券交易委員會 2013 年兩份統計 |
| `flow-footprint` | 背離警示響了，條件真的寫對了嗎？ | Sierra Chart 支援板 86830；假設的四根棒 |
| `pp2-signal-gap` | 等拉回再買比較便宜，代價是什麼？ | Brooks 討論區；台積電日線 |

## 由日線算出的數字（11/13 到 12/22，28 天）

- 彈簧：當天最低價低於前 N 天最低價，收盤高於那個價位，而且隔天有資料。N＝3、5、8、10 時各有 3、2、3、1 次；隔天收更高的都只有 12/16。
- 掃過前高：最高價高於前一天最高價，收盤不高於它。26 天裡有 4 天，隔天收低 2 天；全部 26 天隔天收低 13 天。
- 強勢棒：收盤高於開盤，而且高於當天高低的中點。共 9 天。限價掛在中點，不在檔位上就往上取一檔；開盤已低於限價時，以開盤價計。限價買到 4 天，突破買進碰到價位 7 天。
- 12/10 是除息日，每股 7 元，加回去之後仍收得較低。

## 本站自己的判讀

Sierra Chart 86830 裡，客服的公式和提問者的定義方向不同，這是本站對照原文後的看法，討論串沒有人提到；文章和來源紀錄都有註明。客服查到的原因是磚形圖。

## 來源的限制

- MQL5、TradingEdge Journal、Backtrial、Holdout、StatOasis 都在販售或推廣自己的產品，本站沒有另外核對原始資料。
- 各家的商品、週期、定義不同，數字不能互相比較。
- SEC 的統計是 2013 年的美股，不能套到台股或期貨。

## 去重、略過與失敗

- Cont、Kukanov、Stoikov 的委託流失衡論文第 133 批已收錄，不重複。
- Backtrex 的勝率文章沒有對照組，略過。
- Dcard 一篇拆解台指期高勝率策略的文章拒絕讀取（403）。
- TradingView 需要使用者在電腦上允許才能開啟，這次沒有人在場；〈Order Block (OB) Statistics: Real Win Rate vs Random Levels〉列為下次優先閱讀。
- 沒有再嘗試 Reddit 與 PTT，前幾次的失敗紀錄仍然有效。
