require('./build-content-batch102.cjs');

const fs = require('node:fs');
const path = require('node:path');
const reviews = require('./zh-core-source-reviews-76.json');
const dist = path.join(__dirname, '../dist');
const read = file => JSON.parse(fs.readFileSync(path.join(dist, file), 'utf8'));
const write = (file, value) => fs.writeFileSync(path.join(dist, file), JSON.stringify(value, null, 2) + '\n');
const date = '2026-12-14';
const chartCase = {
  title: '兩個已知上緣，同一組已收線棒',
  context: '本站合成三根棒。研究前已寫下小區間 98–104 與大區間 98–108。先在每根收線後記最高價、收盤及對應區間。',
  startAt: 1,
  yDomain: [96, 112],
  levels: [
    {price:104,label:'小 104'},
    {price:108,label:'大 108'},
    {price:98,label:'下緣 98'},
  ],
  bars: [
    {o:103,h:109,l:102,c:106},
    {o:106,h:107,l:103,c:105},
    {o:105,h:106,l:100,c:101},
  ],
  notes: [
    '第一根高 109、收 106。先判斷最高價與收盤各自是否越過兩條線。',
    '第二根開 106、低 103、收 105。比較本根陰陽、前棒低點 102，以及小區間上緣 104。',
    '第三根收 101，低於小區間上緣 104，且仍高於兩個區間的下緣 98。更新當下記錄，保留前兩根的判讀。',
  ],
};
const lessons = [
  {
    id:'brooks-breakout-test',
    heading:'進階｜先寫邊界，再寫突破的哪一層',
    paragraphs:[
      '本站合成練習使用事前已知的小區間 98–104 與大區間 98–108。第一根高 109、收 106。以最高價判斷，兩條上緣都曾越過。按收線判斷，只收在小區間外側。同一根棒可以同時有一個外側收盤和另一個僅盤中越界的記錄。',
      '第二根收 105，仍在 104 以上。第三根收 101 才收回小區間內，同時留在大區間內。逐根追加。即使第三根讓你改變假說，第一根最高 109、收 106 的判讀仍有保留價值。',
      '反例｜只說「已經突破」會把盤中最高價和收盤混成同一欄。事後把小區間上緣從 104 移到 108，也會把第一根外側收盤改寫成未收外側。遇到兩種合理邊界，就從一開始把它們分列。',
      '延伸選讀｜Brad 在 2023 年 1 月 5 日日報把十二日緊區間和更大的盤整分開。10 月 5 日的另一篇則先記日線跌破既有低點及反轉，再等待買盤跟進。兩篇都是歷史行情的判讀，本題價位為本站自編。',
    ],
    questions:[
      {afterBar:1,question:'第一根高 109、收 106。如何登記兩個上緣？',choices:['兩條線都收在外側','兩條都曾越過，只有 104 收在外側','108 從未越過'],answerIndex:1,explanation:'最高價 109 高於 104 和 108。收盤 106 高於 104，仍低於 108。兩個欄位要分開。'},
      {afterBar:3,question:'第三根收 101 後，原來第一根的標記需要刪除嗎？',choices:['刪除第一根的小區間外側收盤','保留第一根記錄，追加第三根收回小區間','將第一根改成已收在大區間外'],answerIndex:1,explanation:'106 是第一根當時的收盤。101 是第三根的新證據。把後續收回寫成追加事件，才留得下兩者。'},
    ],
    reviews:[reviews[0],reviews[1]],
  },
  {
    id:'brooks-pullback-language',
    heading:'進階｜陰棒、跌破前棒低點與收回區間',
    paragraphs:[
      '沿用同一組合成價格。第二根開 106、低 103、收 105，是一根陰棒；它的低點 103 仍高於前棒低點 102。盤中曾低於小區間上緣 104，收盤又回到 104 之上。三個條件可以分開記錄。',
      '第三根低 100、收 101。它跌破前一根低點 103，並收回 98–104 小區間。若把它叫作小區間的上破失敗，應附上本文採用的收回條件。更大範圍是否反轉仍需其他結構證據。',
      '反例｜單看第二根的陰棒就宣告已跌破前棒低點、或已收回小區間，兩項都和價格資料不符。Brooks 公開論壇也有讀者問這兩個條件的差別，原頁未取得講師答覆。本站範例用價格直接檢查。',
    ],
    questions:[
      {afterBar:2,question:'第二根開 106、低 103、收 105；前一根最低 102。當下可確認什麼？',choices:['陰棒，盤中低於 104，但未跌破前棒低點或收回小區間','跌破前棒低點，且收回小區間','只要收陰就已確認大區間趨勢反轉'],answerIndex:0,explanation:'收 105 低於開 106。低 103 雖低於 104，仍高於前低 102，且 105 收在 104 以上。'},
      {afterBar:3,question:'第三根低 100、收 101。只用題目資料，最精確的標籤是什麼？',choices:['小區間上破失敗，並已證明更大週期反轉','跌過前棒低點 103 並收回小區間，更大範圍未判定','盤中越界，收盤仍留在 104 以上'],answerIndex:1,explanation:'100 低於 103，101 在 98–104 之內。這可更新小區間標籤；大區間趨勢仍待確認。'},
    ],
    reviews:[reviews[0],reviews[2]],
  },
];

for (const lesson of lessons) {
  const file = 'reading/articles/' + lesson.id + '.json';
  const article = read(file);
  article.sections = [...article.sections.filter(section => section.heading !== lesson.heading), {
    heading: lesson.heading, paragraphs: lesson.paragraphs,
  }];
  article.chartCase = chartCase;
  const existing = (article.caseQuiz || []).filter(q => !lesson.questions.some(item => item.question === q.question));
  article.caseQuiz = [...existing, ...lesson.questions];
  for (const review of lesson.reviews) {
    if (article.sources.some(source => source.url === review.url)) continue;
    article.sources.push({
      title: review.sourceTitleZh, originalTitle: review.sourceTitle, url: review.url, author: review.authorConfirmed,
      language: '英文', published: review.published, checked: review.checked, access: review.evidence.accessMethod,
      scope: review.readScope + review.dateNoteZh, license: '本站繁中選段摘要及原文連結。',
    });
  }
  const ref = reviews[0].courseRefs[0];
  if (!article.courseRefs.some(existing => existing.url === ref.url)) article.courseRefs.push(ref);
  article.revision = date;
  write(file, article);
}

const ids = new Set(lessons.map(lesson => lesson.id));
const manifest = read('reading/index.json');
for (const article of manifest.articles.filter(item => ids.has(item.id))) {
  article.hasChart = true;
  article.hasCases = true;
}
write('reading/index.json', manifest);
const log = read('reading/content-updates.json');
const entry = {
  id:'content-batch103-20261214', collected:date, updated:date, timezone:'Asia/Taipei',
  description:'同一組已收線棒，分辨跨過哪條邊界與何時收回區間。',
  articles:[], referencedArticles:[...ids], sources:reviews.map(review => review.url),
  notes:['實讀兩筆既有待讀日報與一則公開會員問題。採用及略過見 docs/content-batch103.md。'],
};
log.batches = [entry, ...log.batches.filter(item => item.id !== entry.id)];
write('reading/content-updates.json', log);
