require('./build-content-batch91.cjs');

const fs = require('node:fs');
const path = require('node:path');
const [fraser, forum] = require('./zh-core-source-reviews-65.json');
const date = '2026-12-13';
const dist = path.join(__dirname, '../dist');
const read = file => JSON.parse(fs.readFileSync(path.join(dist, file), 'utf8'));
const write = (file, value) => fs.writeFileSync(path.join(dist, file), JSON.stringify(value, null, 2) + '\n');

const chinese = {
  title: 'Miracoup｜以虛構行情練習威科夫量價分析',
  url: 'https://miracoup.com/richard-wyckoff-volume-price-analysis/',
  author: 'Miracoup', language: '繁體中文', published: '2026-11-12', checked: date,
  access: '實讀公開繁中教材',
  scope: '相對量、假設價量表與後續測試段落。日期以頁尾發布欄核對。日線基準出自作者的算例。',
  license: '本站摘要，附原文。',
};

function toSource(review) {
  return {
    title: review.sourceTitleZh, originalTitle: review.sourceTitle, url: review.url,
    author: review.authorConfirmed, language: '英文', published: review.published, checked: review.checked,
    access: review.evidence.accessMethod, scope: review.readScope + review.dateNoteZh,
    license: '本站繁中選段摘要，附英文原文。',
  };
}

function updateLesson(id, {heading, paragraphs, quiz, sources, figure}) {
  const file = 'reading/articles/' + id + '.json';
  const article = read(file);
  article.sections = [...article.sections.filter(section => section.heading !== heading), {heading, paragraphs}];
  article.caseQuiz = [...(article.caseQuiz || []).filter(item => item.question !== quiz.question), quiz];
  for (const source of sources) {
    if (!article.sources.some(item => item.url === source.url)) article.sources.push(source);
  }
  article.revision = date;
  write(file, article);
  return {
    ...figure, article: id, afterSection: article.sections.length - 1, synthetic: true,
    mobileSrc: figure.src, mobileWidth: figure.width, mobileHeight: figure.height,
  };
}

