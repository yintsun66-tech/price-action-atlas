require('./build-content-batch52.cjs');
const fs = require('node:fs');
const path = require('node:path');
const file = path.join(__dirname, '../dist/reading/content-updates.json');
const updates = JSON.parse(fs.readFileSync(file, 'utf8'));
const entry = {
  id: 'content-batch53-20261205',
  collected: '2026-12-05', updated: '2026-12-05', timezone: 'Asia/Taipei',
  description: 'ICT 結構教材加入兩條路徑的逐根確認表、回填反例與等高自測。',
  articles: [], referencedArticles: ['ict-structure'],
  sources: ['https://www.tradingview.com/support/solutions/43000591664-zigzag-indicator/'],
  notes: ['沿用正文第七節與原圖。重讀既有來源，保留其原查核日期。詳見 docs/content-batch53.md。']
};
updates.batches = [entry, ...updates.batches.filter(item => item.id !== entry.id)];
fs.writeFileSync(file, JSON.stringify(updates, null, 2) + '\n');
