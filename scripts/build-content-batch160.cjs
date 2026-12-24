// 26 stiff paragraphs in four lessons, and a reading time that is counted from the lesson itself.
require('./build-content-batch159.cjs');

const {applyRealPriceBatch} = require('./real-price-batch.cjs');
const plain = '把較硬的長句拆短，改成比較口語的說法；數字、日期、條件與限制都保留。';

applyRealPriceBatch({
  batch:160, date:'2026-12-24', stamp:'20261224', figures:{}, sources:[],
  notes:Object.fromEntries(['pp2-signal-gap', 'ict-event-rates', 'wyckoff-cycle', 'practice-tick-time-transfer'].map(id => [id, plain])),
  description:'重新計算 62 篇的閱讀時間，分成主要內容與全文兩個數字；另改寫四篇文章的 26 段文字。',
  updateNotes:[
    '修正：原本標示的閱讀時間是早期手動填的，加了章節之後沒有更新。現在由建置程式依內容計算。',
    '挑選方式：依句子長度與生硬用語排序，從前 120 段裡，先改段數最多的四篇。',
    '略過：Babcock《高級技術分析》，內容以 1980 年代的系統測試報告為主，和本站主題重疊不多，先不採用。',
    '這一批沒有新增來源、圖或測驗。',
  ],
});
