# 2026-12-13｜停損的觸發價格與部分成交

保留停損圖的 100、96、94，另加標記價格 96.2 與最新成交價 94 共存的時點。結構停損保留 120 預算、兩口都在 95.4 的原例 132，另加分批成交的結果 146。統一原例的每口 20 為來回費用；成交偏差用成交價格計入，避免重複扣除滑價。

## 採用與複核

- Binance Developer Docs，實讀 USDⓈ-M 手冊 New Algo Order 的觸發價格來源和價格保護條件。網址已從舊章節入口轉到公開合併文件。未見個別發布或修訂日。僅以合成價格比對定義，未採用 App 預設值、未連接帳戶。[官方文件](https://developers.binance.com/en/docs/catalog/core-trading-derivatives-trading-usd-s-m-futures/api/rest-api/trade)
- Interactive Brokers，實讀 TWS 的 Execution 及費用欄位說明。未見發布或修訂日。指定的成交 ID 和更正規則適用該文件。未驗證接收順序，也未把原欄位移用至微台。[成交欄位](https://www.interactivebrokers.com/docs/tws-api/ref/execution) · [費用欄位](https://www.interactivebrokers.com/docs/tws-api/ref/commission-and-fees-report)
- 期交所繁體中文原文，複讀停損服務、限價碰到與尚未收到成交回報的三項問答。適用期交所的問答範圍；個別期貨商的實作未核實。原頁未標三項問答的發布或修訂日。[繁中原文](https://www.taifex.com.tw/cht/9/tradersQATrading)

## 略過與範圍

- 閱讀 Reddit 的停止單觸發來源討論。原帖為另一平台的假設案例，與官方文件所解決的問題相近。本批採用 Binance 文件及自編例。[公開討論](https://www.reddit.com/r/CryptoExchange/comments/1wajpid/a_stop_price_needs_a_trigger_source/)
- IBKR Campus 的 2026-11-11 專文由 Ankur Parikh 撰寫，實讀部分成交及更正段落。已由 IBKR 官方欄位頁交叉核對，採用官方來源；文章不當作券商規範或盈虧證據。[原作者專文](https://www.interactivebrokers.com/campus/ibkr-quant-news/order-states-and-partial-fills-on-the-ibkr-api-keeping-your-systems-view-of-each-order-in-step-with-the-account/)
- 所採與複讀正文均可取得，查核日為 2026-12-13。兩筆新增英文選段，期交所沿用既有網址。本文例子均為虛構成交及成本。

- 兩個 IBKR Campus 舊網域的欄位網址本次直開回傳 403。已在 Interactive Brokers 官方主網域開啟並實讀相同欄位，教材使用可取得的官方網址。
