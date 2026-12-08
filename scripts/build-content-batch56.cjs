require('./build-content-batch55.cjs');
const fs = require('node:fs');
const path = require('node:path');
const file = path.join(__dirname, '../dist/reading/content-updates.json');
const updates = JSON.parse(fs.readFileSync(file, 'utf8'));
const entry = {
  "id": "content-batch56-20261208",
  "collected": "2026-12-08",
  "updated": "2026-12-08",
  "timezone": "Asia/Taipei",
  "description": "兩組逐根對照：第二次觸發與突破後收回區域。",
  "articles": [],
  "referencedArticles": [
    "pa3-label-consistency",
    "bp2-failed-breakout"
  ],
  "sources": [
    "https://www.brookstradingcourse.com/es/support-forum/09-pullbacks-and-bar-counting/why-is-the-bar-discussed-in-this-video-a-h2/"
  ],
  "notes": [
    "原創練習與來源查核見 docs/content-batch56.md。"
  ]
};
updates.batches = [entry, ...updates.batches.filter(item => item.id !== entry.id)];
fs.writeFileSync(file, JSON.stringify(updates, null, 2) + '\n');
