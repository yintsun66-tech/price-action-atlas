require('./build-content-batch105.cjs');

const fs = require('node:fs');
const path = require('node:path');
const reviews = require('./zh-core-source-reviews-79.json');
const dist = path.join(__dirname,'../dist');
const read = file => JSON.parse(fs.readFileSync(path.join(dist,file),'utf8'));
const write = (file,value) => fs.writeFileSync(path.join(dist,file),JSON.stringify(value,null,2) + '\n');
const date = '2026-12-14';
const figure = {
  id:'wyckoff-spread-tr-quote', article:'wyckoff-effort',
  src:'images/study/wyckoff-spread-tr-quote.svg', mobileSrc:'images/study/wyckoff-spread-tr-quote.svg',
  width:440, height:477, mobileWidth:440, mobileHeight:477, synthetic:true,
  title:'同一組資料的三種價差',
  alt:'前收 98，現棒高 108、低 100。棒幅 8，真實波幅 10。同時最佳買價 104、最佳賣價 105，報價差 1。',
  caption:'本站合成例。8 與 10 都從 K 棒價格算出，1 來自同一時點的第一檔報價。',
};
const terms = [
  {en:'True Range (TR)',zh:'真實波幅',note:'以當棒最高、最低與前收的最遠距離計算。ATR 是把 TR 作平滑後的指標。'},
  {en:'Bid–ask spread',zh:'買賣報價差',note:'本例使用同一時點的最佳賣價減最佳買價，未含滑價或費用。'},
];
const lessons = [
  {
    id:'wyckoff-effort',
    heading:'進階｜同一根棒，為什麼有 8、10 和 1 三個數字？',
    paragraphs:[
      '本站合成例先給定前收 98，現棒開 101、高 108、低 100、收 104，另給收線時同時可見的最佳買價 104、最佳賣價 105。威科夫公開課綱的 spread 指棒幅（bar range），高 108 減低 100 是 8 點；實體從開 101 到收 104，為向上 3 點。評估「努力與結果」還要再看成交量及所在位置。',
      '真實波幅（True Range，TR）也看前一根收盤。因為前收 98 低於這一根的最低價，最高 108 減前收 98 得 10 點。買賣報價差（bid–ask spread）來自同一時點的兩筆報價，105 減 104 得 1 點。三個量各自記入自己的欄位。',
      '反例｜只把最佳買價改成 102、最佳賣價改成 106，價棒與前收全保留。新快照的報價差變為 4 點，已收線的棒幅仍是 8，真實波幅仍是 10。兩張報價快照是同一價棒資料的兩種假設，無法由此重建時段內平均報價差。',
    ],
    quiz:{
      question:'前收 98、現棒高 108、低 100，同時最佳買 104、賣 105。棒幅、TR、報價差各是多少？',
      choices:['8、10、1 點','10、8、1 點','8、1、10 點'],
      answerIndex:0,
      explanation:'棒幅 108 − 100 = 8。TR 納入前收 98，最大距離為 108 − 98 = 10。報價差是 105 − 104 = 1。',
    },
    reviews,
  },
  {
    id:'school4-comparison',
    heading:'進階｜只有 K 棒與總量，哪些數字還需要報價？',
    paragraphs:[
      '沿用威科夫篇的前收 98、現棒開 101、高 108、低 100、收 104。價格行為先看收盤位置：104 距棒底 4 點，正好在 8 點棒幅的一半。威科夫比較這個價格結果和同口徑的成交總量。兩者共用這組價格證據；ICT 若要描述結構或缺口，還需要它所定義的多棒條件。',
      '如果還給了當下最佳買 104、賣 105，就能另記 1 點報價差。換成最佳買 102、賣 106 時，報價差為 4 點。同一根 OHLC 可以對應不同報價快照。報價差也不能當成主動成交量差（Delta），後者需要另有可核對的成交分類。',
      '反例｜匯入只含價棒與成交總量時，仍可算棒幅 8 點。若也有前收 98，便能算真實波幅 10 點。由於缺同時的買賣報價，報價差留空；由於沒有主動成交分類，Delta 也留空。',
    ],
    quiz:{
      question:'只有前收和同一根 K 棒的 OHLC、總量，哪些數字可以從這份資料核對？',
      choices:['只有最佳買賣報價差','棒幅與真實波幅；報價差和 Delta 都待查','只要知道高低點，就能倒推報價差和 Delta'],
      answerIndex:1,
      explanation:'棒幅 8 與真實波幅 10 都能由給定價格重算。報價差需要同時的最佳買賣報價，Delta 另需可核對的成交分類。',
    },
    reviews,
  },
];

for(const lesson of lessons){
  const file = 'reading/articles/' + lesson.id + '.json';
  const article = read(file);
  article.sections = [...article.sections.filter(section => section.heading !== lesson.heading), {
    heading:lesson.heading, paragraphs:lesson.paragraphs,
  }];
  article.caseQuiz = [...article.caseQuiz.filter(item => item.question !== lesson.quiz.question),lesson.quiz];
  for(const term of terms){
    if(!article.glossary.some(item => item.en === term.en)) article.glossary.push(term);
  }
  for(const review of lesson.reviews){
    if(article.sources.some(source => source.url === review.url)) continue;
    article.sources.push({
      title:review.sourceTitleZh, originalTitle:review.sourceTitle, url:review.url, author:review.authorConfirmed,
      language:'英文', checked:review.checked, access:review.evidence.accessMethod,
      scope:review.readScope + review.dateNoteZh, license:'本站繁中選段摘要及原文連結。',
    });
  }
  if(lesson.id === figure.article) figure.afterSection = article.sections.length - 1;
  article.revision = date;
  write(file,article);
}
const figures = read('reading/figures.json');
figures.checked = date;
figures.figures = [...figures.figures.filter(item => item.id !== figure.id),figure];
write('reading/figures.json',figures);
fs.writeFileSync(path.join(dist,'reading/figures.js'),
  '/* Original teaching-image metadata. No market data. */\nglobalThis.AtlasFigureData=' + JSON.stringify(figures) + ';\n');

const manifest = read('reading/index.json');
manifest.articles.find(item => item.id === figure.article).figureCount =
  figures.figures.filter(item => item.article === figure.article).length;
write('reading/index.json',manifest);

const log = read('reading/content-updates.json');
const entry = {
  id:'content-batch106-20261214', collected:date, updated:date, timezone:'Asia/Taipei',
  description:'用同一根棒分開計算威科夫棒幅、真實波幅與買賣報價差。',
  articles:[], referencedArticles:lessons.map(item => item.id), sources:reviews.map(item => item.url),
  notes:['附三筆英文原始文件選段摘要。採用與略過見 docs/content-batch106.md。'],
};
log.batches = [entry,...log.batches.filter(item => item.id !== entry.id)];
write('reading/content-updates.json',log);
