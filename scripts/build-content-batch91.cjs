require('./build-content-batch90.cjs');

const fs = require('node:fs');
const path = require('node:path');
const [cvd, sierra, discussion] = require('./zh-core-source-reviews-64.json');
const date = '2026-12-13';
const dist = path.join(__dirname, '../dist');
const read = file => JSON.parse(fs.readFileSync(path.join(dist, file), 'utf8'));
const write = (file, value) => fs.writeFileSync(path.join(dist, file), JSON.stringify(value, null, 2) + '\n');

function addLesson(id, section, quiz, reviews, figure) {
  const file = 'reading/articles/' + id + '.json';
  const article = read(file);
  article.sections = [...article.sections.filter(item => item.heading !== section.heading), section];
  article.caseQuiz = [...(article.caseQuiz || []).filter(item => item.question !== quiz.question), quiz];
  for (const review of reviews) {
    if (article.sources.some(source => source.url === review.url)) continue;
    article.sources.push({
      title: review.sourceTitleZh,
      originalTitle: review.sourceTitle,
      url: review.url,
      author: review.authorConfirmed,
      language: '英文',
      published: review.published,
      checked: review.checked,
      access: review.evidence.accessMethod,
      scope: review.readScope + review.dateNoteZh,
      license: '本站繁中選段摘要，附英文原文。',
    });
  }
  article.revision = date;
  write(file, article);
  return {
    ...figure,
    article: id,
    afterSection: article.sections.length - 1,
    synthetic: true,
    mobileSrc: figure.src,
    mobileWidth: figure.width,
    mobileHeight: figure.height,
  };
}

