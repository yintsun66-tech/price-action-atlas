require('./build-content-batch66.cjs');
const fs = require('node:fs');
const path = require('node:path');
const reviews = require('./zh-core-source-reviews-40.json');
const dist = path.join(__dirname, '../dist');
const file = path.join(dist, 'reading/content-updates.json');
const updates = JSON.parse(fs.readFileSync(file, 'utf8'));
const entry = {
  "id": "content-batch67-20261211",
  "collected": "2026-12-11",
  "updated": "2026-12-11",
  "timezone": "Asia/Taipei",
  "description": "實讀兩份 Brooks 公開講義及兩份時段資料文件，補齊延伸閱讀範圍。",
  "articles": [],
  "referencedArticles": [
    "bp2-trend-channel",
    "bp2-breakout-followthrough",
    "pa3-session-contract"
  ],
  "sources": [
    "https://www.brookstradingcourse.com/wp-content/uploads/2016/05/Al-Brooks-Webinar-Distinguishing-Strong-Legs-TR-vs-Trends-May-3-2016.pdf",
    "https://www.brookstradingcourse.com/wp-content/uploads/2018/08/2018-July-20-CME-Advanced-Gap-Techniques.pdf",
    "https://github.com/binance/binance-public-data",
    "https://tw.tradingview.com/charting-library-docs/latest/connecting_data/time-and-sessions/Trading-Sessions/"
  ],
  "notes": [
    "採用及取得失敗範圍見 docs/content-batch67.md。"
  ]
};
updates.batches = [entry, ...updates.batches.filter(item => item.id !== entry.id)];
fs.writeFileSync(file, JSON.stringify(updates, null, 2) + '\n');

const articlePath = path.join(dist, 'reading/articles/pa3-session-contract.json');
const article = JSON.parse(fs.readFileSync(articlePath, 'utf8'));
const libraryDoc = reviews.find(review => review.resourceId === 'source-b67-tv-session-edges');
article.sources = article.sources.filter(source => source.url !== libraryDoc.url);
article.sources.push({
  title: libraryDoc.sourceTitleZh, url: libraryDoc.url, author: libraryDoc.authorConfirmed,
  language: '英文', checked: libraryDoc.checked, access: '官方公開文字',
  scope: libraryDoc.readScope, license: '摘要與連結。全文重刊授權未確認。',
});
article.revision = entry.updated;
fs.writeFileSync(articlePath, JSON.stringify(article, null, 2) + '\n');
