require('./build-content-batch95.cjs');

const fs = require('node:fs');
const path = require('node:path');
const [low2, average, firstAttempt, forum, sierra] = require('./zh-core-source-reviews-69.json');
const date = '2026-12-13';
const dist = path.join(__dirname, '../dist');
const read = file => JSON.parse(fs.readFileSync(path.join(dist, file), 'utf8'));
const write = (file, value) => fs.writeFileSync(path.join(dist, file), JSON.stringify(value, null, 2) + '\n');

const articles = [
  {
    id: 'bp2-second-entry',
    heading: '進階｜F 越過 E 的高點，這張單有成交嗎？',
    paragraphs: [
      '沿用上文的六棒例：E 高點 25,024，候選只在 F 有效。假設 F 是 10:00–10:10 的棒，10:00:03 出現 25,025 的市場成交，且 F 最後的高點也是 25,025。依本題的嚴格超越條件，F 在 10:00:03 觸發了圖上的第二次進場訊號。',
      '反例｜兩條合成分支使用同一條價格路徑。甲、乙都有一筆先前接受的一口委託，且都在 10:00:02 送出取消請求。甲在 10:00:02.500 收到取消確認，累計成交 0 口。乙到 10:00:03 還在等取消確認，10:00:04 才收到一口成交回報。圖上兩次都符合越價，自己的成交紀錄分別是 0 口與 1 口。遇到只有 OHLC 的資料，只能核對高點有無超越，棒內秒數和委託狀態需要獨立資料。',
      '英文延伸｜Brooks 公開討論區的會員回覆分開談參考棒與越價的棒。Brad Wolff 的兩篇日報分別示範第一次上攻失敗後期待強棒，及第二次做多候選仍要看後續棒品質；另一篇日報從做空方向列出 Low 2 與多頭延續的兩種情境。三篇都以作者當時的公開判讀為限，這裡的價位、時間與成交回報均為本站自編。',
    ],
    quiz: {
      question: 'F 到 25,025，越過 E 的 25,024。甲已確認取消且成交 0 口，乙稍後收到 1 口成交回報。兩案如何記錄？',
      choices: ['兩案都已成交一口，因為 F 越過了 E', '兩案在圖上都觸發；甲為 0 口、乙為 1 口', '甲沒有圖上訊號，乙才有圖上訊號'],
      answerIndex: 1,
      explanation: '兩案都達到圖上的嚴格越價條件。自己的成交量要讀同一委託的回報，甲為 0 口、乙為 1 口。',
    },
    reviews: [low2, average, firstAttempt, forum],
    courseRefs: forum.courseRefs,
    figure: {
      id: 'second-entry-trigger-vs-fill', title: '一條價格路徑，兩種委託結果',
      src: 'images/study/second-entry-trigger-vs-fill.svg', width: 360, height: 302,
      caption: '本站合成例。E 高 25,024，F 於 10:00:03 到 25,025。甲、乙使用同一行情，回報各自獨立。',
      alt: '同一價格路徑，F 到 25,025 越過 E 的 25,024。甲取消確認、成交零口；乙後續按回報成交一口。',
    },
  },
  {
    id: 'brooks-order-intent',
    heading: '進階｜已送出取消，這一秒可以確認零成交嗎？',
    paragraphs: [
      '接續第二次進場教材的 E、F 案。F 在 10:00:03 到 25,025，越過 E 的 25,024。甲、乙都在 10:00:02 送出同一種取消請求。甲在 10:00:02.500 收到含累計成交 0 口的取消確認；乙在 10:00:03 尚無取消確認或成交回報，當時應記「取消待確認，成交尚未核實」。乙到 10:00:04 收到一口成交回報，才更新累計成交至 1 口。這些秒數以例題接收事件的時鐘為準。',
      '反例｜看到畫面顯示已取消就把累計成交覆寫為 0。Sierra Chart 指出，取消狀態可以伴隨已成交的數量，斷線後畫面終態也可能漏掉較早事件。對帳時用同一委託識別碼串起取消請求、確認及成交回報；另存成交識別碼及累計數量。期交所公開問答也分別描述委託回報與成交回報。這裡只練習讀取不同種類的證據，各平台的名稱和回報時序需分開核對。',
    ],
    quiz: {
      question: '乙在 10:00:02 已送出取消，10:00:03 價格觸發，但沒有任何該單的新回報。帳本當時應怎麼填？',
      choices: ['已取消，成交 0 口', '從價格推算已成交 1 口', '取消待確認，成交尚未核實'],
      answerIndex: 2,
      explanation: '在 10:00:03 只能確認取消請求已送出、價格已越過。成交尚未核實。10:00:04 的一口成交回報另記為後續事件。',
    },
    reviews: [sierra],
    sources: [{
      title: '臺灣期貨交易所｜期貨交易須知問答第 8 題',
      url: 'https://www.taifex.com.tw/cht/9/futuresQA',
      author: '臺灣期貨交易所', language: '繁體中文', checked: date,
      access: '實讀官方公開問答第 8 題',
      scope: '核對交易所回傳的委託回報與有成交時另發的成交回報。該題未標個別發布日期。',
      license: '本站摘要及原文連結。',
    }],
    figure: {
      id: 'cancel-request-before-fill', title: '取消請求、價格觸發與成交回報的三個時點',
      src: 'images/study/cancel-request-before-fill.svg', width: 360, height: 302,
      caption: '本站合成例。10:00:03 時乙的成交尚未核實；10:00:04 收到一口成交回報才更新。',
      alt: '10:00:02 兩案都送出取消。甲在 10:00:02.500 確認取消且成交零口。10:00:03 越價時乙仍在等確認，10:00:04 收到一口成交回報。',
    },
  },
];

