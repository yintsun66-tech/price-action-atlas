// Real TSMC (2330) prices, fifth group: Wyckoff range and spring, the shared-path comparison, two community drills.
// The wording was edited directly in dist/reading/articles/*.json and scripts/reading-guides-batch130.json;
// prices come from dist/reading/tsmc-2330-daily.json.
require('./build-content-batch129.cjs');

const {applyRealPriceBatch} = require('./real-price-batch.cjs');
applyRealPriceBatch({
  batch:130, date:'2026-12-23', stamp:'20261223',
  figures:require('./tsmc-figures-batch130.cjs').figures,
  notes:{
    'community-failed-followthrough':'觀察窗練習換成台積電 11/25 至 12/11 的真實收盤：12/07 收回邊界後兩次收盤都沒有低於 2,100，12/11 才跌到 2,010，在窗口之外。',
    'community-three-bar-notes':'三根棒換成台積電 12/08 至 12/10：第三根盤中到 2,160，收在 2,110。',
    'wyckoff-spring':'跌破後返回的例子換成 12/16；縮量回測改用 11/20、11/23、12/16 三次測試 1,970 的真實低點與成交股數。',
    'wyckoff-cycle':'區間與撤回條件換成台積電 11/13 至 12/07；相對強弱改用台積電與 0050 的真實收盤。',
    'school-same-chart':'共用路徑換成台積電 12/07 至 12/22 的收盤價；「量」的例子改用成交筆數與成交股數。',
  },
  description:'第五組五篇的例子換成台積電（2330）真實日線：威科夫循環、Spring 與 UTAD、同一段行情四種解讀，以及兩篇社群選讀練習。',
  updateNotes:[
    '股價來自證交所「上市個股日成交資訊」，依政府資料開放授權條款第 1 版使用；資料檔為 reading/tsmc-2330-daily.json。相對強弱一節另取同一份資料的 0050 三天收盤。',
    '日線看不出交易者身分、主動買賣方向與掛單；文中的候選標籤都附撤回條件。',
  ],
});
