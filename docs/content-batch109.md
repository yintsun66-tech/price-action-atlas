# 2026-12-14｜機率分組、校準圖與布里爾分數

本批校讀「一根強棒如何改變看法」及「十四勝六敗代表什麼」。沿用原先各篇的例題，另加八筆合成候選及固定五棒期限。三套預測的平均都為 50%，用按機率分組觀察到的比例檢查校準，再另算二元布里爾分數。圖、答案與正文使用同一組 1／4、3／4、4／8；與作者日報的主觀機率分開。這八筆只用於核對算術，正式測試需要固定資格、取得時點及評估前基準。

## 來源及實讀範圍

- 實讀 scikit-learn 的機率校準、分箱與 Brier API 定義。兩頁首次發表日未核對，查核 2026-12-14。只摘要定義與限制，未執行套件、未轉載範例或圖；[校準文件](https://scikit-learn.org/stable/modules/calibration.html) 與 [Brier 文件](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.brier_score_loss.html)。
- 實讀 Joseph Capo 於 2026-06-07 發表的週報逐字稿，查核 2026-12-14。保留理想條件下 70%–75%、強長期多頭背景下約 50%–60% 的反轉估計。未核對樣本與可評分期限。原文署名區及逐字稿可核對作者，這是作者的公開行情分析，未標成 Al Brooks 課程或官方參數。[BTC 週報](https://www.brookstradingcourse.com/analysis/bitcoin-suffers-20-weekly-decline/)

## 略過與取得範圍

- 邀請制 AlphaPine 頁面實讀作者公開說明，含先觸哪一端、期限內兩端皆未觸與同棒順序未知。它的分數口徑不同，未與本題的單一二元事件混用。未取得或執行腳本。[TradingView 作者說明](https://www.tradingview.com/script/KqbrnYz5-First-Passage-Probability-Engine-AlphaPine/)
- ECMWF 文件讀取校準圖與小樣本警語。其內文將偏離對角線的圖示面積與 Brier 分數連在一起，本站以逐筆平方誤差定義計算。[ECMWF 指南](https://confluence.ecmwf.int/pages/viewpage.action?pageId=311146420)
- 繁中 PolyGuess 實讀報告的方法、排除條件及資料洩漏限制。限該站已結算市場，自述比較未重算，作方法查核的參考。尋找 PTT 同主題時未取得相符的可納教材原帖；Reddit 討論與 iT 邦幫忙候選只擷取到索引，原文頁開啟失敗。Sierra Chart 搜到百分位問答，未採為機率校準。[PolyGuess](https://polyguesstw.com/calibration) · [Reddit](https://www.reddit.com/r/AskStatistics/comments/nen8bp) · [iT 邦幫忙](https://ithelp.ithome.com.tw/m/articles/10418152) · [Sierra Chart](https://www.sierrachart.com/SupportBoard.php?Page=1&ThreadID=96677)
