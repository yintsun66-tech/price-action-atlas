require('./build-content-batch49.cjs');
const fs = require('node:fs');
const path = require('node:path');
const dist = path.join(__dirname, '../dist');
const read = file => JSON.parse(fs.readFileSync(path.join(dist, file), 'utf8'));
const write = (file, data) => fs.writeFileSync(path.join(dist, file), JSON.stringify(data, null, 2) + '\n');
const date = '2026-12-01';
const id = 'pa3-session-contract';
const review = require('./zh-core-source-reviews-33.json')[0];
const articleFile = 'reading/articles/' + id + '.json';
const article = read(articleFile);
const heading = '六、進階練習：昨盤成交量最大價位，先問有沒有算夜盤';
const section = {heading, paragraphs: [
  '時段成交量分布（Session Volume Profile）依價位或價位列彙總指定時段的成交量。其中成交量最大的列稱為成交量控制點（Point of Control，POC）。先記契約、時區、納入的時段、價位列寬與資料截止時間。',
  '本站用同一契約與同一價位列寬合成兩個價位。100 的日盤量 8、夜盤量 2，合併為 10。101 的日盤量 5、夜盤量 9，合併為 14。只算日盤時，8 大於 5，POC 是 100。合併日夜盤時，14 大於 10，POC 是 101。',
  '自測｜只收到日盤的 8 與 5，夜盤資料還沒到，可以先發布合併 POC 101 嗎？不行。當時只知道日盤的 POC 100；合併結果要等兩段資料都齊全。若截點仍在時段內，應標記「形成中」，保留當時數值。這組教學成交既沒有指定真實日期，也沒有測試任何支撐、壓力或交易結果。'
]};
const existing = article.sections.findIndex(item => item.heading === heading);
const afterSection = existing < 0 ? article.sections.length : existing;
article.sections[afterSection] = section;
article.revision = date;
if (!article.sources.some(item => item.url === review.url)) article.sources.push({
  title: review.sourceTitleZh, originalTitle: review.sourceTitle, author: review.authorConfirmed,
  language: '英文', url: review.url, checked: date, access: review.readScope,
  scope: '指定段落繁中摘要及短句。數值與教學圖由本站自編。', license: '未核對全文重刊授權。'
});
write(articleFile, article);

const figures = read('reading/figures.json');
const figure = {
  id: 'session-profile-two-prices', article: id, title: '同樣兩個價位，兩種時段範圍',
  src: 'images/study/session-profile-two-prices.svg', width: 900, height: 390, afterSection,
  caption: '本站合成資料。每單位的柱長相同，藍色是日盤量，橘色是額外納入的夜盤量。',
  alt: '價位 100 的日盤量 8、夜盤量 2，合併為 10。價位 101 的日盤量 5、夜盤量 9，合併為 14。日盤 POC 在 100，合併後在 101。',
  synthetic: true
};
figures.figures = [...figures.figures.filter(item => item.id !== figure.id), figure];
figures.checked = date;
write('reading/figures.json', figures);
fs.writeFileSync(path.join(dist, 'reading/figures.js'), '/* Original teaching-image metadata. No market data. */\nglobalThis.AtlasFigureData=' + JSON.stringify(figures) + ';\n');
fs.copyFileSync(path.join(__dirname, figure.id + '.svg'), path.join(dist, figure.src));
const index = read('reading/index.json');
index.articles.find(item => item.id === id).figureCount = figures.figures.filter(item => item.article === id).length;
index.revision = date;
write('reading/index.json', index);

const updates = read('reading/content-updates.json');
const entry = {
  id: 'content-batch50-20261201', collected: '2026-11-30', updated: date, timezone: 'Asia/Taipei',
  description: '微台切棒教材加入日夜盤成交量分布對照及資料可用時點自測。',
  articles: [], referencedArticles: [id], sources: [review.url],
  notes: ['新增一張原創圖及一筆指定範圍摘要。來源取捨見 docs/content-batch50.md。']
};
updates.batches = [entry, ...updates.batches.filter(item => item.id !== entry.id)];
write('reading/content-updates.json', updates);