const changes = [
  addLesson('flow-footprint', {
    heading: '進階｜CVD 重置的那一棒，怎麼與足跡圖對帳？',
    paragraphs: [
      '沿用前文的三棒成交量差（Delta）＋60、−20、＋10，假定這是每一棒的整棒差額。第一棒前已歸零，第二棒因進入新的累積週期而再從零開始。第一棒累積成交量差（CVD）收在 ＋60；第二棒開 0、收 −20；第三棒開 −20、收 −10。這些是指標的數值，價格開收需另看價格 K 棒。',
      '要與足跡圖核對第二棒，應用同棒 CVD 收值減開值，−20 − 0＝−20。若用第二棒收值減第一棒收值，就會得到 −80。這個跨棒差額混入了歸零的影響。到第三棒時沒有再歸零，前一棒的 −20 正好是這棒的開值，所以兩種相減才會相同。',
      'TradingView 公開文檔說明，足跡圖與 CVD 的逐筆設定各自切換。若核對逐筆模式的單棒差額，先對齊商品、資料覆蓋、時段和每一棒的邊界，再讀圖例的主動方向分類方法。文件也說明，逐筆資料若不足以涵蓋 CVD 的累積週期，指標會顯示錯誤。遇到錯誤或資料不齊，對帳先記無法比較。',
    ],
  }, {
    question: '前一棒 CVD 收 ＋60，第二棒在新週期開 0、收 −20。這次與同口徑的足跡圖應核對哪個數字？',
    choices: ['−80，以第二棒收值減第一棒收值', '−20，以第二棒收值減同一棒開值', '0，因為重置會清空第二棒的成交量差'],
    answerIndex: 1,
    explanation: '同一棒內從 0 變到 −20，量差是 −20。舊週期收值 ＋60 沒有接到新週期的開值，跨重置相減的 −80 含先前累計被歸零的影響。',
  }, [cvd], {
    id: 'cvd-reset-open-close',
    title: '用同一根 CVD 棒的開收值對帳',
    src: 'images/study/cvd-reset-open-close.svg', width: 360, height: 312,
    caption: '本站合成例。第二棒重置後開 0、收 −20。跨棒得到 −80，同棒得到 −20。',
    alt: '三棒的開值、收值、成交量差：0、正 60、正 60；0、負 20、負 20；負 20、負 10、正 10。第二棒開始新週期。',
  }),
  addLesson('flow-depth', {
    heading: '進階｜逐單欄空白時，還能有 8 口掛單嗎？',
    paragraphs: [
      '先確認兩個欄位的覆蓋範圍。本題假定同一商品、時間與價位的按價彙總欄涵蓋所有示例委託，顯示 8 口、4 筆。逐筆委託（Market by Order，MBO）欄另設每筆至少 3 口才顯示。這是本站靜態合成快照。',
      '情境甲的四筆分量為 2、2、2、2 口，逐單欄空白；情境乙為 3、2、2、1 口，逐單欄顯示 1 筆 3 口。按價彙總仍是 8 口、4 筆。若逐單欄空白就把量寫成 0，甲的 8 口小單就會被漏記。若兩欄不同步或涵蓋的委託集合未確認，連兩欄差值也先保留為待核對。',
      'Sierra Chart 的逐單文件說明，其所述服務不傳送小於 3 的委託，且可按商品調高下限；畫面只提供可見委託之間的相對位置。相關公開問答對照過 ES 的欄位範圍，使用者的抽樣比例屬自述。這個門檻只適用所述服務與設定，沒有套用到微台或其他資料源。',
    ],
  }, {
    question: '按價欄顯示 8 口、4 筆，逐單欄最少顯示 3 口的委託。2、2、2、2 口這組在逐單欄會顯示什麼？',
    choices: ['逐單欄空白，按價彙總仍有 8 口', '逐單欄出現一筆 8 口', '逐單欄空白，所以該價位掛量為 0'],
    answerIndex: 0,
    explanation: '門檻逐筆檢查，每筆 2 口都小於 3。逐單欄因此不顯示，彙總仍是 2＋2＋2＋2＝8 口。即使另一組能看到一筆 3 口，欄位也只揭露所顯示的相對隊列。',
  }, [sierra, discussion], {
    id: 'depth-small-orders-filter',
    title: '同樣 8 口、4 筆，逐單欄可以不同',
    src: 'images/study/depth-small-orders-filter.svg', width: 360, height: 301,
    caption: '本站合成例。每筆至少 3 口才顯示。甲的 4 筆都低於 3 口，乙有 1 筆正好 3 口。',
    alt: '甲四筆各 2 口，逐單欄空白。乙四筆為 3、2、2、1 口，逐單欄顯示一筆 3 口。兩組按價彙總均為 8 口、4 筆。',
  }),
];

const figures = read('reading/figures.json');
const figureIds = new Set(changes.map(item => item.id));
figures.checked = date;
figures.figures = [...figures.figures.filter(item => !figureIds.has(item.id)), ...changes];
write('reading/figures.json', figures);
fs.writeFileSync(path.join(dist, 'reading/figures.js'),
  '/* Original teaching-image metadata. No market data. */\nglobalThis.AtlasFigureData=' + JSON.stringify(figures) + ';\n');

const manifest = read('reading/index.json');
const articleIds = new Set(changes.map(item => item.article));
for (const article of manifest.articles.filter(item => articleIds.has(item.id))) {
  article.figureCount = figures.figures.filter(item => item.article === article.id).length;
  article.hasCases = true;
}
write('reading/index.json', manifest);

const updates = read('reading/content-updates.json');
const entry = {
  id: 'content-batch91-20261213',
  collected: date, updated: date, timezone: 'Asia/Taipei',
  description: '補足跡圖與 CVD 的重置對帳，以及逐單欄小額過濾的反例。',
  articles: [], referencedArticles: [...articleIds],
  sources: [cvd.url, sierra.url, discussion.url],
  notes: ['兩張合成圖、三筆英文選段。來源採用、略過及取得情況見 docs/content-batch91.md。'],
};
updates.batches = [entry, ...updates.batches.filter(item => item.id !== entry.id)];
write('reading/content-updates.json', updates);
