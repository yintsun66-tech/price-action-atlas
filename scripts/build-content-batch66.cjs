require('./build-content-batch65.cjs');
const fs = require('node:fs');
const path = require('node:path');
const file = path.join(__dirname, '../dist/reading/content-updates.json');
const updates = JSON.parse(fs.readFileSync(file, 'utf8'));
const entry = {
  "id": "content-batch66-20261211",
  "collected": "2026-12-11",
  "updated": "2026-12-11",
  "timezone": "Asia/Taipei",
  "description": "複核三筆主線來源，從教材的來源頁直達繁中查核卡。",
  "articles": [],
  "referencedArticles": [
    "pa3-winrate-uncertainty",
    "pa3-research-register",
    "pa3-session-contract",
    "school-market-fit"
  ],
  "sources": [
    "https://www.itl.nist.gov/div898/handbook/prc/section2/prc241.htm",
    "https://www.davidhbailey.com/dhbpapers/backtest-prob.pdf",
    "https://www.taifex.com.tw/enl/eng2/tMF?menuid1=12"
  ],
  "notes": [
    "來源範圍與未取得紀錄見 docs/content-batch66.md。"
  ]
};
updates.batches = [entry, ...updates.batches.filter(item => item.id !== entry.id)];
fs.writeFileSync(file, JSON.stringify(updates, null, 2) + '\n');
