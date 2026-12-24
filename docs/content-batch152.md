# 第一百五十二批｜TradingView 的兩份對照統計（2026-12-24，v1.114.0）

生成器為 `scripts/build-content-batch152.cjs`，圖由 `scripts/study-figures-batch152.cjs` 畫出，實讀紀錄為 `scripts/zh-core-source-reviews-112.json`，選讀卡為 `scripts/community-batch152.json`。

## 來源

- algolego〈Order Block (OB) Statistics: Real Win Rate vs Random Levels〉，2026-08-17。
- ForexCracked〈Wyckoff Spring and Upthrust + False Breakout Rate〉，2026-12-12。

TradingView 在 v1.112.0 時沒有取得開啟的許可，v1.112.1 時使用者拒絕；之後使用者允許，才用瀏覽器開啟。只讀公開說明文字，沒有登入、沒有看程式碼、沒有執行指標。

## 新增的內容

- `ict-event-rates`〈勝率 54%，為什麼可能比隨便進場差？〉：台積電 26 天裡，隔天收高 12 天、收低 13 天、一樣 1 天，用來示範做多與做空的基準不同。天數和 `ict-liquidity` 第十節用的相同。
- `bp2-failed-breakout`〈剛收在區間外，和收得很遠，哪個容易跌回來？〉：11/30 前面只有 10 天可以算平均真實波幅，正文有寫明；12/21 用 14 天。測驗設成最後一根揭露後才出現，符合這篇逐步練習的規則。
- `wyckoff-spring`〈挑出最好的一組彈簧規則〉補一段：21% 對 21%。

## 數字的來源

- 「和 50% 比」的差由本站計算；「和對照比」的差照作者公布的數字。
- 作者沒有在摘要列出四分之一到一倍 ATR 的收回比例，所以圖上只有三個距離，台積電的兩個例子也沒有對應的比例。
