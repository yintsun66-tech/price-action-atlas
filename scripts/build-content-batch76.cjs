require('./build-content-batch75.cjs');

const fs = require('node:fs');
const path = require('node:path');
const reviews = require('./zh-core-source-reviews-49.json');
const dist = path.join(__dirname, '../dist');
const date = '2026-12-12';
const read = file => JSON.parse(fs.readFileSync(path.join(dist, file), 'utf8'));
const write = (file, value) => fs.writeFileSync(path.join(dist, file), JSON.stringify(value, null, 2) + '\n');
const reviewedSources = new Map(reviews.map(review => [review.resourceId, {
  title: review.sourceTitleZh,
  originalTitle: review.sourceTitle,
  author: review.authorConfirmed,
  url: review.url,
  language: '英文',
  checked: review.checked,
  published: review.published,
  access: review.evidence.accessMethod,
  scope: review.readScope,
  license: '繁中選段摘要與英文原文連結。',
}]));
const zhChart = {
  title: 'TradingView｜為什麼小時圖會在整點後開始？',
  author: 'TradingView',
  url: 'https://tw.tradingview.com/support/solutions/43000765989/',
  language: '繁體中文',
  checked: date,
  access: '官方公開文字',
  scope: '實讀小時圖及切換延長交易時段的簡答。未核實頁面發布及修訂日期。',
  license: '摘要與原文連結。',
};
const newFigures = [];
function extend(id, section, quiz, sources, figure) {
  const file = 'reading/articles/' + id + '.json';
  const article = read(file);
  article.sections = [...article.sections.filter(item => item.heading !== section.heading), section];
  article.caseQuiz = [...(article.caseQuiz || []).filter(item => item.question !== quiz.question), quiz];
  for (const source of sources) {
    if (!article.sources.some(item => item.url === source.url)) article.sources.push(source);
  }
  article.revision = date;
  write(file, article);
  const src = 'images/study/' + figure.id + '.svg';
  fs.copyFileSync(path.join(__dirname, figure.id + '.svg'), path.join(dist, src));
  const mobileSrc = 'images/study/' + figure.id + '-mobile.svg';
  fs.copyFileSync(path.join(__dirname, figure.id + '-mobile.svg'), path.join(dist, mobileSrc));
  newFigures.push({ ...figure, src, mobileSrc, mobileWidth: 320,
    article: id, afterSection: article.sections.length - 1, synthetic: true });
}

extend('ict-liquidity', {
  heading: '進階｜時段結束、圖表收線與交易日不同步時',
  paragraphs: [
    '沿用原圖的 2026-12-02 紐約 09:30（台北 22:30）。本站另設一個從 09:30 起切棒的小時圖，再把腳本觀察時段設成 09:30–11:00。圖上的第二根棒從 10:30 到 11:30；依 TradingView 公開文件的時段計算方式，帶入自訂時段的末棒時間可能是 11:00。',
    '放回台北時間，時段框在 12-03 00:00 結束，圖表第二根則在 00:30 收線。反例｜00:00 若已把完整第二根的收盤寫入回測，就用了後半小時才會出現的資料。若研究要在 00:00 收集結果，需選擇與邊界對齊的週期，並核實資料何時收齊。',
    '實際可交易的時段另看日曆。以 NYSE 股票為例，2026-11-27 核心時段於紐約 13:00 提前結束，換成台北是 11-28 02:00。若照平日的 16:00 換算，會錯延到 05:00。這是股票核心時段的例子，微台、BTC、選擇權與延長交易時段需查各自規格。',
  ],
}, {
  question: '紐約 11:00 時段結束，圖表第二根是 10:30–11:30。台北 12-03 00:00 能否使用整根第二棒的收盤？',
  choices: ['能，因為自訂時段已結束', '能，因為紐約時間已轉成台北時間', '不能，完整第二棒到台北 00:30 才收線'],
  answerIndex: 2,
  explanation: '紐約 11:00 換算為台北 00:00，標的是腳本時段終點。完整圖表棒結束於紐約 11:30，也就是台北 00:30，還需等資料確定可用。',
}, [reviewedSources.get('source-b76-tv-pine-sessions'), reviewedSources.get('source-b76-nyse-calendar'), zhChart], {
  id: 'ict-session-close-vs-chart-bar',
  title: '時段已結束，圖表棒還沒收',
  width: 760,
  height: 460,
  mobileHeight: 395,
  caption: '本站合成例。紐約 11:00 是時段終點，11:30 是圖表第二根結束時間。台北皆落在翌日。',
  alt: '腳本時段到 11:00；第二根小時棒從 10:30 到 11:30。對應台北翌日 00:00 與 00:30。',
});

