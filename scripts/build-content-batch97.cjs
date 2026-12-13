require('./build-content-batch96.cjs');

const fs = require('node:fs');
const path = require('node:path');
const sourceReviews = require('./zh-core-source-reviews-70.json');
const date = '2026-12-13';
const dist = path.join(__dirname, '../dist');
const read = file => JSON.parse(fs.readFileSync(path.join(dist, file), 'utf8'));
const write = (file, value) => fs.writeFileSync(path.join(dist, file), JSON.stringify(value, null, 2) + '\n');

const articles = [
  {
    id: "licensed-measured-move",
    heading: "進階｜兩種方法都畫出 105，紀錄能合併嗎？",
    paragraphs: [
      "延伸前面的 95 到 100 與 98–100 整理。這次把完整的合成價格序列固定為 95 → 100 → 98 → 100 → 98.50 → 99.50 → 98 → 100.25。價格波段法沿用原題，先量 100 − 95＝5，再從整理上緣 100 加 5，畫出 105。100.25 是本次看到的第一個越界觀察值，作圖的投射起點仍是事前定好的 100。",
      "同一序列也能畫點數圖（Point & Figure，P&F）。依配對教材的設定，在向上突破時數到 7 欄，每格 0.25 點，轉向需 4 格。推估距離是 7 點，以這個示例的整理低點 98 為基準，得到 98＋7＝105。兩份紀錄共用同一條價格路徑。目標相同只能記為重合，沒有獨立樣本可用來提高到價機率。",
      "反例｜把點數圖的 7 點加到波段法的 100，得到 107。算術本身正確，但它混用了兩套規則。要比較 107 的結果，須先把它明列為另一種方法，保留形成時點及獨立的評估紀錄。若目前只看到價格到 100.25，兩個 105 都還只是畫在圖上的目標價。",
      "英文選讀｜Brad Wolff 的 2023-08-30 日報把雙底向上投射與頸線突破後的跟進分開。2023-08-17 的日報則列出下方推估與短期較小的第二段跌勢。該兩個價位都是原作者歷史判讀；本站 105 算例另編。Brooks 官方 Main／Forex 共用 20A「量度漲跌幅」列為相關補讀。"
    ],
    quiz: {
      question: "同一走勢的兩套算法都得到 105。要保存哪兩個算式？",
      choices: [
        "波段用 100＋5，點數圖用 100＋7",
        "波段用 98＋5，點數圖用 100＋7",
        "波段用 100＋5，點數圖用 98＋7"
      ],
      answerIndex: 2,
      explanation: "波段從事先指定的上緣 100 投射前一波的 5 點。點數圖本例從低點 98 投射 7 點。目標價同為 105，兩份資料共用同一條價格路徑。"
    },
    reviewIndices: [
      2,
      3,
      0
    ],
    courseRefs: [
      {
        version: "Main／Forex 共用",
        unit: "20A",
        topic: "量度漲跌幅",
        url: "https://www.brookstradingcourse.com/price-action-fundamentals/video-20a-measured-moves/",
        relation: "相關主題補讀"
      }
    ],
    figure: {
      id: "projection-same-price-two-rules",
      title: "同一個 105 的兩套算式",
      src: "images/study/projection-same-price-two-rules.svg",
      width: 360,
      height: 292,
      caption: "本站合成例。同一走勢越過原區間，波段法用 100＋5，點數圖用 98＋7。兩種結果都還未到價。",
      alt: "價格波段由上緣一百加五。點數圖由低點九十八加七。兩個目標價都為一百零五，共用同一價格序列。"
    }
  },
  {
    id: "wyckoff-template-uncertainty",
    heading: "進階｜換了格值，還能用原來的七欄嗎？",
    paragraphs: [
      "本節與「量度漲跌幅目標」共用獨立的上行例，前面的 48 點下行例仍可另讀。價格依序是 95 → 100 → 98 → 100 → 98.50 → 99.50 → 98 → 100.25。點數圖（Point & Figure，P&F）以 X 欄記上行、O 欄記下行。每格 0.25 點，反向移動至少 4 格，也就是 1 點，才建立新欄。",
      "採用 ChartSchool 對延伸盤整的計數口徑，從帶入欄開始，計入整理欄及突破帶出欄。圖上 A 為帶入，B–F 為整理，G 為向上突破。G 在 100.25 首次超過原上緣 100，合計 7 欄。以整理低點 98 起算，7 × 0.25 × 4＝7 點，目標是 98＋7＝105。這是指定口徑的示範。威科夫作者若選不同的計數線或投射基準，必須連同方法一起記下。",
      "反例｜把格值改成 0.50 點、轉向仍用 4 格。反向門檻變成 2 點，100 跌到 98.50 的 1.50 點不會起新 O 欄。用同一序列重畫，五欄的方向依序為 X、O、X、O、X；最後的 100.25 只填到 100，尚未超過先前的 X 欄高。直接用舊 7 欄算出 98＋14＝112，會把舊圖的欄數移植到新圖。",
      "Sierra Chart 文件把每跳的價格變動與一格包含幾跳分開，並說明原始資料與棒內高低處理次序會影響欄的建立。這裡已給出合成價位的順序。若手上只有一根 K 棒的開高低收，實際高低到達次序仍須另外查證。本例的 105 只是一個價格投射，沒有成交或結果驗證。"
    ],
    quiz: {
      question: "格值改成 0.50，仍要反向 4 格。行情由 100 跌到 98.50 時，原圖的第四欄還會出現嗎？",
      choices: [
        "這段先不建新欄，因為反向至少要 2 點",
        "會，反向 4 格始終等於 1 點",
        "會，重算時只替換格值，欄數固定"
      ],
      answerIndex: 0,
      explanation: "0.50 × 4＝2 點，100 − 98.50＝1.50 點，這段不會建立新 O 欄。因此要從原始序列重畫，不能沿用七欄。"
    },
    reviewIndices: [
      0,
      1
    ],
    figure: {
      id: "pnf-seven-columns-then-break",
      title: "格值 0.25、四格轉向時的七欄",
      src: "images/study/pnf-seven-columns-then-break.svg",
      width: 360,
      height: 313,
      caption: "本站合成點數圖。A 引入，B–F 整理，G 首次越過 100 至 100.25。七欄投射 7 點，從 98 得 105。",
      alt: "七欄方向交替，A 上行帶入，B 至 F 整理，G 上行到一百點二五。最低觀察位置九十八。改用零點五的格值需要重畫。"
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
  id: 'content-batch97-20261213', collected: date, updated: date, timezone: 'Asia/Taipei',
  description: '量度幅度與點數圖同畫 105，分別保存投射起點及計數設定。',
  articles: [], referencedArticles: [...articleIds],
  sources: articles.flatMap(article => [...article.reviews, ...(article.sources || [])].map(source => source.url)),
  notes: ['兩篇待整理英文日報轉選段摘要，新讀兩個點數圖原始文件。查核與略過見 docs/content-batch97.md。'],
};
updates.batches = [entry, ...updates.batches.filter(item => item.id !== entry.id)];
write('reading/content-updates.json', updates);