function updateLesson({id, heading, paragraphs, quiz, reviews, sources = [], courseRefs = [], figure}) {
  const file = 'reading/articles/' + id + '.json';
  const article = read(file);
  article.sections = [...article.sections.filter(section => section.heading !== heading), {heading, paragraphs}];
  article.caseQuiz = [...(article.caseQuiz || []).filter(item => item.question !== quiz.question), quiz];
  article.courseRefs = article.courseRefs.map(ref => courseRefs.find(item => item.url === ref.url) || ref);
  const english = reviews.map(review => ({
    title: review.sourceTitleZh, originalTitle: review.sourceTitle, url: review.url,
    author: review.authorConfirmed, language: '英文', published: review.published, checked: review.checked,
    access: review.evidence.accessMethod, scope: review.readScope + review.dateNoteZh,
    license: '本站繁中選段摘要，附英文原文。',
  }));
  for (const source of [...english, ...sources]) {
    if (!article.sources.some(item => item.url === source.url)) article.sources.push(source);
  }
  article.revision = date;
  write(file, article);
  return {
    ...figure, article: id, afterSection: article.sections.length - 1, synthetic: true,
    mobileSrc: figure.src, mobileWidth: figure.width, mobileHeight: figure.height,
  };
}

const additions = articles.map(updateLesson);
const figures = read('reading/figures.json');
const ids = new Set(additions.map(figure => figure.id));
figures.checked = date;
figures.figures = [...figures.figures.filter(figure => !ids.has(figure.id)), ...additions];
write('reading/figures.json', figures);
fs.writeFileSync(path.join(dist, 'reading/figures.js'),
  '/* Original teaching-image metadata. No market data. */\nglobalThis.AtlasFigureData=' + JSON.stringify(figures) + ';\n');

const manifest = read('reading/index.json');
const articleIds = new Set(articles.map(article => article.id));
for (const article of manifest.articles.filter(item => articleIds.has(item.id))) {
  article.figureCount = figures.figures.filter(figure => figure.article === article.id).length;
  article.hasCases = true;
}
write('reading/index.json', manifest);

const updates = read('reading/content-updates.json');
const entry = {
  id: 'content-batch96-20261213', collected: date, updated: date, timezone: 'Asia/Taipei',
  description: '第二次進場與取消回報共用同一個合成案例，補圖文、反例及自測。',
  articles: [], referencedArticles: [...articleIds],
  sources: articles.flatMap(article => [...article.reviews, ...(article.sources || [])].map(source => source.url)),
  notes: ['三篇待整理英文日報轉選段摘要，增補 Brooks 公開討論、Sierra Chart 文件和期交所問答。查核與略過見 docs/content-batch96.md。'],
};
updates.batches = [entry, ...updates.batches.filter(item => item.id !== entry.id)];
write('reading/content-updates.json', updates);
