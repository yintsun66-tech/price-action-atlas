require('./build-content-batch104.cjs');

const fs = require('node:fs');
const path = require('node:path');
const reviews = require('./zh-core-source-reviews-78.json');
const dist = path.join(__dirname,'../dist');
const read = file => JSON.parse(fs.readFileSync(path.join(dist,file),'utf8'));
const write = (file,value) => fs.writeFileSync(path.join(dist,file),JSON.stringify(value,null,2) + '\n');
const date = '2026-12-14';
const figure = {
  id:'pa3-label-availability-cutoff',
  article:'pa3-research-register',
  src:'images/study/pa3-label-availability-cutoff.svg',
  mobileSrc:'images/study/pa3-label-availability-cutoff.svg',
  width:440,height:505,mobileWidth:440,mobileHeight:505,synthetic:true,
  title:'10:00 凍結當下，哪些結果已可用？',
  alt:'甲從 09:10 觀察到 09:40 且立即可用，納入訓練。乙從 09:30 觀察到 09:50，但結果 10:05 才可用。丙從 09:40 觀察到 10:10，跨過起點。10:00 凍結時乙、丙都排除。',
  caption:'本站合成案例。這輪只納入 10:00 前已取得結果的訓練候選。10:00 是首次測試決策時點。',
};

const lessons = [
  {
    id:'pa3-research-register',
    heading:'進階｜在測試之前開始的樣本，訓練時都能用嗎？',
    paragraphs:[
      '先把三個時間分開。候選出現時只能用當時的價格資料。結果窗口結束後才能判定是否發生指定事件。回報或檔案實際可讀到的時間有時更晚。本站合成例在 10:00 凍結模型並開始測試，本輪只接受 10:00 之前已取得的訓練結果；恰好 10:00 到達者本輪也不收。',
      '甲 09:10 出現，09:40 結束且結果立刻可用，可納入。乙 09:30 出現，09:50 結束，但 10:05 才收到結果。丙 09:40 出現，觀察延至 10:10 才結束並取得結果。乙、丙雖比測試早出現，10:00 訓練快照都沒有可用結果。',
      '反例｜若在這個接縫前僅留出一列間隔（gap），按候選時間排列只會排除最後一列丙；乙還留在訓練候選。工具的 gap 以列數計算。候選出現時間未必等距，固定列數不代表固定分鐘，也沒有檢查晚到的結果。',
      '整段保留集依原定義使用。滾動起點可用來檢查開發期的樣本外表現。等待結果到齊後另訓練可用於更後的測試起點，不能讓改過的模型回頭預測之前的首筆測試。',
    ],
    quiz:{
      question:'10:00 凍結時，若只從訓練尾端留空一列，哪個未準備好的樣本仍會漏進來？',
      choices:['甲，因為 09:40 就完成','乙，因為 10:05 才有結果','丙，因為它永遠無法計算'],
      answerIndex:1,
      explanation:'最後一列丙被排除後，乙仍留在名單。但乙 09:50 結束、10:05 才可用，晚於 10:00。逐筆核對後，這輪只有甲可納入。',
    },
    reviews:[reviews[0],reviews[1]],
  },
  {
    id:'practice-pattern-laboratory',
    heading:'進階｜留兩個版本，分辨當時與後來能看到什麼',
    paragraphs:[
      '沿用研究登記篇的 10:00 凍結。甲在 09:40 可用、乙在 10:05 可用、丙在 10:10 可用。在 10:00 的訓練快照中寫「甲已可用，乙、丙尚不可用」；兩筆後到的結果另記到達時點，原快照保留。',
      '若另有一段事前排定的開發期滾動測試，下一個起點是 10:06，乙便可列入那個起點的訓練資料，丙仍未完成。以今日全檔案重新標記 10:00 當時的訓練集，混入了後來才知道的資料。',
      '反例｜即使名單已正確，也不能用整天的最大值、平均值或挑出的「最佳」特徵去準備每次的輸入。能從資料學出的前處理數值，每次都由合格訓練集估計，再用同一組值轉換對應的測試資料。測試真實結果等到事後才用於評分。',
      '本題只演示入選時點，三筆合成候選不足以估計策略表現。對真實研究另記商品、契約、時區、K 棒閉合與資料延遲，並對每一個起點獨立重作。',
    ],
    quiz:{
      question:'第二個事前排定的開發期測試起點是 10:06。兩次訓練的資料與平均值應如何處理？',
      choices:['10:00 與 10:06 都可用今天全數候選及平均值','10:00 只用甲；10:06 可用甲與乙；各次平均值只用自己的合格訓練資料','用 10:06 的甲與乙重新生成 10:00 的預測'],
      answerIndex:1,
      explanation:'10:00 時乙還沒取得。10:06 時甲、乙已可用，丙仍要等到 10:10。兩個起點保留自己的快照及前處理參數。',
    },
    reviews:[reviews[0],reviews[2]],
  },
];

for(const lesson of lessons){
  const file = 'reading/articles/' + lesson.id + '.json';
  const article = read(file);
  article.sections = [...article.sections.filter(section => section.heading !== lesson.heading), {
    heading:lesson.heading, paragraphs:lesson.paragraphs,
  }];
  article.caseQuiz = [...(article.caseQuiz || []).filter(item => item.question !== lesson.quiz.question),lesson.quiz];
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
manifest.articles.find(item => item.id === 'practice-pattern-laboratory').hasCases = true;
write('reading/index.json',manifest);

const log = read('reading/content-updates.json');
const entry = {
  id:'content-batch105-20261214', collected:date, updated:date, timezone:'Asia/Taipei',
  description:'在切分前核對事件結果的可用時間，並為每個測試起點保留訓練快照。',
  articles:[], referencedArticles:lessons.map(item => item.id), sources:reviews.map(item => item.url),
  notes:['附三筆英文原始文件的選段摘要。範圍與略過見 docs/content-batch105.md。'],
};
log.batches = [entry,...log.batches.filter(item => item.id !== entry.id)];
write('reading/content-updates.json',log);
