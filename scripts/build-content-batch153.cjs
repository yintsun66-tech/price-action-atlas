// "Stop" used for entries is no longer called a stop loss, one Chinese name per term, and the openings of 25 lessons in shorter paragraphs.
require('./build-content-batch152.cjs');

const {applyRealPriceBatch} = require('./real-price-batch.cjs');
const opening = '開頭導讀改寫成較短的句子並分段，數字、條件與限制不變。';
const lessons = Object.keys(require('./reading-guides-batch153.json')).filter(id => id !== 'pp2-signal-gap');

applyRealPriceBatch({
  batch:153, date:'2026-12-24', stamp:'20261224', figures:{}, sources:[],
  notes:{
    ...Object.fromEntries(lessons.map(id => [id, opening])),
    'pp2-signal-gap':'更正譯名：討論串裡的「stop entry」是觸發式進場，不是停損單。',
    'practice-risk-in-r':'更正譯名：「stop entry」改為觸發式進場。' + opening,
    'ict-liquidity':'期貨的「tick」改寫成最小跳動，不再用台股的「檔」。',
    'louie-context-pairs':'兩處用詞改成和其他文章一致的「停損」「回檔」。',
  },
  description:'更正「stop entry」的譯名、統一八個術語的中文名稱，並改寫多篇文章的開頭導讀。',
  updateNotes:[
    '更正：v1.111.0 與 v1.112.0 新增的內容，把進場用的「stop entry」寫成「停損單進場」。它的用途是進場，已改為「觸發式進場（stop entry）」，包括兩篇文章、兩張選讀卡與兩筆來源摘要。',
    '後續延續、開高低收、彈簧、偷看未來偏誤、逐單委託資料、失效條件、對帳、觸發，八個術語在不同文章原本有不同的中文名稱，現在一致。',
    '開頭導讀支援分段；依句子長度排序，改寫排在前面的各篇。',
  ],
});
