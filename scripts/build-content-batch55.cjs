require('./build-content-batch54.cjs');
const fs = require('node:fs');
const path = require('node:path');
const file = path.join(__dirname, '../dist/reading/content-updates.json');
const updates = JSON.parse(fs.readFileSync(file, 'utf8'));
const entry = {
  id: 'content-batch55-20261207',
  collected: '2026-12-07', updated: '2026-12-07', timezone: 'Asia/Taipei',
  description: '交易計畫補上候選取消、成交後風險和回報未知的對照練習。',
  articles: [], referencedArticles: ['practice-plan-not-stop-only'],
  sources: ['https://www.cmegroup.com/education/courses/things-to-know-before-trading-cme-futures/futures-order-types'],
  notes: ['原創例題沿用既有流程圖。詳見 docs/content-batch55.md。']
};
updates.batches = [entry, ...updates.batches.filter(item => item.id !== entry.id)];
fs.writeFileSync(file, JSON.stringify(updates, null, 2) + '\n');
