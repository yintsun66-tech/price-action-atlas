require('./build-content-batch114.cjs');

const fs = require('node:fs');
const path = require('node:path');
const reviews = require('./zh-core-source-reviews-88.json');
const dist = path.join(__dirname, '../dist');
const read = file => JSON.parse(fs.readFileSync(path.join(dist, file), 'utf8'));
const write = (file, value) => fs.writeFileSync(path.join(dist, file), JSON.stringify(value, null, 2) + '\n');
const date = '2026-12-15';
const shared = '本站合成例事先畫出上緣 110。節錄五筆市場成交：09:50 在 103、10:02 在 109、10:04 在 105、10:08 在 111、10:12 在 106。盤面先兩次往上推，再落回上緣下方；10:12 這一筆為主動賣出 1 口。資料只含這些節錄點，沒有完整 K 棒或之後走勢。';
const lessons = [
  {
    id:'bp2-reversal-evidence',
    heading:'進階｜同樣賣在 106，誰是獲利了結？',
    paragraphs:[
      shared,
      '「追多者可能受困」要先限定對象。本題只查第二次上推時在 111 新開多單，且持有到跌回 106 的交易者。若確有這筆進場，106 相對該口成本是不利 5 點。要說他已虧損平倉，還要知道 106 的賣出是否確實是那一口的平倉。',
      '用三個互斥的帳戶紀錄解釋同一筆 106。甲在 111 新買 1 口，106 平多，毛損益 −5 點。乙在 103 新買 1 口，106 平多，毛損益 ＋3 點。丙先前空手，106 新開空單，這筆尚無平倉，因此這一刻沒有已實現損益。甲乙丙只是替代情境，不把三筆帳戶行為加進同一筆市場成交。都未計費用、滑價或契約乘數。',
      '把日報裡的「多方受困」讀成可檢驗的群體假說。價格經過 111 又跌回 106 可確認，但追多者的實際口數、是否仍持有，需另有資料。即使能證明甲的平倉，也只證明那一口；後續是否跌破 105，還是反彈重回 110，仍留待觀察。',
    ],
    quiz:{
      question:'同一筆 106 的主動賣出，甲的帳戶顯示由 111 平多，乙的帳戶顯示由 103 平多。將兩者當成獨立解釋，兩筆毛損益各是多少？',
      choices:['甲 −5 點；乙 ＋3 點','兩者都是 −5 點','甲 −5 點；乙未平倉'],
      answerIndex:0, explanation:'平多毛損益以平倉價減各自開倉價。甲是 106 − 111＝−5 點，乙是 106 − 103＝＋3 點。公開賣出紀錄本身沒有這兩個開倉價。',
    },
    sourceReviews:reviews,
  },
  {
    id:'flow-depth',
    heading:'進階｜逐單編號能連出同一帳戶的部位嗎？',
    paragraphs:[
      shared,
      '在這份合成逐單行情，再給 10:12 的被動買單一個匿名編號 Q，Q 被這筆 1 口主動賣單全數成交。逐單資料可沿 Q 查該委託的排隊和耗用，與公開成交逐筆對照。CME 的逐單資料（Market by Order，MBO）以匿名訂單編號區分委託。編號可跟單，不能據此連結同一交易者在多筆委託的持倉。',
      '把 106 賣出分別配上三種獨立帳戶回報：甲賣出平掉 111 的多單，毛損益 −5 點；乙平掉 103 的多單，毛損益 ＋3 點；丙空手賣出新開 1 口，當下未有已實現損益。三種情境都可以有相同的被動買單 Q、成交價 106 與成交量 1 口。只看到公開資料時，平倉與新開倉欄位都保留未知。',
      '若另外拿到自己的帳戶回報，可用買賣別、開平倉、成交價格和口數核對自己那一筆。期交所的備援終端手冊另列委託回報與成交回報欄位，可用來辨認兩種紀錄的用途。這類私人紀錄和公開行情的證據範圍要分開保存。',
    ],
    quiz:{
      question:'公開逐單行情記錄被動買單 Q 在 106 成交 1 口，對手為主動賣方。沒有帳戶回報時，能確認賣方是在虧損平多嗎？',
      choices:['能，因為價格跌破 110','能，匿名 Q 足以辨認賣方帳戶','不能；只能確認這裡的成交與 Q 的耗用'],
      answerIndex:2, explanation:'Q 追蹤的是被動買單的生命週期。公開成交 1 口可核對，但賣方是否平倉以及開倉成本未知。即使 Q 完全成交，也不能認定賣方是在虧損平多。',
    },
    sourceReviews:[reviews[1],reviews[5]],
  },
];
const taifex = {
  title:'臺灣期交所｜備援交易競價終端機使用手冊',
  url:'https://www.taifex.com.tw/file/taifex/CHINESE/11/TechDocs/20/2.%E5%82%99%E6%8F%B4%E4%BA%A4%E6%98%93%E7%AB%B6%E5%83%B9%E7%B5%82%E7%AB%AF%E6%A9%9F%E7%B3%BB%E7%B5%B1%E4%BD%BF%E7%94%A8%E6%89%8B%E5%86%8A.pdf#page=13',
  author:'臺灣期貨交易所', language:'繁體中文', published:'', checked:date,
  scope:'實讀第 4 章 4.1 的委託與成交回報欄位示意；未把畫面中的示範帳號或日期當成實際成交或文件出版日。',
  access:'公開操作手冊', license:'本網站僅摘要並附原文連結。',
};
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
  if (lesson.id === 'flow-depth') sources.push(taifex);
  for (const source of sources) if (!article.sources.some(item => item.url === source.url)) article.sources.push(source);
  article.revision = date;
  write(file, article);
}

