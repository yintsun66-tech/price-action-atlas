require('./build-content-batch50.cjs');
const fs = require('node:fs');
const path = require('node:path');
const file = path.join(__dirname, '../dist/reading/content-updates.json');
const updates = JSON.parse(fs.readFileSync(file, 'utf8'));
const entry = {
  id: 'content-batch51-20261203',
  collected: '2026-12-02', updated: '2026-12-03', timezone: 'Asia/Taipei',
  description: '威科夫循環加上相對強弱三個時點的對照、反例與自測。',
  articles: [], referencedArticles: ['wyckoff-cycle'],
  sources: ['https://chartschool.stockcharts.com/table-of-contents/technical-indicators-and-overlays/technical-indicators/price-relative-relative-strength'],
  notes: ['33／62 篇深度編排，29 篇待續。沿用原圖與原文連結。來源取捨見 docs/content-batch51.md。']
};
updates.batches = [entry, ...updates.batches.filter(item => item.id !== entry.id)];
fs.writeFileSync(file, JSON.stringify(updates, null, 2) + '\n');
