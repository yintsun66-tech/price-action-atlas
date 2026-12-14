require('./build-content-batch108.cjs');

const fs = require('node:fs');
const path = require('node:path');
const reviews = require('./zh-core-source-reviews-82.json');
const dist = path.join(__dirname, '../dist');
const read = file => JSON.parse(fs.readFileSync(path.join(dist, file), 'utf8'));
const write = (file, value) => fs.writeFileSync(path.join(dist, file), JSON.stringify(value, null, 2) + '\n');
const date = '2026-12-14';
const shared = '本站合成例。每次訊號收線時先登記：接下來 5 根棒內，是否至少有 1 根收盤嚴格高於已固定的訊號棒高點。五根都完整取得後，成立記 1，應觀察時窗內沒有出現則記 0。八筆依事前可見背景分成甲、乙各四筆。甲結果依序是 0、1、0、0，乙是 1、0、1、1。三套預測都在對應候選的訊號收線時寫下。A 全報 50%；B 對甲報 25%、對乙報 75%；C 剛好顛倒。';

const lessons = [
  {
    id:'pa3-bayes-evidence', heading:'進階｜平均機率同為 50%，哪一組符合實際比例？',
    paragraphs:[
      shared,
      '三套預測的平均值都是 50%，八筆合計也剛好 4／8 成立。按預測值分組才看出差別。B 的 25% 組實際 1／4，75% 組實際 3／4；C 的 25% 組實際 3／4，75% 組實際 1／4。A 只報 50%，因此圖上只有 50%、4／8 這一點，無法從輸出區分兩種背景。圖的橫軸是預測機率，縱軸是實際成立比例。',
      '兩個點落在對角線上只說明這八筆剛好對得上。每點只有四筆，其中一筆改變，實際比例就差 25 個百分點。保留每組筆數，並在事前定義相同的新資料上再檢查。若看過結果才貼 25% 和 75%，這份圖只能當教學或開發期回顧。',
      '讀作者機率時，先保留條件與範圍。Joseph Capo 分析 2026-06-07 發布的 BTC 週報時，將理想背景下楔形頂後的反轉估計寫為 70%–75%；對該圖，因長期多頭慣性而降至約 50%–60%。文章沒有給可重現的反轉期限與分母，本站保留為作者估計，無法直接放進上面的五棒評分表。',
    ],
    quiz:{
      question:'C 的整體平均預測是 50%，也剛好有一半成立。只看 C 報 25% 的四筆，實際成立比例是多少？',
      choices:['25%，因為整體平均相同','50%，因為八筆有四筆成立','75%，因為這組正是 3／4 成立的乙'],
      answerIndex:2,explanation:'C 把 25% 分給乙，乙有 3／4 成立，為 75%。需按預測分組，才能看出平均值掩蓋的差異。',
    }, sourceReviews:[reviews[0],reviews[2]],
  },
  {
    id:'pa3-winrate-uncertainty', heading:'進階｜同一組八筆預測，如何按結果計分？',
    paragraphs:[
      shared,
      '布里爾分數（Brier score）在這份二元算例是逐筆做「機率 p 減去結果 y，再平方」，最後除以 8。A 的每筆差距都是 0.5，得 0.25。B 的甲組把一次成立報成 0.25，該筆是 0.5625；另外三筆沒成立，各是 0.0625。乙組有同樣一大三小的平方差，B 全部為 0.1875。C 的各組各有三筆 0.5625、一筆 0.0625，整體為 0.4375。',
      '在同一批候選裡，B 的分數最低。要看機率與實際比例是否貼合，還要回去看分組和樣本數。正式比較時，先在評估期以前固定基準機率與每一筆的事件、期限及缺資料處理。例中若有一筆後面五棒未觀察完，先記未知，另列被排除筆數，不當作 0；三套預測須用同一批可判定候選。分數不含成交、成本與損益。',
    ],
    quiz:{
      question:'B 在甲組報 25%，其中一筆實際成立。這一筆的平方差為何？',
      choices:['0.5625，因為（0.25 − 1）平方','0.0625，因為（0.25 − 0）平方','0.25，因為三套平均機率都相同'],
      answerIndex:0,explanation:'這一筆結果是 1，所以（0.25 − 1）²＝0.5625。B 的 0.1875 是全部八筆平方差的平均。',
    }, sourceReviews:[reviews[0],reviews[1]],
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
      scope:review.readScope + review.dateNoteZh, license:'本站繁中選段摘要及原文連結。',
    });
  }
  article.revision = date;
  write(file, article);
}

