require('./build-content-batch57.cjs');
const fs = require('node:fs');
const path = require('node:path');
const file = path.join(__dirname, '../dist/reading/content-updates.json');
const updates = JSON.parse(fs.readFileSync(file, 'utf8'));
const entry = {
  "id": "content-batch58-20261210",
  "collected": "2026-12-10",
  "updated": "2026-12-10",
  "timezone": "Asia/Taipei",
  "description": "修正支撐案例最低價，補上支撐區與量度目標圖解自測。",
  "articles": [],
  "referencedArticles": [
    "licensed-support-resistance",
    "licensed-measured-move"
  ],
  "sources": [
    "https://workplace.schwab.com/story/ins-and-outs-swing-trade",
    "https://en.wikibooks.org/wiki/Technical_Analysis/Patterns"
  ],
  "notes": [
    "校讀與來源範圍見 docs/content-batch58.md。"
  ]
};
updates.batches = [entry, ...updates.batches.filter(item => item.id !== entry.id)];
fs.writeFileSync(file, JSON.stringify(updates, null, 2) + '\n');
