require('./build-content-batch68.cjs');
const fs = require('node:fs');
const path = require('node:path');
const reviews = require('./zh-core-source-reviews-42.json');

const dist = path.join(__dirname, '../dist');
const updatesFile = path.join(dist, 'reading/content-updates.json');
const updates = JSON.parse(fs.readFileSync(updatesFile, 'utf8'));
const entry = {
  id: 'content-batch69-20261211',
  collected: '2026-12-11',
  updated: '2026-12-11',
  timezone: 'Asia/Taipei',
  description: '補齊紐約時段來源，新增圖表顯示與腳本判定的反例及自測。',
  articles: [],
  referencedArticles: ['ict-liquidity'],
  sources: reviews.map(review => review.url),
  notes: ['來源的實讀範圍、去重與日期說明見 docs/content-batch69.md。'],
};
updates.batches = [entry, ...updates.batches.filter(batch => batch.id !== entry.id)];
fs.writeFileSync(updatesFile, JSON.stringify(updates, null, 2) + '\n');

const articleFile = path.join(dist, 'reading/articles/ict-liquidity.json');
const article = JSON.parse(fs.readFileSync(articleFile, 'utf8'));
const pineReview = reviews.find(review => review.resourceId === 'source-b69-pine-time');
article.sources = article.sources.filter(source => source.url !== pineReview.url);
article.sources.push({
  title: pineReview.sourceTitleZh,
  originalTitle: pineReview.sourceTitle,
  url: pineReview.url,
  author: pineReview.authorConfirmed,
  language: '英文',
  checked: pineReview.checked,
  access: '公開文字',
  scope: pineReview.readScope,
  license: '摘要與連結。全文重刊授權未確認。',
});

const section = article.sections.find(item => item.heading === '三、紐約時段必須隨日期轉換');
const example = '進階｜以對照表所列的 2026-12-02 為例，紐約 09:30、UTC 14:30 與台北 22:30 是同一瞬間。把 TradingView 的顯示時區改成台北，只會改變時間標籤。用 Pine Script 判定時段時，仍須核對腳本的時區參數。';
const counterexample = '反例｜腳本把 09:30 設在固定 UTC−4，十二月會選到 UTC 13:30，也就是台北 21:30。即使圖表已顯示台北時間，仍會早一小時。將腳本的時段時區設為 America/New_York，再拿原圖及表格的夏令 21:30、標準時間 22:30 各核對一次。實際可交易時段另看商品交易日曆。';
section.paragraphs = [...section.paragraphs.filter(paragraph => !/^(進階|反例)｜/.test(paragraph)), example, counterexample];

const quiz = {
  question: '2026-12-02 的腳本以固定 UTC−4 解讀「09:30」。只把圖表顯示改成台北，會選到哪個時間？',
  choices: ['台北 21:30，腳本條件沒改', '台北 22:30，因為圖表顯示台北時間', '台北 09:30，因為腳本會使用圖表的時區'],
  answerIndex: 0,
  explanation: '固定 UTC−4 的 09:30 對應 UTC 13:30，也就是台北 21:30。若指定 America/New_York，冬季 UTC−5 的 09:30 才對應台北 22:30。',
};
article.caseQuiz = [...article.caseQuiz.filter(item => item.question !== quiz.question), quiz];
article.revision = entry.updated;
fs.writeFileSync(articleFile, JSON.stringify(article, null, 2) + '\n');