const figureArticle = 'bp2-reversal-evidence';
const figureId = 'same-sell-different-position-histories';
const src = 'images/study/' + figureId + '.svg';
const figure = {
  id:figureId, article:figureArticle, src, mobileSrc:src, width:640, height:730, mobileWidth:640, mobileHeight:730,
  synthetic:true,
  title:'同一筆賣在 106，可能是三種不同的帳戶行為',
  alt:'上緣 110，公開成交節錄依序 103、109、105、111、106。三種替代帳戶紀錄：甲在 111 買入後於 106 平多，毛損益負 5 點；乙在 103 買入後於 106 平多，毛損益正 3 點；丙於 106 新開空單，沒有已平倉損益。',
  caption:'本站自編，前段只標成交節錄。甲、乙、丙各自解釋同一筆 106 的主動賣出，每案均為一口，獨立比較並且不計費用。',
  afterSection:read('reading/articles/' + figureArticle + '.json').sections.length - 1,
};
const figures = read('reading/figures.json');
figures.checked = date;
const depthSections = read('reading/articles/flow-depth.json').sections;
const depthAnchors = {
  'flow-depth-replenishment':'成交後又多出 20',
  'depth-small-orders-filter':'逐單欄空白時',
  'queue-cancel-order-priority':'撤單排在哪裡',
};
for (const item of figures.figures.filter(item => Object.hasOwn(depthAnchors, item.id))) {
  item.afterSection = depthSections.findIndex(section => section.heading.includes(depthAnchors[item.id]));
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
  id:'content-batch115-20261215', collected:date, updated:date, timezone:'Asia/Taipei',
  description:'用同一筆主動賣出比較虧損平多、獲利平多與新開空單。',
  articles:[], referencedArticles:ids, sources:[taifex.url,...reviews.map(review => review.url)],
  notes:['兩篇原創練習、一張原創圖。完成五筆既有待讀來源及一筆新公開論壇的繁中指定段落摘要。'],
};
log.batches = [entry, ...log.batches.filter(item => item.id !== entry.id)];
write('reading/content-updates.json', log);
