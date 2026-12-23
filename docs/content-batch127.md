# 第 127 批｜例子換成台積電真實股價（第二組八篇）

2026-12-23（台北時間）。接續第 126 批，把需要連續多根棒的八篇換成台積電（2330）真實日線。生成器為 `scripts/build-content-batch127.cjs`，導讀為 `scripts/reading-guides-batch127.json`，圖由 `scripts/tsmc-figures-batch127.cjs` 依資料檔畫出，共用繪圖工具為 `scripts/tsmc-chart-kit.cjs`。本批沒有新增英文來源。

## 歷史日線怎麼取得

`dist/reading/tsmc-2330-daily.json` 由 2 根擴充為 28 根：2026-11-13 至 12-22 每個交易日。

| 項目 | 內容 |
| --- | --- |
| 原始資料 | 臺灣證券交易所「上市個股日成交資訊」，[政府資料開放平臺 11549](https://data.gov.tw/dataset/11549)，政府資料開放授權條款第 1 版，允許再散布 |
| 11/13 至 12/21 | 官方入口只留最新一天。過去的檔案取自公開存檔 [tw-market-opendata-daily](https://github.com/johnsophia-hub/tw-market-opendata-daily)，它只收開放資料端點，保存原始位元組與採集時間 |
| 核對 | 27 份檔案的 SHA-256 都和檔名相符；11/23 至 12/21 的 21 天另與 [twdaytrade-data](https://github.com/mikru1688/twdaytrade-data) 逐欄比對，全部相同；漲跌價差逐日相接，只有除息日例外。檔案清單在 `scripts/tsmc-2330-provenance.json` |
| 除息 | 12-10 除息，每股現金股利 7 元。價格未還原，當天漲跌價差欄為 0 |

評估過、沒有採用的來源：

- 台積電 ADR（NYSE: TSM）的日線可以向 Twelve Data 取得，但它的[條款](https://twelvedata.com/terms)與[個人方案說明](https://twelvedata.com/pricing)只允許個人或內部使用，在公開網站顯示需要商業方案，所以沒有用在本站。
- 證交所網站查詢頁的歷史月份仍不能用程式下載，理由見第 126 批。

## 改了哪些文章

| 文章 | 內容 |
| --- | --- |
| [突破後的兩根棒](https://yintsun66-tech.github.io/price-action-atlas/#read/bp2-breakout-followthrough) | 11/30 突破 2,180 後留在外側，12/21 突破 2,165 後隔天收回。內包棒、成交量與三日均線也改用同一段日線 |
| [突破失敗的三個層次](https://yintsun66-tech.github.io/price-action-atlas/#read/bp2-failed-breakout) | 11/30 至 12/22 共 17 根逐根練習。反向候選改用 12/11 跳空後的開盤價 2,010 計算。自測題改成揭露到當天才出現 |
| [區間的邊緣與中段](https://yintsun66-tech.github.io/price-action-atlas/#read/bp2-range-location) | 區間 1,970 至 2,350，兩側各測過兩次。兩個候選後來都碰到停損價，文中寫明 |
| [緊通道與寬通道](https://yintsun66-tech.github.io/price-action-atlas/#read/bp2-trend-channel) | 12/16 至 12/21 與 11/23 至 12/02 兩段上行，比較回落 0 元、20 元與 210 元 |
| [第二次進場怎麼數](https://yintsun66-tech.github.io/price-action-atlas/#read/bp2-second-entry) | 12/04 第一次、12/10 第二次觸發，隔天跳空後第二次也失敗 |
| [獲利了結還是趨勢反轉](https://yintsun66-tech.github.io/price-action-atlas/#read/bp2-reversal-evidence) | 12/02 之後的三個階段；帳戶對照用三個真實開盤價 |
| [突破之後怎麼讀](https://yintsun66-tech.github.io/price-action-atlas/#read/brooks-breakout-test) | 12/18、12/21、12/22 三根，兩個上緣 2,105 與 2,160 |
| [回檔、反轉與第二次嘗試](https://yintsun66-tech.github.io/price-action-atlas/#read/brooks-pullback-language) | 同一組三根；計數例用 12/11 最高價 2,035 當門檻 |

重畫 20 張圖，總數仍是 125 張。文章 ID、標題與網址不變。

## 判斷與限制

- 真實：開高低收、成交股數、漲停價、除息日。假設：買進、停損、帳戶、委託與回報時間，文中與圖上都寫明。
- 條件多半是看過走勢後才編寫的，是教學例，不是事前預測。八篇共用同一段 28 天的行情，不能當成互相獨立的證據。
- 圖題與敘述不寫「主力」等日線看不出來的原因。
- 逐步練習的日期標籤在窄畫面會隔幾根顯示一次；最新一根的完整日期在圖下方。

## 還沒換的

停損觸發、跳空、時間退出、棒內路徑、多週期、FVG、市場結構、威科夫、流派比較、看圖筆記與社群選讀等篇仍有合成例。訂單流幾篇的逐筆與掛單沒有公開來源，只能把價位換成真實價格，數量仍標為假設。
