require('./build-content-batch60.cjs');
const fs = require('node:fs');
const path = require('node:path');
const file = path.join(__dirname, '../dist/reading/content-updates.json');
const updates = JSON.parse(fs.readFileSync(file, 'utf8'));
const entry = {
  "id": "content-batch61-20261211",
  "collected": "2026-12-11",
  "updated": "2026-12-11",
  "timezone": "Asia/Taipei",
  "description": "補兩篇複盤練習與三筆回放、成交來源的繁中摘要。",
  "articles": [],
  "referencedArticles": [
    "practice-replay-evidence",
    "practice-context-hypothesis"
  ],
  "sources": [
    "https://www.tradingview.com/support/solutions/43000691889-learn-to-trade-on-historical-data/",
    "https://www.tradingview.com/support/solutions/43000474024-how-do-i-turn-bar-replay-on/",
    "https://www.sierrachart.com/SupportBoard.php?ThreadID=104088"
  ],
  "notes": [
    "來源與修訂紀錄見 docs/content-batch61.md。"
  ]
};
updates.batches = [entry, ...updates.batches.filter(item => item.id !== entry.id)];
fs.writeFileSync(file, JSON.stringify(updates, null, 2) + '\n');

const reviews = require('./zh-core-source-reviews-34.json');
const articleFile = path.join(__dirname, '../dist/reading/articles/practice-replay-evidence.json');
const article = JSON.parse(fs.readFileSync(articleFile, 'utf8'));
const reviewUrls = new Set(reviews.map(review => review.url));
article.sources = article.sources.filter(source => !reviewUrls.has(source.url));
article.sources.push(...reviews.map(review => ({
  title: review.sourceTitleZh,
  url: review.url,
  author: review.authorConfirmed,
  language: '英文',
  checked: review.checked,
  access: '免費公開文字',
  scope: review.readScope,
  license: '摘要及必要短句。全文翻譯與重刊授權未確認。',
})));
article.revision = entry.updated;
fs.writeFileSync(articleFile, JSON.stringify(article, null, 2) + '\n');
