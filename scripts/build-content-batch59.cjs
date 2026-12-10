require('./build-content-batch58.cjs');
const fs = require('node:fs');
const path = require('node:path');
const file = path.join(__dirname, '../dist/reading/content-updates.json');
const updates = JSON.parse(fs.readFileSync(file, 'utf8'));
const entry = {
  "id": "content-batch59-20261210",
  "collected": "2026-12-10",
  "updated": "2026-12-10",
  "timezone": "Asia/Taipei",
  "description": "趨勢與整理兩篇補入逐點回放、右側確認與越界反例。",
  "articles": [],
  "referencedArticles": [
    "licensed-trends",
    "licensed-range-consolidation"
  ],
  "sources": [
    "https://tw.tradingview.com/support/solutions/43000744279/",
    "https://en.wikibooks.org/wiki/Technical_Analysis/Patterns"
  ],
  "notes": [
    "來源採用與略過原因見 docs/content-batch59.md。"
  ]
};
updates.batches = [entry, ...updates.batches.filter(item => item.id !== entry.id)];
fs.writeFileSync(file, JSON.stringify(updates, null, 2) + '\n');
