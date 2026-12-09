require('./build-content-batch56.cjs');
const fs = require('node:fs');
const path = require('node:path');
const file = path.join(__dirname, '../dist/reading/content-updates.json');
const updates = JSON.parse(fs.readFileSync(file, 'utf8'));
const entry = {
  "id": "content-batch57-20261209",
  "updated": "2026-12-09",
  "collected": "2026-12-09",
  "timezone": "Asia/Taipei",
  "description": "逐棒核對收破前低與跳空取消，練習分開記錄價格、部位與後續結果。",
  "articles": [],
  "referencedArticles": [
    "bp2-reversal-evidence",
    "pa3-anti-playbook"
  ],
  "sources": [
    "https://www.sierrachart.com/SupportBoard.php?ThreadID=75384",
    "https://www.cmegroup.com/education/courses/introduction-to-futures/what-is-volume",
    "https://www.taifex.com.tw/chinese/10/journal/201105_3.pdf",
    "https://www.brookstradingcourse.com/price-action-fundamentals/video-22a-major-trend-reversals/"
  ],
  "notes": [
    "兩組合成回放均沿用既有資料。來源實讀範圍見 docs/content-batch57.md。"
  ]
};
updates.batches = [entry, ...updates.batches.filter(item => item.id !== entry.id)];
fs.writeFileSync(file, JSON.stringify(updates, null, 2) + '\n');
