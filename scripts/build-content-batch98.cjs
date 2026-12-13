require('./build-content-batch97.cjs');

const fs = require('node:fs');
const path = require('node:path');
const sourceReviews = require('./zh-core-source-reviews-71.json');
const date = '2026-12-13';
const dist = path.join(__dirname, '../dist');
const read = file => JSON.parse(fs.readFileSync(path.join(dist, file), 'utf8'));
const write = (file, value) => fs.writeFileSync(path.join(dist, file), JSON.stringify(value, null, 2) + '\n');

const articles = [
  {
    id: "brooks-candle-evidence",
    heading: "進階｜畫面都寫 110，真的一樣高嗎？",
    paragraphs: [
      "沿用本篇原圖的開 100、高 110.00、低 98、收 108，並把它設為第 3 棒。另設兩種已收線的第 4 棒，兩者都是開 108、低 102、收 106.50。只有最高價不同：甲是 110.00，乙是 110.25。為了示範看圖可能遺失的精度，假設合成價格每跳（tick）0.25 點，某個附加標籤只顯示整數。在該標籤上兩案都寫 110。",
      "按 Brooks 的公開詞表，內包棒（inside bar）的最高價可以等於前棒最高價，最低價也可以等於前棒最低價。按原始值，甲等高且低點 102 高於 98，所以符合。乙實際多 0.25 點，超出前棒上緣，不符合。反例｜把附加標籤的兩個 110 當成兩筆原始資料，就會把乙也判成內包。如果你的研究規則要求兩端嚴格縮進，兩案都不符合，應另記規則版本。",
      "兩案的第 4 棒都收 106.50，低於開盤 108，所以是陰線，但仍高於各自全棒的中點。Brad Wolff 的 2025-01-30 日報也把陰線內包與收在中點之上分開寫。2024-10-29 則把內包收在低點與所在的窄幅區間分開觀察。這些是原作者對各自行情的解讀，沒有提供判定等高的取值方式。",
      "TradingView 文件分開說明顯示小數位與取整後可能出現的讀值差異。此處的附加整數標籤是本站假設，0.25 點是一個合成商品的跳動。若只拿到截圖且原值未知，應寫「畫面顯示等高，原值待查」。"
    ],
    quiz: {
      question: "第 3 棒高 110.00、低 98。第 4 棒低 102，最高原值 110.25，但標籤只寫 110。按 Brooks 公開詞表，如何分類？",
      choices: [
        "符合內包，因為兩個標籤都寫 110",
        "不符合內包，原始高點多 0.25 點",
        "符合外包，因為原始高點超過前棒"
      ],
      answerIndex: 1,
      explanation: "110.25 高於 110.00 一跳，已不符合內包上緣。第 4 棒低點仍高於前棒低點，也不能只憑上緣越價叫它外包。"
    },
    reviewIndices: [
      0,
      2,
      3
    ],
    sources: [
      {
        title: "Al Brooks 公開詞表｜內包棒",
        originalTitle: "Glossary of terms for price action trading",
        url: "https://www.brookstradingcourse.com/price-action-trading-terms-glossary/",
        author: "Al Brooks／Brooks Trading Course",
        language: "英文",
        checked: "2026-12-13",
        access: "閱讀官方公開詞表的 inside bar 詞條",
        scope: "核對高點與低點均容許同價。此頁已有索引，本次只重讀指定詞條，原頁沒有可核對的該詞條個別修訂日。",
        license: "本站摘要與英文原文連結。"
      }
    ],
    courseRefs: [
      {
        version: "Main／Forex 共用",
        unit: "08B",
        topic: "K 棒、交易設定與訊號棒：內包棒與外包棒",
        url: "https://www.brookstradingcourse.com/price-action-fundamentals/video-08b-candles-setups-signal-bars/",
        relation: "相關主題補讀。內包定義的直接文字出處是官方公開詞表。"
      }
    ],
    figure: {
      id: "candle-equal-display-raw-high",
      title: "同樣顯示 110，最高價相差一跳",
      src: "images/study/candle-equal-display-raw-high.svg",
      width: 360,
      height: 298,
      caption: "合成行情。第 3 棒高 110.00、低 98。兩個第 4 棒低點皆為 102，只有乙的原始高點多 0.25。",
      alt: "第 4 棒甲真等高 110.00，符合 Brooks 詞表的內包條件。乙顯示 110，但原始高 110.25，不符合。"
    }
  },
  {
    id: "ict-structure",
    heading: "進階｜真的等高，還是顯示成同價？",
    paragraphs: [
      "先核對價格精度，再拿原始值驗證相等條件。接續 K 棒教材的合成例，這裡只比較最高價。第 1、2、3、5 棒的高價固定為 104、107、110.00、108。第 4 棒有兩版：甲為 110.00，乙為 110.25。兩案在附加整數標籤上都顯示 110。",
      "本站第七節採左右各兩棒、兩邊都嚴格低於候選高點，所以甲等高也不確認第 3 棒，乙則使第 3 棒的候選失效。TradingView Zigzag 的局部高點比較允許右側等高，左側仍須嚴格低於候選。只照文件的局部條件，甲要等第 5 棒收線後才通過，乙在第 4 棒真實越價後已不成立。這個比較只處理局部點，折線如何連接另有規則。",
      "反例｜把乙的整數標籤 110 複製成第 4 棒的原始價。右側允許等高的版本就會誤把第 3 棒判作局部高點。若只有整數截圖、沒有可核對的原值，應記「精度不足，等高未核實」，保留候選與資料缺口。TradingView 的說明也提醒圖上讀值和開高低收（OHLC）內建值可能不同。此例是計數及資料可用時點的練習，與 ICT 的專有形態、結構轉換或成交推論分開。"
    ],
    quiz: {
      question: "第 3 棒高 110.00，下一棒畫面顯示 110，原始值卻是 110.25。右側允許等高的規則可以確認第 3 棒嗎？",
      choices: [
        "可以，畫面兩個 110 就是等高",
        "可以，但還要等第 5 棒收線",
        "不能，第 4 棒原始高已比第 3 棒高一跳"
      ],
      answerIndex: 2,
      explanation: "110.25 比 110.00 高一跳（本例每跳 0.25）。右側容許的是相同價位，第 5 棒收低也補不回第 4 棒的越價。"
    },
    reviewIndices: [
      1
    ],
    figure: {
      id: "pivot-real-vs-display-tie",
      title: "第三棒能否成為局部高點？",
      src: "images/study/pivot-real-vs-display-tie.svg",
      width: 360,
      height: 309,
      caption: "合成高價序列。甲的第 4 棒實際等高，右側允許等高時要等第 5 棒。乙第 4 棒真實越價。",
      alt: "甲高價為 104、107、110.00、110.00、108；乙將第四棒改為 110.25。嚴格定義兩案均不成立；右側可等高則甲於第五棒通過、乙不成立。"
    }
  }
].map(({reviewIndices, ...article}) => ({
  ...article, reviews: reviewIndices.map(index => sourceReviews[index]),
}));

