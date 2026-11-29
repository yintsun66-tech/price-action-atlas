require('./build-content-batch48.cjs');
const fs = require('node:fs');
const path = require('node:path');
const review = require('./zh-core-source-reviews-32.json')[0];
const dist = path.join(__dirname, '../dist');
const date = '2026-11-29';
const id = 'flow-depth';
const read = name => JSON.parse(fs.readFileSync(path.join(dist, name), 'utf8'));
const write = (name, data) => fs.writeFileSync(path.join(dist, name), JSON.stringify(data, null, 2) + '\n');
const articleFile = 'reading/articles/flow-depth.json';
const article = read(articleFile);
const heading = '六、進階練習：同一價位為什麼顯示 11 或 4？';
const section = {heading, paragraphs: [
  '先看欄名。深度欄記可見掛單，Sierra Chart 的近期買價側成交量（Recent Bid Volume）則按價位累加已分類的成交。成交離開該價位、再於同一最佳買價成交時，保留時間設定會影響是否重新累計。另一項報價變更重置設定也會改變結果。',
  '本站合成例：在價位 100 的最佳買價先成交 7，成交移到 99，再回到 100 的最佳買價成交 4。保留時間設 2,000 毫秒，排除手動清除與報價變更觸發重置。若離開 1,000 毫秒，近期欄保留 7，再加 4，顯示 11。若離開 3,000 毫秒，返回時重新累計，近期欄顯示 4。這兩條路徑的價位 100 都成交 11 個教學單位。',
  '自測｜只見近期欄從 7 變 4，可以記成撤單 3 嗎？不能。欄位的統計窗口改變了。在較久的例子中，新窗口只含返回後成交的 4；撤單量需要另查委託簿事件。若換成 Current Traded Bid Volume，也要先核對該欄的累加起點與清除設定。'
]};
const sectionIndex = article.sections.findIndex(item => item.heading === heading);
const afterSection = sectionIndex < 0 ? article.sections.length : sectionIndex;
article.sections[afterSection] = section;
article.revision = date;
if (!article.sources.some(source => source.url === review.url)) article.sources.push({
  title: review.sourceTitleZh, originalTitle: review.sourceTitle, author: review.authorConfirmed,
  language: '英文', url: review.url, checked: review.checked, access: review.readScope,
  scope: '指定段落繁中摘要及短句。本站另編成交數量及時間。',
  license: '未核對全文重刊授權。'
});
write(articleFile, article);

const figureId = 'flow-depth-recent-reset';
const figuresFile = 'reading/figures.json';
const figures = read(figuresFile);
const figure = {
  id: figureId, article: id, title: '同一價位的兩種累計起點',
  src: 'images/study/' + figureId + '.svg', width: 900, height: 450, afterSection,
  caption: '本站合成圖。以 2,000 毫秒為保留時間，兩列均從價位 100 成交 7 開始，回到 100 時再成交 4。',
  alt: '離開 1,000 毫秒保留累計而顯示 11。離開 3,000 毫秒重新累計而顯示 4。兩列在價位 100 都成交 11。',
  synthetic: true
};
figures.figures = [...figures.figures.filter(item => item.id !== figureId), figure];
figures.checked = date;
write(figuresFile, figures);
fs.writeFileSync(path.join(dist, 'reading/figures.js'), '/* Original teaching-image metadata. No market data. */\nglobalThis.AtlasFigureData=' + JSON.stringify(figures) + ';\n');
fs.copyFileSync(path.join(__dirname, figureId + '.svg'), path.join(dist, figure.src));
const index = read('reading/index.json');
index.articles.find(item => item.id === id).figureCount = figures.figures.filter(item => item.article === id).length;
index.revision = date;
write('reading/index.json', index);

const updates = read('reading/content-updates.json');
const entry = {
  id: 'content-batch49-20261129', collected: date, updated: date, timezone: 'Asia/Taipei',
  description: '訂單流教材新增近期成交欄重置圖解與自測。',
  articles: [], referencedArticles: [id], sources: [review.url],
  notes: ['Sierra Chart 指定段落選讀、來源取捨及查核範圍見 docs/content-batch49.md。']
};
updates.batches = [entry, ...updates.batches.filter(item => item.id !== entry.id)];
write('reading/content-updates.json', updates);
