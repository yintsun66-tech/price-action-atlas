require('./build-content-batch98.cjs');

const fs = require('node:fs');
const path = require('node:path');
const reviews = require('./zh-core-source-reviews-72.json');
const dist = path.join(__dirname, '../dist');
const read = file => JSON.parse(fs.readFileSync(path.join(dist, file), 'utf8'));
const write = (file, value) => fs.writeFileSync(path.join(dist, file), JSON.stringify(value, null, 2) + '\n');
const date = '2026-12-13';

function updateLesson(id, heading, paragraphs, sources, updatePractice) {
  const file = 'reading/articles/' + id + '.json';
  const article = read(file);
  article.sections = [...article.sections.filter(section => section.heading !== heading), {heading, paragraphs}];
  article.revision = date;
  for (const review of sources) {
    if (article.sources.some(source => source.url === review.url)) continue;
    article.sources.push({
      title: review.sourceTitleZh, originalTitle: review.sourceTitle, url: review.url,
      author: review.authorConfirmed, language: '英文', published: review.published, checked: review.checked,
      access: review.evidence.accessMethod, scope: review.readScope + review.dateNoteZh,
      license: '本站繁中選段摘要，附英文原文。',
    });
  }
  updatePractice(article);
  write(file, article);
}

const breakout = 'bp2-failed-breakout';
updateLesson(breakout, '進階｜先停在 110，下一步才知道是否收回', [
  '先打開「先做逐步練習」。起始畫面只揭露到第 4 棒，你可以保留當下已知的收線與上緣位置。到每一個新時點，再回答眼前的題目。想重看先前證據，可以用前一根回退。',
  '反例｜把盤中碰線、收在線上與收在線內都記成同一個狀態，結果會把收回判早。原先的 110 與已揭露的高低收不改。圖中的價格和問題都是本站教學例，沒有訂單回報及棒內先後。',
  'Brad Wolff 的 2025-02-21 日報把可能的上破失敗與多方的回測讀法並列。2026-03-09 的日報從反向案例區分向下突破可能失敗、當天回升與隔天跟進。兩篇都是作者當時的語境，練習使用的收盤門檻與時點另由本站設定。',
], reviews.slice(0,2), article => {
  article.chartCase.startAt = 4;
  article.chartCase.notes[4] = '這一根同時有線上方與線下方的價格。請用圖下的收盤值作答。';
  article.chartCase.notes[5] = '和第 5 棒比較，哪一項收盤判讀是這一根才補上的？';
  const checkpoints = [
    {
      afterBar: 5,
      question: '第 5 棒收在 110，上緣也是 110。當時可記「已收回區域內」嗎？',
      choices: ['已收回，因為盤中低 109', '目前收在線上，還未出現內側收盤', '仍然收在線外'],
      answerIndex: 1,
      explanation: '低點 109 說明盤中曾低於上緣。收盤恰為 110，既不高於，也不低於上緣。',
    },
    {
      afterBar: 6,
      question: '第 6 棒收在 107。哪一筆紀錄是這時才成立？',
      choices: ['第 6 棒已收回區域內', '第 4 棒上破從未發生', '第 5 棒早已收在區域內'],
      answerIndex: 0,
      explanation: '107 低於事前上緣 110。把這筆收回記在第 6 棒，第 5 棒仍為收在線上。',
    },
  ];
  article.caseQuiz = [...article.caseQuiz.filter(question=>!checkpoints.some(item=>item.question===question.question)), ...checkpoints];
});

const followThrough = 'community-failed-followthrough';
updateLesson(followThrough, '進階｜把等待、逾時和缺資料分開練', [
  '打開「先做逐步練習」時，畫面停在收回邊界後。只有正文已給的指定收盤價，折線沒有盤中高低。從這裡往前，先用事前條件記錄每次觀察，作答後才看解析。',
  '反例｜如果第二次收線的資料無法取得，窗口就不是可核對的完整樣本。即使畫面可以播放日線，也要確認分析所需的較短週期在同一區段有資料。TradingView 的公開說明列出有較高週期資料、較短週期卻取不到的情況；本站逐點練習中的已知價位由題目提供。',
], reviews.slice(2), article => {
  article.chartCase = {
    title: '兩次收線的窗口',
    context: '邊界 110。第 6 點後，只看接下來兩次收盤是否低於 106。',
    yDomain: [98,116],
    levels: [{price:110,label:'事前上緣 110'},{price:106,label:'續跌門檻 106',afterBar:6}],
    closes: [100,106,103,109,112,108,109,108.5,114],
    startAt: 6,
    notes: [
      '先讀已取得的第一點。','還在上緣以下。','價格仍在線內。','靠近上緣。','第一次收在線外。',
      '已收回區域內。現在才開始下一個觀察窗。',
      '只到第一次收線，先比較價格與門檻。',
      '已看到第二次收線，現在檢查原窗口。',
      '這個價位是原窗口結束後才知道。',
    ],
  };
  const first = {
    afterBar: 7,
    question: '第 7 點收 109，尚有一個收線觀察名額。這時怎麼記？',
    choices: ['第一筆未觸發，窗口仍開著', '已到期未觸發', '已跌破 106'],
    answerIndex: 0,
    explanation: '109 並未低於 106。原定兩次只用了一次，仍須等下一點。',
  };
  const retained = article.caseQuiz
    .filter(question=>question.question!==first.question)
    .map((question,i)=>i<2 ? {...question,afterBar:8+i} : question);
  article.caseQuiz = [first,...retained];
});

const identifiers = [breakout,followThrough];
const manifest = read('reading/index.json');
for (const article of manifest.articles.filter(item=>identifiers.includes(item.id))) {
  article.hasChart = true;
  article.hasCases = true;
}
write('reading/index.json',manifest);

const updates = read('reading/content-updates.json');
const entry = {
  id: 'content-batch99-20261213', collected: date, updated: date, timezone: 'Asia/Taipei',
  description: '兩篇突破案例加入逐步揭露題目。收盤折線只顯示已給價位。',
  articles: [], referencedArticles: identifiers, sources: reviews.map(review=>review.url),
  notes: ['續讀兩篇英文日報，新增回放資料覆蓋的官方英文說明。實讀範圍見 docs/content-batch99.md。'],
};
updates.batches = [entry,...updates.batches.filter(item=>item.id!==entry.id)];
write('reading/content-updates.json',updates);
