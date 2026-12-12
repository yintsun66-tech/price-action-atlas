require('./build-content-batch88.cjs');

const fs = require('node:fs');
const path = require('node:path');
const [rink] = require('./zh-core-source-reviews-62.json');
const date = '2026-12-13';
const dist = path.join(__dirname, '../dist');
const read = file => JSON.parse(fs.readFileSync(path.join(dist, file), 'utf8'));
const write = (file, value) => fs.writeFileSync(path.join(dist, file), JSON.stringify(value, null, 2) + '\n');

const id = 'pa3-winrate-uncertainty';
const article = read('reading/articles/' + id + '.json');
const section = {
  heading: '進階｜勝率一樣，來回成本升到多少會吃掉毛利？',
  paragraphs: [
    '沿用本篇的自編數字。勝率 70%，平均贏 0.5R，平均輸 1R。扣掉成本前，平均每筆為 0.7×0.5 − 0.3×1＝0.05R。假設另一套成交環境的總來回成本是 0.03R，淨值為 ＋0.02R；原題成本 0.10R，淨值為 −0.05R。比較時先固定 R 的分母，保留相同勝負與幅度假設。',
    '在這一組合成假設下，來回成本 0.05R 恰好打平。若成本是 0.10R，且平均贏、輸不變，損益兩平勝率約 73.33%。從 14 筆勝利增加到 140 筆，只要觀察比例仍是 70%，上述兩個損益門檻不會跟著樣本數改變。估計的勝率、實際成本及價格幅度仍可能同時變化。',
    'Kevin Rink 對簡單技術規則的研究，按不同的單程成本水準重算優勢，再看先前選出的規則是否在新期間維持。本文用來回成本的算例只說明口徑和損益敏感度，沒有從該研究推算微台或 BTC 的成本或報酬。',
  ],
};
const quiz = {
  question: '勝率 70%、平均贏 0.5R、平均輸 1R。原本每筆來回成本為 0.03R，若改成 0.10R，且其餘假設固定，淨值如何變化？',
  choices: ['由每筆 ＋0.02R 變成 −0.05R', '勝率相同，因此淨值維持不變', '由 ＋0.05R 變成 ＋0.10R'],
  answerIndex: 0,
  explanation: '每筆毛期望為 0.05R。扣來回成本 0.03R 時剩 ＋0.02R，扣 0.10R 時剩 −0.05R。來回成本 0.05R 恰好打平。勝率區間較窄，仍不會改變這個算式。',
};
article.sections = [...article.sections.filter(item => item.heading !== section.heading), section];
article.caseQuiz = [...(article.caseQuiz || []).filter(item => item.question !== quiz.question), quiz];
if (!article.sources.some(source => source.url === rink.url)) {
  article.sources.push({
    title: rink.sourceTitleZh, originalTitle: rink.sourceTitle, author: rink.authorConfirmed,
    url: rink.url, language: '英文', published: rink.published, checked: date,
    access: rink.evidence.accessMethod, scope: rink.readScope,
    license: '原文 CC BY 4.0。本站摘要與一個翻譯短句，附原文、作者和授權連結。',
  });
}
article.revision = date;
write('reading/articles/' + id + '.json', article);

const figures = read('reading/figures.json');
const src = 'images/study/winrate-cost-sensitivity.svg';
const figure = {
  id: 'winrate-cost-sensitivity', article: id, title: '同樣七成勝率，成本如何改變結果？',
  src, mobileSrc: src, width: 360, height: 306, mobileWidth: 360, mobileHeight: 306,
  afterSection: article.sections.length - 1, synthetic: true,
  caption: '本站合成例。勝率 70%、平均贏 0.5R、平均輸 1R，毛期望為每筆 0.05R。此表成本為完整來回。',
  alt: '毛期望是每筆 0.05R。來回成本 0.03R、0.05R、0.10R 時，淨值分別是正 0.02R、0、負 0.05R。',
};
figures.checked = date;
figures.figures = [...figures.figures.filter(item => item.id !== figure.id), figure];
write('reading/figures.json', figures);
fs.writeFileSync(path.join(dist, 'reading/figures.js'),
  '/* Original teaching-image metadata. No market data. */\nglobalThis.AtlasFigureData=' + JSON.stringify(figures) + ';\n');

const manifest = read('reading/index.json');
const item = manifest.articles.find(entry => entry.id === id);
item.hasCases = true;
item.figureCount = figures.figures.filter(entry => entry.article === id).length;
write('reading/index.json', manifest);

const updates = read('reading/content-updates.json');
const entry = {
  id: 'content-batch89-20261213', collected: date, updated: date, timezone: 'Asia/Taipei',
  description: '勝率教材補成本敏感度算例，來源索引可依教材篩選。',
  articles: [], referencedArticles: [id], sources: [rink.url],
  notes: ['新增一筆實讀論文選段與一張合成圖。可自教材「來源與授權」直接篩選搭配來源。詳見 docs/content-batch89.md。'],
};
updates.batches = [entry, ...updates.batches.filter(item => item.id !== entry.id)];
write('reading/content-updates.json', updates);
