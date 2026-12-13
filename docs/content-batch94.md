# 2026-12-13｜紐約重複時刻與跳時

## 教材

- ICT 時段教材新增 2026-11-01 的紐約 01:30。夏令與標準時間兩次對應 UTC 05:30／06:30、台北 13:30／14:30。匯入裸字串時保留待核對，不能因相同的當地時間標籤去重。
- 切棒教材新增 2026-03-08 的紐約跳時。01:50 到 03:00 在 UTC 與台北都只經過十分鐘。沒有對應瞬間的當地 02:10 應標時刻無效，一分鐘資料在 UTC 軸實際缺筆時仍須回報。未改動交易系統輸入、日盤或結算規格。
- 兩組例題用 IANA 時區資料驗算日期、時間差及連續十分鐘。圖解中的時間是教學組合，沒有輸入實際行情。兩篇保留舊文章 ID、原圖、筆記格式與既有來源日期。

## 採用與實讀

- Python 官方 zoneinfo 文件，實讀 fold、UTC 轉區域及時區資料來源段落。動態頁未標該段發布或修訂日期。[英文原文](https://docs.python.org/3/library/zoneinfo.html)
- Alexander Belopolsky、Tim Peters 的 PEP 495。原頁標建立 2015-08-02，實讀術語、建構及嚴格檢查，使用一個原句繁中對照及選段摘要。授權依文末公有領域說明。[英文規格](https://peps.python.org/pep-0495/)
- Sierra Chart 官方第 63 號支援文件。實讀切換時間章的圖表倒序與 UTC 選項，原頁最後修訂 2023-02-22。沒有執行 Sierra Chart 或量測平台資料。[英文原文](https://www.sierrachart.com/index.php?page=doc/helpdetails63.html)
- 重讀既有 NIST 夏令時間規定，核對 2026 日期與跳時／重複時段。未新增重複索引或重寫舊日期。[NIST](https://www.nist.gov/pml/time-and-frequency-division/popular-links/daylight-saving-time-dst)
- 繁中對照採用國家時間與頻率標準實驗室公開資料中臺灣與 UTC 的換算說明，未沿用該頁對未來閏秒政策的描述。頁面未標正文發布／修訂日。[繁中資料](https://www.stdtime.gov.tw/chrono/index_1_4.html)

## 略過與取得情況

- 實讀 Reddit 的 coolazr 發問及 Many-Pick5066、hakobpapazian 的回覆。討論有助辨認券商圖表時間的問題，但券商設定及樣本比率為發言者的主張，且不是本批對照的原始時鐘規則，因此不納入摘要。[公開討論](https://www.reddit.com/r/algotrading/comments/1vcmxit/confused_about_trading_sessions_dstbst_and_broker/)
- 因本次未能開啟電信典藏文物頁，未使用其搜尋擷取文字，臺灣時間改用已實讀的國家實驗室說明。採用各頁均取得指定正文。[未採頁](https://telecom.nstm.gov.tw/ArtifactDetail.aspx?sid=58)
- 查核日期為台北 2026-12-13。未新增 Brooks 課程引用或把這些時鐘例當作 ICT 官方交易時段。
