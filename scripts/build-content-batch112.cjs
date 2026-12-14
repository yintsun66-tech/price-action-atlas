require('./build-content-batch111.cjs');

const fs = require('node:fs');
const path = require('node:path');
const reviews = require('./zh-core-source-reviews-85.json');
const dist = path.join(__dirname, '../dist');
const read = file => JSON.parse(fs.readFileSync(path.join(dist, file), 'utf8'));
const write = (file, value) => fs.writeFileSync(path.join(dist, file), JSON.stringify(value, null, 2) + '\n');
const date = '2026-12-14';
const shared = '本站另設六筆合成交易，權益從 100 開始。每筆使用固定金額的淨損益，三筆各＋4、三筆各−2，沒有入金、出金、複利或部位調整。甲的平倉權益是 98、102、100、104、102、106；乙是 104、108、112、110、108、106。兩組都三勝三敗、每筆平均淨賺 1，最後權益同為 106。';
const zhSource = {
  title:'元大期貨 TOP｜最大回撤與取樣頻率',
  url:'https://www.yuantatop.com/news-post/max-drawdown/',
  author:'元大期貨 TOP', language:'繁體中文', published:'', checked:date,
  scope:'實讀回撤計算、日收盤示例及資料頻率限制。來源標最後更新 2026-11-07，初次發布日未核對。',
  access:'原網站公開文章', license:'本站摘要及原文連結。未重算文中的台股數字。',
};
const lessons = [
  {
    id:'brooks-scalp-math', heading:'進階｜兩組都賺 6，最大回撤一樣嗎？',
    paragraphs:[
      shared,
      '每一列以到當時為止的最高權益作分母。回撤在本題寫成正的跌幅，為「先前高點與當前權益的差」除以該高點。甲最深的是一開始 100 降到 98，為 2.00%；後面也跌 2，但分母更高。乙最深是 112 降到 106，為 6／112，約 5.36%。如果報表另外把同一筆 6 元差額除以初始 100，算出的是占初始資金的 6%。',
      '這是固定金額、只調順序的算例。實際改成按權益比例、設置停用或改變部位時，須依相同條件重新跑出完整路徑。把交易任意洗牌可示範順序效應，也會拆散原樣本的連敗與時段關聯，不能拿來估一個未驗證系統的真實回撤。',
    ],
    quiz:{
      question:'乙從歷來高點 112 到最後 106。依本題的峰谷百分比，最大回撤是多少？',
      choices:['6.00%，以初始 100 為分母','約 5.36%，以高點 112 為分母','0%，因為最後還高於初始 100'],
      answerIndex:1,explanation:'乙的期末雖然淨賺 6，過程中曾從 112 跌回 106。以該次高點計算是 6／112，約 5.36%。',
    },
    sourceReviews:[reviews[0],reviews[2]],
  },
  {
    id:'practice-plan-not-stop-only', heading:'進階｜停用規則要看哪一條權益曲線？',
    paragraphs:[
      shared,
      '先假設每筆平倉才檢查，當回撤至少 3% 時停用後續候選。乙第 4 筆後回撤為 2／112，未達門檻；第 5 筆後權益 108，回撤為 4／112，約 3.57%。此時才停用，第 6 筆記為被規則略過，模擬期末權益是 108。原來到 106 的曲線保留為沒有該停用規則的對照。甲依平倉紀錄一直未達 3%。',
      '再換取樣口徑。假設甲第 2 筆尚未平倉時曾額外觀察到權益 96，而該時點可核對的歷來高點仍是 100。加入這個觀察值後，當時回撤已是 4%，但原第 2 筆平倉權益仍為 102。若策略改成盤中檢查，需另寫清楚暫停新候選和處理現有部位的流程，不能補造停用或出場成交。3% 與 96 都是本站練習設定。',
    ],
    quiz:{
      question:'乙採逐筆平倉檢查，回撤達 3% 就停用後續候選。何時觸發？',
      choices:['第 4 筆後，權益 110','第 6 筆後，權益 106','第 5 筆後，權益 108；第 6 筆另記略過'],
      answerIndex:2,explanation:'第 4 筆後只從 112 跌 2。第 5 筆回撤 4／112 約為 3.57%，此時才達門檻。第 6 筆不能再計入已執行交易。',
    },
    sourceReviews:[reviews[0],reviews[1]],
  },
];
for (const lesson of lessons) {
  const file = 'reading/articles/' + lesson.id + '.json';
  const article = read(file);
  article.sections = [...article.sections.filter(section => section.heading !== lesson.heading), {
    heading:lesson.heading, paragraphs:lesson.paragraphs,
  }];
  article.caseQuiz = [...(article.caseQuiz || []).filter(item => item.question !== lesson.quiz.question), lesson.quiz];
  const sources = [zhSource, ...lesson.sourceReviews.map(review => ({
    title:review.sourceTitleZh, originalTitle:review.sourceTitle, url:review.url, author:review.authorConfirmed,
    language:'英文', published:review.published, checked:review.checked, access:review.evidence.accessMethod,
    scope:review.readScope + review.dateNoteZh, license:'本站繁中選段摘要與原文連結。',
  }))];
  for (const source of sources) if (!article.sources.some(item => item.url === source.url)) article.sources.push(source);
  article.revision = date;
  write(file, article);
}
const figureId = 'same-trades-different-drawdown';
const figureArticle = 'brooks-scalp-math';
const figure = {
  id:figureId, article:figureArticle, src:'images/study/' + figureId + '.png',
  mobileSrc:'images/study/' + figureId + '.png', width:720, height:740, mobileWidth:720, mobileHeight:740, synthetic:true,
  title:'同樣期末 106，最大回撤可差 3.36 個百分點',
  alt:'起始都是 100，甲平倉後的數列為 98、102、100、104、102、106，最大回撤 2.00%。乙為 104、108、112、110、108、106，最大回撤約 5.36%。',
  caption:'本站合成六筆。藍線的最大回撤在第一筆，棕線在連續三筆虧損後。圖中只顯示原始平倉快照。',
  afterSection:read('reading/articles/' + figureArticle + '.json').sections.length - 1,
};
const figures = read('reading/figures.json');
figures.checked = date;
figures.figures = [...figures.figures.filter(item => item.id !== figureId), figure];
write('reading/figures.json', figures);
fs.writeFileSync(path.join(dist,'reading/figures.js'), '/* Original teaching-image metadata. No market data. */\nglobalThis.AtlasFigureData=' + JSON.stringify(figures) + ';\n');
const manifest = read('reading/index.json');
const ids = lessons.map(lesson => lesson.id);
for (const article of manifest.articles.filter(item => ids.includes(item.id))) {
  article.hasCases = true;
  article.figureCount = figures.figures.filter(item => item.article === article.id).length;
}
write('reading/index.json', manifest);

const log = read('reading/content-updates.json');
const entry = {
  id:'content-batch112-20261214', collected:date, updated:date, timezone:'Asia/Taipei',
  description:'用六筆固定淨損益比較回撤、取樣點與停用觸發時間。',
  articles:[], referencedArticles:ids, sources:[zhSource.url,...reviews.map(review => review.url)],
  notes:['一張原創權益曲線、兩組自測與三筆英文選讀。來源限制見 docs/content-batch112.md。'],
};
log.batches = [entry, ...log.batches.filter(item => item.id !== entry.id)];
write('reading/content-updates.json', log);
