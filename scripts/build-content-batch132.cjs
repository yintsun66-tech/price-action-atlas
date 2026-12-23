// Wording pass on the Chinese display layer, and the seventh group of lessons on real TSMC (2330) prices.
// The display rules live in dist/chinese.js; the sentences were edited directly in dist/reading/articles/*.json,
// dist/reading/community.json, dist/media/catalog.json, dist/index.html and the reading guides.
require('./build-content-batch131.cjs');

const {applyRealPriceBatch} = require('./real-price-batch.cjs');
const wording = '用詞校正：先寫中文譯名並附英文，講解英文用詞的句子保留英文原詞；數字與結論不變。';
const lessons = ['bp2-breakout-followthrough', 'bp2-failed-breakout', 'bp2-range-location', 'bp2-reversal-evidence', 'bp2-second-entry', 'bp2-trend-channel', 'brooks-breakout-test', 'brooks-order-intent', 'brooks-psychology-audit', 'brooks-pullback-language', 'brooks-scalp-math', 'flow-absorption', 'flow-depth', 'flow-footprint', 'ict-event-rates', 'ict-fvg', 'ict-structure', 'licensed-continuation-reversal', 'licensed-price-forecasting', 'licensed-range-consolidation', 'licensed-trends', 'pa3-anti-playbook', 'pa3-label-consistency', 'pa3-podcast-to-hypothesis', 'pa3-research-register', 'pa3-stop-execution', 'pa3-winrate-uncertainty', 'pp2-intrabar-path', 'practice-journal-before-after', 'practice-replay-evidence', 'school-market-fit', 'school-same-chart', 'school4-comparison', 'wyckoff-cycle', 'wyckoff-effort', 'wyckoff-spring'];
applyRealPriceBatch({
  batch:132, date:'2026-12-23', stamp:'20261223',
  titles:{'licensed-continuation-reversal':['延續與反轉型態：逐句翻譯 suggest 的原意', '延續與反轉型態：逐句翻譯「suggest」的原意']},
  figures:require('./tsmc-figures-batch132.cjs').figures,
  notes:{
    'licensed-measured-move':'量度目標改用台積電 11 月下旬的突破：量前一波得 2,440，量整理區高度得 2,340，後來最高 2,350。譯文沒有改動。',
    'wyckoff-template-uncertainty':'前五點改用台積電到 12/22 的真實收盤價，後續兩條仍是假設；點數圖用真實收盤價重畫，投射、報酬與風險重算。',
    'licensed-support-resistance':'觀察區改為 1,970–2,000，記錄 12/11、12/15、12/16 三次測試。譯文沒有改動。',
    'practice-pattern-laboratory':'上緣改為 2,160：12/18 只有最高價越過，12/21 收盤越過，12/22 收回。',
    'brooks-workspace-routine':'補上兩個真實的對帳例子：除息還原價，以及當天下午與隔天清晨的成交股數。',
    'ict-liquidity':'前高的例子換成 12/10 的 2,160 與 12/18；80 張的成交分類標明是假設。',
    ...Object.fromEntries(lessons.map(id => [id, wording])),
  },
  description:'修正中文顯示層把英文用詞換錯的句子，並把第七組六篇的例子換成台積電（2330）真實日線：量度目標、點數圖、支撐與壓力、型態實驗簿、看盤工作區、流動性說法。',
  updateNotes:[
    '修正：講解英文單字的句子先前會被整句換成中文，例如「may 最合適的翻法是？」顯示成「可能最合適的翻法是？」，有一題因此先露出答案。現在引號裡的英文、已附中文的英文與沒有完整譯名的書名都保留原文。',
    '修正：首頁「趨勢 Trends」顯示成「趨勢趨勢」、「Main 版課綱」顯示成「主課程版版課綱」；要照抄的時區設定 America/New_York 不再被翻譯。',
    '量度目標與點數圖的例子是看過行情後選的，用來示範算法，不能估計到價機率。',
    '甲、乙兩條後續、買進、停損與成交分類仍是假設。本批沒有新增或重新查核英文來源。',
  ],
});
