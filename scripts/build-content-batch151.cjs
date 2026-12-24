// Number-heavy sentences split across 32 lessons, so that each sentence carries one relation.
require('./build-content-batch150.cjs');

const {applyRealPriceBatch} = require('./real-price-batch.cjs');
const plain = '把一句塞了很多數字的段落拆成短句，數字、條件與限制不變。';
const lessons = [
  'bp2-breakout-followthrough',
  'bp2-failed-breakout',
  'bp2-range-location',
  'bp2-second-entry',
  'bp2-trend-channel',
  'brooks-candle-evidence',
  'brooks-context-first',
  'brooks-psychology-audit',
  'brooks-scalp-math',
  'brooks-workspace-routine',
  'flow-footprint',
  'ict-fvg',
  'ict-liquidity',
  'ict-structure',
  'louie-context-pairs',
  'louie-replay-audit',
  'louie-wait-cancel',
  'pa3-bayes-evidence',
  'pa3-label-consistency',
  'pa3-podcast-to-hypothesis',
  'pa3-research-register',
  'pp2-closed-higher-frame',
  'pp2-intrabar-path',
  'pp2-signal-gap',
  'pp2-structural-stop',
  'pp2-target-trailing',
  'practice-risk-in-r',
  'practice-tick-time-transfer',
  'wyckoff-cycle',
  'wyckoff-effort',
  'wyckoff-spring',
  'wyckoff-template-uncertainty'
];

applyRealPriceBatch({
  batch:151, date:'2026-12-24', stamp:'20261224', figures:{}, sources:[],
  notes:Object.fromEntries(lessons.map(id => [id, plain])),
  description:'把 32 篇文章裡數字太擠的 79 段拆成短句，一句只講一件事；數字、條件與限制不變。',
  updateNotes:[
    '挑選方式：逐段計算句子長度與生硬用語，從最前面的約九十段裡，挑出拆開後會更好讀的 79 段。',
    '每一段都用工具和改寫前比對，沒有少掉數字、英文名稱或限制語。',
    '這一批沒有新增來源、圖或測驗。',
  ],
});
