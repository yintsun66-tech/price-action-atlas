require('./build-content-batch64.cjs');
const fs = require('node:fs');
const path = require('node:path');
const { processFigure, tableFigure } = require('./study-svg.cjs');
const reviews = require('./zh-core-source-reviews-38.json');
const guides = require('./reading-guides-batch65.json');
const dist = path.join(__dirname, '../dist');
const entry = {
  "id": "content-batch65-20261211",
  "collected": "2026-12-11",
  "updated": "2026-12-11",
  "timezone": "Asia/Taipei",
  "description": "四篇練習補齊，62 篇深度編排全部完成。新增資料欄位與來源查核。",
  "articles": [],
  "referencedArticles": [
    "school4-comparison",
    "pa3-podcast-to-hypothesis",
    "brooks-workspace-routine",
    "brooks-psychology-audit"
  ],
  "sources": [
    "https://www.cmegroup.com/market-data/datamine-historical-data/files/bbo-top-of-book-faq.pdf",
    "https://www.sierrachart.com/SupportBoard.php?ThreadID=94770",
    "https://tw.tradingview.com/support/solutions/43000739323/"
  ],
  "notes": [
    "來源、查核與編排紀錄見 docs/content-batch65.md。"
  ]
};
const steps = {
  "school4-comparison": [
    [
      "價格行為",
      "低 99，收 103，重返 100"
    ],
    [
      "威科夫",
      "同一次收回，待查結構與量"
    ],
    [
      "ICT",
      "同一低點穿越，待查位移"
    ],
    [
      "訂單流",
      "未有分類成交與深度"
    ]
  ],
  "pa3-podcast-to-hypothesis": [
    [
      "記錄取得範圍",
      "只讀訪談簡介"
    ],
    [
      "提一個問題",
      "固定 10 個候選"
    ],
    [
      "寫下結果",
      "候選後第 3 根收盤"
    ],
    [
      "同時保存反例",
      "邊緣組也記未上升者"
    ]
  ],
  "brooks-workspace-routine": [
    [
      "價格畫面",
      "資料停在 10:05:10"
    ],
    [
      "決策表",
      "有效至 10:07:00"
    ],
    [
      "持倉回報",
      "本機零口，期貨商待查"
    ],
    [
      "再收到資料",
      "10:07:05，原候選已過期"
    ]
  ],
  "brooks-psychology-audit": null
};
const updatesPath = path.join(dist, 'reading/content-updates.json');
const updates = JSON.parse(fs.readFileSync(updatesPath, 'utf8'));
updates.batches = [entry, ...updates.batches.filter(item => item.id !== entry.id)];
fs.writeFileSync(updatesPath, JSON.stringify(updates, null, 2) + '\n');

for (const [id, articleReviews] of Object.entries({
  'school4-comparison': reviews.slice(0, 2),
  'brooks-workspace-routine': reviews.slice(2),
})) {
  const articlePath = path.join(dist, 'reading/articles', id + '.json');
  const article = JSON.parse(fs.readFileSync(articlePath, 'utf8'));
  const urls = new Set(articleReviews.map(review => review.url));
  article.sources = [...article.sources.filter(source => !urls.has(source.url)), ...articleReviews.map(review => ({
    title: review.sourceTitleZh, url: review.url, author: review.authorConfirmed,
    language: '英文', checked: review.checked, access: '公開文字',
    scope: review.readScope, license: '摘要及必要短句。全文重刊授權未確認。',
  }))];
  article.revision = entry.updated;
  fs.writeFileSync(articlePath, JSON.stringify(article, null, 2) + '\n');
}

const indexPath = path.join(dist, 'reading/figures.json');
const index = JSON.parse(fs.readFileSync(indexPath, 'utf8'));
for (const figure of index.figures) {
  const guide = guides[figure.article];
  if (guide?.figure.src !== figure.src) continue;
  const title = guide.figure.caption;
  const subtitle = '本站合成練習 · 依事前規則作答';
  const svg = steps[figure.article]
    ? processFigure(title, subtitle, steps[figure.article])
    : tableFigure(title, subtitle, guide.table.headers, guide.table.rows);
  fs.writeFileSync(path.join(dist, figure.src), svg);
  figure.title = title;
  figure.alt = guide.figure.alt;
  figure.caption = title;
  figure.height = Number(svg.match(/height="(\d+)"/)[1]);
}
fs.writeFileSync(indexPath, JSON.stringify(index, null, 2) + '\n');
fs.writeFileSync(path.join(dist, 'reading/figures.js'), '/* Original teaching-image metadata. No market data. */\nglobalThis.AtlasFigureData=' + JSON.stringify(index) + ';\n');
