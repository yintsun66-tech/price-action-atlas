require('./build-content-batch59.cjs');
const fs = require('node:fs');
const path = require('node:path');
const file = path.join(__dirname, '../dist/reading/content-updates.json');
const updates = JSON.parse(fs.readFileSync(file, 'utf8'));
const entry = {
  "id": "content-batch60-20261210",
  "collected": "2026-12-10",
  "updated": "2026-12-11",
  "timezone": "Asia/Taipei",
  "description": "校讀型態的推測語氣與預測誤差，新增逐點自測。",
  "articles": [],
  "referencedArticles": [
    "licensed-continuation-reversal",
    "licensed-price-forecasting"
  ],
  "sources": [
    "https://otexts.com/fpp3/toolbox.html",
    "https://math.pku.edu.cn/teachers/lidf/course/fts/ftsnotes/html/_ftsnotes/forecasting.html"
  ],
  "notes": [
    "方法來源與實讀範圍見 docs/content-batch60.md。"
  ]
};
updates.batches = [entry, ...updates.batches.filter(item => item.id !== entry.id)];
fs.writeFileSync(file, JSON.stringify(updates, null, 2) + '\n');
