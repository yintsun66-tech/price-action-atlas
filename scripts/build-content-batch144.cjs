// The home page opens with its reference sections closed and says plainly what each one holds. No lesson changes.
require('./build-content-batch143.cjs');
const {applyRealPriceBatch} = require('./real-price-batch.cjs');

applyRealPriceBatch({
  batch:144, date:'2026-12-24', stamp:'20261224', figures:{}, notes:{},
  description:'首頁下方的十二個專區預設收合，需要時再展開；標題改成直接說內容；說明例子用的是台積電真實日線。教材內容沒有改。',
  updateNotes:[
    '手機上的首頁由約 91,000 像素縮短為約 18,000 像素。點連結、從導覽進入或列印時，對應的專區會自動展開。',
    '連到某一張選讀卡時，只多顯示那一張，不再把全部卡片展開。',
    '首頁開頭原本寫「為微台日內研究」，但教材的股價例子已經換成台積電日線，改成和內容一致。',
    '拿掉「原有」「沿用」這類編輯過程的說法。',
  ],
});
