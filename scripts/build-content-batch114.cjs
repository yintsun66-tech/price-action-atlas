require('./build-content-batch113.cjs');

const fs = require('node:fs');
const path = require('node:path');
const reviews = require('./zh-core-source-reviews-87.json');
const dist = path.join(__dirname, '../dist');
const read = file => JSON.parse(fs.readFileSync(path.join(dist, file), 'utf8'));
const write = (file, value) => fs.writeFileSync(path.join(dist, file), JSON.stringify(value, null, 2) + '\n');
const date = '2026-12-15';
const shared = '本站合成例採同一日盤與同一種收盤價。較早兩天收 104、102，第 1 日低點 97、收盤 99，當天三日簡單移動平均（SMA）約為 101.67。第 2 日 09:40 的十分鐘棒收 98，10:20 的十分鐘棒收 96。兩條路徑在 10:20 前資料相同；第 2 日收盤可能是甲的 98 或乙的 102，兩種結局分開計算。';
const lessons = [
  {
    id:'pp2-closed-higher-frame',
    heading:'進階｜上午已有兩根收低，為什麼日線只能記一天？',
    paragraphs:[
      shared,
      '10:20 可記錄十分鐘棒收在第 1 日低點 97 下方。此時第 2 日的日收尚未確定，記為待確認，不能把一根十分鐘棒的 96 填進日線收盤欄。先把「盤中收破前低」與「連續兩日各收在當日均線下」分成兩個欄位。前者已有證據，後者還需第 2 日的收盤。',
      '假設第 2 日日盤在 13:45 結束，13:45:03 收齊資料並算完三日均線。甲用 102、99、98 算得約 99.67，連續第二日收在當日均線下。乙用 102、99、102 得 101.00，當日收 102 在均線上方，連續紀錄中斷。兩種情境的日線結論只能在核對完成後使用。若日資料缺漏，延續狀態應保留待核對。',
      'Brad Wolff 曾把拉回均線下的盤中發展、後續日收條件，以及五分鐘圖的短線走勢分開寫。和既有 TradingView 繁中多週期說明一起讀時，先分清圖上顯示的值和已完成日線的值。本站時刻與價格均為自編，未採用平台預設均線參數。',
    ],
    quiz:{
      question:'第 2 日 10:20 的十分鐘棒收 96，已低於第 1 日低點 97。此時可以確認什麼？',
      choices:['十分鐘棒已收破前低；第二個日收盤仍待確認','連續兩個日收盤已在各自日均線下','已知第 2 日的日收盤是 96'],
      answerIndex:0, explanation:'96 是 10:20 的十分鐘收盤。可以判定十分鐘棒收破 97；第二個日收盤仍待確認。第 2 日結束且資料到齊後，才用三個日收盤重算。',
    },
    sourceReviews:[reviews[1],reviews[2],reviews[5]],
  },
  {
    id:'bp2-breakout-followthrough',
    heading:'進階｜連續日收低於均線，也等於收破前低嗎？',
    paragraphs:[
      shared,
      '先定兩個問題。第一題查連續兩個已完成日收盤，各自是否低於當日三日均線。第二題查第 2 日日收盤是否低於第 1 日的低點 97。甲於第 2 日收 98，三日均線約 99.67，所以第一題成立。但 98 仍高於 97，第二題不成立。乙收 102、三日均線 101.00，兩題都不成立。',
      '反例｜把兩條路徑共用的十分鐘收盤 96 當成「第二日日收破前低」，會把甲乙兩案都標錯。用收破均線當成收破前低，也會誤判甲。複盤時保留事件、週期和價位，讓讀者看見證據支持的是哪一項。這些欄位沒有設定委託、成交或第三日方向。',
      '延伸核對日報用語時，Brad Wolff 在 2023-05-15 報告裡的「接近 50%」說的是當時窄幅日線的突破方向。2025-08-20 日報的「50% 回檔」描述八月漲幅回撤的價格比例。兩句的 50% 各有自己的對象，可在「來源與授權」逐一查看。',
    ],
    quiz:{
      question:'第 2 日走甲，第 2 日日收為 98、三日均線約 99.67，第 1 日低點 97。哪兩個結果正確？',
      choices:['連續日收低於均線；第 2 日日收也收破 97','連續日收低於均線；第 2 日日收未低於 97','連續日收低於均線不成立；第 2 日日收收破 97'],
      answerIndex:1, explanation:'甲的兩個日收分別為 99 與 98，各低於當日均線；第 2 日的 98 仍高於 97，因此未日收破前低。10:20 收 96 只提供十分鐘證據。',
    },
    sourceReviews:[reviews[0],reviews[2],reviews[3],reviews[4]],
  },
];
for (const lesson of lessons) {
  const file = 'reading/articles/' + lesson.id + '.json';
  const article = read(file);
  article.sections = [...article.sections.filter(section => section.heading !== lesson.heading), {
    heading:lesson.heading, paragraphs:lesson.paragraphs,
  }];
  article.caseQuiz = [...(article.caseQuiz || []).filter(item => item.question !== lesson.quiz.question), lesson.quiz];
  for (const review of lesson.sourceReviews) {
    if (article.sources.some(item => item.url === review.url)) continue;
    article.sources.push({
      title:review.sourceTitleZh, originalTitle:review.sourceTitle, url:review.url, author:review.authorConfirmed,
      language:'英文', published:review.published, checked:review.checked, access:review.evidence.accessMethod,
      scope:review.readScope + ' ' + review.dateNoteZh, license:'本站繁中選段摘要及原文連結。',
    });
  }
  article.revision = date;
  write(file, article);
}