extend('wyckoff-effort', {
  heading: '進階｜同樣收在 101，高低幅度能差多少？',
  paragraphs: [
    '沿用乙段六根棒、總成交量 6,000 單位、第一根收 100、第六根收 101。原折線只畫各棒收盤。這裡替第六棒補兩組可能的高低價，兩組都維持收 101。',
    '情境 A：高 101、低 100，棒幅 1 點，收在最高。情境 B：高 104、低 100，棒幅 4 點，收在從低往上的四分之一。兩組的六棒淨進展仍是 ＋1。反例｜從收盤折線看見 ＋1 就填第六棒棒幅為 1，情境 B 會被錯記。',
    'Fraser 的教學用價格棒的高低範圍（price spread）與收盤位置補足總量和進展帶來的線索。這裡的 spread 是棒幅。若只拿到收盤與總量，可以比較淨位移，棒幅與收盤位置仍待取得高低資料。',
  ],
}, {
  question: '情境 B 的第六棒高 104、低 100、收 101；第一棒收 100。棒幅和六棒淨進展各是多少？',
  choices: ['棒幅 4 點；六棒淨進展 ＋1', '棒幅 1 點；六棒淨進展 ＋1', '棒幅 4 點；六棒淨進展 ＋4'],
  answerIndex: 0,
  explanation: '同一棒的高減低為 104 − 100＝4。六棒首末用的是收盤，101 − 100＝1。兩個減法的基準不同。',
}, [reviewedSources.get('source-b76-fraser-wyckoff-laws')], {
  id: 'wyckoff-close-vs-range',
  title: '都收 101，棒幅可以不同',
  width: 760,
  height: 430,
  mobileHeight: 390,
  caption: '本站合成的第六棒對照。兩種情境的收盤都在 101，新增的高低價只用於練習。',
  alt: 'A 的高低為 101、100，棒幅 1 點。B 高低為 104、100，棒幅 4 點。兩者都收 101。',
});

const figures = read('reading/figures.json');
const addedIds = new Set(newFigures.map(figure => figure.id));
figures.figures = [...figures.figures.filter(figure => !addedIds.has(figure.id)), ...newFigures];
write('reading/figures.json', figures);

const manifest = read('reading/index.json');
for (const article of manifest.articles) {
  article.figureCount = figures.figures.filter(figure => figure.article === article.id).length;
}
write('reading/index.json', manifest);
fs.writeFileSync(path.join(dist, 'reading/figures.js'), '/* Original teaching-image metadata. No market data. */\nglobalThis.AtlasFigureData=' + JSON.stringify(figures) + ';\n');

const updates = read('reading/content-updates.json');
const entry = {
  id: 'content-batch76-20261212',
  collected: date,
  updated: date,
  timezone: 'Asia/Taipei',
  description: '補時段終點與圖表收線、收盤位移與單棒幅度的圖解和自測。',
  articles: [],
  referencedArticles: ['ict-liquidity', 'wyckoff-effort'],
  sources: [...reviews.map(review => review.url), zhChart.url],
  notes: ['補讀段落、來源查核與未採原因見 docs/content-batch76.md。'],
};
updates.batches = [entry, ...updates.batches.filter(batch => batch.id !== entry.id)];
write('reading/content-updates.json', updates);
