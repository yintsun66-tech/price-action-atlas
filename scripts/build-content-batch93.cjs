require('./build-content-batch92.cjs');

const fs = require('node:fs');
const path = require('node:path');
const [lateNovember, insideBar, contractingRange, woods] = require('./zh-core-source-reviews-66.json');
const date = '2026-12-13';
const dist = path.join(__dirname, '../dist');
const read = file => JSON.parse(fs.readFileSync(path.join(dist, file), 'utf8'));
const write = (file, value) => fs.writeFileSync(path.join(dist, file), JSON.stringify(value, null, 2) + '\n');
const lessonRef = lateNovember.courseRefs[0];

function updateLesson(id, {heading, paragraphs, quiz, reviews, figure}) {
  const file = 'reading/articles/' + id + '.json';
  const article = read(file);
  article.sections = [...article.sections.filter(section => section.heading !== heading), {heading, paragraphs}];
  article.caseQuiz = [...(article.caseQuiz || []).filter(item => item.question !== quiz.question), quiz];
  for (const review of reviews) {
    if (article.sources.some(source => source.url === review.url)) continue;
    article.sources.push({
      title: review.sourceTitleZh, originalTitle: review.sourceTitle, url: review.url,
      author: review.authorConfirmed, language: '英文', published: review.published, checked: review.checked,
      access: review.evidence.accessMethod, scope: review.readScope + review.dateNoteZh,
      license: '本站繁中摘要，附英文原文。',
    });
  }
  article.courseRefs = [...article.courseRefs.filter(ref => ref.unit !== lessonRef.unit), lessonRef];
  article.revision = date;
  write(file, article);
  return {
    ...figure, article: id, afterSection: article.sections.length - 1, synthetic: true,
    mobileSrc: figure.src, mobileWidth: figure.width, mobileHeight: figure.height,
  };
}

const setup = '本站合成例。沿用 25,000–25,120 的外框，假設事先也畫出 25,080–25,100 的內框。十分鐘棒依序在 10:10 收 25,110、10:20 收 25,125、10:30 收 25,130。這三個收盤取自本網站的區間練習，另設時間與小區間，未補作開盤或棒內路徑。';
const additions = [
  updateLesson('bp2-range-location', {
    heading: '進階｜突破小區間後，距大區間上緣還有多少？',
    paragraphs: [
      setup,
      '10:10 的 25,110 比小區間上緣高 10 點，也比大區間上緣低 10 點。按十分鐘收盤看，先記「已出內框、仍在外框內」。到 10:20，25,125 才是這組紀錄第一次收在外框上緣之外。10:30 再收 25,130，這時才有第二次外側收盤。',
      '反例｜把 25,100 的站上記成已突破 25,120，就會漏記兩者之間的 10 點剩餘距離。Galen Woods 將已形成的盤整區用於支撐、壓力與空間判讀。Brad 也把日線內包棒與較短週期的緊縮分開描述。本站這組兩層邊界用來練習對齊參考線，18B「交易區間與突破模式」只供相關補讀。',
    ],
    quiz: {
      question: '小區間上緣 25,100，大區間上緣 25,120。10:10 收 25,110 時，正確記錄是什麼？',
      choices: ['已出內框，仍在外框內；距外框上緣 10 點', '已同時突破兩個區間', '仍在內框內，因為尚未站上 25,120'],
      answerIndex: 0,
      explanation: '25,100 ＜ 25,110 ＜ 25,120。它已越過較近的上緣，距外框上緣仍差 10 點。10:20 收 25,125 時才第一次收在外框外。',
    },
    reviews: [insideBar, woods],
    figure: {
      id: 'range-inner-and-outer-close', title: '同一根棒可以出小框、留在大框裡',
      src: 'images/study/range-inner-and-outer-close.svg', width: 360, height: 304,
      caption: '本站合成例。10:10 的收盤夾在兩條上緣之間；10:20、10:30 依序收在外框外。',
      alt: '內框 25,080 到 25,100，外框 25,000 到 25,120。10:10 收 25,110，距大區間上緣 10 點；10:20 收 25,125，10:30 收 25,130。',
    },
  }),
  updateLesson('brooks-context-first', {
    heading: '進階｜十分鐘收在外側，三十分鐘可以改標籤嗎？',
    paragraphs: [
      setup,
      '再假設三十分鐘背景採同來源、同價格口徑的 10:00–10:30 棒，並以 25,120 當外框上緣。10:20 時可記十分鐘已收 25,125，三十分鐘欄仍標未完成。若 10:30 三十分鐘棒最終收 25,130，且資料到齊與確認於 10:30:03 完成，這筆較高週期紀錄才可自 10:30:03 使用。',
      '反例｜把 10:30:03 的三十分鐘結果回填到 10:20，就等於給早一個決策時點多看一根十分鐘棒。Brad 的兩篇日報同時保留大區間位置、偏向與短週期發展。本站時點規則是研究假設；兩個週期共用行情，不能把它們視為彼此獨立的確認。相關主題可查 18B「交易區間與突破模式」。',
    ],
    quiz: {
      question: '10:20 的十分鐘棒收 25,125，較高週期資料直到 10:30:03 才可用。10:20 該如何更新？',
      choices: ['把兩個週期都記成已在外側收盤', '更新十分鐘的外側收盤；三十分鐘保留未完成', '把稍後的 25,130 同時寫入兩個週期'],
      answerIndex: 1,
      explanation: '10:20 可核對十分鐘的 25,125；此時三十分鐘棒尚未結束。合成例到 10:30:03 才可另加三十分鐘收 25,130 的紀錄，保留原時點。',
    },
    reviews: [lateNovember, contractingRange],
    figure: {
      id: 'context-event-time-nested-range', title: '同一條上緣，兩個週期的可用時間不同',
      src: 'images/study/context-event-time-nested-range.svg', width: 360, height: 299,
      caption: '本站合成例。10:20 先寫十分鐘外側收盤；10:30:03 才能更新三十分鐘欄。',
      alt: '外框上緣 25,120。10:20 十分鐘收 25,125，三十分鐘仍未結束。10:30:03 確認三十分鐘收 25,130。',
    },
  }),
];

const figures = read('reading/figures.json');
const ids = new Set(additions.map(figure => figure.id));
figures.checked = date;
figures.figures = [...figures.figures.filter(figure => !ids.has(figure.id)), ...additions];
write('reading/figures.json', figures);
fs.writeFileSync(path.join(dist, 'reading/figures.js'),
  '/* Original teaching-image metadata. No market data. */\nglobalThis.AtlasFigureData=' + JSON.stringify(figures) + ';\n');

const manifest = read('reading/index.json');
const articleIds = new Set(additions.map(figure => figure.article));
for (const article of manifest.articles.filter(item => articleIds.has(item.id))) {
  article.figureCount = figures.figures.filter(figure => figure.article === article.id).length;
  article.hasCases = true;
}
write('reading/index.json', manifest);

const updates = read('reading/content-updates.json');
const entry = {
  id: 'content-batch93-20261213', collected: date, updated: date, timezone: 'Asia/Taipei',
  description: '對齊盤整內外框與兩個週期的收盤時間。',
  articles: [], referencedArticles: [...articleIds],
  sources: [lateNovember, insideBar, contractingRange, woods].map(review => review.url),
  notes: ['三筆既有待查核報告轉選段摘要，新增一筆公開教學正文摘要。採用與略過見 docs/content-batch93.md。'],
};
updates.batches = [entry, ...updates.batches.filter(item => item.id !== entry.id)];
write('reading/content-updates.json', updates);
