require('./build-content-batch115.cjs');

const fs = require('node:fs');
const path = require('node:path');
const reviews = require('./zh-core-source-reviews-89.json');
const dist = path.join(__dirname, '../dist');
const read = file => JSON.parse(fs.readFileSync(path.join(dist, file), 'utf8'));
const write = (file, value) => fs.writeFileSync(path.join(dist, file), JSON.stringify(value, null, 2) + '\n');
const date = '2026-12-15';
const shared = '本站合成例只比較同一契約、同一個 09:00–09:10 時段。歷史甲日的前五分鐘量 36、全十分鐘量 96；乙日是 44、104。今天在 09:05 已確認前五分鐘成交 60，09:10 核對完成時，整根成交 90。選取的比較基準是前五分鐘均量 40、全十分鐘均量 100。';
const chineseSource = {
  title:'XQ 全球贏家｜量比資料欄位',
  url:'https://xshelp.xq.com.tw/XSHelp/?HelpName=%E9%87%8F%E6%AF%94&group=TVOLUME',
  author:'XQ 全球贏家', language:'繁體中文', published:'', checked:date,
  scope:'實讀「量比」資料欄位的定義、適用頻率與商品。不採用未核對商品或其他平台的同名欄位。',
  access:'公開欄位說明', license:'本網站摘要與原文連結。',
};
const lessons = [
  {
    id:'wyckoff-effort',
    heading:'進階｜前五分鐘 1.50 倍，整根卻只有 0.90 倍？',
    paragraphs:[
      shared,
      '09:05 只用 09:00–09:05 的資料。今天前五分鐘量 60，除以歷史同長度均量 40，為 1.50 倍。到 09:10，全棒才可用 90 ÷ 100＝0.90 倍。後五分鐘則成交 90 − 60＝30，歷史後半均量是 100 − 40＝60，因此後半單獨為 0.50 倍。前半相對活躍、整根低於歷史均量，可以同時成立。',
      '反例｜09:05 如果把前五分鐘的 60 除以整根十分鐘的歷史均量 100，雖然可以算出 0.60，卻回答「目前累積量占歷史整根均量多少」，不能當成同進度的量比。反過來把後來的全棒 90 寫回 09:05，則用了當時還看不到的成交。',
      'TradingView 的圖表指標文件與篩選器文件各有定義。Sierra Chart 另分單棒與自時段開始的累積。XQ 的「量比」資料欄位以當日估計量對昨整日量，與本題的同進度觀察不同。使用「努力與結果」時，先記窗口、均量算法與樣本，再另外記價格進展。',
    ],
    quiz:{
      question:'09:05 成交 60，歷史前五分鐘均量 40，歷史整根十分鐘均量 100。要比較同進度，當時應記多少？',
      choices:['0.60 倍，以歷史整根均量為準','1.50 倍，對齊前五分鐘窗口','0.90 倍，先用整根收完的 90'],
      answerIndex:1, explanation:'先用同進度的 60 ÷ 40＝1.50 倍。0.60 混用了兩種窗口。0.90 倍是 09:10 核對完才得到的全棒比較。',
    },
    sourceReviews:[reviews[0],reviews[1],reviews[2],reviews[3]],
    extraSources:[chineseSource],
  },
  {
    id:'pa3-session-contract',
    heading:'進階｜歷史視窗少一天，可以先填零嗎？',
    paragraphs:[
      shared,
      '再加歷史丙日。資料檢查知道該時段有開市，但缺少 09:00–09:05 的必要資料。本題事前規定固定回看三個候選日、至少兩個可比日，丙日留在缺漏紀錄。採樣為 2／3 日，分母仍是（36＋44）÷ 2＝40。因此今天 09:05 的同進度量比仍是 1.50 倍，並附有效樣本數 2。',
      '反例｜把丙日補成零，分母變（36＋44＋0）÷ 3，量比就被抬到 2.25 倍。若另有完整行情證明丙日開市且前五分鐘確實零成交，才可按本題規則納入零。若是時段提前結束、不包含整個比對窗口，應註明不具可比性。這三類情形分開保存。',
      'Sierra Chart 有時間比對容許值和交易日資料門檻，TradingView 的圖表說明也列出缺對應時刻棒時的處理方式。本站練習要求完全對齊，不使用相鄰棒替代，也不往更舊的日補齊。自己複盤時，應先固定契約、有效窗口、排除原因與最後使用的歷史日期。',
    ],
    quiz:{
      question:'前五分鐘甲日成交 36、乙日成交 44、丙日資料缺漏。事先要求固定三個候選日且至少兩個可比日。今日前五分鐘成交 60，如何處理？',
      choices:['補零後記 2.25 倍，樣本數為 3','刪掉丙日且視同原本就只回看兩日','記 1.50 倍，保留 2／3 日覆蓋及丙日缺漏'],
      answerIndex:2, explanation:'有效分母是（36＋44）÷ 2＝40，所以量比為 60 ÷ 40＝1.50 倍。丙日資料缺漏須留在紀錄中，不能填零或把有效樣本數報成三日。',
    },
    sourceReviews:[reviews[0],reviews[3]],
    extraSources:[],
  },
];
for (const lesson of lessons) {
  const file = 'reading/articles/' + lesson.id + '.json';
  const article = read(file);
  article.sections = [...article.sections.filter(section => section.heading !== lesson.heading), {
    heading:lesson.heading, paragraphs:lesson.paragraphs,
  }];
  article.caseQuiz = [...(article.caseQuiz || []).filter(item => item.question !== lesson.quiz.question), lesson.quiz];
  const sources = lesson.sourceReviews.map(review => ({
    title:review.sourceTitleZh, originalTitle:review.sourceTitle, url:review.url, author:review.authorConfirmed,
    language:'英文', published:review.published, checked:review.checked, access:review.evidence.accessMethod,
    scope:review.readScope + ' ' + review.dateNoteZh, license:'本站繁中選段摘要及原文連結。',
  }));
  for (const source of [...sources,...lesson.extraSources]) {
    if (!article.sources.some(item => item.url === source.url)) article.sources.push(source);
  }
  article.revision = date;
  write(file, article);
}
const figureArticle = 'wyckoff-effort';
const figureId = 'relative-volume-matched-elapsed-time';
const src = 'images/study/' + figureId + '.svg';
const figure = {
  id:figureId, article:figureArticle, src, mobileSrc:src, width:640, height:704, mobileWidth:640, mobileHeight:704, synthetic:true,
  title:'同一根十分鐘棒，前半 1.50 倍、全棒 0.90 倍',
  alt:'09:00 至 09:05，今天 60 對同窗口歷史均量 40，為 1.50 倍。09:00 至 09:10，今天 90 對同窗口均量 100，為 0.90 倍。只看後五分鐘是 30 對 60，為 0.50 倍。歷史甲日累積 36、96，乙日 44、104。',
  caption:'本站合成成交量。每列分子及分母使用相同起點與截止點；前半、後半與整根是三個可分開核對的窗口。',
  afterSection:read('reading/articles/' + figureArticle + '.json').sections.length - 1,
};
const figures = read('reading/figures.json');
figures.checked = date;
const nearbySections = {
  'wyckoff-close-vs-range':'同樣收在 101',
  'wyckoff-same-relative-volume-results':'兩條路徑同為 1.50 倍',
  'wyckoff-spread-tr-quote':'為什麼有 8、10 和 1',
  'new-york-spring-gap-utc':'紐約 02:10 沒出現',
  'tmf-continuous-roll-and-ledger':'54 點缺口',
};
for (const item of figures.figures.filter(item => Object.hasOwn(nearbySections, item.id))) {
  const sections = read('reading/articles/' + item.article + '.json').sections;
  item.afterSection = sections.findIndex(section => section.heading.includes(nearbySections[item.id]));
  if (item.afterSection < 0) throw new Error('Missing section for ' + item.id);
}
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
  id:'content-batch116-20261215', collected:date, updated:date, timezone:'Asia/Taipei',
  description:'用同一根十分鐘棒比較同進度相對量、完整棒與前後半段，另列歷史缺漏。',
  articles:[], referencedArticles:ids, sources:[chineseSource.url,...reviews.map(review => review.url)],
  notes:['兩篇原創進階練習、一張合成量能對照圖與四筆英文指定段落摘要。'],
};
log.batches = [entry, ...log.batches.filter(item => item.id !== entry.id)];
write('reading/content-updates.json', log);
