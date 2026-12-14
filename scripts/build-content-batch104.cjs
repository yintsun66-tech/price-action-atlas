require('./build-content-batch103.cjs');

const fs = require('node:fs');
const path = require('node:path');
const reviews = require('./zh-core-source-reviews-77.json');
const dist = path.join(__dirname, '../dist');
const read = file => JSON.parse(fs.readFileSync(path.join(dist, file), 'utf8'));
const write = (file, value) => fs.writeFileSync(path.join(dist, file), JSON.stringify(value, null, 2) + '\n');
const date = '2026-12-14';
const figure = {
  id:'flow-trade-fill-reconciliation',
  article:'flow-footprint',
  src:'images/study/flow-trade-fill-reconciliation.svg',
  width:440, height:436, synthetic:true,
  mobileSrc:'images/study/flow-trade-fill-reconciliation.svg',
  mobileWidth:440, mobileHeight:436,
  title:'同一段成交，只計一次成交量',
  alt:'起始賣方掛量 20 口。第一事件主動成交 9 口，被動成交 4 和 5 口，掛量更新到 11。第二事件主動成交 3 口，被動成交 3 口，掛量更新到 8。成交量合計 12 口。',
  caption:'本站合成的直接委託事件。主動成交 T 和被動成交 F 描述同一批撮合，簿況由已給定的 C 減量更新。',
};

const lessons = [
  {
    id:'flow-footprint',
    heading:'進階｜同一撮合有 T 和 F，成交量算幾次？',
    paragraphs:[
      '先辨認資料的事件類型。Databento 逐筆委託資料（Market by Order，MBO）把主動方成交（Trade，T）與被動掛單成交（Fill，F）分列。每列都可能有數量，但同一次撮合可以同時出現在兩類紀錄裡。',
      '本站合成例在同一價位有兩次主動買進。第一事件 T 是 9 口，對應兩筆被動 F：4 口和 5 口。第二事件 T 是 3 口，對應一筆被動 F：3 口。本例以 T 統計是 9＋3＝12 口主動買量，用完整的被動明細核對也是 4＋5＋3＝12 口。T 有兩列，F 有三列。若把兩側加總為 24 口，就把同一段成交重算了。',
      '反例｜有隱含委託（implied orders）參與時，資料商可能給出完整的 T，但直接掛單的 F 只涵蓋一部分。這種差值應先記為待查的覆蓋差異。沒有核對原始欄位和事件關係前，既不能補成交，也不能把明細較少當成簿況缺單。',
    ],
    quiz:{
      question:'第一事件 T 9 口對應 F 4＋5 口，第二事件 T 3 口對應 F 3 口。總成交量與 T、F 列數各為多少？',
      choices:['24 口，T 有兩列、F 有三列','12 口，T 有兩列、F 有三列','12 口，T 和 F 都只有兩列'],
      answerIndex:1,
      explanation:'成交量可加總單側的 9＋3，結果 12 口。F 拆成 4、5、3 三列，仍是同一批成交。',
    },
    reviews:[reviews[0], reviews[1], reviews[2]],
  },
  {
    id:'flow-depth',
    heading:'進階｜成交與掛量變化都到了，該用哪一列更新？',
    paragraphs:[
      '沿用足跡篇的 9 口與 3 口。假定起始可見賣量 20 口，沒有新掛單或無關撤單。第一事件提供掛量減少 4 與 5 口的 C 紀錄；等到該事件更新完成，看到 20 − 4 − 5＝11 口。第二事件另有 3 口的 C，更新後為 8 口。',
      'Databento 此處的 C（Cancel）是取消或縮減掛單的資料事件，也可用來記錄成交後的簿況變動。學這個資料模型時，T、F 用來讀成交，不直接扣掉掛量；由 C 更新。F_LAST 是該商品在這一事件中的末筆旗標。若已按成交先行扣量，等相應 C 到來時必須核對並避免再扣。',
      '反例｜先把兩次 T 共 12 口從 20 減掉，再把對應的 C 共 12 口扣一次，就算成 −4 口。這是重複更新；本例最後可見量為 8 口。實際資料若只收到 C 4 口，還缺事件末筆或後續更新，先記為尚未核對，不能用 16 口替代事件結束的 11 口。',
    ],
    quiz:{
      question:'起始掛量 20 口，兩次撮合的對應 C 分別是 4、5 口以及 3 口。事件結束後分別剩多少？',
      choices:['第一事件剩 11 口，第二事件剩 8 口','第一事件剩 2 口，第二事件為 −4 口','第一事件剩 16 口，第二事件剩 13 口'],
      answerIndex:0,
      explanation:'按已給 C 更新，20 − 4 − 5 = 11，11 − 3 = 8。成交事件的數量另外核對，不能再從同一簿況扣一次。',
    },
    reviews:[reviews[1], reviews[2]],
  },
];

for(const lesson of lessons){
  const file = 'reading/articles/' + lesson.id + '.json';
  const article = read(file);
  article.sections = [...article.sections.filter(section => section.heading !== lesson.heading), {
    heading:lesson.heading, paragraphs:lesson.paragraphs,
  }];
  article.caseQuiz = [...article.caseQuiz.filter(item => item.question !== lesson.quiz.question), lesson.quiz];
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
figures.figures = [...figures.figures.filter(item => item.id !== figure.id), figure];
write('reading/figures.json',figures);
fs.writeFileSync(path.join(dist,'reading/figures.js'),
  '/* Original teaching-image metadata. No market data. */\nglobalThis.AtlasFigureData=' + JSON.stringify(figures) + ';\n');

const manifest = read('reading/index.json');
manifest.articles.find(item => item.id === figure.article).figureCount =
  figures.figures.filter(item => item.article === figure.article).length;
write('reading/index.json',manifest);

const log = read('reading/content-updates.json');
const entry = {
  id:'content-batch104-20261214', collected:date, updated:date, timezone:'Asia/Taipei',
  description:'同一撮合兩種成交列，按事件更新掛量並防止重複計算。',
  articles:[], referencedArticles:lessons.map(item => item.id), sources:reviews.map(item => item.url),
  notes:['附三筆英文原始文件選段；繁中與社群材料的實讀範圍見 docs/content-batch104.md。'],
};
log.batches = [entry,...log.batches.filter(item => item.id !== entry.id)];
write('reading/content-updates.json',log);
