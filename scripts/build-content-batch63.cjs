require('./build-content-batch62.cjs');
const fs = require('node:fs');
const path = require('node:path');
const { processFigure, tableFigure } = require('./study-svg.cjs');
const [review] = require('./zh-core-source-reviews-36.json');
const guides = require('./reading-guides-batch63.json');
const dist = path.join(__dirname, '../dist');
const entry = {
  "id": "content-batch63-20261211",
  "collected": "2026-12-11",
  "updated": "2026-12-11",
  "timezone": "Asia/Taipei",
  "description": "校讀停止單、成本算式及回放雙觸價，納入兩筆官方來源。",
  "articles": [],
  "referencedArticles": [
    "brooks-order-intent",
    "brooks-scalp-math",
    "louie-replay-audit"
  ],
  "sources": [
    "https://www.interactivebrokers.com/support/faq/content/default-trigger-method-stop-order-50654253",
    "https://www.taifex.com.tw/cht/9/tradersQATrading"
  ],
  "notes": [
    "來源日期、查核範圍與略過理由見 docs/content-batch63.md。"
  ]
};
const diagrams = {
  "brooks-order-intent": {
    "title": "同一張訂單卡，從 101 觸發到 102 成交",
    "steps": [
      [
        "進場計畫",
        "收 100，設定觸發 101"
      ],
      [
        "委託受理",
        "送一口，待成交"
      ],
      [
        "成交回報",
        "成交 102，持倉一口"
      ],
      [
        "持倉保護",
        "停損計畫 97，查回報"
      ]
    ]
  },
  "brooks-scalp-math": {
    "title": "二十筆合成交易的毛損益與淨損益"
  },
  "louie-replay-audit": {
    "title": "遮住右側時，先記下 97 與 107",
    "steps": [
      [
        "固定樣本",
        "先選合成回放區段"
      ],
      [
        "遮住右側",
        "先記停損 97、目標 107"
      ],
      [
        "原答案與成交",
        "09:11 模擬成交 102"
      ],
      [
        "揭開下一棒",
        "高 108、低 96，先後待查"
      ]
    ]
  }
};
const updatesPath = path.join(dist, 'reading/content-updates.json');
const updates = JSON.parse(fs.readFileSync(updatesPath, 'utf8'));
updates.batches = [entry, ...updates.batches.filter(item => item.id !== entry.id)];
fs.writeFileSync(updatesPath, JSON.stringify(updates, null, 2) + '\n');

const orderPath = path.join(dist, 'reading/articles/brooks-order-intent.json');
const order = JSON.parse(fs.readFileSync(orderPath, 'utf8'));
const sources = [{
  title: review.sourceTitleZh, url: review.url, author: review.authorConfirmed,
  language: '英文', checked: review.checked, access: '官方公開文字',
  scope: review.readScope, license: '摘要及短句。全文重刊授權未確認。',
}, {
  title: '臺灣期貨交易所｜交易面常見問答', url: 'https://www.taifex.com.tw/cht/9/tradersQATrading', author: '臺灣期貨交易所',
  language: '繁體中文', checked: entry.updated, access: '官方公開文字',
  scope: '實讀停損委託、限價觸價與成交回報三題。期貨商可提供停損功能，規格需按期貨商確認。限價觸及後仍須依相對委託數量及撮合原則判斷。',
  license: '摘要與連結。全文重刊授權未確認。',
}];
const urls = new Set(sources.map(source => source.url));
order.sources = [...order.sources.filter(source => !urls.has(source.url)), ...sources];
order.revision = entry.updated;
fs.writeFileSync(orderPath, JSON.stringify(order, null, 2) + '\n');

const indexPath = path.join(dist, 'reading/figures.json');
const figureIndex = JSON.parse(fs.readFileSync(indexPath, 'utf8'));
for (const figure of figureIndex.figures) {
  const guide = guides[figure.article];
  if (guide?.figure.src !== figure.src) continue;
  const diagram = diagrams[figure.article];
  const subtitle = '本站合成練習 · 數字依本題給定';
  const svg = diagram.steps
    ? processFigure(diagram.title, subtitle, diagram.steps)
    : tableFigure(diagram.title, subtitle, guide.table.headers, guide.table.rows);
  fs.writeFileSync(path.join(dist, figure.src), svg);
  figure.title = diagram.title;
  figure.caption = guide.figure.caption;
  figure.alt = guide.figure.alt;
  figure.height = Number(svg.match(/height="(\d+)"/)[1]);
}
fs.writeFileSync(indexPath, JSON.stringify(figureIndex, null, 2) + '\n');
fs.writeFileSync(path.join(dist, 'reading/figures.js'), '/* Original teaching-image metadata. No market data. */\nglobalThis.AtlasFigureData=' + JSON.stringify(figureIndex) + ';\n');
