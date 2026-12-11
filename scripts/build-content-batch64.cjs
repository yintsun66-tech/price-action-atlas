require('./build-content-batch63.cjs');
const fs = require('node:fs');
const path = require('node:path');
const { processFigure } = require('./study-svg.cjs');
const [review] = require('./zh-core-source-reviews-37.json');
const dist = path.join(__dirname, '../dist');
const entry = {
  "id": "content-batch64-20261211",
  "collected": "2026-12-11",
  "updated": "2026-12-11",
  "timezone": "Asia/Taipei",
  "description": "校讀四組價格情境，加入趨勢線與通道的公開補讀。",
  "articles": [],
  "referencedArticles": [
    "community-three-bar-notes",
    "brooks-breakout-test",
    "brooks-pullback-language",
    "louie-context-pairs"
  ],
  "sources": [
    "https://www.tradingsetupsreview.com/trading-pullbacks-using-trend-lines-price-channels/",
    "https://tw.tradingview.com/support/solutions/43000518117/"
  ],
  "notes": [
    "查核日與取得限制見 docs/content-batch64.md。"
  ]
};
const updatesPath = path.join(dist, 'reading/content-updates.json');
const updates = JSON.parse(fs.readFileSync(updatesPath, 'utf8'));
updates.batches = [entry, ...updates.batches.filter(item => item.id !== entry.id)];
fs.writeFileSync(updatesPath, JSON.stringify(updates, null, 2) + '\n');

const articlePath = path.join(dist, 'reading/articles/brooks-pullback-language.json');
const article = JSON.parse(fs.readFileSync(articlePath, 'utf8'));
const sources = [{
  title: review.sourceTitleZh, url: review.url, author: review.authorConfirmed,
  language: '英文', checked: review.checked, access: '免費公開文字',
  scope: review.readScope, license: '摘要及短句。全文重刊授權未確認。',
}, {
  title: '平行通道繪圖工具', url: 'https://tw.tradingview.com/support/solutions/43000518117/', author: 'TradingView 支援中心',
  language: '繁體中文', checked: entry.updated, access: '公開文字說明',
  scope: '實讀應用與坐標。可按 K 線位置及價位指定端點，也可指定另一側的價格偏移。內嵌影片未觀看。',
  license: '摘要及連結。全文重刊授權未確認。',
}];
const urls = new Set(sources.map(source => source.url));
article.sources = [...article.sources.filter(source => !urls.has(source.url)), ...sources];
article.revision = entry.updated;
fs.writeFileSync(articlePath, JSON.stringify(article, null, 2) + '\n');

const indexPath = path.join(dist, 'reading/figures.json');
const index = JSON.parse(fs.readFileSync(indexPath, 'utf8'));
const figure = index.figures.find(item => item.id === 'brooks-pullback-language-map');
figure.title = '跨過 106 兩次之前，要先有中間變化';
figure.caption = '合成價格依序為 95、110、104、107、105、108。';
figure.alt = figure.title + '。' + figure.caption;
const svg = processFigure(figure.title, '本站自編計數練習', [
  ['先前方向', '95→110，再回到 104'],
  ['第一次觸發', '104→107，跨過 106'],
  ['再次回落', '回到 105，重新等待'],
  ['第二次觸發', '105→108，再跨 106'],
]);
fs.writeFileSync(path.join(dist, figure.src), svg);
fs.writeFileSync(indexPath, JSON.stringify(index, null, 2) + '\n');
fs.writeFileSync(path.join(dist, 'reading/figures.js'), '/* Original teaching-image metadata. No market data. */\nglobalThis.AtlasFigureData=' + JSON.stringify(index) + ';\n');
