require('./build-content-batch67.cjs');
const fs = require('node:fs');
const path = require('node:path');
const reviews = require('./zh-core-source-reviews-41.json');
const domReview = reviews.find(review => review.resourceId === 'source-b68-tradingview-dom');
const dist = path.join(__dirname, '../dist');
const updatesFile = path.join(dist, 'reading/content-updates.json');
const updates = JSON.parse(fs.readFileSync(updatesFile, 'utf8'));
const entry = {
  "id": "content-batch68-20261211",
  "collected": "2026-12-11",
  "updated": "2026-12-11",
  "timezone": "Asia/Taipei",
  "description": "複核威科夫與深度資料來源，增補斷序例題及 DOM 資料界線。",
  "articles": [],
  "referencedArticles": [
    "flow-depth",
    "wyckoff-cycle"
  ],
  "sources": [
    "https://www.cmegroup.com/articles/faqs/market-by-order-mbo.html",
    "https://developers.binance.com/docs/derivatives/usds-margined-futures/websocket-market-streams/How-to-manage-a-local-order-book-correctly",
    "https://chartschool.stockcharts.com/table-of-contents/market-analysis/wyckoff-analysis-articles/the-wyckoff-method-a-tutorial",
    "https://www.wyckoffanalytics.com/accumulation-the-bigger-picture/",
    "https://tw.tradingview.com/support/solutions/43000516459/"
  ],
  "notes": [
    "來源日期、擷取範圍與識別碼保留方式見 docs/content-batch68.md。"
  ]
};
updates.batches = [entry, ...updates.batches.filter(batch => batch.id !== entry.id)];
fs.writeFileSync(updatesFile, JSON.stringify(updates, null, 2) + '\n');

const articleFile = path.join(dist, 'reading/articles/flow-depth.json');
const article = JSON.parse(fs.readFileSync(articleFile, 'utf8'));
article.sources = article.sources.filter(source => source.url !== domReview.url);
article.sources.push({
  title: domReview.sourceTitleZh,
  originalTitle: domReview.sourceTitle,
  url: domReview.url,
  author: domReview.authorConfirmed,
  language: '英文',
  checked: domReview.checked,
  access: '公開文字',
  scope: domReview.readScope,
  license: '摘要與連結。全文重刊授權未確認。',
});

const heading = '七、進階練習：掛量變成 40，先核對更新序號';
article.sections = article.sections.filter(section => section.heading !== heading);
article.sections.push({
  heading,
  paragraphs: [
    '沿用前面由 100 變 40 的合成例。本題另外給兩個序號情境。你已處理序號 50，可見掛量為 100。下一則更新標記它接續序號 50，並寫該價位掛量 40。確認銜接後，把掛量覆寫為 40，淨變化為 −60，成交與撤單仍需用其他證據判讀。',
    '反例：下一則寫的是接續序號 52，而你最後只處理到 50。即使它也顯示 40，這一段仍有資料缺漏。先標待重建，取得新的快照並核對後續更新，再恢復深度觀察。',
    '自測｜銜接正常時，新紀錄 40 應加到原先的 100 嗎？答案是覆寫為 40。Binance 文件的該欄是絕對數量。若原序列不銜接，先記缺漏；不能填成掛量 0，也不能補記成交 60。序號與掛量均為本站自編。',
  ],
});
article.revision = entry.updated;
fs.writeFileSync(articleFile, JSON.stringify(article, null, 2) + '\n');
