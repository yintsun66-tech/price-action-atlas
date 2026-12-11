require('./build-content-batch61.cjs');
const fs = require('node:fs');
const path = require('node:path');
const { processFigure } = require('./study-svg.cjs');
const reviews = require('./zh-core-source-reviews-35.json');
const guides = require('./reading-guides-batch62.json');
const dist = path.join(__dirname, '../dist');
const updatesPath = path.join(dist, 'reading/content-updates.json');
const updates = JSON.parse(fs.readFileSync(updatesPath, 'utf8'));
const entry = {
  "id": "content-batch62-20261211",
  "collected": "2026-12-11",
  "updated": "2026-12-11",
  "timezone": "Asia/Taipei",
  "description": "用十筆候選及上緣 110 教人工裁量與型態觀察，新增三筆來源。",
  "articles": [],
  "referencedArticles": [
    "practice-discretion-audit",
    "practice-pattern-laboratory"
  ],
  "sources": [
    "https://www.adamhgrimes.com/process-matters/",
    "https://www.reddit.com/r/optionstrading/comments/1xgxv6d/do_you_journal_the_option_trades_you_skip_or_only/",
    "https://tw.tradingview.com/support/solutions/43000614705/"
  ],
  "notes": [
    "來源與校讀紀錄見 docs/content-batch62.md。"
  ]
};
updates.batches = [entry, ...updates.batches.filter(item => item.id !== entry.id)];
fs.writeFileSync(updatesPath, JSON.stringify(updates, null, 2) + '\n');

const diagrams = {
  "practice-discretion-audit": {
    "figureTitle": "同一批 10 個候選才能核對人工篩選",
    "steps": [
      [
        "共同候選",
        "完整母體 10 筆"
      ],
      [
        "事前理由",
        "接受 3 筆，略過 7 筆"
      ],
      [
        "保留反例",
        "略過組有 1 筆缺報價"
      ],
      [
        "新資料驗證",
        "3 筆對 6 筆，揭露缺漏"
      ]
    ]
  },
  "practice-pattern-laboratory": {
    "figureTitle": "用上緣 110、收盤 112 和 109 拆解型態",
    "steps": [
      [
        "固定邊界",
        "上緣 110"
      ],
      [
        "觀察越界",
        "甲收 112，事件成立"
      ],
      [
        "寫反例",
        "下一棒收 109，未延續"
      ],
      [
        "再建交易",
        "另外定義成交與退出"
      ]
    ]
  }
};
const articleSources = {
  'practice-discretion-audit': reviews.map(review => ({
    title: review.sourceTitleZh,
    url: review.url,
    author: review.authorConfirmed,
    language: '英文',
    checked: review.checked,
    access: '免費公開文字',
    scope: review.readScope,
    license: '摘要及必要短句。全文翻譯與重刊授權未確認。',
  })),
  'practice-pattern-laboratory': [{
    title: '透過窺視未來，策略產生不切實際的良好結果',
    url: 'https://tw.tradingview.com/support/solutions/43000614705/',
    author: 'TradingView 支援中心',
    language: '繁體中文',
    checked: entry.updated,
    access: '免費公開文字',
    scope: '實讀前瞻偏誤、棒內計算及高週期案例。以官方範例核對資料可用時點，練習數字為本站自編。',
    license: '摘要與連結。未確認全文重刊授權。',
  }],
};
for (const [id, diagram] of Object.entries(diagrams)) {
  const svg = processFigure(diagram.figureTitle, '本站合成練習 · 以當時可見資料判讀', diagram.steps);
  fs.writeFileSync(path.join(dist, guides[id].figure.src), svg);
  const articlePath = path.join(dist, 'reading/articles', id + '.json');
  const article = JSON.parse(fs.readFileSync(articlePath, 'utf8'));
  const urls = new Set(articleSources[id].map(source => source.url));
  article.sources = [...article.sources.filter(source => !urls.has(source.url)), ...articleSources[id]];
  article.revision = entry.updated;
  fs.writeFileSync(articlePath, JSON.stringify(article, null, 2) + '\n');
}

const figuresPath = path.join(dist, 'reading/figures.json');
const figureIndex = JSON.parse(fs.readFileSync(figuresPath, 'utf8'));
for (const figure of figureIndex.figures) {
  const guide = guides[figure.article];
  if (guide?.figure.src !== figure.src) continue;
  figure.title = guide.figure.caption;
  figure.alt = guide.figure.alt;
}
fs.writeFileSync(figuresPath, JSON.stringify(figureIndex, null, 2) + '\n');
fs.writeFileSync(path.join(dist, 'reading/figures.js'), '/* Original teaching-image metadata. No market data. */\nglobalThis.AtlasFigureData=' + JSON.stringify(figureIndex) + ';\n');
