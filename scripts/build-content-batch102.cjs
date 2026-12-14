require('./build-content-batch101.cjs');

const fs = require('node:fs');
const path = require('node:path');
const reviews = require('./zh-core-source-reviews-75.json');
const dist = path.join(__dirname, '../dist');
const read = file => JSON.parse(fs.readFileSync(path.join(dist, file), 'utf8'));
const write = (file, value) => fs.writeFileSync(path.join(dist, file), JSON.stringify(value, null, 2) + '\n');
const date = '2026-12-14';

const chapters = [
  {
    id: 'pa3-session-contract',
    heading: '進階｜連續圖的 54 點缺口，如何拆開？',
    paragraphs: [
      '看見換月附近突然跳升，先核對缺口兩側的契約月份。連續契約圖（continuous futures chart）由不同月份依規則接成。本站合成例中，切換前的同一日參考收盤欄位，舊月是 20,060、新月是 20,110。新月接入後首個觀察價為 20,114。未調整圖從 20,060 接到 20,114，看似上升 54 點，裡面同時有 50 點的跨月差額，以及新月自身的 4 點變動。',
      '向後調整（back-adjustment）在本例以價差相加。舊月歷史整段加 50，參考收盤從 20,060 顯示為 20,110。接到 20,114 時，圖上剩 4 點變動。當再往後換月，更新後的連續圖可能再次改寫同一筆舊價；複盤應保留當時所見版本、切換日、價格欄與合約代碼。',
      '平台口徑要逐一核對。TradingView 的說明以切換點附近的日棒 Close 差額為參考，Close 可能受顯示與資料設定影響，應核對欄位。Sierra Chart 文件在所述向後調整模式使用切換前一日新舊契約的結算價。不能把不同平台的 Close、最後成交及結算價視為同一欄。',
      '反例｜如果舊月自己從 20,060 升到 20,114，兩筆還是同一月份，那 54 點是該契約的價格變動。本例兩邊月份不同；本站微台研究切換後重新暖機。若另行用連續圖辨認長期結構，應把它列為另一種資料處理方式。',
    ],
    quiz: {
      question: '本例未調整圖從 20,060 跳到 20,114。採用舊月加 50 的向後調整後，剩下多少點？',
      choices: ['54 點，代表舊月當時的漲幅', '4 點，對應新月參考價到首個觀察價', '0 點，因為換月時所有變動都會被移除'],
      answerIndex: 1,
      explanation: '20,110 − 20,060 是跨月參考價差 50 點；舊月補上 50 後，20,114 − 20,110 剩 4 點。圖上並未新增任何一筆成交。',
    },
    reviews,
  },
  {
    id: 'school-market-fit',
    heading: '進階｜用兩個契約月份核對換月損益',
    paragraphs: [
      '延續切棒與契約教材的合成例。以一口微台示意，舊月在 20,040 買進、20,064 平倉，為 24 點。新月在 20,114 建倉、20,130 平倉，為 16 點。把各月內的兩筆差額相加是 40 點，按期交所的一點新臺幣 10 元換算為 400 元毛損益。手續費與稅另外扣，本例未提供。',
      '反例｜直接相減 20,130 − 20,040 得到 90 點，混入兩張契約的價差。就算這次向後調整後的圖從 20,090 到 20,130 也剛好是 40 點，仍需保留兩個契約的實際成交欄。只把新月的示意買價改成 20,116，圖表參考價維持不動，毛損益就變為 38 點或 380 元。',
      '重做研究時，先固定哪個月份用於辨識型態，再保留每筆委託與成交的實際合約。收盤欄、圖上切換價與成交價各自有用途。研究若在日內收盤前已平倉，不能把這個跨月持倉的算例算進原策略。',
    ],
    quiz: {
      question: '若只有新月買入較原例差 2 點，圖上的參考價均不變，一口微台兩個月份的毛損益是多少？',
      choices: ['仍是 400 元，因為調整後的圖沒變', '380 元，舊月 24 點加新月 14 點', '900 元，因為首末價格差 90 點'],
      answerIndex: 1,
      explanation: '舊月依然是 20,064 − 20,040 = 24 點。新月是 20,130 − 20,116 = 14 點。合計 38 點，毛損益 380 元。淨值還要扣費用。',
    },
    reviews: [reviews[0], reviews[2]],
  },
];

