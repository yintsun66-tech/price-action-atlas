require('./build-content-batch109.cjs');

const fs = require('node:fs');
const path = require('node:path');
const reviews = require('./zh-core-source-reviews-83.json');
const dist = path.join(__dirname, '../dist');
const read = file => JSON.parse(fs.readFileSync(path.join(dist, file), 'utf8'));
const write = (file, value) => fs.writeFileSync(path.join(dist, file), JSON.stringify(value, null, 2) + '\n');
const date = '2026-12-14';
const course = reviews[0].courseRefs[0];
const shared = '本站合成四棒，各棒只用已收線的最高與最低。甲四根的高低區間依序是 100–104、101–105、100–104、101–105；乙是 100–102、101–103、102–104、103–105。兩段最高都是 105，最低都是 100，外框同為 5 點。';
const lessons = [
  {
    id:'bp2-range-location', heading:'進階｜外框同為 5 點，哪一組價格反覆落在同一帶？',
    paragraphs:[
      shared,
      '沿圖由左往右看。想找每根都涵蓋的價格，先取各棒最低價的最大值，再取各棒最高價的最小值。甲的兩個邊界是 101 與 104，所以共同涵蓋 101–104，寬 3 點。最後一棒收 102，仍在這條共同帶內。這條帶是四根棒共同涵蓋的價位，外框 100–105 則包含四根棒的所有極值。',
      '乙的下界候選為 103、上界候選為 102，沒有共同區。即使外框也是 5 點，收盤依序 101.5、102.5、103.5、104.5，四根棒的高點與低點也都上移。用外框寬度獨自判斷盤整，會把乙混入甲。',
      'Galen Woods 分開討論整段擁擠與單根窄幅棒。Brad Wolff 則分別在 E-mini 日線與五分鐘段落記區間。用本站的共同帶練習時，先固定週期與觀察窗，另看擺動方向及是否已破原背景。3 點、4 根都只是本題數字。',
    ],
    quiz:{
      question:'甲的最高 105、最低 100，最大低點為 101，最小高點為 104。共同涵蓋的區間是哪裡？',
      choices:['100–105，寬 5 點','101–104，寬 3 點','103–105，寬 2 點'],
      answerIndex:1,explanation:'每一棒的價位要同時在其高低點之間，因此下界取最高的低點 101，上界取最低的高點 104，寬度 104 − 101＝3 點。',
    }, sourceReviews:[reviews[1],reviews[2]],
  },
  {
    id:'bp2-trend-channel', heading:'進階｜相鄰棒都重疊，整段還能往同一方向走嗎？',
    paragraphs:[
      shared,
      '用乙逐棒計算。第一、二棒共同 101–102，第二、三棒共同 102–103，第三、四棒共同 103–104。相鄰重疊都寬 1 點，但把前三根一起看，只共同碰到 102，寬度已是 0。到第四根，最大低點 103 高於最小高點 102，連共通價位也沒有。',
      '分開兩欄記錄：相鄰棒是否接續，四根棒共同區是否存在。乙的收盤及高低點逐步上移，這些是在四根收線後可直接讀到的方向證據；之後會不會進入橫盤，仍需等新的棒。',
      'Brad Wolff 在 2024-03-01 的盤前分析同時提到日線重疊偏向橫盤，以及仍在緊多頭通道內。兩種觀察可以並存。本站算式只核對各棒高低及收盤的幾何關係，沒有代入作者的形態門檻或機率。',
    ],
    quiz:{
      question:'乙的相鄰棒每組都重疊 1 點。看到第三根收盤後，前三根的共同區是什麼？',
      choices:['共同價位只有 102，寬度為 0','共同帶是 101–103，寬 2 點','沒有共同價位，因為最後一根低點是 103'],
      answerIndex:0,explanation:'當時只看前三根。最大低點和最小高點都是 102，所以共用一個價格點。第四根低點 103 要等它收線後才納入。',
    }, sourceReviews:[reviews[0],reviews[2]],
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
      scope:review.readScope + review.dateNoteZh, license:'本站繁中正文摘要與原文連結。',
    });
  }
  if (!article.courseRefs.some(ref => ref.unit===course.unit && ref.url===course.url)) article.courseRefs.push(course);
  article.revision = date;
  write(file, article);
}

const figureId = 'shared-range-four-bars';
const figureArticle = 'bp2-range-location';
const figure = {
  id:figureId, article:figureArticle, src:'images/study/' + figureId + '.png',
  mobileSrc:'images/study/' + figureId + '.png', width:720, height:815, mobileWidth:720, mobileHeight:815, synthetic:true,
  title:'兩組外框都是 100–105，重疊方式不同',
  alt:'甲四根共同涵蓋 101–104，收盤依序 103、102、103、102。乙每兩根相鄰重疊 1 點，四根沒有共同區，收盤依序 101.5、102.5、103.5、104.5。',
  caption:'本站合成四棒。兩圖共用價格刻度。色帶標出甲的共同區，乙只保留各棒本身的高低。',
  afterSection:read('reading/articles/' + figureArticle + '.json').sections.length - 1,
};
const figures = read('reading/figures.json');
figures.checked = date;
figures.figures = [...figures.figures.filter(item => item.id !== figureId), figure];
write('reading/figures.json', figures);
fs.writeFileSync(path.join(dist,'reading/figures.js'), '/* Original teaching-image metadata. No market data. */\nglobalThis.AtlasFigureData=' + JSON.stringify(figures) + ';\n');
const manifest = read('reading/index.json');
const ids = lessons.map(lesson => lesson.id);
manifest.articles.find(item => item.id === figureArticle).figureCount =
  figures.figures.filter(item => item.article === figureArticle).length;
write('reading/index.json', manifest);

const log = read('reading/content-updates.json');
const entry = {
  id:'content-batch110-20261214', collected:date, updated:date, timezone:'Asia/Taipei',
  description:'用共用價位與相鄰重疊，分辨相同寬度下的反覆來回與高低點上移。',
  articles:[], referencedArticles:ids, sources:reviews.map(review => review.url),
  notes:['完成兩筆待讀日報及一筆新增文章的正文摘要；新增一張雙路徑合成圖，詳見 docs/content-batch110.md。'],
};
log.batches = [entry, ...log.batches.filter(item => item.id !== entry.id)];
write('reading/content-updates.json', log);