const figureId = 'forecast-calibration-eight-candidates';
const figureArticle = 'pa3-bayes-evidence';
const figure = {
  id:figureId, article:figureArticle, src:'images/study/' + figureId + '.png',
  mobileSrc:'images/study/' + figureId + '.png', width:720, height:764, mobileWidth:720, mobileHeight:764, synthetic:true,
  title:'整體平均一樣，按組看才知道差別',
  alt:'橫軸是預測機率，縱軸是實際成立比例。A 只有 50% 對 50%（4／8）。B 的 25% 對 25%（1／4），75% 對 75%（3／4）。C 的 25% 對 75%（3／4），75% 對 25%（1／4）。',
  caption:'本站合成例。對角線表示預測機率等於觀察比例。每點附分子與分母，B 與 C 的每組只有四筆。',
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

const registryPath = path.join(dist, 'reading/probabilities.js');
const registry = fs.readFileSync(registryPath,'utf8')
  .replace(/^  \/\/ BEGIN BATCH109\n[\s\S]*?^  \/\/ END BATCH109\n/m,'');
const anchor = '  globalThis.AtlasProbabilityData=';
if (!registry.includes(anchor)) throw Error('Probability registry anchor unavailable');
const annotationId = 'capo-btc-wedge-context';
const capo = reviews[2];
const capoSource = {
  title:capo.sourceTitle, url:capo.url, author:'Joseph Capo', published:capo.published,
  access:'實讀公開逐字稿中的週線及楔形頂機率段，未播放影片。',
};
const capoNote = {
  id:annotationId, kind:'market-commentary', title:'Joseph Capo｜背景改變楔形頂反轉估計',
  estimate:'理想背景 70%–75%；該週線背景約 50%–60%（作者估計）',
  context:'以 Coinbase 報價觀察 BTC 週線；作者指出前段長期多頭趨勢的慣性仍強。',
  event:'形成楔形頂之後的反轉。',
  horizon:'文章未指定從哪一棒起算、反轉的定義門檻或驗證期限。',
  meaning:'作者先描述理想背景下的反轉可能，再把該圖的估計下修為較寬的範圍。',
  caution:'兩個估計均未附可重建的分母。保留原範圍及背景，避免改作五棒續行機率。',
  source:'capoJun2026', locator:'Transcript · Weekly Bitcoin chart / wedge top', refs:[], checked:date,
};
const updatedRegistry = [
  '  // BEGIN BATCH109',
  '  sources.capoJun2026 = ' + JSON.stringify(capoSource) + ';',
  '  entries.push(' + JSON.stringify(capoNote) + ');',
  '  bindings[' + JSON.stringify(figureArticle) + '].push(' + JSON.stringify({ref:annotationId, section:figure.afterSection}) + ');',
  '  // END BATCH109',
  '',
].join('\n');
fs.writeFileSync(registryPath,registry.replace(anchor,updatedRegistry + anchor));

const log = read('reading/content-updates.json');
const entry = {
  id:'content-batch109-20261214', collected:date, updated:date, timezone:'Asia/Taipei',
  description:'用八筆相同結果比較三套機率預測的分組校準與二元 Brier 分數。',
  articles:[], referencedArticles:ids, sources:reviews.map(review => review.url),
  notes:['新增三張英文來源選讀及一張原創校準圖。採用及延後原因見 docs/content-batch109.md。'],
};
log.batches = [entry, ...log.batches.filter(item => item.id !== entry.id)];
write('reading/content-updates.json', log);