const figure = {
  id: 'tmf-continuous-roll-and-ledger', article: chapters[0].id,
  src: 'images/study/tmf-continuous-roll-and-ledger.svg',
  mobileSrc: 'images/study/tmf-continuous-roll-and-ledger-mobile.svg',
  width: 620, height: 443, mobileWidth: 380, mobileHeight: 506, synthetic: true,
  title: '同一組價格，連續圖與分月成交帳',
  alt: '未調整從 20,060 接到 20,114，差 54 點。舊月加 50 後從 20,110 接到 20,114，差 4 點。分月成交帳舊月 24 點，新月 16 點，合計 40 點。',
  caption: '本站合成例。上半部比較跨月接圖，下半部依實際月份列出模擬成交。兩者用來回答不同問題。',
};

for (const chapter of chapters) {
  const file = 'reading/articles/' + chapter.id + '.json';
  const article = read(file);
  article.sections = [...article.sections.filter(section => section.heading !== chapter.heading), {
    heading: chapter.heading, paragraphs: chapter.paragraphs,
  }];
  article.caseQuiz = [...article.caseQuiz.filter(item => item.question !== chapter.quiz.question), chapter.quiz];
  for (const review of chapter.reviews) {
    if (article.sources.some(source => source.url === review.url)) continue;
    article.sources.push({
      title: review.sourceTitleZh, originalTitle: review.sourceTitle, url: review.url,
      author: review.authorConfirmed, language: '英文', checked: review.checked,
      access: review.evidence.accessMethod, scope: review.readScope + review.dateNoteZh,
      license: '本站繁中選段摘要，保留英文原題及連結。',
    });
  }
  const taifexUrl = 'https://www.taifex.com.tw/cht/2/tMF?menuid1=12';
  if (chapter.id === 'school-market-fit' && !article.sources.some(source => source.url === taifexUrl)) {
    article.sources.push({
      title: '微型臺指期貨契約規格', url: taifexUrl, author: '臺灣期貨交易所',
      language: '繁體中文', checked: date, access: '官方公開繁中規格',
      scope: '核對契約月份、交易時間與每點金額。', license: '本站摘要與原頁連結。',
    });
  }
  if (chapter.id === figure.article) figure.afterSection = article.sections.length - 1;
  article.revision = date;
  write(file, article);
}

const figures = read('reading/figures.json');
figures.checked = date;
figures.figures = [...figures.figures.filter(item => item.id !== figure.id), figure];
write('reading/figures.json', figures);
fs.writeFileSync(path.join(dist, 'reading/figures.js'),
  '/* Original teaching-image metadata. No market data. */\nglobalThis.AtlasFigureData=' + JSON.stringify(figures) + ';\n');

const manifest = read('reading/index.json');
const entryArticle = manifest.articles.find(item => item.id === figure.article);
entryArticle.figureCount = figures.figures.filter(item => item.article === figure.article).length;
write('reading/index.json', manifest);

const log = read('reading/content-updates.json');
const update = {
  id: 'content-batch102-20261214', collected: date, updated: date, timezone: 'Asia/Taipei',
  description: '以同一組微台合成價位辨認換月缺口、向後調整及分月成交損益。',
  articles: [], referencedArticles: chapters.map(chapter => chapter.id), sources: reviews.map(review => review.url),
  notes: ['三筆英文原始文件選段摘要。繁中規格與社群候選的採用範圍見 docs/content-batch102.md。'],
};
log.batches = [update, ...log.batches.filter(item => item.id !== update.id)];
write('reading/content-updates.json', log);