const figureArticle = 'pp2-closed-higher-frame';
const figureId = 'two-intraday-closes-two-daily-outcomes';
const src = 'images/study/' + figureId + '.svg';
const figure = {
  id:figureId, article:figureArticle, src, mobileSrc:src, width:640, height:650, mobileWidth:640, mobileHeight:650,
  synthetic:true,
  title:'同樣兩個盤中收盤，日線可以有兩種結果',
  alt:'第 1 日低 97、日收 99、均線 101.67。第 2 日 09:40 十分鐘收 98、10:20 收 96。在 13:45:03 資料確認後，甲日收 98、均線 99.67，連續兩日收在均線下；乙日收 102、均線 101.00，連續中斷。兩案的第 2 日日收均高於前一日低點 97。',
  caption:'同一組合成資料。盤中只讀十分鐘收盤。兩條日線分支都在 13:45:03 才能確定，日期與時刻皆為題目設定。',
  afterSection:read('reading/articles/' + figureArticle + '.json').sections.length - 1,
};
const figures = read('reading/figures.json');
figures.checked = date;
figures.figures = [...figures.figures.filter(item => item.id !== figureId), figure];
write('reading/figures.json', figures);
fs.writeFileSync(path.join(dist,'reading/figures.js'), '/* Original teaching-image metadata. No market data. */\nglobalThis.AtlasFigureData=' + JSON.stringify(figures) + ';\n');

const ids = lessons.map(lesson => lesson.id);
const manifest = read('reading/index.json');
for (const article of manifest.articles.filter(item => ids.includes(item.id))) {
  article.hasCases = true;
  article.figureCount = figures.figures.filter(item => item.article === article.id).length;
}
write('reading/index.json', manifest);
const log = read('reading/content-updates.json');
const entry = {
  id:'content-batch114-20261215', collected:date, updated:date, timezone:'Asia/Taipei',
  description:'用同一組盤中收盤與兩種日收，分辨均線下跟進與收破前低。',
  articles:[], referencedArticles:ids, sources:reviews.map(review => review.url),
  notes:['兩篇原創練習、一張原創圖。完成五筆既有待查核來源與一筆新公開論壇選讀的繁中摘要。'],
};
log.batches = [entry, ...log.batches.filter(item => item.id !== entry.id)];
write('reading/content-updates.json', log);
