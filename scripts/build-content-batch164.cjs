// The way through the site: next lesson on the learning map, one first step on the home page. This only records the change.
require('./build-content-batch163.cjs');

const {applyRealPriceBatch} = require('./real-price-batch.cjs');

applyRealPriceBatch({
  batch:164, date:'2026-12-24', stamp:'20261224', figures:{}, sources:[], notes:{},
  description:'讀完主線的一篇，會接到主線的下一篇；每個階段讀完，直接到練習與複習題。首頁改成只給一個起點，並用台積電 12/18 的真實走勢提問。',
  updateNotes:[
    '修正：主線十八篇裡，原本只有三篇的「下一篇」會到主線的下一篇，其他會跳到延伸閱讀或別的階段。',
    '修正：首頁「用在微台」的標題是深色字放在深色底上，看不見；手機頂端列從約 200 像素縮成 94，捲動後只留連結。',
    '移除首頁與閱讀庫的批次編號；內容與來源沒有變動。',
  ],
});
