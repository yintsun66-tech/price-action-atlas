// Ten of the densest lessons reworded in shorter sentences; every fact and limit was compared with the earlier text.
require('./build-content-batch139.cjs');

const {applyRealPriceBatch} = require('./real-price-batch.cjs');
const plain = '正文改寫成較短的句子，數字、日期、條件與限制都和改寫前逐節對照過。';

applyRealPriceBatch({
  batch:140, date:'2026-12-24', stamp:'20261224', figures:{},
  notes:{
    'flow-footprint':plain,
    'flow-depth':plain + '開頭的表原本寫 A、B，改成和圖一樣的甲、乙；相關閱讀裡過期的價格 106 改為 2,215。',
    'flow-absorption':plain,
    'ict-liquidity':plain,
    'ict-structure':plain,
    'ict-fvg':plain + '一題測驗沒寫是哪一份紀錄，已補上。',
    'pp2-time-exit':plain,
    'pp2-intrabar-path':plain,
    'pa3-stop-execution':plain,
    'wyckoff-spring':plain + '一題測驗原本只寫「第六根」，改成實際日期。',
    'brooks-order-intent':'部分成交一節和委託簿那篇用同一題，文字一起改短，數字不變。',
  },
  description:'把十篇句子最擠的教材改寫成較短、較白話的句子，並逐節和改寫前的版本對照，確認事實、數字、條件與限制沒有少。',
  updateNotes:[
    '改寫訂單流三篇、ICT 三篇、回測成交兩篇、時間退出與 Spring，共十篇；內容、數字與來源不變。',
    '修正委託簿那篇的兩處不一致：表的 A、B 和圖的甲、乙不同，以及相關閱讀留著換股價之前的 106 元。',
    '新增改寫對照工具，列出每一節少掉的數字、英文名稱與限制語，再由人對照原文。',
    '用同一支工具回頭檢查 v1.90.1 的全站改寫：62 篇沒有少掉數字或名稱；限制語變少的 38 節逐句讀過，只有一句說得比原文肯定，而那句在換成台積電例子時已經重寫。',
    '這一批沒有新增來源或圖。',
  ],
});