const priceExample = '沿用站內突破例，共同上緣 25,000，第一根突破棒收 25,036。下一根在甲情境高 25,056、低 25,025、收 25,050；乙情境高 25,060、低 24,982、收 24,995。甲與乙是同一時段的替代路徑，本站新設兩者成交量皆為 900 單位，先前完整交易日的同時段平均量為 600。沒有補開盤或棒內順序。';
const additions = [
  updateLesson('wyckoff-effort', {
    heading: '進階｜兩條路徑同為 1.50 倍，為何突破結果不同？',
    paragraphs: [
      priceExample,
      '兩條路徑都比各自共同的同時段基準活躍，900 ÷ 600＝1.50 倍。再看價格結果：甲棒幅 31 點，收在上緣外 50 點；乙棒幅 78 點，收在上緣內 5 點。乙的盤中波動較大，卻沒保住外側收盤。若只看相對量或棒幅，兩個欄位都可能遮掉這個差別。',
      'Fraser 的兩個歷史股票案例也觀察突破後有沒有留住外側區域。Miracoup 的繁中算例則把相對量、棒幅和收盤位置分列。本站用合成的十分鐘例練習相同的分欄，圖中沒有更早的累積階段、後續回測或交易者身分資料，因此威科夫階段與止跌／反轉仍須另查。',
    ],
    quiz: {
      question: '甲、乙都成交 900，歷史同時段平均 600。乙的棒幅更大，但收 24,995，上緣為 25,000。量價日誌應怎麼寫？',
      choices: ['相對量都是 1.50 倍；乙棒幅較大，但收在上緣內 5 點', '乙的棒幅較大，足以證明突破延續', '甲乙同樣放量，所以收盤位置可以省略'],
      answerIndex: 0,
      explanation: '相對量為 900 ÷ 600＝1.50 倍。乙的 78 點是高低範圍，24,995 比 25,000 低 5 點，仍收回區間。',
    },
    sources: [toSource(fraser), chinese],
    figure: {
      id: 'wyckoff-same-relative-volume-results', title: '相對量一樣，收盤位於上緣兩側',
      src: 'images/study/wyckoff-same-relative-volume-results.svg', width: 360, height: 306,
      caption: '本站合成例。甲、乙同為 1.50 倍；甲收在線外 50 點，乙收在線內 5 點。',
      alt: '上緣 25,000；甲價幅 31 點、收 25,050，乙價幅 78 點、收 24,995。兩者相對量同為 900 除以 600。',
    },
  }),
  updateLesson('bp2-breakout-followthrough', {
    heading: '進階｜量一樣時，用哪個收盤判定跟進？',
    paragraphs: [
      priceExample,
      '若研究規則要求「下一棒收在上緣外」，甲收 25,050，保留候選；乙最高比甲還高 4 點，但收 24,995，取消候選。若規則還要收盤高於突破棒收盤，甲也比 25,036 高 14 點。乙這一根可以記為收回區間；要歸為反轉，還得另定結構與驗證條件。',
      '公開論壇的會員回覆提醒先說明突破的是哪個區域，再看收盤與回檔。既有的 Main／Forex 共用 15B「突破與後續延續」可作相關補讀。本站這個確認欄與成交量是教學假設，未把單棒形狀、會員回覆或成交量當成可成交的保證。',
    ],
    quiz: {
      question: '上緣 25,000，研究約定下一棒要收在外側。甲最高 25,056、收 25,050；乙最高 25,060、收 24,995；成交量相同。哪組仍符合？',
      choices: ['乙，因為盤中最高超過甲', '甲，因為收在 25,000 外側', '甲乙都符合，因為成交量一樣'],
      answerIndex: 1,
      explanation: '甲收 25,050，在上緣外；乙收 24,995，已回到區間。4 點的高點差是盤中越界幅度的差，無法取代你事前定義的外側收盤。',
    },
    sources: [toSource(forum)],
    figure: {
      id: 'breakout-same-volume-close-side', title: '用收盤欄檢查下一棒留在哪一側',
      src: 'images/study/breakout-same-volume-close-side.svg', width: 360, height: 310,
      caption: '本站合成例。兩條後續路徑都成交 900；甲保留外側收盤，乙盤中創更高卻收回區間。',
      alt: '上緣 25,000。共同突破棒收 25,036。下一棒甲高 25,056 收 25,050，乙高 25,060 收 24,995。兩條路徑互斥。',
    },
  }),
];

const figures = read('reading/figures.json');
const figureIds = new Set(additions.map(figure => figure.id));
figures.checked = date;
figures.figures = [...figures.figures.filter(figure => !figureIds.has(figure.id)), ...additions];
write('reading/figures.json', figures);
fs.writeFileSync(path.join(dist, 'reading/figures.js'),
  '/* Original teaching-image metadata. No market data. */\nglobalThis.AtlasFigureData=' + JSON.stringify(figures) + ';\n');

const manifest = read('reading/index.json');
const articleIds = new Set(additions.map(figure => figure.article));
for (const article of manifest.articles.filter(item => articleIds.has(item.id))) {
  article.figureCount = figures.figures.filter(figure => figure.article === article.id).length;
  article.hasCases = true;
}
write('reading/index.json', manifest);

const updates = read('reading/content-updates.json');
const entry = {
  id: 'content-batch92-20261213', collected: date, updated: date, timezone: 'Asia/Taipei',
  description: '同量比較突破兩種後續，分開看相對量、棒幅與外側收盤。',
  articles: [], referencedArticles: [...articleIds], sources: [fraser.url, forum.url, chinese.url],
  notes: ['新增兩張原創圖、兩筆英文選段與一筆繁中補讀。來源範圍與取得情況見 docs/content-batch92.md。'],
};
updates.batches = [entry, ...updates.batches.filter(item => item.id !== entry.id)];
write('reading/content-updates.json', updates);
