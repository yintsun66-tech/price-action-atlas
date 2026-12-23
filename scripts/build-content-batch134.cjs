// Ninth group of lessons on real 2330 prices: the last five whose worked examples were invented prices.
require('./build-content-batch133.cjs');

const {applyRealPriceBatch} = require('./real-price-batch.cjs');
applyRealPriceBatch({
  batch:134, date:'2026-12-23', stamp:'20261223',
  figures:require('./tsmc-figures-batch134.cjs').figures,
  notes:{
    'licensed-trends':'例子與圖改用台積電 11/20 到 12/08 的收盤價，逐日確認高點與低點，並標出描述在 12/07 結束。譯文沒有改動。',
    'licensed-range-consolidation':'例子與圖改用台積電上緣 2,230：11/30 越過、12/01 連續兩天、12/07 收回。譯文沒有改動。',
    'licensed-continuation-reversal':'兩段真實的上漲後整理：11/25 到 11/27 之後向上，12/01 到 12/04 之後向下。譯文沒有改動。',
    'licensed-price-forecasting':'預測誤差改用台積電 12/21、12/22，另加 27 次的平均誤差，和五天平均的預測比較。譯文沒有改動。',
    'practice-context-hypothesis':'兩根同樣多 70 元的收盤改用台積電 12/17 與 12/21，並附上隔天的結果。',
  },
  description:'第九組五篇的例子換成台積電（2330）真實收盤價：趨勢三種方向、區間與整理、延續與反轉、價格預測、先讀背景再讀訊號。',
  updateNotes:[
    '用過去五天平均預測隔天收盤，23 次平均差 92.7 元；直接猜「和今天一樣」只差 53.3 元。只有一檔股票、一個多月，不能推論到其他時候。',
    '延續與反轉、背景兩篇各用兩個真實例子，是本站挑選的，估不出機率。',
    '授權節譯的英文原文與中文譯文沒有改動。本批沒有新增英文來源。',
    '仍用非股價資料的文章：微台契約與切棒、成交筆數圖、微台與 BTC 的適用情境，以及機率與統計題。',
  ],
});
