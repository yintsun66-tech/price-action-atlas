require('./build-content-batch116.cjs');

const fs = require('node:fs');
const path = require('node:path');
const reviews = require('./zh-core-source-reviews-90.json');
const file = path.join(__dirname, '../dist/reading/content-updates.json');
const log = JSON.parse(fs.readFileSync(file, 'utf8'));
const date = '2026-12-15';
const entry = {
  id:'content-batch117-20261215', collected:date, updated:date, timezone:'Asia/Taipei',
  description:'來源索引可按查核日排序，補上量度漲跌幅的來源選讀及官方單元介紹。',
  articles:[], referencedArticles:['licensed-measured-move'], sources:reviews.map(review => review.url),
  notes:['兩筆既有選段摘要、一筆新社群來源選段摘要和一筆公開單元介紹。'],
};
log.batches = [entry, ...log.batches.filter(item => item.id !== entry.id)];
fs.writeFileSync(file, JSON.stringify(log, null, 2) + '\n');
