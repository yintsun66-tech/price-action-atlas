require('./build-content-batch51.cjs');
const fs = require('node:fs');
const path = require('node:path');
const directory = path.join(__dirname, '../dist/reading');
const read = name => JSON.parse(fs.readFileSync(path.join(directory, name), 'utf8'));
const write = (name, value) => fs.writeFileSync(path.join(directory, name), JSON.stringify(value, null, 2) + '\n');

const date = '2026-12-04';
const articlePath = 'articles/ict-liquidity.json';
const article = read(articlePath);
const source = {
  title: 'Trading Sessions｜交易時段的時區設定',
  url: 'https://www.tradingview.com/support/solutions/43000729030-trading-sessions/',
  author: 'TradingView',
  language: '英文',
  checked: date,
  access: '實讀公開說明的時區設定與夏令時間範例；原頁未標示發布或修訂日期。',
  scope: '對比固定偏移與 IANA 地區時區的差異。平台文件可核對指標設定，研究日期與練習由本站整理。',
  license: '繁中摘要與原文連結；原頁圖像留在原站。'
};
article.sources = [...article.sources.filter(item => item.url !== source.url), source];
article.revision = date;
write(articlePath, article);

const updates = read('content-updates.json');
const entry = {
  id: 'content-batch52-20261204',
  collected: date, updated: date, timezone: 'Asia/Taipei',
  description: 'ICT 教材補上兩個日期的紐約時窗換算、固定偏移反例與自測。',
  articles: [], referencedArticles: ['ict-liquidity'],
  sources: [source.url],
  notes: ['沿用原圖和既有來源查核日。來源範圍與取捨記於 docs/content-batch52.md。']
};
updates.batches = [entry, ...updates.batches.filter(item => item.id !== entry.id)];
write('content-updates.json', updates);
