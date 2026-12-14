require('./build-content-batch110.cjs');

const fs = require('node:fs');
const path = require('node:path');
const reviews = require('./zh-core-source-reviews-84.json');
const dist = path.join(__dirname, '../dist');
const read = file => JSON.parse(fs.readFileSync(path.join(dist, file), 'utf8'));
const write = (file, value) => fs.writeFileSync(path.join(dist, file), JSON.stringify(value, null, 2) + '\n');
const date = '2026-12-14';
const rule = '沿用本篇合成圖，觀察窗固定為突破棒之後的兩根已收線棒。對向上突破，當棒高低涵蓋原上緣，且收盤嚴格高於原上緣，記一次回測守住；收盤嚴格低於原上緣則記當窗失敗。這兩欄依時間追加。等於邊界，兩個條件都不符合。';

const lessons = [
  {
    id:'bp2-failed-breakout', heading:'進階｜停在邊界，該填「還在觀察」還是「失敗」？',
    paragraphs:[
      rule,
      '原上緣為 110。第 4 棒收 112，先登記突破。第 5 棒低 109、收 110，雖然穿過這條線，收盤等於 110，所以兩欄都先留空。第 6 棒收 107，才在當窗登記時點與失敗。原始突破紀錄仍保留，第 7 棒在本題觀察窗外。',
      '對照 Brad Wolff 的 2025-01-03 日報。作者指出跌破十二月低點後，該棒收盤離開自己的低點，因而對下破的延續較保留；作者也明說強反轉還沒形成。閱讀時須保留「棒自身最低」與「前期低點」兩個基準。對照原文時，先找清楚比較的是哪條價線。',
    ],
    quiz:{
      afterBar:6, question:'第 5 棒穿過原上緣 110，收盤剛好也是 110。依本題規則如何登記？',
      choices:['已守住並提前結束','兩欄暫留空，仍等第 6 棒收線','已失敗，因最低曾小於 110'],
      answerIndex:1,explanation:'收盤等於 110，未嚴格高於或低於。到第 6 棒收 107 才登記本窗的失敗。',
    }, sourceReviews:[reviews[0],reviews[2]],
  },
  {
    id:'brooks-breakout-test', heading:'進階｜回測守住之後，可以同時留下失敗紀錄嗎？',
    paragraphs:[
      rule,
      '本題跟蹤小區間上緣 104。第 1 棒收 106。第 2 棒低 103、高 107，涵蓋上緣；收 105 仍在上方，記「第 2 棒回測守住」。第 3 棒收 101，在最後一根觀察棒記「失敗」。第 2 棒的早期事件仍留著。同一候選可同時有兩個欄位，但不是新增第二個候選。',
      'BotTradeLab 的公開工具另有自己的波幅緩衝，觀察期也不同。兩者共通處是按時點保存狀態。若只看到第 2 棒就失去後續資料，「是否於期限內失敗」應標未知。不要把一次守住當成最終結果或成交。Brad Wolff 的 2022-11-11 日報也將強突破後可能先整理與較長的續行預期分開。',
    ],
    quiz:{
      afterBar:3, question:'第 2 棒收 105 且高低跨過 104，第 3 棒收 101。兩個欄位怎麼記？',
      choices:['只留第 3 棒失敗，覆寫第 2 棒','第 2 棒守住，觀察立即停止','第 2 棒先守住，第 3 棒再標失敗'],
      answerIndex:2,explanation:'第 2 棒一度符合回測守住；第 3 棒仍在兩棒窗內，符合失敗。是同一候選的兩個事件。',
    }, sourceReviews:[reviews[1],reviews[2]],
  },
];
for (const lesson of lessons) {
  const file = 'reading/articles/' + lesson.id + '.json';
  const a = read(file);
  a.sections = [...a.sections.filter(section => section.heading !== lesson.heading), {
    heading:lesson.heading, paragraphs:lesson.paragraphs,
  }];
  a.caseQuiz = [...(a.caseQuiz || []).filter(item => item.question !== lesson.quiz.question), lesson.quiz];
  for (const review of lesson.sourceReviews) {
    if (a.sources.some(item => item.url === review.url)) continue;
    a.sources.push({
      title:review.sourceTitleZh, originalTitle:review.sourceTitle, url:review.url, author:review.authorConfirmed,
      language:'英文', published:review.published, checked:review.checked, access:review.evidence.accessMethod,
      scope:review.readScope + review.dateNoteZh, license:'本站繁中摘要與原文連結。',
    });
  }
  a.revision = date;
  write(file, a);
}
const log = read('reading/content-updates.json');
const entry = {
  id:'content-batch111-20261214', collected:date, updated:date, timezone:'Asia/Taipei',
  description:'在閱讀器內展開來源摘要，另用既有突破回放記錄回測與後續失敗。',
  articles:[], referencedArticles:lessons.map(lesson => lesson.id), sources:reviews.map(review => review.url),
  notes:['完成兩筆待讀日報與一則新來源選讀。查核及介面範圍見 docs/content-batch111.md。'],
};
log.batches = [entry, ...log.batches.filter(item => item.id !== entry.id)];
write('reading/content-updates.json', log);
