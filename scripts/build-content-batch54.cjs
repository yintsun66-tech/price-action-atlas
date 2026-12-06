require('./build-content-batch53.cjs');
const fs = require('node:fs');
const path = require('node:path');
const file = path.join(__dirname, '../dist/reading/content-updates.json');
const updates = JSON.parse(fs.readFileSync(file, 'utf8'));
const entry = {
  id: 'content-batch54-20261206',
  collected: '2026-12-06', updated: '2026-12-06', timezone: 'Asia/Taipei',
  description: '同一段行情加入四框架判讀表、事後補證據反例與共用證據自測。',
  articles: [], referencedArticles: ['school-same-chart'],
  sources: ['https://www.tradingview.com/support/solutions/43000726164-volume-footprint-charts-a-complete-guide/'],
  notes: ['沿用原圖與原資料索引。實讀與略過紀錄見 docs/content-batch54.md。']
};
updates.batches = [entry, ...updates.batches.filter(item => item.id !== entry.id)];
fs.writeFileSync(file, JSON.stringify(updates, null, 2) + '\n');