function updateLesson({id, heading, paragraphs, quiz, reviews, sources = [], courseRefs = [], figure}) {
  const file = 'reading/articles/' + id + '.json';
  const article = read(file);
  article.sections = [...article.sections.filter(section => section.heading !== heading), {heading, paragraphs}];
  article.caseQuiz = [...(article.caseQuiz || []).filter(item => item.question !== quiz.question), quiz];
  for (const ref of courseRefs) {
    if (!article.courseRefs.some(item => item.url === ref.url)) article.courseRefs.push(ref);
  }
  const english = reviews.map(review => ({
    title: review.sourceTitleZh, originalTitle: review.sourceTitle, url: review.url,
    author: review.authorConfirmed, language: '英文', published: review.published, checked: review.checked,
    access: review.evidence.accessMethod, scope: review.readScope + review.dateNoteZh,
    license: '本站繁中選段摘要，附英文原文。',
  }));
  for (const source of [...english, ...sources]) {
    if (!article.sources.some(item => item.url === source.url)) article.sources.push(source);
  }
  article.revision = date;
  write(file, article);
  return {
    ...figure, article: id, afterSection: article.sections.length - 1, synthetic: true,
    mobileSrc: figure.src, mobileWidth: figure.width, mobileHeight: figure.height,
  };
}

const additions = articles.map(updateLesson);
const figures = read('reading/figures.json');
const ids = new Set(additions.map(figure => figure.id));
figures.checked = date;
figures.figures = [...figures.figures.filter(figure => !ids.has(figure.id)), ...additions];
write('reading/figures.json', figures);
fs.writeFileSync(path.join(dist, 'reading/figures.js'),
  '/* Original teaching-image metadata. No market data. */\nglobalThis.AtlasFigureData=' + JSON.stringify(figures) + ';\n');

const manifest = read('reading/index.json');
const articleIds = new Set(articles.map(article => article.id));
for (const article of manifest.articles.filter(item => articleIds.has(item.id))) {
  article.figureCount = figures.figures.filter(figure => figure.article === article.id).length;
  article.hasCases = true;
}
write('reading/index.json', manifest);

const updates = read('reading/content-updates.json');
const entry = {
  id: 'content-batch98-20261213', collected: date, updated: date, timezone: 'Asia/Taipei',
  description: '用同一組高點釐清內包、局部高點及顯示取整。',
  articles: [], referencedArticles: [...articleIds],
  sources: articles.flatMap(article => [...article.reviews, ...(article.sources || [])].map(source => source.url)),
  notes: ['續讀兩篇英文日報，新讀兩份價格顯示與資料精度文件。查核與略過見 docs/content-batch98.md。'],
};
updates.batches = [entry, ...updates.batches.filter(item => item.id !== entry.id)];
write('reading/content-updates.json', updates);
